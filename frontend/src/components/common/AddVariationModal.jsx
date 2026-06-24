import { Save, X } from "lucide-react";
import React, { useState } from "react";
import useOpeningStore from "../../hooks/useOpeningsStore";

const AddVariationModal = ({ setIsModalOpen, opening }) => {
  const addVariation = useOpeningStore((state) => state.addVariation);
  const [formData, setFormData] = useState({
    name: "",
    openingId: opening.openingId,
    moves: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addVariation({ variationData: formData });
    setIsModalOpen(false);
  };
  return (
    <div className="absolute inset-0 z-70 bg-[#16213E]/20 backdrop-blur-lg flex flex-col items-center justify-center gap-2">
      <div className="flex flex-col gap-2 w-full max-w-md bg-[#16213E] border border-slate-700/50 rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-700/50 ">
          <div className="flex flex-col gap-1">
            <h2 className="text-[#e2e0fc] font-semibold text-xl tracking-tight">
              Add New Variation
            </h2>
            <p className="text-[#ffd58a] text-sm">For {opening.openingName}</p>
          </div>
          <button
            onClick={() => setIsModalOpen(false)}
            className="bg-[#ffd58a] text-[#16213E] rounded-md"
          >
            <X size={20} />
          </button>
        </div>
        <form
          onSubmit={handleSubmit}
          action=""
          className="flex flex-col gap-5 p-5"
        >
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">
              Variation Name
            </label>
            <input
              type="text"
              placeholder="e.g. Advance Variation (Caro-kann)"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full p-3 bg-[#0f1a38] text-[#e2e0fc] border border-slate-700/50 rounded-lg focus:outline-none focus:border-[#ffd58a] focus:ring-1 focus:ring-[#ffd58a] placeholder:text-slate-500 transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 ml-1">
              Move's PGN string
            </label>
            <input
              type="text"
              placeholder="1.e4 e5 2.d4"
              value={formData.moves}
              onChange={(e) =>
                setFormData({ ...formData, moves: e.target.value })
              }
              className="w-full p-3 bg-[#0f1a38] text-[#e2e0fc] border border-slate-700/50 rounded-lg focus:outline-none focus:border-[#ffd58a] focus:ring-1 focus:ring-[#ffd58a] placeholder:text-slate-500 transition-all"
              required
            />
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2.5 text-slate-300 font-medium hover:bg-slate-800 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#ffd58a] text-[#16213E] font-bold rounded-lg hover:bg-[#ffdfa3] transition-colors shadow-[0_0_15px_rgba(255,213,138,0.15)]"
            >
              <Save size={18} className="stroke-[2.5]" />
              Save Variation
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVariationModal;
