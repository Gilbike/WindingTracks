import { useEffect, useState } from "react";
import type { ApiPuzzle } from "../types";
import { Puzzle } from "../components/Puzzle";

export default function App() {
    const [puzzle, setPuzzle] = useState<ApiPuzzle | undefined>(undefined);

    useEffect(() => {
        const fetchPuzzle = async () => {
            const response = await fetch(
                "http://192.168.50.114:5207/api/puzzle",
            );
            const receivedPuzzle = await response.json();

            setPuzzle(receivedPuzzle);
        };

        fetchPuzzle();
    }, []);

    if (puzzle == undefined) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <Puzzle
                sizeX={puzzle.size}
                sizeY={puzzle.size}
                tracks={puzzle.tracks}
            />
        </>
    );
}
