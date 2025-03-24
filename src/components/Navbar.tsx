"use client";

import { usePathname, useRouter } from "next/navigation";
import BackButton from "./BackButton";

const titleNames: Map<string, string> = new Map([
  ["/", "Webview Demo"],
  ["/payment", "Payment"],
  ["/permission", "Permission"],
  ["/event-listener", "Event Listener"],
]);

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <>
      <div className="sticky top-0 left-0 h-[34px] w-full bg-gray-800 flex items-center z-50">
        <div className="flex w-full px-4">
          {/* Back button */}
          {pathname !== "/" && <BackButton onClick={() => router.back()} />}

          {/* Title */}
          <div className="flex-1 text-center text-white">
            {titleNames.get(pathname) ?? "Webview Demo"}
          </div>
        </div>
      </div>
    </>
  );
}
