import { create } from "zustand";
import api from "../services/api";
import { Chess } from "chess.js";

const tempGame = new Chess();

const useOpeningStore = create((set, get) => ({
  openings: [],
  isLoading: false,
  isVariationLoading: false,

  fetchAllOpenings: async () => {
    set({ isLoading: true });
    try {
      const res = await api.get("/openings");
      const ops = res.data.data.map((opening) => {
        return {
          ...opening,
          variations: opening.variations.map((v) => {
            tempGame.loadPgn(v.moves);
            return {
              ...v,
              moveArray: tempGame.history(),
            };
          }),
        };
      });

      set({ openings: ops, isLoading: false });
    } catch (error) {
      console.log("Error in api call to fetching opening:", error);
      set({ isLoading: false });
    }
  },

  addOpening: async ({ openingData }) => {
    set({ isLoading: true });
    try {
      const res = await api.post("/openings", openingData);

      const ops = res.data.data.map((opening) => {
        return {
          ...opening,
          variations: opening.variations.map((v) => {
            tempGame.loadPgn(v.moves);
            return {
              ...v,
              moveArray: tempGame.history(),
            };
          }),
        };
      });
      set({ openings: ops, isLoading: false });
    } catch (error) {
      console.log("Error in api call to add opening:", error);
      set({ isLoading: false });
    }
  },

  addVariation: async ({ variationData }) => {
    try {
      set({ isVariationLoading: true });
      const res = await api.post("/variations", variationData);

      const resVariation = res.data.data;

      tempGame.loadPgn(resVariation.moves);

      const newVariation = { ...resVariation, moveArray: tempGame.history() };
      const ops = get().openings.map((o) =>
        o.id === newVariation.openingId
          ? { ...o, variations: [...o.variations, newVariation] }
          : o,
      );
      set({ openings: ops, isVariationLoading: false });
    } catch (error) {
      console.log("Error in api call to add opening:", error);
      set({ isVariationLoading: false });
    }
  },
}));

export default useOpeningStore;
