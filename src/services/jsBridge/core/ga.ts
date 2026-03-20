const internalPartnerGATagging = (
  ga: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    internalPartnerGATaggingCallbackError: null,
  };
  if (window.JSBridge) {
    // android
    window.bridge.internalPartnerGATaggingCallbackError = callbackError;
    window.JSBridge.internalPartnerGATagging?.(ga);
  } else if (window.webkit) {
    // ios
    window.bridge.internalPartnerGATaggingCallbackError = callbackError;
    window.webkit.messageHandlers.observer.postMessage({
      name: "internalPartnerGATagging",
      ga: ga,
    });
  }
};

const gaTagging = (
  payload: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  var obj = {
    name: "gaTagging",
    ga: payload,
  };
  window.bridge.gaTaggingCallbackError = callbackError;
  if (window.JSBridge) {
    // android
    let jsonString = JSON.stringify(obj);
    window.JSBridge.gaTagging?.(jsonString);
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const internalPartnerAppsFlyerTagging = (
  appsFlyer: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    internalPartnerAppsFlyerTaggingCallbackError: null,
  };
  if (window.JSBridge) {
    // android
    window.bridge.internalPartnerAppsFlyerTaggingCallbackError = callbackError;
    window.JSBridge.internalPartnerAppsFlyerTagging?.(appsFlyer);
  } else if (window.webkit) {
    // ios
    window.bridge.internalPartnerAppsFlyerTaggingCallbackError = callbackError;
    window.webkit.messageHandlers.observer.postMessage({
      name: "internalPartnerAppsFlyerTagging",
      appsFlyer: appsFlyer,
    });
  }
};

export { internalPartnerGATagging, internalPartnerAppsFlyerTagging, gaTagging };
