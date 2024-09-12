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

export { internalPartnerGATagging };
