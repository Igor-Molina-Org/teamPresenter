import { Badge } from "@mantine/core";
import { CLIENTS } from "src/contants/clients";
import { SPECIALTIES } from "src/contants/specialtyVariants";
import styles from "./CustomBadge.module.scss";

type CustomBadgeProps = {
  variant: keyof typeof SPECIALTIES | keyof typeof CLIENTS;
};

export function CustomBadge({ variant }: CustomBadgeProps) {
  const badgeInfo =
    variant in SPECIALTIES
      ? SPECIALTIES[variant as keyof typeof SPECIALTIES]
      : CLIENTS[variant as keyof typeof CLIENTS];

  return (
    <Badge
      className={styles.badge}
      fz="10"
      style={{
        "--badge-custom-bg-color": badgeInfo.primaryColor,
      }}
    >
      {badgeInfo.name}
    </Badge>
  );
}
