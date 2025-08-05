// HeroSectionOne.tsx
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { motion } from "framer-motion"

type HeroSectionOneProps = {
    title?: string
    subtitle?: string
    imageUrl?: string
    buttonText?: string
    buttonLink?: string
}

const HeroSectionOne = ({
    title = "Build Modern Experiences with ShadCN",
    subtitle = "Create powerful, accessible, and themeable components using Tailwind and ShadCN UI.",
    imageUrl = "https://source.unsplash.com/800x600/?technology,code",
    buttonText = "Get Started",
    buttonLink = "/get-started",
}: HeroSectionOneProps) => {
    return (
        <section className="w-full py-16 px-6 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">
                {/* Left Text */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-6"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-800">
                        {title}
                    </h1>
                    <p className="text-muted-foreground text-lg">{subtitle}</p>
                    <Button asChild className="bg-gray-800 text-primary-foreground px-10 py-5 text-md">
                        <Link to={buttonLink}>{buttonText}</Link>
                    </Button>
                </motion.div>

                {/* Right Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <AspectRatio ratio={16 / 12} className="w-full roudned-2xl">
                        <img
                            src={imageUrl}
                            alt="Hero"
                            className="object-cover w-full h-full rounded-lg"
                        />
                    </AspectRatio>
                </motion.div>

            </div>
        </section>
    )
}


export default HeroSectionOne
