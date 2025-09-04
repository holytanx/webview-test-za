"use client";

import Button from "@/components/Button";
import { openLinkCasa } from "@/services/jsBridge/core/webview";
import { useState } from "react";

export default function OpenLinkCasa() {
  const [success, setSuccess] = useState<boolean | null>(null);

  const onClickOpenLinkCasaBtn = () => {
    openLinkCasa((success: boolean) => {
      setSuccess(success);
    });
  };

  if (success != null) {
    return (
      <div className="flex flex-col gap-[32px]">
        <p className="text-center">
          {success ? "Link opened successfully" : "Link failed"}
        </p>
        <Button label="Reset" onClick={() => setSuccess(null)} />
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-[32px]">
      <Button label="Open" onClick={onClickOpenLinkCasaBtn} />
    </div>
  );
}
