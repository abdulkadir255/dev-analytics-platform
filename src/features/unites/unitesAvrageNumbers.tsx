
import type { ChartItem } from "../filters/type";

export const avrageNums = (data: ChartItem[],total:number): number | undefined => {

    if (data.length === 0) return;
    const avrageNum = Number((total / data.length).toFixed(1))
    
    // console.log(avrageNum)
    return avrageNum
}