import CTA_02 from "@/components/CTA_02"
import HeroSectionThree from "@/components/HeroSection_03"
import Testimonial02 from "@/components/TestimonialsSec"

const Testimonials = () => {
    return (
        <div className="grainy-light min-h-screen">
            <HeroSectionThree
                buttonLink="/contact"
                buttonText="Share Your Story"
                title="Hear from Our Happy Patients"
                description="Discover how MediBridge has made healthcare more accessible and efficient for people across the region. Real stories from real patients."
                imageUrl="/banner_04.jpg"
            />

            <Testimonial02 />
            <CTA_02 />
        </div>
    )
}

export default Testimonials