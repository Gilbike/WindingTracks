import { createContext } from "react";
import type { Track } from "../types";

export type PuzzleTrackTool =
    | "track-h"
    | "track-v"
    | "track-bl"
    | "track-br"
    | "track-tl"
    | "track-tr";
export type PuzzleTool = "note" | "crossout" | "eraser" | PuzzleTrackTool;

type EmptyPuzzleTileState = { type: "empty" };
type FixedPuzzleTileState = { type: "fixed"; direction: Track };
type CrossedOutPuzzleTileState = { type: "crossedout" };
type NotedPuzzleTileState = { type: "noted" };
export type TrackPuzzleTileState = { type: "track"; direction: Track };

export type PuzzleTileState =
    | EmptyPuzzleTileState
    | FixedPuzzleTileState
    | CrossedOutPuzzleTileState
    | NotedPuzzleTileState
    | TrackPuzzleTileState;

interface PuzzleContextData {
    tool: { get: () => PuzzleTool; set: (tool: PuzzleTool) => void };
    completed: boolean;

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
    tool: {
        get: () => "note",
        set: (tool: PuzzleTool) => {},
    },
    completed: false,
});
