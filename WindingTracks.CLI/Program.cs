using WindingTracks.Puzzle;

Console.WriteLine("Hello, WindingTracks");

var generator = new PuzzleGenerator();
var puzzle = generator.Generate(5);

for (int i = 0; i < 5; i++)
{
    for (int j = 0; j < 5; j++)
    {
        Console.Write("|");
        if (puzzle.Tracks[i, j].IsEmpty)
        {
            Console.Write("x");
        }
        else
        {
            var to = new Int2(i, j) - puzzle.Tracks[i, j].To;
            if (to.Y == 0)
            {
                if (to.X == -1)
                {
                    Console.Write("↓");
                }
                else if (to.X == 1)
                {
                    Console.Write("^");
                }
            }
            else if (to.X == 0)
            {
                if (to.Y == -1)
                {
                    Console.Write(">");
                }
                else if (to.Y == 1)
                {
                    Console.Write("<");
                }
            }

        }
    }
    Console.Write("|\n");
}
