import {
  MODULE_ID,
  DEFAULT_PRESETS,
  PRESET_IDS,
  getEffectivePreset,
} from "./presets.js";
import { playCombatFX } from "./fx-engine.js";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

export default class CPRCombatFXConfig extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "cpr-combat-fx-config",
    classes: ["cpr-combat-fx-config"],
    tag: "form",
    window: {
      title: "CPR_FX.menu.title",
      resizable: true,
      icon: "fa-solid fa-burst",
    },
    position: {
      width: 960,
      height: 680,
    },
    form: {
      handler: CPRCombatFXConfig.#onSubmit,
      submitOnChange: false,
      closeOnSubmit: true,
    },
    actions: {
      testPreset: CPRCombatFXConfig.#onTestPreset,
      browseSound: CPRCombatFXConfig.#onBrowseSound,
      openSequencerDb: CPRCombatFXConfig.#onOpenSequencerDb,
      resetDefaults: CPRCombatFXConfig.#onResetDefaults,
    },
  };

  static PARTS = {
    form: {
      template: `modules/${MODULE_ID}/templates/config.hbs`,
    },
  };

  async _prepareContext(_options) {
    const groups = {
      ranged: {
        id: "ranged",
        label: game.i18n.localize("CPR_FX.menu.groupRanged"),
        rows: [],
      },
      melee: {
        id: "melee",
        label: game.i18n.localize("CPR_FX.menu.groupMelee"),
        rows: [],
      },
      impacts: {
        id: "impacts",
        label: game.i18n.localize("CPR_FX.menu.groupImpacts"),
        rows: [],
      },
    };

    for (const id of PRESET_IDS) {
      const eff = getEffectivePreset(id);
      if (!eff || !groups[eff.group]) continue;
      groups[eff.group].rows.push({
        id,
        label: game.i18n.localize(`CPR_FX.presets.${id}`),
        enabled: eff.enabled,
        animation: eff.animation,
        sound: eff.sound,
      });
    }

    return {
      groups: [groups.ranged, groups.melee, groups.impacts],
      hasSequencer: Boolean(game.modules.get("sequencer")?.active),
      hasSequencerViewer: Boolean(globalThis.Sequencer?.DatabaseViewer?.show),
    };
  }

  static async #onTestPreset(_event, target) {
    const presetId = target.dataset.preset;
    const row = target.closest(".cfx-row");
    if (!presetId || !row) return;

    const animInput = row.querySelector(`input[name="preset.${presetId}.animation"]`);
    const soundInput = row.querySelector(`input[name="preset.${presetId}.sound"]`);

    // Temporarily apply unsaved values for live testing
    const currentOverrides = foundry.utils.deepClone(
      game.settings.get(MODULE_ID, "customOverrides") || {}
    );
    const previewOverrides = foundry.utils.deepClone(currentOverrides);
    previewOverrides[presetId] = {
      enabled: true,
      animation: animInput?.value?.trim() || DEFAULT_PRESETS[presetId].animation,
      sound: soundInput?.value?.trim() ?? DEFAULT_PRESETS[presetId].sound,
    };

    // Resolve tokens on the canvas for live preview
    const controlled = canvas?.tokens?.controlled ?? [];
    const targeted = Array.from(game.user.targets ?? []);
    const sourceToken = controlled[0] ?? null;
    const targetTokens = targeted.length > 0 ? targeted : (controlled[1] ? [controlled[1]] : []);

    await game.settings.set(MODULE_ID, "customOverrides", previewOverrides);
    try {
      await playCombatFX(presetId, {
        sourceToken,
        targetTokens,
        forceIgnoreEnabled: true,
      });
      if (!sourceToken || targetTokens.length === 0) {
        ui.notifications.info(game.i18n.localize("CPR_FX.menu.testSoundOnly"));
      }
    } finally {
      await game.settings.set(MODULE_ID, "customOverrides", currentOverrides);
    }
  }

  static async #onBrowseSound(_event, target) {
    const presetId = target.dataset.preset;
    const row = target.closest(".cfx-row");
    const input = row?.querySelector(`input[name="preset.${presetId}.sound"]`);
    if (!input) return;

    const FilePickerClass =
      foundry.applications?.apps?.FilePicker?.implementation ?? globalThis.FilePicker;
    if (!FilePickerClass) return;

    const fp = new FilePickerClass({
      type: "audio",
      current: input.value || "",
      callback: (path) => {
        input.value = path;
      },
    });
    fp.render(true);
  }

  static #onOpenSequencerDb() {
    if (globalThis.Sequencer?.DatabaseViewer?.show) {
      globalThis.Sequencer.DatabaseViewer.show();
    } else {
      ui.notifications.warn(game.i18n.localize("CPR_FX.menu.sequencerMissing"));
    }
  }

  static async #onResetDefaults() {
    await game.settings.set(MODULE_ID, "customOverrides", {});
    ui.notifications.info(game.i18n.localize("CPR_FX.menu.resetDone"));
    this.render({ force: true });
  }

  static async #onSubmit(_event, _form, formData) {
    const expanded = foundry.utils.expandObject(formData.object || {});
    const presetsData = expanded.preset || {};
    const overrides = {};

    for (const id of PRESET_IDS) {
      const entry = presetsData[id];
      if (!entry) continue;
      const base = DEFAULT_PRESETS[id];
      const enabled = Boolean(entry.enabled);
      const animation = String(entry.animation ?? "").trim();
      const sound = String(entry.sound ?? "").trim();

      if (enabled !== true || animation !== base.animation || sound !== base.sound) {
        overrides[id] = {
          enabled,
          animation: animation || base.animation,
          sound,
        };
      }
    }

    await game.settings.set(MODULE_ID, "customOverrides", overrides);
    ui.notifications.info(game.i18n.localize("CPR_FX.menu.saved"));
  }
}
