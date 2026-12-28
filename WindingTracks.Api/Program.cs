using WindingTracks.Api.Dto;
using WindingTracks.Puzzle;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

const string LocalhostCorsPolicy = "LocalhostDev";

builder.Services.AddCors(options =>
{
    options.AddPolicy(LocalhostCorsPolicy, policy =>
    {
        policy
            .SetIsOriginAllowed(origin =>
            {
                if (!Uri.TryCreate(origin, UriKind.Absolute, out var uri))
                {
                    return false;
                }

                return uri.IsLoopback;
            })
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseCors(LocalhostCorsPolicy);
}

app.UseHttpsRedirection();

var options = new PuzzleGeneratorOptions
{
    StopAfter = 1024,
    RandomizedEntry = false,
    RandomizedExit = false,
};

app.MapGet("/api/puzzle", () =>
{
    var generator = new PuzzleGenerator(options);
    var puzzle = generator.Generate(5);

    return PuzzleDto.FromPuzzle(puzzle);
})
.WithName("GetRandomPuzzle");

app.Run();

