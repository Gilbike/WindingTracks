import { Eraser, Pencil, X } from "lucide-react";
import ToggleButton from "./ToggleButton";
import usePuzzle from "../hooks/usePuzzle";
import TrackImage from "./TrackImage";

export default function PuzzleToolbar() {
    const { tool } = usePuzzle();

    const currentTool = tool.get();

    return (
        <div className="grid grid-cols-3 grid-rows-2 justify-items-center mt-2 gap-2 not-md:h-fit">
            <ToggleButton
                onClick={() => tool.set("note")}
                enabled={currentTool === "note"}
                icon={<Pencil />}
            />
            <ToggleButton
                onClick={() => tool.set("crossout")}
                enabled={currentTool === "crossout"}
                icon={<X />}
            />
            <ToggleButton
                onClick={() => tool.set("eraser")}
                enabled={currentTool === "eraser"}
                icon={<Eraser />}
            />
            <ToggleButton
                onClick={() => tool.set("track-h")}
                enabled={currentTool === "track-h"}
                icon={<TrackImage direction="Horizontal" />}
            />
            <ToggleButton
                onClick={() => tool.set("track-br")}
                enabled={currentTool === "track-br"}
                icon={<TrackImage direction="BottomToRight" />}
            />
            <ToggleButton
                onClick={() => tool.set("track-bl")}
                enabled={currentTool === "track-bl"}
                icon={<TrackImage direction="LeftToBottom" />}
            />
            <ToggleButton
                onClick={() => tool.set("track-v")}
                enabled={currentTool === "track-v"}
                icon={<TrackImage direction="Vertical" />}
            />
            <ToggleButton
                onClick={() => tool.set("track-tr")}
                enabled={currentTool === "track-tr"}
                icon={<TrackImage direction="TopToRight" />}
            />
            <ToggleButton
                onClick={() => tool.set("track-tl")}
                enabled={currentTool === "track-tl"}
                icon={<TrackImage direction="LeftToTop" />}
            />
        </div>
    );
}
