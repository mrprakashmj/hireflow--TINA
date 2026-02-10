"use client";

import { useTina } from "tinacms/dist/react";
import type { PageQuery } from "../../tina/__generated__/types";
import { CaseStudyHero } from "./CaseStudyHero";
import { CaseStudy } from "./CaseStudy";

export function CaseStudyPageClient(props: {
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
                    case "PageBlocksCaseStudyHero":
                        return <CaseStudyHero key={i} {...mapCaseStudyHero(block)} />;
                    case "PageBlocksCaseStudy":
                        return <CaseStudy key={i} {...mapCaseStudy(block)} />;
                    default:
                        return null;
                }
            })}
        </main>
    );
}

// Mappers

function mapCaseStudyHero(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
        image: block.image || undefined,
    };
}

function mapCaseStudy(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
        buttonText: block.buttonText || undefined,
        buttonLink: block.buttonLink || undefined,
        items: block.items?.map((item: any) => ({
            image: item.image || "",
            title: item.title || "",
            description: item.description || "",
            link: item.link || "",
            stats: item.stats?.map((s: any) => ({
                value: s.value || "",
                text: s.text || "",
            })) || [],
        })) || [],
    };
}
