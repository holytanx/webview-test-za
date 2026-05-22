"use client";
import {
  initAuthMVP1_1,
  openPinAndFaceScan,
} from "@/services/jsBridge/core/authentication";
import {
  closeWebview,
} from "@/services/jsBridge/core/webview";
import usePinAndFaceScanStore from "@/stores/faceScan";
import useImageStore from "@/stores/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
import CategoryMenu from "@/components/CategoryMenu";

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
    (state) => state.setAuthorizationCode
  );
  const setAuthorizationCodePinAndFaceScan = usePinAndFaceScanStore(
    (state) => state.setAuthorizationCode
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
      console.log("Base64 image length:", base64Image.length);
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
      handleErrorJSBridge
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

  const onClickOpenInternalDeeplinkJSBridgeMVP3 = () => {
    router.push("/permission/open-internal-deeplink-mvp3");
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
          `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
        );
      }
    );
  };

  const onClickOpenFaceScanJSBridge = () => {
    router.push("/permission/open-face-scan");
  };

  const onClickGetGalleryImageJSBridge = () => {
    router.push("/permission/get-gallery-image");
  };

  const onClickGetGalleryImageJSBridgeMVP3 = () => {
    router.push("/permission/get-gallery-image-mvp3");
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
      `/permission/error?errorCode=${errorCode}&errorDescription=${errorDescription}`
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

  const onClickOpenEmailSetting = () => {
    router.push("/permission/open-email-setting");
  };

  const onClickGetDocument = () => {
    router.push("/permission/get-document");
  };

  const onClickOpenOnboardFlow = () => {
    router.push("/permission/open-onboard-flow");
  };

  const onClickOpenPTPayPlusFlow = () => {
    router.push("/permission/open-ptpay-plus-flow");
  };

  const onClickGATaggingJSBridge = () => {
    router.push("/permission/ga-tagging");
  };

  const onClickOpenLinkCasa = () => {
    router.push("/permission/open-link-casa");
  };

  const onClickOpenContact = () => {
    router.push("/permission/open-contact");
  };

  const onClickShareContent = () => {
    router.push("/permission/share-content");
  };

  const onClickOpenPinVerify = () => {
    router.push("/permission/open-pin-verify");
  };

  const onClickOpenVirtualAssistant = () => {
    router.push("/permission/open-virtual-assistant");
  }

  const onClickOpenNative = () => {
    router.push("/permission/open-native");
  }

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
          label: "getGalleryImage",
          description: "Access device gallery",
          mvp: "MVP 2.2",
          onClick: onClickGetGalleryImageJSBridge,
        },
        {
          label: "getGalleryImage",
          description: "Access device gallery",
          mvp: "MVP 3",
          onClick: onClickGetGalleryImageJSBridgeMVP3,
        },
        {
          label: "saveImageToGallery",
          description: "Save images to the device",
          mvp: "MVP 1",
          onClick: () => {
            onClickSaveImageJSBridge(
              "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAApgAAAKYB3X3/OAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAANCSURBVEiJtZZPbBtFFMZ/M7ubXdtdb1xSFyeilBapySVU8h8OoFaooFSqiihIVIpQBKci6KEg9Q6H9kovIHoCIVQJJCKE1ENFjnAgcaSGC6rEnxBwA04Tx43t2FnvDAfjkNibxgHxnWb2e/u992bee7tCa00YFsffekFY+nUzFtjW0LrvjRXrCDIAaPLlW0nHL0SsZtVoaF98mLrx3pdhOqLtYPHChahZcYYO7KvPFxvRl5XPp1sN3adWiD1ZAqD6XYK1b/dvE5IWryTt2udLFedwc1+9kLp+vbbpoDh+6TklxBeAi9TL0taeWpdmZzQDry0AcO+jQ12RyohqqoYoo8RDwJrU+qXkjWtfi8Xxt58BdQuwQs9qC/afLwCw8tnQbqYAPsgxE1S6F3EAIXux2oQFKm0ihMsOF71dHYx+f3NND68ghCu1YIoePPQN1pGRABkJ6Bus96CutRZMydTl+TvuiRW1m3n0eDl0vRPcEysqdXn+jsQPsrHMquGeXEaY4Yk4wxWcY5V/9scqOMOVUFthatyTy8QyqwZ+kDURKoMWxNKr2EeqVKcTNOajqKoBgOE28U4tdQl5p5bwCw7BWquaZSzAPlwjlithJtp3pTImSqQRrb2Z8PHGigD4RZuNX6JYj6wj7O4TFLbCO/Mn/m8R+h6rYSUb3ekokRY6f/YukArN979jcW+V/S8g0eT/N3VN3kTqWbQ428m9/8k0P/1aIhF36PccEl6EhOcAUCrXKZXXWS3XKd2vc/TRBG9O5ELC17MmWubD2nKhUKZa26Ba2+D3P+4/MNCFwg59oWVeYhkzgN/JDR8deKBoD7Y+ljEjGZ0sosXVTvbc6RHirr2reNy1OXd6pJsQ+gqjk8VWFYmHrwBzW/n+uMPFiRwHB2I7ih8ciHFxIkd/3Omk5tCDV1t+2nNu5sxxpDFNx+huNhVT3/zMDz8usXC3ddaHBj1GHj/As08fwTS7Kt1HBTmyN29vdwAw+/wbwLVOJ3uAD1wi/dUH7Qei66PfyuRj4Ik9is+hglfbkbfR3cnZm7chlUWLdwmprtCohX4HUtlOcQjLYCu+fzGJH2QRKvP3UNz8bWk1qMxjGTOMThZ3kvgLI5AzFfo379UAAAAASUVORK5CYII="
            );
          },
        },
        {
          label: "getDocument",
          description: "Get document from device",
          mvp: "MVP 3",
          onClick: onClickGetDocument,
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
          label: "openContact",
          description: "Open contact list and select a contact",
          mvp: "VB 0.5",
          onClick: onClickOpenContact,
        },
        {
          label: "shareText",
          description: "Share text content by triggering device quick share",
          mvp: "MVP 2.2",
          onClick: onClickShareTextJSBridge,
        },
        {
          label: "shareContent",
          description: "Share text and image content with native share action",
          mvp: "MVP Referral",
          onClick: onClickShareContent,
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
        {
          label: "openInternalDeepLink",
          description: "",
          mvp: "MVP 3.1",
          onClick: onClickOpenInternalDeeplinkJSBridgeMVP3,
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
        {
          label: "openVirtualAssistant",
          "description": "",
          mvp: "MVP VA",
          onClick: onClickOpenVirtualAssistant,
        },
        {
          label: "openNative",
          description: "",
          mvp: "MVP MFOA",
          onClick: onClickOpenNative,
        }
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
        {
          label: "openFaceScan",
          description: "",
          mvp: "VB 0.5",
          onClick: onClickOpenFaceScanJSBridge,
        },
        {
          label: "openPinVerify",
          description: "Open PIN verification screen - Paotang Pass service",
          mvp: "VB 0.5",
          onClick: onClickOpenPinVerify,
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
          label: "gaTagging",
          description: "Send event data to Google analytics platform",
          mvp: "MVP 3.1",
          onClick: onClickGATaggingJSBridge,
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
        {
          label: "openEmailSetting",
          description: "Open email setting screen",
          mvp: "MVP 3",
          onClick: onClickOpenEmailSetting,
        },
        {
          label: "openOnboardFlow",
          description: "Open onboard flow screen",
          mvp: "MVP 3",
          onClick: onClickOpenOnboardFlow,
        },
        {
          label: "openPTPayPlusFlow",
          description: "Open PTPay Plus flow screen",
          mvp: "MVP 3",
          onClick: onClickOpenPTPayPlusFlow,
        },
        {
          label: "openLinkCasa",
          description: "Open Link Casa application",
          mvp: "MVP 3.1",
          onClick: onClickOpenLinkCasa,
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
      openEmailSettingCallback: null,
      openEmailSettingCallbackError: null,
      getDocumentCallbackError: null,
      getDocumentCallback: null,
      openOnboardFlowCallbackError: null,
      openOnboardFlowCallback: null,
      openPTPayPlusFlowCallbackError: null,
      openPTPayPlusFlowCallback: null,
      gaTaggingCallbackError: null,
      gaTaggingFlowCallback: null,
      openLinkCasaCallback: null,
      openFaceScanCallback: null,
      openFaceScanCallbackError: null,
      openContactCallback: null,
      openContactCallbackError: null,
      openPinVerifyCallback: null,
      openPinVerifyCallbackError: null,
      shareContentCallback: null,
      shareContentCallbackError: null,
      openVirtualAssistantCallback: null,
      openVirtualAssistantCallbackError: null,
    };
  }, []);

  return <CategoryMenu categoryMenu={categoryMenuFiltered} />;
}

export default withSearchBar(PermissionPage);
