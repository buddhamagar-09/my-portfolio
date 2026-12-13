import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaLaravel,
  FaJava,
  FaPython,
} from "react-icons/fa";
import { SiTailwindcss, SiMysql } from "react-icons/si";

const skillGroups = [
  {
    title: "Languages",
    reverse: false,
    duration: "38s",
    items: [
      { name: "HTML", icon: FaHtml5, color: "text-[#E34F26]" },
      { name: "CSS", icon: FaCss3Alt, color: "text-[#1572B6]" },
      { name: "JavaScript", icon: FaJs, color: "text-[#F7DF1E]" },
      { name: "PHP", icon: FaPhp, color: "text-[#777BB4]" },
      { name: "Advanced Java", icon: FaJava, color: "text-[#ED8B00]" },
      { name: "Python", icon: FaPython, color: "text-[#3776AB]" },
    ],
  },
  {
    title: "Tools & Frameworks",
    reverse: true,
    duration: "30s",
    items: [
      { name: "React JS", icon: FaReact, color: "text-[#61DAFB]" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" },
      { name: "Laravel", icon: FaLaravel, color: "text-[#FF2D20]" },
      { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
    ],
  },
];

function SkillCard({ skill }) {
  const Icon = skill.icon;

  return (
    <li className="flex w-[170px] shrink-0 items-center gap-3 border border-line bg-surface px-4 py-3.5 transition-colors hover:border-accent sm:w-[190px]">
      <Icon
        aria-hidden="true"
        className={`${skill.color} shrink-0 text-2xl`}
      />

      <span className="min-w-0 truncate text-sm font-semibold text-body">
        {skill.name}
      </span>
    </li>
  );
}

function Skills() {
  return (
    <section id="skills" className="bg-transparent text-body py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <p className="text-accent font-medium mb-3">Skills</p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Languages &amp; Tools
          </h2>

          <div className="w-16 h-1 bg-accent mt-5" />

          <p className="text-muted max-w-2xl mt-6 text-lg leading-7">
            The languages, frameworks, and tools I use to build my projects and
            bring ideas into working applications.
          </p>
        </motion.div>

        {/* Auto-sliding rows */}
        <div className="space-y-7">
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  {group.title}
                </h3>
                <span className="text-xs font-medium text-muted">
                  {group.items.length}
                </span>
              </div>

              <div
                className={`marquee-viewport -mx-6 overflow-hidden py-1 lg:-mx-8`}
              >
                <div
                  className={`${
                    group.reverse ? "marquee-track-reverse" : "marquee-track"
                  } flex w-max`}
                  style={{ animationDuration: group.duration }}
                >
                  <ul aria-label={group.title} className="flex shrink-0 gap-3 pr-3">
                    {group.items.map((skill) => (
                      <SkillCard key={skill.name} skill={skill} />
                    ))}
                  </ul>
                  <ul
                    aria-hidden="true"
                    className="flex shrink-0 gap-3 pr-3"
                  >
                    {group.items.map((skill) => (
                      <SkillCard key={skill.name} skill={skill} />
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
