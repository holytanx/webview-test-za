"use client";

import { SearchOutlined } from "@ant-design/icons";
import React from "react";

type FilterOption = MVP | "All";

type Props = {
  selectedMvp: FilterOption;
  setSelectedMvp: (mvp: FilterOption) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
};

function SearchBar({
  selectedMvp,
  setSelectedMvp,
  searchQuery,
  setSearchQuery,
}: Props) {
  const mvpOptions: FilterOption[] = [
    "All",
    "MVP 1",
    "MVP 2.2",
    "MVP 2.3",
    "MVP 3",
    "MVP 3.1",
    "VB 0.5",
    "MVP Referral",
    "MVP DGM",
    "MVP VA",
    "MVP MFOA",
  ];
  return (
    <div className="w-full bg-white">
      <div className="p-2 bg-white">
        <div className="relative rounded-lg flex items-center px-3 py-2 border">
          <SearchOutlined size={18} className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search APIs..."
            className="w-full outline-none text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="py-4 flex gap-2 overflow-x-auto">
          {mvpOptions.map((mvp) => (
            <button
              key={mvp}
              onClick={() => setSelectedMvp(mvp)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap ${
                selectedMvp === mvp
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {mvp}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
