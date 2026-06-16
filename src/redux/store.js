import { configureStore } from "@reduxjs/toolkit";
import { postsReducer } from './slices/posts'
import { authReducer } from './slices/auth'
import { carsReducer } from './slices/cars'

const store = configureStore({
    reducer: {
        posts: postsReducer,
        auth: authReducer,
        cars: carsReducer,
    }
})

export default store