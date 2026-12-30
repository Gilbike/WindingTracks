import { useEffect, useMemo, useState } from "react";
import type { ApiPuzzle, Track } from "../types";
import { Eraser, Pencil, TrainTrack, X } from "lucide-react";
import ToggleButton from "./ToggleButton";
import PuzzleTile from "./PuzzleTile";
import {
    PuzzleContext,
    type PuzzleTileState,
    type PuzzleTool,
} from "../contexts/PuzzleContext";
import TrackImage from "./TrackImage";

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
                columnCounts: colCounts,
                rowCounts,
                selectedTool: tool,
                size: { rows: rows, columns: columns },
                solution: tracks,
                tiles: tiles,
                setTile,
            }}
        >
            <div className="rounded-xl bg-secondary/60 md:p-4 pr-2 pb-4 m-2 md:mx-auto max-h-[calc(100dvh-2rem)] w-auto aspect-square flex flex-col justify-between">
                <div
                    style={{
                        display: "grid",
                        gridTemplateRows: `2rem repeat(${columns}, minmax(0, 1fr))`,
                        gridTemplateColumns: `2rem repeat(${columns}, minmax(0, 1fr))`,
                    }}
                    className="max-h-[80dvh] h-full mx-auto"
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
                        <>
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
                        </>
                    ))}
                </div>
                <div className="flex flex-row items-center justify-evenly mt-2">
                    <ToggleButton
                        onClick={() => setTool("note")}
                        enabled={tool === "note"}
                        icon={<Pencil />}
                    />
                    <ToggleButton
                        onClick={() => setTool("track")}
                        enabled={tool === "track"}
                        icon={<TrainTrack />}
                    />
                    <ToggleButton
                        onClick={() => setTool("crossout")}
                        enabled={tool === "crossout"}
                        icon={<X />}
                    />
                    <ToggleButton
                        onClick={() => setTool("eraser")}
                        enabled={tool === "eraser"}
                        icon={<Eraser />}
                    />
                </div>
            </div>
        </PuzzleContext.Provider>
    );
}
