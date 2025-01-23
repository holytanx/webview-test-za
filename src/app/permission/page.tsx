"use client";
import {
  initAuthMVP1_1,
  internalPartnerInitAuth,
  openPinAndFaceScan,
} from "@/services/jsBridge/core/authentication";
import { closeWebview } from "@/services/jsBridge/core/webview";
import usePinAndFaceScanStore from "@/stores/faceScan";
import useImageStore from "@/stores/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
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

export default function PermissionPage() {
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

  const onClickInternalPartnerInitAuthJSBridge = (withPinScope: boolean) => {
    router.push(
      `/permission/internal-partner-init-auth?withPinScope=${withPinScope}`
    );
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
      internalPartnerInitAuthWithScopeCallback: null,
      internalPartnerInitAuthWithScopeCallbackError: null,
      internalPartnerPinVerifyCallback: null,
      internalPartnerPinVerifyCallbackError: null,
      internalPartnerGATaggingCallbackError: null,
      internalPartnerFaceScanCallback: null,
      internalPartnerFaceScanCallbackError: null,
    };
  }, []);

  return (
    <div className="flex flex-col gap-[24px] py-[16px]">
      <h1 className="font-bold">เลือกหัวข้อที่ต้องการทดสอบ</h1>
      {testMsg}
      <div className="flex flex-col gap-[16px]">
        <Button
          label="[MVP1] เปิดกล้อง - JSBridge"
          onClick={onClickOpenCameraJSBridge}
        />
        <Button
          label="[MVP1] save image - JSBridge"
          onClick={() => {
            onClickSaveImageJSBridge(
              "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAApgAAAKYB3X3/OAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAANCSURBVEiJtZZPbBtFFMZ/M7ubXdtdb1xSFyeilBapySVU8h8OoFaooFSqiihIVIpQBKci6KEg9Q6H9kovIHoCIVQJJCKE1ENFjnAgcaSGC6rEnxBwA04Tx43t2FnvDAfjkNibxgHxnWb2e/u992bee7tCa00YFsffekFY+nUzFtjW0LrvjRXrCDIAaPLlW0nHL0SsZtVoaF98mLrx3pdhOqLtYPHChahZcYYO7KvPFxvRl5XPp1sN3adWiD1ZAqD6XYK1b/dvE5IWryTt2udLFedwc1+9kLp+vbbpoDh+6TklxBeAi9TL0taeWpdmZzQDry0AcO+jQ12RyohqqoYoo8RDwJrU+qXkjWtfi8Xxt58BdQuwQs9qC/afLwCw8tnQbqYAPsgxE1S6F3EAIXux2oQFKm0ihMsOF71dHYx+f3NND68ghCu1YIoePPQN1pGRABkJ6Bus96CutRZMydTl+TvuiRW1m3n0eDl0vRPcEysqdXn+jsQPsrHMquGeXEaY4Yk4wxWcY5V/9scqOMOVUFthatyTy8QyqwZ+kDURKoMWxNKr2EeqVKcTNOajqKoBgOE28U4tdQl5p5bwCw7BWquaZSzAPlwjlithJtp3pTImSqQRrb2Z8PHGigD4RZuNX6JYj6wj7O4TFLbCO/Mn/m8R+h6rYSUb3ekokRY6f/YukArN979jcW+V/S8g0eT/N3VN3kTqWbQ428m9/8k0P/1aIhF36PccEl6EhOcAUCrXKZXXWS3XKd2vc/TRBG9O5ELC17MmWubD2nKhUKZa26Ba2+D3P+4/MNCFwg59oWVeYhkzgN/JDR8deKBoD7Y+ljEjGZ0sosXVTvbc6RHirr2reNy1OXd6pJsQ+gqjk8VWFYmHrwBzW/n+uMPFiRwHB2I7ih8ciHFxIkd/3Omk5tCDV1t+2nNu5sxxpDFNx+huNhVT3/zMDz8usXC3ddaHBj1GHj/As08fwTS7Kt1HBTmyN29vdwAw+/wbwLVOJ3uAD1wi/dUH7Qei66PfyuRj4Ik9is+hglfbkbfR3cnZm7chlUWLdwmprtCohX4HUtlOcQjLYCu+fzGJH2QRKvP3UNz8bWk1qMxjGTOMThZ3kvgLI5AzFfo379UAAAAASUVORK5CYII="
            );
          }}
        />
        <Button
          label="[MVP1] Scan QR Code"
          onClick={onClickScanQRCodeJSBridge}
        />
        <Button
          label="[MVP1] get location One time - JSBridge"
          onClick={() => {
            router.push("/permission/location?mode=jsbridge&continuous=false");
          }}
        />
        <Button
          label="[MVP1] get location Continuous - JSBridge"
          onClick={() => {
            router.push("/permission/location?mode=jsbridge&continuous=true");
          }}
        />
        <Button
          label="[MVP1] getGalleryImage"
          onClick={onClickOpenGalleryJSBridge}
        />
        {/* <Button label="[MVP1] initAuth" onClick={onClickInitAuthJSBridge} /> */}
        <Button
          label="เปิดกล้อง - JavaScript (react-webcam)"
          onClick={() => {
            onClickOpenCameraJavaScript("react-webcam");
          }}
        />
        <Button
          label="เปิดกล้อง - JavaScript (react-camera-pro)"
          onClick={() => {
            onClickOpenCameraJavaScript("react-camera-pro");
          }}
        />
        <div>
          <input
            className="w-full"
            style={{ display: "none" }}
            ref={inputFile}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
          />
          <Button
            className="w-full"
            label="เปิด gallery - JavaScript"
            onClick={onClickOpenGalleryJavaScript}
          ></Button>
        </div>

        <Button
          label="get location - JavaScript"
          onClick={() => {
            router.push("/permission/location?mode=js");
          }}
        />
        <Button
          label="[MVP2.2] initAuth"
          onClick={onClickInitAuthMVP2_2JSBridge}
        />

        <Button
          label="[MVP2.2] openExternalBrowser"
          onClick={onClickOpenWebUrlJSBridge}
        />
        <Button
          label="[MVP2.2] openDeeplink"
          onClick={onClickOpenDeeplinkJSBridge}
        />
        <Button
          label="[MVP3] openInternalDeeplink"
          onClick={onClickOpenInternalDeeplinkJSBridge}
        />
        <Button
          label="[MVP2.2] openMicrosite"
          onClick={onClickOpenMicrositeJSBridge}
        />
        <Button
          label="[MVP2.2] closeMicrositeWithResult"
          onClick={onClickCloseMicrositeWithResult}
        />
        <Button
          label="[MVP2.2] openWebview"
          onClick={onClickOpenWebviewJSBridge}
        />
        <Button
          label="[MVP2.1] closeWebview"
          onClick={onClickCloseWebviewJSBridge}
        />
        <Button label="[MVP2.2] shareText" onClick={onClickShareTextJSBridge} />
        <Button
          label="[MVP2.2] openAgreementFlow"
          onClick={onClickAgreementFlowJSBridge}
        />

        <Button
          label="[MVP2.2] internalPartnerInitAuth"
          onClick={() => {
            onClickInternalPartnerInitAuthJSBridge(false);
          }}
        />
        <Button
          label="[MVP3] internalPartnerInitAuthWithPinScope"
          onClick={() => {
            onClickInternalPartnerInitAuthJSBridge(true);
          }}
        />
        <Button
          label="[MVP2.2] internalPartnerPinVerify"
          onClick={onClickInternalPartnerPinVerifyJSBridge}
        />
        <Button
          label="[MVP2.2] getGalleryImage"
          onClick={onClickGetGalleryImageJSBridge}
        />
        <Button
          label="[MVP2.2] internalPartnerFaceScan"
          onClick={onClickInternalPartnerFaceScanJSBridge}
        />
        <Button
          label="[MVP2.2] internalPartnerGATagging"
          onClick={onClickInternalPartnerGATaggingJSBridge}
        />
        <Button
          label="[MVP2.2] closeToPaotangHome"
          onClick={onClickCloseToPaotangHomeJSBridge}
        />
        <Button
          label="[MVP2.3] internalPartnerAppsFlyerTagging"
          onClick={onClickInternalPartnerAppsFlyerTagging}
        ></Button>
        <Button
          label="[MVP2.3] openMiniApp"
          onClick={onClickOpenMiniApp}
        ></Button>
        <Button
          label="[MVP2.3] closeMiniAppWithResult"
          onClick={onClickCloseMiniAppWithResult}
        ></Button>
        <Button
          label="[MVP2.3] copyToClipboard"
          onClick={onClickCopyToClipboard}
        ></Button>
      </div>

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
