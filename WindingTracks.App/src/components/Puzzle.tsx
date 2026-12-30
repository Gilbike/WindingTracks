import { Fragment, useEffect, useMemo, useState } from "react";
import type { ApiPuzzle, Track } from "../types";
import PuzzleTile from "./PuzzleTile";
import {
    PuzzleContext,
    type PuzzleTileState,
    type PuzzleTool,
    type TrackPuzzleTileState,
} from "../contexts/PuzzleContext";
import PuzzleToolbar from "./PuzzleToolbar";
import ReactConfetti from "react-confetti";

interface PuzzleProps {
    tracks: Track[][];
    rows: number;
    columns: number;
    entry: ApiPuzzle["entry"];
    exit: ApiPuzzle["exit"];
}

export function Puzzle({ tracks, rows, columns, entry, exit }: PuzzleProps) {
    const emptyTracks = useMemo(() => {
        const result: PuzzleTileState[][] = [];
        for (let i = 0; i < rows; i++) {
            result.push([]);
            for (let j = 0; j < columns; j++) {
                const isEntry = i === entry.y && j === entry.x;
                const isExit = i === exit.y && j === exit.x;

                if (isEntry || isExit) {
                    result[i].push({ type: "fixed", direction: tracks[i][j] });
                    continue;
                }
                result[i].push({ type: "empty" });
            }
        }
        return result;
    }, [tracks, rows, columns, entry.x, entry.y, exit.x, exit.y]);

    const [tool, setTool] = useState<PuzzleTool>("note");
    const [tiles, setTiles] = useState<PuzzleTileState[][]>(emptyTracks);
    const [completed, setCompleted] = useState(false);

    useEffect(() => {
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < columns; c++) {
                const translatedTile =
                    tiles[r][c].type == "track" || tiles[r][c].type == "fixed"
                        ? (tiles[r][c] as TrackPuzzleTileState).direction
                        : "Empty";
                if (tracks[r][c] != translatedTile) return;
            }
        }

        setCompleted(true);
    }, [tiles]);

    useEffect(() => {
        setTiles(emptyTracks);
    }, [emptyTracks]);

    const rowCounts = useMemo(() => {
        const counts = [0, 0, 0, 0, 0];
        for (let i = 0; i < 5; i++) {
            for (let j = 0; j < 5; j++) {
                if (tracks[i][j] != "Empty") counts[i]++;
            }
        }
        return counts;
    }, [tracks]);

    const colCounts = useMemo(() => {
        const counts = [0, 0, 0, 0, 0];
        for (let i = 0; i < 5; i++) {
            for (let j = 0; j < 5; j++) {
                if (tracks[j][i] != "Empty") counts[i]++;
            }
        }
        return counts;
    }, [tracks]);

    const setTile = (row: number, column: number, state: PuzzleTileState) => {
        setTiles((prev) =>
            prev.map((r, rIdx) =>
                rIdx === row
                    ? r.map((cell, cIdx) => (cIdx === column ? state : cell))
                    : r,
            ),
        );
    };

    return (
        <PuzzleContext.Provider
            value={{
                tool: { get: () => tool, set: setTool },
                columnCounts: colCounts,
                rowCounts,
                selectedTool: tool,
                size: { rows: rows, columns: columns },
                solution: tracks,
                tiles: tiles,
                setTile,
                completed,
            }}
        >
            <div className="relative rounded-xl bg-secondary/60 md:p-4 pr-2 pb-4 m-2 md:mx-auto max-h-[calc(100dvh-2rem)] w-auto aspect-square flex not-md:flex-col justify-between md:items-start">
                {completed && (
                    <div className="overflow-hidden text-white font-bold text-4xl absolute flex items-center justify-center top-0 left-0 z-50 w-full h-full bg-[color-mix(in_srgb,var(--color-primary)_60%,black_40%)]/90 rounded-xl">
                        Completed 🎉
                        <ReactConfetti
                            numberOfPieces={500}
                            gravity={0.3}
                            initialVelocityY={50}
                        />
                    </div>
                )}
                <div
                    style={{
                        display: "grid",
                        gridTemplateRows: `2rem repeat(${columns}, minmax(0, 1fr))`,
                        gridTemplateColumns: `2rem repeat(${columns}, minmax(0, 1fr))`,
                    }}
                    className="max-h-[60dvh] h-full mx-auto"
                >
                    <div></div>
                    {colCounts.map((col, index) => (
                        <p
                            key={`colnum-${index}`}
                            className="font-bold text-center text-2xl"
                        >
                            {col}
                        </p>
                    ))}
                    {tracks.map((row, rowIndex) => (
                        <Fragment key={`row-${rowIndex}`}>
                            <p
                                key={`rownum-${rowIndex}`}
                                className="font-bold text-center text-2xl place-self-center"
                            >
                                {rowCounts[rowIndex]}
                            </p>
                            {row.map((_item, colIndex) => (
                                <PuzzleTile
                                    row={rowIndex}
                                    column={colIndex}
                                    key={`${rowIndex}-${colIndex}`}
                                />
                            ))}
                        </Fragment>
                    ))}
                </div>
                <PuzzleToolbar />
            </div>
        </PuzzleContext.Provider>
    );
}
