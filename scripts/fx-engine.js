import {
  MODULE_ID,
  getEffectivePreset,
  resolveSequencerAsset,
} from "./presets.js";

function getSettingSafe(key, fallback) {
  try {
    return game.settings.get(MODULE_ID, key);
  } catch (_e) {
    return fallback;
  }
}

/**
 * Play an audio file natively through Foundry AudioHelper when Sequencer
 * is unavailable or animations are disabled.
 */
async function playNativeSound(soundPath, volume) {
  if (!soundPath || volume <= 0) return;
  const helper = foundry.audio?.AudioHelper ?? globalThis.AudioHelper;
  if (!helper?.play) return;
  try {
    await helper.play({ src: soundPath, volume, autoplay: true, loop: false }, true);
  } catch (err) {
    console.warn(`${MODULE_ID} | Failed to play native sound ${soundPath}:`, err);
  }
}

/**
 * Subtle local camera shake for explosions and critical hits.
 */
function triggerCameraShake(intensity) {
  if (!intensity || intensity <= 0) return;
  if (!getSettingSafe("enableCameraShake", true)) return;
  if (!canvas?.ready || !canvas.stage) return;

  const origX = canvas.stage.pivot.x;
  const origY = canvas.stage.pivot.y;
  const start = performance.now();
  const duration = 260;

  const step = () => {
    const elapsed = performance.now() - start;
    if (elapsed >= duration || !canvas?.stage) {
      if (canvas?.stage) canvas.stage.pivot.set(origX, origY);
      return;
    }
    const decay = 1 - elapsed / duration;
    const dx = (Math.random() * 2 - 1) * intensity * decay;
    const dy = (Math.random() * 2 - 1) * intensity * decay;
    canvas.stage.pivot.set(origX + dx, origY + dy);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Play a Combat FX preset between sourceToken and targetTokens (or on a single token).
 *
 * @param {string} presetId
 * @param {object} options
 * @param {Token|null} options.sourceToken
 * @param {Token[]} options.targetTokens
 * @param {boolean} options.isCrit
 * @param {boolean} options.isHeadshot
 * @param {boolean} options.forceIgnoreEnabled
 */
export async function playCombatFX(presetId, options = {}) {
  const {
    sourceToken = null,
    targetTokens = [],
    isCrit = false,
    isHeadshot = false,
    forceIgnoreEnabled = false,
  } = options;

  if (!forceIgnoreEnabled && !getSettingSafe("enabled", true)) return false;

  const preset = getEffectivePreset(presetId);
  if (!preset || (!forceIgnoreEnabled && !preset.enabled)) return false;

  const animationsOn = getSettingSafe("enableAnimations", true);
  const soundsOn = getSettingSafe("enableSounds", true);
  const volume = Number(getSettingSafe("volume", 0.65)) || 0;
  const globalScale = Number(getSettingSafe("effectScale", 1.0)) || 1.0;

  const hasSequencer = Boolean(globalThis.Sequence && game.modules.get("sequencer")?.active);
  const targets = (targetTokens || []).filter(Boolean);
  const soundFile = soundsOn && volume > 0 && preset.sound ? String(preset.sound).trim() : null;

  const primaryAsset = animationsOn && hasSequencer
    ? resolveSequencerAsset(preset.animation, preset.fallbacks)
    : null;
  const secondaryAsset = animationsOn && hasSequencer && preset.secondaryAnimation
    ? resolveSequencerAsset(preset.secondaryAnimation, preset.secondaryFallbacks)
    : null;
  const muzzleAsset = animationsOn && hasSequencer && preset.muzzleAnimation
    ? resolveSequencerAsset(preset.muzzleAnimation, preset.muzzleFallbacks)
    : null;

  const scale = (preset.scale || 1.0) * globalScale * (isHeadshot ? 1.2 : 1.0);

  // If no Sequencer or no visual target context, play sound cleanly and return.
  const needsPair = ["ranged", "burst", "shotgun", "projectileExplosion", "melee"].includes(preset.kind);
  const canAnimate =
    Boolean(primaryAsset) &&
    hasSequencer &&
    canvas?.ready &&
    (
      (needsPair && sourceToken && targets.length > 0) ||
      (preset.kind === "onTarget" && targets.length > 0) ||
      (preset.kind === "onSource" && sourceToken)
    );

  if (!canAnimate) {
    if (soundFile) await playNativeSound(soundFile, volume);
    return Boolean(soundFile);
  }

  const seq = new globalThis.Sequence();

  if (soundFile && preset.kind !== "projectileExplosion") {
    seq.sound().file(soundFile).volume(volume);
  }

  if (preset.kind === "onSource" && sourceToken) {
    seq
      .effect()
      .file(primaryAsset)
      .atLocation(sourceToken)
      .scaleToObject(scale);
  } else if (preset.kind === "onTarget") {
    for (const target of targets) {
      seq
        .effect()
        .file(primaryAsset)
        .atLocation(target)
        .scaleToObject(scale)
        .randomRotation();

      if (secondaryAsset) {
        seq
          .effect()
          .file(secondaryAsset)
          .atLocation(target)
          .scaleToObject(scale * 0.95)
          .delay(70)
          .randomRotation();
      }
    }
  } else if (preset.kind === "melee") {
    for (const target of targets) {
      seq
        .effect()
        .file(primaryAsset)
        .atLocation(sourceToken)
        .stretchTo(target, { onlyX: false })
        .scale(scale);
    }
  } else if (preset.kind === "ranged") {
    for (const target of targets) {
      const fx = seq
        .effect()
        .file(primaryAsset)
        .atLocation(sourceToken)
        .stretchTo(target)
        .scale(scale);

      if (secondaryAsset) {
        fx.waitUntilFinished(-180);
        seq
          .effect()
          .file(secondaryAsset)
          .atLocation(target)
          .scaleToObject(0.65 * globalScale)
          .randomRotation();
      }
    }
  } else if (preset.kind === "burst") {
    const repeats = preset.repeats || 4;
    const delay = preset.delayBetween || 105;
    for (const target of targets) {
      seq
        .effect()
        .file(primaryAsset)
        .atLocation(sourceToken)
        .stretchTo(target, { randomOffset: 0.45 })
        .repeats(repeats, delay, delay + 30)
        .scale(scale);

      if (secondaryAsset) {
        seq
          .effect()
          .file(secondaryAsset)
          .atLocation(target, { randomOffset: 0.4 })
          .repeats(Math.min(3, repeats), delay + 40, delay + 90)
          .delay(140)
          .scaleToObject(0.55 * globalScale)
          .randomRotation();
      }
    }
  } else if (preset.kind === "shotgun") {
    const pellets = preset.repeats || 4;
    if (muzzleAsset) {
      seq
        .effect()
        .file(muzzleAsset)
        .atLocation(sourceToken)
        .rotateTowards(targets[0])
        .scaleToObject(0.75 * globalScale);
    }
    for (const target of targets) {
      seq
        .effect()
        .file(primaryAsset)
        .atLocation(sourceToken)
        .stretchTo(target, { randomOffset: 0.65 })
        .repeats(pellets, 12, 30)
        .scale(scale);

      if (secondaryAsset) {
        seq
          .effect()
          .file(secondaryAsset)
          .atLocation(target, { randomOffset: 0.35 })
          .delay(130)
          .scaleToObject(0.8 * globalScale)
          .randomRotation();
      }
    }
  } else if (preset.kind === "projectileExplosion") {
    for (const target of targets) {
      seq
        .effect()
        .file(primaryAsset)
        .atLocation(sourceToken)
        .stretchTo(target)
        .waitUntilFinished(-160);

      if (soundFile) {
        seq.sound().file(soundFile).volume(volume);
      }

      if (secondaryAsset) {
        seq
          .effect()
          .file(secondaryAsset)
          .atLocation(target)
          .scaleToObject(scale * 1.45);
      }
    }
  }

  // Optional crit flourish layered on top of an attack roll
  if (isCrit && getSettingSafe("playOnCrit", true) && targets.length > 0 && presetId !== "critHit") {
    const critPreset = getEffectivePreset("critHit");
    if (critPreset?.enabled) {
      const critAsset = resolveSequencerAsset(critPreset.animation, critPreset.fallbacks);
      if (critAsset) {
        for (const target of targets) {
          seq
            .effect()
            .file(critAsset)
            .atLocation(target)
            .delay(180)
            .scaleToObject(1.15 * globalScale);
        }
      }
      if (soundsOn && volume > 0 && critPreset.sound) {
        seq.sound().file(critPreset.sound).volume(Math.min(1, volume * 0.9)).delay(160);
      }
    }
  }

  await seq.play();

  const shakeAmount = isCrit ? Math.max(preset.shake || 0, 8) : (preset.shake || 0);
  if (shakeAmount > 0) {
    const shakeDelay = preset.kind === "projectileExplosion" ? 320 : 80;
    setTimeout(() => triggerCameraShake(shakeAmount), shakeDelay);
  }

  return true;
}
