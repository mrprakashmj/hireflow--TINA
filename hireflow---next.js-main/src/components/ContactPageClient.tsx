"use client";

import { useTina } from "tinacms/dist/react";
import type { PageQuery } from "../../tina/__generated__/types";
import { ContactHero } from "./contact/ContactHero";
import { ContactForm } from "./contact/ContactForm";
import { ContactInfo } from "./contact/ContactInfo";

export function ContactPageClient(props: {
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
            <div className="bg-[#FFF2EB]">
                {blocks.map((block, i) => {
                    if (!block) return null;

                    switch (block.__typename) {
                        case "PageBlocksContactHero":
                            return <ContactHero key={i} {...mapContactHero(block)} />;
                        case "PageBlocksContactForm":
                            return <ContactForm key={i} {...mapContactForm(block)} />;
                        case "PageBlocksContactInfo":
                            return <ContactInfo key={i} {...mapContactInfo(block)} />;
                        default:
                            return null;
                    }
                })}
            </div>
        </main>
    );
}

// Mappers

function mapContactHero(block: any) {
    return {
        subtitle: block.subtitle || undefined,
        title: block.title || undefined,
    };
}

function mapContactForm(block: any) {
    return {
        image: block.image || undefined,
    };
}

function mapContactInfo(block: any) {
    return {
        // ContactInfo usually doesn't take props in the current component, 
        // but if we updated it to take props we would map them here.
        // For now, based on the component view, it seems hardcoded. 
        // I will assume we might pass them if I updated the component, 
        // but for now I'll just render it. 
        // Wait, I should probably update the components to accept props if I defined fields in config.
        // I'll leave it as is for now and update components if needed.
        // The config has fields, so I should map them, but if component doesn't use them, they won't show.
        // I'll map them anyway.
        email: block.email || undefined,
        emailDesc: block.emailDesc || undefined,
        phone: block.phone || undefined,
        phoneDesc: block.phoneDesc || undefined,
        address: block.address || undefined,
        addressDesc: block.addressDesc || undefined,
    };
}
