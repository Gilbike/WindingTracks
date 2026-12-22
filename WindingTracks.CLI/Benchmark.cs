using BenchmarkDotNet.Attributes;
using WindingTracks.Puzzle;

namespace WindingTracks.CLI;

[MemoryDiagnoser]
public class GeneratorBenchmark
{
    private PuzzleGenerator _generator;

    public GeneratorBenchmark()
    {
        _generator = new PuzzleGenerator();
    }

    [Params(2, 3, 4, 5, 6)]
    public int Size { get; set; }

    [Benchmark]
    public void Generate() => _generator.Generate(Size);
}
