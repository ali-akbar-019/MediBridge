import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
    Stethoscope,
    CalendarCheck,
    ShieldCheck,
    Video,
    MapPin,
    UserCheck,
} from "lucide-react";

const features = [
    {
        title: "Verified Clinics & Doctors",
        icon: Stethoscope,
        description: "Access a network of certified medical professionals and trusted clinics near you.",
        badge: "Trusted",
    },
    {
        title: "Easy Appointment Booking",
        icon: CalendarCheck,
        description: "Book consultations quickly through our intuitive scheduling system.",
        badge: "Fast",
    },
    {
        title: "Secure Patient Data",
        icon: ShieldCheck,
        description: "Your health records and personal details are always protected with top-grade encryption.",
        badge: "Secure",
    },
    {
        title: "Telehealth & Video Consultations",
        icon: Video,
        description: "Meet doctors from the comfort of your home using seamless video calls.",
        badge: "Remote",
    },
    {
        title: "Find Nearby Services",
        icon: MapPin,
        description: "Locate clinics, labs, and pharmacies close to your location with ease.",
        badge: "Local",
    },
    {
        title: "Patient-Centric Experience",
        icon: UserCheck,
        description: "Personalized care recommendations and reminders tailored to your health profile.",
        badge: "Care First",
    },
];

export default function FeaturesGrid() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-16 mb-10">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">
                Why Choose MediBridge?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {features.map(({ title, icon: Icon, description, badge }, i) => (
                    <motion.article
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="flex flex-col gap-4 p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-sm cursor-pointer"
                        tabIndex={0}
                        aria-label={`${title} feature`}
                    >
                        <div className="flex items-center justify-between">
                            <Badge variant="secondary" className="uppercase text-xs tracking-wider">
                                {badge}
                            </Badge>
                            <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
                        <p className="text-gray-700 dark:text-gray-300">{description}</p>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
