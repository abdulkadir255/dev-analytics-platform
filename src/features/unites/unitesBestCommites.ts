import type { ChartItem } from "../filters/type"
import type { bestCommitValueType } from "../filters/type";


export const bestCommit = (data: ChartItem[]):bestCommitValueType | undefined => {
    if (data.length === 0) return;
    const bestCommitValue:bestCommitValueType = {
        value: data[0].commits,
        name: "" 
    }
        data.forEach((item) => {
            if (item.commits > bestCommitValue.value) {
                bestCommitValue.value = item.commits,
                bestCommitValue.name = item.label
            }
        })
        // console.log(bestCommitValue.name7);
        
    return bestCommitValue
}
