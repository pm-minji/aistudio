import { ArrowLeft } from 'lucide-react';

export default function Preview({ onNavigate }: { onNavigate: (view: string) => void }) {
  return (
    <div className="bg-background text-on-surface font-body overflow-x-hidden relative">
      {/* Background Particles Decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[10%] text-primary opacity-40 text-2xl animate-pulse">✨</div>
        <div className="absolute top-[25%] right-[15%] text-tertiary opacity-40 text-xl animate-bounce">♥</div>
        <div className="absolute top-[60%] left-[20%] text-secondary opacity-40 text-3xl animate-pulse">⭐</div>
        <div className="absolute top-[80%] right-[25%] text-primary opacity-40 text-lg animate-bounce">✨</div>
      </div>

      {/* TopNavBar */}
      <header className="flex justify-between items-center w-full px-6 py-4 z-50 fixed top-0 bg-[#110b1a]/80 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')} className="p-2 rounded-full hover:bg-surface-high transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="text-2xl font-headline font-black text-[#D6BCFA] tracking-tighter">Birthday Studio</div>
        </div>
        <nav className="hidden md:flex gap-8 items-center">
          <span className="font-headline font-bold text-[#b4a5c8]">My Pages</span>
          <span className="font-headline font-bold text-[#b4a5c8]">Templates</span>
        </nav>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-surface-high overflow-hidden border-2 border-primary-container">
            <img alt="User profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD772KneqRQlw14YJRzDkbWiYs53-XzAb0s4X-SEGP3GRW6JLcxohomvqA0LwHwnXJTmiKn69m2UdbdD0jKfq3vMsiFvQLOjGVaPChFgYjA2SD_ArBNEo4RgvzUqmUxBlkrLCAcxYfGAjcu9rxIn02hXGatI9IWSheWlLInMdZ8dO9xBlNi5VM2yRq9Bl2ZVO0i8Xt5GdiKjkmwYymEKGi9AoQTyJSzpkgkttNMNG9aE4keBFevam1e9qeNuJ6c1WF2FGTzsft_32k" />
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Jang Wonyoung Hero" 
              className="w-full h-full object-cover opacity-60 scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1zElm0Aey3mO-OH-rnXjuVj5NYVCFXVFyQc3aZZZ2dYzZDFkKiPqaVNUIzH7p43fbaN2yq783fKV8fhR9ijw5kI_OMLP738zP6gs-RTNsAox1wtZ9jW1mDAc8Xb_fki2ndTQKAFObj6WDc1fwMdLPOgb0Ou0y5cXjgmNo5cuq1aokFGc5NRB7eMfB6AIHK0UCJurHmS9GqvJJm8iLA1TjrbK6FyOwtZWzneW5qHRTqMSlZtnCmqPWXcpZEnLly9t0YBSvEojrLL0" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 text-center px-4 mt-20">
            <p className="text-primary tracking-[0.3em] mb-4 text-sm md:text-base uppercase font-bold">August 31, 2004</p>
            <h1 className="font-headline text-6xl md:text-9xl font-black text-on-surface tracking-tighter leading-none mb-6">
              Happy <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-tertiary to-secondary">Birthday</span> <br/>
              Wonyoung
            </h1>
            <div className="flex justify-center gap-4 mt-8">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse delay-75"></div>
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse delay-150"></div>
            </div>
          </div>
        </section>

        {/* Profile & Timeline Section */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Stat Card */}
            <div className="lg:col-span-5 glass-card p-10 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8">
                <span className="text-tertiary text-6xl opacity-20">🎂</span>
              </div>
              <h2 className="font-headline text-3xl mb-8 text-primary">Idol Profile</h2>
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary text-3xl">👶</span>
                  </div>
                  <div>
                    <p className="text-on-surface-variant text-xs uppercase tracking-widest font-bold">별명</p>
                    <p className="text-2xl font-bold">갓기 (God-Baby)</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-tertiary/20 flex items-center justify-center">
                    <span className="text-tertiary text-3xl">🍓</span>
                  </div>
                  <div>
                    <p className="text-on-surface-variant text-xs uppercase tracking-widest font-bold">좋아하는 것</p>
                    <p className="text-2xl font-bold">딸기 (Strawberries)</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 mt-12 p-6 bg-surface-container rounded-2xl italic text-secondary">
                  <span className="text-3xl">"</span>
                  <p className="text-lg font-medium leading-relaxed">
                    팬분들 너무너무 사랑해요! 오늘 제 생일을 함께해주셔서 정말 행복합니다.
                  </p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="font-headline text-4xl mb-12 px-4">Milestone Journey</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-6 p-6 rounded-2xl hover:bg-surface-container transition-colors group">
                  <span className="font-headline text-3xl text-outline group-hover:text-primary transition-colors">2018</span>
                  <div className="h-px flex-grow bg-outline-variant"></div>
                  <div className="text-right">
                    <p className="text-xl font-bold">Debut Day</p>
                    <p className="text-on-surface-variant">The start of a brilliant dream</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 p-6 rounded-2xl hover:bg-surface-container transition-colors group">
                  <span className="font-headline text-3xl text-outline group-hover:text-tertiary transition-colors">2019</span>
                  <div className="h-px flex-grow bg-outline-variant"></div>
                  <div className="text-right">
                    <p className="text-xl font-bold">First #1 Win</p>
                    <p className="text-on-surface-variant">Unforgettable emotional moment</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 p-6 rounded-2xl hover:bg-surface-container transition-colors group">
                  <span className="font-headline text-3xl text-outline group-hover:text-secondary transition-colors">2021</span>
                  <div className="h-px flex-grow bg-outline-variant"></div>
                  <div className="text-right">
                    <p className="text-xl font-bold">New Chapter</p>
                    <p className="text-on-surface-variant">IVE and the birth of a legend</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-24 bg-surface-low overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-headline text-5xl text-center mb-16">Capturing Moments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 items-center">
              <div className="polaroid mx-auto rotate-[-3deg] hover:rotate-0 transition-transform duration-300">
                <img alt="Moment 1" className="w-full aspect-square object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0hPgkJmkpnXbQWnh7Ie8VfqR4jByasHIP8b57uVvpH4qI8GyNUxqEzUCC1TmREu0G9_oGC01JgxvZzmggK_r_i1zyG2JloRB6DItdLzqWMuXR9YyO5gTYEIXwIOTHs49IVRxXssaTv_6RmLupx927sqAF4r5RnZzua7S3fkpYbMNLSiaHuTkygATES3Xxpp2UOLitumno-qDSI8dPIbUxElkzPT75nolXsHAtsvF7Nrz-fvygk22aZ6sGNnvc_eaBU7TwEdqZWKc" />
                <p className="text-surface-highest mt-4 text-center font-bold">Sweet 20th</p>
              </div>
              <div className="polaroid mx-auto mt-12 rotate-[2deg] hover:rotate-0 transition-transform duration-300">
                <img alt="Moment 2" className="w-full aspect-square object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1zElm0Aey3mO-OH-rnXjuVj5NYVCFXVFyQc3aZZZ2dYzZDFkKiPqaVNUIzH7p43fbaN2yq783fKV8fhR9ijw5kI_OMLP738zP6gs-RTNsAox1wtZ9jW1mDAc8Xb_fki2ndTQKAFObj6WDc1fwMdLPOgb0Ou0y5cXjgmNo5cuq1aokFGc5NRB7eMfB6AIHK0UCJurHmS9GqvJJm8iLA1TjrbK6FyOwtZWzneW5qHRTqMSlZtnCmqPWXcpZEnLly9t0YBSvEojrLL0" />
                <p className="text-surface-highest mt-4 text-center font-bold">Shining Day</p>
              </div>
              <div className="polaroid mx-auto rotate-[-1deg] hover:rotate-0 transition-transform duration-300">
                <img alt="Moment 3" className="w-full aspect-square object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbzmFV4DjuKUJkf7GvsvfJAqsdQZeahxJAuYZ44VpA7WbMZayRbabGoK_35vejF2qrTIe0Mu13Ot2vs5Bc772Z7K-imWwlQeym_AEWARaq5eYioi-kqoWiJkpyq4ZdvUlEzb88cBOEV0eT9AQdnBD1b10PYawNWCUPEl1Yc3L5pm6afiCQWNmv-pbAA1QaxUH1ex7n-1vaA-sJTeC99Akvtjs-S3c2VN1rUi4rXKxoO2maqe5Pv4Yf0YgY3FpNkc69CQTkIryMBB4" />
                <p className="text-surface-highest mt-4 text-center font-bold">Forever Young</p>
              </div>
            </div>
          </div>
        </section>

        {/* Guestbook Section */}
        <section className="py-24 bg-background relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="font-headline text-5xl mb-4">Fan Messages</h2>
              <p className="text-on-surface-variant text-lg">Leave a warm message for Wonyoung's special day</p>
            </div>

            <div className="glass-card p-8 md:p-12 rounded-[2rem] shadow-2xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-2">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="DIVE" 
                      className="w-full bg-surface-high border-none rounded-2xl p-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-2">Location</label>
                    <input 
                      type="text" 
                      placeholder="Seoul, Korea" 
                      className="w-full bg-surface-high border-none rounded-2xl p-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-2">Message</label>
                  <textarea 
                    rows={4} 
                    placeholder="Happy birthday! We love you so much..." 
                    className="w-full bg-surface-high border-none rounded-2xl p-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary resize-none outline-none"
                  ></textarea>
                </div>
                <button type="button" className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary-fixed font-bold text-lg hover:scale-[1.02] transition-transform shadow-xl">
                  Send Message
                </button>
              </form>
            </div>

            {/* Message Bubbles */}
            <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-low p-6 rounded-3xl rounded-tl-none border border-outline-variant/20 relative">
                <div className="absolute -top-4 -left-4 text-4xl">💬</div>
                <p className="text-lg mb-4">"태어나줘서 고마워! 앞으로도 계속 응원할게. 항상 건강하고 행복하자!"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">D</div>
                  <span className="text-sm font-bold text-on-surface-variant">DIVE from Tokyo</span>
                </div>
              </div>
              <div className="bg-surface-low p-6 rounded-3xl rounded-tr-none border border-outline-variant/20 relative md:mt-12">
                <div className="absolute -top-4 -right-4 text-4xl">✨</div>
                <p className="text-lg mb-4">"You are the brightest star in our universe. Happy Wonyoung Day!"</p>
                <div className="flex items-center gap-3 justify-end">
                  <span className="text-sm font-bold text-on-surface-variant">Sarah in NY</span>
                  <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-xs font-bold">S</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
