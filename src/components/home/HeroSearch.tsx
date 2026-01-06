"use client";
import React, { useState } from 'react';
import { Search } from "lucide-react";

interface HeroSearchProps {
    onSearch?: (query: string) => void;
}

export default function HeroSearch({ onSearch }: HeroSearchProps) {
    const [query, setQuery] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setQuery(val);
        if (onSearch) onSearch(val);
    };

    return (
        <section className="w-full bg-[#0f172a] py-24 border-b border-slate-800 relative overflow-hidden">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none opacity-20" />

            <div className="container mx-auto px-4 text-center relative z-10">

                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                    Discover <span className="text-sky-400">Professional</span> Automation
                </h1>
                <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    The premier marketplace for enterprise-grade workflows, datasets, and automation nodes.
                    Trusted by modern teams.
                </p>

                {/* Professional Search Bar */}
                <div className="max-w-2xl mx-auto relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        className="w-full bg-[#1e293b]/80 border border-slate-700 text-white text-lg rounded-xl pl-12 pr-32 py-4 focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all placeholder:text-slate-500 shadow-xl backdrop-blur-sm"
                        placeholder="Search workflows, nodes, or data..."
                        value={query}
                        onChange={handleChange}
                    />
                    <div className="absolute inset-y-2 right-2">
                        <button className="bg-sky-500 hover:bg-sky-600 text-white font-medium px-6 py-2 rounded-lg transition-colors h-full shadow-md">
                            Search
                        </button>
                    </div>
                </div>

                {/* Quick Filter Tags */}
                <div className="flex flex-wrap justify-center gap-3 mt-8">
                    {["Automation", "Finance", "Marketing", "Security", "DevOps"].map(tag => (
                        <button key={tag} className="bg-slate-800/50 hover:bg-slate-700 text-slate-400 hover:text-white px-4 py-1.5 rounded-full text-sm font-medium transition-all border border-slate-700 hover:border-slate-600">
                            {tag}
                        </button>
                    ))}
                </div>

            </div>
        </section>
    );
}
