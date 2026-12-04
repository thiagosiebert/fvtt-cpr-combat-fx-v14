export const MODULE_ID = "cpr-combat-fx";
export const SOUNDS_BASE = `modules/${MODULE_ID}/sounds`;

/**
 * Default Combat FX presets using verified JB2A Patreon database paths
 * with automatic JB2A Free fallback chains and bundled sound effects.
 */
export const DEFAULT_PRESETS = {
  // ---- Ranged / Firearms / Energy / Explosives ----
  pistol: {
    group: "ranged",
    kind: "ranged",
    animation: "jb2a.bullet.01.orange",
    fallbacks: ["jb2a.bullet.02.orange", "jb2a.lasershot.orange"],
    secondaryAnimation: "jb2a.impact.004.orange",
    secondaryFallbacks: ["jb2a.impact.004.blue"],
    sound: `${SOUNDS_BASE}/pistol.wav`,
    scale: 1.0,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  heavyPistol: {
    group: "ranged",
    kind: "ranged",
    animation: "jb2a.bullet.02.orange",
    fallbacks: ["jb2a.bullet.01.orange", "jb2a.lasershot.orange"],
    secondaryAnimation: "jb2a.impact.004.orange",
    secondaryFallbacks: ["jb2a.impact.004.blue"],
    sound: `${SOUNDS_BASE}/rifle.wav`,
    scale: 1.15,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  rifle: {
    group: "ranged",
    kind: "ranged",
    animation: "jb2a.bullet.02.orange",
    fallbacks: ["jb2a.bullet.01.orange", "jb2a.lasershot.orange"],
    secondaryAnimation: "jb2a.impact.004.orange",
    secondaryFallbacks: ["jb2a.impact.004.blue"],
    sound: `${SOUNDS_BASE}/rifle.wav`,
    scale: 1.1,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  autofire: {
    group: "ranged",
    kind: "burst",
    animation: "jb2a.bullet.02.orange",
    fallbacks: ["jb2a.bullet.01.orange", "jb2a.lasershot.orange"],
    secondaryAnimation: "jb2a.impact.004.orange",
    secondaryFallbacks: ["jb2a.impact.004.blue"],
    sound: `${SOUNDS_BASE}/autofire.wav`,
    scale: 1.0,
    repeats: 4,
    delayBetween: 105,
    shake: 0,
  },
  shotgun: {
    group: "ranged",
    kind: "shotgun",
    animation: "jb2a.bullet.01.orange",
    fallbacks: ["jb2a.bullet.02.orange"],
    muzzleAnimation: "jb2a.explosion.02.orange",
    muzzleFallbacks: ["jb2a.explosion.01.orange"],
    secondaryAnimation: "jb2a.impact.004.orange",
    secondaryFallbacks: ["jb2a.impact.004.blue"],
    sound: `${SOUNDS_BASE}/shotgun.wav`,
    scale: 1.0,
    repeats: 4,
    delayBetween: 20,
    shake: 4,
  },
  sniper: {
    group: "ranged",
    kind: "ranged",
    animation: "jb2a.bullet.Snipe.orange",
    fallbacks: ["jb2a.bullet.Snipe.blue", "jb2a.bullet.02.orange"],
    secondaryAnimation: "jb2a.impact.001.dark_red",
    secondaryFallbacks: ["jb2a.impact.004.blue"],
    sound: `${SOUNDS_BASE}/sniper.wav`,
    scale: 1.25,
    repeats: 1,
    delayBetween: 0,
    shake: 5,
  },
  grenade: {
    group: "ranged",
    kind: "projectileExplosion",
    animation: "jb2a.throwable.launch.grenade.01.green",
    fallbacks: ["jb2a.throwable.throw.bomb", "jb2a.fireball.beam.orange"],
    secondaryAnimation: "jb2a.explosion.shrapnel.grenade.03.orange",
    secondaryFallbacks: ["jb2a.explosion.01.orange", "jb2a.fireball.explosion.orange"],
    sound: `${SOUNDS_BASE}/explosion.wav`,
    scale: 1.25,
    repeats: 1,
    delayBetween: 0,
    shake: 10,
  },
  rocket: {
    group: "ranged",
    kind: "projectileExplosion",
    animation: "jb2a.throwable.launch.missile.01.blue",
    fallbacks: ["jb2a.throwable.launch.missile", "jb2a.fireball.beam.orange"],
    secondaryAnimation: "jb2a.fireball.explosion.orange",
    secondaryFallbacks: ["jb2a.explosion.01.orange"],
    sound: `${SOUNDS_BASE}/explosion.wav`,
    scale: 1.5,
    repeats: 1,
    delayBetween: 0,
    shake: 14,
  },
  bow: {
    group: "ranged",
    kind: "ranged",
    animation: "jb2a.arrow.physical.white.01",
    fallbacks: ["jb2a.arrow.physical.blue"],
    secondaryAnimation: "",
    secondaryFallbacks: [],
    sound: `${SOUNDS_BASE}/bow.wav`,
    scale: 1.0,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  laser: {
    group: "ranged",
    kind: "ranged",
    animation: "jb2a.lasershot.red",
    fallbacks: ["jb2a.lasershot.blue", "jb2a.lasershot.orange"],
    secondaryAnimation: "jb2a.impact.004.orange",
    secondaryFallbacks: ["jb2a.impact.004.blue"],
    sound: `${SOUNDS_BASE}/laser.wav`,
    scale: 1.1,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  electric: {
    group: "ranged",
    kind: "ranged",
    animation: "jb2a.lasershot.blue",
    fallbacks: ["jb2a.bullet.03.blue", "jb2a.bullet.01.orange"],
    secondaryAnimation: "jb2a.static_electricity.01.blue",
    secondaryFallbacks: ["jb2a.impact.004.blue"],
    sound: `${SOUNDS_BASE}/electric.wav`,
    scale: 1.0,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  flamethrower: {
    group: "ranged",
    kind: "ranged",
    animation: "jb2a.burning_hands.01.orange",
    fallbacks: ["jb2a.fireball.beam.orange", "jb2a.explosion.01.orange"],
    secondaryAnimation: "jb2a.explosion.01.orange",
    secondaryFallbacks: [],
    sound: `${SOUNDS_BASE}/explosion.wav`,
    scale: 1.0,
    repeats: 1,
    delayBetween: 0,
    shake: 4,
  },

  // ---- Melee / Cyberweapons / Martial Arts ----
  lightMelee: {
    group: "melee",
    kind: "melee",
    animation: "jb2a.dagger.melee.02.white",
    fallbacks: ["jb2a.melee_generic.slash"],
    sound: `${SOUNDS_BASE}/melee_slash.wav`,
    scale: 1.0,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  heavyMelee: {
    group: "melee",
    kind: "melee",
    animation: "jb2a.greatsword.melee.standard.white",
    fallbacks: ["jb2a.melee_generic.slash"],
    sound: `${SOUNDS_BASE}/melee_slash.wav`,
    scale: 1.1,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  thermalBlade: {
    group: "melee",
    kind: "melee",
    animation: "jb2a.greatsword.melee.fire.orange",
    fallbacks: ["jb2a.greatsword.melee.standard.white", "jb2a.melee_generic.slash"],
    sound: `${SOUNDS_BASE}/melee_slash.wav`,
    scale: 1.15,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  cyberClaws: {
    group: "melee",
    kind: "onTarget",
    animation: "jb2a.claws.200px.red",
    fallbacks: ["jb2a.melee_generic.slash"],
    sound: `${SOUNDS_BASE}/melee_slash.wav`,
    scale: 1.15,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  unarmed: {
    group: "melee",
    kind: "melee",
    animation: "jb2a.unarmed_strike.physical.01.orange",
    fallbacks: ["jb2a.unarmed_strike.physical.01.blue"],
    sound: `${SOUNDS_BASE}/melee_blunt.wav`,
    scale: 1.0,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  martialArts: {
    group: "melee",
    kind: "melee",
    animation: "jb2a.flurry_of_blows.physical.orange",
    fallbacks: ["jb2a.flurry_of_blows.physical.blue", "jb2a.unarmed_strike.physical.01.blue"],
    sound: `${SOUNDS_BASE}/melee_blunt.wav`,
    scale: 1.05,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  thrown: {
    group: "melee",
    kind: "ranged",
    animation: "jb2a.dagger.throw.01.white",
    fallbacks: ["jb2a.dagger.throw.01.blue", "jb2a.arrow.physical.white.01"],
    secondaryAnimation: "",
    secondaryFallbacks: [],
    sound: `${SOUNDS_BASE}/melee_slash.wav`,
    scale: 1.0,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },

  // ---- Impacts / Armor / Criticals / Netrunning ----
  hitFlesh: {
    group: "impacts",
    kind: "onTarget",
    animation: "jb2a.liquid.splash02.red",
    fallbacks: ["jb2a.liquid.splash.red", "jb2a.impact.004.orange", "jb2a.impact.004.blue"],
    sound: `${SOUNDS_BASE}/hit_flesh.wav`,
    scale: 0.9,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  armorRicochet: {
    group: "impacts",
    kind: "onTarget",
    animation: "jb2a.impact.004.blue",
    fallbacks: ["jb2a.static_electricity.01.blue"],
    secondaryAnimation: "jb2a.static_electricity.01.blue",
    secondaryFallbacks: [],
    sound: `${SOUNDS_BASE}/armor_ricochet.wav`,
    scale: 0.85,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  critHit: {
    group: "impacts",
    kind: "onTarget",
    animation: "jb2a.impact.001.dark_red",
    fallbacks: ["jb2a.liquid.splash02.red", "jb2a.impact.001.blue"],
    secondaryAnimation: "jb2a.liquid.splash.red",
    secondaryFallbacks: ["jb2a.liquid.splash02.red"],
    sound: `${SOUNDS_BASE}/crit_hit.wav`,
    scale: 1.35,
    repeats: 1,
    delayBetween: 0,
    shake: 9,
  },
  jamClick: {
    group: "impacts",
    kind: "onSource",
    animation: "jb2a.static_electricity.01.orange",
    fallbacks: ["jb2a.static_electricity.01.blue"],
    sound: `${SOUNDS_BASE}/jam_click.wav`,
    scale: 0.55,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
  netAttack: {
    group: "impacts",
    kind: "ranged",
    animation: "jb2a.lasershot.blue",
    fallbacks: ["jb2a.lasershot.green"],
    secondaryAnimation: "jb2a.static_electricity.01.blue",
    secondaryFallbacks: [],
    sound: `${SOUNDS_BASE}/laser.wav`,
    scale: 1.0,
    repeats: 1,
    delayBetween: 0,
    shake: 0,
  },
};

export const PRESET_IDS = Object.keys(DEFAULT_PRESETS);

/**
 * Merge default preset with any user-configured overrides saved in world settings.
 */
export function getEffectivePreset(presetId) {
  const base = DEFAULT_PRESETS[presetId];
  if (!base) return null;
  let overrides = {};
  try {
    overrides = game.settings.get(MODULE_ID, "customOverrides") || {};
  } catch (_e) {
    overrides = {};
  }
  const custom = overrides[presetId] || {};
  return {
    id: presetId,
    ...base,
    enabled: custom.enabled !== undefined ? Boolean(custom.enabled) : true,
    animation: custom.animation !== undefined && custom.animation !== "" ? custom.animation : base.animation,
    sound: custom.sound !== undefined ? custom.sound : base.sound,
  };
}

/**
 * Resolve a JB2A/Sequencer database path or direct file path safely.
 * Returns the first existing candidate so Sequencer never throws a 404.
 */
export function resolveSequencerAsset(primaryPath, fallbacks = []) {
  const candidates = [primaryPath, ...(fallbacks || [])].filter(Boolean);
  if (candidates.length === 0) return null;

  const db = globalThis.Sequencer?.Database;
  for (const candidate of candidates) {
    const trimmed = String(candidate).trim();
    if (!trimmed) continue;

    // Direct video/image file path (e.g. "modules/.../effect.webm")
    if (/\.(webm|mp4|webp|png|jpg|jpeg|gif)$/i.test(trimmed) || trimmed.includes("/")) {
      return trimmed;
    }

    if (db?.entryExists) {
      try {
        if (db.entryExists(trimmed)) return trimmed;
      } catch (_e) {
        // Ignore and try next fallback
      }
    } else {
      return trimmed;
    }
  }
  return null;
}

/**
 * Classify a Cyberpunk RED weapon / attack roll into one of our Combat FX presets.
 * Supports both Portuguese (pt-BR) and English weapon names & core weaponTypes.
 */
export function classifyWeaponPreset(weapon, attackType = "attack", rollTitle = "") {
  const name = `${weapon?.name || ""} ${rollTitle || ""}`.toLowerCase();
  const weaponType = weapon?.system?.weaponType || "";
  const isRanged = weapon?.system?.isRanged;

  // 1. Iconic Cyberpunk RED keyword overrides (pt-BR + EN)
  if (/laser|railgun|plasma/.test(name)) return "laser";
  if (/choque|taser|stun|microwaver|micro-ondas|\bpem\b|\bemp\b/.test(name)) return "electric";
  if (/lança-chamas|lanca-chamas|flamethrower|incendi/.test(name)) return "flamethrower";
  if (/foguete|rocket|míssil|missil|missile/.test(name)) return "rocket";
  if (/granada|grenade/.test(name)) return "grenade";
  if (/monofio|monowire|térmic|termic|thermal|kendachi/.test(name)) return "thermalBlade";
  if (/wolver|ripper|scratcher|garra|louva-a-deus|mantis|claw/.test(name)) return "cyberClaws";

  // 2. Fire mode overrides
  if (attackType === "autofire" || attackType === "suppressive") {
    return "autofire";
  }

  // 3. Official CPR weaponType mapping
  switch (weaponType) {
    case "medPistol":
    case "heavyPistol":
      return "pistol";
    case "vHeavyPistol":
      return "heavyPistol";
    case "smg":
    case "heavySmg":
    case "assaultRifle":
      return "rifle";
    case "shotgun":
      return "shotgun";
    case "sniperRifle":
      return "sniper";
    case "grenadeLauncher":
      return "grenade";
    case "rocketLauncher":
      return "rocket";
    case "bow":
      return "bow";
    case "thrownWeapon":
      return "thrown";
    case "lightMelee":
      return "lightMelee";
    case "medMelee":
    case "heavyMelee":
    case "vHeavyMelee":
      return "heavyMelee";
    case "unarmed":
      return "unarmed";
    case "martialArts":
      return "martialArts";
    default:
      break;
  }

  // 4. Keyword fallbacks when item wasn't resolved
  if (/sniper|precisão|precisao/.test(name)) return "sniper";
  if (/espingarda|shotgun|escopeta/.test(name)) return "shotgun";
  if (/fuzil|rifle|submetralhadora|smg/.test(name)) return "rifle";
  if (/pistola|revólver|revolver|pistol/.test(name)) return "pistol";
  if (/arco|besta|bow|crossbow/.test(name)) return "bow";
  if (/katana|espada|machado|marreta|sword|axe/.test(name)) return "heavyMelee";
  if (/faca|adaga|punhal|knife|dagger/.test(name)) return "lightMelee";
  if (/artes marciais|martial/.test(name)) return "martialArts";
  if (/desarmado|unarmed|soco|chute/.test(name)) return "unarmed";

  return isRanged === false ? "heavyMelee" : "pistol";
}
