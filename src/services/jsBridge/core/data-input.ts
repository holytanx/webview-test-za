const openContact = (
  callback: (number: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  
  const obj = {
    name: 'openContact'
  }
 
  window.bridge.openContactCallback = callback;
  window.bridge.openContactCallbackError = callbackError;
 
  if (window.JSBridge) {
    // android
    window.JSBridge.openContact?.();
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const openPinVerify = (
  clientId: string,
  scope: string,
  callback: (authorizationCode: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {

  const obj = {
    name: 'openPinVerify',
    clientId: clientId,
    scope: scope
  }

  window.bridge.openPinVerifyCallback = callback;
  window.bridge.openPinVerifyCallbackError = callbackError;
  
  if (window.JSBridge) {
    // android
    let jsonString = JSON.stringify(obj);
    window.JSBridge.openPinVerify?.(jsonString);
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
};

const shareContent = (
  title: string | undefined,
  description: string | undefined,
  content: string,
  icon: string | undefined,
  type: string, // ["TEXT"||"IMAGE"]
  callback: (packageName?: string) => void,
  callbackError: (errorCode: string, errorDescription: string) => void
) => {
  
  const obj = {
     name: 'shareContent',
     title: title,
     description: description,
     content: content,
     type: type,
     icon: icon
  }

  window.bridge.shareContentCallbackError = callbackError;
  window.bridge.shareContentCallback = callback;

  if (window.JSBridge) {
    // android
    let jsonString = JSON.stringify(obj);
    window.JSBridge.shareContent?.(jsonString);
  } else if (window.webkit) {
    // ios
    window.webkit.messageHandlers.observer.postMessage(obj);
  }
}


export { openContact, openPinVerify, shareContent };