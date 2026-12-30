import { useMemo, useState } from "react";
import type { Track } from "../types";
import TrackImage from "./TrackImage";
import { Eraser, Pencil, TrainTrack, X } from "lucide-react";
import ToggleButton from "./ToggleButton";

interface PuzzleProps {
    tracks: Track[][];
    sizeX: number;
    sizeY: number;
}

export function Puzzle({ tracks, sizeX, sizeY }: PuzzleProps) {
    type Tool = "track" | "note" | "eraser" | "crossout";

    const [tool, setTool] = useState<Tool>("note");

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

    return (
        <div className="rounded-xl bg-secondary/60 p-4 m-4 md:mx-auto max-h-[calc(100dvh-2rem)] w-auto aspect-square flex flex-col justify-between">
            <div
                style={{
                    display: "grid",
                    gridTemplateRows: `2rem repeat(${sizeY}, minmax(0, 1fr))`,
                    gridTemplateColumns: `2rem repeat(${sizeY}, minmax(0, 1fr))`,
                }}
                className="max-h-[80dvh] w-fit mx-auto"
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
                        <p className="font-bold text-center text-2xl place-self-center">
                            {rowCounts[rowIndex]}
                        </p>
                        {row.map((item, colIndex) => (
                            <TrackImage
                                key={`${rowIndex}-${colIndex}`}
                                direction={item}
                            />
                        ))}
                    </>
                ))}
            </div>
            {/* <div className="overflow-hidden grid grid-cols-5 grid-rows-5 border-l border-t border-primary max-h-[80dvh] aspect-square w-fit mx-auto">
                {tracks.map((row, rowIndex) => (
                    <>
                        {row.map((item, colIndex) => (
                            <TrackImage
                                key={`${rowIndex}-${colIndex}`}
                                direction={item}
                            />
                        ))}
                    </>
                ))}
            </div> */}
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
    );
}
