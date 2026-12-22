namespace WindingTracks.Puzzle;

public class PuzzleGenerator
{
    private readonly Random _random;
    private readonly PuzzleGeneratorOptions _options;

    private Int2 entry;
    private Int2 entryFrom;
    private Int2 exit;
    private Int2 exitTo;

    public PuzzleGenerator(PuzzleGeneratorOptions options)
    {
        _random = new Random();
        _options = options;
    }

    public PuzzleGenerator(PuzzleGeneratorOptions options, int seed)
    {
        _random = new Random(seed);
        _options = options;
    }

    public Puzzle Generate(int size)
    {
        if (size < 2)
        {
            throw new ArgumentException("puzzle size must be at least 2x2");
        }

        GenerateEntryAndExit(size);

        List<Track[,]> solutions = [];
        GenerateSolution(solutions, new Track[size, size], size, entry, entryFrom);

        var tracks = solutions[_random.Next(0, solutions.Count)];
        var puzzle = new Puzzle(size, entry, exit, tracks);

        return puzzle;
    }

    private void GenerateSolution(List<Track[,]> solutions, Track[,] tracks, int size, Int2 position, Int2 from)
    {
        if (solutions.Count >= _options.StopAfter)
        {
            return;
        }

        if (position == exit)
        {
            var previous = tracks[position.X, position.Y];
            tracks[position.X, position.Y] = new Track(from, exitTo);
            solutions.Add((Track[,])tracks.Clone());
            tracks[position.X, position.Y] = previous;
            return;
        }

        var sides = ShuffleSides();
        for (int i = 0; i < sides.Length; i++)
        {
            var side = sides[i];
            var direction = DirectionFromSide(from - position, side);
            var step = new Track(position, position + direction);

            if (IsStepValid(step.To, tracks, size) && solutions.Count < _options.StopAfter)
            {
                var previous = tracks[position.X, position.Y];

                tracks[position.X, position.Y] = step;
                GenerateSolution(solutions, tracks, size, step.To, position);

                tracks[position.X, position.Y] = previous;
            }
        }
    }

    private void GenerateEntryAndExit(int size)
    {
        if (!_options.RandomizedEntry)
        {
            entry = new Int2(size - 1, size / 2);
            entryFrom = new Int2(size, size / 2);
        }
        else
        {
            var fixedX = _random.Next(2) == 0;

            var stuckToStart = _random.Next(2) == 0;
            var first = stuckToStart ? 0 : size - 1;
            var firstFrom = stuckToStart ? -1 : size;
            var second = _random.Next(0, size - 1);

            entry = new Int2(fixedX ? first : second, fixedX ? second : first);
            entryFrom = new Int2(fixedX ? firstFrom : second, fixedX ? second : firstFrom);
        }

        if (!_options.RandomizedExit)
        {
            exit = new Int2(size / 2, size - 1);
            exitTo = new Int2(size / 2, size);
        }
        else
        {
            Int2 location;
            Int2 locationTo;
            do
            {
                var fixedX = _random.Next(2) == 0;

                var stuckToStart = _random.Next(2) == 0;
                var first = stuckToStart ? 0 : size - 1;
                var firstTo = stuckToStart ? -1 : size;
                var second = _random.Next(0, size - 1);

                location = new Int2(fixedX ? first : second, fixedX ? second : first);
                locationTo = new Int2(fixedX ? firstTo : second, fixedX ? second : firstTo);
            } while (location == entry);

            exit = location;
            exitTo = locationTo;
        }
    }

    private int[] ShuffleSides()
    {
        int[] sides = [0, 1, 2];
        for (int i = sides.Length - 1; i > 0; i--)
        {
            int j = _random.Next(0, i + 1);
            (sides[j], sides[i]) = (sides[i], sides[j]);
        }
        return sides;
    }

    private static bool IsStepValid(Int2 to, Track[,] tracks, int size)
    {
        // track cannot lead out of the zone
        if (to.X < 0 || to.X >= size || to.Y < 0 || to.Y >= size)
        {
            return false;
        }

        // track cannot lead to existing track that doesnt point to the current track
        if (!tracks[to.X, to.Y].IsEmpty)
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
