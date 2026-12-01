import { Badge } from "@mantine/core";
import { SPECIALTIES } from "src/contants/specialtyVariants";
import styles from "./SpeciatyBadge.module.scss";

type SpecialtyBadgeProps = {
  variant: keyof typeof SPECIALTIES;
};

export function SpecialtyBadge({ variant }: SpecialtyBadgeProps) {
  const specialty = SPECIALTIES[variant];

  return (
    <Badge
      className={styles.badge}
      fz="10"
      style={{
        "--badge-custom-bg-color": specialty.primaryColor,
      }}
    >
      {specialty.name}
    </Badge>
  );
}
