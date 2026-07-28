import type { ActivityType } from "../analytics/typs";
import  type { ChartItem } from "../filters/type";


export const formatYearlyData = (data: ActivityType[]): ChartItem[] => {
  const years = new Map<string, number>();

  data.forEach((item) => {
    const year = new Date(item.week * 1000).getFullYear().toString();

    years.set(year, (years.get(year) || 0) + item.total);
  });

  return Array.from(years.entries()).map(([label, commits]) => ({
    label,
    commits,
  }));
};