import type { Track } from "../types";
import rail_horizontal from '../assets/rail_horizontal.svg';
import rail_vertical from '../assets/rail_vertical.svg';
import rail_corner from '../assets/rail_corner.svg';

interface TrackImageProps {
    direction: Track;
}

export default function TrackImage({ direction }: TrackImageProps) {
    type TrackCorners = Exclude<Track, "Empty" | "Horizontal" | "Vertical">;
    const rotations: Record<TrackCorners, string> = {
        LeftToBottom: "180deg",
        LeftToTop: "270deg",
        BottomToRight: "90deg",
        TopToRight: "0deg"
    };

    if (direction == "Empty") {
        return <div style={{ display: 'inline-block', width: '256px', height: '256px', backgroundColor: '#ff0000', boxShadow: 'inset 0px 0px 4px 10px #000000' }}></div>
    }

    if (direction == 'Vertical') {
        return <img style={{ display: "inline-block" }} src={rail_vertical} />
    } else if (direction == "Horizontal") {
        return <img style={{ display: "inline-block" }} src={rail_horizontal} />
    } else {
        return <img style={{ display: "inline-block", transform: `rotate(${rotations[direction]})` }} src={rail_corner} />
    }
}
