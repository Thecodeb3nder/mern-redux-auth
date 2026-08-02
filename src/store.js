import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice.js';
import{apiSlice} from './slices/apiSlice.js';

const store = configureStore({
    reducer: {
        // Add your reducers here
        auth: authReducer,
        [apiSlice.reducerPath]: apiSlice.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
    devTools: true,
});

export default store;
