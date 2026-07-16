/**
 * Site-wide configuration
 */

export const siteConfig = {
    name: "Chess Online",
    description: "Professional online chess platform with ranked matchmaking, AI opponents, and campaign mode",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",

    // Admin console (hidden route)
    adminRoute: process.env.NEXT_PUBLIC_ADMIN_ROUTE || "console",

    // Social links
    links: {
        github: "https://github.com/hngoc-29/Chess-AI-Docs-Admin",
        discord: "https://discord.gg/kings-gambit",
        twitter: "https://twitter.com/kings-gambit",
    },

    // SEO
    keywords: [
        "chess",
        "online chess",
        "chess game",
        "multiplayer chess",
        "ranked chess",
        "chess AI",
        "chess puzzles",
        "chess campaign",
        "learn chess",
        "chess strategy",
        "king's gambit"
    ],

    // OpenGraph images
    ogImage: "/og-image.png",

    // App info
    version: "1.0.0",
    author: "hngoc",

    // Features
    features: [
        {
            title: "Ranked Matchmaking",
            description: "Compete with players worldwide in skill-based matchmaking with ELO rating system",
            icon: "trophy",
        },
        {
            title: "AI Opponents",
            description: "Practice against advanced AI from beginner to grandmaster level (800-2800 ELO)",
            icon: "bot",
        },
        {
            title: "Campaign Mode",
            description: "Learn chess through 100 hand-crafted levels covering tactics, openings, and endgames",
            icon: "map",
        },
        {
            title: "Live Spectating",
            description: "Watch top-rated games in real-time and learn from the best players",
            icon: "eye",
        },
        {
            title: "Game Analysis",
            description: "Review your games with move-by-move analysis and performance insights",
            icon: "chart",
        },
        {
            title: "Cross-Platform",
            description: "Play on web, Android, iOS, or desktop - your progress syncs everywhere",
            icon: "devices",
        },
    ],
} as const;

export type SiteConfig = typeof siteConfig;
