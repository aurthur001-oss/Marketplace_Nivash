"use client";
import React, { useState, useMemo } from 'react';
import { artifacts } from "@/data/artifacts";
import ArtifactCard from "./ArtifactCard";
import { Filter, SlidersHorizontal, Check } from "lucide-react";
import { clsx } from 'clsx';

interface MarketGridProps {
    searchQuery?: string;
}

export default function MarketGrid({ searchQuery = "" }: MarketGridProps) {
    const [selectedCategory, setSelectedCategory] = useState("All Systems");
    const [priceRange, setPriceRange] = useState(1000);

    // Filter Logic
    const filteredArtifacts = useMemo(() => {
        const query = searchQuery.toLowerCase();
        return artifacts.filter(item => {
            const matchesSearch = item.title.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.tags.some(tag => tag.toLowerCase().includes(query));

            const matchesCategory = selectedCategory === "All Systems" || item.category === selectedCategory;

            const matchesPrice = item.price <= priceRange;

            return matchesSearch && matchesCategory && matchesPrice;
        });
    }, [searchQuery, selectedCategory, priceRange]);

    const categories = ["All Systems", "Automation", "Analytics", "Security", "Infrastructure", "Business", "Design"];

    return (
        <section id="market-grid" className="container mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row gap-8">

                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 flex-shrink-0 space-y-8">
                    <div className="sticky top-24">
                        <div className="flex items-center gap-2 mb-6 text-white font-semibold pb-4 border-b border-slate-800">
                            <Filter className="w-4 h-4 text-sky-500" />
                            <h3>Filters</h3>
                        </div>

                        {/* Categories */}
                        <div className="space-y-5 mb-8">
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Department</h4>
                            <div className="space-y-1">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={clsx(
                                            "flex items-center gap-3 w-full text-left px-2 py-1.5 rounded-md transition-colors text-sm",
                                            selectedCategory === cat ? "bg-slate-800 text-sky-400 font-medium" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                                        )}
                                    >
                                        <div className={clsx("w-4 h-4 rounded border flex items-center justify-center transition-colors",
                                            selectedCategory === cat ? "border-sky-500 bg-sky-500" : "border-slate-600"
                                        )}>
                                            {selectedCategory === cat && <Check className="w-3 h-3 text-white" />}
                                        </div>
                                        <span>{cat}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Max Price</h4>
                                <span className="text-slate-200 font-mono text-sm bg-slate-800 px-2 py-0.5 rounded">${priceRange}</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="1000"
                                step="50"
                                value={priceRange}
                                onChange={(e) => setPriceRange(Number(e.target.value))}
                                className="w-full accent-sky-500 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer hover:bg-slate-600 transition-colors"
                            />
                        </div>
                    </div>
                </aside>

                {/* Main Grid */}
                <div className="flex-1 min-h-[600px]">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-white tracking-tight">
                            Marketplace Artifacts <span className="text-slate-500 text-lg font-normal ml-2">({filteredArtifacts.length})</span>
                        </h2>

                        <button className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors bg-slate-800/50 px-3 py-1.5 rounded-md border border-slate-700 hover:border-slate-600">
                            <SlidersHorizontal className="w-4 h-4" />
                            <span className="text-sm font-medium">Sort</span>
                        </button>
                    </div>

                    {filteredArtifacts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredArtifacts.map((item) => (
                                <ArtifactCard key={item.id} artifact={item} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-24 bg-slate-800/20 rounded-xl border border-dashed border-slate-700">
                            <div className="bg-slate-800 p-4 rounded-full mb-4">
                                <Filter className="w-6 h-6 text-slate-500" />
                            </div>
                            <p className="text-slate-400 text-lg mb-2">No results found.</p>
                            <p className="text-slate-500 text-sm mb-6">Try adjusting your filters or search query.</p>
                            <button
                                onClick={() => { setSelectedCategory("All Systems"); setPriceRange(1000); }}
                                className="text-sky-400 hover:text-sky-300 font-medium border border-slate-700 hover:border-sky-500/30 px-4 py-2 rounded-lg transition-all"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
