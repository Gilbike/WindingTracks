namespace WindingTracks.Puzzle;

public class Puzzle
{
    public int Size { get; }
    public Int2 Entry { get; }
    public Int2 Exit { get; }
    public Track[,] Tracks { get; }

    internal Puzzle(int size, Int2 entry, Int2 exit, Track[,] tracks)
    {
        Size = size;
        Entry = entry;
        Exit = exit;
        Tracks = tracks;
    }
}
