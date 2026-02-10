"use client";

import { useTina } from "tinacms/dist/react";
import type { PageQuery } from "../../tina/__generated__/types";
import { PricingHero } from "./pricing/PricingHero";
import { PricingFAQ } from "./pricing/PricingFAQ";

export function PricingPageClient(props: {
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
        <main className="min-h-screen bg-white">
            {blocks.map((block, i) => {
                if (!block) return null;

                switch (block.__typename) {
                    case "PageBlocksPricingHero":
                        return <PricingHero key={i} {...mapPricingHero(block)} />;
                    case "PageBlocksPricingFAQ":
                        return <PricingFAQ key={i} {...mapPricingFAQ(block)} />;
                    default:
                        return null;
                }
            })}
        </main>
    );
}

// Mappers

function mapPricingHero(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
        items: block.items?.map((item: any) => ({
            name: item.name || "",
            description: item.description || "",
            price: item.price || "",
            period: item.period || "",
            buttonText: item.buttonText || "",
            buttonLink: item.buttonLink || "",
            isPopular: item.isPopular || false,
            features: item.features || [],
            unavailableFeatures: item.unavailableFeatures || [],
        })) || [],
    };
}

function mapPricingFAQ(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
        items: block.items?.map((item: any) => ({
            question: item.question || "",
            answer: item.answer || "",
        })) || [],
    };
}
