import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://api.github.com/repos/facebook/react/"
    }),
    endpoints: (builder) => ({
        getPosts: builder.query({
            query: () => 'languages',
        }),
    })
})

export const { useGetPostsQuery } = api;