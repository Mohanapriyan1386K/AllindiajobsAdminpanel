import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  open: false,
  title: "",
  component: null,
  props: {},
  maxWidth: "sm",
};
const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal: (state, action) => {
      state.open = true;
      state.title = action.payload.title || "";
      state.component = action.payload.component || null;
      state.props = action.payload.props || {};
      state.maxWidth = action.payload.maxWidth || "sm";
    },
    closeModal: (state) => {
      state.open = false;
      state.title = "";
      state.component = null;
      state.props = {};
      state.maxWidth = "sm";
    },
  },
});

export const { openModal, closeModal } = modalSlice.actions;

export default modalSlice.reducer;