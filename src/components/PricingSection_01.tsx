import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
    {
        name: "Basic Care",
        price: "$19/mo",
        features: [
            "Book appointments with local clinics",
            "Email support",
            "Single user access",
        ],
        highlighted: false,
    },
    {
        name: "Advanced Care",
        price: "$49/mo",
        features: [
            "Access to top-rated specialists",
            "Priority booking support",
            "Up to 5 family members",
        ],
        highlighted: true,
    },
    {
        name: "Enterprise Health",
        price: "$99/mo",
        features: [
            "Dedicated healthcare manager",
            "Custom health reports",
            "Unlimited users & staff access",
        ],
        highlighted: false,
    },
];

export default function PricingTable() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-24">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">
                Choose Your Plan
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {plans.map((plan, i) => (
                    <motion.div
                        key={plan.name}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                    >
                        <Card
                            className={`flex flex-col justify-between h-full shadow-lg ${plan.highlighted
                                ? "border-primary bg-muted/40 dark:bg-muted/10"
                                : "border-muted"
                                }`}
                        >
                            <CardHeader className="text-center space-y-2">
                                <CardTitle className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                                    {plan.name}
                                </CardTitle>
                                <div className="text-3xl font-bold text-primary">{plan.price}</div>
                            </CardHeader>
                            <CardContent className="flex-1 flex flex-col justify-between px-6 pb-6">
                                <ul className="space-y-3 mb-6">
                                    {plan.features.map((feature, index) => (
                                        <li
                                            key={index}
                                            className="flex items-center gap-2 text-gray-700 dark:text-gray-300"
                                        >
                                            <Check className="w-4 h-4 text-green-500" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button className="w-full" variant={plan.highlighted ? "default" : "outline"}>
                                    Choose Plan
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

