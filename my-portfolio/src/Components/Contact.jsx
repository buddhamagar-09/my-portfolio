import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaLocationDot,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaInstagram,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

function Contact() {
  const contactInfo = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: "magarbuddha431@gmail.com",
      link: "mailto:magarbuddha431@gmail.com",
    },
    {
      icon: FaLocationDot,
      label: "Location",
      value: "Nepal",
      link: null,
    },
  ];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    const formData = new FormData(e.target);

    formData.append("access_key", "aed4b69b-8463-48e7-8e87-c6561029aaec");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });

        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }

    setLoading(false);
  };

  const socials = [
    {
      icon: FaGithub,
      link: "https://github.com/buddhamagar-09",
      label: "GitHub",
    },
    {
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/buddha-magar-061115442/",
      label: "LinkedIn",
    },
    {
      icon: FaInstagram,
      link: "https://www.instagram.com/buddha_magar09/",
      label: "Instagram",
    },
  ];

  return (
    <section
      id="contact"
      className="relative bg-transparent text-body py-14 overflow-hidden"
    >
      {/* Background Decoration removed (no glow effects) */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-px bg-accent" />
            <p className="text-accent font-semibold uppercase tracking-widest text-sm">
              Contact
            </p>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Let's build something
            <span className="block text-accent">great together.</span>
          </h2>

          <p className="text-muted text-lg leading-8 mt-6 max-w-2xl">
            Have a project idea, collaboration opportunity, or just want to
            connect? Feel free to reach out anytime.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <p className="text-subtle leading-8 mb-10">
              I'm always interested in discussing new ideas, web development
              projects, collaborations, and opportunities to learn and grow.
            </p>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                const content = (
                  <>
                    <div className="w-12 h-12 rounded-xl bg-chip text-accent flex items-center justify-center shrink-0">
                      <Icon aria-hidden="true" className="text-lg" />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm text-muted mb-1">
                        {item.label}
                      </p>
                      <p className="font-medium text-emphasis">{item.value}</p>
                    </div>

                    {item.link && (
                      <FaArrowUpRightFromSquare aria-hidden="true" className="text-muted text-sm group-hover:text-accent transition-colors" />
                    )}
                  </>
                );

                return item.link ? (
                  <motion.a
                    key={item.label}
                    href={item.link}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                    className="group flex items-center gap-4 p-5 bg-surface border border-line rounded-2xl hover:border-accent transition-colors"
                  >
                    {content}
                  </motion.a>
                ) : (
                  <motion.div
                    key={item.label}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-4 p-5 bg-surface border border-line rounded-2xl hover:border-accent transition-colors"
                  >
                    {content}
                  </motion.div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <p className="text-sm font-medium text-subtle mb-4">
                Find me online
              </p>

              <div className="flex gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;

                  return (
                    <motion.a
                      key={social.label}
                      href={social.link}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ y: -5, scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-xl border border-line bg-surface flex items-center justify-center text-muted hover:bg-accent hover:text-on-accent hover:border-accent transition-colors shadow-sm"
                      aria-label={social.label}
                    >
                      <Icon aria-hidden="true" className="text-lg" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Side Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="bg-surface border border-line rounded-2xl p-7 md:p-10 shadow-lg shadow-black/5">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-body">
                  Send me a message
                </h3>
                <p className="text-muted mt-2">
                  Fill out the form and I'll get back to you as soon as
                  possible.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-secondary mb-2"
                    >
                      Your Name
                    </label>

                    <input
                      id="name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-ink border border-line-strong rounded-xl px-4 py-3.5 text-body placeholder:text-muted outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-secondary mb-2"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-ink border border-line-strong rounded-xl px-4 py-3.5 text-body placeholder:text-muted outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition-all"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="mt-5">
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-secondary mb-2"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className="w-full bg-ink border border-line-strong rounded-xl px-4 py-3.5 text-body placeholder:text-muted outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition-all"
                  />
                </div>

                {/* Message */}
                <div className="mt-5">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-secondary mb-2"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    rows="5"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or idea..."
                    className="w-full bg-ink border border-line-strong rounded-xl px-4 py-3.5 text-body placeholder:text-muted outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition-all resize-none"
                  />
                </div>

                {status === "success" && (
                  <p role="status" className="mt-5 text-success font-medium">
                    Message sent successfully! I'll get back to you soon.
                  </p>
                )}

                {status === "error" && (
                  <p role="alert" className="mt-5 text-danger font-medium">
                    Something went wrong. Please try again.
                  </p>
                )}

                {/* Button */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  aria-busy={loading}
                  whileHover={loading ? undefined : { scale: 1.02 }}
                  whileTap={loading ? undefined : { scale: 0.98 }}
                  className="mt-7 inline-flex items-center justify-center gap-3 bg-accent text-on-accent px-7 py-3.5 rounded-xl font-semibold hover:bg-accent-hover transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Send Message"}
                  <FaPaperPlane aria-hidden="true" className="text-sm" />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
