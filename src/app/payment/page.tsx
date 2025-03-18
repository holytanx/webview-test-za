"use client";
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

  return (
    <div className="overflow-y-auto w-full mt-6">
      {categoryMenuFiltered.map((category, categoryIndex) => (
        <div key={categoryIndex} className="p-2 w-full">
          <h2 className="font-bold text-base mb-4">{category.label}</h2>

          <div className="bg-white rounded-xl overflow-hidden shadow-sm w-full">
            {category.items.map((method, methodIndex) => (
              <div
                key={methodIndex}
                className={`h-[75px] border-b border-gray-100 ${
                  methodIndex === category.items.length - 1 ? "border-b-0" : ""
                }`}
              >
                <div className="p-4 flex gap-2 w-full items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-block px-1 text-blue-700 text-xs font-medium rounded-md border border-blue-700">
                        {method.mvp}
                      </span>
                      <span className="text-sm font-medium">
                        {method.label}
                      </span>
                    </div>
                    <p className="text-[10px] w-[280px] text-gray-500 truncate">
                      {method.description}
                    </p>
                  </div>
                  <button
                    onClick={method.onClick}
                    className="text-blue-600 text-sm underline"
                  >
                    ทดสอบ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default withSearchBar(PaymantPage);
