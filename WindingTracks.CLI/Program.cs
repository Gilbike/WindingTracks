using System.Diagnostics;
using WindingTracks.Puzzle;

const int maxGridSize = 8;
const int runsPerSize = 10;

Console.WriteLine("Hello, WindingTracks");

var sw = new Stopwatch();
var generator = new PuzzleGenerator();

for (int size = 2; size <= maxGridSize; size++)
{
    double runTimeSum = 0.0;
    for (int run = 0; run < runsPerSize; run++)
    {
        sw.Start();
        generator.Generate(size);
        sw.Stop();
        runTimeSum += sw.ElapsedMilliseconds;
        sw.Reset();
    }
    double result = runTimeSum / runsPerSize;
    Console.WriteLine($"Results for {size}x{size} grid: {result}ms average generation time");
}

