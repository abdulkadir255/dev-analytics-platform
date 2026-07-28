import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "@/app/store";
import { useGetStatesActivityQuery } from "@/features/analytics/analyticsApi"

import {
  ResponsiveContainer,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Line,
} from "recharts";
import { useEffect } from "react";
import { setChartData} from "@/features/filters/filters";

const CommitGraph = () => {
  const { owner, repo } = useSelector(
    (state: RootState) => state.selectedRepo
  )

  const { data, isLoading } = useGetStatesActivityQuery({ owner, repo })


  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    if (data) {
      dispatch(setChartData(data));
    }
  }, [data, dispatch]);

  const chartData = useSelector(
    (state: RootState) => state.filtersCommit.chartData
  )


  if (isLoading || !data) return null;

  return (
    <>
      <div className="h-87.5 w-full font-Kameron">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}  >
            <XAxis dataKey="label" />
            <CartesianGrid strokeDasharray="2 2" opacity={0.2} />
            <YAxis width={30} />
            <Tooltip cursor={{
              fill: "rgba(59,130,246,0.08)",
            }} contentStyle={{
              backgroundColor: "#1f2937",
              border: "none",
              borderRadius: "8px",
              color: "#fff",
            }}
              labelStyle={{
                color: "#60a5fa",
                fontWeight: "bold",
              }}
              itemStyle={{
                color: "#fff",
              }} />
            <Line dataKey="commits"
              isAnimationActive
              animationDuration={1200}
              animationBegin={200}
              animationEasing="ease-out"
              fill="#9ca3af"
               />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  )
}

export default CommitGraph
