'use client'

import { useEffect } from "react";
import BackButton from "./BackButton"


export default function Navbar() {


  return (
    <div
      className="fixed top-[59px] left-0 right-0 h-[34px] bg-gray-800 shadow-sm flex items-center"
    >
      <div className="flex items-center w-full px-4">
        {/* Back button */}
        <BackButton/>

        {/* Title */}
        <div className="flex-1 text-center text-white">
          Webview Demo
        </div>
      </div>
    </div>
  )
}