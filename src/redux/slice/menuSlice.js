import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
const initialState = {
    data: [],
    loading: false,
    error: null
}
export const fetchProducts = createAsyncThunk(
    'menu',
    async () => {
        const res = await fetch('https://starbucks-data.vercel.app/data/Starbucks.json');
        return await res.json();
    }
)
export const counterSlice = createSlice({
    name: 'menu',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
            })
            .addCase(fetchProducts.rejected, (state) => {
                state.loading = false
                state.error = 'Failed to fetch users.'
            })
    }
})
export const { increment, decrement, incrementByAmount } = counterSlice.actions
export default counterSlice.reducer