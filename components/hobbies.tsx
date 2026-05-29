"use client";

export default function Hobbies() {
  return (
    <section id="hobbies" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{color:"#0ea5e9"}}>Interests</span>
          <h2 className="text-4xl font-bold text-white">Hobbies & Interests</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
    <div key={0} style={{background:"var(--color-card-bg)"}} className="group p-6 rounded-2xl border border-white/10 hover:border-primary/40 transition-all hover:-translate-y-1">
      <span className="text-3xl mb-4 block">✨</span>
      <h3 className="text-lg font-bold text-white mb-2">Playing Cricket</h3>
      
    </div>

    <div key={1} style={{background:"var(--color-card-bg)"}} className="group p-6 rounded-2xl border border-white/10 hover:border-primary/40 transition-all hover:-translate-y-1">
      <span className="text-3xl mb-4 block">✨</span>
      <h3 className="text-lg font-bold text-white mb-2">Long Journey</h3>
      
    </div>

    <div key={2} style={{background:"var(--color-card-bg)"}} className="group p-6 rounded-2xl border border-white/10 hover:border-primary/40 transition-all hover:-translate-y-1">
      <span className="text-3xl mb-4 block">✨</span>
      <h3 className="text-lg font-bold text-white mb-2">Adda</h3>
      
    </div>

    <div key={3} style={{background:"var(--color-card-bg)"}} className="group p-6 rounded-2xl border border-white/10 hover:border-primary/40 transition-all hover:-translate-y-1">
      <span className="text-3xl mb-4 block">✨</span>
      <h3 className="text-lg font-bold text-white mb-2">Listening Song</h3>
      
    </div>
        </div>
      </div>
    </section>
  );
}