import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ActivityType } from "../analytics/typs";
import type { bestCommitValueType, ChartItem, FilterType } from "./type";
import { formatWeeklyData } from "../unites/unitesSetByWeek";
import { formatMonthlyData } from "../unites/unitesSetByMonth";
import { formatYearlyData } from "../unites/unitesSetByYear";
import { total } from "../unites/unitesTotalCommits";
import { bestCommit } from "../unites/unitesBestCommites";
import { lowestCommit } from "../unites/unitesLowestCommits";
import { avrageNums } from "../unites/unitesAvrageNumbers";




interface FilterState {
  rawData: ActivityType[];
  chartData: ChartItem[];
  filter: FilterType;
  totalCommit: number;
  BestCommit: bestCommitValueType | undefined
  lowestCommit: bestCommitValueType | undefined
  avrageCommit: number|undefined
}

const initialState: FilterState = {
  rawData: [],
  chartData: [],
  filter: "week",
  totalCommit: 0,
  avrageCommit:0,
  BestCommit: {
    value: 0,
    name: ""
  },
  lowestCommit: {
    value: 0,
    name: ""
  },
};

// ---------------------
// Slice
// ---------------------

const filters = createSlice({
  name: "filtersCommit",
  initialState,
  reducers: {

    setChartData(state, action: PayloadAction<ActivityType[]>) {
      state.rawData = action.payload;
      state.chartData = formatWeeklyData(action.payload);
      state.totalCommit = total(state.chartData)
      state.BestCommit = bestCommit(state.chartData)
      state.lowestCommit = lowestCommit(state.chartData)
      state.avrageCommit = avrageNums(state.chartData,state.totalCommit)
    },

    setFilter(state, action: PayloadAction<FilterType>) {
      state.filter = action.payload;

      switch (action.payload) {
        case "week":
          state.chartData = formatWeeklyData(state.rawData);
          break;

        case "month":
          state.chartData = formatMonthlyData(state.rawData);
          break;

        case "year":
          state.chartData = formatYearlyData(state.rawData);
          break;
      }
      state.BestCommit = bestCommit(state.chartData);
      state.lowestCommit = lowestCommit(state.chartData)
      state.avrageCommit = avrageNums(state.chartData,state.totalCommit)
    },
  },
});

export const { setChartData, setFilter } = filters.actions;

export const filterReducer = filters.reducer;