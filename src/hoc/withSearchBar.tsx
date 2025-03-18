import SearchBar from "@/components/SearchBar";
import React, { useState } from "react";

interface WithSearchBarProps {
  selectedMvp: MVP | "All";
  searchQuery: string;
}

function withSearchBar(
  WrappedComponent: React.ComponentType<WithSearchBarProps>
) {
  return function WithSearchBar() {
    const [selectedMvp, setSelectedMvp] = useState<MVP | "All">("All");
    const [searchQuery, setSearchQuery] = useState<string>("");
    return (
      <>
        <SearchBar
          selectedMvp={selectedMvp}
          setSelectedMvp={setSelectedMvp}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <WrappedComponent selectedMvp={selectedMvp} searchQuery={searchQuery} />
      </>
    );
  };
}

export default withSearchBar;
