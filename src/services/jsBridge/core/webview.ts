const openWebUrl = (
  webUrl: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.openWebUrlCallbackError = callbackError;
    window.JSBridge.openWebUrl?.(webUrl);
  } else if (window.webkit) {
    // ios
    window.bridge.openWebUrlCallbackError = callbackError;
    const message = {
      name: "openWebUrl",
      webUrl: webUrl,
    };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const openDeepLink = (
  deepLink: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.openDeepLinkCallbackError = callbackError;
    window.JSBridge.openDeepLink?.(deepLink);
  } else if (window.webkit) {
    // ios
    window.bridge.openDeepLinkCallbackError = callbackError;
    const message = {
      name: "openDeepLink",
      deepLink: deepLink,
    };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const openMicrosite = (
  webUrl: string,
  title: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.openMicrositeCallbackError = callbackError;
    window.JSBridge.openMicrosite?.(webUrl, title);
  } else if (window.webkit) {
    // ios
    window.bridge.openMicrositeCallbackError = callbackError;
    const message = {
      name: "openMicrosite",
      webUrl: webUrl,
      title: title,
    };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const openWebview = (
  webUrl: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.JSBridge.openWebviewCallbackError = callbackError;
    window.JSBridge.openMicrosite?.(webUrl);
  } else if (window.webkit) {
    // ios
    window.bridge.openWebviewCallbackError = callbackError;
    const message = {
      name: "openWebview",
      webUrl: webUrl,
    };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const shareText = (text: string) => {
  if (window.JSBridge) {
    // android
    window.JSBridge.shareText?.(text);
  } else if (window.webkit) {
    // ios
    const message = {
      name: "shareText",
      text: text,
    };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const closeWebview = () => {
  if (window.JSBridge) {
    // android
    window.JSBridge.closeWebview?.();
  } else if (window.webkit) {
    // ios
    const message = { name: "closeWebview" };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

export {
  openWebUrl,
  openDeepLink,
  openMicrosite,
  openWebview,
  closeWebview,
  shareText,
};
