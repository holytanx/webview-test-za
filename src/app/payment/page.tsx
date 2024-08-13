"use client";
import FromPayment from "../../components/FormPayment";

import React, { useEffect, useState } from "react";

export default function PaymantPage() {
  useEffect(() => {
    window.bridge = {
      openPwPCallbackError: null,
    };
  }, []);

  return (
    <div className="pb-[16px]">
      <FromPayment />
    </div>
  );
}
