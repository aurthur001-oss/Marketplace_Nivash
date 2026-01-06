"use client";
import React, { useState } from 'react';
import Navbar from "@/components/layout/Navbar";
import HeroSearch from "@/components/home/HeroSearch";
import MarketGrid from "@/components/market/MarketGrid";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Optional: Scroll to grid if typing?
    if (query.length > 0) {
      document.getElementById('market-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />
      <HeroSearch onSearch={handleSearch} />
      <MarketGrid searchQuery={searchQuery} />
    </main>
  );
}
