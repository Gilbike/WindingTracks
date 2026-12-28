export type Coordinate = {
    x: number;
    y: number;
};

export type Track =
    | "Empty"
    | "Vertical"
    | "Horizontal"
    | "LeftToBottom"
    | "LeftToTop"
    | "BottomToRight"
    | "TopToRight";

export type ApiPuzzle = {
    size: number;
    entry: Coordinate;
    exit: Coordinate;
    tracks: Track[][];
};
