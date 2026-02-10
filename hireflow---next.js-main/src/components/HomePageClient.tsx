"use client";

import { useTina } from "tinacms/dist/react";
import type { PageQuery } from "../../tina/__generated__/types";
import { Hero } from "./Hero";
import { LogoStrip } from "./LogoStrip";
import { HowWeHelp } from "./HowWeHelp";
import { SystemOverview } from "./SystemOverview";
import { IndustryServed } from "./IndustryServed";
import { CoreFeatures } from "./CoreFeatures";
import { Testimonials } from "./Testimonials";
import { Insights } from "./Insights";

/**
 * Helper to map LogoStrip block data.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapLogoStripBlock(block: any) {
    return {
        title: block.title || undefined,
        logos: block.logos?.map((logo: any) => ({
            src: logo.src || "",
            alt: logo.alt || "",
        })),
    };
}

/**
 * Client-side homepage wrapper enabling TinaCMS visual editing.
 * Maps TinaCMS block data to existing components via useTina.
 */
export function HomePageClient(props: {
    query: string;
    variables: { relativePath: string };
    data: PageQuery;
}) {
    const { data } = useTina({
        query: props.query,
        variables: props.variables,
        data: props.data,
    });

    const blocks = data.page.blocks || [];

    return (
        <main className="min-h-screen relative overflow-hidden bg-white">
            {/* Hero Background Elements */}
            <div className="absolute top-0 left-0 w-full h-[1200px] bg-brand-teal z-0 pointer-events-none"></div>
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"></div>
            <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/2 pointer-events-none z-0"></div>

            <div className="relative z-10">
                {blocks.map((block, i) => {
                    if (!block) return null;

                    switch (block.__typename) {
                        case "PageBlocksHero":
                            return <Hero key={i} {...mapHeroBlock(block)} />;
                        case "PageBlocksLogoStrip":
                            return <LogoStrip key={i} {...mapLogoStripBlock(block)} />;
                        case "PageBlocksHowWeHelp":
                            return <HowWeHelp key={i} {...mapHowWeHelpBlock(block)} />;
                        case "PageBlocksSystemOverview":
                            return <SystemOverview key={i} {...mapSystemOverviewBlock(block)} />;
                        case "PageBlocksIndustryServed":
                            return <IndustryServed key={i} {...mapIndustryServedBlock(block)} />;
                        case "PageBlocksCoreFeatures":
                            return <CoreFeatures key={i} {...mapCoreFeaturesBlock(block)} />;
                        case "PageBlocksTestimonials":
                            return <Testimonials key={i} {...mapTestimonialsBlock(block)} />;
                        case "PageBlocksInsights":
                            return <Insights key={i} {...mapInsightsBlock(block)} />;
                        default:
                            return null;
                    }
                })}
            </div>
        </main>
    );
}

// ── Block → Component Prop Mappers ──────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapHeroBlock(block: any) {
    return {
        heading: block.heading || undefined,
        headingHighlight: block.headingHighlight || undefined,
        headingSuffix: block.headingSuffix || undefined,
        description: block.description || undefined,
        ctaText: block.ctaText || undefined,
        ctaLink: block.ctaLink || undefined,
        secondaryCtaText: block.secondaryCtaText || undefined,
        secondaryCtaLink: block.secondaryCtaLink || undefined,
        heroImage: block.heroImage || undefined,
        heroImageAlt: block.heroImageAlt || undefined,
        smallImage: block.smallImage || undefined,
        smallImageAlt: block.smallImageAlt || undefined,
        statNumber: block.statNumber || undefined,
        statText: block.statText || undefined,
    };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapHowWeHelpBlock(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        sectionTitle: block.sectionTitle || undefined,
        cards: block.cards?.map((c: { icon?: string; iconAlt?: string; title?: string; description?: string; bgColor?: string }) => ({
            icon: c.icon || "",
            iconAlt: c.iconAlt || "",
            title: c.title || "",
            description: c.description || "",
            bgColor: c.bgColor || "#E1F7FC",
        })),
    };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapSystemOverviewBlock(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
        heroImage: block.heroImage || undefined,
        heroImageAlt: block.heroImageAlt || undefined,
        graphImage: block.graphImage || undefined,
        graphImageAlt: block.graphImageAlt || undefined,
        items: block.items?.map((it: { title?: string; description?: string }) => ({
            title: it.title || "",
            description: it.description || "",
        })),
    };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapIndustryServedBlock(block: any) {
    return {
        title: block.title || undefined,
        subtitle: block.subtitle || undefined,
        items: block.items?.map((it: { image?: string; imageAlt?: string; icon?: string; iconAlt?: string; title?: string; description?: string }) => ({
            image: it.image || "",
            imageAlt: it.imageAlt || "",
            icon: it.icon || "",
            iconAlt: it.iconAlt || "",
            title: it.title || "",
            description: it.description || "",
        })),
    };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapCoreFeaturesBlock(block: any) {
    return {
        headerSubtitle: block.headerSubtitle || undefined,
        headerTitle: block.headerTitle || undefined,
        card1Title: block.card1Title || undefined,
        card1Desc: block.card1Desc || undefined,
        card2Title: block.card2Title || undefined,
        card2Desc: block.card2Desc || undefined,
        card2Image: block.card2Image || undefined,
        card2ImageAlt: block.card2ImageAlt || undefined,
        card3Title: block.card3Title || undefined,
        card3Desc: block.card3Desc || undefined,
        card4Title: block.card4Title || undefined,
        card4Desc: block.card4Desc || undefined,
    };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapTestimonialsBlock(block: any) {
    return {
        title: block.title || undefined,
        testimonials: block.items?.map((t: { name?: string; role?: string; company?: string; content?: string; rating?: number }) => ({
            name: t.name || "",
            role: t.role || "",
            company: t.company || "",
            content: t.content || "",
            rating: t.rating || 5,
        })),
    };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapInsightsBlock(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
        articles: block.articles?.map((a: { image?: string; imageAlt?: string; label?: string; date?: string; title?: string; link?: string }) => ({
            image: a.image || "",
            imageAlt: a.imageAlt || "",
            label: a.label || "",
            date: a.date || "",
            title: a.title || "",
            link: a.link || "",
        })),
    };
}
