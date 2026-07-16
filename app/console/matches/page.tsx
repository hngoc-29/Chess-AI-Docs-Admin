"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { adminMatchesApi } from "@/lib/api";
import { Radio, Swords } from "lucide-react";

interface LiveMatch {
    roomId: string;
    status: string;
    turn: "w" | "b";
    moveCount: number;
    whiteTimeLeftMs: number;
    blackTimeLeftMs: number;
    white: { displayName: string; elo: number; connected: boolean; isBot?: boolean };
    black: { displayName: string; elo: number; connected: boolean; isBot?: boolean };
    settings: { mode: "ranked" | "custom" | "campaign" };
    spectatorCount: number;
}

interface CompletedMatch {
    id: string;
    white_name: string | null;
    black_name: string | null;
    white_is_bot?: number;
    black_is_bot?: number;
    winner_id: string | null;
    white_id: string;
    result_type: string;
    rated: number;
    time_control: string;
    moves_count: number;
    duration_ms: number;
    white_elo_before: number;
    white_elo_after: number;
    black_elo_before: number;
    black_elo_after: number;
    ended_at: string;
}

export default function MatchesPage() {
    const [page, setPage] = useState(1);
    const [rated, setRated] = useState<"" | "true" | "false">("");

    const { data, isLoading } = useQuery({
        queryKey: ["admin-matches", page, rated],
        queryFn: () =>
            adminMatchesApi.getMatches({
                page,
                limit: 20,
                rated: rated === "" ? undefined : rated === "true",
            }),
        refetchInterval: 5000, // live rooms move fast; completed history is cheap to re-fetch too
    });

    const live: LiveMatch[] = data?.live ?? [];
    const completed: CompletedMatch[] = data?.completed ?? [];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-display text-3xl font-bold">Match Monitoring</h1>
                <p className="text-muted-foreground mt-2">
                    View live and completed matches
                </p>
            </div>

            {/* Live matches */}
            <div className="space-y-3">
                <div className="flex items-center gap-2">
                    <Radio className="h-4 w-4 text-destructive" />
                    <h2 className="font-display text-xl font-semibold">Live Now</h2>
                    <span className="text-sm text-muted-foreground">({live.length})</span>
                </div>

                {live.length === 0 ? (
                    <div className="rounded-lg border p-6 text-center text-sm text-muted-foreground">
                        No games in progress right now.
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {live.map((room) => (
                            <div key={room.roomId} className="rounded-lg border p-4 space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="px-2 py-1 rounded text-xs bg-secondary text-secondary-foreground">
                                        {room.settings.mode}
                                    </span>
                                    <span className="flex items-center gap-1 text-xs text-destructive font-medium">
                                        <span className="h-1.5 w-1.5 rounded-full bg-destructive animate-pulse" />
                                        LIVE
                                    </span>
                                </div>
                                <div className="text-sm space-y-1">
                                    <div className={`flex justify-between ${room.turn === "w" ? "font-semibold" : ""}`}>
                                        <span>♔ {room.white.displayName}{room.white.isBot && <BotDot />}</span>
                                        <span className="font-mono tabular-nums text-muted-foreground">{room.white.elo}</span>
                                    </div>
                                    <div className={`flex justify-between ${room.turn === "b" ? "font-semibold" : ""}`}>
                                        <span>♚ {room.black.displayName}{room.black.isBot && <BotDot />}</span>
                                        <span className="font-mono tabular-nums text-muted-foreground">{room.black.elo}</span>
                                    </div>
                                </div>
                                <div className="flex justify-between text-xs text-muted-foreground pt-2 border-t">
                                    <span className="font-mono tabular-nums">{room.moveCount} moves</span>
                                    <span className="font-mono tabular-nums">{room.spectatorCount} watching</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Match history */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Swords className="h-4 w-4" />
                        <h2 className="font-display text-xl font-semibold">Match History</h2>
                    </div>
                    <select
                        value={rated}
                        onChange={(e) => {
                            setPage(1);
                            setRated(e.target.value as "" | "true" | "false");
                        }}
                        className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        <option value="">All matches</option>
                        <option value="true">Rated only</option>
                        <option value="false">Casual only</option>
                    </select>
                </div>

                {isLoading ? (
                    <div className="text-center py-12">Loading matches...</div>
                ) : (
                    <div className="rounded-lg border overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-secondary border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                        Players
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                        Result
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                        Moves
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                        Duration
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                        Ended
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {completed.map((m) => {
                                    const whiteWon = m.winner_id && m.winner_id === m.white_id;
                                    const isDraw = !m.winner_id;
                                    return (
                                        <tr key={m.id} className="hover:bg-secondary/50">
                                            <td className="px-6 py-4 text-sm">
                                                <div className={whiteWon ? "font-semibold" : ""}>
                                                    {m.white_name ?? "Unknown"}{!!m.white_is_bot && <BotDot />}{" "}
                                                    <span className="text-muted-foreground">
                                                        <span className="font-mono tabular-nums">({m.white_elo_before}→{m.white_elo_after})</span>
                                                    </span>
                                                </div>
                                                <div className={!whiteWon && !isDraw ? "font-semibold" : ""}>
                                                    {m.black_name ?? "Unknown"}{!!m.black_is_bot && <BotDot />}{" "}
                                                    <span className="text-muted-foreground">
                                                        <span className="font-mono tabular-nums">({m.black_elo_before}→{m.black_elo_after})</span>
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                                                    {isDraw ? "Draw" : "Win"} · {m.result_type}
                                                </span>
                                                {!!m.rated && (
                                                    <span className="ml-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gold/15 text-gold">
                                                        Rated
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-mono tabular-nums">{m.moves_count}</td>
                                            <td className="px-6 py-4 text-sm">
                                                {Math.round(m.duration_ms / 1000 / 60)} min
                                            </td>
                                            <td className="px-6 py-4 text-sm font-mono tabular-nums text-muted-foreground">
                                                {new Date(m.ended_at).toLocaleString()}
                                            </td>
                                        </tr>
                                    );
                                })}
                                {completed.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-sm text-muted-foreground">
                                            No completed matches yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                        Total: {data?.pagination?.total ?? 0} matches
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-secondary"
                        >
                            Previous
                        </button>
                        <div className="px-4 py-2 border rounded-lg bg-secondary font-mono tabular-nums">Page {page}</div>
                        <button
                            onClick={() => setPage((p) => p + 1)}
                            disabled={page >= (data?.pagination?.totalPages ?? 1)}
                            className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-secondary"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

/** Small inline marker for a bot-controlled seat - see src/bot/ on the backend. */
function BotDot() {
    return (
        <span
            className="ml-1 inline-block rounded border border-gold/40 px-1 text-[9px] font-semibold uppercase tracking-wide text-gold align-middle"
            title="Matchmaking bot"
        >
            Bot
        </span>
    );
}
