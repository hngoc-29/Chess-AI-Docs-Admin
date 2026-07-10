import { siteConfig } from "@/lib/config";
import { Trophy, Bot, Map, Eye, BarChart3, Smartphone } from "lucide-react";

const iconMap = {
    trophy: Trophy,
    bot: Bot,
    map: Map,
    eye: Eye,
    chart: BarChart3,
    devices: Smartphone,
};

export function Features() {
    return (
        <section className="container py-24 md:py-32">
            <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center mb-16">
                <h2 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
                    Everything You Need to Excel
                </h2>
                <p className="max-w-[750px] text-lg text-muted-foreground">
                    A complete chess platform designed for players of all skill levels
                </p>
            </div>

            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {siteConfig.features.map((feature, index) => {
                    const Icon = iconMap[feature.icon as keyof typeof iconMap];
                    return (
                        <div
                            key={index}
                            className="relative overflow-hidden rounded-lg border bg-background p-6 hover:shadow-lg transition-shadow"
                        >
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                        <Icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <h3 className="font-bold text-xl">{feature.title}</h3>
                                </div>
                                <p className="text-muted-foreground leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
