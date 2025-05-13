import { TGalleryCallback } from "@/types/gallery";
import { convertToJson } from "@/utils/json";

const triggerNativeGetGalleryImage = (
  callback: (base64Image: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    getGalleryImageCallback: null,
    getGalleryImageCallbackError: null,
  };
  if (window.JSBridge) {
    // android
    window.bridge.getGalleryImageCallbackError = callbackError;
    window.bridge.getGalleryImageCallback = callback;
    window.JSBridge.getGalleryImage?.();
  } else if (window.webkit) {
    // ios
    window.bridge.getGalleryImageCallbackError = callbackError;
    window.bridge.getGalleryImageCallback = callback;

    const message = { name: "getGalleryImage" };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const triggerNativeSaveImageToGallery = (
  data: string,
  callback: (success: boolean) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    saveImageToGalleryCallback: null,
    saveImageToGalleryCallbackError: null,
  };
  if (window.JSBridge) {
    // android
    window.bridge.saveImageToGalleryCallbackError = callbackError;
    window.bridge.saveImageToGalleryCallback = callback;
    window.JSBridge.saveImageToGallery?.(data);
  } else if (window.webkit) {
    // ios
    window.bridge.saveImageToGalleryCallbackError = callbackError;
    window.bridge.saveImageToGalleryCallback = callback;

    const message = { name: "saveImageToGallery", base64Str: data };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const getGalleryImageMVP2_2 = (
  config: string,
  callback: (base64Image: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    getGalleryImageCallback: null,
    getGalleryImageCallbackError: null,
  };
  if (window.JSBridge) {
    // android
    window.bridge.getGalleryImageCallbackError = callbackError;
    window.bridge.getGalleryImageCallback = callback;
    window.JSBridge.getGalleryImage?.(config);
  } else if (window.webkit) {
    // ios
    window.bridge.getGalleryImageCallbackError = callbackError;
    window.bridge.getGalleryImageCallback = callback;
    window.webkit.messageHandlers.observer.postMessage({
      name: "getGalleryImage",
      config: config,
    });
  }
};

const getGalleryImageMVP3 = (
  maxFile: number,
  callback: (imageList: TGalleryCallback[]) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  var obj = {
    name: "getGalleryImage",
    maxFile: maxFile,
  };
  if (window.JSBridge) {
    // android
    let maxFileString = convertToJson(obj);
    window.bridge.getGalleryImageCallbackError = callbackError;
    window.bridge.getGalleryImageCallback = callback;
    window.JSBridge.getGalleryImage?.(maxFileString);
  } else if (window.webkit) {
    // ios
    window.bridge.getGalleryImageCallbackError = callbackError;
    window.bridge.getGalleryImageCallback = callback;
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const getGalleryImageMVP3Fail = (
  callback: (imageList: TGalleryCallback[]) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.getGalleryImageCallbackError = callbackError;
    window.bridge.getGalleryImageCallback = callback;
    window.JSBridge.getGalleryImage?.("failed");
  }
};

export {
  triggerNativeGetGalleryImage,
  triggerNativeSaveImageToGallery,
  getGalleryImageMVP2_2,
  getGalleryImageMVP3,
  getGalleryImageMVP3Fail,
};
