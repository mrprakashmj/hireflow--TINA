"use client";

import { useTina } from "tinacms/dist/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import type { GlobalQuery } from "../../tina/__generated__/types";

interface GlobalClientProps {
    header: {
        query: string;
        variables: { relativePath: string };
        data: any;
    };
    footer: {
        query: string;
        variables: { relativePath: string };
        data: any;
    };
    children: React.ReactNode;
}

export function GlobalClient({ header, footer, children }: GlobalClientProps) {
    const { data: headerData } = useTina({
        query: header.query,
        variables: header.variables,
        data: header.data,
    });

    const { data: footerData } = useTina({
        query: footer.query,
        variables: footer.variables,
        data: footer.data,
    });

    return (
        <>
            <Navbar data={headerData} />
            {children}
            <Footer data={footerData} />
        </>
    );
}
