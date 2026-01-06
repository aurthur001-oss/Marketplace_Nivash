export interface Artifact {
    id: string;
    title: string;
    description: string;
    price: number;
    rating: number;
    category: string;
    image: string; // We'll use gradients or placeholders for now
    tags: string[];
}

export const artifacts: Artifact[] = [
    {
        id: "1",
        title: "Quantum Flow Automator",
        description: "Automate your entire workflow with quantum-entangled nodes. Zero latency.",
        price: 299,
        rating: 4.9,
        category: "Automation",
        image: "from-cyan-500 to-blue-500",
        tags: ["Workflow", "Quantum", "No-Code"]
    },
    {
        id: "2",
        title: "Nebula Data Visualizer",
        description: "Turn raw CSVs into immersive 3D starfields. Spot trends in the void.",
        price: 149,
        rating: 4.7,
        category: "Analytics",
        image: "from-purple-500 to-pink-500",
        tags: ["Data", "3D", "Visualization"]
    },
    {
        id: "3",
        title: "Event Horizon Security",
        description: "Unbreakable encryption inspired by black hole thermodynamics.",
        price: 599,
        rating: 5.0,
        category: "Security",
        image: "from-yellow-500 to-orange-500",
        tags: ["Encryption", "Cybersecurity", "Blockchain"]
    },
    {
        id: "4",
        title: "Hyperdrive CRM",
        description: "Manage customer relationships at lightspeed. Predictive AI fields.",
        price: 89,
        rating: 4.5,
        category: "Business",
        image: "from-red-500 to-rose-500",
        tags: ["CRM", "AI", "Sales"]
    },
    {
        id: "5",
        title: "Void Storage v2",
        description: "Decentralized storage that feels infinite. Nodes spread across the net.",
        price: 199,
        rating: 4.8,
        category: "Infrastructure",
        image: "from-indigo-500 to-slate-800",
        tags: ["Storage", "Web3", "Cloud"]
    },
    {
        id: "6",
        title: "Starlight UI Kit",
        description: "The exact component library used to build Magnetar. Premium glassmorphism.",
        price: 49,
        rating: 4.9,
        category: "Design",
        image: "from-emerald-500 to-teal-500",
        tags: ["UI", "React", "Tailwind"]
    },
];
