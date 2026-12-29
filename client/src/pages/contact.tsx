import ContactForm from "@/components/contact/contact-form";
import PageHeader from "@/components/layout/page-header";

const CONTACT_METHODS = [
  {
    icon: "fa-envelope",
    color: "text-blue-400",
    bg: "bg-blue-500/20 border-blue-500/30",
    label: "Email",
    value: "bhargav24115@iiitd.ac.in",
  },
  {
    icon: "fa-phone-alt",
    color: "text-cyan-400",
    bg: "bg-cyan-500/20 border-cyan-500/30",
    label: "Phone",
    value: "+91-7984886473",
  },
  {
    icon: "fa-map-marker-alt",
    color: "text-green-400",
    bg: "bg-green-500/20 border-green-500/30",
    label: "Location",
    value: "New Delhi, India (IIIT Delhi)",
  },
  {
    icon: "fa-clock",
    color: "text-purple-400",
    bg: "bg-purple-500/20 border-purple-500/30",
    label: "Response Time",
    value: "Usually within 24 hours",
  },
];

const SOCIALS = [
  {
    href: "https://github.com/BHARGAV15008",
    icon: "fab fa-github",
    color: "text-slate-300",
    name: "GitHub",
    handle: "@BHARGAV15008",
  },
  {
    href: "https://www.linkedin.com/in/bhargav-jani-77334319b",
    icon: "fab fa-linkedin",
    color: "text-blue-400",
    name: "LinkedIn",
    handle: "/in/bhargav-jani-77334319b",
  },
  {
    href: "mailto:bhargav24115@iiitd.ac.in",
    icon: "fas fa-envelope",
    color: "text-matrix-green",
    name: "Direct Mail",
    handle: "bhargav24115@iiitd.ac.in",
  },
  {
    href: "/resume.pdf",
    icon: "fas fa-download",
    color: "text-warning-orange",
    name: "Resume",
    handle: "Download PDF",
    download: true,
  },
];

const QUICK_STATS = [
  { value: "10+", label: "Security & AI Systems" },
  { value: "50+", label: "Vulns Identified" },
  { value: "4", label: "Internships" },
  { value: "ARES", label: "Research Paper" },
];

const Contact = () => {
  return (
    <section className="py-20 pt-36 relative z-10">
      <div className="container mx-auto px-6">
        <PageHeader
          kicker="Secure Channel"
          title={<>GET IN <span className="text-neon-cyan text-glow-cyan">TOUCH</span></>}
          description="Let's connect and discuss cybersecurity, AI/ML projects, or collaboration opportunities"
        />

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <ContactForm />

          {/* Contact Info & Social */}
          <div className="space-y-6">
            {/* Contact Methods */}
            <div className="card-cyber clip-cyber p-8">
              <h3 className="text-xl font-semibold font-hud tracking-widest mb-6 text-matrix-green text-glow-green">
                <span className="font-mono text-slate-500">$</span> CONTACT_INFO
              </h3>

              <div className="space-y-4">
                {CONTACT_METHODS.map((method) => (
                  <div key={method.label} className="flex items-center space-x-4">
                    <div className={`w-11 h-11 clip-cyber-sm border flex items-center justify-center ${method.bg}`}>
                      <i className={`fas ${method.icon} ${method.color}`}></i>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-slate-500 tracking-widest uppercase">{method.label}</div>
                      <div className="text-slate-200 font-mono text-sm">{method.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="card-cyber clip-cyber p-8">
              <h3 className="text-xl font-semibold font-hud tracking-widest mb-6 text-matrix-green text-glow-green">
                <span className="font-mono text-slate-500">$</span> SOCIAL_LINKS
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target={social.download ? undefined : "_blank"}
                    rel={social.download ? undefined : "noopener noreferrer"}
                    download={social.download}
                    className="flex items-center space-x-3 p-3.5 bg-cyber-darker clip-cyber-sm border border-slate-800 hover:border-matrix-green/60 hover:shadow-[0_0_16px_rgba(0,255,65,0.12)] transition-all group"
                  >
                    <i className={`${social.icon} text-xl ${social.color} group-hover:text-matrix-green transition-colors`}></i>
                    <div className="min-w-0">
                      <div className="font-medium font-hud tracking-wide text-sm">{social.name}</div>
                      <div className="text-[11px] font-mono text-slate-500 truncate">{social.handle}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="card-cyber clip-cyber p-8">
              <h3 className="text-xl font-semibold font-hud tracking-widest mb-6 text-matrix-green text-glow-green">
                <span className="font-mono text-slate-500">$</span> QUICK_STATS
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {QUICK_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 bg-cyber-darker clip-cyber-sm border border-slate-800"
                  >
                    <div className="text-2xl font-bold font-hud text-matrix-green text-glow-green mb-1">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 tracking-wider uppercase">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
