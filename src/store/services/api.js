import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const _baseUrl = '/api';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: _baseUrl }),
  endpoints: (builder) => ({
    getModules: builder.query({
      query: () => '/modules',
    }),
    getModuleById: builder.query({
      query: (id) => `/modules/${id}`,
    }),
    getHomePage: builder.query({
      query: () => '/homePage',
    }),
  }),
});

export const { useGetModulesQuery, useGetHomePageQuery, useGetModuleByIdQuery } = api;
