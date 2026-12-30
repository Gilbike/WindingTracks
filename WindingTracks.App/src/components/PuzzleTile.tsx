import { TrainTrack, X } from "lucide-react";
import usePuzzle from "../hooks/usePuzzle";
import TrackImage from "./TrackImage";
import type { Track } from "../types";
import type { PuzzleTrackTool } from "../contexts/PuzzleContext";

interface PuzzleTileProps {
    row: number;
    column: number;
}

export default function PuzzleTile({ row, column }: PuzzleTileProps) {
    const trackTool: Record<PuzzleTrackTool, Track> = {
        "track-v": "Vertical",
        "track-h": "Horizontal",
        "track-br": "BottomToRight",
        "track-tr": "TopToRight",
        "track-tl": "LeftToTop",
        "track-bl": "LeftToBottom",
    };

    const { tiles, setTile, selectedTool } = usePuzzle();

    const Content = () => {
        const thisTile = tiles[row][column];
        if (thisTile.type == "fixed" || thisTile.type == "track") {
            return <TrackImage direction={thisTile.direction} />;
        } else if (thisTile.type == "empty") {
            return <TrackImage direction="Empty" />;
        } else if (thisTile.type == "crossedout") {
            return <X size={48} className="mx-auto text-primary" />;
        } else if (thisTile.type == "noted") {
            return (
                <TrainTrack
                    size={22}
                    className="text-neutral-500/40 absolute left-2 top-2"
                />
            );
        }
    };

    const handleOnClick = () => {
        const thisTile = tiles[row][column];
        if (thisTile.type == "fixed") return;
        if (selectedTool == "note") {
            if (thisTile.type != "empty") return;
            setTile(row, column, { type: "noted" });
        } else if (selectedTool == "crossout") {
            if (thisTile.type != "empty") return;
            setTile(row, column, { type: "crossedout" });
        } else if (selectedTool == "eraser") {
            setTile(row, column, { type: "empty" });
        } else {
            if (thisTile.type == "crossedout") return;
            setTile(row, column, {
                type: "track",
                direction: trackTool[selectedTool],
            });
        }
    };

    return (
        <button
            style={{
                borderTopWidth: row == 0 ? "1px" : "0px",
                borderLeftWidth: column == 0 ? "1px" : "0px",
            }}
            className="border-primary border-r border-b relative bg-secondary"
            onClick={handleOnClick}
        >
            <Content />
        </button>
    );
}
