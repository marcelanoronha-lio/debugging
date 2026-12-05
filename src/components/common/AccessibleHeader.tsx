import React from 'react';
import { Volume2, VolumeX, ArrowLeft } from 'lucide-react';
import { useSpeech } from '../../hooks/useSpeech';

interface AccessibleHeaderProps {
  title: string;
  subtitle?: string;
  stepIndicator?: string;
  instructionTextToSpeak: string;
  onBack?: () => void;
  showBack?: boolean;
}

export const AccessibleHeader: React.FC<AccessibleHeaderProps> = ({
  title,
  subtitle,
  stepIndicator,
  instructionTextToSpeak,
  onBack,
  showBack = false,
}) => {
  const { speak, stop, isSpeaking, isSupported } = useSpeech();

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(instructionTextToSpeak);
    }
  };

  return (
    <header
      role="banner"
      className="sticky top-0 z-30 w-full bg-[#5B21B6] text-white px-4 py-3 shadow-md"
    >
      <div className="flex items-center justify-between min-h-[56px] gap-2">
        <div className="flex items-center gap-2 flex-1">
          {showBack && onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Voltar para a tela anterior"
              className="flex items-center justify-center min-w-[52px] min-h-[52px] rounded-xl bg-white/10 hover:bg-white/20 active:bg-white/30 text-white transition-colors focus:outline-none focus:ring-4 focus:ring-[#B8E93B]"
            >
              <ArrowLeft className="w-6 h-6" aria-hidden="true" />
            </button>
          )}

          <div className="flex flex-col">
            {stepIndicator && (
              <span className="text-sm font-semibold text-[#B8E93B] tracking-wide">
                {stepIndicator}
              </span>
            )}
            <h1 className="text-xl sm:text-2xl font-bold leading-tight text-white">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-purple-100 line-clamp-1">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {isSupported && (
          <button
            type="button"
            onClick={handleToggleSpeech}
            aria-label={
              isSpeaking
                ? 'Parar leitura em voz alta das instruções'
                : 'Ouvir instruções desta tela em voz alta'
            }
            aria-pressed={isSpeaking}
            className={`flex items-center gap-2 px-3 py-2 min-h-[52px] rounded-xl font-bold text-sm transition-all focus:outline-none focus:ring-4 focus:ring-[#B8E93B] ${
              isSpeaking
                ? 'bg-[#D94E34] text-white ring-2 ring-white animate-pulse'
                : 'bg-white text-[#5B21B6] hover:bg-purple-50 active:scale-95 shadow-sm'
            }`}
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-5 h-5 text-white" aria-hidden="true" />
                <span className="font-extrabold">Parar som</span>
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5 text-[#5B21B6]" aria-hidden="true" />
                <span>Ouvir tela</span>
              </>
            )}
          </button>
        )}
      </div>

      <div className="sr-only" aria-live="polite">
        {isSpeaking ? 'Lendo instruções da tela em voz alta.' : 'Leitura de voz finalizada.'}
      </div>
    </header>
  );
};

