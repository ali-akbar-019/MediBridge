import type { FC } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type CTAProps = {
    title?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
    variant?: "primary" | "secondary";
};

const CTA: FC<CTAProps> = ({
    title = "Ready to get started?",
    description = "Join us today and explore endless possibilities.",
    buttonText = "Get Started",
    buttonLink = "/signup",
    variant = "primary",
}) => {
    const isPrimary = variant === "primary";

    return (
        <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className={`w-full px-6 py-16 md:py-24 text-center rounded-2xl ${isPrimary ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                }`}
        >
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">{title}</h2>
                <p className="text-lg sm:text-xl mb-8">{description}</p>
                <Button asChild variant={isPrimary ? "secondary" : "default"} className="group text-base gap-2">
                    <Link to={buttonLink}>
                        {buttonText}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-300" />
                    </Link>
                </Button>
            </div>
        </motion.section>
    );
};

export default CTA;

