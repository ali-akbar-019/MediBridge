import HeroCTA from "@/components/CTA_10"
import { FAQSection } from "@/components/FAQ"
import FeaturesGrid from "@/components/FEaturesSection_09"
import HeroSectionThree from "@/components/HeroSection_03"

const Services = () => {
    return (
        <div className="grainy-light min-h-screen">
            <HeroSectionThree
                buttonLink="/contact"
                buttonText="Book a Consultation"
                title="Explore Our Medical & Telehealth Services"
                description="From in-person appointments to online consultations, MediBridge offers a comprehensive range of healthcare services tailored to your needs."
                imageUrl="/banner_02.jpg"
            />

            <FeaturesGrid />
            <HeroCTA
                buttonLink="/contact"
                buttonText="Get Started Today"
                headline="Bridging You to Better Healthcare"
                subheadline="Find trusted clinics, book appointments instantly, and connect with verified doctors — all in one place."
            />

            <FAQSection
                title="Frequently Asked Questions"
                subtitle="Everything you need to know about MediBridge"
                faqs={[
                    {
                        question: "What services do you offer?",
                        answer: "We connect patients with trusted clinics, verified doctors, and provide telehealth appointment booking services.",
                    },
                    {
                        question: "Is MediBridge available in my city?",
                        answer: "MediBridge is expanding rapidly. You can check available locations during the signup process or on the Clinics page.",
                    },
                    {
                        question: "How can I book an appointment?",
                        answer: "Simply browse available doctors or clinics, choose your preferred slot, and confirm the appointment — it's that easy.",
                    },
                    {
                        question: "Is there a mobile app available?",
                        answer: "Yes! Our iOS and Android apps are launching soon for a seamless on-the-go experience.",
                    },
                    {
                        question: "Are your doctors verified?",
                        answer: "All professionals on MediBridge go through a thorough verification process, ensuring you get safe and reliable care.",
                    },
                    {
                        question: "How much does it cost to use MediBridge?",
                        answer: "We offer both free and premium plans. Booking consultations may incur charges depending on the provider.",
                    },
                ]}
            />

        </div>
    )
}

export default Services