import type { Track } from "../types";
import rail_horizontal from "../assets/rail_horizontal.svg";
import rail_vertical from "../assets/rail_vertical.svg";
import rail_corner from "../assets/rail_corner.svg";

interface TrackImageProps {
    direction: Track;
}

export default function TrackImage({ direction }: TrackImageProps) {
    type TrackCorners = Exclude<Track, "Empty" | "Horizontal" | "Vertical">;
    const rotations: Record<TrackCorners, string> = {
        LeftToBottom: "180deg",
        LeftToTop: "270deg",
        BottomToRight: "90deg",
        TopToRight: "0deg",
    };

    const Content = () => {
        if (direction == "Empty") return null;
        else if (direction == "Vertical") {
            return <img className="w-full h-full" src={rail_vertical} />;
        } else if (direction == "Horizontal") {
            return <img className="w-full h-full" src={rail_horizontal} />;
        } else {
            return (
                <img
                    className="w-full h-full overflow-hidden aspect-square"
                    style={{
                        transform: `rotate(${rotations[direction]})`,
                    }}
                    src={rail_corner}
                />
            );
        }
    };

    return (
        <div className="w-full h-full bg-secondary aspect-square border-r border-b border-primary">
            <Content />
        </div>
    );
}
