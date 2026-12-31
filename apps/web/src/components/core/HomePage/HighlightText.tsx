export function HighlightText({ text }: { text: string }) {
  return (
    <span className="bg-gradient-to-b from-[#1FA2FF] via-[#12D8FA] to-[#A6FFCB] bg-clip-text font-bold text-transparent">
      {" "}
      {text}
    </span>
  )
}
