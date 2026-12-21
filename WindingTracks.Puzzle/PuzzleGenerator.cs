namespace WindingTracks.Puzzle;

public class PuzzleGenerator
{
    private readonly Random _random;

    public PuzzleGenerator()
    {
        _random = new Random();
    }

    public PuzzleGenerator(int seed)
    {
        _random = new Random(seed);
    }

    public Puzzle Generate(int size)
    {
        if (size < 2)
        {
            throw new ArgumentException("puzzle size must be at least 2x2");
        }

        var entry = new Int2(size - 1, size / 2);
        var entryFrom = new Int2(size, size / 2);
        var exit = new Int2(size / 2, size - 1);

        List<Track[,]> solutions = [];
        GenerateSolution(ref solutions, new Track[size, size], exit, size, entry, entryFrom);
        Console.WriteLine(solutions.Count);

        var tracks = solutions[_random.Next(0, solutions.Count)];
        var puzzle = new Puzzle(size, entry, exit, tracks);

        return puzzle;
    }

    private void GenerateSolution(ref List<Track[,]> solutions, Track[,] tracks, Int2 exitLocation, int size, Int2 position, Int2 from)
    {
        if (position == exitLocation) // FIXME: this only works for when the exit is on the right side
        {
            tracks[position.X, position.Y] = new Track(from, exitLocation + new Int2(0, 1));
            solutions.Add(tracks);
            return;
        }

        // TODO: remove magic numbers
        for (int i = 0; i < 3; i++)
        {
            var direction = DirectionFromSide(position - from, i);
            var step = new Track(from, position + direction);

            if (IsStepValid(position, step, tracks, exitLocation, size))
            {
                tracks[position.X, position.Y] = step;
                var tracksBranch = new Track[size, size];
                Array.Copy(tracks, tracksBranch, tracks.Length);
                GenerateSolution(ref solutions, tracksBranch, exitLocation, size, step.To, position);
            }
        }
    }

    private static bool IsStepValid(Int2 location, Track currentStep, Track[,] tracks, Int2 exitLocation, int size)
    {
        var to = currentStep.To;

        // track cannot lead out of the zone
        if (to.X < 0 || to.X >= size || to.Y < 0 || to.Y >= size)
        {
            return false;
        }

        // track cannot lead to existing track that doesnt point to the current track
        if (!tracks[to.X, to.Y].IsEmpty && tracks[to.X, to.Y].To != to)
        {
            return false;
        }

        // the current location is the exit location but it doesnt point toward the exit
        if (location == exitLocation && to != exitLocation + new Int2(0, 1))
        {
            return false;
        }

        return true;
    }

    private static Int2 DirectionFromSide(Int2 down, int side)
    {
        var result = down;
        for (int i = 0; i <= side; i++)
        {
            result = result.RotateLeft();
        }
        return result;
    }
}
