import { Card, CardContent } from "@/components/ui/card";
import ContactForm from "@/components/contact/contact-form";

const Contact = () => {
  return (
    <section className="py-20 pt-32 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-matrix-green font-mono">$</span> Get In Touch
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Let's connect and discuss cybersecurity, AI/ML projects, or collaboration opportunities
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <ContactForm />

          {/* Contact Info & Social */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-matrix-green">Contact Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-envelope text-blue-400"></i>
                    </div>
                    <div>
                      <div className="font-medium">Email</div>
                      <div className="text-slate-400">alex.chen@cybersec.dev</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-map-marker-alt text-green-400"></i>
                    </div>
                    <div>
                      <div className="font-medium">Location</div>
                      <div className="text-slate-400">San Francisco, CA</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <i className="fas fa-clock text-purple-400"></i>
                    </div>
                    <div>
                      <div className="font-medium">Response Time</div>
                      <div className="text-slate-400">Usually within 24 hours</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-matrix-green">Connect With Me</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 bg-cyber-darker rounded-lg border border-slate-600 hover:border-matrix-green transition-colors group"
                  >
                    <i className="fab fa-github text-2xl text-slate-400 group-hover:text-matrix-green transition-colors"></i>
                    <div>
                      <div className="font-medium">GitHub</div>
                      <div className="text-sm text-slate-400">@alexchen-sec</div>
                    </div>
                  </a>
                  
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 bg-cyber-darker rounded-lg border border-slate-600 hover:border-matrix-green transition-colors group"
                  >
                    <i className="fab fa-linkedin text-2xl text-blue-400 group-hover:text-matrix-green transition-colors"></i>
                    <div>
                      <div className="font-medium">LinkedIn</div>
                      <div className="text-sm text-slate-400">/in/alexchen</div>
                    </div>
                  </a>
                  
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 bg-cyber-darker rounded-lg border border-slate-600 hover:border-matrix-green transition-colors group"
                  >
                    <i className="fab fa-twitter text-2xl text-cyan-400 group-hover:text-matrix-green transition-colors"></i>
                    <div>
                      <div className="font-medium">Twitter</div>
                      <div className="text-sm text-slate-400">@alexsec_</div>
                    </div>
                  </a>
                  
                  <a 
                    href="/resume.pdf" 
                    download
                    className="flex items-center space-x-3 p-4 bg-cyber-darker rounded-lg border border-slate-600 hover:border-matrix-green transition-colors group"
                  >
                    <i className="fas fa-download text-2xl text-warning-orange group-hover:text-matrix-green transition-colors"></i>
                    <div>
                      <div className="font-medium">Resume</div>
                      <div className="text-sm text-slate-400">Download PDF</div>
                    </div>
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-matrix-green">Quick Stats</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-cyber-darker rounded-lg border border-slate-600">
                    <div className="text-3xl font-bold text-matrix-green mb-1">150+</div>
                    <div className="text-sm text-slate-400">Projects</div>
                  </div>
                  <div className="text-center p-4 bg-cyber-darker rounded-lg border border-slate-600">
                    <div className="text-3xl font-bold text-matrix-green mb-1">50+</div>
                    <div className="text-sm text-slate-400">CTF Solves</div>
                  </div>
                  <div className="text-center p-4 bg-cyber-darker rounded-lg border border-slate-600">
                    <div className="text-3xl font-bold text-matrix-green mb-1">5</div>
                    <div className="text-sm text-slate-400">Years Experience</div>
                  </div>
                  <div className="text-center p-4 bg-cyber-darker rounded-lg border border-slate-600">
                    <div className="text-3xl font-bold text-matrix-green mb-1">98%</div>
                    <div className="text-sm text-slate-400">Success Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
