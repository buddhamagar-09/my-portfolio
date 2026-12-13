import { useState } from "react";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Education", to: "education" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="fixed top-0 left-0 w-full z-50 bg-ink/90 backdrop-blur border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#home"
            aria-label="Buddha Magar — home"
            className="group flex items-center gap-2 cursor-pointer"
          >
            {/* Logo Icon */}
            <div className="relative w-10 h-10 flex items-center justify-center bg-accent rounded-xl transition-all duration-300 group-hover:scale-105 group-hover:bg-accent-hover">
              <span className="text-on-accent font-bold text-lg">&lt;/&gt;</span>
            </div>

            {/* Logo Text */}
            <div className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-tight text-body">
                Buddha
              </span>
              <span className="text-[10px] font-medium tracking-[0.2em] text-accent uppercase mt-1">
                Portfolio
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.to}`}
                className="text-muted hover:text-accent transition-colors duration-300 cursor-pointer text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="https://github.com/buddhamagar-09"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-muted hover:text-body transition-colors"
            >
              <FaGithub aria-hidden="true" size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/buddha-magar-061115442/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-muted hover:text-accent transition-colors"
            >
              <FaLinkedin aria-hidden="true" size={20} />
            </a>

            <a
              href="/BuddhaResume.pdf"
              download
              className="border border-accent text-accent px-5 py-2 rounded-md text-sm font-medium hover:bg-accent hover:text-on-accent transition-all duration-300"
            >
              Download CV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="lg:hidden text-accent text-2xl w-11 h-11 flex items-center justify-center -mr-2"
          >
            {isOpen ? (
              <FaTimes aria-hidden="true" />
            ) : (
              <FaBars aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div id="mobile-menu" className="lg:hidden border-t border-line py-5">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={`#${link.to}`}
                  onClick={() => setIsOpen(false)}
                  className="text-muted hover:text-accent transition-colors cursor-pointer"
                >
                  {link.name}
                </a>
              ))}

              <div className="flex items-center gap-5 pt-3 border-t border-line">
                <a
                  href="https://github.com/buddhamagar-09"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-muted hover:text-body"
                >
                  <FaGithub aria-hidden="true" size={21} />
                </a>

                <a
                  href="https://www.linkedin.com/in/buddha-magar-061115442/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-muted hover:text-accent"
                >
                  <FaLinkedin aria-hidden="true" size={21} />
                </a>

                <a
                  href="/BuddhaResume.pdf"
                  download
                  className="border border-accent text-accent px-4 py-2 rounded-md text-sm hover:bg-accent hover:text-on-accent"
                >
                  Resume
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
