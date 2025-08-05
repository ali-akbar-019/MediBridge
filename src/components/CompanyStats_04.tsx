import { type FC } from "react";
import { motion } from "framer-motion";

type Pin = {
    id: string;
    name: string;
    description: string;
    coords: { top: string; left: string }; // Percentages for positioning
};

const pins: Pin[] = [
    {
        id: "1",
        name: "Headquarters - New York",
        description: "Our main office and HQ.",
        coords: { top: "20%", left: "23%" },
    },
    {
        id: "2",
        name: "European Office - London",
        description: "European operations hub.",
        coords: { top: "40%", left: "45%" },
    },
    {
        id: "3",
        name: "Asia Office - Singapore",
        description: "Our Asia-Pacific regional office.",
        coords: { top: "12%", left: "75%" },
    },
    {
        id: "4",
        name: "Research Center - San Francisco",
        description: "Innovation and research center.",
        coords: { top: "80%", left: "25%" },
    },
];

const pinVariants = {
    idle: { scale: 1, opacity: 0.8 },
    hover: { scale: 1.3, opacity: 1, rotate: [0, 10, -10, 10, 0] },
};

const MilestoneMapSection: FC = () => {
    return (
        <section className="relative max-w-7xl mx-auto px-6 py-20">
            <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800">
                Our Global Milestones
            </h2>

            {/* Map container */}
            <div className="relative w-full h-[500px] rounded-lg overflow-hidden shadow-lg bg-gray-100">
                {/* Replace with your own world map SVG or image */}
                <img
                    src="/world_02.jpg"
                    alt="World map"
                    className="w-full h-full object-cover"
                    loading="lazy"
                />

                {/* Pins */}
                {pins.map(({ id, name, description, coords }) => (
                    <motion.div
                        key={id}
                        className="absolute cursor-pointer"
                        style={{ top: coords.top, left: coords.left }}
                        variants={pinVariants}
                        initial="idle"
                        whileHover="hover"
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        title={`${name}: ${description}`}
                    >
                        <div className="w-5 h-5 bg-primary rounded-full border-2 border-white shadow-lg" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default MilestoneMapSection;

