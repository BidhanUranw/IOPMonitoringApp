import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Patient } from '../types';

interface AuthState {
  patient: Patient | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  patient: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<Patient>) => {
      state.isLoading = false;
      state.isAuthenticated = true;
      state.patient = action.payload;
      state.error = null;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.isAuthenticated = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.patient = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    updateIOPReading: (state, action: PayloadAction<number>) => {
      if (state.patient) {
        state.patient.currentIOP = action.payload;
        state.patient.lastReadingTime = new Date().toISOString();
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  updateIOPReading,
  clearError,
} = authSlice.actions;

export default authSlice.reducer;