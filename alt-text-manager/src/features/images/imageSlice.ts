import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchImages } from "../../services/imageService";
import { ImageItem } from "./imageTypes";

interface ImageState {
  images: ImageItem[];
  loading: boolean;
}

const initialState: ImageState = {
  images: [],
  loading: false,
};

export const getImages = createAsyncThunk("images/getImages", async () => {
  return await fetchImages();
});

const imageSlice = createSlice({
  name: "images",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getImages.pending, (state) => {
        state.loading = true;
      })
      .addCase(getImages.fulfilled, (state, action) => {
        state.images = action.payload.data.images;
        state.loading = false;
      });
  },
});

export default imageSlice.reducer;