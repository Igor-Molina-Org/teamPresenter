import { useMemo, useState } from "react";
import { flushSync } from "react-dom";

import { NativeSelect, type ComboboxStringGroupData } from "@mantine/core";
import { useWorkers } from "src/api/managers/workers.manager";
import { WorkerCard } from "src/components/WorkerCard";
import { CLIENTS } from "src/contants/clients";
import { SPECIALTIES } from "src/contants/specialtyVariants";
import type { BadgeType } from "src/types/badge";
import type { Worker } from "src/types/worker";
import styles from "./TeamPresentation.module.scss";

type TeamPresentationProps = {
  title: string;
};

type Filter = {
  project?: string | null;
  specialty?: string | null;
};

export function TeamPresentation({ title }: TeamPresentationProps) {
  const workersFetchQuery = useWorkers();

  const [filter, setFilter] = useState<Filter>({
    project: null,
    specialty: null,
  });

  const workers = useMemo(() => {
    return (workersFetchQuery.data ?? []).filter((worker: Worker) => {
      const matchesProject =
        !filter.project || worker.project === filter.project;

      const matchesSpecialty =
        !filter.specialty || worker.specialty === filter.specialty;

      return matchesProject && matchesSpecialty;
    });
  }, [workersFetchQuery.data, filter]);

  function updateFilter(newFilter: Filter) {
    if (!document.startViewTransition) {
      setFilter((prev) => ({ ...prev, ...newFilter }));
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => {
        setFilter((prev) => ({ ...prev, ...newFilter }));
      });
    });
  }

  if (workersFetchQuery.isPending) {
    return <span>Loading...</span>;
  }

  if (workersFetchQuery.isError) {
    return <span>Error: {workersFetchQuery.error.message}</span>;
  }

  function getSelectOptions(
    selectInfo: Record<string, BadgeType>,
    placeholder: string,
  ): ComboboxStringGroupData {
    return [
      { label: placeholder, value: "" },
      ...Object.entries(selectInfo).map(([key, info]) => ({
        label: info.name,
        value: key,
      })),
    ];
  }

  return (
    <div className={styles.container}>
      <h1>{title}</h1>

      <div className={styles.filters}>
        <NativeSelect
          data={getSelectOptions(CLIENTS, "Todos os projetos")}
          value={filter.project ?? ""}
          onChange={(event) =>
            updateFilter({ project: event.currentTarget.value || null })
          }
        />

        <NativeSelect
          data={getSelectOptions(SPECIALTIES, "Todas os times")}
          value={filter.specialty ?? ""}
          onChange={(event) =>
            updateFilter({ specialty: event.currentTarget.value || null })
          }
        />
      </div>

      <div className={styles.workers}>
        {workers.map((worker: Worker) => (
          <div
            key={worker.id}
            className={styles.worker}
            style={{
              viewTransitionName: `worker-${worker.id}`,
            }}
          >
            <WorkerCard {...worker} />
          </div>
        ))}
      </div>

      {workers.length === 0 && <span>No workers found.</span>}
    </div>
  );
}
