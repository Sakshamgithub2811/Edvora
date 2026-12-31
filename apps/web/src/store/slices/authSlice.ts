import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { AccountType } from "@edvora/shared"
import { safeGetItem } from "../storage"

export interface SignupData {
  accountType: AccountType
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
}

export interface AuthState {
  signupData: SignupData | null
  loading: boolean
  token: string | null
}

const initialState: AuthState = {
  signupData: null,
  loading: false,
  token: safeGetItem<string | null>("token", null),
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSignupData(state, action: PayloadAction<SignupData | null>) {
      state.signupData = action.payload
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
    setToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload
    },
  },
})

export const { setSignupData, setLoading, setToken } = authSlice.actions
export default authSlice.reducer
