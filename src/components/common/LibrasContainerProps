import React, { useState, useEffect } from 'react';
import { Eye, Languages, Sparkles } from 'lucide-react';

interface LibrasContainerProps {
  currentPhrase?: string;
  subtitles?: string[];
  titleBadge?: string;
}

export const LibrasContainer: React.FC<LibrasContainerProps> = ({
  currentPhrase = 'Bem-vinda ao Conectadas Hub. Estamos prontas para apoiar você.',
  subtitles = [
    'Bem-vinda ao Conectadas Hub.',
    'Aqui o seu negócio é protegido e valorizado.',
    'Vamos juntas organizar o seu caixa com tranquilidade.',
  ],
  titleBadge = 'Tradutor em Libras Ativo',
}) => {
  const [activeSubtitleIndex, setActiveSubtitleIndex] = useState<number>(0);

  useEffect(() => {
    if (subtitles.length <= 1) return;

    const interval = setInterval(() => {
      setActiveSubtitleIndex((prevIndex) => (prevIndex + 1) % subtitles.length);
    }, 3800);

    return () => clearInterval(interval);
  }, [subtitles]);

  const displayedText = subtitles.length > 0 ? subtitles[activeSubtitleIndex] : currentPhrase;

  return (
    <section
      role="region"
      aria-label="Janela de acessibilidade com intérprete virtual de Libras e legendas"
      className="w-full bg-[#F3E8FF] border-2 border-[#8B5CF6] rounded-2xl p-4 shadow-sm my-3 transition-all"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#5B21B6] text-white text-xs sm:text-sm font-bold tracking-wide">
          <Languages className="w-4 h-4 text-[#B8E93B]" aria-hidden="true" />
          {titleBadge}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B21B6]">
          <Eye className="w-4 h-4" aria-hidden="true" />
          Suporte Visual
        </span>
      </div>

      <div className="relative w-full h-48 bg-gradient-to-b from-[#EDE9FE] to-[#DDD6FE] rounded-xl border border-[#C4B5FD] flex flex-col items-center justify-center overflow-hidden p-3">
        {/* Simulação Visual do Intérprete em Libras */}
        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="relative w-20 h-20 rounded-full bg-[#5B21B6] border-4 border-white flex items-center justify-center shadow-md animate-pulse">
            <span className="text-3xl" role="img" aria-label="Gesto de apoio e acolhimento em Libras">
              🤟
            </span>
            <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#B8E93B] border-2 border-[#1B3320] flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-[#1B3320]" aria-hidden="true" />
            </div>
          </div>
          <span className="text-xs font-bold text-[#4C1D95] bg-white/80 px-2.5 py-0.5 rounded-md shadow-xs">
            Intérprete Virtual • Sinalizando em tempo real
          </span>
        </div>

        {/* Barra de Pulso de Sinalização */}
        <div className="absolute top-2 right-2 flex items-center gap-1">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#15803D] animate-ping" />
          <span className="text-[11px] font-bold text-[#15803D]">Ao Vivo</span>
        </div>
      </div>

      {/* Caixa de Legenda Sincronizada em Linguagem Simples */}
      <div className="mt-3 bg-white border border-[#CBD5E1] rounded-xl p-3 shadow-xs">
        <span className="block text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-1">
          Legenda Sincronizada:
        </span>
        <p
          aria-live="polite"
          className="text-base sm:text-lg font-bold text-[#1A1A2E] leading-snug"
        >
          {displayedText}
        </p>
      </div>
    </section>
  );
};

