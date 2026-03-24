import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiHeart } from "react-icons/fi";
import { personalInfo } from "../data/resumeData";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold gradient-text">MK.</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              © {new Date().getFullYear()}
            </span>
          </div>

          {/* Made with love */}
          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
            Crafted with <FiHeart className="text-red-500" size={14} /> by Manya Kedia
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {[
              { icon: FaGithub, href: personalInfo.github, label: "GitHub" },
              { icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
              { icon: SiLeetcode, href: personalInfo.leetcode, label: "LeetCode" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-gray-400 hover:text-[#6c63ff] transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
