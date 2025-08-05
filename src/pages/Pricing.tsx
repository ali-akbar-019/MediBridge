import HeroCTA from "@/components/CTA_10"
import PricingTable from "@/components/PricingSection_01"
import TestimonialsThree from "@/components/TestimonialSection_03"

const Pricing = () => {
    return (
        <div className="grainy-light min-h-screen">
            <HeroCTA
                buttonLink="/contact"
                buttonText="Get Custom Plan"
                headline="Affordable Plans for Every Clinic & Patient"
                subheadline="Choose a pricing package that fits your needs — whether you're a solo practitioner, clinic, or healthcare network."
            />

            <PricingTable />
            <TestimonialsThree />
        </div>
    )
}

export default Pricing