"use client";
import FromPayment from "../../components/FormPayment";

import React, { useEffect, useState } from "react";

export default function PaymantPage() {
  // const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    window.bridge = {
      openPwPCallbackError: null,
    };
  }, []);

  // useEffect(() => {
  //   setIsMounted(true);
  // }, []);

  // if (!isMounted) {
  //   return null;
  // }

  return (
    <div className="">
      <FromPayment />
    </div>
  );
}
