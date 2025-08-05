import AboutSectionOne from "@/components/AboutSeciton_01"
import HeroCTA from "@/components/CTA_10"
import HeroSectionSeven from "@/components/HeroSection_07"
import TeamGrid from "@/components/TeamSection_01"

const About = () => {
    return (
        <div className="grainy-light min-h-screen">
            <AboutSectionOne
                buttonLink="/contact"
                buttonText="Contact Us"
                imageUrl="/banner_06.jpg"
                title="Who We Are"
                description="At MediBridge, we’re dedicated to making healthcare accessible, trusted, and seamless. Our mission is to connect patients with verified clinics, licensed doctors, and telehealth services through a modern, user-friendly platform. Backed by a team of healthcare professionals and tech innovators, MediBridge is transforming the way people experience care—securely, conveniently, and with confidence."
            />

            {/* Mission & Vision */}
            <HeroSectionSeven
                sectionTitle="Explore MediBridge"
                sectionSubtitle="Learn more about who we are and what drives us"
                tabs={[
                    {
                        id: "our-mission",
                        label: "Our Mission",
                        title: "Empowering Accessible Healthcare",
                        description:
                            "We aim to bridge the gap between patients and trusted clinics by providing seamless access to high-quality medical services.",
                        imageUrl: "/banner_01.jpg",
                        buttonText: "Read More",
                        buttonLink: "/about#mission",
                    },
                    {
                        id: "our-team",
                        label: "Our Team",
                        title: "Led by Experts, Driven by Care",
                        description:
                            "Our diverse team of healthcare professionals and tech innovators work together to ensure a secure and efficient healthcare journey.",
                        imageUrl: "/banner_07.jpg", // Replace with your local or CDN image
                        buttonText: "Meet the Team",
                        buttonLink: "/about#team",
                    },
                    {
                        id: "our-values",
                        label: "Our Values",
                        title: "Integrity, Innovation, Impact",
                        description:
                            "We operate with compassion, transparency, and a relentless drive to improve the patient experience through digital transformation.",
                        imageUrl: "/banner_08.jpg", // Replace with your local or CDN image
                        buttonText: "Our Core Beliefs",
                        buttonLink: "/about#values",
                    },
                ]}
            />

            <TeamGrid />
            <HeroCTA
                buttonLink="/contact"
                buttonText="Get in Touch"
                headline="Committed to Transforming Healthcare Access"
                subheadline="At MediBridge, we connect patients with trusted clinics, telehealth services, and care providers to ensure seamless and secure healthcare experiences."
            />

        </div>
    )
}

export default About