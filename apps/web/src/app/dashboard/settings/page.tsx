"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Trash2, Upload } from "lucide-react"
import { IconBtn } from "@/components/common/IconBtn"
import {
  changePassword,
  deleteProfile,
  updateDisplayPicture,
  updateProfile,
} from "@/services/operations/SettingsAPI"
import { useAppDispatch, useAppSelector } from "@/store"

export default function SettingsPage() {
  const { user } = useAppSelector((state) => state.profile)
  const { token } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()
  const router = useRouter()

  const [imageFile, setImageFile] = useState<File | null>(null)
  const [profileForm, setProfileForm] = useState({
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    dateOfBirth: user?.additionalDetails?.dateOfBirth ?? "",
    gender: user?.additionalDetails?.gender ?? "Prefer not to say",
    contactNumber: user?.additionalDetails?.contactNumber ?? "",
    about: user?.additionalDetails?.about ?? "",
  })
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
  })

  const handleImageUpload = () => {
    if (!imageFile || !token) return
    const formData = new FormData()
    formData.append("displayPicture", imageFile)
    dispatch(updateDisplayPicture(token, formData))
  }

  const handleProfileSave = (e: FormEvent) => {
    e.preventDefault()
    if (!token) return
    dispatch(updateProfile(token, profileForm))
  }

  const handlePasswordSave = (e: FormEvent) => {
    e.preventDefault()
    if (!token) return
    void changePassword(token, passwordForm)
    setPasswordForm({ oldPassword: "", newPassword: "" })
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-medium text-richblack-5">Edit Profile</h1>

      {/* Avatar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-richblack-700 bg-richblack-800 p-8">
        <div className="flex items-center gap-4">
          <img
            src={user?.image ?? "https://api.dicebear.com/5.x/initials/svg?seed=Edvora"}
            alt="Profile avatar"
            className="aspect-square w-[72px] rounded-full object-cover"
          />
          <div className="space-y-2">
            <p className="font-medium text-richblack-5">Change Profile Picture</p>
            <div className="flex items-center gap-3">
              <label className="cursor-pointer rounded-md bg-richblack-700 px-4 py-2 text-sm font-semibold text-richblack-50 hover:bg-richblack-600">
                Select
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setImageFile(e.target.files?.[0] ?? null)
                  }
                />
              </label>
              <IconBtn text="Upload" onclick={handleImageUpload}>
                <Upload className="h-4 w-4" />
              </IconBtn>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <form
        onSubmit={handleProfileSave}
        className="space-y-6 rounded-lg border border-richblack-700 bg-richblack-800 p-8"
      >
        <h2 className="text-lg font-semibold text-richblack-5">
          Profile Information
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="lable-style">First Name</span>
            <input
              type="text"
              className="form-style"
              value={profileForm.firstName}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, firstName: e.target.value }))
              }
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="lable-style">Last Name</span>
            <input
              type="text"
              className="form-style"
              value={profileForm.lastName}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, lastName: e.target.value }))
              }
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="lable-style">Date of Birth</span>
            <input
              type="date"
              className="form-style"
              value={profileForm.dateOfBirth}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, dateOfBirth: e.target.value }))
              }
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="lable-style">Gender</span>
            <select
              className="form-style"
              value={profileForm.gender}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, gender: e.target.value }))
              }
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Non-Binary">Non-Binary</option>
              <option value="Prefer not to say">Prefer not to say</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="lable-style">Contact Number</span>
            <input
              type="tel"
              className="form-style"
              value={profileForm.contactNumber}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, contactNumber: e.target.value }))
              }
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="lable-style">About</span>
            <input
              type="text"
              className="form-style"
              value={profileForm.about}
              onChange={(e) =>
                setProfileForm((p) => ({ ...p, about: e.target.value }))
              }
            />
          </label>
        </div>
        <div className="flex justify-end">
          <IconBtn type="submit" text="Save" />
        </div>
      </form>

      {/* Password */}
      <form
        onSubmit={handlePasswordSave}
        className="space-y-6 rounded-lg border border-richblack-700 bg-richblack-800 p-8"
      >
        <h2 className="text-lg font-semibold text-richblack-5">Password</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="lable-style">Current Password</span>
            <input
              type="password"
              required
              className="form-style"
              value={passwordForm.oldPassword}
              onChange={(e) =>
                setPasswordForm((p) => ({ ...p, oldPassword: e.target.value }))
              }
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="lable-style">New Password</span>
            <input
              type="password"
              required
              className="form-style"
              value={passwordForm.newPassword}
              onChange={(e) =>
                setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))
              }
            />
          </label>
        </div>
        <div className="flex justify-end">
          <IconBtn type="submit" text="Update" />
        </div>
      </form>

      {/* Delete Account */}
      <div className="flex items-start gap-5 rounded-lg border border-pink-700 bg-pink-900 p-8">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pink-700">
          <Trash2 className="h-6 w-6 text-pink-200" />
        </div>
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-richblack-5">
            Delete Account
          </h2>
          <p className="max-w-lg text-sm text-pink-25">
            Deleting your account is permanent and will remove all content and
            enrolled courses associated with it.
          </p>
          <button
            type="button"
            onClick={() => token && dispatch(deleteProfile(token, router.push))}
            className="text-sm font-semibold italic text-pink-300 underline"
          >
            I want to delete my account.
          </button>
        </div>
      </div>
    </div>
  )
}
