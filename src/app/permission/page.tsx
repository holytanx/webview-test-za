"use client";
import {
  initAuthMVP1_1,
  openPinAndFaceScan,
} from "@/services/jsBridge/core/authentication";
import { closeWebview } from "@/services/jsBridge/core/webview";
import usePinAndFaceScanStore from "@/stores/faceScan";
import useImageStore from "@/stores/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Button from "../../components/Button";
import {
  triggerNativeGetCameraImage,
  triggerNativeGetQrCode,
} from "../../services/jsBridge/core/camera";
import {
  triggerNativeGetGalleryImage,
  triggerNativeSaveImageToGallery,
} from "../../services/jsBridge/core/gallery";
import useLocationStore from "../../stores/location";
import usePaotangPassStore from "../../stores/paotangPass";
import withSearchBar from "@/hoc/withSearchBar";
import { ButtonProps } from "antd";

type Props = {
  selectedMvp: string;
  searchQuery: string;
};

function PermissionPage({ selectedMvp, searchQuery }: Props) {
  const router = useRouter();
  const testMsg = useLocationStore((state) => state.test);
  const inputFile = useRef<HTMLInputElement>(null);
  const searchParams = useSearchParams();

  const secondMiniApp = searchParams.get("secondMiniApp");

  const setAuthorizationCode = usePaotangPassStore(
    (state) => state.setAuthorizationCode,
  );
  const setAuthorizationCodePinAndFaceScan = usePinAndFaceScanStore(
    (state) => state.setAuthorizationCode,
  );
  const setBase64Image = useImageStore((state) => state.setBase64);

  const onClickOpenCameraJSBridge = () => {
    triggerNativeGetCameraImage((base64Image: string) => {
      setBase64Image(base64Image);
      router.push(`/permission/image-preview`);
    }, handleErrorJSBridge);
  };

  const onClickOpenCameraJavaScript = (libName: string) => {
    router.push(`/permission/camera?lib=${libName}`);
  };

  const onClickOpenGalleryJSBridge = () => {
    triggerNativeGetGalleryImage((base64Image: string) => {
      setBase64Image(base64Image);
      router.push(`/permission/image-preview`);
    }, handleErrorJSBridge);
  };

  const onClickOpenGalleryJavaScript = () => {
    inputFile.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;
    if (files && files.length) {
      toBase64(files[0])
        .then((base64) => {
          setBase64Image(base64 as string);
          router.push(`/permission/image-preview`);
        })
        .catch(() => {
          handleErrorJSBridge("error", "error");
        });
    }
  };

  const toBase64 = (file: File) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  const onClickSaveImageJSBridge = (data: string) => {
    triggerNativeSaveImageToGallery(
      data,
      (success: boolean) => {
        if (!success) {
          handleErrorJSBridge("error", "error");
        }
      },
      handleErrorJSBridge,
    );
  };

  const onClickScanQRCodeJSBridge = () => {
    triggerNativeGetQrCode((qrData: string) => {
      router.push(`/permission/qr-code?data=${qrData}`);
    }, handleErrorJSBridge);
  };

  const onClickInitAuthJSBridge = () => {
    initAuthMVP1_1((authorizationCode: string) => {
      setAuthorizationCode(authorizationCode);
      router.push("/permission/init-auth-callback");
    }, handleErrorJSBridge);
  };

  const onClickInitAuthMVP2_2JSBridge = () => {
    router.push("/permission/init-auth");
  };

  const onClickOpenWebviewJSBridge = () => {
    router.push("/permission/open-webview");
  };

  const onClickCloseWebviewJSBridge = () => {
    closeWebview();
  };

  const onClickOpenDeeplinkJSBridge = () => {
    router.push("/permission/open-deeplink");
  };

  const onClickOpenInternalDeeplinkJSBridge = () => {
    router.push("/permission/open-internal-deeplink");
  };

  const onClickOpenMicrositeJSBridge = () => {
    router.push("/permission/open-microsite");
  };

  const onClickOpenWebUrlJSBridge = () => {
    router.push("/permission/open-external-browser");
  };

  const onClickShareTextJSBridge = () => {
    router.push("/permission/share-text");
  };

  const onClickAgreementFlowJSBridge = () => {
    router.push("/permission/agreement-flow");
  };

  const onClickInternalPartnerInitAuthJSBridge = () => {
    router.push("/permission/internal-partner-init-auth");
  };

  const onClickInternalPartnerPinVerifyJSBridge = () => {
    router.push("/permission/internal-partner-pin-verify");
  };

  const onClickPinAndFaceScanJSBridge = () => {
    openPinAndFaceScan(
      (authorizationCode: string) => {
        setAuthorizationCodePinAndFaceScan(authorizationCode);
        router.push(`/permission/pin-and-face-scan`);
      },
      (errorCode: string, errorDescription: string) => {
        router.push(
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`,
        );
      },
    );
  };

  const onClickGetGalleryImageJSBridge = () => {
    router.push("/permission/get-gallery-image");
  };

  const onClickInternalPartnerGATaggingJSBridge = () => {
    router.push("/permission/internal-partner-ga-tagging");
  };

  const onClickCloseToPaotangHomeJSBridge = () => {
    router.push("/permission/close-to-paotang-home");
  };

  const onClickInternalPartnerFaceScanJSBridge = () => {
    router.push("/permission/internal-partner-face-scan");
  };

  const handleErrorJSBridge = (errorCode: string, errorDescription: string) => {
    router.push(
      `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`,
    );
  };

  const onClickInternalPartnerAppsFlyerTagging = () => {
    router.push("/permission/internal-partner-apps-flyer-tagging");
  };

  const onClickOpenMiniApp = () => {
    router.push("/permission/open-mini-app");
  };

  const onClickCloseMiniAppWithResult = () => {
    router.push("/permission/close-mini-app-with-result");
  };

  const onClickCloseMicrositeWithResult = () => {
    router.push("/permission/close-microsite-with-result");
  };

  const onClickCopyToClipboard = () => {
    router.push("/permission/copy-to-clipboard");
  };

  const categoryMenu: CategoryMenu[] = [
    {
      label: "Location Services",
      items: [
        {
          label: "getLocation",
          description: "Retrieve device location",
          mvp: "MVP 1",
          onClick: () => {
            router?.push("/permission/location?mode=jsbridge&continuous=false");
          },
        },
        {
          label: "stopLocationUpdates",
          description: "Stop continuous location updates",
          mvp: "MVP 1",
          onClick: () => {
            router?.push("/permission/location?mode=jsbridge&continuous=true");
          },
        },
      ],
    },
    {
      label: "Media Access",
      items: [
        {
          label: "getCameraImage",
          description: "Capture images",
          mvp: "MVP 1",
          onClick: onClickOpenCameraJSBridge,
        },
        {
          label: "getGalleryImage",
          description: "Access device gallery",
          mvp: "MVP 1",
          onClick: onClickOpenGalleryJSBridge,
        },
        {
          label: "saveImageToGallery",
          description: "Save images to the device",
          mvp: "MVP 1",
          onClick: () => {
            onClickSaveImageJSBridge(
              "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAApgAAAKYB3X3/OAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAANCSURBVEiJtZZPbBtFFMZ/M7ubXdtdb1xSFyeilBapySVU8h8OoFaooFSqiihIVIpQBKci6KEg9Q6H9kovIHoCIVQJJCKE1ENFjnAgcaSGC6rEnxBwA04Tx43t2FnvDAfjkNibxgHxnWb2e/u992bee7tCa00YFsffekFY+nUzFtjW0LrvjRXrCDIAaPLlW0nHL0SsZtVoaF98mLrx3pdhOqLtYPHChahZcYYO7KvPFxvRl5XPp1sN3adWiD1ZAqD6XYK1b/dvE5IWryTt2udLFedwc1+9kLp+vbbpoDh+6TklxBeAi9TL0taeWpdmZzQDry0AcO+jQ12RyohqqoYoo8RDwJrU+qXkjWtfi8Xxt58BdQuwQs9qC/afLwCw8tnQbqYAPsgxE1S6F3EAIXux2oQFKm0ihMsOF71dHYx+f3NND68ghCu1YIoePPQN1pGRABkJ6Bus96CutRZMydTl+TvuiRW1m3n0eDl0vRPcEysqdXn+jsQPsrHMquGeXEaY4Yk4wxWcY5V/9scqOMOVUFthatyTy8QyqwZ+kDURKoMWxNKr2EeqVKcTNOajqKoBgOE28U4tdQl5p5bwCw7BWquaZSzAPlwjlithJtp3pTImSqQRrb2Z8PHGigD4RZuNX6JYj6wj7O4TFLbCO/Mn/m8R+h6rYSUb3ekokRY6f/YukArN979jcW+V/S8g0eT/N3VN3kTqWbQ428m9/8k0P/1aIhF36PccEl6EhOcAUCrXKZXXWS3XKd2vc/TRBG9O5ELC17MmWubD2nKhUKZa26Ba2+D3P+4/MNCFwg59oWVeYhkzgN/JDR8deKBoD7Y+ljEjGZ0sosXVTvbc6RHirr2reNy1OXd6pJsQ+gqjk8VWFYmHrwBzW/n+uMPFiRwHB2I7ih8ciHFxIkd/3Omk5tCDV1t+2nNu5sxxpDFNx+huNhVT3/zMDz8usXC3ddaHBj1GHj/As08fwTS7Kt1HBTmyN29vdwAw+/wbwLVOJ3uAD1wi/dUH7Qei66PfyuRj4Ik9is+hglfbkbfR3cnZm7chlUWLdwmprtCohX4HUtlOcQjLYCu+fzGJH2QRKvP3UNz8bWk1qMxjGTOMThZ3kvgLI5AzFfo379UAAAAASUVORK5CYII=",
            );
          },
        },
      ],
    },
    {
      label: "Data Input",
      items: [
        {
          label: "getQRCode",
          description: "Scan QR codes for data extraction",
          mvp: "MVP 1",
          onClick: onClickScanQRCodeJSBridge,
        },
        {
          label: "shareText",
          description: "Share text content by triggering device quick share",
          mvp: "MVP 2.2",
          onClick: onClickShareTextJSBridge,
        },
        {
          label: "copyToClipboard",
          description: "Copy text to clipboard",
          mvp: "MVP 2.3",
          onClick: onClickCopyToClipboard,
        },
      ],
    },
    {
      label: "View Management",
      items: [
        {
          label: "openWebview",
          description: "",
          mvp: "MVP 2.2",
          onClick: onClickOpenWebviewJSBridge,
        },
        {
          label: "closeWebview",
          description: "",
          mvp: "MVP 2.2",
          onClick: onClickCloseWebviewJSBridge,
        },
        {
          label: "openMicrosite",
          description: "",
          mvp: "MVP 2.2",
          onClick: onClickOpenMicrositeJSBridge,
        },
        {
          label: "closeMicrositeWithResult",
          description: "",
          mvp: "MVP 2.2",
          onClick: onClickCloseMicrositeWithResult,
        },
      ],
    },
    {
      label: "Internal App Interaction",
      items: [
        {
          label: "openMiniApp",
          description: "",
          mvp: "MVP 2.3",
          onClick: onClickOpenMiniApp,
        },
        {
          label: "closeMiniAppWithResult",
          description: "",
          mvp: "MVP 2.3",
          onClick: onClickCloseMiniAppWithResult,
        },
        {
          label: "openInternalDeepLink",
          description: "",
          mvp: "MVP 3",
          onClick: onClickOpenInternalDeeplinkJSBridge,
        },
      ],
    },
    {
      label: "External App Interaction",
      items: [
        {
          label: "openExternalBrowser",
          description: "",
          mvp: "MVP 2.2",
          onClick: onClickOpenWebUrlJSBridge,
        },
        {
          label: "openDeepLink",
          description: "",
          mvp: "MVP 2.2",
          onClick: onClickOpenDeeplinkJSBridge,
        },
      ],
    },
    {
      label: "Authentication",
      items: [
        {
          label: "initAuth",
          description: "",
          mvp: "MVP 2.2",
          onClick: onClickInitAuthMVP2_2JSBridge,
        },
        {
          label: "internalPartnerInitAuth",
          description: "",
          mvp: "MVP 2.3",
          onClick: onClickInternalPartnerInitAuthJSBridge,
        },
        {
          label: "internalPartnerPinVerify",
          description: "",
          mvp: "MVP 2.2",
          onClick: onClickInternalPartnerPinVerifyJSBridge,
        },
        {
          label: "internalPartnerFaceScan",
          description: "",
          mvp: "MVP 2.2",
          onClick: onClickInternalPartnerFaceScanJSBridge,
        },
      ],
    },
    {
      label: "Authorization",
      items: [
        {
          label: "openAgreementFlow",
          description: "",
          mvp: "MVP 2.2",
          onClick: onClickAgreementFlowJSBridge,
        },
      ],
    },
    {
      label: "Event data",
      items: [
        {
          label: "internalPartnerGATagging",
          description: "Send event data to Google analytics platform",
          mvp: "MVP 2.2",
          onClick: onClickInternalPartnerGATaggingJSBridge,
        },
        {
          label: "internalPartnerAppsFlyerTagging",
          description: "Send event data to AppsFlyer platform",
          mvp: "MVP 2.3",
          onClick: onClickInternalPartnerAppsFlyerTagging,
        },
      ],
    },
    {
      label: "Paotang Specific Function",
      items: [
        {
          label: "closeToPaotangHome",
          description: "Close WebView and Open Paotang Home screen",
          mvp: "MVP 2.2",
          onClick: onClickCloseToPaotangHomeJSBridge,
        },
      ],
    },
  ];

  const categoryMenuFiltered = categoryMenu
    .map((category) => ({
      ...category,
      items: category.items
        .filter((item) => {
          return (
            item.mvp === selectedMvp ||
            selectedMvp === "All" ||
            selectedMvp === ""
          );
        })
        .filter((item) => {
          return item.label.toLowerCase().includes(searchQuery.toLowerCase());
        }),
    }))
    .filter((category) => category.items.length > 0);

  // const sortedButtons: ButtonProps[] = [...filteredButtons].sort((a, b) =>
  //   a.label.localeCompare(b.label),
  // );

  useEffect(() => {
    window.bridge = {
      getLocationCallbackError: null,
      getLocationCallback: null,
      stopLocationUpdatesCallback: null,
      stopLocationUpdatesCallbackError: null,
      getGalleryImageCallbackError: null,
      getGalleryImageCallback: null,
      saveImageToGalleryCallbackError: null,
      saveImageToGalleryCallback: null,
      getCameraImageCallback: null,
      getCameraImageCallbackError: null,
      getQrCodeCallbackError: null,
      getQrCodeCallback: null,
      openPwPCallbackError: null,
      initAuthCallback: null,
      initAuthCallbackError: null,
      openAgreementFlowCallback: null,
      openAgreementFlowCallbackError: null,
      openPinAndFaceScanCallback: null,
      openPinAndFaceScanCallbackError: null,
      openWebviewCallbackError: null,
      openDeepLinkCallbackError: null,
      openInternalDeepLinkCallbackError: null,
      openMicrositeCallback: null,
      openMicrositeCallbackError: null,
      openExternalBrowserCallbackError: null,
      internalPartnerInitAuthCallback: null,
      internalPartnerInitAuthCallbackError: null,
      internalPartnerPinVerifyCallback: null,
      internalPartnerPinVerifyCallbackError: null,
      internalPartnerGATaggingCallbackError: null,
      internalPartnerFaceScanCallback: null,
      internalPartnerFaceScanCallbackError: null,
    };
  }, []);

  return (
    <div className="overflow-y-auto w-full mt-6">
      {categoryMenuFiltered.map((category, categoryIndex) => (
        <div key={categoryIndex} className="p-2 w-full">
          <h2 className="font-bold text-base mb-4">{category.label}</h2>

          <div className="bg-white rounded-xl overflow-hidden shadow-sm w-full">
            {category.items.map((method, methodIndex) => (
              <div
                key={methodIndex}
                className={`h-[75px] border-b border-gray-100 ${
                  methodIndex === category.items.length - 1 ? "border-b-0" : ""
                }`}
              >
                <div className="p-4 flex gap-2 w-full items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-block px-1 text-blue-700 text-xs font-medium rounded-md border border-blue-700">
                        {method.mvp}
                      </span>
                      <span className="text-sm font-medium">
                        {method.label}
                      </span>
                    </div>
                    <p className="text-[10px] w-[280px] text-gray-500 truncate">
                      {method.description}
                    </p>
                  </div>
                  <button
                    onClick={method.onClick}
                    className="text-blue-600 text-sm underline"
                  >
                    ทดสอบ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default withSearchBar(PermissionPage);
