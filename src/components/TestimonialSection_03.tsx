// TestimonialsThree.tsx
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

type TestimonialsThreeProps = {
    heading?: string
    sidebarImgUrl?: string
    testimonials?: Testimonial[]
    ctaText?: string
    ctaLink?: string
}

const TestimonialsThree = ({
    heading = "Patient Testimonials",
    sidebarImgUrl = "/banner_02.jpg",
    ctaText = "Read More Stories",
    ctaLink = "/testimonials",
    testimonials = [
        {
            id: "1",
            avatarUrl: "https://randomuser.me/api/portraits/women/56.jpg",
            name: "Laiba Rehman",
            role: "Patient, Karachi",
            text: "Booking an appointment was seamless, and I found a great clinic near me within minutes. Highly recommended!",
        },
        {
            id: "2",
            avatarUrl: "https://randomuser.me/api/portraits/men/47.jpg",
            name: "Usman Tariq",
            role: "Caregiver, Lahore",
            text: "MediBridge made it so easy to find trusted doctors for my parents. The support was fast and friendly.",
        },
        {
            id: "3",
            avatarUrl: "https://randomuser.me/api/portraits/women/39.jpg",
            name: "Zainab Ali",
            role: "New Patient, Islamabad",
            text: "I used to struggle finding the right specialists. MediBridge saved me time and stress. Great experience!",
        },
    ]

}: TestimonialsThreeProps) => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center md:items-start gap-12">
            <div className="w-full md:w-1/2 rounded-lg overflow-hidden shadow-lg">
                <img
                    src={sidebarImgUrl}
                    alt="Customer Stories"
                    className="w-full h-full object-cover rounded-lg"
                />
            </div>

            <div className="w-full md:w-1/2 space-y-8">
                <h2 className="text-4xl font-extrabold text-gray-800">{heading}</h2>

                <div className="space-y-2">
                    {testimonials.map(({ id, avatarUrl, name, role, text }, idx) => (
                        <motion.div
                            key={id}
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.2, duration: 0.6 }}
                            className="flex items-start gap-4 p-4 border rounded-lg shadow-sm hover:shadow-md bg-white"
                        >
                            <Avatar className="w-16 h-16 ring-4 ring-primary/50 flex-shrink-0">
                                {avatarUrl ? (
                                    <AvatarImage src={avatarUrl} alt={name} />
                                ) : (
                                    <AvatarFallback>{name[0]}</AvatarFallback>
                                )}
                            </Avatar>
                            <div className="flex flex-col">
                                <Quote className="w-6 h-6 text-primary mb-1" />
                                <p className="text-muted-foreground italic mb-2">"{text}"</p>
                                <h3 className="text-lg font-semibold text-muted-foreground">{name}</h3>
                                <span className="text-sm text-secondary">{role}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-6">
                    <Button asChild variant="secondary" size="lg" className="px-10">
                        <Link to={ctaLink}>{ctaText}</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default TestimonialsThree
