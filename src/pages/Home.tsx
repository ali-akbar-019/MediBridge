import MilestoneMapSection from "@/components/CompanyStats_04"
import CTA_02 from "@/components/CTA_02"
import FeaturesOverviewOne from "@/components/FeaturesSection_01"
import HeroSectionOne from "@/components/HeroSection_01"
import CompanyStoryResponsive from "@/components/StorySection_04"
import TestimonialsThree from "@/components/TestimonialSection_03"
import {
    CalendarDays,
    Stethoscope,
    ShieldCheck,
    Smartphone,
    Clock,
    Hospital,
} from "lucide-react";


const Home = () => {
    return (
        <div className="grainy-light min-h-screen">
            <HeroSectionOne
                buttonLink="/clinics"
                buttonText="Find a Clinic"
                imageUrl="/banner_03.jpg"
                subtitle="Trusted Healthcare, One Click Away"
                title="Book Appointments with Verified Doctors & Clinics Near You"
            />

            <MilestoneMapSection />
            <FeaturesOverviewOne
                heading="Why Choose MediBridge?"
                features={[
                    {
                        id: "1",
                        icon: <CalendarDays className="w-10 h-10 text-primary" />,
                        title: "Easy Online Booking",
                        description: "Book appointments with verified clinics in just a few clicks.",
                        link: "/features/booking",
                    },
                    {
                        id: "2",
                        icon: <Stethoscope className="w-10 h-10 text-primary" />,
                        title: "Verified Doctors",
                        description: "Only trusted, licensed medical professionals are featured.",
                        link: "/features/doctors",
                    },
                    {
                        id: "3",
                        icon: <ShieldCheck className="w-10 h-10 text-primary" />,
                        title: "Secure & Private",
                        description: "All data is encrypted and patient confidentiality is protected.",
                        link: "/features/security",
                    },
                    {
                        id: "4",
                        icon: <Smartphone className="w-10 h-10 text-primary" />,
                        title: "Telehealth Support",
                        description: "Access virtual consultations with doctors from anywhere.",
                        link: "/features/telehealth",
                    },
                    {
                        id: "5",
                        icon: <Clock className="w-10 h-10 text-primary" />,
                        title: "Real-Time Availability",
                        description: "See live schedules and choose the time that suits you best.",
                        link: "/features/availability",
                    },
                    {
                        id: "6",
                        icon: <Hospital className="w-10 h-10 text-primary" />,
                        title: "Nearby Clinics",
                        description: "Discover and book appointments with local clinics around you.",
                        link: "/features/clinics",
                    },
                ]}
            />
            <CompanyStoryResponsive />
            <TestimonialsThree />
            <CTA_02 />
        </div>
    )
}

export default Home