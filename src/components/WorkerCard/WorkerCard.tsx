import { ActionIcon, Avatar, Card, Collapse, Text } from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";
import { CustomBadge } from "src/components/CustomBadge";
import type { Worker } from "src/types/worker";
import { getExperienceTime } from "src/utils/date";
import styles from "./WorkerCard.module.scss";

export function WorkerCard({
  name,
  role,
  imageUrl,
  project,
  specialty,
  knowledgeIn,
  experienceTime,
}: Worker) {
  const [moreInfoOpened, setMoreInfoOpened] = useState(false);

  return (
    <Card className={styles.card} withBorder>
      <div className={styles.avatarFrame}>
        <Avatar src={imageUrl} size={150} />
      </div>

      <div className="">
        <Text ta="center" fz="xl" fw={700}>
          {name}
        </Text>

        <Text ta="center" size="sm" c="dimmed">
          {role}
        </Text>
      </div>

      <div className={styles.metaGrid}>
        <Text className={styles.label}>Exp. Guidewire</Text>
        <Text className={styles.value}>
          {getExperienceTime(experienceTime)}
        </Text>

        <Text className={styles.label}>Projeto</Text>
        <CustomBadge variant={project} />

        <Text className={styles.label}>Especialidade</Text>
        <CustomBadge variant={specialty} />
      </div>

      <ActionIcon
        variant="transparent"
        onClick={() => setMoreInfoOpened(!moreInfoOpened)}
      >
        <IconChevronDown
          className={`${styles.chevron} ${
            moreInfoOpened ? styles.chevronOpen : ""
          }`}
        />
      </ActionIcon>

      <Collapse expanded={moreInfoOpened} transitionDuration={250}>
        <div>
          {knowledgeIn.length > 0 && (
            <Text ta="center" mb="xs" size="sm" c="dimmed">
              Com conhecimentos em
            </Text>
          )}
          <div className={styles.knowledgeIn}>
            {knowledgeIn.map((knowledge, index: number) => (
              <CustomBadge key={index} variant={knowledge} />
            ))}
          </div>
        </div>
      </Collapse>
    </Card>
  );
}
