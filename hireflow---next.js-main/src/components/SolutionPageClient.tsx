"use client";

import { useTina } from "tinacms/dist/react";
import type { PageQuery } from "../../tina/__generated__/types";
import { SolutionHero } from "./solution/SolutionHero";
import { SolutionGrid } from "./solution/SolutionGrid";

export function SolutionPageClient(props: {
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
                    case "PageBlocksSolutionHero":
                        return <SolutionHero key={i} {...mapSolutionHero(block)} />;
                    case "PageBlocksSolutionGrid":
                        return <SolutionGrid key={i} {...mapSolutionGrid(block)} />;
                    default:
                        return null;
                }
            })}
        </main>
    );
}

// Mappers

function mapSolutionHero(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
        image: block.image || undefined,
        imageAlt: block.imageAlt || undefined,
    };
}

function mapSolutionGrid(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
        image: block.image || undefined,
        items: block.items?.map((item: any) => ({
            title: item.title || "",
            desc: item.desc || "",
            image: item.image || "",
            imageAlt: item.imageAlt || "",
        })) || [],
    };
}
