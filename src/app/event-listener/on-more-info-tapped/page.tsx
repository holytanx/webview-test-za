"use client";

import { onMoreInfoTappedEventListner } from "@/services/event-listener";
import { notification, CheckboxProps, Checkbox } from "antd";
import { useEffect, useState } from "react";

export default function OnMoreInfoTappedPage() {
  const [enabledOnMoreInfoTapped, setEnabledMoreInfoTapped] = useState<boolean>(false);
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    if (enabledOnMoreInfoTapped) {
      onMoreInfoTappedEventListner(enabledNotification);
    } else {
      window.bridge = {};
    }
  }, [enabledOnMoreInfoTapped]);

  const enabledNotification = () => {
    api.open({
      message: "Event",
      description: "You tapped more information button and enabled event listener",
    });
  };

  const onCheckboxChange: CheckboxProps["onChange"] = (e) => {
    setEnabledMoreInfoTapped(!enabledOnMoreInfoTapped);
  };

  return (
    <div className="h-full flex flex-col justify-center p-4">
      {contextHolder}
      <Checkbox onChange={onCheckboxChange} checked={enabledOnMoreInfoTapped}>
        onMoreInfoTapped [MVP X.X]
      </Checkbox>
    </div>
  );
}
