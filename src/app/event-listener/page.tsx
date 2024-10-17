"use client";
import Button from "@/components/Button";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Checkbox, { CheckboxProps } from "antd/es/checkbox/Checkbox";
import { notification } from 'antd';
import { addEventListner } from "@/services/event-listener";



export default function EventListenerPage() {
  const router = useRouter();
  const [enabledBackPress, setEnabledBackPress] = useState<boolean>(false);
  const [api, contextHolder] = notification.useNotification();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Introduce a 3-second delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (enabledBackPress) {
      addEventListner(enabledBackPressNotification)
    } else {
      window.bridge = {
        onBackPressed: null,
      };
    }
  }, [enabledBackPress])

  const enabledBackPressNotification = () => {
    api.open({
      message: 'Event',
      description:
        'You pressed Back and enabled event listener'
    });
  };

  const onBackPressChange: CheckboxProps['onChange'] = (e) => {
    setEnabledBackPress(!enabledBackPress);
  };
  

  if (loading) {
    return <div>Loading ...</div>
  }
  
  return (
    <div className="flex flex-col gap-[24px] py-[16px] h-screen justify-center">
      {contextHolder}
      <Checkbox onChange={onBackPressChange} checked={enabledBackPress}>onBackPressed [MVP 2.3]</Checkbox>
      <div className="w-full h-[1px] bg-[#000] my-[16px]"></div>
      <Button
        label="Back"
        onClick={() => {
          router.push("/");
        }}
      />
    </div>
  );
}
