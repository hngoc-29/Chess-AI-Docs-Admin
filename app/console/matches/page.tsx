"use client";

import { useQuery } from "@tanstack/react-query";
import { Gamepad2, Clock, Users } from "lucide-react";

export default function MatchesPage() {
    // Placeholder - implement when backend matches API is ready
    const { data: matches, isLoading } = useQuery({
        queryKey: ["admin-matches"],
        queryFn: async () => {
            // TODO: Implement adminMatchesApi.getMatches()
            return { matches: [], total: 0 };
        },
        enabled: false, // Disable until API is implemented
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Match Monitoring</h1>
                <p className="text-muted-foreground mt-2">
                    View and monitor ongoing and completed matches
                </p>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-lg border bg-card p-6">
                    <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-muted-foreground">
                            Active Matches
                        </div>
                        <Gamepad2 className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="mt-3 text-3xl font-bold">0</div>
                </div>
                <div className="rounded-lg border bg-card p-6">
                    <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-muted-foreground">
                            Today's Matches
                        </div>
                        <Clock className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="mt-3 text-3xl font-bold">0</div>
                </div>
                <div className="rounded-lg border bg-card p-6">
                    <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-muted-foreground">
                            Total Players
                        </div>
                        <Users className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="mt-3 text-3xl font-bold">0</div>
                </div>
            </div>

            {/* Placeholder Content */}
            <div className="rounded-lg border bg-card p-12 text-center">
                <Gamepad2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h2 className="text-xl font-semibold mb-2">Match Monitoring</h2>
                <p className="text-muted-foreground mb-6">
                    This feature will be implemented when the backend matches API is ready.
                </p>
                <div className="text-sm text-muted-foreground">
                    <p className="mb-2">Planned features:</p>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Real-time match monitoring</li>
                        <li>Match history and statistics</li>
                        <li>Player performance tracking</li>
                        <li>Game replay viewer</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
