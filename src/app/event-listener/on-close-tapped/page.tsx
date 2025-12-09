"use client";

import { onCloseTappedEventListner } from "@/services/event-listener";
import { notification, CheckboxProps, Checkbox } from "antd";
import { useEffect, useState } from "react";

export default function OnCloseTappedPage() {
  const [enabledOnCloseTapped, setEnabledOnCloseTapped] = useState<boolean>(false);
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    if (enabledOnCloseTapped) {
      onCloseTappedEventListner(enabledNotification);
    } else {
      window.bridge = {};
    }
  }, [enabledOnCloseTapped]);

  const enabledNotification = () => {
    api.open({
      message: "Event",
      description: "You tapped close button and enabled event listener",
    });
  };

  const onCheckboxChange: CheckboxProps["onChange"] = (e) => {
    setEnabledOnCloseTapped(!enabledOnCloseTapped);
  };

  return (
    <div className="h-full flex flex-col justify-center p-4">
      {contextHolder}
      <Checkbox onChange={onCheckboxChange} checked={enabledOnCloseTapped}>
        onCloseTapped [MVP X.X]
      </Checkbox>
    </div>
  );
}
