"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Github, Linkedin } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import SplitText from "@/components/ui/SplitText";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-12 max-w-5xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
          <span className="text-xs uppercase tracking-widest text-zinc-600 font-space mb-2 block">
          Connect
        </span>
        <h2 className="text-3xl font-semibold font-archivo text-white tracking-tight">
          <SplitText text="Get in Touch" />
        </h2>
        <p className="text-sm font-space text-zinc-500 mt-2 max-w-md">
          Open to internships, SDE roles, and research collaborations.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-4"
        >
          <input
            type="text"
            placeholder="Name"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-sm font-space text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors"
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-sm font-space text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors"
          />
          <textarea
            placeholder="Message"
            required
            rows={4}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-sm font-space text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors resize-none"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full px-4 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-space font-medium transition-colors disabled:opacity-50 cursor-pointer"
          >
            {status === "sending" ? "Sending..." : status === "sent" ? "Sent ✓" : "Send Message"}
          </button>
          {status === "error" && (
            <p className="text-xs text-red-400 font-space">Something went wrong. Try again.</p>
          )}
        </motion.form>

        {/* Direct links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col gap-4"
        >
          {[
            { icon: Mail, label: "yeadhukrishna.p@gmail.com", href: "mailto:yeadhukrishna.p@gmail.com" },
            { icon: Github, label: "github.com/yaadhuu", href: "https://github.com/yaadhuu" },
            { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/yadhu-krishna-6424972bb/" },
          ].map(({ icon: Icon, label, href }) => (
            <MagneticButton key={label} as="a" href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="block w-full">
              <div className="group flex items-center gap-3 px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition-all">
                <Icon size={16} className="text-zinc-500 group-hover:text-white transition-colors shrink-0" />
                <span className="text-sm font-space text-zinc-400 group-hover:text-white transition-colors">{label}</span>
                <ArrowUpRight size={12} className="ml-auto text-zinc-700 group-hover:text-zinc-400 transition-colors" />
              </div>
            </MagneticButton>
          ))}

          <MagneticButton as="a" href="/YeadhuKrishna_Resume.pdf" className="block w-full mt-2">
            <div className="group flex items-center gap-3 px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-600 transition-all">
              <span className="text-sm font-space text-zinc-400 group-hover:text-white transition-colors">Download Resume</span>
              <ArrowUpRight size={12} className="ml-auto text-zinc-700 group-hover:text-zinc-400 transition-colors" />
            </div>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
