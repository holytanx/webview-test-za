"use client";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";


function NativeContext() {
  const router = useRouter();
  const [nativeData, setNativeData] = useState({
    appVersion: "N/A",
    shouldMask: true,
    safeTop: 0,
    safeBottom: 0,
  });

  useEffect(() => {
    // 1. Check if window exists and native is injected
    if (typeof window !== "undefined" && window.native) {
      setNativeData({
        appVersion: window.native.device?.appVersion || "1.0.0",
        shouldMask: window.native.config?.maskAccountNumber ?? true,
        safeTop: window.native.safeAreas?.top ?? 0,
        safeBottom: window.native.safeAreas?.bottom ?? 0,
      });
    }
  }, []);

  return (
    <div 
      className="flex flex-col gap-[32px] min-h-screen bg-black text-white"
      style={{ 
        paddingTop: `${nativeData.safeTop}px`, 
        paddingBottom: `${nativeData.safeBottom}px` 
      }}
    >
      <div className="text-center text-xl font-bold pt-8">
        Native Context
      </div>

      <div className="px-6">
      {/* The Gray Container */}
      <div className="bg-[#1C1C1E] rounded-xl p-4 space-y-4"> 
        
        <div className="flex justify-between border-b border-gray-800 pb-2">
          <span className="text-gray-400">App Version</span>
          <span className="font-mono text-white">{nativeData.appVersion}</span>
        </div>
        
        <div className="flex justify-between border-b border-gray-800 pb-2">
          <span className="text-gray-400">Masking Enabled</span>
          <span className="text-white">{nativeData.shouldMask ? "Yes" : "No"}</span>
        </div>

        <div className="flex justify-between border-b border-gray-800 pb-2">
          <span className="text-gray-400">Safe Area Top</span>
          <span className="text-white">{nativeData.safeTop}px</span>
        </div>

        <div className="flex justify-between border-none">
          <span className="text-gray-400">Safe Area Bottom</span>
          <span className="text-white">{nativeData.safeBottom}px</span>
        </div>

      </div>
    </div>

      <div className="mt-auto p-6">
        <Button
          className="w-full bg-white text-black hover:bg-gray-200 transition-colors"
          label="Back"
          onClick={() => {
            router.push("/");
          }}
        />
      </div>
    </div>
  );
}

export default NativeContext;
