import type { ChartItem } from "../filters/type"
import type { bestCommitValueType } from "../filters/type";


export const lowestCommit = (data: ChartItem[]):bestCommitValueType | undefined => {
    if (data.length === 0) return;
    const lowestCommitValue:bestCommitValueType = {
        value: data[0].commits,
        name: "" 
    }
        data.forEach((item) => {
            if (item.commits < lowestCommitValue.value) {
                lowestCommitValue.value = item.commits,
                    lowestCommitValue.name = item.label
            }
        })

        // console.log(lowestCommitValue.name);
        
    return lowestCommitValue
}