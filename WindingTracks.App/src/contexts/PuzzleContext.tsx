import { createContext } from "react";
import type { Track } from "../types";

export type PuzzleTool = "note" | "track" | "crossout" | "eraser";

type EmptyPuzzleTileState = { type: "empty" };
type FixedPuzzleTileState = { type: "fixed"; direction: Track };
type CrossedOutPuzzleTileState = { type: "crossedout" };
type NotedPuzzleTileState = { type: "noted" };
type TrackPuzzleTileState = { type: "track"; direction: Track };

export type PuzzleTileState =
    | EmptyPuzzleTileState
    | FixedPuzzleTileState
    | CrossedOutPuzzleTileState
    | NotedPuzzleTileState
    | TrackPuzzleTileState;

interface PuzzleContextData {
    size: { rows: number; columns: number };
    columnCounts: number[];
    rowCounts: number[];
    selectedTool: PuzzleTool;
    solution: Track[][];
    tiles: PuzzleTileState[][];
    setTile: (row: number, column: number, state: PuzzleTileState) => void;
}

export const PuzzleContext = createContext<PuzzleContextData>({
    size: {
        rows: 0,
        columns: 0,
    },
    columnCounts: [],
    rowCounts: [],
    selectedTool: "note",
    solution: [],
    tiles: [],
    setTile: function (
        _row: number,
        _column: number,
        _state: PuzzleTileState,
    ): void {},
});
