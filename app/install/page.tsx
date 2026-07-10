import { Metadata } from "next";
import { generateMetadata } from "@/lib/metadata";
import { Navigation, Footer } from "@/components/navigation";
import { Download, Smartphone, Monitor, Globe } from "lucide-react";

export const metadata: Metadata = generateMetadata({
    title: "Install",
    description: "Download Chess Online for Android, iOS, Web, or Desktop. Play anywhere, anytime.",
    path: "/install",
});

export default function InstallPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">
                <section className="container py-16 md:py-24">
                    <div className="mx-auto max-w-[980px] space-y-8">
                        {/* Hero */}
                        <div className="text-center space-y-4">
                            <h1 className="text-4xl font-bold tracking-tighter md:text-6xl">
                                Download Chess Online
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                Play on any device. Your progress syncs everywhere.
                            </p>
                        </div>

                        {/* Platform Cards */}
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-12">
                            <PlatformCard
                                icon={<Globe className="h-8 w-8" />}
                                title="Web"
                                description="Play instantly in your browser"
                                link="/play"
                                linkText="Play Now"
                            />
                            <PlatformCard
                                icon={<Smartphone className="h-8 w-8" />}
                                title="Android"
                                description="Download from Google Play"
                                link="https://play.google.com/store"
                                linkText="Get on Android"
                            />
                            <PlatformCard
                                icon={<Smartphone className="h-8 w-8" />}
                                title="iOS"
                                description="Download from App Store"
                                link="https://apps.apple.com"
                                linkText="Get on iOS"
                            />
                            <PlatformCard
                                icon={<Monitor className="h-8 w-8" />}
                                title="Desktop"
                                description="Windows, macOS, Linux"
                                link="#desktop"
                                linkText="Download"
                            />
                        </div>

                        {/* Installation Instructions */}
                        <div className="mt-16 space-y-12">
                            {/* Web */}
                            <InstallSection
                                title="🌐 Web (Instant Play)"
                                steps={[
                                    "Visit chessonline.com/play in any modern browser",
                                    "Sign up or log in to your account",
                                    "Start playing immediately - no installation required!",
                                    "Bookmark the page for quick access"
                                ]}
                                note="Recommended browsers: Chrome, Firefox, Safari, Edge (latest versions)"
                            />

                            {/* Android */}
                            <InstallSection
                                title="📱 Android"
                                steps={[
                                    "Open Google Play Store on your Android device",
                                    "Search for 'Chess Online' or visit play.google.com/store/apps/details?id=com.chessonline.app",
                                    "Tap 'Install' and wait for download to complete",
                                    "Open the app and sign in with your account",
                                    "Grant necessary permissions (notifications, storage)"
                                ]}
                                requirements={[
                                    "Android 6.0 (Marshmallow) or higher",
                                    "Minimum 100MB free storage",
                                    "Internet connection required"
                                ]}
                            />

                            {/* iOS */}
                            <InstallSection
                                title="🍎 iOS"
                                steps={[
                                    "Open the App Store on your iPhone or iPad",
                                    "Search for 'Chess Online' or visit apps.apple.com/app/chess-online",
                                    "Tap 'Get' then 'Install'",
                                    "Authenticate with Face ID, Touch ID, or password",
                                    "Open the app and sign in"
                                ]}
                                requirements={[
                                    "iOS 13.0 or later",
                                    "Compatible with iPhone, iPad, and iPod touch",
                                    "Minimum 120MB free storage"
                                ]}
                            />

                            {/* Desktop */}
                            <InstallSection
                                title="💻 Desktop"
                                steps={[
                                    "Visit chessonline.com/download",
                                    "Select your operating system (Windows, macOS, or Linux)",
                                    "Download the installer",
                                    "Run the installer and follow on-screen instructions",
                                    "Launch Chess Online from your applications menu"
                                ]}
                                requirements={[
                                    "Windows 10/11, macOS 10.15+, or Ubuntu 20.04+",
                                    "Minimum 4GB RAM",
                                    "200MB free disk space",
                                    "Graphics: OpenGL 3.3 or DirectX 11 support"
                                ]}
                            />
                        </div>

                        {/* Troubleshooting */}
                        <div className="mt-16 rounded-lg border bg-muted/50 p-8">
                            <h2 className="text-2xl font-bold mb-4">Troubleshooting</h2>
                            <div className="space-y-4">
                                <TroubleshootItem
                                    q="App won't install on Android"
                                    a="Ensure you have enough storage and your Android version is 6.0+. Try clearing Play Store cache: Settings → Apps → Google Play Store → Storage → Clear Cache."
                                />
                                <TroubleshootItem
                                    q="iOS app crashes on launch"
                                    a="Force quit the app, restart your device, and ensure iOS is updated. If issue persists, uninstall and reinstall the app."
                                />
                                <TroubleshootItem
                                    q="Desktop version won't start"
                                    a="Check that your graphics drivers are up to date. Windows users: install Visual C++ Redistributable. Mac users: allow the app in Security & Privacy settings."
                                />
                                <TroubleshootItem
                                    q="Can't log in"
                                    a="Verify your internet connection. Reset password at chessonline.com/reset-password if needed. Clear app cache and try again."
                                />
                            </div>
                        </div>

                        {/* Support */}
                        <div className="text-center mt-12">
                            <p className="text-muted-foreground">
                                Need help? Contact us at{" "}
                                <a href="mailto:support@chessonline.com" className="text-primary hover:underline">
                                    support@chessonline.com
                                </a>
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

function PlatformCard({
    icon,
    title,
    description,
    link,
    linkText,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
    link: string;
    linkText: string;
}) {
    return (
        <div className="rounded-lg border bg-card p-6 text-center space-y-4">
            <div className="flex justify-center text-primary">{icon}</div>
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
            <a
                href={link}
                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
                {linkText}
            </a>
        </div>
    );
}

function InstallSection({
    title,
    steps,
    requirements,
    note,
}: {
    title: string;
    steps: string[];
    requirements?: string[];
    note?: string;
}) {
    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold">{title}</h2>
            <div className="space-y-3">
                <h3 className="font-semibold">Installation Steps:</h3>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                    {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                    ))}
                </ol>
            </div>
            {requirements && (
                <div className="space-y-2">
                    <h3 className="font-semibold">System Requirements:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        {requirements.map((req, i) => (
                            <li key={i}>{req}</li>
                        ))}
                    </ul>
                </div>
            )}
            {note && (
                <p className="text-sm text-muted-foreground italic">Note: {note}</p>
            )}
        </div>
    );
}

function TroubleshootItem({ q, a }: { q: string; a: string }) {
    return (
        <div>
            <h3 className="font-semibold mb-1">{q}</h3>
            <p className="text-sm text-muted-foreground">{a}</p>
        </div>
    );
}
