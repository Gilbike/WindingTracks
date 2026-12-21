namespace WindingTracks.Puzzle;

public struct Track
{
    public readonly bool IsEmpty { get { return From == Int2.Zero && To == Int2.Zero; } }

    public Int2 From { get; private set; }
    public Int2 To { get; private set; }

    internal Track(Int2 from, Int2 to)
    {
        From = from;
        To = to;
    }

    internal static Track Empty()
    {
        return new Track { From = Int2.Zero, To = Int2.Zero };
    }

}
