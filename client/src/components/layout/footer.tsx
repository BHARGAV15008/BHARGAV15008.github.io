import { Link } from "wouter";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-slate-800 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-r from-matrix-green to-neon-cyan rounded-lg flex items-center justify-center">
              <i className="fas fa-terminal text-cyber-dark text-sm font-bold"></i>
            </div>
            <span className="font-mono font-semibold text-lg text-matrix-green">AC_SEC</span>
          </Link>
          
          <div className="text-center text-slate-400">
            <p>&copy; 2024 Alex Chen. All rights reserved.</p>
            <p className="text-sm mt-1">Built with React, Express, and TailwindCSS</p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-matrix-green transition-colors"
            >
              <i className="fab fa-github text-lg"></i>
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-matrix-green transition-colors"
            >
              <i className="fab fa-linkedin text-lg"></i>
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-matrix-green transition-colors"
            >
              <i className="fab fa-twitter text-lg"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
