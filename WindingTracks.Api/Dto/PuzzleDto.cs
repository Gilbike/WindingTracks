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
                var track = tracks[r, c];
                if (track.IsEmpty)
                {
                    result[r][c] = PuzzleTrack.Empty;
                    continue;
                }

                var thisPosition = new Int2(r, c);
                var fromDelta = track.From - thisPosition;
                var toDelta = track.To - thisPosition;

                int fromRow = Math.Sign(fromDelta.X);
                int fromCol = Math.Sign(fromDelta.Y);
                int toRow = Math.Sign(toDelta.X);
                int toCol = Math.Sign(toDelta.Y);

                // Vertical: one end is up (-1, 0), the other is down (+1, 0)
                if (fromCol == 0 && toCol == 0 && fromRow != 0 && toRow != 0 && fromRow != toRow)
                {
                    result[r][c] = PuzzleTrack.Vertical;
                }
                // Horizontal: one end is left (0, -1), the other is right (0, +1)
                else if (fromRow == 0 && toRow == 0 && fromCol != 0 && toCol != 0 && fromCol != toCol)
                {
                    result[r][c] = PuzzleTrack.Horizontal;
                }
                else
                {
                    bool hasTop = (fromRow == -1 && fromCol == 0) || (toRow == -1 && toCol == 0);
                    bool hasBottom = (fromRow == 1 && fromCol == 0) || (toRow == 1 && toCol == 0);
                    bool hasLeft = (fromRow == 0 && fromCol == -1) || (toRow == 0 && toCol == -1);
                    bool hasRight = (fromRow == 0 && fromCol == 1) || (toRow == 0 && toCol == 1);

                    var trackType = (hasTop, hasBottom, hasLeft, hasRight) switch
                    {
                        (true, false, false, true) => PuzzleTrack.TopToRight,
                        (false, true, false, true) => PuzzleTrack.BottomToRight,
                        (true, false, true, false) => PuzzleTrack.LeftToTop,
                        (false, true, true, false) => PuzzleTrack.LeftToBottom,
                        _ => PuzzleTrack.Empty
                    };

                    result[r][c] = trackType;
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
