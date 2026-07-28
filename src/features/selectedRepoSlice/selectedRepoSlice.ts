import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface SelectedRepoState {
  owner: string;
  repo: string;
}

const initialState: SelectedRepoState = {
  owner: "facebook",
  repo: "react",
};

const selectedRepoSlice = createSlice({
  name: "selectedRepo",
  initialState,
  reducers: {
    setSelectedRepo: (
      state,
      action: PayloadAction<SelectedRepoState>
    ) => {
      state.owner = action.payload.owner;
      state.repo = action.payload.repo;
    },
  },
});

export const { setSelectedRepo} =
  selectedRepoSlice.actions;

export const selectedRepoReducer = selectedRepoSlice.reducer;
