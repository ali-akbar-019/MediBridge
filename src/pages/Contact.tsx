import ContactForm from "@/components/ContactForm"
import ContactHoursTimetable from "@/components/ContactHoursTimetable"
import HeroSectionSeven from "@/components/HeroSection_07"

const Contact = () => {
    return (
        <div className="grainy-light min-h-screen">
            {/* <ContactHero /> */}
            <HeroSectionSeven
                sectionTitle="Get in Touch with Us"
                sectionSubtitle="Choose the best way to connect"
                tabs={[
                    {
                        id: "general",
                        label: "General Inquiries",
                        title: "Have a Question?",
                        description:
                            "For any general questions about our services or how MediBridge works, feel free to reach out. We're here to help you every step of the way.",
                        imageUrl: "/banner_04.jpg",
                        buttonText: "Contact Support",
                        buttonLink: "/contact",
                    },
                    {
                        id: "clinics",
                        label: "Partner Clinics",
                        title: "Join Our Network",
                        description:
                            "Are you a healthcare provider or clinic interested in joining MediBridge? Let's collaborate to bring care closer to patients.",
                        imageUrl: "/banner_05.jpg",
                        buttonText: "Become a Partner",
                        buttonLink: "/partners",
                    },
                    {
                        id: "careers",
                        label: "Careers",
                        title: "Work with Us",
                        description:
                            "Looking to make an impact in healthcare technology? Explore career opportunities at MediBridge and be part of something meaningful.",
                        imageUrl: "/banner_06.jpg",
                        buttonText: "View Openings",
                        buttonLink: "/careers",
                    },
                ]}
            />

            <ContactForm />
            <ContactHoursTimetable />
        </div>
    )
}

export default Contact