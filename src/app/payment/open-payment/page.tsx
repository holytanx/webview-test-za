"use client";
import FormPayment from "@/components/FormPayment";
import React from "react";

export default function OpenPaymentPage() {
  return (
    <div className="pb-14 p-2">
      <FormPayment paymentMethod="openPayment" />
    </div>
  );
}
