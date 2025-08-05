// HeroSectionThree.tsx
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { motion } from "framer-motion"

type HeroSectionThreeProps = {
    title?: string
    description?: string
    imageUrl?: string
    buttonText?: string
    buttonLink?: string
}

const HeroSectionThree = ({
    title = "Design. Develop. Deliver.",
    description = "Empower your frontend workflow with scalable UI components built using ShadCN and Tailwind CSS.",
    imageUrl = "https://source.unsplash.com/800x600/?frontend,developer",
    buttonText = "Start Building",
    buttonLink = "/start",
}: HeroSectionThreeProps) => {
    return (
        <section className="w-full py-20 px-6 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
                {/* Left: Image with motion */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <AspectRatio ratio={4 / 3}>
                        <img
                            src={imageUrl}
                            alt="Hero Visual"
                            className="object-cover w-full h-full rounded-lg"
                        />
                    </AspectRatio>
                </motion.div>

                {/* Right: Text Content with staggered animation */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: {
                            opacity: 1,
                            y: 0,
                            transition: { delay: 0.2, duration: 0.6 },
                        },
                    }}
                    className="space-y-6"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                        {title}
                    </h1>
                    <p className="text-lg text-muted-foreground">{description}</p>
                    <Button asChild className="bg-primary text-primary-foreground">
                        <Link to={buttonLink}>{buttonText}</Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    )
}


export default HeroSectionThree
