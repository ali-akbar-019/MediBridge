import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import type { FC } from "react";

type FAQ = {
    question: string;
    answer: string;
};

interface FAQSectionProps {
    title?: string;
    subtitle?: string;
    faqs?: FAQ[];
}

const defaultFAQs: FAQ[] = [
    {
        question: "What services do you offer?",
        answer: "We provide custom web development, UI/UX design, and performance optimization for modern businesses.",
    },
    {
        question: "How can I contact support?",
        answer: "You can reach our support team via the contact form or email us directly at support@example.com.",
    },
    {
        question: "Do you offer enterprise pricing?",
        answer: "Yes, we offer custom enterprise plans. Please get in touch for a tailored quote.",
    },
];

export const FAQSection: FC<FAQSectionProps> = ({
    title = "Frequently Asked Questions",
    subtitle = "Everything you need to know before getting started.",
    faqs = defaultFAQs,
}) => {
    return (
        <section className="w-full bg-background py-20 px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
                <p className="mt-4 text-muted-foreground text-base md:text-lg">{subtitle}</p>
            </div>

            <Accordion type="multiple" className="max-w-2xl mx-auto space-y-4">
                {faqs.map((faq, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <AccordionItem
                            value={`faq-${index}`}
                            className="rounded-xl border border-border shadow-sm overflow-hidden transition hover:shadow-md"
                        >
                            <AccordionTrigger className="text-left px-6 py-5 text-lg font-medium hover:bg-muted/40 transition-all">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-5 text-muted-foreground text-sm leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    </motion.div>
                ))}
            </Accordion>
        </section>
    );
};
