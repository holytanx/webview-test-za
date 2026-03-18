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
  const onClickOpenPwP = () => {
    router.push("/payment/open-pwp");
  };

  const onClickOpenPayment = () => {
    router.push("/payment/open-payment");
  };

  const onClickGeneratePaySlip = () => {
    router.push("/payment/generate-pay-slip");
  };


  const categoryMenu: CategoryMenu[] = [
    {
      label: "Payment",
      items: [
        {
          label: "openPWP (Deprecated)",
          description: "Trigger payment workflows",
          mvp: "MVP 1",
          onClick: onClickOpenPwP,
        },
        {
          label: "openPayment",
          description: "Trigger payment workflows",
          mvp: "MVP 3",
          onClick: onClickOpenPayment,
        },
        {
          label: "generatePaySlip",
          description: "Trigger generate pay slip",
          mvp: "MVP Slip",
          onClick: onClickGeneratePaySlip,
        }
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
  useEffect(() => {
    window.bridge = {
      openPwPCallbackError: null,
      openPaymentCallbackError: null,
    };
  }, []);

  return <CategoryMenu categoryMenu={categoryMenuFiltered} />;
}

export default withSearchBar(PaymantPage);
