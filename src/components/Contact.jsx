import { motion } from "framer-motion";
import { Mail, Phone, Send } from "lucide-react";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const text = `*Contact Request (Kanniyakumari One)*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Message:* ${message}`;
    window.open(`https://wa.me/917358847752?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-14 sm:py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          
          {/* Left Column: Direct Contact Bento Cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-4 sm:gap-5"
          >
            <div className="bento-card p-7 sm:p-9 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="text-xs font-mono-tech uppercase tracking-widest text-emerald-400">
                  Contact
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Get in touch with the Founder.
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  For district partnerships, business collaborations, press inquiries, or platform feedback.
                </p>
              </div>
            </div>

            <a
              href="tel:+917358847752"
              className="bento-card p-5 sm:p-6 flex items-center gap-4 group"
            >
              <div className="w-11 h-11 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                <Phone size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-mono-tech uppercase tracking-wider text-zinc-400">
                  Phone
                </p>
                <p className="text-base sm:text-lg font-semibold text-white mt-0.5 truncate">
                  +91 73588 47752
                </p>
              </div>
            </a>

            <a
              href="mailto:kanniyakumarione@gmail.com"
              className="bento-card p-5 sm:p-6 flex items-center gap-4 group"
            >
              <div className="w-11 h-11 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                <Mail size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-mono-tech uppercase tracking-wider text-zinc-400">
                  Email
                </p>
                <p className="text-sm sm:text-base font-semibold text-white mt-0.5 whitespace-nowrap overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  kanniyakumarione@gmail.com
                </p>
              </div>
            </a>
          </motion.div>

          {/* Right Column: Clean Modern Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 bento-card p-7 sm:p-10"
          >
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-400 block">
                  Your Name
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Full Name"
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#050506] border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/40 transition-colors text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-400 block">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#050506] border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/40 transition-colors text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-400 block">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  placeholder="How can we help?"
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#050506] border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/40 transition-colors text-sm resize-none"
                />
              </div>

              <button type="submit" className="btn-modern-solid w-full py-3.5 px-4 text-sm whitespace-nowrap">
                <Send size={15} className="shrink-0" />
                <span className="truncate">Send Message via WhatsApp</span>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
