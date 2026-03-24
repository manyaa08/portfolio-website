import { motion } from "framer-motion";
import {
  FiCode,
  FiServer,
  FiDatabase,
  FiCpu,
  FiGitBranch,
  FiLayers,
  FiTerminal,
} from "react-icons/fi";
import { skills, problemSolving } from "../data/resumeData";
import SectionReveal from "./SectionReveal";

// Icon mapping for each skill category
const categoryIcons = {
  Languages: FiTerminal,
  "Web Development": FiCode,
  Backend: FiServer,
  Databases: FiDatabase,
  "ML & Data Science": FiCpu,
  "Tools & Platforms": FiGitBranch,
  Concepts: FiLayers,
};

// Color palette for categories
const categoryColors = [
  { bg: "bg-violet-500/10", text: "text-violet-500", border: "border-violet-500/20" },
  { bg: "bg-blue-500/10", text: "text-blue-500", border: "border-blue-500/20" },
  { bg: "bg-emerald-500/10", text: "text-emerald-500", border: "border-emerald-500/20" },
  { bg: "bg-amber-500/10", text: "text-amber-500", border: "border-amber-500/20" },
  { bg: "bg-rose-500/10", text: "text-rose-500", border: "border-rose-500/20" },
  { bg: "bg-cyan-500/10", text: "text-cyan-500", border: "border-cyan-500/20" },
  { bg: "bg-fuchsia-500/10", text: "text-fuchsia-500", border: "border-fuchsia-500/20" },
];

export default function Skills() {
  const skillEntries = Object.entries(skills);

  return (
    <section id="skills" className="py-20 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Technologies and concepts I work with to build impactful solutions.
            </p>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillEntries.map(([category, items], index) => {
            const Icon = categoryIcons[category] || FiCode;
            const color = categoryColors[index % categoryColors.length];

            return (
              <SectionReveal key={category} delay={index * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="p-5 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300 h-full"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-2 rounded-lg ${color.bg}`}
                    >
                      <Icon className={`${color.text}`} size={20} />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                      {category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.05 }}
                        className={`text-xs px-3 py-1.5 rounded-full border ${color.border} ${color.bg} ${color.text} font-medium cursor-default`}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </SectionReveal>
            );
          })}

          {/* Problem Solving card */}
          <SectionReveal delay={skillEntries.length * 0.08}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="p-5 rounded-xl bg-gradient-to-br from-[#6c63ff] to-[#e942f5] text-white shadow-lg h-full flex flex-col justify-center"
            >
              <div className="text-4xl font-bold mb-2">{problemSolving.count}</div>
              <div className="text-sm font-medium opacity-90">
                {problemSolving.description}
              </div>
              <div className="text-xs mt-2 opacity-75">on {problemSolving.platform}</div>
            </motion.div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
