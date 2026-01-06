"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Sphere } from "@react-three/drei";

export default function NeutronStar() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            // Rotation
            meshRef.current.rotation.y = time * 0.1;
            // Pulse effect could go here
        }
    });

    return (
        <group>
            {/* Core Star */}
            <Sphere ref={meshRef} args={[1.5, 64, 64]}>
                <meshStandardMaterial
                    color="#000000"
                    emissive="#00f0ff"
                    emissiveIntensity={2}
                    roughness={0.4}
                    metalness={0.8}
                    wireframe={true} // Techy look for now, can change to shader later
                    wireframeLinewidth={0.1}
                />
            </Sphere>

            {/* Inner Glow Sphere */}
            <Sphere args={[1.4, 32, 32]}>
                <meshBasicMaterial color="#00f0ff" />
            </Sphere>

            {/* Accretion Disk / Ring Placeholder (Torus) */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[3, 0.02, 16, 100]} />
                <meshBasicMaterial color="#b000ff" />
            </mesh>
            <mesh rotation={[Math.PI / 2.2, 0, 0]}>
                <torusGeometry args={[3.2, 0.01, 16, 100]} />
                <meshBasicMaterial color="#ffd700" /> // Gold
            </mesh>
        </group>
    );
}
