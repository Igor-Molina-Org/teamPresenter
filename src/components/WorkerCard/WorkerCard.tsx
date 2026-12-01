import { Avatar, Card, Text } from "@mantine/core";
import { SpecialtyBadge } from "src/components/SpecialtyBadge";
import styles from "./WorkerCard.module.scss";

type WorkerCardProps = {
  name: string;
  role: string;
  imageUrl: string;
};

export function WorkerCard({ name, role, imageUrl }: WorkerCardProps) {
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
        <Text className={styles.label}>Exp. GuideWire</Text>
        <Text className={styles.value}>5 anos e 5 meses</Text>
        <Text className={styles.label}>Especialidade</Text>
        <SpecialtyBadge variant="JT" />
      </div>
      <Text size="sm" c="dimmed">
        Com conhecimentos em
      </Text>
      <div className={styles.knowledgeIn}>
        <SpecialtyBadge variant="PC" />
        <SpecialtyBadge variant="BC" />
        <SpecialtyBadge variant="CC" />
        <SpecialtyBadge variant="CM" />
        <SpecialtyBadge variant="IN" />
      </div>
    </Card>
  );
}
