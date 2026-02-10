import { HomePageClient } from "@/components/HomePageClient";
import client from "../../tina/__generated__/client";

export const dynamic = 'force-dynamic';

export default async function Home() {
  try {
    const result = await client.queries.page({ relativePath: "home.json" });

    return (
      <HomePageClient
        query={result.query}
        variables={result.variables}
        data={result.data}
      />
    );
  } catch (error) {
    console.error("Failed to load page from TinaCMS, using fallback:", error);
    // Fallback: render with default props (no TinaCMS data)
    return <HomePageFallback />;
  }
}

// Fallback renders all components with their built-in defaults
async function HomePageFallback() {
  const { Hero } = await import("@/components/Hero");
  const { LogoStrip } = await import("@/components/LogoStrip");
  const { HowWeHelp } = await import("@/components/HowWeHelp");
  const { SystemOverview } = await import("@/components/SystemOverview");
  const { IndustryServed } = await import("@/components/IndustryServed");
  const { CoreFeatures } = await import("@/components/CoreFeatures");
  const { Testimonials } = await import("@/components/Testimonials");
  const { Insights } = await import("@/components/Insights");

  return (
    <main className="min-h-screen relative overflow-hidden bg-white">
      <div className="absolute top-0 left-0 w-full h-[1200px] bg-brand-teal z-0 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"></div>
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/2 pointer-events-none z-0"></div>
      <div className="relative z-10">
        <Hero />
        <LogoStrip />
        <HowWeHelp />
        <SystemOverview />
        <IndustryServed />
        <CoreFeatures />
        <Testimonials />
        <Insights />
      </div>
    </main>
  );
}
