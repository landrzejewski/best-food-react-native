import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

type CounterState = {
  value: number;
};

const initialState: CounterState = {
  value: 0,
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: state => {
      state.value += 1;
    },
    decrement: state => {
      state.value -= 1;
    },
    incrementBy: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

export const {increment, decrement, incrementBy} = counterSlice.actions;

export const incrementAsync =
  (amount: number) => (dispatch: (action: PayloadAction<number>) => void) => {
    setTimeout(() => {
      dispatch(incrementBy(amount));
    }, 5_000);
  };

export const selectCounter = (state: {counter: CounterState}) =>
  state.counter.value;

export default counterSlice.reducer;
