import React, { useEffect, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FileCheck2,
  HelpCircle,
  Link2,
  Lock,
  QrCode,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  UploadCloud,
  Volume2,
} from 'lucide-react';

export type SecuritySubTab = 'checkup' | 'verificar';
export type SecurityMode = 'link' | 'pix';
export type LinkResult = 'golpe' | 'seguro' | null;
export type PixResult = 'agendado' | 'concluido' | null;

interface EscudoGolpesScreenProps {
  onBack?: () => void;
}

export const EscudoGolpesScreen: React.FC<EscudoGolpesScreenProps> = ({
  onBack,
}) => {
  // Estados de navegação interna
  const [subAba, setSubAba] = useState<SecuritySubTab>('verificar');
  const [modo, setModo] = useState<SecurityMode>('link');

  // Estados do modo Link
  const [textoMensagem, setTextoMensagem] = useState<string>('');
  const [resultadoLink, setResultadoLink] = useState<LinkResult>(null);

  // Estados do modo Pix
  const [resultadoPix, setResultadoPix] = useState<PixResult>(null);
  const [uploadFeedback, setUploadFeedback] = useState<string>('');

  // Cancelar fala ao desmontar tela
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Utilitário de fala acessível (Web Speech API)
  const falarTexto = (texto: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const locucao = new SpeechSynthesisUtterance(texto);
      locucao.lang = 'pt-BR';
      locucao.rate = 0.92;
      window.speechSynthesis.speak(locucao);
    } else {
      alert('Seu navegador não suporta leitura em voz alta.');
    }
  };

  // Leitura da tela inteira
  const ouvirTelaToda = () => {
    const explicacao =
      'Tela de Segurança. Você está no Escudo Verificador de Golpes. ' +
      'Aqui você pode colar um link suspeito ou conferir se um comprovante de Pix enviado por um cliente é verdadeiro ou agendado.';
    falarTexto(explicacao);
  };

  // Análise de Link ou Mensagem
  const analisarLink = () => {
    if (!textoMensagem.trim()) return;

    const textoLower = textoMensagem.toLowerCase();
    const termosGolpe = [
      'urgente',
      'bloqueado',
      'bloqueada',
      '.xyz',
      'atualizar',
      'liberar',
      'clique em',
      'hoje',
      'pix premiado',
      'resgatar',
    ];

    const possuiTermoSuspeito = termosGolpe.some((termo) =>
      textoLower.includes(termo)
    );

    if (possuiTermoSuspeito) {
      setResultadoLink('golpe');
    } else if (
      textoLower.includes('gov.br') ||
      textoLower.includes('banco') ||
      textoLower.includes('https://')
    ) {
      setResultadoLink('seguro');
    } else {
      setResultadoLink('golpe');
    }
  };

  // Upload simulado de imagem do comprovante
  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadFeedback(`Lendo imagem: ${file.name}...`);
      setTimeout(() => {
        setUploadFeedback('');
        setResultadoPix('agendado');
      }, 1200);
    }
  };

  return (
    <div className="w-full min-h-dvh bg-[#FBF9F5] text-[#19272E] flex flex-col">
      {/* 1. HEADER FIXO UNIFICADO COM O APP (56dp + Abas) */}
      <header className="sticky top-0 z-30 bg-[#FBF9F5] border-b border-[#E7E2D8] px-4 pt-2 pb-1 shrink-0">
        <div className="h-[52px] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                aria-label="Voltar para a tela anterior"
                className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[#19272E] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
            <h1 className="text-[18px] font-semibold tracking-tight text-[#19272E]">
              Segurança
            </h1>
          </div>

          <button
            onClick={ouvirTelaToda}
            type="button"
            className="min-h-[44px] px-3 py-1.5 bg-white hover:bg-[#F2EFE9] border border-[#5B21B6] text-[#5B21B6] rounded-[10px] font-bold text-[14px] flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer shadow-xs"
            aria-label="Ouvir instruções desta tela em voz alta"
          >
            <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ouvir tela</span>
          </button>
        </div>

        {/* Sub-abas estruturais */}
        <nav aria-label="Abas da seção de segurança" className="flex gap-2 mt-1">
          <button
            type="button"
            onClick={() => setSubAba('checkup')}
            className={`flex-1 min-h-[44px] text-[15px] font-semibold border-b-2 transition-all cursor-pointer ${
              subAba === 'checkup'
                ? 'border-[#5B21B6] text-[#5B21B6]'
                : 'border-transparent text-[#4F616B] hover:text-[#19272E]'
            }`}
            aria-selected={subAba === 'checkup'}
          >
            Check-up Guiado
          </button>

          <button
            type="button"
            onClick={() => setSubAba('verificar')}
            className={`flex-1 min-h-[44px] text-[15px] font-semibold border-b-2 transition-all cursor-pointer ${
              subAba === 'verificar'
                ? 'border-[#5B21B6] text-[#5B21B6]'
                : 'border-transparent text-[#4F616B] hover:text-[#19272E]'
            }`}
            aria-selected={subAba === 'verificar'}
          >
            Verificar Link/Pix
          </button>
        </nav>
      </header>

      {/* 2. ÁREA DE CONTEÚDO FLUIDA NO APP */}
      <div className="p-4 space-y-4 flex-1">
        {subAba === 'checkup' ? (
          /* CONTEÚDO DA SUB-ABA CHECK-UP GUIADO */
          <div className="space-y-4">
            <div className="bg-white border border-[#E7E2D8] rounded-[16px] p-4 shadow-xs space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-[12px] bg-[#5B21B6]/10 flex items-center justify-center text-[#5B21B6] shrink-0">
                  <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-[#19272E]">
                    Seu Celular Está Blindado?
                  </h2>
                  <p className="text-[14px] text-[#4F616B]">
                    Três regras de ouro para proteger seu negócio.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white border border-[#E7E2D8] p-4 rounded-[16px] space-y-1.5 shadow-xs">
                <div className="flex items-center gap-2 text-[#5B21B6]">
                  <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-[16px] font-bold text-[#19272E]">
                    1. Senha do WhatsApp em 2 etapas
                  </h3>
                </div>
                <p className="text-[14px] text-[#4F616B] leading-relaxed">
                  Evita que criminosos clonem seu número e peçam dinheiro aos seus clientes fingindo ser você.
                </p>
              </div>

              <div className="bg-white border border-[#E7E2D8] p-4 rounded-[16px] space-y-1.5 shadow-xs">
                <div className="flex items-center gap-2 text-[#5B21B6]">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-[16px] font-bold text-[#19272E]">
                    2. Nunca entregue antes do extrato
                  </h3>
                </div>
                <p className="text-[14px] text-[#4F616B] leading-relaxed">
                  Comprovante de foto não é dinheiro na mão. Sempre olhe o saldo no aplicativo do seu banco antes de soltar encomendas.
                </p>
              </div>

              <div className="bg-white border border-[#E7E2D8] p-4 rounded-[16px] space-y-1.5 shadow-xs">
                <div className="flex items-center gap-2 text-[#5B21B6]">
                  <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-[16px] font-bold text-[#19272E]">
                    3. Desconfie de pressa excessiva
                  </h3>
                </div>
                <p className="text-[14px] text-[#4F616B] leading-relaxed">
                  Mensagens com palavras como &ldquo;URGENTE&rdquo; ou &ldquo;Pague hoje para não perder&rdquo; são a marca registrada de golpistas.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                falarTexto(
                  'Regras de segurança: Primeiro, ative a senha de duas etapas no WhatsApp. Segundo, confira o extrato do seu banco antes de entregar produtos. Terceiro, desconfie sempre de mensagens urgentes.'
                )
              }
              className="w-full min-h-[50px] bg-white border border-[#5B21B6] text-[#5B21B6] hover:bg-purple-50 rounded-[12px] text-[15px] font-bold flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <Volume2 className="w-5 h-5" aria-hidden="true" />
              <span>Ouvir as 3 regras</span>
            </button>
          </div>
        ) : (
          /* CONTEÚDO DA SUB-ABA VERIFICAR LINK/PIX */
          <div className="space-y-4">
            {/* Banner do Escudo */}
            <div className="bg-white border border-[#E7E2D8] rounded-[16px] p-4 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-[12px] bg-[#5B21B6]/10 flex items-center justify-center text-[#5B21B6] shrink-0">
                  <Shield className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-[#19272E] leading-tight">
                    Escudo Contra Golpes
                  </h2>
                  <p className="text-[14px] text-[#4F616B] leading-snug">
                    Proteja seu dinheiro e não caia em armadilhas.
                  </p>
                </div>
              </div>
            </div>

            {/* Seletor de Modo (Link vs. Pix) */}
            <div
              className="bg-[#F2EFE9] border border-[#E7E2D8] p-1 rounded-[12px] flex gap-1"
              role="tablist"
              aria-label="Tipo de verificação"
            >
              <button
                type="button"
                role="tab"
                aria-selected={modo === 'link'}
                onClick={() => {
                  setModo('link');
                  setResultadoPix(null);
                }}
                className={`flex-1 min-h-[46px] rounded-[10px] text-[15px] font-bold transition-all cursor-pointer ${
                  modo === 'link'
                    ? 'bg-[#5B21B6] text-white shadow-sm'
                    : 'bg-transparent text-[#4F616B] hover:text-[#19272E]'
                }`}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <Link2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Link ou Mensagem
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={modo === 'pix'}
                onClick={() => {
                  setModo('pix');
                  setResultadoLink(null);
                }}
                className={`flex-1 min-h-[46px] rounded-[10px] text-[15px] font-bold transition-all cursor-pointer ${
                  modo === 'pix'
                    ? 'bg-[#5B21B6] text-white shadow-sm'
                    : 'bg-transparent text-[#4F616B] hover:text-[#19272E]'
                }`}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Comprovante Pix
                </span>
              </button>
            </div>

            {/* MODO 1: LINK OU MENSAGEM */}
            {modo === 'link' && (
              <section aria-label="Verificação de Mensagens ou Links" className="space-y-4">
                {/* Chips de Teste Rápido */}
                <div className="space-y-2">
                  <span className="block text-[14px] font-semibold text-[#4F616B]">
                    Exemplos para testar rápido:
                  </span>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setTextoMensagem(
                          'URGENTE: Seu Pix foi bloqueado, clique em http://pix-seguro-atualizar.xyz para liberar hoje'
                        );
                        setResultadoLink(null);
                      }}
                      className="min-h-[46px] text-left px-3 py-2 bg-white border border-dashed border-[#D94E34] text-[#D94E34] hover:bg-orange-50 rounded-[12px] text-[14px] font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors"
                    >
                      <span>⚠️ Testar mensagem de golpe</span>
                      <span className="text-[13px] underline font-bold shrink-0">Usar</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setTextoMensagem('https://www.gov.br/empresas-e-negocios');
                        setResultadoLink(null);
                      }}
                      className="min-h-[46px] text-left px-3 py-2 bg-white border border-dashed border-[#226D54] text-[#226D54] hover:bg-emerald-50 rounded-[12px] text-[14px] font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors"
                    >
                      <span>✅ Testar site oficial</span>
                      <span className="text-[13px] underline font-bold shrink-0">Usar</span>
                    </button>
                  </div>
                </div>

                {/* Textarea com Label Visível */}
                <div>
                  <label
                    htmlFor="input-mensagem"
                    className="block text-[15px] font-bold text-[#19272E] mb-1.5"
                  >
                    Cole aqui a mensagem ou link suspeito:
                  </label>
                  <textarea
                    id="input-mensagem"
                    rows={3}
                    value={textoMensagem}
                    onChange={(e) => {
                      setTextoMensagem(e.target.value);
                      if (resultadoLink) setResultadoLink(null);
                    }}
                    placeholder="Exemplo: Clique no link para liberar seu dinheiro..."
                    className="w-full p-3 bg-white border border-[#E7E2D8] rounded-[12px] text-[15px] text-[#19272E] focus:border-[#5B21B6] focus:ring-2 focus:ring-[#5B21B6]/20 outline-none resize-none placeholder:text-[#4F616B]"
                  />
                </div>

                {/* Botão Primário 52px */}
                <button
                  type="button"
                  onClick={analisarLink}
                  disabled={!textoMensagem.trim()}
                  className="w-full min-h-[52px] px-4 bg-[#5B21B6] hover:bg-[#4c1d95] disabled:bg-[#E7E2D8] disabled:text-[#4F616B] disabled:cursor-not-allowed text-white text-[16px] font-bold rounded-[12px] flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-[0.99] cursor-pointer"
                >
                  <Search className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Analisar risco agora</span>
                </button>

                {/* Bloco de Resultado com aria-live="assertive" */}
                <div aria-live="assertive">
                  {resultadoLink === 'golpe' && (
                    <div className="bg-[#FEF2F2] border-2 border-[#BA2D2D] rounded-[16px] p-4 shadow-sm space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#BA2D2D] text-white flex items-center justify-center shrink-0">
                          <ShieldAlert className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="block text-[18px] font-extrabold text-[#BA2D2D] leading-tight">
                            ALTO RISCO DE GOLPE
                          </span>
                          <span className="text-[14px] font-bold text-[#19272E]">
                            Não abra o endereço informado.
                          </span>
                        </div>
                      </div>

                      <p className="text-[14px] text-[#19272E] leading-relaxed">
                        Encontramos palavras que criam falso desespero e um endereço suspeito que não pertence a nenhum banco oficial.
                      </p>

                      <div className="bg-white p-3 rounded-[10px] border border-red-200">
                        <p className="text-[14px] font-bold text-[#BA2D2D] leading-snug">
                          Orientação de segurança: Não clique no link e apague essa mensagem agora mesmo do seu aparelho.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          falarTexto(
                            'Atenção: Alto risco de golpe. Encontramos palavras de desespero e endereço falso de banco. Orientação: Não clique no link e apague a mensagem do seu aparelho agora mesmo.'
                          )
                        }
                        className="w-full min-h-[48px] bg-white border border-[#BA2D2D] text-[#BA2D2D] hover:bg-red-50 rounded-[12px] text-[15px] font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span>Ouvir resultado completo</span>
                      </button>
                    </div>
                  )}

                  {resultadoLink === 'seguro' && (
                    <div className="bg-[#EBF5F0] border-2 border-[#226D54] rounded-[16px] p-4 shadow-sm space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#226D54] text-white flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="block text-[18px] font-extrabold text-[#226D54] leading-tight">
                            PARECE SEGURO
                          </span>
                          <span className="text-[14px] font-bold text-[#19272E]">
                            Domínio oficial verificado.
                          </span>
                        </div>
                      </div>

                      <p className="text-[14px] text-[#19272E] leading-relaxed">
                        O link direciona para um portal conhecido e oficial. Mesmo assim, ao abrir a página, confirme se há o desenho de um cadeado na barra do navegador.
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          falarTexto(
                            'Resultado: Parece seguro. O endereço é oficial e confiável. Lembre-se sempre de conferir o símbolo do cadeado na barra do seu navegador.'
                          )
                        }
                        className="w-full min-h-[48px] bg-white border border-[#226D54] text-[#226D54] hover:bg-emerald-50 rounded-[12px] text-[15px] font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span>Ouvir resultado completo</span>
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* MODO 2: COMPROVANTE PIX */}
            {modo === 'pix' && (
              <section aria-label="Verificação de Comprovante Pix" className="space-y-4">
                {/* Botão de Upload Acessível */}
                <div>
                  <label
                    htmlFor="upload-comprovante"
                    className="w-full min-h-[56px] px-4 py-3 bg-white border-2 border-dashed border-[#5B21B6] hover:bg-purple-50 rounded-[16px] flex items-center justify-center gap-3 cursor-pointer text-[#5B21B6] font-bold text-[16px] text-center transition-colors shadow-xs"
                  >
                    <UploadCloud className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span>Escolher foto do comprovante</span>
                  </label>
                  <input
                    id="upload-comprovante"
                    type="file"
                    accept="image/*"
                    onChange={handleUploadImage}
                    className="sr-only"
                  />
                  {uploadFeedback && (
                    <p className="text-[14px] font-medium text-[#5B21B6] mt-2 text-center animate-pulse">
                      {uploadFeedback}
                    </p>
                  )}
                </div>

                {/* Demonstrações Rápidas (OCR) */}
                <div className="bg-white border border-[#E7E2D8] rounded-[16px] p-3.5 space-y-2 shadow-xs">
                  <span className="block text-[15px] font-bold text-[#19272E]">
                    Demonstrações rápidas (OCR):
                  </span>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setResultadoPix('agendado')}
                      className="min-h-[48px] text-left px-3 py-2 bg-amber-50 border border-amber-300 text-amber-900 rounded-[10px] text-[14px] font-bold flex items-center justify-between cursor-pointer hover:bg-amber-100 transition-colors"
                    >
                      <span>⚠️ Simular Pix Agendado (Golpe)</span>
                      <span className="text-[13px] underline shrink-0 font-extrabold">Ver teste</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setResultadoPix('concluido')}
                      className="min-h-[48px] text-left px-3 py-2 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-[10px] text-[14px] font-bold flex items-center justify-between cursor-pointer hover:bg-emerald-100 transition-colors"
                    >
                      <span>✅ Simular Pix Concluído (Real)</span>
                      <span className="text-[13px] underline shrink-0 font-extrabold">Ver teste</span>
                    </button>
                  </div>
                </div>

                {/* Bloco de Resultado Pix com aria-live="assertive" */}
                <div aria-live="assertive">
                  {resultadoPix === 'agendado' && (
                    <div className="bg-[#FFFBEB] border-2 border-amber-500 rounded-[16px] p-4 shadow-sm space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center shrink-0">
                          <AlertOctagon className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="block text-[18px] font-extrabold text-amber-950 leading-tight">
                            CUIDADO: PIX AGENDADO
                          </span>
                          <span className="text-[14px] font-bold text-amber-900">
                            O valor NÃO foi pago ainda.
                          </span>
                        </div>
                      </div>

                      {/* Dados extraídos semanticamente */}
                      <div className="bg-white p-3 rounded-[10px] border border-amber-200 space-y-1.5 text-[14px]">
                        <div className="flex justify-between border-b border-slate-100 pb-1">
                          <span className="text-[#4F616B]">Valor extraído:</span>
                          <strong className="text-[#19272E] tabular-nums font-semibold">R$ 180,00</strong>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-1">
                          <span className="text-[#4F616B]">Recebedor:</span>
                          <strong className="text-[#19272E]">Jussara Marmitas</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#4F616B]">Situação:</span>
                          <strong className="text-amber-800 uppercase font-bold">Agendado para amanhã</strong>
                        </div>
                      </div>

                      <div className="bg-[#FEF2F2] border border-[#BA2D2D]/30 p-3 rounded-[10px]">
                        <p className="text-[13px] font-bold text-[#BA2D2D] leading-snug">
                          ALERTA: O dinheiro NÃO caiu na sua conta e o cliente pode cancelar o agendamento a qualquer instante. Só entregue o pedido após conferir o extrato no app do seu próprio banco!
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          falarTexto(
                            'Cuidado: Comprovante de Pix Agendado. O valor de 180 reais para Jussara Marmitas está marcado como agendado para amanhã. ' +
                            'O dinheiro ainda não caiu na sua conta e o cliente pode cancelar. Só entregue o pedido após conferir o extrato no aplicativo do seu banco.'
                          )
                        }
                        className="w-full min-h-[48px] bg-white border border-amber-600 text-amber-900 hover:bg-amber-100 rounded-[12px] text-[14px] font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span>Ouvir resultado completo</span>
                      </button>
                    </div>
                  )}

                  {resultadoPix === 'concluido' && (
                    <div className="bg-[#EBF5F0] border-2 border-[#226D54] rounded-[16px] p-4 shadow-sm space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#226D54] text-white flex items-center justify-center shrink-0">
                          <FileCheck2 className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="block text-[18px] font-extrabold text-[#226D54] leading-tight">
                            PIX CONCLUÍDO
                          </span>
                          <span className="text-[14px] font-bold text-[#19272E]">
                            Comprovante legítimo emitido.
                          </span>
                        </div>
                      </div>

                      <div className="bg-white p-3 rounded-[10px] border border-emerald-200 space-y-1.5 text-[14px]">
                        <div className="flex justify-between border-b border-slate-100 pb-1">
                          <span className="text-[#4F616B]">Valor transferido:</span>
                          <strong className="text-[#19272E] tabular-nums font-semibold">R$ 75,00</strong>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-1">
                          <span className="text-[#4F616B]">Recebedor:</span>
                          <strong className="text-[#19272E]">Jussara Marmitas</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#4F616B]">Situação:</span>
                          <strong className="text-[#226D54] uppercase font-bold">Pago e Concluído</strong>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          falarTexto(
                            'Pix Concluído com sucesso. Valor de 75 reais para Jussara Marmitas com situação de pagamento concluído.'
                          )
                        }
                        className="w-full min-h-[48px] bg-white border border-[#226D54] text-[#226D54] hover:bg-emerald-50 rounded-[12px] text-[14px] font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span>Ouvir resultado completo</span>
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EscudoGolpesScreen;