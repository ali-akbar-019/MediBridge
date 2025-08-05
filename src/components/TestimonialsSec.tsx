import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { type ComponentProps } from "react";
import { Link } from "react-router-dom";

const testimonials = [
    {
        id: 1,
        name: "Dr. Ayesha Khan",
        designation: "General Physician",
        company: "HealthyLife Clinic",
        testimonial:
            "MediBridge has revolutionized how I manage my clinic. Appointment scheduling is now seamless and organized.",
        avatar: "https://randomuser.me/api/portraits/women/50.jpg",
    },
    {
        id: 2,
        name: "Bilal Ahmed",
        designation: "Patient",
        company: "Lahore, PK",
        testimonial:
            "A user-friendly platform that helps my staff reduce paperwork and lets me focus on children’s care.",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
        id: 3,
        name: "Dr. Sana Malik",
        designation: "Pediatrician",
        company: "CareKids Hospital",
        testimonial:

            "Finding a verified doctor used to be a challenge. MediBridge helped me connect with the right specialist in minutes. " +
            "The reminders, follow-ups, and simple booking process made the whole experience stress-free. It’s a brilliant solution for patients who want quick, reliable, and trustworthy healthcare access."
        ,
        avatar: "https://randomuser.me/api/portraits/women/60.jpg",
    },
    {
        id: 4,
        name: "Zara Iqbal",
        designation: "Telehealth Consultant",
        company: "RemoteCare Hub",
        testimonial:
            "The teleconsultation system works flawlessly. I can now attend to patients in remote areas efficiently.",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
        id: 5,
        name: "Hamza Raza",
        designation: "Patient",
        company: "Karachi, PK",
        testimonial:
            "Booking a consultation is super fast and the interface is really clean. Highly recommended!",
        avatar: "https://randomuser.me/api/portraits/men/42.jpg",
    },
    {
        id: 6,
        name: "Dr. Imran Qureshi",
        designation: "Dermatologist",
        company: "SkinTech Clinic",
        testimonial:
            "An excellent tool for busy clinics. Everything from bookings to reminders is managed beautifully.",
        avatar: "https://randomuser.me/api/portraits/men/51.jpg",
    },
];


const Testimonial02 = () => (
    <div className="min-h-screen flex justify-center items-center py-12 px-6">
        <div>
            <h2 className="mb-14 text-5xl md:text-6xl font-bold text-center tracking-tight">
                Testimonials
            </h2>
            <div className="max-w-screen-xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-8">
                {testimonials.map((testimonial) => (
                    <div
                        key={testimonial.id}
                        className="mb-8 rounded-xl p-6 break-inside-avoid shadow-[0px_0px_16px_0px_rgba(0,_0,_0,_0.1)]"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarFallback className="text-xl font-medium bg-primary text-primary-foreground">
                                        {testimonial.name.charAt(0)}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="text-lg font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">
                                        {testimonial.designation}
                                    </p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" asChild>
                                <Link to="#" target="_blank">
                                    <TwitterLogo className="w-4 h-4" />
                                </Link>
                            </Button>
                        </div>
                        <p className="mt-5 text-[17px]">{testimonial.testimonial}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const TwitterLogo = (props: ComponentProps<"svg">) => (
    <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <title>X</title>
        <path
            fill="currentColor"
            d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
        />
    </svg>
);

export default Testimonial02;
