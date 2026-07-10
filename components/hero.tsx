import Link from "next/link";

export function Hero() {
    return (
        <section className="container flex flex-col gap-4 py-24 md:py-32 lg:py-40">
            <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center">
                <h1 className="text-4xl font-bold leading-tight tracking-tighter md:text-6xl lg:text-7xl lg:leading-[1.1]">
                    Master Chess Online
                </h1>
                <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
                    Play ranked matches, challenge AI opponents, and improve your skills through our comprehensive campaign mode. Join thousands of players worldwide.
                </p>
                <div className="flex gap-4 mt-4">
                    <Link
                        href="/play"
                        className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                        Start Playing
                    </Link>
                    <Link
                        href="/install"
                        className="inline-flex items-center justify-center rounded-lg border border-input bg-background px-8 py-3 text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                        Download App
                    </Link>
                </div>
            </div>

            {/* Hero Image / Demo */}
            <div className="mx-auto mt-16 w-full max-w-5xl">
                <div className="relative aspect-video overflow-hidden rounded-lg border bg-muted">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-6xl mb-4">♔ ♕ ♖ ♗ ♘ ♙</div>
                            <p className="text-muted-foreground">Game Preview</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="mx-auto mt-16 grid w-full max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
                <div className="flex flex-col items-center gap-2">
                    <div className="text-4xl font-bold">50K+</div>
                    <div className="text-sm text-muted-foreground">Active Players</div>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="text-4xl font-bold">1M+</div>
                    <div className="text-sm text-muted-foreground">Games Played</div>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="text-4xl font-bold">100</div>
                    <div className="text-sm text-muted-foreground">Campaign Levels</div>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="text-4xl font-bold">24/7</div>
                    <div className="text-sm text-muted-foreground">Online</div>
                </div>
            </div>
        </section>
    );
}
