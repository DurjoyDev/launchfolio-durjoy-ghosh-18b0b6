"use client";

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
        <div>
          <p className="text-xl font-bold text-white mb-3">Durjoy Ghosh</p>
          <p className="text-sm text-gray-500 leading-relaxed">Teacher</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white mb-4">Navigation</p>
          <div className="flex flex-col gap-2">
            <a href="#hero" className="text-sm text-gray-500 hover:text-white transition-colors">Hero</a>
            <a href="#about" className="text-sm text-gray-500 hover:text-white transition-colors">About</a>
            <a href="#hobbies" className="text-sm text-gray-500 hover:text-white transition-colors">Hobbies</a>
            <a href="#achievements" className="text-sm text-gray-500 hover:text-white transition-colors">Achievements</a>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-white mb-4">Connect</p>
          <div className="flex flex-col gap-3">
            <a href="https://x.com/Durjoy_22" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"><span>𝕏</span><span>X</span></a>
            <a href="https://www.facebook.com/durjoy.ghosh.56" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"><span>📘</span><span>Facebook</span></a>
            <a href="https://www.linkedin.com/in/durjoy-ghosh-just" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"><span>🔗</span><span>LinkedIn</span></a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-700">© 2026 Durjoy Ghosh</p>
        <p className="text-xs text-gray-700">Built with <span style={{color:"#0ea5e9"}}>LaunchFolio</span></p>
      </div>
    </footer>
  );
}