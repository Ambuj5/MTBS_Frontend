import { createSlice } from '@reduxjs/toolkit';

interface UserState {
  isAuthenticated: boolean;
  user: null;
}

const initialState: UserState = {
  // ✅ Always authenticated (no auth system anymore)
  isAuthenticated: true,
  user: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
});

export default userSlice.reducer;
