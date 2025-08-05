// FeaturesOverviewOne.tsx
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import {
    Feather,
    Cpu,
    Zap,
    Layers,
    Shield,
    Globe,
} from "lucide-react"

type Feature = {
    id: string
    icon: React.ReactNode
    title: string
    description: string
    link: string
}

type FeaturesOverviewOneProps = {
    heading?: string
    features?: Feature[]
}

const FeaturesOverviewOne = ({
    heading = "Our Key Features",
    features = [
        {
            id: "1",
            icon: <Feather className="w-10 h-10 text-primary" />,
            title: "Lightweight & Fast",
            description:
                "Optimized code and assets ensure blazing fast performance across devices.",
            link: "/features/lightweight",
        },
        {
            id: "2",
            icon: <Cpu className="w-10 h-10 text-primary" />,
            title: "Robust Architecture",
            description:
                "Built on a solid foundation with scalable and maintainable code practices.",
            link: "/features/architecture",
        },
        {
            id: "3",
            icon: <Zap className="w-10 h-10 text-primary" />,
            title: "Instant Interaction",
            description:
                "Seamless user experience with instant feedback and smooth animations.",
            link: "/features/interaction",
        },
        {
            id: "4",
            icon: <Layers className="w-10 h-10 text-primary" />,
            title: "Modular Design",
            description:
                "Highly reusable components and modular code for faster development.",
            link: "/features/modular",
        },
        {
            id: "5",
            icon: <Shield className="w-10 h-10 text-primary" />,
            title: "Secure",
            description:
                "Security-first approach to keep your data and apps protected.",
            link: "/features/security",
        },
        {
            id: "6",
            icon: <Globe className="w-10 h-10 text-primary" />,
            title: "Global Reach",
            description:
                "Designed to work flawlessly across all regions and devices worldwide.",
            link: "/features/global",
        },
    ],
}: FeaturesOverviewOneProps) => {
    return (
        <section className="w-full max-w-7xl mx-auto px-6 py-20">
            <motion.h2
                className="text-4xl font-bold text-center text-gray-800 mb-14"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
            >
                {heading}
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {features.map(({ id, icon, title, description, link }, idx) => (
                    <motion.div
                        key={id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.15, duration: 0.6 }}
                    >
                        <Card className="p-8 flex flex-col space-y-5 hover:shadow-xl transition-shadow cursor-pointer">
                            <div className="mb-4">{icon}</div>
                            <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                            <p className="text-muted-foreground flex-grow">{description}</p>
                            <Button asChild className="mt-auto w-max bg-secondary text-secondary-foreground hover:bg-secondary/90">
                                <Link to={link}>Learn More</Link>
                            </Button>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}


export default FeaturesOverviewOne;
