import { CardContent } from "@/components/ui/card";
import type { FC } from "react";

type TeamMember = {
    name: string;
    title: string;
    bio: string;
    imageUrl: string;
};

const team: TeamMember[] = [
    {
        name: "Amina Rehman",
        title: "CEO & Founder",
        bio: "Visionary leader driving sustainable tech solutions for global impact.",
        imageUrl: "banner_02.jpg", // Unsplash random
    },
    {
        name: "Omar Khalid",
        title: "CTO",
        bio: "Architecting innovative digital infrastructure with a user-first mindset.",
        imageUrl: "banner_01.jpg", // Unsplash random
    },
    {
        name: "Sara Iqbal",
        title: "Marketing Lead",
        bio: "Connecting brands with people through creativity and empathy.",
        imageUrl: "banner_03.jpg", // Unsplash random
    },
    {
        name: "Zain Ali",
        title: "Head of Product",
        bio: "Crafting intuitive experiences that solve real-world problems.",
        imageUrl: "banner_05.jpg", // Unsplash random
    },
];


const TeamGrid: FC = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
                Meet Our Team
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {team.map(({ name, title, bio, imageUrl }) => (
                    <div
                        key={name}
                        className="bg-card rounded-xl overflow-hidden shadow-sm transition-transform duration-300 hover:scale-[1.03] hover:shadow-lg"
                    >
                        <img
                            src={imageUrl}
                            alt={name}
                            className="w-full h-48 object-cover"
                            loading="lazy"
                        />
                        <CardContent className="p-4 text-center text-muted-foreground">
                            <h3 className="text-xl font-semibold">{name}</h3>
                            <p className="text-sm text-primary mb-2">{title}</p>
                            <p className="text-sm">{bio}</p>
                        </CardContent>
                    </div>

                ))}
            </div>
        </section>
    );
};

export default TeamGrid;

