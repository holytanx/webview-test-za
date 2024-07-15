const initAuth = (
  callback: (authorizationCode: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.initAuthCallback = callback;
    window.bridge.initAuthCallbackError = callbackError;
    window.JSBridge.initAuth?.();
  } else if (window.webkit) {
    // ios
    window.bridge.initAuthCallback = callback;
    window.bridge.initAuthCallbackError = callbackError;

    const message = { name: "initAuth" };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const openAgreementFlow = (
  agreementFlowId: string,
  callback: () => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.openAgreementFlowCallbackError = callbackError;
    window.bridge.openAgreementFlowCallback = callback;
    window.JSBridge.openAgreementFlow?.(agreementFlowId);
  } else if (window.webkit) {
    // ios
    window.bridge.openAgreementFlowCallbackError = callbackError;
    window.bridge.openAgreementFlowCallback = callback;
    const message = {
      name: "openAgreementFlow",
      workflowId: agreementFlowId,
    };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const openPinAndFaceScan = (
  callback: (authorizationCode: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.JSBridge.openPinAndFaceScanCallback = callback;
    window.JSBridge.openPinAndFaceScanCallbackError = callbackError;
    window.JSBridge.openPinAndFaceScan?.();
  } else if (window.webkit) {
    // ios
    window.bridge.openPinAndFaceScanCallback = callback;
    window.bridge.openPinAndFaceScanCallbackError = callbackError;
    const message = { name: "openPinAndFaceScan" };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

export { initAuth, openAgreementFlow, openPinAndFaceScan };
