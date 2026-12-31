import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface ViewCourseState {
  courseSectionData: unknown[]
  courseEntireData: Record<string, unknown> | unknown[]
  completedLectures: string[]
  totalNoOfLectures: number
}

const initialState: ViewCourseState = {
  courseSectionData: [],
  courseEntireData: [],
  completedLectures: [],
  totalNoOfLectures: 0,
}

const viewCourseSlice = createSlice({
  name: "viewCourse",
  initialState,
  reducers: {
    setCourseSectionData: (state, action: PayloadAction<unknown[]>) => {
      state.courseSectionData = action.payload
    },
    setEntireCourseData: (
      state,
      action: PayloadAction<Record<string, unknown> | unknown[]>
    ) => {
      state.courseEntireData = action.payload
    },
    setTotalNoOfLectures: (state, action: PayloadAction<number>) => {
      state.totalNoOfLectures = action.payload
    },
    setCompletedLectures: (state, action: PayloadAction<string[]>) => {
      state.completedLectures = action.payload
    },
    updateCompletedLectures: (state, action: PayloadAction<string>) => {
      state.completedLectures = [...state.completedLectures, action.payload]
    },
  },
})

export const {
  setCourseSectionData,
  setEntireCourseData,
  setTotalNoOfLectures,
  setCompletedLectures,
  updateCompletedLectures,
} = viewCourseSlice.actions
export default viewCourseSlice.reducer
