"use client"

export interface TabOption<T extends string = string> {
  id: number
  tabName: string
  type: T
}

interface TabProps<T extends string> {
  tabData: TabOption<T>[]
  field: T
  setField: (value: T) => void
}

export function Tab<T extends string>({ tabData, field, setField }: TabProps<T>) {
  return (
    <div
      style={{ boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)" }}
      className="my-6 flex max-w-max gap-x-1 rounded-full bg-richblack-800 p-1"
    >
      {tabData.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => setField(tab.type)}
          className={`rounded-full px-5 py-2 transition-all duration-200 ${
            field === tab.type
              ? "bg-richblack-900 text-richblack-5"
              : "bg-transparent text-richblack-200 hover:text-richblack-50"
          }`}
        >
          {tab.tabName}
        </button>
      ))}
    </div>
  )
}
