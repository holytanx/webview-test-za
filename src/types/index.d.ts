interface Window {
  JSBridge: any;
  webkit: any;
  bridge: {
    getLocationCallbackError: any,
      getLocationCallback: any,
      stopLocationUpdatesCallback: any,
      stopLocationUpdatesCallbackError: any,
      getGalleryImageCallbackError: any,
      getGalleryImageCallback: any,
      saveImageToGalleryCallbackError: any,
      saveImageToGalleryCallback: any,
      getCameraImageCallback: any,
      getCameraImageCallbackError: any,
      getQrCodeCallbackError: any,
      getQrCodeCallback: any,
      openPwPCallbackError: any,
      initAuthCallback: any,
      initAuthCallbackError: any,
  };
}

interface Navigator {
  getUserMedia(
    options: { video?: boolean; audio?: boolean },
    success: (stream: any) => void,
    error?: (error: string) => void
  ): void;
}
