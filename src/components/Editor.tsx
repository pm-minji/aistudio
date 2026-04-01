import { ArrowLeft, Calendar, Edit2, Eye, GripVertical, HelpCircle, Image as ImageIcon, Layers, Palette, PlusCircle, Rocket, Settings, Sparkles, UploadCloud } from 'lucide-react';

export default function Editor({ onNavigate, onPublish }: { onNavigate: (view: string) => void, onPublish: () => void }) {
  return (
    <div className="h-screen bg-background text-on-surface overflow-hidden flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 flex gap-4 px-6 py-3 z-[60] bg-[#110b1a]/80 backdrop-blur-md rounded-full shadow-lg shadow-[#D6BCFA]/5 font-bold border border-outline-variant/20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 pr-4 border-r border-outline-variant/30 cursor-pointer" onClick={() => onNavigate('dashboard')}>
            <ArrowLeft size={16} className="text-on-surface-variant hover:text-on-surface" />
            <Edit2 size={16} className="text-secondary" />
            <span className="text-on-surface text-sm">Editor Mode</span>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate('preview')}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full text-on-surface hover:bg-surface-high transition-colors active:scale-95"
            >
              <Eye size={16} />
              <span className="text-xs">Preview</span>
            </button>
            <button className="px-5 py-1.5 rounded-full text-[#efdfff] hover:bg-surface-high transition-colors active:scale-95 text-xs">Save</button>
            <button 
              onClick={onPublish}
              className="px-6 py-1.5 rounded-full bg-primary text-on-primary-fixed hover:scale-105 transition-transform active:scale-95 text-xs font-extrabold"
            >
              Publish
            </button>
          </div>
        </div>
      </header>

      <main className="flex h-full pt-20">
        {/* SideNavBar */}
        <aside className="w-72 h-full flex flex-col bg-surface-low/60 backdrop-blur-xl border-r border-outline-variant/10 rounded-r-3xl shadow-[0_0_24px_rgba(226,203,255,0.08)] z-40">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Sparkles size={20} className="text-on-primary-fixed" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-on-surface leading-tight">Editor Mode</h2>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">The Digital Curator</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex flex-col gap-1 mb-8">
              <button className="flex items-center gap-3 px-4 py-3 bg-[#D6BCFA] text-[#110b1a] rounded-full transition-all duration-200">
                <Layers size={18} />
                <span className="text-sm font-medium">Sections</span>
              </button>
              <button className="flex items-center gap-3 px-4 py-3 text-[#b4a5c8] hover:bg-[#251b33] hover:text-[#efdfff] rounded-full transition-all duration-200">
                <Palette size={18} />
                <span className="text-sm font-medium">Styles</span>
              </button>
              <button className="flex items-center gap-3 px-4 py-3 text-[#b4a5c8] hover:bg-[#251b33] hover:text-[#efdfff] rounded-full transition-all duration-200">
                <ImageIcon size={18} />
                <span className="text-sm font-medium">Assets</span>
              </button>
              <button className="flex items-center gap-3 px-4 py-3 text-[#b4a5c8] hover:bg-[#251b33] hover:text-[#efdfff] rounded-full transition-all duration-200">
                <Settings size={18} />
                <span className="text-sm font-medium">Settings</span>
              </button>
            </nav>

            <div className="space-y-4">
              <div className="flex justify-between items-center px-2">
                <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Page Sections</h3>
                <PlusCircle size={16} className="text-primary cursor-pointer" />
              </div>
              {/* Section List */}
              <div className="space-y-2">
                <div className="group flex items-center gap-3 p-3 bg-surface-high rounded-2xl border border-primary/20 cursor-pointer">
                  <GripVertical size={16} className="text-on-surface-variant cursor-grab active:cursor-grabbing" />
                  <span className="text-sm flex-1 font-medium text-primary">Hero Section</span>
                  <Eye size={16} className="text-secondary" />
                </div>
                <div className="group flex items-center gap-3 p-3 bg-surface-low hover:bg-surface-high rounded-2xl transition-colors cursor-pointer">
                  <GripVertical size={16} className="text-on-surface-variant cursor-grab" />
                  <span className="text-sm flex-1 text-on-surface-variant">Profile Card</span>
                  <Eye size={16} className="text-on-surface-variant" />
                </div>
                <div className="group flex items-center gap-3 p-3 bg-surface-low hover:bg-surface-high rounded-2xl transition-colors cursor-pointer">
                  <GripVertical size={16} className="text-on-surface-variant cursor-grab" />
                  <span className="text-sm flex-1 text-on-surface-variant">Fan Messages</span>
                  <Eye size={16} className="text-on-surface-variant" />
                </div>
                <div className="group flex items-center gap-3 p-3 bg-surface-low hover:bg-surface-high rounded-2xl transition-colors cursor-pointer">
                  <GripVertical size={16} className="text-on-surface-variant cursor-grab" />
                  <span className="text-sm flex-1 text-on-surface-variant">Gallery Grid</span>
                  <Eye size={16} className="text-on-surface-variant" />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-auto p-6">
            <button 
              onClick={onPublish}
              className="w-full py-4 bg-surface-bright text-primary rounded-2xl font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
            >
              Publish Page
              <Rocket size={16} />
            </button>
          </div>
        </aside>

        {/* Canvas (Preview Area) */}
        <section className="flex-1 bg-surface overflow-y-auto p-8 flex flex-col items-center justify-center">
          <div className="w-full max-w-[380px] h-[800px] bg-surface-low rounded-[3rem] border-[8px] border-surface-highest shadow-2xl relative overflow-hidden canvas-shadow">
            {/* Mobile Status Bar */}
            <div className="h-8 w-full flex justify-between items-center px-6 py-2 absolute top-0 z-20">
              <span className="text-[10px] font-bold text-white">9:41</span>
              <div className="flex gap-1 text-white">
                <div className="w-3 h-3 rounded-full bg-white/80"></div>
                <div className="w-3 h-3 rounded-full bg-white/80"></div>
                <div className="w-4 h-3 rounded-sm bg-white/80"></div>
              </div>
            </div>

            {/* Page Content Preview */}
            <div className="relative w-full h-full bg-background">
              {/* Hero Section Live Preview */}
              <div className="relative h-[65%] w-full overflow-hidden">
                <img 
                  alt="Hero Preview" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbzmFV4DjuKUJkf7GvsvfJAqsdQZeahxJAuYZ44VpA7WbMZayRbabGoK_35vejF2qrTIe0Mu13Ot2vs5Bc772Z7K-imWwlQeym_AEWARaq5eYioi-kqoWiJkpyq4ZdvUlEzb88cBOEV0eT9AQdnBD1b10PYawNWCUPEl1Yc3L5pm6afiCQWNmv-pbAA1QaxUH1ex7n-1vaA-sJTeC99Akvtjs-S3c2VN1rUi4rXKxoO2maqe5Pv4Yf0YgY3FpNkc69CQTkIryMBB4" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
                <div className="absolute bottom-8 left-6 right-6">
                  <h1 className="text-4xl font-black text-on-surface leading-none mb-2 tracking-tighter font-headline">WONYOUNG</h1>
                  <div className="h-1 w-12 bg-primary mb-4"></div>
                  <p className="text-xs text-on-surface-variant font-serif italic">"세상에서 제일 소중한 원영아 생일 축하해"</p>
                </div>
                <div className="absolute top-12 right-6 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                  <span className="text-[10px] font-bold text-white tracking-widest uppercase">2004-08-31</span>
                </div>
              </div>
              
              {/* Floating Stickers Preview */}
              <div className="absolute top-[55%] left-4 w-12 h-12 bg-tertiary/20 backdrop-blur-sm rounded-full flex items-center justify-center -rotate-12 border border-tertiary/30">
                <span className="text-tertiary text-xl">♥</span>
              </div>
              <div className="absolute top-[45%] right-6 w-14 h-14 bg-secondary/10 backdrop-blur-sm rounded-full flex items-center justify-center rotate-12 border border-secondary/30">
                <span className="text-secondary text-2xl">🎉</span>
              </div>
            </div>
          </div>
          <div className="mt-6 flex gap-4 text-on-surface-variant">
            <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span> Live Preview
            </div>
            <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest">
              Auto-save enabled
            </div>
          </div>
        </section>

        {/* Right Panel (Property Editor) */}
        <aside className="w-[400px] h-full bg-surface-low p-8 overflow-y-auto border-l border-outline-variant/10 z-40">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black text-primary font-serif italic">Hero Section</h2>
            <button className="p-2 bg-surface-high rounded-full text-on-surface-variant hover:text-on-surface transition-colors">
              <HelpCircle size={16} />
            </button>
          </div>

          <div className="space-y-8">
            {/* Idol Name Input */}
            <div className="space-y-3">
              <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em] ml-1">Idol Name</label>
              <input 
                className="w-full bg-surface-high border-none rounded-2xl p-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-fixed font-bold outline-none" 
                type="text" 
                defaultValue="장원영" 
              />
            </div>

            {/* Birthday Picker */}
            <div className="space-y-3">
              <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em] ml-1">Milestone Date</label>
              <div className="relative">
                <input 
                  className="w-full bg-surface-high border-none rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary-fixed font-bold outline-none" 
                  type="date" 
                  defaultValue="2004-08-31" 
                />
                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" size={20} />
              </div>
            </div>

            {/* Hero Image Upload */}
            <div className="space-y-3">
              <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em] ml-1">Main Visual</label>
              <div className="group relative aspect-video w-full rounded-2xl overflow-hidden border-2 border-dashed border-outline-variant/30 hover:border-primary/50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 bg-surface-high/50">
                <div className="relative z-10 flex flex-col items-center">
                  <UploadCloud className="text-primary mb-2" size={32} />
                  <span className="text-xs font-bold text-on-surface">Change Image</span>
                  <span className="text-[10px] text-on-surface-variant mt-1">JPG, PNG up to 10MB</span>
                </div>
              </div>
            </div>

            {/* Celebration Message */}
            <div className="space-y-3">
              <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em] ml-1">Hero Message</label>
              <textarea 
                className="w-full bg-surface-high border-none rounded-2xl p-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-fixed resize-none font-serif leading-relaxed outline-none" 
                rows={3}
                defaultValue="세상에서 제일 소중한 원영아 생일 축하해"
              ></textarea>
            </div>

            {/* Visual Effects Slider */}
            <div className="space-y-6 pt-4 border-t border-outline-variant/10">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em]">Aura Intensity</label>
                <span className="text-xs font-bold text-secondary">75%</span>
              </div>
              <div className="relative w-full h-2 bg-surface-highest rounded-full">
                <div className="absolute h-full w-[75%] bg-gradient-to-r from-secondary to-primary rounded-full"></div>
                <div className="absolute top-1/2 left-[75%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-surface-bright rounded-full shadow-lg shadow-primary/20 border-2 border-primary cursor-pointer active:scale-110 transition-transform"></div>
              </div>

              <div className="flex justify-between items-center mt-6">
                <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em]">Sparkle Effect</label>
                <button className="w-12 h-6 bg-secondary rounded-full relative transition-colors">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 flex gap-3">
            <button className="flex-1 py-4 rounded-2xl border border-outline-variant text-on-surface font-bold text-sm hover:bg-surface-high transition-colors">
              Reset
            </button>
            <button className="flex-[2] py-4 rounded-2xl bg-primary text-on-primary-fixed font-bold text-sm hover:shadow-xl hover:shadow-primary/10 transition-all">
              Apply Changes
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}
