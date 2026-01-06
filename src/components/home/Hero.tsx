"use client";
import MagnetarCanvas from "./MagnetarCanvas";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import MagneticButton from "../ui/MagneticButton";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            <MagnetarCanvas />

            {/* Content Overlay */}
            <div className="relative z-10 text-center flex flex-col items-center gap-6 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <h2 className="text-cyan-400 font-rajdhani tracking-[0.5em] text-sm uppercase mb-4">
                        System Status: Online
                    </h2>
                    <h1 className="text-6xl md:text-9xl font-black font-orbitron text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 tracking-tighter mix-blend-difference">
                        {siteConfig.name}
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="text-gray-400 font-exo max-w-lg text-lg tracking-wide"
                >
                    {siteConfig.tagline}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.5 }}
                    className="mt-8 flex gap-4"
                >
                    <MagneticButton className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/20">
                        Enter Void
                    </MagneticButton>
                    <MagneticButton className="border-white/10 text-white hover:bg-white/10">
                        Data Uplink
                    </MagneticButton>
                </motion.div>
            </div>
        </section>
    );
}
