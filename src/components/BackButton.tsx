'use client'

export default function BackButton() {
  return (
    <button
      onClick={() => console.log("Click back button")}
      className="fixed left-4 top-[89px] z-50 flex items-center justify-center rounded-full bg-gray-800 p-2 shadow-md hover:bg-gray-400"
      aria-label="Go back"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="h-6 w-6"
        color="white"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 19.5L8.25 12l7.5-7.5"
        />
      </svg>
    </button>
  )
}