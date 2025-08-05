import { type FC } from "react";
import { BookOpen } from "lucide-react";

const CompanyStoryResponsive: FC = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left: Icon or Image */}
                <div className="flex justify-center md:justify-start">
                    <BookOpen className="w-24 h-24 text-primary" />
                </div>

                {/* Right: Text content */}
                <div>
                    <h2 className="text-4xl font-extrabold mb-6 leading-tight text-gray-800">
                        Our Mission to Bridge Healthcare Gaps
                    </h2>
                    <p className="text-lg leading-relaxed text-muted-foreground max-w-xl">
                        MediBridge was born from a simple belief — that finding the right healthcare
                        should be fast, transparent, and stress-free. From our humble beginnings,
                        we've built a platform that connects patients with trusted clinics, doctors,
                        and telehealth services across the region. We're redefining the patient experience
                        through smart technology, care-driven design, and a commitment to accessible health for all.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default CompanyStoryResponsive;
