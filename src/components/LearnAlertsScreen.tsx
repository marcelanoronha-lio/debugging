import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Eye,
  HandMetal,
  HelpCircle,
  Play,
  RotateCcw,
  Shield,
  ShieldAlert,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';

interface QuizQuestion {
  id: number;
  question: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

interface PillData {
  id: string;
  title: string;
  durationMinutes: number;
  isInitialCompleted?: boolean;
  howItWorks: string;
  twoDangerSigns: string[];
  whatToDoNow: string;
  quiz: QuizQuestion[];
}

const PILLS: PillData[] = [
  {
    id: 'falso-funcionario',
    title: 'Golpe do falso funcionário do banco',
    durationMinutes: 2,
    isInitialCompleted: false,
    howItWorks:
      'Uma pessoa liga com voz séria dizendo que trabalha na central de segurança do seu banco. Ela afirma que há uma compra suspeita no seu nome e pede para você confirmar um código que chegou no seu celular.',
    twoDangerSigns: [
      'A pessoa tem pressa excessiva e diz que seu dinheiro vai sumir se você não agir agora.',
      'Ela pede códigos que chegam por SMS ou pede para você digitar sua senha no teclado do telefone.',
    ],
    whatToDoNow:
      'Desligue a ligação imediatamente. Banco de verdade nunca liga pedindo senhas ou códigos de SMS. Abra o app oficial do seu banco por conta própria e veja se há algum aviso real.',
    quiz: [
      {
        id: 1,
        question:
          'Uma pessoa liga dizendo ser do seu banco e pede o código que chegou no seu SMS. O que você faz?',
        options: [
          {
            id: 'a',
            text: 'Passo o código rápido para não bloquear minha conta.',
            isCorrect: false,
            explanation:
              'Cuidado! Esse código é a chave que dá aos criminosos acesso ao seu dinheiro ou ao seu WhatsApp.',
          },
          {
            id: 'b',
            text: 'Desligo na hora e ligo no telefone oficial que está atrás do meu cartão.',
            isCorrect: true,
            explanation:
              'Muito bem! Você se protegeu. Bancos legítimos nunca pedem códigos de confirmação por telefone.',
          },
          {
            id: 'c',
            text: 'Peço para a pessoa me mandar uma foto do crachá dela.',
            isCorrect: false,
            explanation:
              'Golpistas usam crachás e fotos falsas feitas no computador para enganar você.',
          },
        ],
      },
      {
        id: 2,
        question:
          'Qual é a frase típica que o golpista usa para fazer você agir sem pensar?',
        options: [
          {
            id: 'a',
            text: '"Pense com calma e me retorne semana que vem se quiser."',
            isCorrect: false,
            explanation:
              'Eles nunca dão tempo para pensar. Golpistas sempre criam falso pânico.',
          },
          {
            id: 'b',
            text: '"É urgente! Se não passar o código em 2 minutos seu saldo será zerado."',
            isCorrect: true,
            explanation:
              'Exatamente! O senso de desespero e correria é a maior armadilha psicológica dos criminosos.',
          },
          {
            id: 'c',
            text: '"Você pode comparecer na agência física quando puder."',
            isCorrect: false,
            explanation:
              'Eles evitam que você vá à agência física porque lá os funcionários reais alertariam sobre o golpe.',
          },
        ],
      },
    ],
  },
  {
    id: 'pix-agendado',
    title: 'Golpe do Pix agendado ou falso',
    durationMinutes: 2,
    isInitialCompleted: true,
    howItWorks:
      'O cliente faz uma encomenda, manda um comprovante com o nome e o valor certos, mas o dinheiro nunca entra. Na verdade, ele agendou o pagamento para amanhã e cancelou assim que pegou o produto.',
    twoDangerSigns: [
      'No comprovante de foto está escrito bem pequeno "Agendamento" ou "Pagamento Agendado".',
      'O cliente tem muita pressa para o motoboy sair antes de você olhar o extrato bancário.',
    ],
    whatToDoNow:
      'Nunca confie só na foto do comprovante. Abra o aplicativo do seu banco e só entregue a mercadoria quando o valor estiver somado no seu extrato real.',
    quiz: [
      {
        id: 1,
        question:
          'O cliente enviou o print do Pix e o motoboy já está na sua porta com pressa. O que fazer?',
        options: [
          {
            id: 'a',
            text: 'Entrego logo para não atrasar a corrida do entregador.',
            isCorrect: false,
            explanation:
              'Perigo! A pressa do cliente é a brecha para ele cancelar o agendamento sem pagar.',
          },
          {
            id: 'b',
            text: 'Abro o aplicativo do meu banco e confiro se o dinheiro já está no extrato antes de entregar.',
            isCorrect: true,
            explanation:
              'Perfeito! Comprovante de foto pode ser editado ou cancelado. Só o extrato diz a verdade.',
          },
          {
            id: 'c',
            text: 'Apenas confiro se o meu nome está escrito certo no print.',
            isCorrect: false,
            explanation:
              'O nome pode estar certo, mas a situação pode ser "Agendado", permitindo cancelamento imediato.',
          },
        ],
      },
      {
        id: 2,
        question:
          'Se você notar a palavra "Agendado para amanhã" no comprovante, o que isso significa?',
        options: [
          {
            id: 'a',
            text: 'Que o dinheiro já caiu na sua conta com garantia do Banco Central.',
            isCorrect: false,
            explanation:
              'Não caiu! Agendamento é apenas uma intenção que pode ser cancelada em 1 segundo.',
          },
          {
            id: 'b',
            text: 'Que o dinheiro NÃO caiu e o cliente pode cancelar o pagamento a qualquer instante.',
            isCorrect: true,
            explanation:
              'Correto! Só entregue pedidos quando a palavra for "Pago e Concluído" e o dinheiro estiver visível no saldo.',
          },
          {
            id: 'c',
            text: 'Que o banco está apenas demorando para processar.',
            isCorrect: false,
            explanation:
              'Pix real cai em menos de 10 segundos. Se está agendado, não houve pagamento ainda.',
          },
        ],
      },
    ],
  },
  {
    id: 'link-emprestimo',
    title: 'Link de empréstimo fácil no WhatsApp',
    durationMinutes: 2,
    isInitialCompleted: false,
    howItWorks:
      'Chega uma mensagem no WhatsApp prometendo liberação imediata de R$ 5.000 sem consulta ao SPC, com parcelas minúsculas. Ao clicar no link, pedem um depósito adiantado como "taxa de cartório".',
    twoDangerSigns: [
      'Promessa de dinheiro muito fácil sem comprovação de renda e sem garantia.',
      'Exigência de fazer um Pix prévio para "liberar o contrato ou pagar seguro".',
    ],
    whatToDoNow:
      'Bloqueie o contato na hora. Empréstimo legítimo nunca cobra taxa antecipada para liberar dinheiro na sua mão.',
    quiz: [
      {
        id: 1,
        question:
          'Uma financeira pede que você pague R$ 150 de "taxa de cartório" adiantada para liberar R$ 3.000. O que é isso?',
        options: [
          {
            id: 'a',
            text: 'É golpe certo! Empréstimo de verdade nunca cobra pagamento antes da liberação.',
            isCorrect: true,
            explanation:
              'Certíssimo! Cobrar depósito antecipado para liberar crédito é crime e golpe clássico.',
          },
          {
            id: 'b',
            text: 'É um procedimento normal de bancos para quem tem nome sujo.',
            isCorrect: false,
            explanation:
              'Nenhum banco regulado pelo Banco Central pode cobrar taxa antecipada para liberar crédito.',
          },
          {
            id: 'c',
            text: 'Vale a pena pagar para ter o dinheiro logo.',
            isCorrect: false,
            explanation:
              'Você perderá os R$ 150 e a pessoa desaparecerá bloqueando seu número.',
          },
        ],
      },
      {
        id: 2,
        question:
          'Ao receber um link com oferta de dinheiro fácil no WhatsApp, qual é a atitude mais segura?',
        options: [
          {
            id: 'a',
            text: 'Clicar no link para ver se o site tem cara de sério.',
            isCorrect: false,
            explanation:
              'Não clique! O link pode roubar suas senhas e dados salvos no aparelho.',
          },
          {
            id: 'b',
            text: 'Apagar a mensagem e bloquear o número suspeito imediatamente.',
            isCorrect: true,
            explanation:
              'Excelente! Bloquear e apagar protege seu celular contra vírus e fraudes.',
          },
          {
            id: 'c',
            text: 'Repassar para os amigos para saber se alguém já contratou.',
            isCorrect: false,
            explanation:
              'Repassar o link espalha o golpe para sua rede de contatos e familiares.',
          },
        ],
      },
    ],
  },
];

interface LearnAlertsScreenProps {
  onBack?: () => void;
  onOpenSpecificPillId?: string;
}

export const LearnAlertsScreen: React.FC<LearnAlertsScreenProps> = ({
  onBack,
  onOpenSpecificPillId,
}) => {
  const [subTab, setSubTab] = useState<'alerts' | 'management'>('alerts');
  const [selectedPillId, setSelectedPillId] = useState<string | null>(
    onOpenSpecificPillId || null
  );
  const [completedPills, setCompletedPills] = useState<Record<string, boolean>>({
    'pix-agendado': true,
  });

  // Estados da visão interna da pílula
  const [showLibras, setShowLibras] = useState<boolean>(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizFeedbackLive, setQuizFeedbackLive] = useState<string>('');

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const activePill = PILLS.find((p) => p.id === selectedPillId) || null;

  // Utilitário de fala acessível
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Seu aparelho não suporta leitura em voz alta.');
    }
  };

  const handleReadScreenOverview = () => {
    const text =
      'Tela de Aprendizado e Prevenção. Aqui você encontra pílulas rápidas de dois minutos com alertas contra os principais golpes aplicados em microempreendedoras. Escolha um alerta para ouvir, ver em Libras e testar seu olhar com um mini-quiz rápido.';
    speakText(text);
  };

  const handleReadPillContent = () => {
    if (!activePill) return;
    const fullText = `${activePill.title}. Como funciona: ${
      activePill.howItWorks
    }. Dois sinais de perigo: Primeiro sinal, ${
      activePill.twoDangerSigns[0]
    }. Segundo sinal, ${activePill.twoDangerSigns[1]}. O que fazer na hora: ${
      activePill.whatToDoNow
    }`;
    speakText(fullText);
  };

  const handleSelectQuizOption = (
    questionId: number,
    optionId: string,
    isCorrect: boolean,
    explanation: string
  ) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    const announce = isCorrect
      ? `Resposta correta! ${explanation}`
      : `Resposta incorreta. Atenção: ${explanation}`;
    setQuizFeedbackLive(announce);
  };

  const handleFinishPill = () => {
    if (activePill) {
      setCompletedPills((prev) => ({ ...prev, [activePill.id]: true }));
      setSelectedPillId(null);
      setQuizAnswers({});
      setQuizFeedbackLive('');
      setShowLibras(false);
    }
  };

  const completedCount = Object.values(completedPills).filter(Boolean).length;

  return (
    <div className="w-full min-h-dvh bg-[#FAF8F5] text-[#1A1A2E] flex flex-col font-sans">
      {/* 1. HEADER FIXO (56dp + Sub-abas = 108dp) */}
      <header className="sticky top-0 z-30 bg-[#FAF8F5] border-b border-[#CBD5E1] px-4 pt-2 pb-1 shrink-0">
        <div className="h-[52px] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {onBack && (
              <button
                type="button"
                onClick={selectedPillId ? () => setSelectedPillId(null) : onBack}
                aria-label="Voltar"
                className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[#1A1A2E] hover:bg-slate-200/60 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-6 h-6" aria-hidden="true" />
              </button>
            )}
            <h1 className="text-[20px] font-bold tracking-tight text-[#1A1A2E]">
              {selectedPillId ? 'Pílula de Segurança' : 'Aprender'}
            </h1>
          </div>

          <button
            type="button"
            onClick={selectedPillId ? handleReadPillContent : handleReadScreenOverview}
            className="min-h-[44px] px-3.5 py-1.5 bg-white hover:bg-purple-50 border-2 border-[#5B21B6] text-[#5B21B6] rounded-[12px] font-bold text-[14px] flex items-center gap-1.5 transition-all cursor-pointer shadow-xs active:scale-95"
            aria-label="Ouvir conteúdo desta tela em voz alta"
          >
            <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Ouvir tela</span>
          </button>
        </div>

        {/* Sub-abas estruturais (quando na tela principal de lista) */}
        {!selectedPillId && (
          <nav aria-label="Abas de aprendizagem" className="flex gap-2 mt-1">
            <button
              type="button"
              onClick={() => setSubTab('alerts')}
              className={`flex-1 min-h-[48px] text-[16px] font-bold border-b-4 transition-all cursor-pointer ${
                subTab === 'alerts'
                  ? 'border-[#5B21B6] text-[#5B21B6]'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
              aria-selected={subTab === 'alerts'}
            >
              Alertas Anti-Golpe
            </button>

            <button
              type="button"
              onClick={() => setSubTab('management')}
              className={`flex-1 min-h-[48px] text-[16px] font-bold border-b-4 transition-all cursor-pointer ${
                subTab === 'management'
                  ? 'border-[#5B21B6] text-[#5B21B6]'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
              aria-selected={subTab === 'management'}
            >
              Gestão Prática
            </button>
          </nav>
        )}
      </header>

      {/* 2. CONTEÚDO PRINCIPAL (ROLÁVEL COM pb-24 PARA NÃO COBRIR TAB BAR) */}
      <main className="p-4 space-y-4 flex-1 pb-24 overflow-y-auto">
        {selectedPillId && activePill ? (
          /* ======================================================== */
          /* 3. VISÃO INTERNA DA PÍLULA (COGNITIVA + QUIZ + LIBRAS)    */
          /* ======================================================== */
          <div className="space-y-4">
            {/* Barra de Ações Acessíveis no Topo da Pílula */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedPillId(null);
                  setQuizAnswers({});
                  setQuizFeedbackLive('');
                  setShowLibras(false);
                }}
                className="min-h-[48px] px-3 rounded-[12px] text-[15px] font-bold text-[#5B21B6] hover:bg-purple-50 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                <span>Voltar para lista</span>
              </button>

              <button
                type="button"
                onClick={() => setShowLibras(!showLibras)}
                aria-pressed={showLibras}
                className={`min-h-[46px] px-3.5 rounded-[12px] border-2 font-bold text-[14px] flex items-center gap-1.5 transition-all cursor-pointer ${
                  showLibras
                    ? 'bg-[#5B21B6] text-white border-[#5B21B6]'
                    : 'bg-white border-[#5B21B6] text-[#5B21B6] hover:bg-purple-50'
                }`}
              >
                <HandMetal className="w-4 h-4" aria-hidden="true" />
                <span>{showLibras ? 'Ocultar Libras' : 'Ver em Libras'}</span>
              </button>
            </div>

            {/* Container Simulado de Intérprete em Libras */}
            {showLibras && (
              <div
                role="region"
                aria-label="Intérprete simulado de Libras"
                className="bg-[#1A1A2E] text-white rounded-[20px] p-4 space-y-3 border-2 border-[#5B21B6] shadow-lg animate-fade-in"
              >
                <div className="flex items-center justify-between border-b border-white/20 pb-2">
                  <div className="flex items-center gap-2">
                    <HandMetal className="w-5 h-5 text-[#D94E34]" aria-hidden="true" />
                    <span className="text-[15px] font-bold">Intérprete Acessível (Libras)</span>
                  </div>
                  <span className="text-[12px] bg-[#D94E34] px-2 py-0.5 rounded-full font-bold">
                    Ao Vivo
                  </span>
                </div>

                {/* Janela de Animação de Intérprete */}
                <div className="h-44 bg-slate-800 rounded-[14px] flex flex-col items-center justify-center p-3 text-center border border-white/10 relative overflow-hidden">
                  <div className="w-16 h-16 rounded-full bg-purple-600/30 border-2 border-purple-400 flex items-center justify-center mb-2 animate-bounce">
                    <HandMetal className="w-8 h-8 text-white" aria-hidden="true" />
                  </div>
                  <p className="text-[14px] text-slate-200 font-medium">
                    Gestos sincronizados: &ldquo;{activePill.title}&rdquo;
                  </p>
                  <p className="text-[12px] text-slate-400 mt-1">
                    Tradução em Língua Brasileira de Sinais
                  </p>
                </div>

                <div className="bg-white/10 p-2.5 rounded-[10px]">
                  <p className="text-[14px] text-white font-medium leading-relaxed">
                    Legenda ativa: &ldquo;{activePill.howItWorks.slice(0, 95)}...&rdquo;
                  </p>
                </div>
              </div>
            )}

            {/* Título da Pílula */}
            <div className="bg-white border-2 border-[#CBD5E1] rounded-[20px] p-4 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-[#5B21B6] text-[13px] font-extrabold uppercase">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                Pílula de Proteção ({activePill.durationMinutes} min)
              </span>
              <h2 className="text-[22px] font-extrabold text-[#1A1A2E] leading-tight">
                {activePill.title}
              </h2>
            </div>

            {/* 3 Blocos Cognitivos em Linguagem Simples */}
            <div className="space-y-3">
              {/* Bloco 1: Como Funciona */}
              <div className="bg-white border-2 border-[#CBD5E1] rounded-[18px] p-4 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-[#5B21B6]">
                  <HelpCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3 className="text-[18px] font-bold text-[#1A1A2E]">
                    Como funciona
                  </h3>
                </div>
                <p className="text-[18px] text-slate-800 leading-relaxed">
                  {activePill.howItWorks}
                </p>
              </div>

              {/* Bloco 2: 2 Sinais de Perigo */}
              <div className="bg-[#FFFBEB] border-2 border-amber-400 rounded-[18px] p-4 space-y-2.5 shadow-xs">
                <div className="flex items-center gap-2 text-amber-900">
                  <AlertTriangle className="w-5 h-5 shrink-0 text-amber-800" aria-hidden="true" />
                  <h3 className="text-[18px] font-bold text-amber-950">
                    2 sinais de perigo
                  </h3>
                </div>
                <ul className="space-y-2 text-[18px] text-amber-950 leading-relaxed">
                  {activePill.twoDangerSigns.map((sign, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-800 mt-2.5 shrink-0" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bloco 3: O Que Fazer na Hora */}
              <div className="bg-[#F0FDF4] border-2 border-emerald-500 rounded-[18px] p-4 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-800" aria-hidden="true" />
                  <h3 className="text-[18px] font-bold text-emerald-950">
                    O que fazer na hora
                  </h3>
                </div>
                <p className="text-[18px] text-emerald-950 leading-relaxed font-medium">
                  {activePill.whatToDoNow}
                </p>
              </div>
            </div>

            {/* Seção: Mini-Quiz Rápido (Teste seu Olhar) */}
            <section
              aria-labelledby="quiz-section-title"
              className="bg-white border-2 border-[#5B21B6] rounded-[20px] p-4 space-y-5 shadow-md mt-6"
            >
              <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3">
                <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center text-[#5B21B6]">
                  <Eye className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3
                    id="quiz-section-title"
                    className="text-[19px] font-extrabold text-[#1A1A2E]"
                  >
                    Mini-Quiz: Teste seu Olhar
                  </h3>
                  <p className="text-[14px] text-slate-600">
                    Responda às 2 situações para fixar o aprendizado.
                  </p>
                </div>
              </div>

              {/* Região ARIA para leitores de tela */}
              <div aria-live="polite" className="sr-only">
                {quizFeedbackLive}
              </div>

              {/* Perguntas */}
              <div className="space-y-6">
                {activePill.quiz.map((q, qIndex) => {
                  const selectedOptionId = quizAnswers[q.id];
                  const chosenOption = q.options.find((o) => o.id === selectedOptionId);

                  return (
                    <div key={q.id} className="space-y-3">
                      <p className="text-[18px] font-bold text-[#1A1A2E] leading-snug">
                        {qIndex + 1}. {q.question}
                      </p>

                      <div className="space-y-2">
                        {q.options.map((opt) => {
                          const isSelected = selectedOptionId === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                handleSelectQuizOption(
                                  q.id,
                                  opt.id,
                                  opt.isCorrect,
                                  opt.explanation
                                )
                              }
                              className={`w-full min-h-[52px] p-3.5 rounded-[14px] border-2 text-left text-[17px] font-semibold leading-snug flex items-center justify-between gap-3 transition-all cursor-pointer ${
                                isSelected
                                  ? opt.isCorrect
                                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950 ring-2 ring-emerald-600/20'
                                    : 'bg-red-50 border-red-600 text-red-950 ring-2 ring-red-600/20'
                                  : 'bg-white border-[#CBD5E1] text-[#1A1A2E] hover:border-purple-400'
                              }`}
                            >
                              <span>{opt.text}</span>
                              {isSelected && (
                                <span className="shrink-0">
                                  {opt.isCorrect ? (
                                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                                  ) : (
                                    <XCircle className="w-6 h-6 text-red-700" />
                                  )}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Card de Feedback Imediato Acolhedor */}
                      {chosenOption && (
                        <div
                          className={`p-3.5 rounded-[14px] border-2 text-[16px] leading-relaxed animate-fade-in ${
                            chosenOption.isCorrect
                              ? 'bg-[#F0FDF4] border-emerald-600 text-emerald-950'
                              : 'bg-[#FEF2F2] border-red-600 text-red-950'
                          }`}
                        >
                          <p className="font-bold flex items-center gap-1.5 mb-1">
                            {chosenOption.isCorrect ? (
                              <>
                                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                                <span>Resposta certa!</span>
                              </>
                            ) : (
                              <>
                                <AlertCircle className="w-5 h-5 text-red-700" />
                                <span>Atenção ao perigo:</span>
                              </>
                            )}
                          </p>
                          <p>{chosenOption.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Botão de Concluir Alerta (Só libera quando as 2 forem respondidas) */}
              {Object.keys(quizAnswers).length === activePill.quiz.length && (
                <button
                  type="button"
                  onClick={handleFinishPill}
                  className="w-full min-h-[56px] px-6 rounded-[14px] bg-[#5B21B6] hover:bg-[#4C1D95] active:scale-[0.99] text-white text-[18px] font-bold flex items-center justify-center gap-2 transition-transform cursor-pointer shadow-lg animate-bounce"
                >
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  <span>Concluir alerta e salvar progresso</span>
                </button>
              )}
            </section>
          </div>
        ) : subTab === 'alerts' ? (
          /* ======================================================== */
          /* 2. TELA PRINCIPAL DE ALERTAS (LISTA DE PÍLULAS)          */
          /* ======================================================== */
          <div className="space-y-4">
            {/* Banner Destacado no Topo (ALERTA DA SEMANA) */}
            <section
              aria-label="Alerta da Semana"
              className="bg-white border-4 border-[#D94E34] rounded-[22px] p-4.5 space-y-3 shadow-md relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#D94E34] text-white text-[13px] font-extrabold tracking-wide uppercase">
                  Alerta da Semana
                </span>
                <span className="text-[13px] font-bold text-slate-600 flex items-center gap-1">
                  <Eye className="w-4 h-4 text-[#D94E34]" aria-hidden="true" />
                  Urgente
                </span>
              </div>

              <div>
                <h2 className="text-[21px] font-extrabold text-[#1A1A2E] leading-tight">
                  Golpe do falso funcionário de banco
                </h2>
                <p className="text-[17px] text-slate-800 leading-snug mt-1.5">
                  Estão ligando pedindo código de SMS para &ldquo;desbloquear&rdquo; Pix. Banco de verdade nunca pede isso.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPillId('falso-funcionario')}
                className="w-full min-h-[52px] px-4 rounded-[14px] bg-[#D94E34] hover:bg-[#C23C23] active:scale-[0.99] text-white text-[17px] font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
              >
                <span>Abrir alerta e fazer quiz (2 min)</span>
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </section>

            {/* Indicador de Progresso Simples */}
            <div className="bg-white border-2 border-[#CBD5E1] rounded-[16px] px-4 py-3 flex items-center justify-between shadow-xs">
              <span className="text-[17px] font-bold text-[#1A1A2E]">
                Seu Progresso:
              </span>
              <span className="text-[16px] font-extrabold text-[#5B21B6] bg-purple-100 px-3 py-1 rounded-full">
                {completedCount} de {PILLS.length} alertas concluídos
              </span>
            </div>

            {/* Lista das 3 Pílulas Clicáveis */}
            <div className="space-y-3" role="list" aria-label="Lista de alertas de segurança">
              {PILLS.map((pill) => {
                const isDone = completedPills[pill.id];

                return (
                  <div
                    key={pill.id}
                    role="listitem"
                    className="bg-white border-2 border-[#CBD5E1] hover:border-purple-400 rounded-[18px] p-4 transition-all shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {isDone ? (
                            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Concluído
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                              <AlertCircle className="w-3.5 h-3.5" />
                              Pendente
                            </span>
                          )}
                          <span className="text-[13px] text-slate-500 font-medium">
                            {pill.durationMinutes} min
                          </span>
                        </div>

                        <h3 className="text-[18px] font-bold text-[#1A1A2E] leading-snug">
                          {pill.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedPillId(pill.id)}
                        className={`min-h-[48px] px-4 rounded-[12px] font-bold text-[15px] flex items-center gap-1 shrink-0 transition-all cursor-pointer ${
                          isDone
                            ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                            : 'bg-[#5B21B6] text-white hover:bg-[#4C1D95] shadow-xs'
                        }`}
                      >
                        <span>{isDone ? 'Rever' : 'Aprender'}</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Sub-aba Gestão Prática */
          <div className="bg-white border-2 border-[#CBD5E1] rounded-[20px] p-6 text-center space-y-3">
            <Shield className="w-12 h-12 text-[#5B21B6] mx-auto" aria-hidden="true" />
            <h3 className="text-[20px] font-bold text-[#1A1A2E]">
              Gestão Prática da Autônoma
            </h3>
            <p className="text-[17px] text-slate-700 leading-relaxed">
              Módulos rápidos sobre precificação de bolos, cálculo de respiro livre e separação de dinheiro físico em breve.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default LearnAlertsScreen;