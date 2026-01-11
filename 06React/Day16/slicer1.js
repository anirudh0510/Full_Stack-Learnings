import { createAsyncThunk } from "@reduxjs/toolkit";

//createasyncthunk

//{type:"Coin/fetch" ,payload:}

const FetchData = createAsyncThunk(
  //action:type:payload
  "Coin/fetch",
  async (args, thunkAPI) => {
    try {
      const response = await fetch("");
      const data = await response.json();
      return data;
    } catch (eror) {
      return rejectWithValue("Error hai bhai");
    }
  }
);
