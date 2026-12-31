"use client"

import { useRouter } from "next/navigation"
import { Edit } from "lucide-react"
import { IconBtn } from "@/components/common/IconBtn"
import { useAppSelector } from "@/store"
import { formatDate } from "@/utils/dateFormatter"

export default function MyProfilePage() {
  const { user } = useAppSelector((state) => state.profile)
  const router = useRouter()

  return (
    <div>
      <h1 className="mb-10 text-3xl font-medium text-richblack-5">My Profile</h1>

      {/* Profile Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-richblack-700 bg-richblack-800 p-8 px-10">
        <div className="flex items-center gap-x-4">
          <img
            src={user?.image ?? "https://api.dicebear.com/5.x/initials/svg?seed=Edvora"}
            alt={`profile-${user?.firstName ?? "user"}`}
            className="aspect-square w-[78px] rounded-full object-cover"
          />
          <div className="space-y-1">
            <p className="text-lg font-semibold text-richblack-5">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-sm text-richblack-300">{user?.email}</p>
          </div>
        </div>
        <IconBtn
          text="Edit"
          onclick={() => router.push("/dashboard/settings")}
        >
          <Edit className="h-4 w-4" />
        </IconBtn>
      </div>

      {/* About */}
      <div className="my-8 flex flex-col gap-y-6 rounded-lg border border-richblack-700 bg-richblack-800 p-8 px-10">
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-richblack-5">About</p>
          <IconBtn
            text="Edit"
            onclick={() => router.push("/dashboard/settings")}
          >
            <Edit className="h-4 w-4" />
          </IconBtn>
        </div>
        <p className="text-sm font-medium text-richblack-300">
          {user?.additionalDetails?.about ?? "Write Something About Yourself"}
        </p>
      </div>

      {/* Personal Details */}
      <div className="my-8 flex flex-col gap-y-8 rounded-lg border border-richblack-700 bg-richblack-800 p-8 px-10">
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-richblack-5">
            Personal Details
          </p>
          <IconBtn
            text="Edit"
            onclick={() => router.push("/dashboard/settings")}
          >
            <Edit className="h-4 w-4" />
          </IconBtn>
        </div>
        <div className="grid max-w-[550px] grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-sm text-richblack-400">First Name</p>
            <p className="text-sm font-medium text-richblack-5">
              {user?.firstName}
            </p>
          </div>
          <div>
            <p className="mb-1 text-sm text-richblack-400">Last Name</p>
            <p className="text-sm font-medium text-richblack-5">
              {user?.lastName}
            </p>
          </div>
          <div>
            <p className="mb-1 text-sm text-richblack-400">Email</p>
            <p className="text-sm font-medium text-richblack-5">
              {user?.email}
            </p>
          </div>
          <div>
            <p className="mb-1 text-sm text-richblack-400">Phone Number</p>
            <p className="text-sm font-medium text-richblack-5">
              {user?.additionalDetails?.contactNumber ?? "Add Contact Number"}
            </p>
          </div>
          <div>
            <p className="mb-1 text-sm text-richblack-400">Gender</p>
            <p className="text-sm font-medium text-richblack-5">
              {user?.additionalDetails?.gender ?? "Add Gender"}
            </p>
          </div>
          <div>
            <p className="mb-1 text-sm text-richblack-400">Date Of Birth</p>
            <p className="text-sm font-medium text-richblack-5">
              {formatDate(user?.additionalDetails?.dateOfBirth) ||
                "Add Date Of Birth"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
