import Link from "next/link";

export function CTA() {
    return (
        <section className="border-t py-24 md:py-32">
            <div className="container flex flex-col items-center gap-8 text-center">
                <div className="space-y-4">
                    <h2 className="text-3xl font-bold tracking-tighter md:text-5xl">
                        Ready to Start Playing?
                    </h2>
                    <p className="mx-auto max-w-[600px] text-lg text-muted-foreground">
                        Join our community of chess players. Play instantly in your browser or download our app for the best experience.
                    </p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <Link
                        href="/play"
                        className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                        Play in Browser
                    </Link>
                    <Link
                        href="/install"
                        className="inline-flex items-center justify-center rounded-lg border border-input bg-background px-8 py-3 text-base font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                        Download for Mobile
                    </Link>
                </div>
                <p className="text-sm text-muted-foreground">
                    Available on Web, Android, iOS, and Desktop
                </p>
            </div>
        </section>
    );
}
