import { useContext } from "react";
import { PuzzleContext } from "../contexts/PuzzleContext";

export default function usePuzzle() {
    const context = useContext(PuzzleContext);
    if (!context) throw new Error("usePuzzle used outside of provider");
    return context;
}
