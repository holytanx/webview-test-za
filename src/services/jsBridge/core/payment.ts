const openPwP = (
  ppoaTnxRefId: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    openPwPCallbackError: null,
  };

  if (window.JSBridge) {
    // android
    window.bridge.openPwPCallbackError = callbackError;
    window.JSBridge.openPwP?.(ppoaTnxRefId);
  } else if (window.webkit) {
    // ios
    window.bridge.openPwPCallbackError = callbackError;

    const message = { name: "openPwP", ppoaTnxRefId: ppoaTnxRefId };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const openPayment = (
  txnRefId: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    openPaymentCallbackError: null,
  };

  if (window.JSBridge) {
    // android
    window.bridge.openPaymentCallbackError = callbackError;
    window.JSBridge.openPayment?.(txnRefId);
  } else if (window.webkit) {
    // ios
    window.bridge.openPaymentCallbackError = callbackError;
    window.webkit.messageHandlers.observer.postMessage({
      name: "openPayment",
      txnRefId: txnRefId,
    });
  }
};

export { openPwP, openPayment };
