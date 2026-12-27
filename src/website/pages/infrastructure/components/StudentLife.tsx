import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Car,
  Coffee,
  GraduationCap,
  HeartPulse,
  LifeBuoy,
  MessageCircleHeart,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { recreationActivities } from "../data";
import SectionHeading from "./SectionHeading";

interface SupportFacility {
  icon: LucideIcon;
  title: string;
  description: string;
  link?: { to: string; label: string };
}

const supportFacilities: SupportFacility[] = [
  {
    icon: HeartPulse,
    title: "Infirmary: LBEF Sanjeevani",
    description:
      "First aid and a quiet bed for anyone who falls unwell during the day, plus Wellness Wednesday for mental well-being.",
    link: { to: "/lbef-sanjeevani", label: "Visit LBEF Sanjeevani" },
  },
  {
    icon: MessageCircleHeart,
    title: "Counselling rooms",
    description:
      "Private rooms for academic guidance and personal counselling.",
  },
  {
    icon: LifeBuoy,
    title: "Student Support Department",
    description:
      "One desk for enrolment, documentation and the questions that come up mid-semester.",
  },
  {
    icon: Briefcase,
    title: "Training and Placement Cell",
    description:
      "Internships, employability training and the industry contacts behind them.",
  },
  {
    icon: GraduationCap,
    title: "Alumni Cell",
    description:
      "Keeps graduates in the room — mentoring, referrals and networking.",
  },
  {
    icon: Coffee,
    title: "Café and canteen",
    description:
      "Two places to eat, and the ones where most of the group projects start.",
  },
];

const StudentLife = () => {
  return (
    <section className="mb-20 md:mb-28">
      <SectionHeading
        eyebrow="Student life"
        title="The parts of campus that aren't a"
        highlightedText="classroom"
        subtitle="Health, counselling, careers and recreation run alongside teaching — not as an afterthought to it."
      />

      <div className="grid gap-3 mb-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-4">
        {supportFacilities.map((facility, index) => {
          const Icon = facility.icon;

          return (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
              className="relative p-6 transition-all duration-300 bg-white shadow-sm group rounded-2xl ring-1 ring-gray-100 hover:-translate-y-1 hover:shadow-lg hover:ring-blue-100"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 mb-4 text-blue-600 transition-colors rounded-xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="font-semibold text-[#0B1220]">{facility.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                {facility.description}
              </p>
              {facility.link && (
                <Link
                  to={facility.link.to}
                  className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-blue-600 after:absolute after:inset-0 after:rounded-2xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-blue-600"
                >
                  {facility.link.label}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-5 md:gap-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="p-6 text-white shadow-lg md:col-span-3 bg-linear-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-blue-600/20"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center rounded-xl size-11 bg-white/15">
              <Trophy className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold">Recreation, indoor and out</h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/80">
            Five activities run across the campus between classes and after
            them.
          </p>
          <div className="flex flex-wrap gap-2 mt-5">
            {recreationActivities.map((activity) => (
              <span
                key={activity}
                className="px-3 py-1.5 text-sm font-medium border rounded-full border-white/25 bg-white/10"
              >
                {activity}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="p-6 bg-white shadow-sm md:col-span-2 rounded-2xl ring-1 ring-gray-100"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center text-blue-600 rounded-xl size-11 bg-blue-50">
              <Car className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold text-[#0B1220]">Parking</h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            Laligurans, Sunkhari and Danphe each have parking on site, so
            arriving by vehicle does not mean circling the neighbourhood.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default StudentLife;
