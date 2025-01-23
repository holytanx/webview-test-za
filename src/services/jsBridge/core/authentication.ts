const initAuthMVP1_1 = (
  callback: (authorizationCode: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    initAuthCallback: null,
    initAuthCallbackError: null,
  };
  if (window.JSBridge) {
    // android
    window.bridge.initAuthCallback = callback;
    window.bridge.initAuthCallbackError = callbackError;
    window.JSBridge.initAuth?.();
  } else if (window.webkit) {
    // ios
    window.bridge.initAuthCallback = callback;
    window.bridge.initAuthCallbackError = callbackError;
    window.webkit.messageHandlers.observer.postMessage({
      name: "initAuth",
    });
  }
};

const initAuthMVP2_2 = (
  clientId: string,
  scope: string,
  callback: (authorizationCode: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    initAuthCallback: null,
    initAuthCallbackError: null,
  };

  if (window.JSBridge) {
    // android
    window.bridge.initAuthCallback = callback;
    window.bridge.initAuthCallbackError = callbackError;
    window.JSBridge.initAuth?.(clientId, scope);
  } else if (window.webkit) {
    // ios
    window.bridge.initAuthCallback = callback;
    window.bridge.initAuthCallbackError = callbackError;

    window.webkit.messageHandlers.observer.postMessage({
      name: "initAuth",
      clientId: clientId,
      scope: scope,
    });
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
      agreementFlowId: agreementFlowId,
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

const internalPartnerInitAuth = (
  controlStepFlow: string,
  navigateFlow: string,
  callback: (authorizationCode: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.internalPartnerInitAuthCallback = callback;
    window.bridge.internalPartnerInitAuthCallbackError = callbackError;
    window.JSBridge.internalPartnerInitAuth?.(controlStepFlow, navigateFlow);
  } else if (window.webkit) {
    // ios
    window.bridge.internalPartnerInitAuthCallback = callback;
    window.bridge.internalPartnerInitAuthCallbackError = callbackError;
    window.webkit.messageHandlers.observer.postMessage({
      name: "internalPartnerInitAuth",
      controlStepFlow: controlStepFlow,
      navigateFlow: navigateFlow,
    });
  }
};

const internalPartnerInitAuthWithPinScope = (
  controlStepFlow: string,
  navigateFlow: string,
  requirePinScope: Boolean,
  callback: (authorizationCode: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.internalPartnerInitAuthCallback = callback;
    window.bridge.internalPartnerInitAuthCallbackError = callbackError;
    window.JSBridge.internalPartnerInitAuth?.(
      controlStepFlow,
      navigateFlow,
      requirePinScope
    );
  } else if (window.webkit) {
    // ios
    window.bridge.internalPartnerInitAuthCallback = callback;
    window.bridge.internalPartnerInitAuthCallbackError = callbackError;
    window.webkit.messageHandlers.observer.postMessage({
      name: "internalPartnerInitAuth",
      controlStepFlow: controlStepFlow,
      navigateFlow: navigateFlow,
      requirePinScope: requirePinScope,
    });
  }
};

const internalPartnerPinVerify = (
  partnerReqId: string,
  callback: (pinVerRefId: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.internalPartnerPinVerifyCallback = callback;
    window.bridge.internalPartnerPinVerifyCallbackError = callbackError;
    window.JSBridge.internalPartnerPinVerify?.(partnerReqId);
  } else if (window.webkit) {
    // ios
    window.bridge.internalPartnerPinVerifyCallback = callback;
    window.bridge.internalPartnerPinVerifyCallbackError = callbackError;
    const message = {
      name: "internalPartnerPinVerify",
      partnerReqId: partnerReqId,
    };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const internalPartnerFaceScan = (
  agreementFlowId: string,
  productRefId: string,
  productType: string,
  callback: () => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.internalPartnerFaceScanCallback = callback;
    window.bridge.internalPartnerFaceScanCallbackError = callbackError;
    window.JSBridge.internalPartnerFaceScan?.(
      agreementFlowId,
      productRefId,
      productType
    );
  } else if (window.webkit) {
    // ios
    window.bridge.internalPartnerFaceScanCallback = callback;
    window.bridge.internalPartnerFaceScanCallbackError = callbackError;
    window.webkit.messageHandlers.observer.postMessage({
      name: "internalPartnerFaceScan",
      agreementFlowId: agreementFlowId,
      productRefId: productRefId,
      productType: productType,
    });
  }
};

export {
  initAuthMVP1_1,
  initAuthMVP2_2,
  openAgreementFlow,
  openPinAndFaceScan,
  internalPartnerInitAuth,
  internalPartnerInitAuthWithPinScope,
  internalPartnerPinVerify,
  internalPartnerFaceScan,
};
