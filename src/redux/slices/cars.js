import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios'; // Переконайся, що шлях правильний


export const fetchCars = createAsyncThunk('cars/fetchCars', async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.brand) params.append('brand', filters.brand);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.year) params.append('year', filters.year);
    if (filters.fuelType) params.append('fuelType', filters.fuelType);
    if (filters.transmission) params.append('transmission', filters.transmission);
    if (filters.bodyType) params.append('bodyType', filters.bodyType);
    if (filters.region) params.append('region', filters.region);
    
    const { data } = await axios.get(`/cars?${params.toString()}`);
    return data;
});


export const fetchMyCars = createAsyncThunk('cars/fetchMyCars', async () => {
    const { data } = await axios.get('/cars/my');
    return data;
});


export const fetchCreateCar = createAsyncThunk('cars/fetchCreateCar', async (params) => {
    const { data } = await axios.post('/cars', params);
    return data;
});

export const fetchRemoveCar = createAsyncThunk('cars/fetchRemoveCar', async (id) => {
    await axios.delete(`/cars/${id}`);
    return id;
});

export const fetchPendingCars = createAsyncThunk('cars/fetchPendingCars', async () => {
    const { data } = await axios.get('/admin/cars');
    return data;
});

const initialState = {
    cars: { items: [], status: 'loading' },
    myCars: { items: [], status: 'loading' },
    pendingCars: { items: [], status: 'loading' },
};

const carsSlice = createSlice({
    name: 'cars',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            
            .addCase(fetchCars.pending, (state) => {
                state.cars.status = 'loading';
                state.cars.items = [];
            })
            .addCase(fetchCars.fulfilled, (state, action) => {
                state.cars.items = action.payload;
                state.cars.status = 'loaded';
            })
            .addCase(fetchCars.rejected, (state) => {
                state.cars.items = [];
                state.cars.status = 'error';
            })
            
            .addCase(fetchMyCars.pending, (state) => {
                state.myCars.status = 'loading';
                state.myCars.items = [];
            })
            .addCase(fetchMyCars.fulfilled, (state, action) => {
                state.myCars.items = action.payload;
                state.myCars.status = 'loaded';
            })
            .addCase(fetchMyCars.rejected, (state) => {
                state.myCars.items = [];
                state.myCars.status = 'error';
            })
            
            .addCase(fetchCreateCar.pending, (state) => {
                state.cars.status = 'loading';
            })
            .addCase(fetchCreateCar.fulfilled, (state, action) => {
                state.cars.status = 'loaded';
                
                state.cars.items.unshift(action.payload);
            })
            .addCase(fetchCreateCar.rejected, (state) => {
                state.cars.status = 'error';
            })
            
            .addCase(fetchRemoveCar.fulfilled, (state, action) => {
                state.cars.items = state.cars.items.filter((obj) => obj._id !== action.payload);
                state.myCars.items = state.myCars.items.filter((obj) => obj._id !== action.payload);
            })
            
            .addCase(fetchPendingCars.pending, (state) => {
                state.pendingCars.status = 'loading';
                state.pendingCars.items = [];
            })
            .addCase(fetchPendingCars.fulfilled, (state, action) => {
                state.pendingCars.items = action.payload;
                state.pendingCars.status = 'loaded';
            })
            .addCase(fetchPendingCars.rejected, (state) => {
                state.pendingCars.items = [];
                state.pendingCars.status = 'error';
            });
    },
});

export const carsReducer = carsSlice.reducer;