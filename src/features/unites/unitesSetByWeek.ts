import type { ActivityType } from "../analytics/typs";
import  type { ChartItem } from "../filters/type";

 export const formatWeeklyData = (data: ActivityType[]): ChartItem[] => {
  return data.map((item) => ({
    label: new Date(item.week * 1000).toLocaleDateString("en", {
      month: "short",
      day: "numeric",
    }),
    commits: item.total,
  }));
};