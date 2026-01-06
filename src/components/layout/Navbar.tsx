"use client";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { Search, ShoppingCart, User } from "lucide-react";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-700 bg-[#0f172a]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0f172a]/80">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">

                {/* Brand */}
                <div className="flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
                        <div className="h-7 w-7 bg-sky-500 rounded-md flex items-center justify-center shadow-lg shadow-sky-500/20">
                            <span className="text-white text-sm font-bold">M</span>
                        </div>
                        {siteConfig.name}
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-6">
                        {siteConfig.nav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4">
                    <button className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-800 rounded-full">
                        <Search className="w-5 h-5" />
                    </button>
                    <div className="h-5 w-px bg-slate-700 hidden sm:block" />
                    <button className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-800 rounded-full">
                        <ShoppingCart className="w-5 h-5" />
                    </button>
                    <button className="bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm px-5 py-2 rounded-lg transition-all shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30">
                        Sign In
                    </button>
                </div>
            </div>
        </header>
    );
}
