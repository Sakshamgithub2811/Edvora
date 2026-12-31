import { toast } from "react-hot-toast"
import { apiConnector } from "../apiConnector"
import { catalogData } from "../apis"

export async function getCatalogPageData(categoryId: string): Promise<unknown> {
  const toastId = toast.loading("Loading...")
  let result: unknown = null
  try {
    const response = await apiConnector<{ success: boolean; message?: string }>(
      "POST",
      catalogData.CATALOGPAGEDATA_API,
      { categoryId }
    )
    if (!response?.data?.success) {
      throw new Error("Could Not Fetch Category page data.")
    }
    result = response.data
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Could Not Fetch Category page data."
    toast.error(message)
  } finally {
    toast.dismiss(toastId)
  }
  return result
}
