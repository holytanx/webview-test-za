const openExternalBrowser = (
  webUrl: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    openExternalBrowserCallbackError: null,
  };
  if (window.JSBridge) {
    // android
    window.bridge.openExternalBrowserCallbackError = callbackError;
    window.JSBridge.openExternalBrowser?.(webUrl);
  } else if (window.webkit) {
    // ios
    window.bridge.openExternalBrowserCallbackError = callbackError;
    const message = {
      name: "openExternalBrowser",
      webUrl: webUrl,
    };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const openDeepLink = (
  deepLink: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    openDeepLinkCallbackError: null,
  };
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

const openInternalDeepLink = (
  deepLink: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    openInternalDeepLinkCallbackError: null,
  };

  if (window.JSBridge) {
    // android
    window.bridge.openInternalDeepLinkCallbackError = callbackError;
    window.JSBridge.openInternalDeepLink?.(deepLink);
  } else if (window.webkit) {
    // ios
    window.bridge.openInternalDeepLinkCallbackError = callbackError;
    window.webkit.messageHandlers.observer.postMessage({
      name: "openInternalDeepLink",
      deepLink: deepLink,
    });
  }
};

const openInternalDeepLinkMVP3 = (
  deepLink: string,
  closeCurrentWebview: boolean,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  let obj = {
    name: "openInternalDeepLink",
    deepLink: deepLink,
    closeCurrentWebview: closeCurrentWebview,
  };
  window.bridge.openInternalDeepLinkCallbackError = callbackError;
  if (window.JSBridge) {
    // android
    let jsonString = JSON.stringify(obj);
    window.JSBridge.openInternalDeepLink?.(jsonString);
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const openInternalDeepLinkMVP3Fail = (
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge.openInternalDeepLinkCallbackError = callbackError;
  if (window.JSBridge) {
    // android
    let jsonString = JSON.stringify("failed");
    window.JSBridge.openInternalDeepLink?.(jsonString);
  }
};

const openMicrosite = (
  webUrl: string,
  title: string,
  providerName: string,
  callback: (result: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    openMicrositeCallback: null,
    openMicrositeCallbackError: null,
  };

  if (window.JSBridge) {
    // android
    window.bridge.openMicrositeCallback = callback;
    window.bridge.openMicrositeCallbackError = callbackError;
    window.JSBridge.openMicrosite?.(webUrl, title, providerName);
  } else if (window.webkit) {
    // ios
    window.bridge.openMicrositeCallback = callback;
    window.bridge.openMicrositeCallbackError = callbackError;

    window.webkit.messageHandlers.observer.postMessage({
      name: "openMicrosite",
      webUrl: webUrl,
      title: title,
      providerName: providerName,
    });
  }
};

const closeMicrositeWithResult = (result: string) => {
  if (window.JSBridge) {
    // android
    window.JSBridge.closeMicrositeWithResult?.(result);
  } else if (window.webkit) {
    // ios
    const message = {
      name: "closeMicrositeWithResult",
      result: result,
    };
    window.webkit.messageHandlers.observer.postMessage(message);
  }
};

const openWebview = (
  webUrl: string,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    openWebviewCallbackError: null,
  };
  if (window.JSBridge) {
    // android
    window.bridge.openWebviewCallbackError = callbackError;
    window.JSBridge.openWebview?.(webUrl);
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

const closeToPaotangHome = (card: string) => {
  if (window.JSBridge) {
    // android
    window.JSBridge.closeToPaotangHome?.(card);
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage({
      name: "closeToPaotangHome",
      card: card,
    });
  }
};

const openMiniApp = (
  miniAppUUID: string,
  miniAppDestination: string,
  miniAppParams: string,
  callback: (result: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  window.bridge = {
    openMiniAppCallback: null,
    openMiniAppCallbackError: null,
  };
  if (window.JSBridge) {
    // android
    window.bridge.openMiniAppCallback = callback;
    window.bridge.openMiniAppCallbackError = callbackError;
    window.JSBridge.openMiniApp?.(
      miniAppUUID,
      miniAppDestination,
      miniAppParams
    );
  } else if (window.webkit) {
    // ios
    window.bridge.openMiniAppCallback = callback;
    window.bridge.openMiniAppCallbackError = callbackError;
    window.webkit.messageHandlers.observer.postMessage({
      name: "openMiniApp",
      miniAppUUID: miniAppUUID,
      miniAppDestination: miniAppDestination,
      miniAppParams: miniAppParams,
    });
  }
};

const closeMiniAppWithResult = (result: string) => {
  if (window.JSBridge) {
    // android
    window.JSBridge.closeMiniAppWithResult?.(result);
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage({
      name: "closeMiniAppWithResult",
      result: result,
    });
  }
};

const copyToClipboard = (text: string, callback: () => void) => {
  window.bridge = {
    copyToClipboardCallback: null,
  };
  if (window.JSBridge) {
    // android
    window.bridge.copyToClipboardCallback = callback;
    window.JSBridge.copyToClipboard?.(text);
  } else if (window.webkit) {
    // ios
    window.bridge.copyToClipboardCallback = callback;
    window.webkit.messageHandlers.observer.postMessage({
      name: "copyToClipboard",
      text: text,
    });
  }
};

const openEmailSetting = (
  emailType: String,
  callback: (success: boolean) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  var obj = {
    name: "openEmailSetting",
    emailType: emailType,
  };
  if (window.JSBridge) {
    // android
    let jsonString = JSON.stringify(obj);
    window.bridge.openEmailSettingCallbackError = callbackError;
    window.bridge.openEmailSettingCallback = callback;
    window.JSBridge.openEmailSetting?.(jsonString);
  } else if (window.webkit) {
    // ios
    window.bridge.openEmailSettingCallbackError = callbackError;
    window.bridge.openEmailSettingCallback = callback;
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const openEmailSettingFail = (
  callback: (success: boolean) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.openEmailSettingCallbackError = callbackError;
    window.bridge.openEmailSettingCallback = callback;
    window.JSBridge.openEmailSetting?.("failed");
  }
};

const openOnboardFlow = (
  productType: string,
  callback: (submitRefNo: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  var obj = {
    name: "openOnboardFlow",
    productType: productType,
  };

  window.bridge.openOnboardFlowCallbackError = callbackError;
  window.bridge.openOnboardFlowCallback = callback;

  if (window.JSBridge) {
    // android
    let json = JSON.stringify(obj);
    window.JSBridge.openOnboardFlow?.(json);
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const openPTPayPlusFlow = (
  finishButtonTitle: string,
  callback: () => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  var obj = {
    name: "openPTPayPlusFlow",
    finishButtonTitle: finishButtonTitle,
  };

  window.bridge.openPTPayPlusFlowCallback = callback;
  window.bridge.openPTPayPlusFlowCallbackError = callbackError;

  if (window.JSBridge) {
    // android
    let jsonString = JSON.stringify(obj);
    window.JSBridge.openPTPayPlusFlow?.(jsonString);
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const openPTPayPlusFlowFail = (
  callback: () => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  if (window.JSBridge) {
    // android
    window.bridge.openPTPayPlusFlowCallbackError = callbackError;
    window.bridge.openPTPayPlusFlowCallback = callback;
    window.JSBridge.openPTPayPlusFlow?.("failed");
  }
};

const openUniversalJSBridge = (
  parameters: string,
  jsBridgeName: string,
  callbackMethod: string,
  callbackErrorMethod: string,
  callback: (result: object) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  const jObj = JSON.parse(parameters);
  let jStr = JSON.stringify(jObj);

  window.bridge = window.bridge || {};

  window.bridge[callbackMethod] = callback;
  window.bridge[callbackErrorMethod] = callbackError;

  if (window.JSBridge) {
    // android
    let jsonString = jStr;
    window.JSBridge[jsBridgeName]?.(jsonString);
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage(jObj);
  }
};

const openLinkCasa = (callback: (success: boolean) => void) => {
  window.bridge.openLinkCasaCallback = callback;
  if (window.JSBridge) {
    // android
    window.JSBridge.openLinkCasa?.();
  } else if (window.webkit) {
    // ios
    var obj = {
      name: "openLinkCasa",
    };
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const openVirtualAssistant = (
  action: string,
  flow: string,
  screenName: string,
  condition?: string,
  delay?: number,
  position?: string,
  paddingTop?: number,
  paddingBottom?: number,
  callbackError?: (errorCode: string, errorDescription: string) => void
): void => {
  const obj = {
    name: "openVirtualAssistant",
    action,
    flow,
    screenName,
    condition,
    delay,
    position,
    paddingTop,
    paddingBottom
  };

  if (!window.bridge) {
    window.bridge = {};
  }

  window.bridge.openVirtualAssistantCallbackError = callbackError;

  if (window.JSBridge) {
    const jsonString = JSON.stringify(obj);
    window.JSBridge.openVirtualAssistant?.(jsonString);
  } else if (window.webkit?.messageHandlers?.observer) {
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const openNative = (
  featureName: string,
  flowName: string,
  callback: (result?: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void,
  additionalParams?: string
) => {
  const obj = {
     name: 'openNative',
     featureName: featureName,
     flowName: flowName,
     additionalParams: additionalParams
  }
  if (!window.bridge) {
    window.bridge = {};
  }
  window.bridge.openNativeCallbackError = callbackError;
  window.bridge.openNativeCallback = callback;
  if (window.JSBridge) {
    // Android
    const jsonString = JSON.stringify(obj);
    window.JSBridge.openNative?.(jsonString)
  } else if (window.webkit) {
    // iOS
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};


export {
  openExternalBrowser,
  openDeepLink,
  openInternalDeepLink,
  openInternalDeepLinkMVP3,
  openInternalDeepLinkMVP3Fail,
  openMicrosite,
  closeMicrositeWithResult,
  openWebview,
  closeWebview,
  shareText,
  closeToPaotangHome,
  openMiniApp,
  closeMiniAppWithResult,
  copyToClipboard,
  openEmailSetting,
  openEmailSettingFail,
  openOnboardFlow,
  openPTPayPlusFlow,
  openPTPayPlusFlowFail,
  openUniversalJSBridge,
  openLinkCasa,
  openVirtualAssistant,
  openNative
};


