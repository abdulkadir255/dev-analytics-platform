import type { ChartItem } from "../filters/type";


export const total = (data: ChartItem[]): number =>
  data.reduce((total, item) => total + item.commits, 0);