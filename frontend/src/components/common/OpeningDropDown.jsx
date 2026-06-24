import React, { useEffect, useState } from "react";
import useVariationStore from "../../hooks/useVariationsStore";
import { Chess } from "chess.js";
import { ChevronRight, Loader2 } from "lucide-react";
import useOpeningStore from "../../hooks/useOpeningsStore";

const OpeningDropDown = ({
  opening,
  setIsAddVariationModalOpen,
  setOpeningForVariationModal,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    selectedVariation,
    setSelectedVariation,
    currIndex,
    setCurrIndex,
    setSelectedVariationOpening,
  } = useVariationStore();

  const isVariationLoading = useOpeningStore(
    (state) => state.isVariationLoading,
  );

  return (
    <details
      open=""
      className="group rounded-lg overflow-hidden border border-[#4e4639] bg-[#111125]"
    >
      <summary className="flex items-center justify-between cursor-pointer p-3 transition-colors hover:bg-[#333348] select-none">
        <div className="flex items-center gap-2">
          <span className="text-[#d1c5b4] text-sm transition-transform group-open:rotate-90">
            <ChevronRight />
          </span>
          <span className="text-[#e2e0fc]  text-[18px]">{opening.name}</span>
          <span className="bg-[#333348] flex gap-1 font-medium text-[#d1c5b4]  text-[11px] px-2 py-0.5 rounded-full border border-[#4e4639] ">
            <span> {opening.variations.length} </span>
            <span>lines</span>
          </span>
        </div>
      </summary>
      <div className="flex flex-col gap-2 px-4 py-2 group-open:space-y-1 border-t border-[#4e4639]/50 bg-[#1a1a2e]">
        {opening.variations.map((v) => {
          return selectedVariation.id === v.id ? (
            <div
              key={v.id}
              onClick={() => {
                setSelectedVariation(v);
                setSelectedVariationOpening(opening);
                setCurrIndex(0);
              }}
              className={`cursor-pointer ralative flex items-center pl-6 py-1.5 gap-3  `}
            >
              <div className="bg-[#ffd58a] w-0.5 h-full rounded-full absolute left-[1.35rem] "></div>
              <span className="text-sm font-medium text-[#ffd58a]">
                {v.name}{" "}
              </span>
            </div>
          ) : (
            <div
              key={v.id}
              onClick={() => {
                setSelectedVariation(v);
                setSelectedVariationOpening(opening);
                setCurrIndex(0);
              }}
              className={`cursor-pointer group/line flex items-center pl-6 py-1.5 gap-3 `}
            >
              <div className="bg-[#4e4639] w-px h-full  absolute left-6 group-hover/line:bg-[#ffd58a]  transition-colors"></div>
              <span className="text-sm text-[#d1c5b4] group-hover/line:text-[#e2e0fc]  transition-colors">
                {v.name}{" "}
              </span>
            </div>
          );
        })}
        <div className="flex items-center justify-center p-4 border-t border-[#E2B96F]/40">
          <button
            onClick={() => {
              setOpeningForVariationModal({
                openingId: opening.id,
                openingName: opening.name,
              });
              setIsAddVariationModalOpen(true);
            }}
            className="bg-[#ffd58a] text-[#16213E] rounded-xl font-medium p-2"
          >
            {isVariationLoading ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              "+ Add Variation"
            )}
          </button>
        </div>
      </div>
    </details>
  );
};

export default OpeningDropDown;
