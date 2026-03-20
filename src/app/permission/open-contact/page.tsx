"use client";

import Button from "@/components/Button";
import { openContact } from "@/services/jsBridge/core/data-input";
import { Input } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";


export default function OpenContact() {
  const router = useRouter();
  const [contact, setContact] = useState<string>("");

  const handleOpenContact = (() => {
    openContact((number: string) => {
      console.log("Contact: ", number);
      setContact(number);
    }, 
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  })

  return (
    <div className="flex flex-col gap-[24px] justify-center">
      <Input style={{background: "#FFFFFF"}} placeholder="No contact selected" disabled value={contact || ""}/>
      <Button label="Open Contact" onClick={handleOpenContact}></Button>
    </div>
  );
}
