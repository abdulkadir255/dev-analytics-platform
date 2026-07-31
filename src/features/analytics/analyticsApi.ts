import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import  type {  LanguagesResponse,ContriButionDataType, ActivityType,  UserDataType,  RepoParams, SearchType } from "./typs";



export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://api.github.com/"
    }),
    endpoints: (builder) => ({
        getLanguage: builder.query<LanguagesResponse,RepoParams>({
            query: ({owner, repo}) => `repos/${owner}/${repo}/languages`,
        }),

        getRepo: builder.query<UserDataType,RepoParams>({
            query: ({owner,repo}) => `repos/${owner}/${repo}`
        }),

        getStatesActivity: builder.query<ActivityType[],RepoParams>({
            query: ({owner,repo})=> `repos/${owner}/${repo}/stats/commit_activity`
        }),

        getSearchItem: builder.query<SearchType, {query: string}>({
             query: ({query}) => `search/repositories?q=${query}&sort=stars&order=desc`,
        }),
        getContriButionData: builder.query<ContriButionDataType[],RepoParams>({
             query: ({owner,repo})=> `repos/${owner}/${repo}/contributors`
        })
    }),
})


export const { useGetLanguageQuery,useGetRepoQuery,useGetStatesActivityQuery, useGetSearchItemQuery,useGetContriButionDataQuery} = api;