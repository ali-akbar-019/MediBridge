import { Badge } from "@/components/ui/badge";

const contactHours = [
  { day: "Monday", hours: "9:00 AM – 5:00 PM" },
  { day: "Tuesday", hours: "9:00 AM – 5:00 PM" },
  { day: "Wednesday", hours: "9:00 AM – 5:00 PM" },
  { day: "Thursday", hours: "9:00 AM – 5:00 PM" },
  { day: "Friday", hours: "9:00 AM – 4:00 PM" },
  { day: "Saturday", hours: "10:00 AM – 2:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export default function ContactHours() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-zinc-800 dark:text-white">Our Contact Hours</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm">
          We're available throughout the week to assist you.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {contactHours.map(({ day, hours }) => (
          <div
            key={day}
            className="group rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <span className="text-zinc-700 dark:text-white font-medium text-sm sm:text-base">
                {day}
              </span>
              <Badge
                variant={hours === "Closed" ? "destructive" : "secondary"}
                className="text-xs sm:text-sm"
              >
                {hours}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
