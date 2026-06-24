import React, { useEffect, useMemo, useState } from "react";
import useOpeningStore from "../hooks/useOpeningsStore";
import OpeningDropDown from "../components/common/OpeningDropDown";
import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";
import useVariationStore from "../hooks/useVariationsStore";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Loader,
  Loader2,
  Pause,
  Play,
} from "lucide-react";
import AddOpeningModal from "../components/common/AddOpeningModal";
import AddVariationModal from "../components/common/AddVariationModal";

const BookOpenings = () => {
  const openings = useOpeningStore((state) => state.openings);
  const isLoading = useOpeningStore((state) => state.isLoading);
  const fetchAllOpenings = useOpeningStore((state) => state.fetchAllOpenings);
  const {
    selectedVariation,
    currIndex,
    nextMove,
    prevMove,
    setCurrIndex,
    selectedVariationOpening,
  } = useVariationStore();
  const [game, setGame] = useState(new Chess());
  const [isPlaying, setIsPlaying] = useState(false);
  const [openingColor, setOpeningColor] = useState("white");
  const [isAddOpeningModalOpen, setIsAddOpeningModalOpen] = useState(false);
  const [isAddVariationModalOpen, setIsAddVariationModalOpen] = useState(false);
  const [openingForVariationModal, setOpeningForVariationModal] = useState({
    openingId: "",
    openingName: "",
  });

  const filterdOpenings = useMemo(() => {
    return openings.filter((opening) => opening.color === openingColor);
  }, [openings, openingColor]);

  useEffect(() => {
    let playInterval;

    if (isPlaying) {
      playInterval = setInterval(() => {
        // console.log(currIndex);
        const moveArrLen =
          Object.keys(selectedVariation).length === 0
            ? 0
            : selectedVariation.moveArray.length;
        const idx = useVariationStore.getState().currIndex;
        // console.log(idx);

        if (idx >= moveArrLen - 1) {
          setIsPlaying(!isPlaying);
          clearInterval(playInterval);
        } else {
          nextMove();
        }
      }, 1000);
    }

    return () => {
      if (playInterval) clearInterval(playInterval);
    };
  }, [isPlaying, selectedVariation, nextMove]);

  const currentFen = useMemo(() => {
    const tempGame = new Chess();
    if (Object.keys(selectedVariation).length === 0) return tempGame.fen();
    const moveArr = selectedVariation.moveArray;
    for (let i = 0; i <= currIndex; i++) {
      tempGame.move(moveArr[i]);
    }

    return tempGame.fen();
  }, [currIndex, selectedVariation]);

  const onDrop = ({ sourceSquare, targetSquare }) => {
    try {
      console.log(
        "piece is beeing dropped from: ",
        sourceSquare,
        " to: ",
        targetSquare,
      );

      const gameCopy = new Chess(game.fen());

      const move = gameCopy.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: "q",
      });
      if (move === null) {
        console.log("illegal move");
        return false;
      }

      setGame(gameCopy);
      return true;
    } catch (error) {
      return false;
    }
  };

  const playMove = ({ move }) => {
    try {
      const gameCopy = new Chess(game.fen());

      return true;
    } catch (error) {
      return false;
    }
  };

  useEffect(() => {
    async function fetchData() {
      await fetchAllOpenings();
    }
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="animate-spin text-[#ffd58a]" size={40} />
      </div>
    );
  }

  return (
    <div className="relative flex gap-2 w-full h-full min-h-0 overflow-hidden">
      {isAddOpeningModalOpen && (
        <AddOpeningModal setIsModalOpen={setIsAddOpeningModalOpen} />
      )}
      {isAddVariationModalOpen && (
        <AddVariationModal
          setIsModalOpen={setIsAddVariationModalOpen}
          opening={openingForVariationModal}
        />
      )}

      <div className="flex flex-col p-6 md:p-10 justify-center items-center min-w-0 flex-1 min-h-0 overflow-hidden h-full">
        <div className="flex flex-col gap-2 bg-[#16213E] p-4 rounded-xl border-2 border-[#4e4639]">
          <div className="w-full max-w-140">
            <div className="bg-gray-200 flex items-center justify-center shadow-md rounded w-full aspect-square">
              <Chessboard
                options={{
                  darkSquareStyle: { backgroundColor: "#4e4639" },
                  lightSquareStyle: { backgroundColor: "#bbc5eb" },
                  position: currentFen,
                  boardOrientation: openingColor,
                }}
              />
            </div>
          </div>

          <div className=" bg-[#1A1A2E] p-2 rounded-md">
            {Object.keys(selectedVariation).length === 0 ? (
              <div className="flex justify-center items-center text-[#d1c5b4]">
                Please Select any variation to play
              </div>
            ) : (
              <div className="flex gap-8 justify-center items-center">
                <button
                  disabled={currIndex === 0}
                  onClick={prevMove}
                  className="rounded-md p-1 text-[#eac076]"
                >
                  <ChevronLeft />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className=" rounded-md text-[#eac076]"
                >
                  {isPlaying ? <Pause /> : <Play />}
                </button>
                <button
                  disabled={
                    currIndex === selectedVariation.moveArray.length - 1
                  }
                  onClick={nextMove}
                  className=" rounded-md text-[#eac076]"
                >
                  <ChevronRight />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-[#1e1e32] mt-4 p-4 w-full max-w-150 rounded-xl border border-[#4e4639] shadow-md">
          <div className="flex flex-wrap gap-2 items-center">
            {Object.keys(selectedVariation).length === 0 ? (
              <p className="text-[#d1c5b4] flex justify-center mx-auto items-center">
                Pleases select a Variation
              </p>
            ) : (
              <div className="flex flex-wrap gap-2 items-center">
                {selectedVariation.moveArray.map((m, i) => (
                  <div
                    key={i}
                    className={`px-3 py-1.5 border border-transparent rounded-full 
                     ${i === currIndex ? "bg-[#d1c5b4] text-[#333348]" : "bg-[#333348] text-[#d1c5b4]"} 
                      `}
                  >
                    {i + 1}. {m}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <aside className="w-full z-10 flex lg:w-80 lg:shrink-0 h-full min-h-0 overflow-hidden flex-col bg-[#16213E] p-4 shadow-[-4px_0_15px_rgba(0,0,0,0.1)] border-t md:border-t-0 md:border-l border-[#E2B96F]/40">
        {/* panel headers */}
        <div className="text-white text-lg p-6">
          {/* headings */}
          <div className="flex gap-2 mb-6 items-center ">
            <span className="pt-2 flex justify-center items-end">
              <BookOpen className="text-[#ffd58a]" size={24} />
            </span>
            <h2 className="text-[#e2e0fc] md:text-[32px] text-[24px] tracking-tight">
              Book Openings
            </h2>
          </div>
          {/* white/black toggle */}
          <div className="bg-[#111125] p-1 rounded-full flex items-center mb-3 border border-[#4e4639] shadow-inner">
            <button
              onClick={() => setOpeningColor("white")}
              className={`flex-1 py-1.5 px-4 rounded-full   font-medium text-sm shadow-sm transition-all duration-400 ease-in-out text-center 
              ${openingColor === "white" ? "border border-[#9a8f80]/30 bg-[#333348] text-[#e2e0fc]" : "text-[#d1c5b4] hover:text-[#e2e0fc]"}  `}
            >
              White
            </button>
            <button
              onClick={() => setOpeningColor("black")}
              className={`flex-1 py-1.5 px-4 rounded-full   font-medium text-sm shadow-sm transition-all duration-400 text-center 
                 ${openingColor === "black" ? "border border-[#9a8f80]/30 bg-[#333348] text-[#e2e0fc]" : "text-[#d1c5b4] hover:text-[#e2e0fc]"} 
                
                `}
            >
              Black
            </button>
          </div>
        </div>
        {/* opening list */}
        <div className=" flex-1 p-4 space-y-2 overflow-y-auto min-h-0">
          {filterdOpenings.map((o) => {
            return (
              <div key={o.id}>
                <OpeningDropDown
                  opening={o}
                  setIsAddVariationModalOpen={setIsAddVariationModalOpen}
                  setOpeningForVariationModal={setOpeningForVariationModal}
                />{" "}
              </div>
            );
          })}

          {filterdOpenings.length === 0 && (
            <p className="text-sm text-[#ffd58a] italic">
              No {openingColor} openings stored yet
            </p>
          )}
        </div>

        <div className="flex items-center justify-center p-4 border-t border-[#E2B96F]/40">
          <button
            onClick={() => setIsAddOpeningModalOpen(true)}
            className="bg-[#ffd58a] text-[#16213E] rounded-xl font-medium p-2"
          >
            + Add Opening
          </button>
        </div>
      </aside>
    </div>
  );
};

export default BookOpenings;
