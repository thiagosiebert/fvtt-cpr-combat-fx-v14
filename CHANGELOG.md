# Registro de Alterações (Changelog)

Todas as alterações relevantes deste módulo estão documentadas neste arquivo.

## Versão 1.0.0 — Lançamento Inicial (Foundry VTT v14 / Sequencer + JB2A / pt-BR)

Criação e lançamento inicial do módulo **Combat FX & Sons — Cyberpunk RED**, desenvolvido para o **Foundry VTT v14** e integrado nativamente ao sistema **Cyberpunk RED v1.0.x (pt-BR)**, por **Thiago Siebert**.

### Recursos Principais
- **Automação completa via `createChatMessage`:** detecta automaticamente ataques (tiro único, tiro mirado, fogo automático e fogo supressivo), ataques de programas de Trilha-Redes, lesões críticas, falhas críticas (`1` no d10) e aplicação de dano (penetrado vs bloqueado pela armadura).
- **24 categorias pré-configuradas com caminhos oficiais JB2A Patreon (e fallback JB2A Free):**
  - Armas de Fogo & Explosivos: Pistola, Pistola Muito Pesada, Fuzil/SMG, Rajada (Fogo Automático/Supressivo), Espingarda em leque com flash de boca, Sniper (`jb2a.bullet.Snipe`), Lança-Granadas/Granada com explosão de estilhaços, Lança-Foguetes/Míssil com bola de fogo, Arcos/Bestas, Laser/Railgun/Plasma, Choque/Taser/PEM e Lança-Chamas.
  - Corpo a Corpo & Ciberarmas: Arma Branca Leve, Média/Pesada/Katana, Lâmina Térmica/Monofio/Kendachi, Garras Cibernéticas (*Wolvers/Rippers/Louva-a-Deus*), Desarmado, Artes Marciais e Arremesso.
  - Impactos, Armadura & Rede: Dano Aplicado (respingo de sangue), Armadura Bloqueou (faísca/ricochete metálico), Crítico (choque carmesim + tremor de câmera), Falha Crítica (clique metálico de arma travada) e Ataque de Programa de Netrunning.
- **15 efeitos sonoros integrados (`sounds/*.wav`):** sintetizados sob medida e prontos para uso imediato sem precisar instalar pacotes de áudio externos (todos substituíveis por arquivos `.ogg`/`.mp3`/`.wav` do próprio usuário).
- **Painel Visual de Personalização (`ApplicationV2`):** janela interativa em `pt-BR` com seletor nativo de áudio (`FilePicker`), acesso direto ao *Sequencer Database Viewer*, botão **▶ Testar** ao vivo e restauração de padrões.
- **Sincronização multiplayer sem duplicidade:** o disparo via Sequencer acontece apenas no cliente autor da rolagem, garantindo sincronia limpa para toda a mesa e stream.
- **API pública para Macros:** `game.modules.get("cpr-combat-fx").api` para acionar qualquer efeito em cenas narrativas.
