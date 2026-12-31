// Jedyne miejsce, w którym aplikacja dotyka kodu Old World Buildera. Reszta aplikacji importuje z ../silnik.js.
export { getUnitPoints, getPoints, getAllPoints, getPointsPerModel, getUnitMagicPoints, getUnitCommandMagicPoints } from "./owb/src/utils/points.js";
export { getArmyData } from "./owb/src/utils/army.js";
export { validateList } from "./owb/src/utils/validation.js";
export { rules, getMaxPercentData, getMinPercentData } from "./owb/src/utils/rules.js";
export { isWizard, getStats, getAllOptions, getUnitSpecialRules, getUnitNotes, unitHasItem, optionIsAvailable, getUnitStrength, getUnitLoresWithSpells, getUnitGeneratedSpellCount, getUnitWizardryLevel } from "./owb/src/utils/unit.jsx";
export { isMultipleAllowedItem, maxAllowedOfItem, itemsUsedElsewhere, comboExclusiveCategories, combosUsedElsewhere } from "./owb/src/utils/magic-item-limitations.js";
export { getDynasties, deselectDynastyOptions } from "./owb/src/utils/dynasties.js";
export { getRandomId } from "./owb/src/utils/id.js";
export { equalsOrIncludes, normalizeRuleName } from "./owb/src/utils/string.js";
export { getRuleData, getArmyCompositionRuleName, rulesMap } from "./owb/src/components/rules-index/rules-map.js";
export { nameMap } from "./owb/src/pages/magic/name-map.js";
