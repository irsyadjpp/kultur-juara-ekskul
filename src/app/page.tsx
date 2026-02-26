
'use client';

import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';

import { ClientOnly } from '@/components/client-only';
import { CategoriesSection } from '@/components/sections/categories';
import { EventSummarySection } from '@/components/sections/event-summary';
import { FaqSection } from '@/components/sections/faq';
import { HeroSection } from '@/components/sections/hero';
import { SponsorsSection } from '@/components/sections/sponsors';
import { WhyJoinSection } from '@/components/sections/why-join';

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header />

            <main className="flex-grow">
                <ClientOnly>
                    {/* 1. Hero: Judul Besar & CTA */}
                    <HeroSection />
                </ClientOnly>

                {/* 2. Fitur Utama Platform */}
                <EventSummarySection />

                {/* 3. Value Proposition untuk Sekolah Mitra */}
                <WhyJoinSection />

                {/* 4. Sistem Terpadu: 3 Portal */}
                <div id="programs">
                    <CategoriesSection />
                </div>

                {/* 5. Sekolah Mitra */}
                <SponsorsSection />

                {/* 6. FAQ */}
                <FaqSection />

            </main>

            <Footer />
        </div>
    );
}
