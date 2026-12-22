using BenchmarkDotNet.Attributes;
using WindingTracks.Puzzle;

namespace WindingTracks.CLI;

[MemoryDiagnoser]
public class GeneratorBenchmark
{
    private readonly PuzzleGenerator _generator;

    public GeneratorBenchmark()
    {
        var options = new PuzzleGeneratorOptions
        {
            StopAfter = 1024,
            RandomizedEntry = false,
            RandomizedExit = false
        };
        _generator = new PuzzleGenerator(options);
    }

    [Params(2, 3, 4, 5, 6)]
    public int Size { get; set; }

    [Benchmark]
    public void Generate() => _generator.Generate(Size);
}
