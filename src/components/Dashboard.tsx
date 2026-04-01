import { Bell, Calendar, Edit2, Filter, MoreVertical, Plus, PlusCircle, Search, Share2 } from 'lucide-react';

export default function Dashboard({ onNavigate }: { onNavigate: (view: string) => void }) {
  return (
    <div className="min-h-screen bg-background text-on-surface pb-12">
      {/* TopNavBar */}
      <nav className="flex justify-between items-center w-full px-6 py-4 z-50 fixed top-0 bg-[#110b1a]">
        <div className="text-2xl font-headline font-black text-[#D6BCFA] tracking-tighter cursor-pointer" onClick={() => onNavigate('dashboard')}>
          Birthday Studio
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <a className="font-headline font-bold text-[#D6BCFA] border-b-2 border-[#D6BCFA] pb-1 hover:text-[#efdfff] transition-colors duration-300" href="#">My Pages</a>
          <a className="font-headline font-bold text-[#b4a5c8] hover:text-[#efdfff] transition-colors duration-300" href="#">Templates</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-[#b4a5c8] hover:text-[#efdfff] transition-all scale-95 active:opacity-80">
            <Bell size={24} />
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-surface-high">
            <img alt="User profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD772KneqRQlw14YJRzDkbWiYs53-XzAb0s4X-SEGP3GRW6JLcxohomvqA0LwHwnXJTmiKn69m2UdbdD0jKfq3vMsiFvQLOjGVaPChFgYjA2SD_ArBNEo4RgvzUqmUxBlkrLCAcxYfGAjcu9rxIn02hXGatI9IWSheWlLInMdZ8dO9xBlNi5VM2yRq9Bl2ZVO0i8Xt5GdiKjkmwYymEKGi9AoQTyJSzpkgkttNMNG9aE4keBFevam1e9qeNuJ6c1WF2FGTzsft_32k" />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-24 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Header & CTA */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="font-headline text-5xl font-black text-on-surface mb-2 tracking-tight">내 생일 페이지 목록</h1>
            <p className="text-on-surface-variant text-lg">당신의 최애를 위한 특별한 순간들을 관리하세요.</p>
          </div>
          <button 
            onClick={() => onNavigate('editor')}
            className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-primary/10 hover:scale-105 active:scale-95 transition-all"
          >
            <PlusCircle size={24} />
            새 페이지 만들기
          </button>
        </header>

        {/* Filters & Search */}
        <section className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
            <input 
              className="w-full bg-surface-low border-none rounded-full py-3 pl-12 pr-6 text-on-surface focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-outline outline-none" 
              placeholder="페이지 제목 또는 아이돌 이름 검색" 
              type="text"
            />
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="flex bg-surface-low p-1 rounded-full w-full md:w-auto">
              <button className="px-6 py-2 rounded-full bg-surface-high text-primary text-sm font-semibold shadow-sm">최신순</button>
              <button className="px-6 py-2 rounded-full text-on-surface-variant text-sm font-semibold hover:text-on-surface transition-colors">조회수순</button>
            </div>
            <button className="flex items-center justify-center p-3 rounded-full bg-surface-low text-on-surface-variant hover:bg-surface-high transition-all">
              <Filter size={20} />
            </button>
          </div>
        </section>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Featured Card */}
          <div className="lg:col-span-2 group relative overflow-hidden rounded-2xl bg-surface-high aspect-[16/9] md:aspect-auto cursor-pointer" onClick={() => onNavigate('preview')}>
            <img 
              alt="IVE Wonyoung" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0hPgkJmkpnXbQWnh7Ie8VfqR4jByasHIP8b57uVvpH4qI8GyNUxqEzUCC1TmREu0G9_oGC01JgxvZzmggK_r_i1zyG2JloRB6DItdLzqWMuXR9YyO5gTYEIXwIOTHs49IVRxXssaTv_6RmLupx927sqAF4r5RnZzua7S3fkpYbMNLSiaHuTkygATES3Xxpp2UOLitumno-qDSI8dPIbUxElkzPT75nolXsHAtsvF7Nrz-fvygk22aZ6sGNnvc_eaBU7TwEdqZWKc" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-bold uppercase tracking-wider mb-4 border border-secondary/30">발행됨</span>
                <h2 className="font-headline text-3xl font-bold text-on-surface mb-2">IVE 장원영 생일 축하해!</h2>
                <div className="flex items-center gap-4 text-on-surface-variant">
                  <span className="flex items-center gap-1"><Calendar size={14} /> 08.31</span>
                  <span className="flex items-center gap-1"><Search size={14} /> 12.4k</span>
                </div>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); onNavigate('editor'); }}
                className="w-14 h-14 rounded-full bg-surface-bright flex items-center justify-center text-primary shadow-xl hover:scale-110 transition-transform"
              >
                <Edit2 size={24} />
              </button>
            </div>
          </div>

          {/* Standard Card 1 */}
          <div className="group bg-surface-low rounded-2xl overflow-hidden flex flex-col border border-outline-variant/10 hover:border-primary/20 transition-all cursor-pointer">
            <div className="relative h-56 overflow-hidden">
              <img 
                alt="BTS Jungkook" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxZjFJUB1eSM_Z3VQ3ieJE5SntIt1vZ-dVGTZXTYPuaiDi8DYu5f2Y6klzprezE_c-jG2BkVPzAeQmoCbgOF2E2yoPdLQECHW1Y1eExnKtxmJpwCjAg7-OdQhXS7RXe5HbnsLX5Ot-j2VfT90-hEupG1JKbcZXALRYKOzDY4uPrTjvEncNIF5xUeHUs6jun0OoFe-bwO1xHxM1Vifu8P8Oi91ieppKDJjmHEEfxXX4g5RGMitHCwIwXSAxhjYiR_LrjaYac1bj6o4" 
              />
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-surface-highest/80 backdrop-blur-md text-on-surface-variant text-xs font-bold">임시저장</div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="font-headline text-xl font-bold text-on-surface mb-4">BTS 정국 생일 페이지</h3>
              <div className="mt-auto flex justify-between items-center">
                <div className="text-on-surface-variant text-sm">
                  <span className="flex items-center gap-1"><Calendar size={14} /> 09.01</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full hover:bg-surface-highest transition-colors text-on-surface-variant">
                    <Share2 size={16} />
                  </button>
                  <button className="p-2 rounded-full hover:bg-surface-highest transition-colors text-on-surface-variant">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Standard Card 2 */}
          <div className="group bg-surface-low rounded-2xl overflow-hidden flex flex-col border border-outline-variant/10 hover:border-primary/20 transition-all cursor-pointer">
            <div className="relative h-56 overflow-hidden">
              <img 
                alt="NewJeans Hanni" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuApWwB5OS6gQJaZFTK24G7HIu54sERKKowttf_CxQf2aKcUSEfxXMMrydOsx0wOcB5WFXKwqklCz2V6vtLp8Azp1LIu9Wv59N56vcMBi0IOptz4ppUshbtbj-bNUVqmL-lAL4Ljg_EuZkiBgxfupUv0NH9OAYdr1hSCZCBUVcLGWkqhNSS1R3ospJ8q1NANGtZxwHCt23d4knei4zrZcjqkEi-9npEkPxYR30pP3UOHmbABebLhezTLz2nUdIBFfhoU8FJdCaqI4N0" 
              />
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-bold border border-secondary/30">발행됨</div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="font-headline text-xl font-bold text-on-surface mb-4">NewJeans 하니 축하 프로젝트</h3>
              <div className="mt-auto flex justify-between items-center">
                <div className="text-on-surface-variant text-sm">
                  <span className="flex items-center gap-1"><Calendar size={14} /> 10.06</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full hover:bg-surface-highest transition-colors text-on-surface-variant">
                    <Share2 size={16} />
                  </button>
                  <button className="p-2 rounded-full hover:bg-surface-highest transition-colors text-on-surface-variant">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Standard Card 3 */}
          <div className="group bg-surface-low rounded-2xl overflow-hidden flex flex-col border border-outline-variant/10 hover:border-primary/20 transition-all cursor-pointer">
            <div className="relative h-56 overflow-hidden">
              <img 
                alt="Twice Nayeon" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7iFyk8kAbFhCtBgoQrocFHH02GTvekcw2yno0JnfxjiJkJEudJ7_GG5Ck4zpJDOJcG9Tc4lYjzrFJtKyP_-n7cYSv4AAB4j6U7KO8g5udSviKHpvhFEpkSE51dws72hxXQbEtDwZx6vRY9jcNxcCdwEAsnezSQFI3xoi1vNk4LeoiXtnT_ZkmyqF_zrNtB4YM8SdcwNZUJzVnPa5YuYjydltDoO9ccNIVAaEtG0ui-oGdQH0vegLdCwRQUiNPtICl7HbDBzW2n00" 
              />
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-bold border border-secondary/30">발행됨</div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="font-headline text-xl font-bold text-on-surface mb-4">Twice 나연 상큼발랄 생일날</h3>
              <div className="mt-auto flex justify-between items-center">
                <div className="text-on-surface-variant text-sm">
                  <span className="flex items-center gap-1"><Calendar size={14} /> 09.22</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full hover:bg-surface-highest transition-colors text-on-surface-variant">
                    <Share2 size={16} />
                  </button>
                  <button className="p-2 rounded-full hover:bg-surface-highest transition-colors text-on-surface-variant">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Add New Placeholder */}
          <div 
            onClick={() => onNavigate('editor')}
            className="group border-2 border-dashed border-outline-variant/30 rounded-2xl flex flex-col items-center justify-center p-12 hover:border-primary/50 transition-all cursor-pointer"
          >
            <div className="w-16 h-16 rounded-full bg-surface-high flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Plus className="text-primary" size={32} />
            </div>
            <span className="text-on-surface-variant font-medium group-hover:text-primary transition-colors">새로운 추억을 기록해보세요</span>
          </div>
        </div>
      </main>
    </div>
  );
}
