import { motion } from "framer-motion";
import { FiArrowRight, FiClock, FiTag } from "react-icons/fi";
import blogData from "../data/blogData";
import SectionReveal from "./SectionReveal";

export default function Blogs() {
  return (
    <section id="blogs" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Latest <span className="gradient-text">Blogs</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Thoughts on tech, development, and everything I'm learning along the way.
            </p>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogData.map((blog, index) => (
            <SectionReveal key={blog.id} delay={index * 0.06}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group h-full flex flex-col rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Category color strip */}
                <div className="h-1 bg-gradient-to-r from-[#6c63ff] to-[#e942f5]" />

                <div className="p-6 flex flex-col flex-1">
                  {/* Meta info */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6c63ff] bg-[#6c63ff]/10 px-2.5 py-1 rounded-full">
                      <FiTag size={10} />
                      {blog.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <FiClock size={10} />
                      {blog.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-[#6c63ff] transition-colors leading-snug">
                    {blog.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex-1">
                    {blog.description}
                  </p>

                  {/* Read more link */}
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#6c63ff] hover:gap-3 transition-all duration-200 group/link"
                    >
                      Read More
                      <FiArrowRight className="transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </div>
              </motion.article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
