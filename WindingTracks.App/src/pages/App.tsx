import { useEffect, useState } from "react";
import type { ApiPuzzle } from "../types";
import { Puzzle } from "../components/Puzzle";

export default function App() {
    const [puzzle, setPuzzle] = useState<ApiPuzzle | undefined>(undefined);

    useEffect(() => {
        const fetchPuzzle = async () => {
            const response = await fetch(
                `http://${import.meta.env.VITE_TRACK_API}/api/puzzle`,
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
                rows={puzzle.size}
                columns={puzzle.size}
                tracks={puzzle.tracks}
                entry={puzzle.entry}
                exit={puzzle.exit}
            />
        </>
    );
}
