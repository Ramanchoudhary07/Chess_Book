import { Save, X } from "lucide-react";
import React, { useState } from "react";
import useOpeningStore from "../../hooks/useOpeningsStore.js";

// bg-[#16213E]

const AddOpeningModal = ({ setIsModalOpen }) => {
  const { addOpening } = useOpeningStore();
  const [formData, setFormData] = useState({
    name: "",
    color: "white",
    tags: [],
  });
  const [tagString, setTagString] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    formData.tags = tagString.split(" ");
    await addOpening({ openingData: formData });
    setIsModalOpen(false);
  };

  return (
    <div className="absolute inset-0 z-70 bg-[#16213E]/20 backdrop-blur-lg flex flex-col items-center justify-center gap-2">
      <div className="flex flex-col gap-2 w-full max-w-md bg-[#16213E] border border-slate-700/50 rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-700/50 ">
          <h2 className="text-[#e2e0fc] font-semibold text-xl tracking-tight">
            Add New Opening
          </h2>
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
              Opening Name
            </label>
            <input
              type="text"
              placeholder="e.g. Sicilian Defense"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full p-3 bg-[#0f1a38] text-[#e2e0fc] border border-slate-700/50 rounded-lg focus:outline-none focus:border-[#ffd58a] focus:ring-1 focus:ring-[#ffd58a] placeholder:text-slate-500 transition-all"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-300 ml-1">
              Playing As
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, color: "white" })}
                className={`flex-1 py-2.5 rounded-lg border font-medium transition-all ${
                  formData.color === "white"
                    ? "bg-slate-100 text-[#16213E] border-slate-100"
                    : "bg-[#0f1a38] text-slate-400 border-slate-700/50 hover:border-slate-500"
                }`}
              >
                White
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, color: "black" })}
                className={`flex-1 py-2.5 rounded-lg border font-medium transition-all ${
                  formData.color === "black"
                    ? "bg-[#0a0f1c] text-white border-slate-900 shadow-inner"
                    : "bg-[#0f1a38] text-slate-400 border-slate-700/50 hover:border-slate-500"
                }`}
              >
                Black
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-300 ml-1">
              Tags (space separated)
            </label>
            <input
              type="text"
              placeholder="e.g. aggressive e4 sharp"
              value={tagString}
              onChange={(e) => setTagString(e.target.value)}
              className="w-full p-3 bg-[#0f1a38] text-[#e2e0fc] border border-slate-700/50 rounded-lg focus:outline-none focus:border-[#ffd58a] focus:ring-1 focus:ring-[#ffd58a] placeholder:text-slate-500 transition-all"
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
              Save Opening
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOpeningModal;
