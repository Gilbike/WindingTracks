namespace WindingTracks.Puzzle;

public readonly record struct Int2(int X, int Y)
{
    public static readonly Int2 Zero = new(0, 0);
    public static Int2 operator +(Int2 a, Int2 b) => new(a.X + b.X, a.Y + b.Y);
    public static Int2 operator -(Int2 a, Int2 b) => new(a.X - b.X, a.Y - b.Y);
    public Int2 RotateLeft()
    {
        return new Int2(Y, -X);
    }
}
