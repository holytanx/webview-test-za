"use client";

import React from "react";
import { useRouter } from "next/navigation";
import withSearchBar from "@/hoc/withSearchBar";
import CategoryMenu from "@/components/CategoryMenu";

type Props = {
  selectedMvp: string;
  searchQuery: string;
};

function EventListenerPage({ selectedMvp, searchQuery }: Props) {
  const categoryMenu: CategoryMenu[] = [
    {
      label: "Event Listener",
      items: [
        {
          label: "onBackPressed",
          description: "Trigger when user press android back button",
          mvp: "MVP 2.3",
          onClick: () => {
            router.push("/event-listener/on-back-pressed");
          },
        },
      ],
    },
  ];

  const categoryMenuFiltered = categoryMenu
    .map((category) => ({
      ...category,
      items: category.items
        .filter((item) => {
          return (
            item.mvp === selectedMvp ||
            selectedMvp === "All" ||
            selectedMvp === ""
          );
        })
        .filter((item) => {
          return item.label.toLowerCase().includes(searchQuery.toLowerCase());
        }),
    }))
    .filter((category) => category.items.length > 0);

  const router = useRouter();

  return <CategoryMenu categoryMenu={categoryMenuFiltered} />;
}

export default withSearchBar(EventListenerPage);
