import { differenceInDays, format, isToday } from "date-fns";

export const formatDifferenceDate = (date: Date) => {
  const hoy = new Date();

  if (isToday(date)) {
    return format(date, "HH:mm a");
  }
  const diferenciaDias = differenceInDays(hoy, date);

  if (diferenciaDias === 1) {
    return "ayer";
  }
  if (diferenciaDias === 2) {
    return "anteayer";
  }
  if (diferenciaDias > 2 && diferenciaDias <= 7) {
    return `hace ${diferenciaDias} días`;
  }

  return format(date, "dd/MM/yy");
};
