import { TDocumentCallback, TDocumentPathCallback } from "@/types/file";

const getDocument = (
  config: String,
  callback: (documentList: TDocumentCallback[]) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.getDocumentCallbackError = callbackError;
    window.bridge.getDocumentCallback = callback;
    window.JSBridge.getDocument?.(config);
  } else if (window.webkit) {
    // ios
    window.bridge.getDocumentCallbackError = callbackError;
    window.bridge.getDocumentCallback = callback;
    window.webkit.messageHandlers.observer.postMessage({
      name: "getDocument",
      config: config,
    });
  }
};

const getDocumentPath = (
  config: String,
  callback: (documentList: TDocumentPathCallback[]) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.getDocumentPathCallbackError = callbackError;
    window.bridge.getDocumentPathCallback = callback;
    window.JSBridge.getDocumentPath?.(config);
  } else if (window.webkit) {
    // ios
    window.bridge.getDocumentPathCallbackError = callbackError;
    window.bridge.getDocumentPathCallback = callback;
    window.webkit.messageHandlers.observer.postMessage({
      name: "getDocumentPath",
      config: config,
    });
  }
};

export { getDocument, getDocumentPath };
