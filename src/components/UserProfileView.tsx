import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronRight,
  Download,
  Headphones,
  LogOut,
  MessageCircle,
  Pencil,
  Shield,
  ShieldCheck,
  Smartphone,
  Trash2,
  X,
} from 'lucide-react';
import type { Transaction, UserProfile } from '../types/respiro';
import { formatBRL } from '../utils/finance';

interface UserProfileViewProps {
  user: UserProfile;
  transactions: Transaction[];
  activeDaysCount: number;
  monthlyHouseSupport: number;
  cycleStartDay: number;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onUpdateHouseSupport: (amount: number) => void;
  onUpdateCycleDay: (day: number) => void;
  onLogout: () => void;
  onResetAllData: () => void;
  onBack: () => void;
  onOpenSecurity?: () => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  user,
  transactions,
  activeDaysCount,
  monthlyHouseSupport,
  cycleStartDay,
  onUpdateProfile,
  onUpdateHouseSupport,
  onUpdateCycleDay,
  onLogout,
  onResetAllData,
  onBack,
  onOpenSecurity,
}) => {
  // Estados para modais de edição inline
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isEditHouseSupportOpen, setIsEditHouseSupportOpen] = useState(false);
  const [isEditCycleDayOpen, setIsEditCycleDayOpen] = useState(false);

  // Folha de Alerta Protetivo (Ao invés de confirmação fria)
  const [isDangerSheetOpen, setIsDangerSheetOpen] = useState(false);
  const [feedbackNotice, setFeedbackNotice] = useState('');

  // Formulário de perfil temporário
  const [tempName, setTempName] = useState(user.name);
  const [tempBusiness, setTempBusiness] = useState(user.businessName);
  const [tempPhone, setTempPhone] = useState(user.phone);

  // Formulário de sustento da casa
  const [tempSupport, setTempSupport] = useState(monthlyHouseSupport.toString());

  // Formulário de dia do ciclo
  const [tempDay, setTempDay] = useState(cycleStartDay.toString());

  // Iniciais do Avatar
  const initials = useMemo(() => {
    const parts = user.name.trim().split(/\s+/);
    if (parts.length === 0 || !parts[0]) return 'MD';
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }, [user.name]);

  // Função para criar cópia de segurança soberana (Backup JSON baixável)
  const handleDownloadBackup = () => {
    try {
      const backupData = {
        exportedAt: new Date().toISOString(),
        user,
        monthlyHouseSupport,
        cycleStartDay,
        activeDaysCount,
        transactions,
      };

      const blob = new Blob([JSON.stringify(backupData, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `copia-segura-caderno-${user.name.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setFeedbackNotice('Cópia de segurança salva com sucesso no seu aparelho!');
      setTimeout(() => setFeedbackNotice(''), 3500);
    } catch {
      setFeedbackNotice('Não foi possível gerar a cópia agora.');
    }
  };

  // Síntese de voz acolhedora
  const handlePlayAudioHelp = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text =
        'Este é o seu espaço seguro. Seus dados não vão para nenhum banco ou governo. Você pode mudar o valor que protege para sua família ou falar com uma educadora de verdade no WhatsApp.';
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      window.speechSynthesis.speak(utterance);
      setFeedbackNotice('Reproduzindo áudio orientador...');
      setTimeout(() => setFeedbackNotice(''), 3500);
    } else {
      setFeedbackNotice('Áudio não suportado neste navegador.');
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: tempName.trim() || user.name,
      businessName: tempBusiness.trim() || user.businessName,
      phone: tempPhone.trim() || user.phone,
    });
    setIsEditProfileOpen(false);
  };

  const handleSaveSupport = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(tempSupport.replace(',', '.'));
    if (Number.isFinite(val) && val > 0) {
      onUpdateHouseSupport(val);
    }
    setIsEditHouseSupportOpen(false);
  };

  const handleSaveCycleDay = (e: React.FormEvent) => {
    e.preventDefault();
    const day = parseInt(tempDay, 10);
    if (Number.isInteger(day) && day >= 1 && day <= 28) {
      onUpdateCycleDay(day);
    }
    setIsEditCycleDayOpen(false);
  };

  return (
    <div className="w-full min-h-dvh bg-[#FBF9F5] flex flex-col pb-16">
      {/* Barra Superior de 56dp */}
      <header className="h-[56px] px-4 flex items-center justify-between border-b border-[#E7E2D8] bg-[#FBF9F5] shrink-0 sticky top-0 z-20">
        <button
          type="button"
          onClick={onBack}
          aria-label="Voltar para o Início"
          className="min-w-[48px] min-h-[48px] -ml-2 rounded-[12px] flex items-center justify-center text-[#19272E] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <h1 className="text-[17px] font-semibold text-[#19272E]">
          Seu Espaço
        </h1>

        <div className="w-10" aria-hidden="true" />
      </header>

      {/* Aviso de feedback temporário */}
      {feedbackNotice && (
        <div
          role="status"
          aria-live="polite"
          className="mx-4 mt-3 px-4 py-2.5 rounded-[12px] bg-[#19272E] text-white text-[13px] font-medium text-center shadow-md animate-fade-in"
        >
          {feedbackNotice}
        </div>
      )}

      {/* Conteúdo rolável */}
      <div className="p-4 space-y-4 flex-1">
        {/* Cabeçalho de Identificação e Dignidade */}
        <section
          aria-labelledby="profile-title"
          className="rounded-[16px] bg-white border border-[#E7E2D8] p-4 shadow-xs space-y-3"
        >
          <div className="flex items-start gap-3.5">
            {/* Avatar 56x56dp com Iniciais */}
            <div className="w-[56px] h-[56px] rounded-full bg-[#F2EFE9] border border-[#E7E2D8] flex items-center justify-center shrink-0">
              <span className="text-[18px] font-bold text-[#19272E] tracking-wider">
                {initials}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <h2
                id="profile-title"
                className="text-[17px] font-semibold text-[#19272E] truncate leading-snug"
              >
                {user.name}
              </h2>
              <p className="text-[13px] text-[#4F616B] font-medium truncate mt-0.5">
                {user.businessName}
              </p>
              <p className="text-[13px] text-[#4F616B] tabular-nums mt-0.5">
                {user.phone}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setTempName(user.name);
              setTempBusiness(user.businessName);
              setTempPhone(user.phone);
              setIsEditProfileOpen(true);
            }}
            className="w-full min-h-[44px] pt-1 text-[13px] font-medium text-[#C85A32] hover:text-[#B24E29] flex items-center justify-between transition-colors border-t border-[#F2EFE9] cursor-pointer"
          >
            <span>Editar como meu nome sai no comprovante</span>
            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </section>

        {/* ATALHO EM DESTAQUE: ESCUDO VERIFICADOR DE GOLPES (PIX E LINKS) */}
        {onOpenSecurity && (
          <section
            aria-labelledby="security-shortcut-title"
            className="rounded-[16px] bg-white border-2 border-[#5B21B6]/30 p-4 shadow-xs space-y-3 hover:border-[#5B21B6] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#5B21B6]/10 flex items-center justify-center text-[#5B21B6] shrink-0">
                <Shield className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h3
                  id="security-shortcut-title"
                  className="text-[16px] font-bold text-[#19272E] leading-tight"
                >
                  Escudo Contra Golpes (Pix e Links)
                </h3>
                <p className="text-[13px] text-[#4F616B] mt-0.5">
                  Verifique se um comprovante é falso ou agendado.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenSecurity}
              className="w-full min-h-[48px] px-4 rounded-[12px] bg-[#FAF8F5] hover:bg-[#5B21B6]/10 border border-[#5B21B6]/30 text-[#5B21B6] text-[14px] font-bold flex items-center justify-between transition-all cursor-pointer active:scale-[0.99]"
            >
              <span>Abrir Verificador de Golpes</span>
              <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </section>
        )}

        {/* CHUNK 1: Calibração dos Potes da Vida Real */}
        <section
          aria-labelledby="chunk-rules-title"
          className="rounded-[16px] bg-white border border-[#E7E2D8] p-4 shadow-xs space-y-3"
        >
          <div>
            <h3
              id="chunk-rules-title"
              className="text-[16px] font-medium text-[#19272E]"
            >
              Regras do Seu Dinheiro
            </h3>
            <p className="text-[13px] text-[#4F616B] mt-0.5">
              Defina o que é sagrado para sua família.
            </p>
          </div>

          {/* Item 1: Sustento da Casa */}
          <div className="p-3 rounded-[12px] bg-[#FAF8F5] border border-[#E7E2D8] space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium text-[#19272E]">
                Sustento Mínimo da Casa
              </span>
              <button
                type="button"
                onClick={() => {
                  setTempSupport(monthlyHouseSupport.toString());
                  setIsEditHouseSupportOpen(true);
                }}
                className="min-h-[44px] px-2 text-[13px] font-semibold text-[#C85A32] hover:text-[#B24E29] inline-flex items-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ajustar Valor</span>
              </button>
            </div>
            <p className="text-[20px] font-bold tabular-nums text-[#19272E]">
              {formatBRL(monthlyHouseSupport)}{' '}
              <span className="text-[13px] font-normal text-[#4F616B]">/ mês</span>
            </p>
            <p className="text-[12px] text-[#4F616B] leading-relaxed">
              O sistema protege esse valor antes de calcular qualquer sobra ou parcela de crédito.
            </p>
          </div>

          {/* Item 2: Dia de Início do Ciclo */}
          <div className="p-3 rounded-[12px] bg-[#FAF8F5] border border-[#E7E2D8] flex items-center justify-between gap-2">
            <div>
              <span className="text-[13px] font-medium text-[#19272E] block">
                Dia de Início do Seu Ciclo
              </span>
              <p className="text-[14px] font-semibold text-[#19272E] mt-0.5">
                Dia {cycleStartDay.toString().padStart(2, '0')} de cada mês
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setTempDay(cycleStartDay.toString());
                setIsEditCycleDayOpen(true);
              }}
              className="min-h-[44px] px-2 text-[13px] font-semibold text-[#C85A32] hover:text-[#B24E29] inline-flex items-center gap-1 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mudar Dia</span>
            </button>
          </div>
        </section>

        {/* CHUNK 2: Blindagem e Guarda dos Dados */}
        <section
          aria-labelledby="chunk-privacy-title"
          className="rounded-[16px] bg-white border border-[#E7E2D8] p-4 shadow-xs space-y-3"
        >
          <h3
            id="chunk-privacy-title"
            className="text-[16px] font-medium text-[#19272E]"
          >
            Sua Privacidade e Cópia Segura
          </h3>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF5F0] border border-[#226D54]/30 text-[#226D54] text-[12px] font-semibold">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              Dados 100% Salvos no Seu Aparelho
            </span>
          </div>

          <p className="text-[13px] text-[#4F616B] leading-relaxed">
            Nenhum banco ou governo tem cópia das suas anotações. Tudo fica guardado na memória segura deste celular.
          </p>

          <button
            type="button"
            onClick={handleDownloadBackup}
            className="w-full min-h-[48px] px-4 rounded-[12px] bg-[#F2EFE9] hover:bg-[#E7E2D8] border border-[#19272E] text-[#19272E] text-[14px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Criar cópia de segurança (Backup)</span>
          </button>
        </section>

        {/* CHUNK 3: Ajuda e Socorro Humano */}
        <section
          aria-labelledby="chunk-help-title"
          className="rounded-[16px] bg-[#EBF5F0] border border-[#226D54] p-4 shadow-xs space-y-3"
        >
          <div className="flex items-center gap-2 text-[#226D54]">
            <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <h3
              id="chunk-help-title"
              className="text-[16px] font-semibold"
            >
              Precisa de Ajuda ou Tem Dúvidas?
            </h3>
          </div>

          <p className="text-[13px] text-[#19272E] leading-relaxed">
            Nada de robôs que não entendem o que você fala. Converse com uma educadora financeira parceira pelo WhatsApp.
          </p>

          <a
            href={`https://wa.me/5511999999999?text=${encodeURIComponent(
              `Olá, sou a ${user.name} da plataforma Respiro Seguro e gostaria de tirar uma dúvida sobre meu caderno financeiro.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[52px] px-4 rounded-[12px] bg-[#226D54] hover:bg-[#1B5743] active:scale-[0.99] text-white text-[15px] font-medium flex items-center justify-center gap-2 transition-transform cursor-pointer shadow-sm"
          >
            <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Falar com uma pessoa de verdade</span>
          </a>

          <button
            type="button"
            onClick={handlePlayAudioHelp}
            className="w-full min-h-[44px] text-[13px] font-medium text-[#226D54] hover:underline flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Headphones className="w-4 h-4" aria-hidden="true" />
            <span>Ouvir instruções de uso em áudio</span>
          </button>
        </section>

        {/* CHUNK 4: Soberania Máxima & Saída do Sistema */}
        <section
          aria-labelledby="chunk-danger-title"
          className="rounded-[16px] bg-white border border-[#BA2D2D]/30 p-4 shadow-xs space-y-3"
        >
          <h3
            id="chunk-danger-title"
            className="text-[14px] font-semibold text-[#BA2D2D]"
          >
            Suas Decisões Finais
          </h3>

          <div className="space-y-2">
            <button
              type="button"
              onClick={onLogout}
              className="w-full min-h-[48px] px-4 rounded-[12px] bg-[#FAF8F5] hover:bg-[#F2EFE9] border border-[#E7E2D8] text-[#19272E] text-[14px] font-medium flex items-center justify-between transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#4F616B]" aria-hidden="true" />
                <span>Trocar de Telefone / Desconectar</span>
              </div>
              <LogOut className="w-4 h-4 text-[#4F616B]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsDangerSheetOpen(true)}
              className="w-full min-h-[48px] px-4 rounded-[12px] bg-[#FDF2F2] hover:bg-[#FCE8E8] border border-[#BA2D2D]/40 text-[#BA2D2D] text-[14px] font-medium flex items-center justify-between transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>Apagar todos os meus dados deste aparelho</span>
              </div>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <p className="text-[12px] text-[#4F616B] px-1">
              Exclui definitivamente todo o histórico de registros sem volta.
            </p>
          </div>
        </section>
      </div>

      {/* ======================================================== */}
      {/* FOLHA DE ALERTA PROTETIVO (CONFIRMAÇÃO VISUAL SOBERANA)  */}
      {/* ======================================================== */}
      {isDangerSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="alert-dialog-title"
          className="fixed inset-0 z-50 flex items-end justify-center pointer-events-none"
        >
          <div
            className="fixed inset-0 bg-[#19272E]/50 backdrop-blur-[2px] transition-opacity pointer-events-auto"
            onClick={() => setIsDangerSheetOpen(false)}
          />

          <div className="relative z-10 w-full max-w-md flex flex-col rounded-t-[24px] bg-[#FBF9F5] border-t-2 border-[#BA2D2D] shadow-2xl p-5 space-y-4 pointer-events-auto animate-slide-up">
            <div className="w-12 h-1.5 rounded-full bg-[#E7E2D8] mx-auto mb-1" />

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FDF2F2] border border-[#BA2D2D]/30 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-[#BA2D2D]" aria-hidden="true" />
              </div>
              <div>
                <h3
                  id="alert-dialog-title"
                  className="text-[19px] font-semibold text-[#19272E] leading-snug"
                >
                  Quer limpar tudo e zerar seu caderno?
                </h3>
              </div>
            </div>

            <p className="text-[14px] text-[#4F616B] leading-relaxed">
              Isso vai apagar os{' '}
              <strong className="text-[#19272E] font-semibold">
                {activeDaysCount} dias de anotações
              </strong>{' '}
              que você fez. Se você fizer isso agora, não terá como comprovar sua constância para pedir o microcrédito este mês.
            </p>

            <p className="text-[14px] font-medium text-[#19272E]">
              Recomendamos fazer uma cópia de segurança antes de continuar.
            </p>

            <div className="pt-2 space-y-2.5">
              {/* Botão Primário: Salvar Cópia */}
              <button
                type="button"
                onClick={() => {
                  handleDownloadBackup();
                  setIsDangerSheetOpen(false);
                }}
                className="w-full min-h-[52px] px-4 rounded-[12px] bg-[#226D54] hover:bg-[#1B5743] active:scale-[0.99] text-white text-[15px] font-semibold flex items-center justify-center gap-2 transition-transform cursor-pointer shadow-md"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Salvar uma cópia antes</span>
              </button>

              {/* Botão Secundário: Confirmar Exclusão Crítica */}
              <button
                type="button"
                onClick={() => {
                  setIsDangerSheetOpen(false);
                  onResetAllData();
                }}
                className="w-full min-h-[48px] px-4 rounded-[12px] bg-[#FDF2F2] hover:bg-[#BA2D2D] text-[#BA2D2D] hover:text-white border border-[#BA2D2D] text-[14px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>Quero apagar tudo agora</span>
              </button>

              {/* Botão Neutro: Cancelar */}
              <button
                type="button"
                onClick={() => setIsDangerSheetOpen(false)}
                className="w-full min-h-[48px] rounded-[12px] text-[#4F616B] hover:text-[#19272E] text-[14px] font-medium flex items-center justify-center transition-colors cursor-pointer"
              >
                Cancelar e voltar em segurança
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Edição de Perfil */}
      {isEditProfileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
        >
          <div
            className="fixed inset-0 bg-[#19272E]/40 pointer-events-auto"
            onClick={() => setIsEditProfileOpen(false)}
          />
          <form
            onSubmit={handleSaveProfile}
            className="relative z-10 w-full max-w-sm rounded-[16px] bg-white border border-[#E7E2D8] p-5 space-y-4 shadow-xl pointer-events-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-semibold text-[#19272E]">
                Editar Identificação
              </h3>
              <button
                type="button"
                onClick={() => setIsEditProfileOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#4F616B] hover:bg-[#F2EFE9]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[#19272E]">
                Seu Nome Completo
              </label>
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="w-full h-[48px] px-3 rounded-[10px] bg-[#FAF8F5] border border-[#E7E2D8] text-[14px] text-[#19272E] focus:outline-none focus:border-[#19272E]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[#19272E]">
                Sua Atividade / Negócio
              </label>
              <input
                type="text"
                value={tempBusiness}
                onChange={(e) => setTempBusiness(e.target.value)}
                className="w-full h-[48px] px-3 rounded-[10px] bg-[#FAF8F5] border border-[#E7E2D8] text-[14px] text-[#19272E] focus:outline-none focus:border-[#19272E]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[#19272E]">
                Telefone Seguro
              </label>
              <input
                type="text"
                value={tempPhone}
                onChange={(e) => setTempPhone(e.target.value)}
                className="w-full h-[48px] px-3 rounded-[10px] bg-[#FAF8F5] border border-[#E7E2D8] text-[14px] text-[#19272E] focus:outline-none focus:border-[#19272E]"
              />
            </div>

            <button
              type="submit"
              className="w-full h-[50px] rounded-[12px] bg-[#C85A32] hover:bg-[#B24E29] text-white text-[15px] font-semibold cursor-pointer"
            >
              Salvar Alterações
            </button>
          </form>
        </div>
      )}

      {/* Modal de Edição de Sustento */}
      {isEditHouseSupportOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
        >
          <div
            className="fixed inset-0 bg-[#19272E]/40 pointer-events-auto"
            onClick={() => setIsEditHouseSupportOpen(false)}
          />
          <form
            onSubmit={handleSaveSupport}
            className="relative z-10 w-full max-w-sm rounded-[16px] bg-white border border-[#E7E2D8] p-5 space-y-4 shadow-xl pointer-events-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-semibold text-[#19272E]">
                Sustento Mínimo da Casa
              </h3>
              <button
                type="button"
                onClick={() => setIsEditHouseSupportOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#4F616B] hover:bg-[#F2EFE9]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-[13px] text-[#4F616B]">
              Qual o valor mensal indispensável para a comida, água, luz e moradia da sua família?
            </p>

            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[#19272E]">
                Valor Mensal (R$)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={tempSupport}
                onChange={(e) =>
                  setTempSupport(e.target.value.replace(/[^0-9.,]/g, ''))
                }
                className="w-full h-[52px] px-3 rounded-[10px] bg-[#FAF8F5] border border-[#E7E2D8] text-[20px] font-bold tabular-nums text-[#19272E] focus:outline-none focus:border-[#19272E]"
              />
            </div>

            <button
              type="submit"
              className="w-full h-[50px] rounded-[12px] bg-[#C85A32] hover:bg-[#B24E29] text-white text-[15px] font-semibold cursor-pointer"
            >
              Guardar Este Valor
            </button>
          </form>
        </div>
      )}

      {/* Modal de Edição de Dia do Ciclo */}
      {isEditCycleDayOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
        >
          <div
            className="fixed inset-0 bg-[#19272E]/40 pointer-events-auto"
            onClick={() => setIsEditCycleDayOpen(false)}
          />
          <form
            onSubmit={handleSaveCycleDay}
            className="relative z-10 w-full max-w-sm rounded-[16px] bg-white border border-[#E7E2D8] p-5 space-y-4 shadow-xl pointer-events-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-semibold text-[#19272E]">
                Dia de Início do Ciclo
              </h3>
              <button
                type="button"
                onClick={() => setIsEditCycleDayOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#4F616B] hover:bg-[#F2EFE9]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-[13px] text-[#4F616B]">
              Em qual dia do mês você costuma virar as contas do seu trabalho? (De 1 a 28)
            </p>

            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[#19272E]">
                Dia do Mês
              </label>
              <input
                type="number"
                min={1}
                max={28}
                value={tempDay}
                onChange={(e) => setTempDay(e.target.value)}
                className="w-full h-[52px] px-3 rounded-[10px] bg-[#FAF8F5] border border-[#E7E2D8] text-[20px] font-bold tabular-nums text-[#19272E] focus:outline-none focus:border-[#19272E]"
              />
            </div>

            <button
              type="submit"
              className="w-full h-[50px] rounded-[12px] bg-[#C85A32] hover:bg-[#B24E29] text-white text-[15px] font-semibold cursor-pointer"
            >
              Definir Dia
            </button>
          </form>
        </div>
      )}
    </div>
  );
};