import { Router } from "express"
import { auth, isAdmin, isInstructor, isStudent } from "../../middleware/auth.js"
import {
  categoryPageDetails,
  createCategory,
  createCourse,
  createRating,
  createSection,
  createSubSection,
  deleteCourse,
  deleteSection,
  deleteSubSection,
  editCourse,
  getAllCourses,
  getAllRating,
  getAverageRating,
  getCourseDetails,
  getFullCourseDetails,
  getInstructorCourses,
  showAllCategories,
  updateCourseProgress,
  updateSection,
  updateSubSection,
} from "./course.controller.js"

const router = Router()

router.post("/createCourse", auth, isInstructor, createCourse)
router.post("/editCourse", auth, isInstructor, editCourse)
router.post("/addSection", auth, isInstructor, createSection)
router.post("/updateSection", auth, isInstructor, updateSection)
router.post("/deleteSection", auth, isInstructor, deleteSection)
router.post("/addSubSection", auth, isInstructor, createSubSection)
router.post("/updateSubSection", auth, isInstructor, updateSubSection)
router.post("/deleteSubSection", auth, isInstructor, deleteSubSection)
router.get("/getInstructorCourses", auth, isInstructor, getInstructorCourses)
router.get("/getAllCourses", getAllCourses)
router.post("/getCourseDetails", getCourseDetails)
router.post("/getFullCourseDetails", auth, getFullCourseDetails)
router.post("/updateCourseProgress", auth, isStudent, updateCourseProgress)
router.delete("/deleteCourse", auth, deleteCourse)

router.post("/createCategory", auth, isAdmin, createCategory)
router.get("/showAllCategories", showAllCategories)
router.post("/getCategoryPageDetails", categoryPageDetails)

router.post("/createRating", auth, isStudent, createRating)
router.get("/getAverageRating", getAverageRating)
router.get("/getReviews", getAllRating)

export default router
