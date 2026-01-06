"use client";
import { Artifact } from "@/data/artifacts";
import { ShoppingCart, Star, Tag } from "lucide-react";

export default function ArtifactCard({ artifact }: { artifact: Artifact }) {
    return (
        <div className="group bg-[#1e293b] border border-slate-700/50 rounded-xl overflow-hidden hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/5 transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
            {/* Image Placeholder - Cleaner */}
            <div className={`h-40 w-full bg-gradient-to-br ${artifact.image} relative flex items-center justify-center`}>
                {/* Badge */}
                <div className="absolute top-3 left-3 bg-white/90 text-slate-900 px-2.5 py-1 rounded-md text-xs font-bold shadow-sm uppercase tracking-wider">
                    {artifact.category}
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-sky-400 transition-colors leading-tight">
                    {artifact.title}
                </h3>

                <p className="text-slate-400 text-sm mb-5 line-clamp-2 leading-relaxed flex-grow">
                    {artifact.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 mb-5 text-xs font-medium text-slate-500 border-t border-slate-700/50 pt-3 mt-1">
                    <div className="flex items-center gap-1.5">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-slate-300">{artifact.rating}</span>
                    </div>
                    <div className="w-1 h-1 bg-slate-600 rounded-full" />
                    <div className="flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5" />
                        <span className="truncate max-w-[100px]">{artifact.tags[0]}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                    <div className="text-xl font-bold text-white tracking-tight">
                        ${artifact.price}
                    </div>
                    <button className="flex items-center gap-2 bg-slate-800 hover:bg-sky-500 hover:text-white text-slate-300 px-3.5 py-2 rounded-lg transition-all text-sm font-medium border border-slate-700 hover:border-transparent">
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
