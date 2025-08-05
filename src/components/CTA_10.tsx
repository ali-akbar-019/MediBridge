import { type FC } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

type HeroCTAProps = {
    headline?: string;
    subheadline?: string;
    buttonText?: string;
    buttonLink?: string;
};

const HeroCTA: FC<HeroCTAProps> = ({
    headline = "Build faster. Scale smarter.",
    subheadline = "Join thousands of teams using our platform to boost productivity and growth.",
    buttonText = "Get Started",
    buttonLink = "/get-started",
}) => {
    return (
        <section className="w-full min-h-[60vh] flex items-center justify-center bg-gray-800 text-primary-foreground px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-4xl text-center"
            >
                <h1 className="text-5xl sm:text-6xl font-extrabold mb-6">{headline}</h1>
                <p className="text-xl sm:text-2xl mb-10 max-w-3xl mx-auto">{subheadline}</p>
                <Button asChild variant="secondary" className="group inline-flex items-center gap-3 text-lg px-10 py-4">
                    <Link to={buttonLink}>
                        {buttonText}
                        <motion.span
                            className="inline-flex"
                            initial={{ x: 0 }}
                            whileHover={{ x: 8 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <ArrowRight className="w-6 h-6" />
                        </motion.span>
                    </Link>
                </Button>
            </motion.div>
        </section>
    );
};

export default HeroCTA;

