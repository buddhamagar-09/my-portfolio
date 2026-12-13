import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  const imagePath = (name) => `${import.meta.env.BASE_URL}${name}`;
  return (
    <section
      id="home"
      className="min-h-screen bg-transparent text-body flex items-center pt-14"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Hi, I'm */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-accent text-lg font-medium mb-4"
            >
              Hi, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="gradient-text text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
            >
              Buddha
            </motion.h1>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-2xl md:text-3xl font-semibold text-secondary mt-4"
            >
              BCA Student &{" "}
              <span className="text-accent">Software Developer</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-muted text-lg leading-8 max-w-xl mt-6 "
            >
              I am passionate about developing practical software solutions and
              solving problems through code. I enjoy working with technologies
              such as Java, JavaScript, React, Laravel, PHP, and MySQL while
              continuously expanding my programming and software development
              skills.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <a
                href="#projects"
                className="flex items-center gap-2 bg-accent text-on-accent px-6 py-3 rounded-md font-semibold cursor-pointer hover:bg-accent-hover transition-colors duration-300"
              >
                View My Projects
                <FaArrowRight aria-hidden="true" size={14} />
              </a>

              <a
                href="#contact"
                className="border border-line-strong text-body px-6 py-3 rounded-md font-semibold cursor-pointer hover:border-accent hover:text-accent transition-colors duration-300"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex items-center gap-6 mt-10"
            >
              {/* GitHub */}
              <motion.a
                href="https://github.com/buddhamagar-09"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                whileHover={{ y: -4, scale: 1.1 }}
                transition={{ duration: 0.2 }}
                className="text-muted hover:text-body transition-colors"
              >
                <FaGithub aria-hidden="true" size={25} />
              </motion.a>

              {/* LinkedIn */}
              <motion.a
                href="https://www.linkedin.com/in/buddha-magar-061115442/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                whileHover={{ y: -4, scale: 1.1 }}
                transition={{ duration: 0.2 }}
                className="text-muted hover:text-accent transition-colors"
              >
                <FaLinkedin aria-hidden="true" size={25} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* RIGHT - Profile Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 sm:w-72 lg:w-[20rem]">
              <img
                src={imagePath("buddha.jpeg")}
                alt="Portrait of Buddha Magar"
                className="w-full aspect-[4/5] object-cover"
              />

              {/* Soft fade into the page background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
