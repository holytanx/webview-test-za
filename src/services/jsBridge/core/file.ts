import { TDocumentCallback } from "@/types/file";
import { convertToJson } from "@/utils/json";

const getDocument = (
  config: String,
  callback: (documentList: TDocumentCallback[]) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  var obj = {
    name: "getDocument",
    config: config,
  };
  if (window.JSBridge) {
    // android
    let jsonString = convertToJson(obj);
    window.bridge.getDocumentCallbackError = callbackError;
    window.bridge.getDocumentCallback = callback;
    window.JSBridge.getDocument?.(jsonString);
  } else if (window.webkit) {
    // ios
    window.bridge.getDocumentCallbackError = callbackError;
    window.bridge.getDocumentCallback = callback;
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const getDocumentFail = (
  callback: (documentList: TDocumentCallback[]) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.getDocumentCallbackError = callbackError;
    window.bridge.getDocumentCallback = callback;
    window.JSBridge.getDocument?.("failed");
  }
};

export { getDocument, getDocumentFail };
