import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck, Smartphone } from 'lucide-react';
import { formatPhoneMask } from '../utils/finance';

interface SovereignLoginProps {
  initialPhone: string;
  initialName: string;
  onLoginSuccess: (phone: string, name: string) => void;
}

export const SovereignLogin: React.FC<SovereignLoginProps> = ({
  initialPhone,
  initialName,
  onLoginSuccess,
}) => {
  const [phone, setPhone] = useState(initialPhone);
  const [name, setName] = useState(initialName);
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const cleanDigits = phone.replace(/\D/g, '');
  const isPhoneValid = cleanDigits.length >= 10;

  const handleRequestCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPhoneValid) {
      setError('Digite um número de celular com DDD para continuar.');
      return;
    }
    setError('');
    setStep('code');
  };

  const handleConfirmCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = code.replace(/\D/g, '');
    if (cleanCode.length !== 4) {
      setError('Digite os 4 números do código enviado para entrar.');
      return;
    }
    setError('');
    onLoginSuccess(phone, name.trim() || 'Maria');
  };

  return (
    <div className="min-h-dvh flex flex-col justify-between px-6 pt-10 pb-8 bg-[#FBF9F5]">
      <div className="space-y-8">
        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 text-[#226D54] font-medium text-[14px]">
            <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Respiro Seguro</span>
          </div>
          <h1 className="text-[24px] leading-[1.25] font-medium text-[#19272E] [text-wrap:balance]">
            Seu dinheiro do negócio e da casa em paz, sem depender de banco.
          </h1>
          <p className="text-[16px] leading-[1.5] text-[#4F616B]">
            Anote suas vendas e gastos em segundos para saber exatamente quanto pode usar sem apertar o mês.
          </p>
        </header>

        {step === 'phone' ? (
          <form id="login-phone-form" onSubmit={handleRequestCode} className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="user-name"
                className="block text-[15px] font-medium text-[#19272E]"
              >
                Como você prefere ser chamada?
              </label>
              <input
                id="user-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Maria"
                className="w-full h-[56px] px-4 rounded-[12px] bg-white border-[1.5px] border-[#E7E2D8] text-[16px] text-[#19272E] placeholder:text-[#4F616B]/60 focus:outline-none focus:border-[#19272E] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="user-phone"
                className="block text-[15px] font-medium text-[#19272E]"
              >
                Seu número de celular
              </label>
              <div className="relative">
                <Smartphone
                  className="w-5 h-5 text-[#4F616B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="user-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhoneMask(e.target.value));
                    if (error) setError('');
                  }}
                  placeholder="(11) 98765-4321"
                  className="w-full h-[56px] pl-12 pr-4 rounded-[12px] bg-white border-[1.5px] border-[#E7E2D8] text-[18px] font-medium tabular-nums text-[#19272E] placeholder:text-[#4F616B]/60 focus:outline-none focus:border-[#19272E] transition-colors"
                />
              </div>
              {error && (
                <p role="alert" className="text-[14px] text-[#BA2D2D] font-medium">
                  {error}
                </p>
              )}
            </div>
          </form>
        ) : (
          <form id="login-code-form" onSubmit={handleConfirmCode} className="space-y-5">
            <div className="p-4 rounded-[12px] bg-[#EBF5F0] border border-[#226D54]/30 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[14px] font-medium text-[#226D54]">
                  Código enviado para {phone}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStep('phone');
                    setCode('');
                    setError('');
                  }}
                  className="text-[13px] font-medium text-[#19272E] underline underline-offset-2 min-h-[40px] px-2"
                >
                  Alterar número
                </button>
              </div>
              <p className="text-[13px] text-[#19272E]">
                Código de acesso rápido no aparelho:{' '}
                <strong className="font-semibold tabular-nums">4829</strong>
              </p>
              <button
                type="button"
                onClick={() => {
                  setCode('4829');
                  setError('');
                }}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#226D54] min-h-[40px] px-3 rounded-[20px] bg-white border border-[#226D54]/40 hover:bg-[#FBF9F5] active:scale-[0.98] transition-transform"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Preencher código 4829
              </button>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="otp-code"
                className="block text-[15px] font-medium text-[#19272E]"
              >
                Digite o código de 4 números
              </label>
              <input
                id="otp-code"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.replace(/\D/g, '').slice(0, 4));
                  if (error) setError('');
                }}
                placeholder="0000"
                className="w-full h-[56px] px-4 rounded-[12px] bg-white border-[1.5px] border-[#E7E2D8] text-[22px] tracking-[0.35em] text-center font-semibold tabular-nums text-[#19272E] focus:outline-none focus:border-[#19272E] transition-colors"
              />
              {error && (
                <p role="alert" className="text-[14px] text-[#BA2D2D] font-medium">
                  {error}
                </p>
              )}
            </div>
          </form>
        )}

        <div className="p-4 rounded-[12px] bg-[#F2EFE9] border border-[#E7E2D8] flex items-start gap-3">
          <Lock className="w-5 h-5 text-[#226D54] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[13px] leading-[1.45] text-[#4F616B]">
            <strong className="font-medium text-[#19272E]">Privacidade local garantida:</strong>{' '}
            Seus dados ficam gravados apenas no seu aparelho. Nenhum banco tem acesso às suas anotações, vendas ou gastos da família.
          </p>
        </div>
      </div>

      <div className="pt-8">
        {step === 'phone' ? (
          <button
            type="submit"
            form="login-phone-form"
            className="w-full h-[56px] px-6 rounded-[12px] bg-[#C85A32] hover:bg-[#B24E29] active:scale-[0.99] text-white text-[15px] font-semibold tracking-[0.02em] flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>RECEBER CÓDIGO DE ENTRADA</span>
            <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            form="login-code-form"
            className="w-full h-[56px] px-6 rounded-[12px] bg-[#19272E] hover:bg-[#23353E] active:scale-[0.99] text-white text-[15px] font-semibold tracking-[0.02em] flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>ENTRAR NO MEU ESPAÇO</span>
            <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
};
