import { create } from "zustand";

interface PinAndFaceScanStoreType {
  authorizationCode: null | string;
  setAuthorizationCode: (authorizationCode: string) => void;
}

const usePinAndFaceScanStore = create<PinAndFaceScanStoreType>((set) => ({
  authorizationCode: null,
  setAuthorizationCode: (authorizationCode: string) =>
    set({ authorizationCode }),
}));

export default usePinAndFaceScanStore;