import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { LanguagesResponse, ContriButionDataType, ActivityType, UserDataType, RepoParams, SearchType } from "./typs";



export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_URL
    }),
    endpoints: (builder) => ({
        getLanguage: builder.query<LanguagesResponse, RepoParams>({
            query: ({ owner, repo }) => `languages/${owner}/${repo}`,
        }),

        getRepo: builder.query<UserDataType, RepoParams>({
            query: ({ owner, repo }) => `repo/${owner}/${repo}`
        }),

        getStatesActivity: builder.query<ActivityType[], RepoParams>({
            query: ({ owner, repo }) => `activity/${owner}/${repo}`
        }),

        getSearchItem: builder.query<SearchType, { query: string }>({
            query: ({ query }) => `search?q=${encodeURIComponent(query)}`,
        }),
        getContriButionData: builder.query<ContriButionDataType[], RepoParams>({
            query: ({ owner, repo }) => `contributors/${owner}/${repo}`
        })
    }),
})

console.log(import.meta.env.VITE_API_URL);




export const { useGetLanguageQuery, useGetRepoQuery, useGetStatesActivityQuery, useGetSearchItemQuery, useGetContriButionDataQuery } = api;