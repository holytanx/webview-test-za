import { create } from "zustand";

type State = {
  base64Image: string | null;
};

type Actions = {
  isReady: () => boolean;
  setBase64: (rawBase64: string) => void;
  reset: () => void;
};

const initialState: State = {
  base64Image: null,
};

const useImageStore = create<State & Actions>()((set, get) => ({
  ...initialState,
  isReady: () => {
    if (get().base64Image) {
      return true;
    }
    return false;
  },
  setBase64: (rawBase64: string) => {
    if (!rawBase64.includes("data:image")) {
      rawBase64 = `data:image/png;base64,${rawBase64}`;
    }
    set({ base64Image: rawBase64 });
  },
  reset: () => {
    set({ base64Image: null });
  },
}));

export default useImageStore;
