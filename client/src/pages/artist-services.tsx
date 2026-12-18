import SEO from "@/components/seo";
import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Mic, Heart, Music, Calendar, Video, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const offers = [
  { name: "Personalized DJ dubplate", price: "$150", icon: Mic, description: "Request a custom recorded dubplate or audio drop for your DJ, station or sound system. Extended versions can be quoted separately.", inquiry: "Dub Plate/Audio Drop", action: "Request a dubplate" },
  { name: "Wedding dedication", price: "From $250", icon: Heart, description: "Celebrate your love story with a recorded dedication inspired by Fi Yu Forever. Share your names, occasion and desired message.", inquiry: "Wedding Dedication", action: "Request a dedication" },
  { name: "Digital deluxe music package", price: "$15–$25", icon: Music, description: "Express interest in a digital collection featuring music and exclusive artist content. Availability and contents will be confirmed before purchase.", inquiry: "Digital Music Package", action: "Register interest" },
  { name: "Live performance", price: "From $5,000 USD", icon: Calendar, description: "Book Sean Austin for festivals, weddings, private events and international concerts. Performance fee starts at $5,000, with travel and production requirements quoted separately.", inquiry: "Booking Inquiry", action: "Request availability" },
  { name: "Music licensing", price: "By quotation", icon: Video, description: "Discuss use of Sean Austin recordings in film, television, advertising or other productions. All uses are subject to rights clearance and agreement.", inquiry: "Music Licensing", action: "Discuss licensing" },
];

function contactLink(inquiry: string) {
  return "/contact?inquiry=" + encodeURIComponent(inquiry);
}

export default function ArtistServicesPage() {
  return (
    <>
      <SEO title="Artist Services & Lovers Rock Live" description="Request Sean Austin dubplates, wedding dedications, live performances, music licensing and showcase information." path="/artist-services" />
      <div className="min-h-screen pt-24 pb-16">
        <Container>
          <header className="max-w-3xl py-8 md:py-14">
            <p className="text-sm uppercase tracking-widest text-muted-foreground">Sean Austin</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mt-3">Bring the music closer.</h1>
            <p className="text-lg text-muted-foreground mt-5">From the sound system to your wedding and the festival stage, connect with Sean Austin through personalized music experiences.</p>
            <div className="flex flex-wrap gap-4 mt-6">
              <a className="underline underline-offset-4" href="https://youtu.be/YcqyVJywGaU" target="_blank" rel="noopener noreferrer">Me Just Know</a>
              <a className="underline underline-offset-4" href="https://youtu.be/bXUj-hX-YWc" target="_blank" rel="noopener noreferrer">Fi Yu Forever</a>
            </div>
          </header>
          <section aria-labelledby="offers-title">
            <h2 id="offers-title" className="font-display text-2xl font-semibold mb-6">Artist services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {offers.map((offer) => (
                <article key={offer.inquiry} className="rounded-lg border border-border bg-card/50 p-6 flex flex-col gap-4">
                  <offer.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-semibold">{offer.name}</h3>
                    <p className="text-primary font-semibold mt-2">{offer.price}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground flex-1">{offer.description}</p>
                  <Button asChild variant="outline" className="self-start">
                    <Link href={contactLink(offer.inquiry)}>{offer.action}<ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" /></Link>
                  </Button>
                </article>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">Prices are in US dollars. Custom requests and bookings are subject to scope, availability and confirmation.</p>
          </section>
          <section aria-labelledby="showcase-title" className="mt-16 rounded-xl bg-card border border-border p-6 md:p-12">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-widest text-muted-foreground">Free YouTube premiere • February 22, 2027</p>
              <h2 id="showcase-title" className="font-display text-3xl md:text-5xl text-primary font-bold mt-3">Lovers Rock Live</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">Join Sean Austin for a free prerecorded virtual concert featuring Me Just Know, Fi Yu Forever and selections from The Essentials. Monday, February 22, 2027 at 12:00 PM Houston (6 PM London, 7 PM Central European time). The premiere watch link will be added when the performance is uploaded. Register interest for the event details.</p>
              <div className="mt-6 flex flex-wrap gap-3"><Button asChild><Link href={contactLink("Lovers Rock Live Interest")}>Register showcase interest<ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" /></Link></Button><Button asChild variant="outline"><a href="https://www.youtube.com/@SeanAustinReggae" target="_blank" rel="noopener noreferrer">Visit Sean Austin on YouTube</a></Button></div>
            </div>
          </section>
        </Container>
      </div>
    </>
  );
}