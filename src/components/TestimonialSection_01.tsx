// TestimonialsOne.tsx
import { motion } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { Quote } from "lucide-react"

type Testimonial = {
    id: string
    avatarUrl?: string
    name: string
    role: string
    text: string
}

type TestimonialsOneProps = {
    heading?: string
    testimonials?: Testimonial[]
    ctaText?: string
    ctaLink?: string
}

const TestimonialsOne = ({
    heading = "What Our Customers Say",
    ctaText = "Read More Reviews",
    ctaLink = "/reviews",
    testimonials = [
        {
            id: "1",
            avatarUrl: "https://randomuser.me/api/portraits/women/68.jpg",
            name: "Jane Doe",
            role: "CEO, Example Corp",
            text: "This product transformed our business! Highly recommend to anyone looking for quality and reliability.",
        },
        {
            id: "2",
            avatarUrl: "https://randomuser.me/api/portraits/men/75.jpg",
            name: "John Smith",
            role: "CTO, Tech Innovators",
            text: "Outstanding service and support. The team was responsive and solved all our issues promptly.",
        },
        {
            id: "3",
            avatarUrl: "https://randomuser.me/api/portraits/women/44.jpg",
            name: "Emily Johnson",
            role: "Marketing Manager, Creative Solutions",
            text: "The user experience is fantastic. Our clients love the intuitive design and smooth performance.",
        },
    ],
}: TestimonialsOneProps) => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20 text-center">
            <h2 className="text-4xl font-extrabold text-primary mb-12">{heading}</h2>
            <div className="flex overflow-x-auto space-x-8 px-4 sm:px-0 scrollbar-hide">
                {testimonials.map(({ id, avatarUrl, name, role, text }, idx) => (
                    <motion.div
                        key={id}
                        className="flex-shrink-0 w-80 bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.2, duration: 0.6 }}
                    >
                        <Avatar className="mb-4 w-20 h-20 ring-4 ring-primary/50">
                            {avatarUrl ? (
                                <AvatarImage src={avatarUrl} alt={name} />
                            ) : (
                                <AvatarFallback>{name[0]}</AvatarFallback>
                            )}
                        </Avatar>
                        <Quote className="w-8 h-8 text-primary mb-4" />
                        <p className="text-muted-foreground mb-6 italic">"{text}"</p>
                        <h3 className="text-lg font-semibold text-primary">{name}</h3>
                        <p className="text-sm text-secondary">{role}</p>
                    </motion.div>
                ))}
            </div>
            <div className="mt-12">
                <Button asChild variant="secondary" size="lg" className="px-10">
                    <Link to={ctaLink}>{ctaText}</Link>
                </Button>
            </div>
        </section>
    )
}

export default TestimonialsOne
