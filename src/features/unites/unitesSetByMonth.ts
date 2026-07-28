import type { ActivityType } from "../analytics/typs";
import  type { ChartItem } from "../filters/type";

 export const formatMonthlyData = (data: ActivityType[]): ChartItem[] => {
  const months = new Map<string, number>();

  data.forEach((item) => {
    const month = new Date(item.week * 1000).toLocaleDateString("en", {
      month: "short",
      year: "numeric",
    });

    months.set(month, (months.get(month) || 0) + item.total);
  });

  return Array.from(months.entries()).map(([label, commits]) => ({
    label,
    commits,
  }));
};