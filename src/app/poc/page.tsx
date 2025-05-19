"use client";
import CategoryMenu from "@/components/CategoryMenu";
import withSearchBar from "@/hoc/withSearchBar";
import { useRouter } from "next/navigation";

import { useEffect } from "react";

type Props = {
  selectedMvp: string;
  searchQuery: string;
};

function PaymantPage({ selectedMvp, searchQuery }: Props) {
  const router = useRouter();
  const onOpenW1SClose = () => {
    router.push("/poc/open-w1s-close");
  };
  const onCloseOpen = () => {
    router.push("/poc/close-open");
  };
  const onOpenW1SClosePt = () => {
    router.push("/poc/open-w1s-close-pt");
  };
  const onOpenClosePt = () => {
    router.push("/poc/open-close-pt");
  };

  const categoryMenu: CategoryMenu[] = [
    {
      label: "POC",
      items: [
        {
          label: "openInternalDeepLink wait 1 sec then closeWebView",
          description: "",
          onClick: onOpenW1SClose,
          mvp: "MVP 3",
        },
        {
          label: "closeWebView with openInternalDeepLink",
          description: "",
          onClick: onCloseOpen,
          mvp: "MVP 3",
        },
        {
          label: "openInternalDeepLink wait 1 sec then closeToPaotangHome",
          description: "",
          onClick: onOpenW1SClosePt,
          mvp: "MVP 3",
        },
        {
          label: "openInternalDeepLink with closeToPaotangHome",
          description: "",
          onClick: onOpenClosePt,
          mvp: "MVP 3",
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

  useEffect(() => {
    window.bridge = {
      openPwPCallbackError: null,
      openPaymentCallbackError: null,
    };
  }, []);

  return <CategoryMenu categoryMenu={categoryMenuFiltered} />;
}

export default withSearchBar(PaymantPage);
