using BenchmarkDotNet.Running;
using WindingTracks.CLI;

Console.WriteLine("Hello, WindingTracks");

BenchmarkRunner.Run<GeneratorBenchmark>();
