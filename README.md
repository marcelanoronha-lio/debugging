# Conectadas Hub

**Plataforma de soberania financeira e proteção digital para microempreendedoras**

Projeto desenvolvido pela equipe **DEBUGGING** para o **Hackathon Conectadas 2026**
Desafio 1 — *Crédito sem Barreiras* (integrado transversalmente aos Desafios 2 — Acessibilidade e 3 — Segurança e Letramento Digital)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/Licença-MIT-green)

---

## Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Para quem é](#-para-quem-é)
- [A jornada do app](#-a-jornada-do-app)
- [Módulos transversais](#-módulos-transversais)
- [Tecnologias](#️-tecnologias)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Como rodar localmente](#-como-rodar-localmente)
- [Acessibilidade](#-acessibilidade)
- [Segurança e privacidade](#-segurança-e-privacidade)
- [Roadmap](#️-roadmap)
- [Equipe](#-equipe-debugging)
- [Uso de IA](#-uso-de-ia)
- [Licença](#-licença)

---

## Sobre o projeto

No Brasil, mulheres empreendedoras recebem uma fatia muito menor do crédito concedido a pequenos negócios e pagam juros mais altos que os homens, mesmo tendo uma das taxas de inadimplência mais baixas do mercado. Essa dificuldade se soma a dois outros gargalos: baixíssima acessibilidade digital para pessoas com deficiência e um volume alto de golpes financeiros que atingem, principalmente, mulheres em situação de vulnerabilidade.

O **Conectadas Hub** nasce para endereçar essas três frentes ao mesmo tempo. É uma plataforma pensada em **Desenho Universal** que ajuda a microempreendedora a:

- registrar o caixa do negócio sem precisar entender de contabilidade;
- separar o dinheiro da casa do dinheiro do negócio;
- se proteger de golpes e comprovantes de Pix falsos ou agendados;
- transformar a regularidade das suas vendas em prova de capacidade de pagamento para conseguir crédito justo.

## Para quem é

O app foi desenhado a partir de três personas representativas do público prioritário — mulheres microempreendedoras (MEI ou informais), majoritariamente entre 30 e 60 anos, em situação de vulnerabilidade socioeconômica, com deficiência sensorial e/ou baixo letramento digital/financeiro:

| Persona | Perfil | Principal barreira |
|---|---|---|
| **Jussara**, 46 | Cozinheira informal e mãe solo | Mistura o dinheiro de casa com o do negócio e já caiu em golpe de Pix agendado |
| **Camila**, 29 | Artesã surda, usuária nativa de Libras | Trava diante do "economês" bancário |
| **Beatriz**, 37 | Massoterapeuta com deficiência visual | Usa leitor de tela e não consegue auditar comprovantes em imagem nem gráficos |

## A jornada do app

O fluxo principal — o **Fluxo Nuclear de Constância Financeira** — é composto por seis etapas sequenciais:

1. **Acesso Soberano** (`SovereignLogin`) — login sem senha, por código enviado via WhatsApp/SMS.
2. **O Espelho da Tranquilidade** (`HomeMirror`) — tela inicial com os **2 Potes** (Negócio x Casa) e a **Sobra Segura**, o respiro financeiro livre para gastar.
3. **Captura do Objeto Sol** (`VoiceCaptureSheet`) — registro de entradas e saídas por voz ou toque rápido, com classificação automática nos potes.
4. **Consolidação do Objeto Derivado** (`ConsistencyProof`) — visão da constância do caixa em janelas de 7, 30 e 90 dias (ex.: "ativa em 26 dos últimos 30 dias").
5. **O Confronto Cognitivo** (`LoanSimulator`) — simulador que usa a Sobra Segura como teto e classifica propostas de crédito em diagnósticos simples (*Crédito para Fazer Render*, *Risco de Sufoco*, *Armadilha que Engole o Lucro*).
6. **Emancipação e Entrega** (`EvidentiaryReceipt`) — geração do **Rastro Probatório**, um comprovante de regularidade financeira em linguagem simples, com leitura em voz alta, para apresentar a cooperativas de crédito.

## Módulos transversais

- **Escudo Verificador de Golpes** (`EscudoGolpesScreen`) — analisa comprovantes de Pix (distinguindo Pix agendado de concluído) e verifica links e mensagens suspeitas, sempre com opção de ouvir o resultado em voz alta.
- **Aprender** (`LearnAlertsScreen`) — conteúdo educativo sobre golpes financeiros e letramento digital em formato acessível.
- **Perfil Soberano** (`UserProfileView`) — calibração dos potes e do ciclo financeiro, suporte humanizado e botão de descarte definitivo dos dados do aparelho.

## Tecnologias

- **[React 19](https://react.dev/)** + **[TypeScript](https://www.typescriptlang.org/)**
- **[Vite](https://vitejs.dev/)** como bundler e servidor de desenvolvimento
- **[Tailwind CSS 4](https://tailwindcss.com/)** para estilização (shell mobile, viewport 390×844)
- **[lucide-react](https://lucide.dev/)** para ícones
- **[motion](https://motion.dev/)** para microanimações
- **Web Speech API** nativa do navegador para reconhecimento e síntese de voz (sem custo de servidor)
- Persistência **local-first** via `localStorage` do dispositivo — nenhum dado financeiro sai do aparelho da usuária

## Estrutura do projeto

```
conectadas-hub/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── metadata.json
├── .env.example
└── src/
    ├── main.tsx                   # Ponto de entrada da aplicação
    ├── App.tsx                    # Shell mobile e orquestrador das telas/etapas
    ├── index.css                  # Tema Tailwind (cores, tipografia)
    ├── components/
    │   ├── SovereignLogin.tsx       # Etapa 1 — Acesso Soberano
    │   ├── HomeMirror.tsx           # Etapa 2 — Espelho da Tranquilidade
    │   ├── VoiceCaptureSheet.tsx    # Etapa 3 — Captura por voz/toque
    │   ├── ConsistencyProof.tsx     # Etapa 4 — Constância do caixa
    │   ├── LoanSimulator.tsx        # Etapa 5 — Simulador de Parcela Segura
    │   ├── EvidentiaryReceipt.tsx   # Etapa 6 — Rastro Probatório
    │   ├── EscudoGolpesScreen.tsx   # Escudo Verificador de Golpes
    │   ├── LearnAlertsScreen.tsx    # Módulo Aprender
    │   └── UserProfileView.tsx      # Perfil Soberano
    ├── data/
    │   └── seedData.ts            # Dados fictícios de demonstração
    ├── types/
    │   └── respiro.ts             # Tipos (Transaction, SafetyMetrics, LoanSimulation...)
    └── utils/
        └── finance.ts            # Regras de cálculo dos potes, sobra segura e simulação
```

## Como rodar localmente

**Pré-requisitos:** [Node.js](https://nodejs.org/) 18+

```bash
# 1. Clone o repositório
git clone https://github.com/<seu-usuario>/<seu-repositorio>.git
cd <seu-repositorio>

# 2. Instale as dependências
npm install

# 3. (Opcional) configure variáveis de ambiente para as integrações futuras do roadmap
cp .env.example .env.local

# 4. Rode em modo de desenvolvimento
npm run dev
```

Outros scripts disponíveis:

```bash
npm run build     # build de produção (pasta dist/)
npm run preview   # pré-visualiza o build de produção
npm run lint      # checagem de tipos com tsc --noEmit
```

A aplicação sobe em `http://localhost:3000`.

## ♿ Acessibilidade

O app segue princípios de **Desenho Universal** alinhados à WCAG 2.1:

- alto contraste entre texto e fundo;
- alvos de toque generosos (botões com no mínimo 48–56px de altura);
- estrutura linear e compatível com leitores de tela (TalkBack/VoiceOver);
- feedback em voz alta (`aria-live`) para ações importantes;
- eliminação de "economês" e linguagem simples em todas as telas.

## Segurança e privacidade

- **Local-first**: os registros financeiros ficam salvos no `localStorage` do próprio aparelho da usuária — nada é enviado a servidores externos nesta versão do MVP.
- Botão de **descarte definitivo** dos dados, acessível pelo Perfil Soberano.
- Todos os dados de demonstração (`seedData.ts`) são **fictícios e simulados**, em conformidade com a LGPD.

## Roadmap

- **Curto prazo:** integração com a API Oficial do WhatsApp (Meta Cloud API) para lançamentos por mensagem de voz/texto.
- **Médio prazo:** conexão via Open Finance para consolidação automática de extratos e salas de mentoria com suporte em Libras.

## Equipe DEBUGGING

Projeto idealizado e desenvolvido por:

- Ana Luiza Rosa
- Bruna Fernandes
- Fernanda Gabriela Braga
- Marcela Noronha
- Thaís Monteiro

## Uso de IA

Em conformidade com o edital do Hackathon Conectadas 2026 (item 8.5), a equipe declara o uso das seguintes ferramentas de IA como apoio ao desenvolvimento: **AI Studio & Gemini** (estruturação de prompts e lógica de extração monetária), **Stitch** (prototipagem de interface) e **Claude & ChatGPT** (pesquisa de mercado, síntese de evidências e redação do relatório técnico). O código e o design da solução foram desenvolvidos e revisados pela equipe.

## Licença

Distribuído sob a licença **MIT**. Os dados utilizados no protótipo são 100% fictícios e simulados.
