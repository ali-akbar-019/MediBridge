import type { FC } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

type BannerCTAProps = {
    headline?: string;
    subheadline?: string;
    buttonText?: string;
    buttonLink?: string;
};

const BannerCTA: FC<BannerCTAProps> = ({
    headline = "Unlock your potential today",
    subheadline = "Join thousands of creators and start building amazing projects.",
    buttonText = "Get Started",
    buttonLink = "/get-started",
}) => {
    return (
        <section className="relative overflow-hidden bg-primary text-primary-foreground py-20 px-6">
            {/* Background accents */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120vw] h-[120vh] pointer-events-none">
                <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full animate-pulseSlow" />
                <div className="absolute bottom-20 right-20 w-72 h-72 bg-white/5 rounded-full animate-pulseSlow delay-500" />
            </div>

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative max-w-4xl mx-auto text-center space-y-6"
            >
                <h1 className="text-4xl sm:text-5xl font-extrabold">{headline}</h1>
                <p className="text-lg sm:text-xl max-w-xl mx-auto">{subheadline}</p>
                <Button asChild variant="secondary" className="text-lg px-8 py-4">
                    <Link to={buttonLink}>{buttonText}</Link>
                </Button>
            </motion.div>


        </section>
    );
};

export default BannerCTA;

