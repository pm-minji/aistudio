import { Check, Copy, Download, Share2, X } from 'lucide-react';

export default function SuccessModal({ onClose, onNavigate }: { onClose: () => void, onNavigate: (view: string) => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-xl p-4">
      <div className="bg-surface-low border border-outline-variant/30 rounded-[2rem] p-8 md:p-12 max-w-lg w-full shadow-2xl relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-surface-high text-on-surface-variant hover:text-on-surface transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
            <Check size={40} className="text-on-primary-fixed" />
          </div>
          
          <h2 className="font-headline text-3xl font-black text-on-surface mb-2">발행 완료!</h2>
          <p className="text-on-surface-variant mb-8">당신의 최애를 위한 페이지가 성공적으로 만들어졌습니다.</p>

          <div className="w-full bg-surface-high rounded-2xl p-4 flex items-center justify-between mb-8 border border-outline-variant/20">
            <span className="text-sm text-on-surface-variant truncate mr-4">https://birthday.studio/wonyoung-2024</span>
            <button className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors shrink-0">
              <Copy size={18} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full mb-8">
            <button className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-surface-high border border-outline-variant/20 hover:border-primary/50 transition-colors text-sm font-bold">
              <Share2 size={18} className="text-secondary" />
              SNS 공유하기
            </button>
            <button className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-surface-high border border-outline-variant/20 hover:border-primary/50 transition-colors text-sm font-bold">
              <Download size={18} className="text-tertiary" />
              ZIP 다운로드
            </button>
          </div>

          <button 
            onClick={() => { onClose(); onNavigate('preview'); }}
            className="w-full py-4 rounded-2xl bg-primary text-on-primary-fixed font-bold text-lg hover:scale-[1.02] transition-transform shadow-xl shadow-primary/20"
          >
            페이지 보러가기
          </button>
        </div>
      </div>
    </div>
  );
}
