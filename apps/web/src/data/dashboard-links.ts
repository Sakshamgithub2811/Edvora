import { ACCOUNT_TYPE, type AccountType } from "@edvora/shared"

export interface SidebarLinkItem {
  id: number
  name: string
  path: string
  type?: AccountType
  icon: "account" | "dashboard" | "courses" | "add" | "enrolled" | "cart"
}

export const sidebarLinks: SidebarLinkItem[] = [
  {
    id: 1,
    name: "My Profile",
    path: "/dashboard/my-profile",
    icon: "account",
  },
  {
    id: 2,
    name: "Dashboard",
    path: "/dashboard/instructor",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "dashboard",
  },
  {
    id: 3,
    name: "My Courses",
    path: "/dashboard/my-courses",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "courses",
  },
  {
    id: 4,
    name: "Add Course",
    path: "/dashboard/add-course",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "add",
  },
  {
    id: 5,
    name: "Enrolled Courses",
    path: "/dashboard/enrolled-courses",
    type: ACCOUNT_TYPE.STUDENT,
    icon: "enrolled",
  },
  {
    id: 7,
    name: "Cart",
    path: "/dashboard/cart",
    type: ACCOUNT_TYPE.STUDENT,
    icon: "cart",
  },
]
