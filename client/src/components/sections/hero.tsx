import { useState, useEffect } from "react";
import { Link } from "wouter";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = "Alex Chen";

  useEffect(() => {
    if (displayText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      setIsTypingComplete(true);
    }
  }, [displayText, fullText]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 z-10">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="text-matrix-green">&gt;</span>
              <span className={`inline-block overflow-hidden whitespace-nowrap ${
                !isTypingComplete ? 'border-r-4 border-matrix-green animate-pulse' : ''
              }`}>
                {displayText}
              </span>
            </h1>
            <div className="font-mono text-xl md:text-2xl text-slate-400 mb-6">
              <span className="text-code-blue">class</span>{" "}
              <span className="text-warning-orange">CyberSecurityExpert</span>
              <span className="text-slate-300">(</span>
              <span className="text-neon-cyan">EthicalHacker</span>
              <span className="text-slate-300">, </span>
              <span className="text-neon-cyan">BugBountyHunter</span>
              <span className="text-slate-300">, </span>
              <span className="text-neon-cyan">AIEngineer</span>
              <span className="text-slate-300">)</span>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed">
            Penetration Tester | Machine Learning Engineer | Data Science Enthusiast
            <br />
            <span className="text-slate-400">Securing systems through ethical hacking and AI-powered solutions</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/projects"
              className="bg-gradient-to-r from-matrix-green to-neon-cyan text-cyber-dark px-8 py-3 rounded-lg font-semibold hover:animate-glow transition-all duration-300 inline-block"
            >
              View Projects
            </Link>
            <Link 
              href="/contact"
              className="border border-matrix-green text-matrix-green px-8 py-3 rounded-lg font-semibold hover:bg-matrix-green hover:text-cyber-dark transition-all duration-300 inline-block"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
