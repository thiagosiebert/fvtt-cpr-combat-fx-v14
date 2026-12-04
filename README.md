# Combat FX & Sons — Cyberpunk RED (Sequencer + JB2A / Foundry VTT v14 / pt-BR)

Módulo de efeitos visuais e sonoros de combate feito sob medida para **Cyberpunk RED** no **Foundry VTT v14**. Ele se integra automaticamente às rolagens da ficha e do **Combat HUD Tático**, disparando animações do **JB2A (Patreon e Free)** via **Sequencer** sincronizadas com **15 efeitos sonoros embutidos** — tudo configurável em Português do Brasil (`pt-BR`).

> **Autor e manutenção:** [Thiago Siebert](https://github.com/thiagosiebert)

---

## O que este módulo faz?

Basta marcar um alvo (tecla **`T`** ou modo *Escolher Alvo* do Combat HUD) e rolar seu ataque ou aplicar dano normalmente. O módulo identifica automaticamente a arma, o modo de disparo e o resultado:

- **Armas de Fogo & Explosivos:**
  - **Pistolas, SMGs e Fuzis (tiro único):** projétil traçante com impacto no alvo e som dedicado.
  - **Fogo Automático / Fogo Supressivo:** rajada sequencial de múltiplos projéteis com dispersão tática e som de rajada.
  - **Espingarda:** disparo simultâneo em leque + flash na boca do cano + estrondo de escopeta.
  - **Fuzil de Precisão (Sniper):** feixe supersônico (`jb2a.bullet.Snipe`) + estampido longo.
  - **Lança-Granadas / Granadas & Lança-Foguetes:** trajetória do projétil/míssil seguida de explosão com estilhaços/bola de fogo + tremor de câmera cinematográfico.
  - **Armas Exóticas por Palavra-Chave (`pt-BR` e `EN`):** identifica automaticamente **Laser / Railgun / Plasma**, **Choque / Taser / PEM / Micro-ondas** e **Lança-Chamas / Incendiária**.
- **Corpo a Corpo & Ciberarmas:**
  - **Facas, Espadas e Katanas:** cortes metálicos direcionados ao alvo.
  - **Lâmina Térmica / Monofio / Kendachi:** corte flamejante especial.
  - **Garras Cibernéticas (*Wolvers / Rippers / Lâminas Louva-a-Deus*):** arranhão carmesim sobre o alvo.
  - **Desarmado e Artes Marciais:** impacto de soco ou sequência rápida de golpes (*Flurry of Blows*).
- **Impacto Real, Armadura, Críticos & Falhas:**
  - **Dano Aplicado (`PV reduzidos > 0`):** respingo de sangue/impacto sobre o token atingido (ampliado em tiros na cabeça!).
  - **Armadura Bloqueou Todo o Dano (`PV reduzidos = 0`):** faísca elétrica azul + som metálico de ricochete!
  - **Sucesso Crítico (`10` no d10) ou Lesão Crítica (dano bônus > 0):** explosão carmesim + som dramático + tremor de câmera.
  - **Falha Crítica (`1` no d10):** clique metálico de arma travando + pequena faísca no atacante.
  - **Ataque de Programa (Netrunning):** disparo ciberazul elétrico.
- **15 Sons Integrados + 100% Personalizável:** já vem pronto com efeitos sonoros próprios (`.wav`), mas o Mestre pode trocar **qualquer animação JB2A/WebM** ou **qualquer áudio `.ogg`/`.mp3`/`.wav`** pelo painel visual!

---

## Pré-requisitos

- **Foundry VTT:** v14 (verificado na v14; compatível com v12–v14)
- **Sistema:** [Cyberpunk RED (v14 / pt-BR)](https://github.com/thiagosiebert/fvtt-cyberpunk-red-v14) (`cyberpunk-red-core` v1.0.x+)
- **Módulos recomendados/necessários:**
  - **Sequencer** *(obrigatório para animações visuais)*
  - **JB2A Patreon** *(recomendado)* ou **JB2A Free** *(fallback automático caso algum efeito Patreon não exista)*

---

## Instalação no Foundry VTT v14

1. No Foundry VTT, acesse **Módulos Complementares** (*Add-on Modules*) → **Instalar Módulo**.
2. No campo **URL do Manifesto**, cole o link abaixo e clique em **Instalar**:
   ```text
   https://github.com/thiagosiebert/fvtt-cpr-combat-fx-v14/releases/latest/download/module.json
   ```
3. Abra seu mundo de **Cyberpunk RED**, acesse **Configurações do Jogo** → **Gerenciar Módulos** e ative:
   - **Sequencer**
   - **JB2A Patreon** *(ou JB2A Free)*
   - **Combat FX & Sons — Cyberpunk RED (Sequencer + JB2A / v14 / pt-BR)**

---

## Como usar (Passo a Passo)

### 1. Em combate (zero configuração obrigatória)
1. **Selecione o token atacante** no mapa.
2. **Marque o token alvo** passando o mouse sobre ele e pressionando **`T`** *(ou simplesmente clicando em **ATQ** se estiver usando o modo "Escolher Alvo" do **Combat HUD Tático**)*.
3. **Role o ataque** (pela ficha ou pelo Combat HUD) → a animação e o som disparam automaticamente para todos os jogadores na cena!
4. **Aplique o dano** pelo cartão no chat → se o dano passar pela armadura, aparece impacto de sangue; se a armadura segurar tudo, sai faísca metálica com som de ricochete!

### 2. Personalizar animações, áudios e testar ao vivo (Mestre)
1. Vá em **Configurações do Jogo → Configurar Ajustes → Combat FX & Sons — Cyberpunk RED**.
2. Ajuste opções rápidas como **Volume**, **Escala das Animações**, **Tremor de Câmera** e **Atraso após Rolagem (ms)** *(dica: se você usa **Dice So Nice!**, coloque `400` a `600` ms para o tiro disparar exatamente quando o dado parar de rolar!)*.
3. Clique em **Abrir Painel Combat FX** para abrir o configurador visual:
   - Ative ou desative cada categoria individualmente.
   - Cole outro caminho do **JB2A** (use o botão **Abrir Sequencer Database Viewer** no rodapé para pesquisar) ou de um arquivo `.webm`.
   - Clique no ícone de **pasta** ao lado do campo de áudio para escolher qualquer `.ogg`, `.mp3` ou `.wav` do seu servidor Foundry.
   - Clique em **▶ Testar** para ouvir o som e ver a animação ao vivo entre seu token selecionado e o token marcado como alvo!
   - Clique em **Salvar Alterações**.

### 3. API para Macros (cenas narrativas / stream)
Você pode disparar qualquer efeito via macro de script:
```js
const fx = game.modules.get("cpr-combat-fx").api;
const atacante = canvas.tokens.controlled[0];
const alvo = Array.from(game.user.targets)[0];

// Dispara uma explosão de míssil entre atacante e alvo
fx.playBetween("rocket", atacante, alvo);

// Ou dispara um ricochete / impacto crítico direto no alvo
fx.playPreset("critHit", { targetTokens: [alvo] });
```

---

## Estrutura do Projeto

```text
fvtt-cpr-combat-fx-v14/
├── languages/
│   ├── pt-BR.json          # Tradução completa em Português do Brasil
│   └── en.json             # Textos em Inglês
├── scripts/
│   ├── config-app.js       # Painel visual ApplicationV2 para personalização e teste ao vivo
│   ├── fx-engine.js        # Motor de coreografia Sequencer + JB2A + Áudio + Tremor de câmera
│   ├── main.js             # Registro de configurações, hook createChatMessage e API de macros
│   └── presets.js          # 24 presets JB2A verificados, resolvedor de fallback e classificador
├── sounds/                 # 15 efeitos sonoros de combate integrados (.wav)
├── styles/
│   └── combat-fx.css       # Estilo Cyberpunk do configurador AppV2
├── templates/
│   └── config.hbs          # Template Handlebars do configurador
├── CHANGELOG.md            # Registro de versões
├── LICENSE                 # Licença MIT
├── module.json             # Manifesto Foundry VTT v14
└── README.md               # Documentação e guia de uso
```

---

## Créditos e Licença

- **Desenvolvimento, áudio sintetizado e localização pt-BR:** [Thiago Siebert](https://github.com/thiagosiebert)
- **Integrações:** [Sequencer](https://foundryvtt.com/packages/sequencer) e [JB2A — Jules & Ben's Animated Assets](https://www.jb2a.com/)
- **Licença:** [MIT](./LICENSE)
