"use client";

import { useTina } from "tinacms/dist/react";
import type { PageQuery } from "../../tina/__generated__/types";
import { AboutHero } from "./about/AboutHero";
import { AboutJourney } from "./about/AboutJourney";
import { AboutValues } from "./about/AboutValues";
import { AboutTeam } from "./about/AboutTeam";

export function AboutPageClient(props: {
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
        <main>
            {blocks.map((block, i) => {
                if (!block) return null;

                switch (block.__typename) {
                    case "PageBlocksAboutHero":
                        return <AboutHero key={i} {...mapAboutHero(block)} />;
                    case "PageBlocksAboutJourney":
                        return <AboutJourney key={i} {...mapAboutJourney(block)} />;
                    case "PageBlocksAboutValues":
                        return <AboutValues key={i} {...mapAboutValues(block)} />;
                    case "PageBlocksAboutTeam":
                        return <AboutTeam key={i} {...mapAboutTeam(block)} />;
                    default:
                        return null;
                }
            })}
        </main>
    );
}

// Mappers

function mapAboutHero(block: any) {
    return {
        badge: block.badge || undefined,
        title: block.title || undefined,
        image: block.image || undefined,
        imageAlt: block.imageAlt || undefined,
        experienceNumber: block.experienceNumber || undefined,
        experienceText: block.experienceText || undefined,
    };
}

function mapAboutJourney(block: any) {
    return {
        badge: block.badge || undefined,
        title: block.title || undefined,
        centerImage: block.centerImage || undefined,
        centerImageAlt: block.centerImageAlt || undefined,
        card1Number: block.card1Number || undefined,
        card1Title: block.card1Title || undefined,
        card1Description: block.card1Description || undefined,
        card2Number: block.card2Number || undefined,
        card2Title: block.card2Title || undefined,
        card2Description: block.card2Description || undefined,
    };
}

function mapAboutValues(block: any) {
    return {
        title: block.title || undefined,
        subtitle: block.subtitle || undefined,
        heroImage: block.heroImage || undefined,
        heroImageAlt: block.heroImageAlt || undefined,
        items: block.items?.map((item: any) => ({
            title: item.title || "",
            description: item.description || "",
        })) || [],
    };
}

function mapAboutTeam(block: any) {
    return {
        title: block.title || undefined,
        subtitle: block.subtitle || undefined,
        items: block.items?.map((item: any) => ({
            name: item.name || "",
            role: item.role || "",
            image: item.image || "",
            imageAlt: item.imageAlt || "",
            showInsta: item.showInsta ?? true,
            showLinkedin: item.showLinkedin ?? true,
        })) || [],
    };
}
