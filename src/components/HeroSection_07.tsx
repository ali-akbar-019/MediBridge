// HeroSectionSeven.tsx
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"

type TabItem = {
    id: string
    label: string
    title: string
    description: string
    imageUrl: string
    buttonText: string
    buttonLink: string
}

type HeroSectionSevenProps = {
    tabs?: TabItem[]
    sectionTitle?: string
    sectionSubtitle?: string
}

const HeroSectionSeven = ({
    sectionTitle = "Explore Our Solutions",
    sectionSubtitle = "Switch between categories to learn more",
    tabs = [
        {
            id: "design",
            label: "Design",
            title: "Design Tools",
            description:
                "Discover design-focused tools and templates to help your creative process thrive.",
            imageUrl: "https://source.unsplash.com/800x600/?design,ui",
            buttonText: "View Design",
            buttonLink: "/design",
        },
        {
            id: "dev",
            label: "Development",
            title: "Dev Tools",
            description:
                "Powerful development tools and components built with scalability in mind.",
            imageUrl: "https://source.unsplash.com/800x600/?code,react",
            buttonText: "Explore Dev",
            buttonLink: "/dev",
        },
        {
            id: "marketing",
            label: "Marketing",
            title: "Marketing Stack",
            description:
                "Boost your brand visibility with our marketing templates and resources.",
            imageUrl: "https://source.unsplash.com/800x600/?marketing,branding",
            buttonText: "Browse Marketing",
            buttonLink: "/marketing",
        },
    ],
}: HeroSectionSevenProps) => {
    return (
        <section className="w-full py-20 px-6 md:px-10 ">
            <div className="max-w-7xl mx-auto space-y-10 text-center">
                <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                        {sectionTitle}
                    </h1>
                    <p className="text-muted-foreground text-lg">{sectionSubtitle}</p>
                </div>

                <Tabs defaultValue={tabs[0].id} className="w-full">
                    <TabsList className="flex justify-center gap-2 flex-wrap">
                        {tabs.map((tab) => (
                            <TabsTrigger key={tab.id} value={tab.id}>
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    {tabs.map((tab) => (
                        <TabsContent key={tab.id} value={tab.id} className="mt-10">
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="grid grid-cols-1 md:grid-cols-2 items-center gap-10"
                            >
                                {/* Image */}
                                <AspectRatio ratio={4 / 3}>
                                    <img
                                        src={tab.imageUrl}
                                        alt={tab.title}
                                        className="object-cover w-full h-full rounded-lg"
                                    />
                                </AspectRatio>

                                {/* Text */}
                                <div className="text-left space-y-4">
                                    <h2 className="text-3xl font-semibold text-gray-800">
                                        {tab.title}
                                    </h2>
                                    <p className="text-muted-foreground text-lg">
                                        {tab.description}
                                    </p>
                                    <Button asChild className="bg-primary text-primary-foreground">
                                        <Link to={tab.buttonLink}>{tab.buttonText}</Link>
                                    </Button>
                                </div>
                            </motion.div>
                        </TabsContent>
                    ))}
                </Tabs>
            </div>
        </section>
    )
}

export default HeroSectionSeven

