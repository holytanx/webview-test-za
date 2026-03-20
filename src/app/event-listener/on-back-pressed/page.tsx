"use client";

import { onBackPressEventListner } from "@/services/event-listener";
import { notification, CheckboxProps, Checkbox } from "antd";
import { useEffect, useState } from "react";

export default function OnBackPressedPage() {
  const [enabledBackPress, setEnabledBackPress] = useState<boolean>(false);
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    if (enabledBackPress) {
      onBackPressEventListner(enabledBackPressNotification);
    } else {
      window.bridge = {};
    }
  }, [enabledBackPress]);

  const enabledBackPressNotification = () => {
    api.open({
      message: "Event",
      description: "You pressed Back and enabled event listener",
    });
  };

  const onBackPressChange: CheckboxProps["onChange"] = (e) => {
    setEnabledBackPress(!enabledBackPress);
  };

  return (
    <div className="h-full flex flex-col justify-center p-4">
      {contextHolder}
      <Checkbox onChange={onBackPressChange} checked={enabledBackPress}>
        onBackPressed [MVP 2.3]
      </Checkbox>
    </div>
  );
}
