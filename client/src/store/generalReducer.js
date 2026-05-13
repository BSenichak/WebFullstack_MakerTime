import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    audios: [],
    loading: false,
    error: null,
    audio: null,
};

const generalReducer = createSlice({
    name: "general",
    initialState,
    reducers: {
        setAudio: (state, action) => {
            state.audio = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getAudios.pending, (state) => {
            state.audios = [];
            state.loading = true;
        });
        builder.addCase(getAudios.fulfilled, (state, action) => {
            state.audios = action.payload;
            state.loading = false;
        });
        builder.addCase(getAudios.rejected, (state, action) => {
            state.error = action.error;
            state.loading = false;
        });
        builder.addCase(searchAudio.pending, (state) => {
            state.audios = [];
            state.loading = true;
        });
        builder.addCase(searchAudio.fulfilled, (state, action) => {
            state.audios = action.payload;
            state.loading = false;
        });
        builder.addCase(searchAudio.rejected, (state, action) => {
            state.error = action.error;
            state.loading = false;
        });
    },
});

export let getAudios = createAsyncThunk(
    "general/getAudios",
    async (_, { rejectWithValue }) => {
        try {
            let response = await fetch("http://localhost:3000/audios");
            if (!response.ok) return rejectWithValue(response.error);
            let data = await response.json();
            return data;
        } catch (error) {
            throw rejectWithValue(error.message);
        }
    },
);

export let searchAudio = createAsyncThunk(
    "general/searchAudio",
    async (text, { rejectWithValue, signal }) => {
        try {
            let response = await fetch("http://localhost:3000/search", {
                method: "POST",
                body: JSON.stringify({data: text}),
                headers: {
                    "content-type": "application/json"
                },
                signal
            });
            if (!response.ok) return rejectWithValue(response.error);
            let data = await response.json();
            return data;
        } catch (error) {
            throw rejectWithValue(error.message);
        }
    },
);

export const { setAudio } = generalReducer.actions;

export default generalReducer.reducer;
