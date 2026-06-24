import { create } from "zustand";
import api from "../services/api";
import { Chess } from "chess.js";
import useOpeningStore from "./useOpeningsStore";

const useVariationStore = create((set) => ({
  currIndex: 0,
  setCurrIndex: (idx) => {
    set({ currIndex: idx });
  },

  nextMove: () => set((state) => ({ currIndex: state.currIndex + 1 })),
  prevMove: () => set((state) => ({ currIndex: state.currIndex - 1 })),

  selectedVariationOpening: null,

  setSelectedVariationOpening: (opening) => {
    set({ selectedVariationOpening: opening });
  },

  selectedVariation: {},
  setSelectedVariation: (v) => {
    set({ selectedVariation: v });
  },
}));

export default useVariationStore;
