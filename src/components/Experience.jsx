import { motion } from "framer-motion";
import { FiBriefcase, FiBookOpen } from "react-icons/fi";
import { experience, positions, education } from "../data/resumeData";
import SectionReveal from "./SectionReveal";

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Experience & <span className="gradient-text">Education</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              My journey through academia, leadership, and hands-on development.
            </p>
          </div>
        </SectionReveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience column */}
          <div>
            <SectionReveal>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
                <FiBriefcase className="text-[#6c63ff]" />
                Experience
              </h3>
            </SectionReveal>

            <div className="relative pl-8 border-l-2 border-[#6c63ff]/30 space-y-10">
              {experience.map((exp, index) => (
                <SectionReveal key={index} delay={index * 0.1}>
                  <motion.div
                    className="relative group"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-[calc(2rem+5px)] top-1.5 w-3 h-3 rounded-full bg-[#6c63ff] ring-4 ring-[#6c63ff]/20" />

                    <div className="p-5 rounded-xl bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
                      <span className="text-xs font-medium text-[#6c63ff] bg-[#6c63ff]/10 px-3 py-1 rounded-full">
                        {exp.period}
                      </span>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mt-3">
                        {exp.title}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        {exp.organization}
                      </p>
                      <ul className="space-y-2">
                        {exp.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="text-sm text-gray-600 dark:text-gray-300 flex gap-2"
                          >
                            <span className="text-[#6c63ff] mt-1 shrink-0">▸</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </SectionReveal>
              ))}

              {/* Positions of responsibility */}
              {positions.map((pos, index) => (
                <SectionReveal key={`pos-${index}`} delay={(experience.length + index) * 0.1}>
                  <motion.div
                    className="relative"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="absolute -left-[calc(2rem+5px)] top-1.5 w-3 h-3 rounded-full bg-[#e942f5] ring-4 ring-[#e942f5]/20" />
                    <div className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
                      <span className="text-xs font-medium text-[#e942f5] bg-[#e942f5]/10 px-3 py-1 rounded-full">
                        {pos.period}
                      </span>
                      <h4 className="text-base font-semibold text-gray-900 dark:text-white mt-2">
                        {pos.role}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{pos.org}</p>
                    </div>
                  </motion.div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Education column */}
          <div>
            <SectionReveal>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
                <FiBookOpen className="text-[#6c63ff]" />
                Education
              </h3>
            </SectionReveal>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <SectionReveal key={index} delay={index * 0.15}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 dark:border-gray-700"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {edu.institution}
                        </h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {edu.degree}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#6c63ff] bg-[#6c63ff]/10 px-3 py-1 rounded-full whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6c63ff]">
                      <span className="w-2 h-2 rounded-full bg-[#6c63ff]" />
                      {edu.score}
                    </div>
                  </motion.div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
