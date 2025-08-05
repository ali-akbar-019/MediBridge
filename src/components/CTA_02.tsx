import { Link } from "react-router-dom";

export default function CTA_02() {
    return (
        <section className="w-full bg-gray-800 py-12 md:py-24 lg:py-32">
            <div className="container grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
                <div className="space-y-4">
                    <h2 className="text-3xl font-bold tracking-tighter text-primary-foreground md:text-4xl/tight">
                        Connect with Trusted Clinics & Doctors Near You
                    </h2>
                    <p className="max-w-[600px] text-primary-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        MediBridge helps you find verified healthcare providers, book appointments instantly, and access telehealth services — all in one place.
                    </p>
                    <Link
                        to="/contact"
                        className="inline-flex h-10 items-center justify-center rounded-md bg-primary-foreground px-8 text-sm font-medium text-primary shadow transition-colors hover:bg-primary-foreground/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                    >
                        Book an Appointment
                    </Link>
                </div>
                <img
                    src="/banner_05.jpg"
                    width="550"
                    height="400"
                    alt="Doctor Consultation"
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full"
                />
            </div>
        </section>
    );
}
