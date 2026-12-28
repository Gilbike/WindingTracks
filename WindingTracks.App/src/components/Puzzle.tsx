import { useMemo } from "react";
import type { Track } from "../types";
import TrackImage from "./TrackImage";

interface PuzzleProps {
    tracks: Track[][];
}

export function Puzzle({ tracks }: PuzzleProps) {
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
        <div className="border border-secondary pl-1 pt-1 pr-2 pb-2 mt-4 mx-4 md:mx-auto md:w-[calc(100dvh-2rem)]">
            <div className="overflow-hidden grid grid-cols-[2rem_repeat(5,minmax(0,1fr))] grid-rows-[2rem_repeat(5,minmax(0,1fr))]">
                <div></div>
                {colCounts.map((count) => (
                    <p className="text-center self-center font-bold text-2xl">
                        {count}
                    </p>
                ))}
                {tracks.map((row, rowIndex) => (
                    <>
                        <p className="text-center self-center font-bold text-2xl">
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
        </div>
    );
}
