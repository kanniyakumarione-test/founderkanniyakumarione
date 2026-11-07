import { motion } from "framer-motion";
import { Mail, Phone, Send, MessageSquareText, ShieldAlert } from "lucide-react";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const text = `*Executive Contact Request (Kanniyakumari One)*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Message:* ${message}`;
    window.open(`https://wa.me/917358847752?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-10"
          >
            <div className="space-y-4">
              <div className="executive-pill">
                Direct Communication
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Connect Directly With the Founder.
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Whether exploring strategic district collaborations, municipal partnerships, press queries, or platform feedback — reach out directly.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <a
                href="tel:+917358847752"
                className="titan-card p-4 sm:p-6 flex items-center gap-4 sm:gap-5 group block hover:border-sky-400/40 transition-colors"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 group-hover:scale-105 transition-transform">
                  <Phone size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider mono-accent">
                    Phone
                  </p>
                  <p className="text-base sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors mt-0.5 truncate">
                    +91 73588 47752
                  </p>
                </div>
              </a>

              <a
                href="mailto:kanniyakumarione@gmail.com"
                className="titan-card p-4 sm:p-6 flex items-center gap-4 sm:gap-5 group block hover:border-sky-400/40 transition-colors"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 group-hover:scale-105 transition-transform">
                  <Mail size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider mono-accent">
                    Email
                  </p>
                  <p className="text-sm sm:text-lg font-bold text-white group-hover:text-sky-300 transition-colors mt-0.5 whitespace-nowrap overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    kanniyakumarione@gmail.com
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* High-Tech Executive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 titan-card p-8 sm:p-12 relative"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white">Send a Message</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider mono-accent">
                  Full Name / Organization
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. John Doe / Municipal Authority"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-sky-400 transition-all font-medium text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider mono-accent">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="your.email@domain.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-sky-400 transition-all font-medium text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider mono-accent">
                  Message Details
                </label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  placeholder="Share details regarding your inquiry, partnership proposal, or feedback..."
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-sky-400 transition-all font-medium text-sm resize-none"
                />
              </div>

              <button type="submit" className="btn-executive-primary w-full py-3.5 sm:py-4 px-4 text-sm sm:text-base whitespace-nowrap">
                <Send size={16} className="shrink-0" />
                <span className="truncate">Send Message via WhatsApp</span>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
