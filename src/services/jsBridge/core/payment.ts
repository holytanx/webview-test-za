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


const generatePaySlip = (
  transactionRefId: string,
  productId: string,
  callback: () => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  const obj = {
     'name': 'generatePaySlip',
     'transactionRefId': transactionRefId,
     'productId': productId
  }
  
  if (!window.bridge) {
    window.bridge = {};
  }

  window.bridge.generatePaySlipCallbackError = callbackError;
  window.bridge.generatePaySlipCallback = callback;
  if (window.JSBridge) {
    // android
    let jsonString = JSON.stringify(obj)
    window.JSBridge.generatePaySlip?.(jsonString);
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

export { openPwP, openPayment, generatePaySlip };
