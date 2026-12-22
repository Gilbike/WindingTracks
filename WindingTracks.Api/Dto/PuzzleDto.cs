using System.Text.Json.Serialization;
using WindingTracks.Puzzle;

namespace WindingTracks.Api.Dto;

public sealed record PuzzleDto
{
    public int Size { get; init; }
    public Int2 Entry { get; init; }
    public Int2 Exit { get; init; }
    public PuzzleTrack[][] Tracks { get; init; } = [];

    public PuzzleDto() { }

    public static PuzzleDto FromPuzzle(Puzzle.Puzzle puzzle)
    {
        return new PuzzleDto
        {
            Size = puzzle.Size,
            Entry = puzzle.Entry,
            Exit = puzzle.Exit,
            Tracks = ToEnumTracks(puzzle.Tracks)
        };
    }

    private static PuzzleTrack[][] ToEnumTracks(Track[,] tracks)
    {
        int rows = tracks.GetLength(0);
        int cols = tracks.GetLength(1);
        var result = new PuzzleTrack[rows][];

        for (int r = 0; r < rows; r++)
        {
            result[r] = new PuzzleTrack[cols];
            for (int c = 0; c < cols; c++)
            {
                if (tracks[r, c].IsEmpty)
                {
                    result[r][c] = PuzzleTrack.Empty;
                }
                else
                {
                    var thisPosition = new Int2(r, c);
                    var fromDelta = tracks[r, c].From - thisPosition;
                    var toDelta = tracks[r, c].To - thisPosition;

                    if (fromDelta.X != 0 && toDelta.X != 0)
                    {
                        result[r][c] = PuzzleTrack.Vertical;
                    }
                    else if (fromDelta.Y != 0 && toDelta.Y != 0)
                    {
                        result[r][c] = PuzzleTrack.Horizontal;
                    }
                    else if (fromDelta.Y == 1 || toDelta.Y == 1) // points to right
                    {
                        if (fromDelta.X == 1 || toDelta.X == 1)
                        {
                            result[r][c] = PuzzleTrack.TopToRight;
                        }
                        else
                        {
                            result[r][c] = PuzzleTrack.BottomToRight;
                        }
                    }
                    else if (fromDelta.Y == -1 || toDelta.Y == -1)
                    {
                        if (fromDelta.X == 1 || toDelta.X == 1)
                        {
                            result[r][c] = PuzzleTrack.LeftToTop;
                        }
                        else
                        {
                            result[r][c] = PuzzleTrack.LeftToBottom;
                        }
                    }
                }
            }
        }

        return result;
    }
}

[JsonConverter(typeof(JsonStringEnumConverter))]
public enum PuzzleTrack
{
    Empty,
    Vertical,
    Horizontal,
    LeftToBottom,
    LeftToTop,
    BottomToRight,
    TopToRight
}
