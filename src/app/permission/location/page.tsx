"use client";
import Button from "@/app/components/Button";
import {
  stopNativeLocationUpdates,
  triggerNativeGetLocation,
} from "@/app/services/jsBridge/core/location";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

interface locationType {
  latitude: number;
  longitude: number;
}

export default function Location() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [location, setLocation] = useState<locationType | null>(null);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [isContinuous, setIsContinuous] = useState(false);

  const modeParam = searchParams.get("mode");
  const isContinuousParams = searchParams.get("continuous");

  useEffect(() => {
    if (modeParam == "js") {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          setLocation(location);
          setUpdatedAt(new Date());
        },
        (error) => {
          router.push(`/permission/error?errorCode=${error.code}`);
        }
      );
    } else {
      let _isContinuous = false;
      if (isContinuousParams === "true") {
        _isContinuous = true;
      }
      setIsContinuous(_isContinuous);

      triggerNativeGetLocation(
        _isContinuous,
        (lat: number, long: number) => {
          const location = { latitude: lat, longitude: long };
          setLocation(location);
          setUpdatedAt(new Date());
        },
        (errorCode: string, errorDescription: string) => {
          router.push(
            `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
          );
        }
      );
    }
  }, [modeParam, isContinuousParams, router]);

  return (
    <div className="flex flex-col gap-[32px]">
      <div className="text-center text-xl font-bold">Location</div>

      <p>
        <b>Lat:</b> {location?.latitude ?? "no data"}
      </p>
      <p>
        <b>Long:</b> {location?.longitude ?? "no data"}
      </p>
      <p>
        <b>isContinuous:</b> {isContinuous ? "true" : "false"}
      </p>
      <p>
        <b>Updated At:</b> {updatedAt?.toISOString() ?? "no data"}
      </p>

      {searchParams.get("continuous") === "true" ? (
        <Button
          label="Stop Location"
          onClick={() => {
            stopNativeLocationUpdates(
              (successMessage: string) => {
                alert(successMessage);
              },
              (errorCode: string, errorDescription: string) => {
                router.push(
                  `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
                );
              }
            );
          }}
        />
      ) : null}

      <Button
        className="w-full"
        label="Back"
        onClick={() => {
          router.push("/permission");
        }}
      />
    </div>
  );
}
