/**
 * Combat FX & Sons — Cyberpunk RED (Foundry VTT v14 / pt-BR)
 * Automatically plays JB2A + Sequencer animations and combat sound effects
 * in response to Cyberpunk RED attack, damage, armor ricochet, crit, and
 * netrunning chat cards.
 */
import {
  MODULE_ID,
  DEFAULT_PRESETS,
  classifyWeaponPreset,
  getEffectivePreset,
} from "./presets.js";
import { playCombatFX } from "./fx-engine.js";
import CPRCombatFXConfig from "./config-app.js";

function registerSettings() {
  game.settings.registerMenu(MODULE_ID, "configMenu", {
    name: "CPR_FX.menu.name",
    label: "CPR_FX.menu.label",
    hint: "CPR_FX.menu.hint",
    icon: "fa-solid fa-burst",
    type: CPRCombatFXConfig,
    restricted: true,
  });

  game.settings.register(MODULE_ID, "enabled", {
    name: "CPR_FX.settings.enabled.name",
    hint: "CPR_FX.settings.enabled.hint",
    scope: "client",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register(MODULE_ID, "enableAnimations", {
    name: "CPR_FX.settings.enableAnimations.name",
    hint: "CPR_FX.settings.enableAnimations.hint",
    scope: "client",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register(MODULE_ID, "enableSounds", {
    name: "CPR_FX.settings.enableSounds.name",
    hint: "CPR_FX.settings.enableSounds.hint",
    scope: "client",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register(MODULE_ID, "volume", {
    name: "CPR_FX.settings.volume.name",
    hint: "CPR_FX.settings.volume.hint",
    scope: "client",
    config: true,
    type: Number,
    range: { min: 0, max: 1, step: 0.05 },
    default: 0.65,
  });

  game.settings.register(MODULE_ID, "effectScale", {
    name: "CPR_FX.settings.effectScale.name",
    hint: "CPR_FX.settings.effectScale.hint",
    scope: "world",
    config: true,
    type: Number,
    range: { min: 0.5, max: 2.0, step: 0.1 },
    default: 1.0,
  });

  game.settings.register(MODULE_ID, "enableCameraShake", {
    name: "CPR_FX.settings.enableCameraShake.name",
    hint: "CPR_FX.settings.enableCameraShake.hint",
    scope: "client",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register(MODULE_ID, "playOnDamageApplied", {
    name: "CPR_FX.settings.playOnDamageApplied.name",
    hint: "CPR_FX.settings.playOnDamageApplied.hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register(MODULE_ID, "playOnCrit", {
    name: "CPR_FX.settings.playOnCrit.name",
    hint: "CPR_FX.settings.playOnCrit.hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register(MODULE_ID, "playOnFumble", {
    name: "CPR_FX.settings.playOnFumble.name",
    hint: "CPR_FX.settings.playOnFumble.hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register(MODULE_ID, "rollDelayMs", {
    name: "CPR_FX.settings.rollDelayMs.name",
    hint: "CPR_FX.settings.rollDelayMs.hint",
    scope: "client",
    config: true,
    type: Number,
    range: { min: 0, max: 2000, step: 50 },
    default: 0,
  });

  game.settings.register(MODULE_ID, "customOverrides", {
    scope: "world",
    config: false,
    type: Object,
    default: {},
  });
}

function resolveToken(tokenId, actorId) {
  if (!canvas?.tokens) return null;
  if (tokenId) {
    const byId = canvas.tokens.get(tokenId);
    if (byId) return byId;
  }
  if (actorId) {
    const byActor = canvas.tokens.placeables.find((t) => t.actor?.id === actorId);
    if (byActor) return byActor;
  }
  return null;
}

function resolveActor(token, actorId) {
  if (token?.actor) return token.actor;
  if (actorId) return game.actors?.get(actorId) ?? null;
  return null;
}

function getD10NaturalResult(message) {
  const roll = message.rolls?.[0];
  if (!roll?.dice?.length) return null;
  const d10 = roll.dice.find((d) => d.faces === 10);
  const first = d10?.results?.[0]?.result;
  return Number.isFinite(first) ? first : null;
}

function parseMessageDom(htmlString) {
  if (!htmlString || typeof DOMParser === "undefined") return null;
  const parser = new DOMParser();
  return parser.parseFromString(htmlString, "text/html");
}

async function handleChatMessage(message) {
  if (!game.settings.get(MODULE_ID, "enabled")) return;

  // Sequencer broadcasts to all clients automatically; run ONLY on the initiating client
  // so every player sees and hears each effect exactly once.
  const authorId = message.author?.id ?? message.user?.id;
  if (authorId !== game.user.id) return;

  const content = message.content || "";
  if (!content.includes("rollcard")) return;

  const doc = parseMessageDom(content);
  if (!doc) return;

  const rollTitle =
    doc.querySelector(".chat-rollTitle-stat .text-center")?.textContent?.trim() || "";

  const delayMs = Number(game.settings.get(MODULE_ID, "rollDelayMs")) || 0;
  const runDelayed = (fn) => {
    if (delayMs > 0) {
      setTimeout(() => fn().catch((e) => console.warn(`${MODULE_ID} | FX error:`, e)), delayMs);
    } else {
      fn().catch((e) => console.warn(`${MODULE_ID} | FX error:`, e));
    }
  };

  // 1. Attack Roll Card (Single Shot, Aimed, Autofire, Suppressive Fire)
  const attackLink = doc.querySelector('[data-action="rollDamage"]');
  if (attackLink) {
    const actorId = attackLink.dataset.actorId || message.speaker?.actor;
    const tokenId = attackLink.dataset.tokenId || message.speaker?.token;
    const itemId = attackLink.dataset.itemId;
    const attackType = attackLink.dataset.attackType || "attack";

    const sourceToken = resolveToken(tokenId, actorId);
    const sourceActor = resolveActor(sourceToken, actorId);
    const weapon = itemId ? sourceActor?.items?.get(itemId) : null;
    const targetTokens = Array.from(game.user.targets ?? []);

    const d10 = getD10NaturalResult(message);
    const isCrit = d10 === 10;
    const isFumble = d10 === 1;

    if (isFumble && game.settings.get(MODULE_ID, "playOnFumble")) {
      runDelayed(() =>
        playCombatFX("jamClick", {
          sourceToken,
          targetTokens: [],
        })
      );
      return;
    }

    const presetId = classifyWeaponPreset(weapon, attackType, rollTitle);
    runDelayed(() =>
      playCombatFX(presetId, {
        sourceToken,
        targetTokens,
        isCrit,
      })
    );
    return;
  }

  // 2. Netrunner Program Attack Card
  const programLink = doc.querySelector('[data-action="rollProgramDamage"]');
  if (programLink) {
    const actorId = programLink.dataset.actorId || message.speaker?.actor;
    const tokenId = programLink.dataset.tokenId || message.speaker?.token;
    const sourceToken = resolveToken(tokenId, actorId);
    const targetTokens = Array.from(game.user.targets ?? []);

    runDelayed(() =>
      playCombatFX("netAttack", {
        sourceToken,
        targetTokens,
      })
    );
    return;
  }

  // 3. Damage Roll Card — Critical Injury Highlight
  const damageLink = doc.querySelector('[data-action="applyDamage"]');
  if (damageLink) {
    const bonusDamage = Number(damageLink.dataset.bonusDamage) || 0;
    if (bonusDamage > 0 && game.settings.get(MODULE_ID, "playOnCrit")) {
      const targetTokens = Array.from(game.user.targets ?? []);
      const isHeadshot = damageLink.dataset.damageLocation === "head";
      runDelayed(() =>
        playCombatFX("critHit", {
          sourceToken: null,
          targetTokens,
          isHeadshot,
        })
      );
    }
    return;
  }

  // 4. Damage Application Card — Blood Splash vs Armor Ricochet
  const reverseLink = doc.querySelector('[data-action="reverseDamage"]');
  if (reverseLink && game.settings.get(MODULE_ID, "playOnDamageApplied")) {
    const actorId = reverseLink.dataset.actorId;
    const tokenId = reverseLink.dataset.tokenId;
    const hpReduction = Number(reverseLink.dataset.hpReduction) || 0;
    const isHeadshot = reverseLink.dataset.location === "head";
    const damagedToken = resolveToken(tokenId, actorId);

    const presetId = hpReduction > 0 ? "hitFlesh" : "armorRicochet";
    await playCombatFX(presetId, {
      sourceToken: null,
      targetTokens: damagedToken ? [damagedToken] : [],
      isHeadshot,
    });
  }
}

Hooks.once("init", () => {
  registerSettings();
  console.log(`${MODULE_ID} | Initialized (Foundry VTT v14 / Sequencer + JB2A / pt-BR)`);
});

Hooks.once("ready", () => {
  const mod = game.modules.get(MODULE_ID);
  if (mod) {
    mod.api = {
      presets: DEFAULT_PRESETS,
      getEffectivePreset,
      classifyWeaponPreset,
      playPreset: (presetId, opts = {}) => playCombatFX(presetId, opts),
      playBetween: (presetId, sourceToken, targetToken, extra = {}) =>
        playCombatFX(presetId, {
          sourceToken,
          targetTokens: targetToken ? [targetToken] : [],
          ...extra,
        }),
      openConfig: () => new CPRCombatFXConfig().render({ force: true }),
    };
  }
});

Hooks.on("createChatMessage", (message) => {
  handleChatMessage(message);
});
