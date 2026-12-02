import { formatDuration, intervalToDuration } from "date-fns";
import { ptBR } from "date-fns/locale";

export const getExperienceTime = (date: string) => {
  const duration = intervalToDuration({
    start: new Date(date),
    end: new Date(),
  });

  const years = duration.years ?? 0;
  const months = duration.months ?? 0;

  const formatted = formatDuration(duration, {
    format: ["years", "months"],
    delimiter: " e ",
    locale: ptBR,
  });

  if (years >= 10 || months >= 10) {
    return formatted.replace("meses", "m.").replace("mês", "m.");
  }

  return formatted;
};
