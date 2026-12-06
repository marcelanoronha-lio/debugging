import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Home,
  Mic,
  Plus,
  Send,
  Sparkles,
  Store,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import type { ParsedCaptureItem } from '../types/respiro';
import { formatBRL, parseVoiceTranscript } from '../utils/finance';

interface VoiceCaptureSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmItems: (items: ParsedCaptureItem[], source: 'voice' | 'manual') => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  isAudioMock?: boolean;
  items?: ParsedCaptureItem[];
  timestamp: string;
}

const DEFAULT_AUDIO_PHRASE =
  'Vendi 90 reais de trufas e gastei 25 reais de remédio';

const SECONDARY_PHRASE =
  'Entrou 140 de bolo no pote, paguei 45 de embalagens e 38 de mercado';

export const VoiceCaptureSheet: React.FC<VoiceCaptureSheetProps> = ({
  isOpen,
  onClose,
  onConfirmItems,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activeItems, setActiveItems] = useState<ParsedCaptureItem[]>([]);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Inicializa o chat em branco com apenas a mensagem acolhedora da IA
  useEffect(() => {
    if (isOpen) {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });

      // Estado 100% limpo sem lançamentos prévios
      setActiveItems([]);
      setInputText('');
      setIsRecording(false);
      setIsProcessing(false);

      setMessages([
        {
          id: 'welcome-clean',
          sender: 'ai',
          text: 'Olá! Pode me contar por áudio ou digitar o que você vendeu ou gastou hoje. Eu separo tudo nas suas caixas para você.',
          timestamp: timeStr,
        },
      ]);
    } else {
      setIsRecording(false);
      setIsProcessing(false);
      setInputText('');
      setActiveItems([]);
      setMessages([]);
    }
  }, [isOpen]);

  // Scroll automático para a última mensagem gerada
  useEffect(() => {
    if (isOpen && messages.length > 1) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isProcessing, activeItems, isOpen]);

  if (!isOpen) return null;

  // Processamento de mensagem (áudio ou texto)
  const handleProcessPhrase = (phrase: string, isAudio = false) => {
    if (!phrase.trim()) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    // 1. Balão da usuária
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: phrase,
      isAudioMock: isAudio,
      timestamp: timeStr,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsProcessing(true);

    // 2. IA separando nas caixas
    setTimeout(() => {
      const parsed = parseVoiceTranscript(phrase);
      setActiveItems(parsed);

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text:
          parsed.length > 0
            ? `Entendido! Já analisei sua fala e separei em ${parsed.length} ${
                parsed.length === 1 ? 'caixa' : 'caixas'
              }. Confira se está tudo certo:`
            : 'Não consegui identificar valores exatos nessa frase. Tente falar algo como "Vendi 80 de doces e paguei 30 de leite".',
        items: parsed,
        timestamp: new Date().toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsProcessing(false);
    }, 700);
  };

  // Simulação de gravação de áudio
  const handleSimulateAudioRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    setIsRecording(true);

    setTimeout(() => {
      setIsRecording(false);
      handleProcessPhrase(DEFAULT_AUDIO_PHRASE, true);
    }, 1800);
  };

  // Mutação dos itens dentro do chat
  const handleUpdateItem = (id: string, patch: Partial<ParsedCaptureItem>) => {
    setActiveItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setActiveItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddNewItem = () => {
    setActiveItems((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        title: 'Novo lançamento',
        amount: 30,
        type: 'income',
        pot: 'production',
      },
    ]);
  };

  const handleConfirmFinal = () => {
    if (activeItems.length === 0) return;
    onConfirmItems(activeItems, 'voice');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Anotar movimento por conversa"
      className="fixed inset-0 z-50 flex items-end justify-center pointer-events-none"
    >
      {/* Overlay escuro de foco 40% */}
      <div
        className="fixed inset-0 bg-[#19272E]/40 backdrop-blur-[2px] transition-opacity pointer-events-auto"
        onClick={onClose}
      />

      {/* Sheet Conversacional Confinado no max-w-md com Altura 88dvh */}
      <div className="relative z-10 w-full max-w-md h-[88dvh] max-h-[88dvh] flex flex-col rounded-t-[24px] bg-[#FBF9F5] border-t border-[#E7E2D8] shadow-2xl overflow-hidden pointer-events-auto">
        {/* Topo Fixo (Header Estilo Assistente Inteligente) */}
        <div className="px-5 pt-3 pb-3 border-b border-[#E7E2D8] bg-[#FBF9F5] shrink-0">
          <div className="w-12 h-1.5 rounded-full bg-[#E7E2D8] mx-auto mb-3" />
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#C85A32]/10 border border-[#C85A32]/20 flex items-center justify-center text-[#C85A32]">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-[17px] font-semibold text-[#19272E] leading-tight">
                  Assistente de Caixas
                </h2>
                <p className="text-[12px] text-[#4F616B]">
                  Fale ou digite que a IA separa na hora.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar assistente"
              className="w-9 h-9 -mr-1 rounded-full flex items-center justify-center text-[#4F616B] hover:bg-[#F2EFE9] hover:text-[#19272E] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Timeline Conversacional (flex-1 rolável) */}
        <div className="p-4 overflow-y-auto overscroll-contain space-y-4 flex-1">
          {messages.map((msg) => {
            const isAI = msg.sender === 'ai';

            return (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${isAI ? 'items-start' : 'items-end justify-end'}`}
              >
                {/* Avatar da IA */}
                {isAI && (
                  <div className="w-8 h-8 rounded-full bg-[#C85A32] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  </div>
                )}

                {/* Balão da Mensagem */}
                <div
                  className={`max-w-[86%] rounded-[18px] p-3.5 space-y-2 text-[14px] leading-relaxed shadow-xs ${
                    isAI
                      ? 'bg-white border border-[#E7E2D8] text-[#19272E] rounded-tl-[4px]'
                      : 'bg-[#19272E] text-white rounded-tr-[4px]'
                  }`}
                >
                  {/* Se for áudio enviado pela usuária */}
                  {msg.isAudioMock && (
                    <div className="flex items-center gap-2 mb-1 text-[#F2EFE9]">
                      <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                        <Volume2 className="w-4 h-4 text-white" aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-1 h-3" aria-hidden="true">
                        {[40, 90, 60, 100, 70, 40, 80].map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${h}%` }}
                            className="w-1 bg-[#C85A32] rounded-full"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-white/70">Áudio (0:04)</span>
                    </div>
                  )}

                  <p>{msg.text}</p>

                  {/* Cartões Interativos Renderizados na Resposta da IA */}
                  {isAI && msg.items && activeItems.length > 0 && (
                    <div className="space-y-3 pt-2">
                      {activeItems.map((item) => {
                        const isIncome = item.type === 'income';

                        return (
                          <div
                            key={item.id}
                            className="rounded-[14px] bg-[#FAF8F5] border border-[#E7E2D8] p-3 space-y-2.5 shadow-xs"
                          >
                            {/* Linha: Badge + Título + Valor + Lixeira */}
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0 flex-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleUpdateItem(item.id, {
                                      type: isIncome ? 'expense' : 'income',
                                    })
                                  }
                                  className={`w-8 h-8 rounded-[8px] text-[12px] font-bold flex items-center justify-center shrink-0 cursor-pointer ${
                                    isIncome
                                      ? 'bg-[#EBF5F0] text-[#226D54]'
                                      : 'bg-[#FDF2F2] text-[#BA2D2D]'
                                  }`}
                                  aria-label="Alternar entrada ou saída"
                                >
                                  {isIncome ? '(+)' : '(-)'}
                                </button>

                                <input
                                  type="text"
                                  value={item.title}
                                  onChange={(e) =>
                                    handleUpdateItem(item.id, { title: e.target.value })
                                  }
                                  aria-label="Descrição do item"
                                  className="min-w-0 flex-1 h-[34px] px-2.5 rounded-[8px] bg-white border border-[#E7E2D8] text-[13px] font-medium text-[#19272E] focus:outline-none focus:border-[#19272E]"
                                />
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="text-[15px] font-bold tabular-nums text-[#19272E]">
                                  {formatBRL(item.amount)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveItem(item.id)}
                                  aria-label="Excluir item"
                                  className="w-7 h-7 rounded-[6px] flex items-center justify-center text-[#4F616B] hover:text-[#BA2D2D] hover:bg-[#FDF2F2] cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>

                            {/* Seletor de Caixas (sem a palavra Pote) */}
                            <div className="grid grid-cols-2 gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateItem(item.id, { pot: 'production' })
                                }
                                className={`h-[38px] px-2 rounded-[10px] text-[12px] font-medium flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                                  item.pot === 'production'
                                    ? 'bg-[#19272E] border-[#19272E] text-white shadow-xs'
                                    : 'bg-white border-[#E7E2D8] text-[#4F616B] hover:text-[#19272E]'
                                }`}
                              >
                                <Store className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span className="truncate">Caixa da Produção</span>
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateItem(item.id, { pot: 'family' })
                                }
                                className={`h-[38px] px-2 rounded-[10px] text-[12px] font-medium flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                                  item.pot === 'family'
                                    ? 'bg-[#19272E] border-[#19272E] text-white shadow-xs'
                                    : 'bg-white border-[#E7E2D8] text-[#4F616B] hover:text-[#19272E]'
                                }`}
                              >
                                <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span className="truncate">Caixa da Família</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}

                      <button
                        type="button"
                        onClick={handleAddNewItem}
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#C85A32] hover:text-[#B24E29] pt-1 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        <span>Adicionar outro lançamento</span>
                      </button>
                    </div>
                  )}

                  <span
                    className={`block text-[10px] pt-1 text-right ${
                      isAI ? 'text-[#4F616B]' : 'text-white/60'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Feedback de processamento da IA */}
          {isProcessing && (
            <div className="flex items-center gap-2 text-[#4F616B] text-[13px] bg-white border border-[#E7E2D8] rounded-[14px] p-3 w-fit animate-pulse">
              <Sparkles className="w-4 h-4 text-[#C85A32] animate-spin" aria-hidden="true" />
              <span>Separando nas suas caixas com inteligência...</span>
            </div>
          )}

          {/* Âncora de rolagem */}
          <div ref={chatBottomRef} />
        </div>

        {/* Chips de Atalhos de Frases Rápidas (Para demonstrar ou testar com 1 toque) */}
        <div className="px-4 py-1.5 bg-[#FAF8F5] border-t border-[#E7E2D8] flex gap-2 overflow-x-auto shrink-0 no-scrollbar">
          <button
            type="button"
            onClick={() => handleProcessPhrase(DEFAULT_AUDIO_PHRASE, false)}
            className="h-[32px] px-3 rounded-[16px] bg-white border border-[#E7E2D8] hover:bg-[#F2EFE9] text-[12px] font-medium text-[#19272E] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            +90 Trufas e -25 Remédio
          </button>
          <button
            type="button"
            onClick={() => handleProcessPhrase(SECONDARY_PHRASE, false)}
            className="h-[32px] px-3 rounded-[16px] bg-white border border-[#E7E2D8] hover:bg-[#F2EFE9] text-[12px] font-medium text-[#19272E] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            +140 Bolo, -45 Embalagem, -38 Mercado
          </button>
        </div>

        {/* Barra de Entrada Estilo Gemini (Input de Texto + Gravação) */}
        <div className="p-3 bg-white border-t border-[#E7E2D8] shrink-0 space-y-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleProcessPhrase(inputText, false);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Digite o que entrou ou saiu hoje..."
              className="flex-1 h-[48px] px-3.5 rounded-[12px] bg-[#FAF8F5] border border-[#E7E2D8] text-[14px] text-[#19272E] focus:outline-none focus:border-[#19272E]"
            />

            {inputText.trim() ? (
              <button
                type="submit"
                aria-label="Enviar mensagem"
                className="w-12 h-12 rounded-[12px] bg-[#19272E] hover:bg-[#2A3F49] text-white flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95"
              >
                <Send className="w-5 h-5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSimulateAudioRecording}
                aria-label={isRecording ? 'Gravando áudio' : 'Gravar áudio'}
                className={`w-12 h-12 rounded-[12px] flex items-center justify-center shrink-0 transition-all cursor-pointer active:scale-95 ${
                  isRecording
                    ? 'bg-[#C85A32] text-white ring-4 ring-[#C85A32]/30 animate-pulse'
                    : 'bg-[#C85A32] hover:bg-[#B24E29] text-white shadow-xs'
                }`}
              >
                <Mic className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </form>

          {/* Botão Fixo de Confirmação Final 56dp (Surge apenas quando há registros analisados) */}
          {activeItems.length > 0 && (
            <button
              type="button"
              onClick={handleConfirmFinal}
              className="w-full h-[52px] px-4 rounded-[12px] bg-[#C85A32] hover:bg-[#B24E29] active:scale-[0.99] text-white text-[15px] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>
                Confirmar {activeItems.length}{' '}
                {activeItems.length === 1 ? 'registro' : 'registros'} nas caixas
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};