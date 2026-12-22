# WindingTracks

## Puzzle generation

The generation is done with randomized backtracking DFS algorithm. Currently all the puzzles start at the center-bottom and end at right-center. The algorithm finds all possible solution with DFS, with the possible directions being randomized at each step, after all the possible solutions were found, a random one is selected.

**Benchmarks:** [^1] [^2]

```
BenchmarkDotNet v0.15.8, Linux Fedora Linux 44 (KDE Plasma Desktop Edition)
Intel Core i5-8350U CPU 1.70GHz (Kaby Lake R), 1 CPU, 8 logical and 4 physical cores
.NET SDK 10.0.113
  [Host]     : .NET 10.0.13 (10.0.13, 10.0.1326.50504), X64 RyuJIT x86-64-v3
  DefaultJob : .NET 10.0.13 (10.0.13, 10.0.1326.50504), X64 RyuJIT x86-64-v3
```

| Method   | Size | Mean             | Error            | StdDev           | Gen0       | Gen1       | Gen2      | Allocated   |
|--------- |----- |-----------------:|-----------------:|-----------------:|-----------:|-----------:|----------:|------------:|
| Generate | 2    |         209.6 ns |          1.11 ns |          0.92 ns |     0.0942 |          - |         - |       296 B |
| Generate | 3    |       3,213.6 ns |          9.23 ns |          7.71 ns |     0.8736 |          - |         - |      2752 B |
| Generate | 4    |      67,395.5 ns |        198.77 ns |        176.21 ns |    10.0098 |          - |         - |     31496 B |
| Generate | 5    |   3,617,840.8 ns |     11,625.72 ns |     10,305.90 ns |   355.4688 |   273.4375 |         - |   2011480 B |
| Generate | 6    | 934,681,420.5 ns | 17,860,825.20 ns | 16,707,026.98 ns | 59000.0000 | 53000.0000 | 5000.0000 | 365944832 B |

[^1]: Benchmarks were run on my laptop (specs listed), with Brave and VSCodium open, while running from battery.
[^2]: Benchmarks were run on the algorithm in commit [e3ebbac](https://github.com/Gilbike/WindingTracks/commit/e3ebbac61d51bd24c5a681a51d7260223680d7db)
