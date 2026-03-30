import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MOCK_USER, MOCK_STYLISTS, MOCK_CONFIG } from "../data/mockData";

export interface UserState {
    currentUser: typeof MOCK_USER;
    stylists: typeof MOCK_STYLISTS;
    config: typeof MOCK_CONFIG;
}

const initialState: UserState = {
    currentUser: MOCK_USER,
    stylists: MOCK_STYLISTS,
    config: MOCK_CONFIG
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setCurrentUser: (state, action: PayloadAction<any>) => {
            state.currentUser = action.payload;
        }
    }
});

export const { setCurrentUser } = userSlice.actions;
export default userSlice.reducer;
