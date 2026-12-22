namespace WindingTracks.Puzzle;

public struct PuzzleGeneratorOptions
{
    /// <summary>
    /// After how many found solutions should the generation stop and pick one out
    /// </summary>
    public int StopAfter = 1024;

    public bool RandomizedEntry = true;
    public bool RandomizedExit = true;

    public PuzzleGeneratorOptions()
    {
    }
}

