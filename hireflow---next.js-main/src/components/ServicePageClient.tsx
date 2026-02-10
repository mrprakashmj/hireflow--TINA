"use client";

import { useTina } from "tinacms/dist/react";
import type { PageQuery } from "../../tina/__generated__/types";
import { ServiceHero } from "./service/ServiceHero";
import { ServiceList } from "./service/ServiceList";
import { ServiceTestimonials } from "./service/ServiceTestimonials";

export function ServicePageClient(props: {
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
                    case "PageBlocksServiceHero":
                        return <ServiceHero key={i} {...mapServiceHero(block)} />;
                    case "PageBlocksServiceList":
                        return <ServiceList key={i} {...mapServiceList(block)} />;
                    case "PageBlocksServiceTestimonials":
                        return <ServiceTestimonials key={i} {...mapServiceTestimonials(block)} />;
                    default:
                        return null;
                }
            })}
        </main>
    );
}

// Mappers

function mapServiceHero(block: any) {
    return {
        badge: block.badge || undefined,
        title: block.title || undefined,
        image: block.image || undefined,
        heroImage: block.image || undefined,
        heroImageAlt: block.imageAlt || undefined,
    };
}

function mapServiceList(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
        card1Title: block.card1Title || undefined,
        card1Description: block.card1Description || undefined,
        card2Title: block.card2Title || undefined,
        card2Description: block.card2Description || undefined,
        card3Title: block.card3Title || undefined,
        card3Description: block.card3Description || undefined,
        card4Title: block.card4Title || undefined,
        card4Description: block.card4Description || undefined,
        card5Title: block.card5Title || undefined,
        card5Description: block.card5Description || undefined,
        card6Title: block.card6Title || undefined,
        card6Description: block.card6Description || undefined,
    };
}

function mapServiceTestimonials(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
        items: block.items?.map((item: any) => ({
            name: item.name || "",
            role: item.role || "",
            image: item.image || "",
            imageAlt: item.imageAlt || "",
            quote: item.quote || "",
        })) || [],
    };
}
