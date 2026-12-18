import Hero from "@/components/hero";
import HomeFeaturedRelease from "@/components/home-featured-release";
import HomeBrandBridge from "@/components/home-brand-bridge";
import HomeLiveTeaser from "@/components/home-live-teaser";
import SEO from "@/components/seo";
import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  return (
    <>
      <SEO
        title="Reggae Artist in Houston Texas | Sean Austin"
        description="Sean Austin is a Reggae Artist based in Houston Texas. Stream music, watch videos, and get tour dates."
        noSuffix
      />
      <Hero />
      <HomeFeaturedRelease />
      <HomeBrandBridge />
      <HomeLiveTeaser />
      <Container className="py-12">
        <section className="rounded-xl border border-border bg-card/50 p-6 md:p-10 flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between">
          <div><h2 className="font-display text-2xl font-bold text-primary">Work with Sean Austin</h2><p className="text-muted-foreground mt-2">Dubplates, wedding dedications, live bookings, licensing and Lovers Rock Live.</p></div>
          <Button asChild><Link href="/artist-services">Explore artist services</Link></Button>
        </section>
      </Container>
    </>
  );
}
