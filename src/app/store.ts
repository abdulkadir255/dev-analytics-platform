import { configureStore } from "@reduxjs/toolkit";
import { api } from "../features/analytics/analyticsApi";
import { selectedRepoReducer } from "@/features/selectedRepoSlice/selectedRepoSlice";
import { filterReducer } from "@/features/filters/filters";



export const store = configureStore({
    reducer: {
        [api.reducerPath]: api.reducer,
        selectedRepo: selectedRepoReducer,
        filtersCommit: filterReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware),
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;