import { Chess } from "chess.js";
import { Check, Copy } from "lucide-react";
import React, { useState } from "react";
import { Chessboard } from "react-chessboard";

const AnalyzePage = () => {
  const [game, setGame] = useState(new Chess());
  const [boardOrientation, setBoardOrientation] = useState("white");
  const [moveArray, setMoveArray] = useState([]);
  const [pgn, setPgn] = useState(null);
  const [hasCopied, setHasCopied] = useState(false);
  const onDrop = ({ sourceSquare, targetSquare }) => {
    try {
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
      // console.log(move);
      setMoveArray((prev) => [...prev, move.san]);
      setGame(gameCopy);
      // setMoveArray((prev) => game.history());
      return true;
    } catch (error) {
      return false;
    }
  };

  const onReset = () => {
    setMoveArray([]);
    setGame(new Chess());
    setPgn(null);
  };

  const generatePgn = () => {
    const tempGame = new Chess();
    moveArray.forEach((move) => tempGame.move(move));

    const pgnString = tempGame
      .pgn()
      .replace(/\[.*?\]\s*/g, "")
      .trim();
    const newpgnString = pgnString.substring(0, pgnString.length - 1);

    setPgn(newpgnString);
  };

  const handleCopy = async () => {
    try {
      if (pgn !== null) {
        navigator.clipboard.writeText(pgn);
        setHasCopied(true);
        setTimeout(() => {
          setHasCopied(false);
        }, 1000);
      }
    } catch (error) {
      console.log(error);
      alert("ClipBoard is blocked by browser");
    }
  };

  return (
    <div className="flex w-full h-full min-h-0 overflow-hidden">
      <div className="flex flex-col p-6 md:p-10 justify-center items-center min-w-0 flex-1 min-h-0 overflow-hidden h-full">
        <div className="flex flex-col gap-2 bg-[#16213E] p-4 rounded-xl border-2 border-[#4e4639]">
          <div className="w-full max-w-140">
            <div className="bg-gray-200 flex items-center justify-center shadow-md rounded w-full aspect-square">
              <Chessboard
                options={{
                  darkSquareStyle: { backgroundColor: "#4e4639" },
                  lightSquareStyle: { backgroundColor: "#bbc5eb" },
                  position: game.fen(),
                  boardOrientation: boardOrientation,
                  onPieceDrop: onDrop,
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <aside className="w-full z-10 flex lg:w-80 lg:shrink-0 h-full min-h-0 overflow-hidden flex-col bg-[#16213E] p-4 shadow-[-4px_0_15px_rgba(0,0,0,0.1)] border-t md:border-t-0 md:border-l border-[#E2B96F]/40">
        <div className="border border-[#E2B96F]/40 p-2 mb-2 rounded-md flex items-center">
          {moveArray.length === 0 ? (
            <div className="p-2 text-[#d1c5b4]">play your first move</div>
          ) : (
            <div className="flex flex-wrap gap-2 items-center">
              {moveArray.map((m, i) => (
                <div
                  key={i}
                  className={`px-3 py-1.5 border border-transparent rounded-full bg-[#333348] text-[#d1c5b4]
                     
                      `}
                >
                  {i + 1}. {m}
                </div>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={onReset}
          className="hover:cursor-pointer mb-5 rounded-md p-2 text-[#d1c5b4] border border-[#E2B96F]/40"
        >
          Reset
        </button>
        <div className="rounded-md flex items-center justify-center p-2  text-[#d1c5b4] border border-[#E2B96F]/40">
          {pgn === null ? (
            <button
              onClick={generatePgn}
              className="hover:cursor-pointer rounded-md text-[#d1c5b4]"
            >
              Generate PGN
            </button>
          ) : (
            <div className="flex w-full justify-between gap-2">
              <p className=" flex-1 text-md  p-1 overflow-hidden">{pgn}</p>
              <button
                onClick={handleCopy}
                disabled={hasCopied}
                className=" ml-4"
              >
                {hasCopied ? <Check size={20} /> : <Copy size={20} />}
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default AnalyzePage;
