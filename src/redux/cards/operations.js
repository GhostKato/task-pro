import { createAsyncThunk } from "@reduxjs/toolkit";
import { taskProApi, setAuthHeader } from "../../config/taskProApi";
import { toast } from "react-toastify";

const applyAuthToken = (thunkAPI) => {
  const token = thunkAPI.getState().auth?.token;
  if (token) {
    setAuthHeader(token);
  }
};

export const addCard = createAsyncThunk(
  "cards/addCard",
  async ({ columnId, data }, thunkAPI) => {
    try {
      applyAuthToken(thunkAPI);
      const response = await taskProApi.post(`/cards/${columnId}`, data);

      toast.success("The card is created!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "light",
      });

      return response.data;
    } catch (error) {
      toast.error("Error, please try again later!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "light",
      });

      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// PATCH cards/:id - Оновлює існуючу картку за її ID (cardId) з новими даними (data).
export const updateCard = createAsyncThunk(
  "cards/updateCard",
  async ({ cardId, data }, thunkAPI) => {
    try {
      applyAuthToken(thunkAPI);
      const response = await taskProApi.patch(`/cards/${cardId}`, data);

      toast.success("Card updated!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "light",
      });

      return response.data;
    } catch (error) {
      toast.error("Error, please try again later!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "light",
      });

      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const deleteCard = createAsyncThunk(
  "cards/deleteCard",
  async (cardId, thunkAPI) => {
    try {
      applyAuthToken(thunkAPI);
      await taskProApi.delete(`/cards/${cardId}`);

      toast.success("Card removed!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "light",
      });

      return cardId;
    } catch (error) {
      toast.error("Error, please try again later!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "light",
      });

      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const replaceCard = createAsyncThunk(
  "cards/replaceCard",
  async ({ cardId, newColumnId, columnId }, thunkAPI) => {
    try {
      applyAuthToken(thunkAPI);
      const data = { columnId: newColumnId };

      const response = await taskProApi.patch(`/cards/replace/${cardId}`, data);

      toast.success("Card moved!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "light",
      });

      return { ...response.data, oldColumnId: columnId };
    } catch (error) {
      toast.error("Error, please try again later!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "light",
      });

      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
