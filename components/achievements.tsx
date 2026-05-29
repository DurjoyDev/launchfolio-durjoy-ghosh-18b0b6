"use client";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{color:"#0ea5e9"}}>Recognition</span>
          <h2 className="text-4xl font-bold text-white">Achievements</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
    <div key={0} className="text-center p-8 rounded-2xl border border-white/10 hover:-translate-y-1 transition-transform" style={{background:"var(--color-card-bg)"}}>
      <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl" style={{background:"#0ea5e920"}}>🏆</div>
      <h3 className="text-lg font-bold text-white mb-2">Top 50 in HackTheAI hackathon powered by Green University of Bangladesh</h3>
      <p className="text-xs mb-3" style={{color:"#0ea5e9"}}>2025</p>
      
    </div>

    <div key={1} className="text-center p-8 rounded-2xl border border-white/10 hover:-translate-y-1 transition-transform" style={{background:"var(--color-card-bg)"}}>
      <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl" style={{background:"#0ea5e920"}}>🏆</div>
      <h3 className="text-lg font-bold text-white mb-2">Top 10 in Solvio AI Hackathon powered by Sheba Platform</h3>
      <p className="text-xs mb-3" style={{color:"#0ea5e9"}}>2025</p>
      
    </div>
        </div>
      </div>
    </section>
  );
}