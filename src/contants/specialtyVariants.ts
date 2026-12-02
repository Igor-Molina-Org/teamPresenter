import type { BadgeType } from "src/types/badge";

export const SPECIALTIES: Record<string, BadgeType> = {
  PC: { primaryColor: "#657DB6", name: "Policy Center" },
  BC: { primaryColor: "#F8871E", name: "Billing Center" },
  CC: { primaryColor: "#1AB34C", name: "Claim Center" },
  CM: { primaryColor: "#32CACA", name: "Contact Manager" },
  JT: { primaryColor: "#AE3EC9", name: "Jutro" },
  IN: { primaryColor: "#A61E4D", name: "Integrações" },
  TM: { primaryColor: "#087E8B", name: "PM / PO" },
};
