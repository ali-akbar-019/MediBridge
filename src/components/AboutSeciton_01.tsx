// AboutSectionOne.tsx
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"

type AboutSectionOneProps = {
    title?: string
    description?: string
    buttonText?: string
    buttonLink?: string
    imageUrl?: string
}

const AboutSectionOne = ({
    title = "About Us",
    description = "We are passionate about crafting beautiful, responsive, and performant web experiences using the latest technologies.",
    buttonText = "Learn More",
    buttonLink = "/about",
    imageUrl = "https://source.unsplash.com/800x600/?office,team",
}: AboutSectionOneProps) => {
    return (
        <section className="w-full py-20 px-6 md:px-10 ">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-6"
                >
                    <h2 className="text-4xl font-bold text-gray-800">{title}</h2>
                    <p className="text-muted-foreground text-lg">{description}</p>
                    <Button asChild className="bg-primary text-primary-foreground">
                        <Link to={buttonLink}>{buttonText}</Link>
                    </Button>
                </motion.div>

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <AspectRatio ratio={4 / 3}>
                        <img
                            src={imageUrl}
                            alt="About Image"
                            className="object-cover w-full h-full rounded-lg"
                        />
                    </AspectRatio>
                </motion.div>
            </div>
        </section>
    )
}

export default AboutSectionOne
