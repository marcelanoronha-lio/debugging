Conectadas Hub

Gestão de caixa com IA, acessível e blindada contra golpes, feita para mulheres empreendedoras.
MVP desenvolvido no hackathon Conectadas (04 a 06/12/2026). 
Todos os dados, personas e transações do protótipo são fictícios.

Sobre o projeto
O Conectadas Hub é uma plataforma mobile-first de gestão de caixa assistida por IA para mulheres empreendedoras de 30 a 60 anos, especialmente as que atuam na informalidade, estão em situação de vulnerabilidade digital ou têm alguma deficiência.
Muitas delas misturam o dinheiro da casa com o do negócio, já caíram em golpes de falso Pix e são excluídas de ferramentas financeiras por barreiras de linguagem ou de acessibilidade. O Conectadas Hub tem como objetivo reunir em uma única jornada a Gestão de caixa, Acessibilidade Nativa e Segurança de Letramento Digital.  

Funcionalidades do MVP
- Onboarding multimodal inclusivo
- Tradutor de "economês" e documentos
- Check-up guiado de blindagem digital
- Registro por voz, WhatsApp e conta simulada
- Separador inteligente "Casa vs. Negócio"
- Escudo verificador de golpes (links e Pix)
- Detector de dívidas (simulador de juros)
- Pílulas e banners anti-golpes
- Micro-trilhas de gestão prática
- Painel de saúde do caixa (voz e visual)

Como navegar
- Entrada e adaptação sensorial: escolha entre Leitor de Tela e Voz, Libras e Linguagem Simples ou Padrão Simplificado.
- Check-up de blindagem digital: verificação em duas etapas e permissões básicas.
- Registro natural do caixa: vendas e despesas por voz, texto ou toque, com separação automática casa vs. negócio.
- Escudo preventivo: verificação rápida de Pix, links ou propostas de empréstimo suspeitas.
- Capacitação curta: pílulas e micro-trilhas com simuladores de golpes.
- Consolidação do caixa: quanto entrou, quanto saiu e quanto sobrou.

Estrutura do app
Após o onboarding, a navegação acontece pela barra inferior fixa, com quatro abas:

Registrar: Registro de entradas e saídas em formato de conversa com o assistente; acesso ao Separador Casa vs. Negócio
Painel: Saúde do caixa: entradas, despesas do negócio, sobra real e dias com venda, com filtro por período
Segurança: Check-up guiado do celular e Escudo Verificador de links e comprovantes de Pix
Aprender: Pílulas anti-golpe com quiz, micro-trilhas de gestão, Tradutor de "economês" e simulador de dívida

Em desktop, o app é exibido dentro de uma moldura que simula um smartphone (cerca de 390×844).

Tecnologias utilizadas
- React 19: interface e estado dos componentes
- TypeScript: tipagem estática
- Vite: servidor de desenvolvimento e build
- Tailwind CSS 4: estilização
- Lucide React: ícones
- Web Speech API (speechSynthesis): leitura em voz alta em português do Brasil
- ESLint + typescript-eslint: padronização de código
- Este é um protótipo de front-end: não há backend, e os dados vivem apenas na memória durante a sessão.

Pré-requisitos
Node.js 18 ou superior (recomendado: versão LTS atual)
npm (já incluído no Node.js)
Git (opcional, para clonar o repositório)
Um navegador moderno (Chrome, Edge, Firefox ou Safari). A leitura em voz alta depende do suporte do navegador à Web Speech API.

Instalação e execução
# 1. Clone o repositório
git clone <URL-DO-REPOSITORIO>
cd debugging

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
Depois, abra no navegador o endereço exibido no terminal (por padrão, http://localhost:5173).

Scripts disponíveis
npm run dev: Inicia o servidor de desenvolvimento com HMR
npm run build: Verifica os tipos (tsc -b) e gera o build de produção em dist/
npm run preview: Serve localmente o build de produção
npm run lint: Executa o ESLint em todo o projeto


Estrutura do projeto
src/
├── App.tsx                  # Orquestra onboarding, abas e estado compartilhado
├── main.tsx                 # Ponto de entrada
├── index.css                # Importa o Tailwind
├── types/
│   └── conectadas.ts        # Tipos do domínio (transações, perfis, quizzes, etc.)
├── hooks/
│   └── useSpeech.ts         # Hook de leitura em voz alta (pt-BR)
└── components/
    ├── common/              # AccessibleHeader, LibrasContainer, BottomNav
    ├── onboarding/          # OnboardingMultimodal
    ├── caixa/               # RegistroCaixa, SeparadorCasaNegocio
    ├── painel/              # PainelSaudeCaixa
    ├── seguranca/           # CentralSeguranca
    └── aprender/            # CentralAprender

Acessibilidade
- Cabeçalho com botão de ouvir a instrução da tela em todas as telas principais
- Janela de intérprete virtual de Libras com legendas
- Textos curtos, em linguagem simples, e glossário que traduz o "economês"
- Elementos semânticos e rótulos ARIA para leitores de tela
- Meta de validação: 100% dos fluxos do MVP navegáveis sem ajuda de terceiros, via leitor de tela, Libras e linguagem simples

Equipe
- Ana Luiza Rosa
- Bruna Fernandes
- Fernanda Braga
- Marcela Noronha
- Thaís Monteiro
