import { apiSlice } from "./apiSlice";

//const USERS_URL = '/api/users';
//const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_URL = "/api/users"; 

export const usersApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (data) => ({
                url: `${API_URL}/auth`,
                method: 'POST',
                body: data,
            }),
        }),
        register: builder.mutation({
            query: (data) => ({
                url: `${API_URL}/register`,
                method: 'POST',
                body: data,
            }),
        }),
        logout: builder.mutation({
            query: () => ({
                url: `${API_URL}/logout`,
                method: 'POST',
            })
        }),
        updateUser: builder.mutation({
            query: (data) => ({
                url: `${API_URL}/profile`,
                method: 'PUT',
                body: data,
            }),
        
        }),
        
    }),
});

export const { useGetUsersQuery,useLoginMutation,useLogoutMutation,useRegisterMutation,useUpdateUserMutation } = usersApiSlice;
