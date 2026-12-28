import { useEffect, useState } from 'react';
import rail_horizontal from '../assets/rail_horizontal.svg'
import rail_vertical from '../assets/rail_vertical.svg'
import rail_corner from '../assets/rail_corner.svg'
import type { Puzzle } from '../types';
import TrackImage from '../components/TrackImage';

export default function App() {
    const [puzzle, setPuzzle] = useState<Puzzle | undefined>(undefined);

    useEffect(() => {
        const fetchPuzzle = async () => {
            const response = await fetch("http://localhost:5207/api/puzzle")
            const receivedPuzzle = await response.json();

            setPuzzle(receivedPuzzle);
        };

        fetchPuzzle();
    }, []);

    if (puzzle == undefined) {
        return <div>Loading...</div>
    }

    return (
        <>
            <div>Size: {puzzle.size}</div>
            <div>Entry: {puzzle.entry.x} {puzzle.entry.y}</div>
            <div>Exit: {puzzle.exit.x} {puzzle.exit.y}</div>

            {puzzle.tracks.map((row, index) => <div key={index}>{row.map((item, index2) => <TrackImage key={`${index}-${index2}`} direction={item} />)}</div>)}
        </>
    );
}
