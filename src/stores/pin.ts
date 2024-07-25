import { create } from "zustand";

interface PinStoreType {
  authorizationCode: null | string;
  setAuthorizationCode: (authorizationCode: string) => void;
}

const usePinStore = create<PinStoreType>((set) => ({
  authorizationCode: null,
  setAuthorizationCode: (authorizationCode: string) =>
    set({ authorizationCode }),
}));

export default usePinStore;