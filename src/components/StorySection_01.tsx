import { type FC } from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

const containerVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.8, ease: "easeOut" }
    },
};

const CompanyStorySection: FC = () => {
    return (
        <motion.section
            className="max-w-4xl mx-auto px-6 py-16 text-muted-foreground"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
        >
            <div className="flex items-center space-x-4 mb-8 text-primary">
                <BookOpen className="w-10 h-10" />
                <h2 className="text-4xl font-extrabold leading-tight">
                    Our Company Story
                </h2>
            </div>
            <p className="text-lg leading-relaxed max-w-3xl">
                Founded with a vision to innovate, our company has grown from a small startup
                to a leader in the industry. We are committed to delivering quality solutions
                that empower businesses and individuals worldwide. Our journey is fueled by
                passion, integrity, and a relentless pursuit of excellence.
            </p>
        </motion.section>
    );
};

export default CompanyStorySection;

