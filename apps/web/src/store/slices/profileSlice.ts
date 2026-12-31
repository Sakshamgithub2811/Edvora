import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { AccountType } from "@edvora/shared"

export interface UserAdditionalDetails {
  gender?: string | null
  dateOfBirth?: string | null
  about?: string | null
  contactNumber?: string | null
}

export interface UserProfile {
  _id: string
  id?: string
  firstName: string
  lastName: string
  email: string
  accountType: AccountType
  image: string
  additionalDetails?: UserAdditionalDetails
  courses?: unknown[]
}

export interface ProfileState {
  user: UserProfile | null
  loading: boolean
}

const initialState: ProfileState = {
  user: null,
  loading: false,
}

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<UserProfile | null>) {
      state.user = action.payload
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
  },
})

export const { setUser, setLoading } = profileSlice.actions
export default profileSlice.reducer
