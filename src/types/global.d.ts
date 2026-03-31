export interface NativeBridge {
    device?: {
      appVersion: string;
    };
    config?: {
      maskAccountNumber: boolean;
    };
    safeAreas?: {
      top: number;
      bottom: number;
    };
  }
  
  declare global {
    interface Window {
      native?: NativeBridge;
    }
  }
  