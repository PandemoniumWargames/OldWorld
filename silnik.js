/* Silnik zasad i danych: Old World Builder, © nthiebes i współautorzy, CC BY 4.0, https://github.com/nthiebes/old-world-builder
   Zmiany: wybrane moduły złączone w jeden plik. Plik tworzy zrodla/buduj.mjs, nie edytuj ręcznie. */

// zrodla/owb/src/pages/magic/name-map.js
var nameMap = {
  greenskins: {
    name_de: "Glitzakram",
    name_en: "Shiny Stuff",
    name_cn: "闪亮小玩意",
    name_fr: "Lé Trucs Ki Brill’"
  },
  "the-empire": {
    name_de: "Magische Erbstücke",
    name_en: "Heirlooms of Magic",
    name_cn: "魔法秘宝",
    name_fr: "Reliques Ensorcelées"
  },
  heirlooms: {
    name_de: "Erbstücke",
    name_en: "Ancestral Heirlooms",
    name_cn: "传世秘宝",
    name_fr: "Héritages Ancestraux"
  },
  dwarfs: {
    name_de: "Zwergenrunen",
    name_en: "Runic Items",
    name_cn: "符文道具",
    name_fr: "Objets Runiques"
  },
  general: {
    name_de: "Gewöhnliche Magische Gegenstände",
    name_en: "Common Magic Items",
    name_cn: "通用魔法物品",
    name_fr: "Objets Magiques Communs"
  },
  weapon: {
    name_de: "Magische Waffen",
    name_en: "Magic Weapons",
    name_cn: "魔法武器",
    name_fr: "Armes Magiques"
  },
  armor: {
    name_de: "Magische Rüstungen",
    name_en: "Magic Armour",
    name_cn: "魔法护甲",
    name_fr: "Armures Magiques"
  },
  "armor-mages": {
    name_de: "Magische Rüstungen",
    name_en: "Magic Armour",
    name_cn: "魔法护甲",
    name_fr: "Armures Magiques"
  },
  talisman: {
    name_de: "Talismane",
    name_en: "Talismans",
    name_cn: "魔法护符",
    name_fr: "Talismans"
  },
  banner: {
    name_de: "Magische Standarten",
    name_en: "Magic Standards",
    name_cn: "魔法战旗",
    name_fr: "Bannières Magiques"
  },
  artifact: {
    // deprecated
    name_de: "Arkane Artifakte",
    name_en: "Arcane Items",
    name_cn: "奥术物品",
    name_fr: "Objets Cabalistiques"
  },
  "arcane-item": {
    name_de: "Arkane Artifakte",
    name_en: "Arcane Items",
    name_cn: "奥术物品",
    name_fr: "Objets Cabalistiques"
  },
  "enchanted-item": {
    name_de: "Verzauberte Gegenstände",
    name_en: "Enchanted Items",
    name_cn: "附魔物品",
    name_fr: "Objets Enchantés"
  },
  "weapon-runes": {
    name_de: "Waffenrunen",
    name_en: "Weapon Runes",
    name_cn: "武器符文",
    name_fr: "Runes d’Arme"
  },
  "ranged-weapon-runes": {
    name_de: "Ranged Weapon Runes",
    name_en: "Ranged Weapon Runes",
    name_cn: "远程武器符文",
    name_fr: "Runes d’Arme d’Ingénieur"
  },
  "armor-runes": {
    name_de: "Rüstungsrunen",
    name_en: "Armour Runes",
    name_cn: "护甲符文",
    name_fr: "Runes d’Armure"
  },
  "banner-runes": {
    name_de: "Standartenrunen",
    name_en: "Banner Runes",
    name_cn: "战旗符文",
    name_fr: "Runes de Bannière"
  },
  "talismanic-runes": {
    name_de: "Talismanrunen",
    name_en: "Talismanic Runes",
    name_cn: "护符符文",
    name_fr: "Runes de Talisman"
  },
  "engineering-runes": {
    name_de: "Maschinenrunen",
    name_en: "Engineering Runes",
    name_cn: "工程符文",
    name_fr: "Runes d’Ingénierie"
  },
  "runic-tattoos": {
    name_de: "Runic Tattoos",
    name_en: "Runic Tattoos",
    name_cn: "符文纹身",
    name_fr: "Tatouages Runiques"
  },
  triptych: {
    name_de: "Triptych",
    name_en: "Triptych",
    name_cn: "圣龛",
    name_fr: "Triptyque"
  },
  triptychs: {
    name_de: "Triptychs",
    name_en: "Triptychs",
    name_cn: "圣龛",
    name_fr: "Triptyques"
  },
  "kingdom-of-bretonnia": {
    name_de: "Kingdom of Bretonnia",
    name_en: "Kingdom of Bretonnia",
    name_cn: "巴托尼亚王国",
    name_fr: "Royaume de Bretonnie"
  },
  "chaos-mutations": {
    name_de: "Chaos Mutations",
    name_en: "Chaos Mutations",
    name_cn: "混沌变异",
    name_fr: "Mutations du Chaos"
  },
  "chaos-mutation": {
    name_de: "Chaos Mutation",
    name_en: "Chaos Mutation",
    name_cn: "混沌变异",
    name_fr: "Mutation du Chaos"
  },
  "chaos-mutation-character": {
    name_de: "Chaos Mutation",
    name_en: "Chaos Mutation",
    name_cn: "混沌变异",
    name_fr: "Mutation du Chaos"
  },
  "chaos-mutation-chieftain": {
    name_de: "Chaos Mutation",
    name_en: "Chaos Mutation",
    name_cn: "混沌变异",
    name_fr: "Mutation du Chaos"
  },
  "gifts-of-chaos": {
    name_de: "Gifts of Chaos",
    name_en: "Gifts of Chaos",
    name_cn: "混沌赠礼",
    name_fr: "Dons du Chaos"
  },
  "gift-of-chaos": {
    name_de: "Gift of Chaos",
    name_en: "Gift of Chaos",
    name_cn: "混沌赠礼",
    name_fr: "Don du Chaos"
  },
  "chaotic-traits": {
    name_de: "Chaotic Traits",
    name_en: "Chaotic Traits",
    name_cn: "混沌特质",
    name_fr: "Traits Chaotiques"
  },
  "chaotic-trait": {
    name_de: "Chaotic Trait",
    name_en: "Chaotic Trait",
    name_cn: "混沌特质",
    name_fr: "Trait Chaotique"
  },
  "forest-spites": {
    name_de: "Forest Spites",
    name_en: "Forest Spites",
    name_cn: "森林精魂",
    name_fr: "Fiel-follets des Forêts"
  },
  "forest-spite": {
    name_de: "Forest Spite",
    name_en: "Forest Spite",
    name_cn: "森林精魂",
    name_fr: "Fiel-follet des Forêts"
  },
  "elder-wood-blessings": {
    name_de: "Blessings of the Elder Wood",
    name_en: "Blessings of the Elder Wood",
    name_cn: "Blessings of the Elder Wood",
    name_fr: "Bénédictions du Bois des Aînés"
  },
  "beastmen-brayherds": {
    name_de: "Beastmen Brayherds",
    name_en: "Beastmen Brayherds",
    name_cn: "野兽人嘶叫兽群",
    name_fr: "Braillehardes Homme-bêtes"
  },
  "orc-and-goblin-tribes": {
    name_de: "Orc & Goblin Tribes",
    name_en: "Orc & Goblin Tribes",
    name_cn: "兽人&地精部落",
    name_fr: "Tribus des Orques & Gobelins"
  },
  "dwarfen-mountain-holds": {
    name_de: "Dwarfen Mountain Holds",
    name_en: "Dwarfen Mountain Holds",
    name_cn: "矮人群山王国",
    name_fr: "Forteresses Naines"
  },
  "expeditionary-force": {
    name_de: "Expeditionary Force",
    name_en: "Expeditionary Force",
    name_cn: "远征军",
    name_fr: "Corps Expéditionnaire"
  },
  "royal-clan": {
    name_de: "Royal Clan",
    name_en: "Royal Clan",
    name_cn: "皇家氏族",
    name_fr: "Clan Royal"
  },
  "empire-of-man": {
    name_de: "Empire of Man",
    name_en: "Empire of Man",
    name_cn: "人类帝国",
    name_fr: "Empire de l’Homme"
  },
  "wood-elf-realms": {
    name_de: "Wood Elf Realms",
    name_en: "Wood Elf Realms",
    name_cn: "木精灵王国",
    name_fr: "Royaumes Elfes Sylvains"
  },
  "high-elf-realms": {
    name_de: "High Elf Realms",
    name_en: "High Elf Realms",
    name_cn: "高等精灵王国",
    name_fr: "Royaumes Hauts Elfes"
  },
  "tomb-kings-of-khemri": {
    name_de: "Tomb Kings of Khemri",
    name_en: "Tomb Kings of Khemri",
    name_cn: "喀穆里古墓王",
    name_fr: "Rois des Tombes de Khemri"
  },
  "warriors-of-chaos": {
    name_de: "Warriors of Chaos",
    name_en: "Warriors of Chaos",
    name_cn: "混沌勇士",
    name_fr: "Guerriers du Chaos"
  },
  "knightly-virtues": {
    name_de: "Knightly Virtues",
    name_en: "Knightly Virtues",
    name_cn: "骑士美德",
    name_fr: "Vertus Chevaleresques"
  },
  "knightly-virtue": {
    name_de: "Knightly Virtue",
    name_en: "Knightly Virtue",
    name_cn: "骑士美德",
    name_fr: "Vertu Chevaleresque"
  },
  "pledges-of-honour": {
    name_de: "Pledges of Honour",
    name_en: "Pledges of Honour",
    name_cn: "Pledges of Honour",
    name_fr: "Promesses d’Honneur Nobles"
  },
  "pledge-of-honour": {
    name_de: "Pledge of Honour",
    name_en: "Pledge of Honour",
    name_cn: "Pledge of Honour",
    name_fr: "Promesse d’Honneur Noble"
  },
  "knightly-pledges-of-honour": {
    name_de: "Knightly Pledges of Honour",
    name_en: "Knightly Pledges of Honour",
    name_cn: "Knightly Pledges of Honour",
    name_fr: "Promesses d’Honneur Chevaleresques"
  },
  "knightly-pledge-of-honour": {
    name_de: "Knightly Pledge of Honour",
    name_en: "Knightly Pledge of Honour",
    name_cn: "Knightly Pledge of Honour",
    name_fr: "Promesse d’Honneur Chevaleresque"
  },
  "elven-honours": {
    name_de: "Elven Honours",
    name_en: "Elven Honours",
    name_es: "Honores Élficos",
    name_cn: "精灵荣耀",
    name_fr: "Honneurs Elfiques"
  },
  "elven-honour": {
    name_de: "Elven Honour",
    name_en: "Elven Honour",
    name_es: "Honor Élfico",
    name_cn: "精灵荣耀",
    name_fr: "Honneur Elfique"
  },
  none: {
    name_de: "Keine",
    name_en: "None",
    name_cn: "无",
    name_fr: "Aucun"
  },
  daemonology: {
    name_de: "Dämonologie",
    name_en: "Daemonology",
    name_cn: "恶魔法系",
    name_fr: "Démonisme"
  },
  "dark-magic": {
    name_de: "Schwarze Magie",
    name_en: "Dark Magic",
    name_cn: "黑暗魔法",
    name_fr: "Magie Noire"
  },
  elementalism: {
    name_de: "Elementarismus",
    name_en: "Elementalism",
    name_cn: "元素法系",
    name_fr: "Élémentalisme"
  },
  "battle-magic": {
    name_de: "Kampfmagie",
    name_en: "Battle Magic",
    name_cn: "战斗魔法",
    name_fr: "Magie de Bataille"
  },
  "high-magic": {
    name_de: "Weiße Magie",
    name_en: "High Magic",
    name_cn: "高等法术",
    name_fr: "Haute Magie"
  },
  illusion: {
    name_de: "Illusion",
    name_en: "Illusion",
    name_cn: "幻术法系",
    name_fr: "Illusionnisme"
  },
  necromancy: {
    name_de: "Nekromantie",
    name_en: "Necromancy",
    name_cn: "死灵法系",
    name_fr: "Nécromancie"
  },
  "waaagh-magic": {
    name_de: "Waaagh! Magie",
    name_en: "Waaagh! Magic",
    name_cn: "Waaagh!魔法",
    name_fr: "Magie Waaagh!"
  },
  "troll-magic": {
    name_de: "Troll Magie",
    name_en: "Troll Magic",
    name_cn: "巨魔法系",
    name_fr: "Magie Troll"
  },
  shadowlands: {
    name_de: "Shadowlands",
    name_en: "Shadowlands",
    name_cn: "阴影之地法系",
    name_fr: "Terres des Ombres"
  },
  "errantry-crusades": {
    name_de: "Errantry Crusades",
    name_en: "Errantry Crusades",
    name_cn: "侠义远征军",
    name_fr: "Croisades d’Errance"
  },
  "bretonnian-exiles": {
    name_de: "Bretonnian Exiles",
    name_en: "Bretonnian Exiles",
    name_cn: "巴托尼亚放逐者",
    name_fr: "Exilés Bretonniens"
  },
  "questing-host": {
    name_de: "Questing Host",
    name_en: "Questing Host",
    name_cn: "Questing Host",
    name_fr: "Ost en Quête"
  },
  "nehekharan-royal-hosts": {
    name_de: "Nehekharan Royal Hosts",
    name_en: "Nehekharan Royal Hosts",
    name_cn: "尼赫喀拉皇家大军",
    name_fr: "Osts Royaux de Nehekhara"
  },
  "mortuary-cults": {
    name_de: "Mortuary Cults",
    name_en: "Mortuary Cults",
    name_cn: "葬仪教团",
    name_fr: "Cultes Mortuaires"
  },
  "barrow-kingdoms": {
    name_de: "Barrow Kingdoms",
    name_en: "Barrow Kingdoms",
    name_cn: "Barrow Kingdoms",
    name_fr: "Royaumes des Tertres"
  },
  "nomadic-waaagh": {
    name_de: "Nomadic Waaagh!",
    name_en: "Nomadic Waaagh!",
    name_cn: "游牧Waaagh!",
    name_fr: "Waaagh! Nomade"
  },
  "troll-horde": {
    name_de: "Troll Horde",
    name_en: "Troll Horde",
    name_cn: "巨魔大军",
    name_fr: "Horde de Trolls"
  },
  "wolves-of-the-sea": {
    name_de: "Wolves of the Sea",
    name_en: "Wolves of the Sea",
    name_cn: "狩海群狼",
    name_fr: "Loups des Mers"
  },
  "heralds-of-darkness": {
    name_de: "Heralds of Darkness",
    name_en: "Heralds of Darkness",
    name_cn: "黑暗先驱",
    name_fr: "Hérauts des Ténèbres"
  },
  "chaos-dwarfs": {
    name_de: "Chaos Dwarfs",
    name_en: "Chaos Dwarfs",
    name_cn: "混沌矮人",
    name_fr: "Nains du Chaos"
  },
  "cd-renegade": {
    name_de: "Renegade",
    name_en: "Renegade",
    name_cn: "Renegade",
    name_fr: "Renegade"
  },
  "vampire-counts": {
    name_de: "Vampirfürsten",
    name_en: "Vampire Counts",
    name_cn: "吸血鬼公爵",
    name_fr: "Comtes Vampires"
  },
  "vc-renegade": {
    name_de: "Renegade",
    name_en: "Renegade",
    name_cn: "Renegade",
    name_fr: "Renegade"
  },
  "vampiric-powers": {
    name_de: "Vampirkräfte",
    name_en: "Vampiric Powers",
    name_cn: "吸血鬼之力",
    name_fr: "Pouvoirs Vampiriques"
  },
  "vampiric-power": {
    name_de: "Vampirkraft",
    name_en: "Vampiric Power",
    name_cn: "吸血鬼之力",
    name_fr: "Pouvoir Vampirique"
  },
  "dark-elves": {
    name_de: "Dark Elves",
    name_en: "Dark Elves",
    name_cn: "黑暗精灵",
    name_fr: "Elfes Noirs"
  },
  "de-renegade": {
    name_de: "Renegade",
    name_en: "Renegade",
    name_cn: "Renegade",
    name_fr: "Renegade"
  },
  skaven: {
    name_de: "Skaven",
    name_en: "Skaven",
    name_cn: "斯卡文鼠人",
    name_fr: "Skavens"
  },
  "sk-renegade": {
    name_de: "Renegade",
    name_en: "Renegade",
    name_cn: "Renegade",
    name_fr: "Renegade"
  },
  "daemons-of-chaos": {
    name_de: "Daemons of Chaos",
    name_en: "Daemons of Chaos",
    name_cn: "混沌恶魔",
    name_fr: "Démons du Chaos"
  },
  "doc-renegade": {
    name_de: "Renegade",
    name_en: "Renegade",
    name_cn: "Renegade",
    name_fr: "Renegade"
  },
  "daemonic-gifts-common": {
    name_de: "Chaotic Gifts",
    name_en: "Chaotic Gifts",
    name_cn: "混沌赠礼",
    name_fr: "Dons du Chaos"
  },
  "daemonic-gift-common": {
    name_de: "Chaotic Gift",
    name_en: "Chaotic Gift",
    name_cn: "混沌赠礼",
    name_fr: "Don du Chaos"
  },
  "daemonic-icons-common": {
    name_de: "Chaotic Icons",
    name_en: "Chaotic Icons",
    name_cn: "混沌圣像",
    name_fr: "Icônes du Chaos"
  },
  "daemonic-icon-common": {
    name_de: "Chaotic Icon",
    name_en: "Chaotic Icon",
    name_cn: "混沌圣像",
    name_fr: "Icône du Chaos"
  },
  "daemonic-gifts-khorne": {
    name_de: "Gifts of Khorne",
    name_en: "Gifts of Khorne",
    name_cn: "Gifts of Khorne",
    name_fr: "Dons de Khorne"
  },
  "daemonic-gift-khorne": {
    name_de: "Gift of Khorne",
    name_en: "Gift of Khorne",
    name_cn: "恐虐赠礼",
    name_fr: "Don de Khorne"
  },
  "daemonic-icons-khorne": {
    name_de: "Icons of Khorne",
    name_en: "Icons of Khorne",
    name_cn: "恐虐圣像",
    name_fr: "Icônes de Khorne"
  },
  "daemonic-icon-khorne": {
    name_de: "Icon of Khorne",
    name_en: "Icon of Khorne",
    name_cn: "恐虐圣像",
    name_fr: "Icône de Khorne"
  },
  "daemonic-gifts-nurgle": {
    name_de: "Gifts of Nurgle",
    name_en: "Gifts of Nurgle",
    name_cn: "纳垢赠礼",
    name_fr: "Dons de Nurgle"
  },
  "daemonic-gift-nurgle": {
    name_de: "Gift of Nurgle",
    name_en: "Gift of Nurgle",
    name_cn: "纳垢赠礼",
    name_fr: "Don de Nurgle"
  },
  "daemonic-icons-nurgle": {
    name_de: "Icons of Nurgle",
    name_en: "Icons of Nurgle",
    name_cn: "纳垢圣像",
    name_fr: "Icônes de Nurgle"
  },
  "daemonic-icon-nurgle": {
    name_de: "Icon of Nurgle",
    name_en: "Icon of Nurgle",
    name_cn: "纳垢圣像",
    name_fr: "Icône de Nurgle"
  },
  "daemonic-gifts-slaanesh": {
    name_de: "Gifts of Slaanesh",
    name_en: "Gifts of Slaanesh",
    name_cn: "色孽赠礼",
    name_fr: "Dons de Slaanesh"
  },
  "daemonic-gift-slaanesh": {
    name_de: "Gift of Slaanesh",
    name_en: "Gift of Slaanesh",
    name_cn: "色孽赠礼",
    name_fr: "Don de Slaanesh"
  },
  "daemonic-icons-slaanesh": {
    name_de: "Icons of Slaanesh",
    name_en: "Icons of Slaanesh",
    name_cn: "色孽圣像",
    name_fr: "Icônes de Slaanesh"
  },
  "daemonic-icon-slaanesh": {
    name_de: "Icon of Slaanesh",
    name_en: "Icon of Slaanesh",
    name_cn: "色孽圣像",
    name_fr: "Icône de Slaanesh"
  },
  "daemonic-gifts-tzeentch": {
    name_de: "Gifts of Tzeentch",
    name_en: "Gifts of Tzeentch",
    name_cn: "奸奇赠礼",
    name_fr: "Dons de Tzeentch"
  },
  "daemonic-gift-tzeentch": {
    name_de: "Gift of Tzeentch",
    name_en: "Gift of Tzeentch",
    name_cn: "奸奇赠礼",
    name_fr: "Don de Tzeentch"
  },
  "daemonic-icons-tzeentch": {
    name_de: "Icons of Tzeentch",
    name_en: "Icons of Tzeentch",
    name_cn: "奸奇圣像",
    name_fr: "Icônes de Tzeentch"
  },
  "daemonic-icon-tzeentch": {
    name_de: "Icon of Tzeentch",
    name_en: "Icon of Tzeentch",
    name_cn: "奸奇圣像",
    name_fr: "Icône de Tzeentch"
  },
  "forbidden-poisons": {
    name_de: "Forbidden Poisons",
    name_en: "Forbidden Poisons",
    name_cn: "禁忌剧毒",
    name_fr: "Poisons Interdits"
  },
  "gifts-of-khaine": {
    name_de: "Gifts of Khaine",
    name_en: "Gifts of Khaine",
    name_cn: "凯恩赠礼",
    name_fr: "Dons de Khaine"
  },
  "forbidden-poison": {
    name_de: "Forbidden Poison",
    name_en: "Forbidden Poison",
    name_cn: "禁忌剧毒",
    name_fr: "Poison Interdit"
  },
  "gift-of-khaine": {
    name_de: "Gift of Khaine",
    name_en: "Gift of Khaine",
    name_cn: "凯恩赠礼",
    name_fr: "Don de Khaine"
  },
  "ogre-kingdoms": {
    name_de: "Ogre Kingdoms",
    name_en: "Ogre Kingdoms",
    name_cn: "食人魔王国",
    name_fr: "Royaumes Ogres"
  },
  "ok-renegade": {
    name_de: "Renegade",
    name_en: "Renegade",
    name_cn: "Renegade",
    name_fr: "Renegade"
  },
  "big-names": {
    name_de: "Big Names",
    name_en: "Big Names",
    name_cn: "威名",
    name_fr: "Grands Noms"
  },
  "big-name": {
    name_de: "Big Name",
    name_en: "Big Name",
    name_cn: "威名",
    name_fr: "Grand Nom"
  },
  "disciplines-old-ones": {
    name_de: "Disciplines of the Old Ones",
    name_en: "Disciplines of the Old Ones",
    name_cn: "上古戒律",
    name_fr: "Disciplines des Anciens"
  },
  "discipline-old-ones": {
    name_de: "Discipline of the Old Ones",
    name_en: "Discipline of the Old Ones",
    name_cn: "上古戒律",
    name_fr: "Discipline des Anciens"
  },
  lizardmen: {
    name_de: "Lizardmen",
    name_en: "Lizardmen",
    name_cn: "蜥蜴人",
    name_fr: "Hommes-Lézards"
  },
  "lm-renegade": {
    name_de: "Renegade",
    name_en: "Renegade",
    name_cn: "Renegade",
    name_fr: "Renegade"
  },
  "city-state-of-nuln": {
    name_de: "City-State of Nuln",
    name_en: "City-State of Nuln",
    name_cn: "努恩城卫",
    name_fr: "Cité-État de Nuln"
  },
  "knightly-order-panther": {
    name_de: "Order of the Knights Panther",
    name_en: "Order of the Knights Panther",
    name_cn: "猎豹骑士团",
    name_fr: "Ordre des Chevaliers Panthères"
  },
  "knightly-order-white-wolf": {
    name_de: "Order of the White Wolf",
    name_en: "Order of the White Wolf",
    name_cn: "白狼骑士团",
    name_fr: "Ordre du Loup Blanc"
  },
  "knightly-order-blazing-sun": {
    name_de: "Order of the Blazing Sun",
    name_en: "Order of the Blazing Sun",
    name_cn: "焰阳骑士团",
    name_fr: "Order du Soleil"
  },
  "knightly-order-morr": {
    name_de: "Order of the Knights of Morr",
    name_en: "Order of the Knights of Morr",
    name_cn: "莫尔骑士团",
    name_fr: "Ordre des Chevaliers de Morr"
  },
  "knightly-order-fiery-heart": {
    name_de: "Order of the Fiery Heart",
    name_en: "Order of the Fiery Heart",
    name_cn: "燃烧之心骑士团",
    name_fr: "Ordre du Cœur Ardent"
  },
  "the-chracian-warhost": {
    name_de: "The Chracian Warhost",
    name_en: "The Chracian Warhost",
    name_cn: "查瑞斯战团",
    name_fr: "L’Ost de Chrace"
  },
  "sea-guard-garrison": {
    name_de: "Sea Guard Garrison",
    name_en: "Sea Guard Garrison",
    name_cn: "海卫戍军",
    name_fr: "Garnison de la Garde Maritime"
  },
  "orions-wild-hunt": {
    name_de: "Orion's Wild Hunt",
    name_en: "Orion's Wild Hunt",
    name_cn: "奥莱恩的狂猎",
    name_fr: "Chasse Sauvage d’Orion"
  },
  "host-of-talsyn": {
    name_de: "Host of Talsyn",
    name_en: "Host of Talsyn",
    name_cn: "塔塞恩大军",
    name_fr: "Ost de Talsyn"
  },
  "spirits-of-the-forest": {
    name_de: "Spirits of the Forest",
    name_en: "Spirits of the Forest",
    name_cn: "Spirits of the Forest",
    name_fr: "Esprits de la Forêt"
  },
  "lore-of-the-wilds": {
    name_de: "Lore of the Wilds",
    name_en: "Lore of the Wilds",
    name_cn: "荒野法系",
    name_fr: "Domaine des Terres Sauvages"
  },
  kindreds: {
    name_de: "Alter/Noble Kindreds",
    name_en: "Alter/Noble Kindreds",
    name_cn: "易形/贵族亲族",
    name_fr: "Clans Changeformes/Nobles"
  },
  kindred: {
    name_de: "Kindred",
    name_en: "Kindred",
    name_cn: "亲族",
    name_fr: "Clan"
  },
  "minotaur-blood-herd": {
    name_de: "Minotaur Blood Herd",
    name_en: "Minotaur Blood Herd",
    name_cn: "牛头人血兽群",
    name_fr: "Harde de Sang Minotaure"
  },
  "wild-herd": {
    name_de: "Wild Herd",
    name_en: "Wild Herd",
    name_cn: "狂野兽群",
    name_fr: "Harde Sauvage"
  },
  "primal-magic": {
    name_de: "Lore of Primal Magic",
    name_en: "Lore of Primal Magic",
    name_cn: "原始法系",
    name_fr: "Domaine de Magie Primordiale"
  },
  "grand-cathay": {
    name_de: "Grand Cathay",
    name_en: "Grand Cathay",
    name_cn: "震旦天朝",
    name_fr: "Grand Cathay"
  },
  "lore-of-yang": {
    name_de: "Lore of Yang",
    name_en: "Lore of Yang",
    name_cn: "阳系法术",
    name_fr: "Domaine de Yang"
  },
  "lore-of-yin": {
    name_de: "Lore of Yin",
    name_en: "Lore of Yin",
    name_cn: "阴系法术",
    name_fr: "Domaine de Yin"
  },
  "jade-fleet": {
    name_de: "Jade Fleet",
    name_en: "Jade Fleet",
    name_cn: "玉舰队",
    name_fr: "Flotte de Jade"
  },
  "renegade-crowns": {
    name_de: "Renegade Crowns",
    name_en: "Renegade Crowns",
    name_cn: "变节王冠",
    name_fr: "Couronnes Renégates"
  },
  "slayer-host": {
    name_de: "Slayer Host",
    name_en: "Slayer Host",
    name_cn: "屠夫军团",
    name_fr: "Ost Tueur"
  },
  "battle-march": {
    name_de: "Battle March",
    name_en: "Battle March",
    name_cn: "战斗行军",
    name_fr: "Colonne de Bataille"
  },
  "incantation-scrolls": {
    name_de: "Incantation Scrolls",
    name_en: "Incantation Scrolls",
    name_cn: "咒语卷轴",
    name_fr: "Parchemins d’Incantation"
  },
  "incantation-scroll": {
    name_de: "Incantation Scroll",
    name_en: "Incantation Scroll",
    name_cn: "咒语卷轴",
    name_fr: "Parchemins d’Incantation"
  },
  "warriors-of-wind-and-field": {
    name_de: "Warriors of Wind & Field",
    name_en: "Warriors of Wind & Field",
    name_cn: "Warriors of Wind & Field",
    name_fr: "Guerriers des Vents et des Champs"
  },
  "hordes-of-chaos": {
    name_de: "Hordes of Chaos",
    name_en: "Hordes of Chaos",
    name_cn: "Hordes of Chaos",
    name_fr: "Hordes du Chaos"
  },
  "guardians-of-the-underway-bm": {
    name_de: "Wächter des Tunnelwegenetzes",
    name_en: "Guardians of the Underway",
    name_cn: "Guardians of the Underway",
    name_fr: "Gardiens du Dédale"
  },
  "witchfinders-crusade-bm": {
    name_de: "Hexenjäger-Kreuzzug",
    name_en: "Witchfinders' Crusade",
    name_cn: "Witchfinders' Crusade",
    name_fr: "Croisade de Chasseurs de Sorcières"
  },
  "kinbands-of-fyr-darric-bm": {
    name_de: "Sippenscharen von Fyr Darric",
    name_en: "Kinbands of Fyr Darric",
    name_cn: "Kinbands of Fyr Darric",
    name_fr: "Bandes Claniques de Fyr Darric"
  },
  "black-orc-brawlerz-bm": {
    name_de: "Schwarzork-Kloppa",
    name_en: "Black Orc Brawlerz",
    name_cn: "Black Orc Brawlerz",
    name_fr: "Kastagneurs Orques Noirs"
  },
  "ruinous-cults-bm": {
    name_de: "Kulte der Verderbnis",
    name_en: "Ruinous Cults",
    name_cn: "Ruinous Cults",
    name_fr: "Cultes de la Ruine"
  },
  "centigor-warherds-bm": {
    name_de: "Zentigor-Kriegsherden",
    name_en: "Centigor Warherds",
    name_cn: "Centigor Warherds",
    name_fr: "Hardes de Guerre de Centigors"
  }
};

// zrodla/owb/src/utils/string.js
var normalizeRuleName = (string = "") => {
  return string.toLowerCase().replace(/ *\([^)]*\) */g, "").replace(/\{/g, "").replace(/\}/g, "").replace(/\*/g, "").replace(/\[/g, "").replace(/\]/g, "").replace(/^[0-9]+x /g, "").replace(/“/g, '"').replace(/”/g, '"').trim();
};
var equalsOrIncludes = (strOrArray, x) => x === strOrArray || Array.isArray(strOrArray) && strOrArray.includes(x);
var matchesRestriction = (restriction, value) => {
  if (!restriction) {
    return true;
  }
  if (typeof restriction === "string" || Array.isArray(restriction)) {
    return restriction.includes(value);
  }
  return true;
};
function joinWithOr(arr) {
  if (arr.length === 0) {
    return "";
  } else if (arr.length === 1) {
    return arr[0];
  } else {
    return `${arr.slice(0, -1).join(", ")} or ${arr[arr.length - 1]}`;
  }
}
function joinWithAnd(arr) {
  if (arr.length === 0) {
    return "";
  } else if (arr.length === 1) {
    return arr[0];
  } else {
    return `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`;
  }
}

// zrodla/owb/src/components/rules-index/rules-index-export.json
var rules_index_export_default = {
  "forsaken by khorne": {
    url: "special-rules/forsaken-by-khorne",
    page: "RH, p. 63"
  },
  "forsaken by nurgle": {
    url: "special-rules/forsaken-by-nurgle",
    page: "RH, p. 63"
  },
  "forsaken by slaanesh": {
    url: "special-rules/forsaken-by-slaanesh",
    page: "RH, p. 63"
  },
  "forsaken by tzeentch": {
    url: "special-rules/forsaken-by-tzeentch",
    page: "RH, p. 63"
  },
  "the origins of the infamous": {
    url: "special-rules/the-origins-of-the-infamous",
    page: "AJ:TWoSF, p. 37"
  },
  "oi! watch dis!": {
    url: "special-rules/oi-watch-dis",
    page: "WCBMAoIRR, p. 1"
  },
  "my will be done": {
    url: "special-rules/my-will-be-done",
    page: "RH, p. 126"
  },
  "the arrow of kurnous": {
    url: "special-rules/the-arrow-of-kurnous",
    page: "FoF, p. 120"
  },
  "discipline of the dragon": {
    url: "special-rules/discipline-of-the-dragon",
    page: "AJ:TBotGB, p. 43"
  },
  "goad beast": { url: "special-rules/goad-beast", page: "DE, p. 5" },
  "chracian pride": {
    url: "special-rules/chracian-pride",
    page: "AJ:HER, p. 29"
  },
  "chaotic cults": {
    url: "special-rules/chaotic-cults",
    page: "AJ:TRoW, p. 43"
  },
  "aura of the lady": {
    url: "special-rules/aura-of-the-lady",
    page: "FoF, p. 87"
  },
  "from the wilds": {
    url: "special-rules/from-the-wilds",
    page: "AJ:TWoSF, p. 47"
  },
  "collapse & burn": {
    url: "special-rules/collapse-and-burn",
    page: "WCBMAoIFoF, p. 1"
  },
  "chieftains of the hunter-king": {
    url: "special-rules/chieftains-of-the-hunter-king",
    page: "AJ:WER, p. 29"
  },
  "eshin infiltration": {
    url: "special-rules/eshin-infiltration",
    page: "SK, p. 5"
  },
  "daemonic charge": {
    url: "special-rules/daemonic-charge",
    page: "DoC, p. 3"
  },
  "ancestral grudge": {
    url: "special-rules/ancestral-grudge",
    page: "FoF, p. 12"
  },
  "banner of the count": {
    url: "special-rules/banner-of-the-count",
    page: "VC, p. 4"
  },
  '"hold the line!"': {
    url: "special-rules/hold-the-line",
    page: "FoF, p. 48"
  },
  "ancestral fury": {
    url: "special-rules/ancestral-fury",
    page: "AJ:DMH, p. 29"
  },
  "infernal engineer": {
    url: "special-rules/infernal-engineer",
    page: "CD, p. 3"
  },
  '"grind them down!"': {
    url: "special-rules/grind-them-down",
    page: "AJ:TKoK, p. 31"
  },
  "dynastic rulers": {
    url: "special-rules/dynastic-rulers",
    page: "AJ:TDoLC, p. 44"
  },
  "disdain of the dragons": {
    url: "special-rules/disdain-of-the-dragons",
    page: "AJ:AoGC, p. 26"
  },
  "bloodshed & butchery": {
    url: "special-rules/bloodshed-and-butchery",
    page: "AJ:BB, p. 29"
  },
  "acts of gallantry": {
    url: "special-rules/acts-of-gallantry",
    page: "AJ:TDoLC, p. 35"
  },
  "cunning hunters": {
    url: "special-rules/cunning-hunters",
    page: "AJ:O&GT, p. 29"
  },
  "banished lords": {
    url: "special-rules/banished-lords",
    page: "AJ:KoB, p. 31"
  },
  "battle wizards": {
    url: "special-rules/battle-wizards",
    page: "AJ:TRoB, p. 37"
  },
  "mob rule": { url: "special-rules/mob-rule", page: "RH, p. 14" },
  "an unholy union": {
    url: "special-rules/an-unholy-union",
    page: "AJ:TMoC, p. 43"
  },
  "chaos rewards": {
    url: "special-rules/chaos-rewards",
    page: "AJ:TMoC, p. 34"
  },
  brayhorn: { url: "special-rules/brayhorn", page: "RH, p. 92" },
  "horn of isha": {
    url: "special-rules/horn-of-isha",
    page: "FoF, p. 159"
  },
  "flee to safety": {
    url: "special-rules/flee-to-safety",
    page: "BMGC, p. 37"
  },
  "arcane shield": { url: "special-rules/arcane-shield", page: "LM, p. 3" },
  "cathayan black powder": {
    url: "special-rules/cathayan-black-powder",
    page: "AJ:DotSD, p. 45"
  },
  "bellowers & musicians": {
    url: "special-rules/bellowers-and-musicians",
    page: "OK, p. 2"
  },
  "big guns know no fear": {
    url: "special-rules/big-guns-know-no-fear",
    page: "AJ:EoM, p. 29"
  },
  "rampant mutation": {
    url: "special-rules/rampant-mutation",
    page: "RH, p. 63"
  },
  "blessings of grimnir": {
    url: "special-rules/blessings-of-grimnir",
    page: "AJ:TWoSF, p. 48"
  },
  "the exile's vow": {
    url: "special-rules/the-exiles-vow",
    page: "AJ:KoB, p. 31"
  },
  "shield of the lady": {
    url: "special-rules/shield-of-the-lady",
    page: "FoF, p. 87"
  },
  "warriors of the field": {
    url: "special-rules/warriors-of-the-field",
    page: "AJ:TBotGB, p. 43"
  },
  "entrenched position": {
    url: "special-rules/entrenched-position",
    page: "AJ:EoM, p. 29"
  },
  "mastery of the storm winds": {
    url: "special-rules/mastery-of-the-storm-winds",
    page: "AJ:AoGC, p. 27"
  },
  "hit 'em fast and hit 'em 'ard!": {
    url: "special-rules/hit-em-fast-and-hit-em-ard",
    page: "AJ:O&GT, p. 29"
  },
  "ogre charge": {
    url: "special-rules/ogre-charge",
    page: "AJ:EoM, p. 40, OK, p. 24, AJ:O&GT, p. 40, RH, p. 64"
  },
  "campaign yeomen": {
    url: "special-rules/campaign-yeomen",
    page: "AJ:TDoLC, p. 35"
  },
  "the mercenary hosts": {
    url: "special-rules/the-mercenary-hosts",
    page: "AJ:TWoSF, p. 37"
  },
  "gifts of khaine": {
    url: "special-rules/gifts-of-khaine",
    page: "DE, p. 6"
  },
  "the language of the priests": {
    url: "special-rules/the-language-of-the-priests",
    page: "AJ:TKoK, p. 31"
  },
  '"for the dark gods!"': {
    url: "special-rules/for-the-dark-gods",
    page: "AJ:TMoC, p. 43"
  },
  guardians: { url: "special-rules/guardians", page: "LM, p. 6" },
  "mercenary handgun drill": {
    url: "special-rules/mercenary-handgun-drill",
    page: "AJ:DotSD, p. 45"
  },
  "bull charge": { url: "special-rules/bull-charge", page: "OK, p. 3" },
  "praising the gods": {
    url: "special-rules/praising-the-gods",
    page: "AJ:TRoW, p. 43"
  },
  "naval discipline": {
    url: "special-rules/naval-discipline",
    page: "FoF, p. 162"
  },
  '"look snorri, trolls!"': {
    url: "special-rules/look-snorri-trolls",
    page: "AJ:TWoSF, p. 47"
  },
  "big stabbas": { url: "special-rules/big-stabbas", page: "RH, p. 22" },
  oathstone: { url: "special-rules/oathstone", page: "FoF, p. 13" },
  "khemri - the first dynasty": {
    url: "special-rules/khemri-the-first-dynasty",
    page: "AJ:TDoLC, p. 44"
  },
  "troubadour of loec": { url: "special-rules/troubadour-of-loec" },
  "hidden skaven": { url: "special-rules/hidden-skaven", page: "SK, p. 5" },
  gorefeast: { url: "special-rules/gorefeast", page: "DoC, p. 7" },
  "slaughterer's call": {
    url: "special-rules/slaughterers-call",
    page: "RH, p. 94"
  },
  "flaming arrows": {
    url: "special-rules/flaming-arrows",
    page: "WCBMAoIFoF, p. 2"
  },
  "banner of the king": {
    url: "special-rules/banner-of-the-king",
    page: "RH, p. 127"
  },
  "riches & heirlooms": {
    url: "special-rules/riches-and-heirlooms",
    page: "AJ:DMH, p. 29"
  },
  "devotees of ruin": {
    url: "special-rules/devotees-of-ruin",
    page: "WCBMAoIRR, p. 2"
  },
  "finest charioteers": {
    url: "special-rules/finest-charioteers",
    page: "AJ:TRoB, p. 37"
  },
  "sorcerer's curse": {
    url: "special-rules/sorcerers-curse",
    page: "CD, p. 3"
  },
  "non-combatant": {
    url: "special-rules/non-combatant",
    page: "BMGC, p. 37"
  },
  "hidden trails": {
    url: "special-rules/hidden-trails",
    page: "AJ:HER, p. 29"
  },
  "master of battle": {
    url: "special-rules/master-of-battle",
    page: "FoF, p. 50"
  },
  "the death of a general": {
    url: "special-rules/the-death-of-a-general",
    page: "VC, p. 4"
  },
  "champions of slaughter": {
    url: "special-rules/champions-of-slaughter",
    page: "AJ:BB, p. 29"
  },
  "the spirit of kurnous": {
    url: "special-rules/the-spirit-of-kurnous",
    page: "AJ:WER, p. 29"
  },
  "cry of war": { url: "special-rules/cry-of-war", page: "DE, p. 6" },
  "rune of khaine": {
    url: "special-rules/rune-of-khaine",
    page: "DE, p. 6"
  },
  witchbrew: { url: "special-rules/witchbrew", page: "DE, p. 6" },
  "unity & harmony": {
    url: "special-rules/unity-and-harmony",
    page: "AJ:DotSD, p. 45"
  },
  "gun limbers": {
    url: "special-rules/gun-limbers",
    page: "AJ:EoM, p. 29"
  },
  "worthy of kurnous": {
    url: "special-rules/worthy-of-kurnous",
    page: "AJ:WER, p. 29"
  },
  "pious fury": {
    url: "special-rules/pious-fury",
    page: "WCBMAoIFoF, p. 2"
  },
  "cloud of flies": {
    url: "special-rules/cloud-of-flies",
    page: "SK, p. 6"
  },
  "warriors of chrace": {
    url: "special-rules/warriors-of-chrace",
    page: "AJ:HER, p. 29"
  },
  "rasetra - the second dynasty": {
    url: "special-rules/rasetra-the-second-dynasty",
    page: "AJ:TDoLC, p. 44"
  },
  "totem of endless bloodletting": {
    url: "special-rules/totem-of-endless-bloodletting",
    page: "DoC, p. 7"
  },
  "quell panic": { url: "special-rules/quell-panic", page: "CD, p. 6" },
  "the eyes of chaos": {
    url: "special-rules/the-eyes-of-chaos",
    page: "WCBMAoIRR, p. 2"
  },
  "holy weapons": {
    url: "special-rules/holy-weapons",
    page: "AJ:TDoLC, p. 35"
  },
  "noble cavalry": {
    url: "special-rules/noble-cavalry",
    page: "AJ:TRoB, p. 37"
  },
  "untrusting allies": {
    url: "special-rules/untrusting-allies",
    page: "AJ:TMoC, p. 43"
  },
  "thralls of chaos": {
    url: "special-rules/thralls-of-chaos",
    page: "AJ:TMoC, p. 44"
  },
  "skirmish screen": {
    url: "special-rules/skirmish-screen",
    page: "LM, p. 8"
  },
  "borne aloft": { url: "special-rules/borne-aloft", page: "FoF, p. 13" },
  "warriors of the land": {
    url: "special-rules/warriors-of-the-land",
    page: "AJ:TBotGB, p. 43"
  },
  "skulking menace": {
    url: "special-rules/skulking-menace",
    page: "RH, p. 24"
  },
  "supreme matriarch of nan-gau": {
    url: "special-rules/supreme-matriarch-of-nan-gau",
    page: "AJ:AoGC, p. 27"
  },
  "cult of the bloodied hound": {
    url: "special-rules/cult-of-the-bloodied-hound",
    page: "AJ:TRoW, p. 43"
  },
  phalanx: { url: "special-rules/phalanx", page: "AJ:TWoSF, p. 37" },
  "troll hunters": {
    url: "special-rules/troll-hunters",
    page: "AJ:TWoSF, p. 47"
  },
  "spawn of khorne": {
    url: "special-rules/spawn-of-khorne",
    page: "RH, p. 66"
  },
  "butcher's cauldron": {
    url: "special-rules/butchers-cauldron",
    page: "OK, p. 4"
  },
  "chracian warriors": {
    url: "special-rules/chracian-warriors",
    page: "FoF, p. 163"
  },
  "invocation of nehek": {
    url: "special-rules/invocation-of-nehek",
    page: "VC, p. 5"
  },
  "reclaimed glory": {
    url: "special-rules/reclaimed-glory",
    page: "AJ:KoB, p. 31"
  },
  "hidden dark elves": {
    url: "special-rules/hidden-dark-elves",
    page: "DE, p. 7"
  },
  "hunting packs": {
    url: "special-rules/hunting-packs",
    page: "AJ:O&GT, p. 29"
  },
  "lay in wait": {
    url: "special-rules/lay-in-wait",
    page: "AJ:TKoK, p. 31"
  },
  "sworn protector": {
    url: "special-rules/sworn-protector",
    page: "RH, p. 127"
  },
  "striking a grudge": {
    url: "special-rules/striking-a-grudge",
    page: "AJ:DMH, p. 29"
  },
  "hawk-eyed archer": {
    url: "special-rules/hawk-eyed-archer",
    page: "FoF, p. 123"
  },
  "peasant's duty": {
    url: "special-rules/peasants-duty",
    page: "FoF, p. 88"
  },
  "suffer not...": { url: "special-rules/suffer-not", page: "FoF, p. 51" },
  "guardians of the herdstones": {
    url: "special-rules/guardians-of-the-herdstones",
    page: "AJ:BB, p. 29"
  },
  "bestial charge": {
    url: "special-rules/bestial-charge",
    page: "RH, p. 97, AJ:BB, p. 40"
  },
  "servants of loec": {
    url: "special-rules/servants-of-loec",
    page: "WCBMAoIFoF, p. 3"
  },
  "forbidden poisons": {
    url: "special-rules/forbidden-poisons",
    page: "DE, p. 7"
  },
  "war balloons": {
    url: "special-rules/war-balloons",
    page: "AJ:DotSD, p. 45"
  },
  "warriors of the wilderness": {
    url: "special-rules/warriors-of-the-wilderness",
    page: "AJ:HER, p. 29"
  },
  "toad rage": { url: "special-rules/toad-rage", page: "LM, p. 11" },
  "king's guard": { url: "special-rules/kings-guard", page: "FoF, p. 163" },
  "ancient enemies": {
    url: "special-rules/ancient-enemies",
    page: "AJ:WER, p. 33"
  },
  "spawn of nurgle": {
    url: "special-rules/spawn-of-nurgle",
    page: "RH, p. 66"
  },
  sacrifice: { url: "special-rules/sacrifice", page: "AJ:TMoC, p. 44" },
  "storm call": { url: "spell/storm-call", page: "RB, p. 326" },
  "running with the pack": {
    url: "special-rules/running-with-the-pack",
    page: "OK, p. 5"
  },
  "prayers of sigmar": {
    url: "special-rules/prayers-of-sigmar",
    page: "FoF, p. 52"
  },
  "arise!": { url: "special-rules/arise", page: "RH, p. 128" },
  "shades of death": {
    url: "special-rules/shades-of-death",
    page: "AJ:TRoB, p. 37"
  },
  "wrath of the storm": {
    url: "special-rules/wrath-of-the-storm",
    page: "AJ:AoGC, p. 27"
  },
  "carriage hauler": {
    url: "special-rules/carriage-hauler",
    page: "CD, p. 10"
  },
  "magics of the dark gods": {
    url: "special-rules/magics-of-the-dark-gods",
    page: "AJ:BB, p. 29"
  },
  "on da move": { url: "special-rules/on-da-move", page: "AJ:O&GT, p. 29" },
  "deploying weapon teams": {
    url: "special-rules/deploying-weapon-teams",
    page: "SK, p. 8"
  },
  "questing heroes": {
    url: "special-rules/questing-heroes",
    page: "AJ:TDoLC, p. 35"
  },
  "ancestral shield": {
    url: "special-rules/ancestral-shield",
    page: "FoF, p. 14"
  },
  "masterful outriders": {
    url: "special-rules/masterful-outriders",
    page: "AJ:TKoK, p. 31"
  },
  "crusading knights": {
    url: "special-rules/crusading-knights",
    page: "AJ:KoB, p. 35"
  },
  "the hunger": { url: "special-rules/the-hunger", page: "VC, p. 6" },
  "beguiling aura": {
    url: "special-rules/beguiling-aura",
    page: "FoF, p. 90 & 127, AJ:HER, p. 40"
  },
  "fury of chaos": {
    url: "special-rules/fury-of-chaos",
    page: "WCBMAoIRR, p. 3"
  },
  "expeditionary marksmen": {
    url: "special-rules/expeditionary-marksmen",
    page: "AJ:DMH, p. 33"
  },
  "brazen wheels": {
    url: "special-rules/brazen-wheels",
    page: "DoC, p. 8"
  },
  "crown of antlers": {
    url: "magic-item/crown-of-antlers",
    page: "AJ:WER, p. 48"
  },
  "zandri - the third dynasty": {
    url: "special-rules/zandri-the-third-dynasty",
    page: "AJ:TDoLC, p. 45"
  },
  "cult of the carrion crow": {
    url: "special-rules/cult-of-the-carrion-crow",
    page: "AJ:TRoW, p. 43"
  },
  "the outcast knights": {
    url: "special-rules/the-outcast-knights",
    page: "AJ:TWoSF, p. 37"
  },
  "handgun drill": {
    url: "special-rules/handgun-drill",
    page: "AJ:EoM, p. 29"
  },
  "wards of grimnir": {
    url: "special-rules/wards-of-grimnir",
    page: "AJ:TWoSF, p. 47"
  },
  netters: { url: "special-rules/netters", page: "RH, p. 25" },
  "warriors of the wind": {
    url: "special-rules/warriors-of-the-wind",
    page: "AJ:TBotGB, p. 43"
  },
  "black lotus": { url: "special-rules/black-lotus", page: "DE, p. 7" },
  "dark venom": { url: "special-rules/dark-venom", page: "DE, p. 7" },
  manbane: { url: "special-rules/manbane", page: "DE, p. 7" },
  "steadfast discipline": {
    url: "special-rules/steadfast-discipline",
    page: "AJ:TKoK, p. 31"
  },
  "wight banner": { url: "special-rules/wight-banner" },
  "tower shields": {
    url: "special-rules/tower-shields",
    page: "AJ:TBotGB, p. 46"
  },
  "weapon team leadership": {
    url: "special-rules/weapon-team-leadership",
    page: "SK, p. 8"
  },
  "release the fanatics!": {
    url: "special-rules/release-the-fanatics",
    page: "RH, p. 26"
  },
  "blessings of the volcano god": {
    url: "special-rules/blessings-of-the-volcano-god"
  },
  "attention seeker": {
    url: "special-rules/attention-seeker",
    page: "DoC, p. 11"
  },
  "spawn of slaanesh": {
    url: "special-rules/spawn-of-slaanesh",
    page: "RH, p. 66"
  },
  "prayers of ulric": {
    url: "special-rules/prayers-of-ulric",
    page: "FoF, p. 53"
  },
  "dark pawns": { url: "special-rules/dark-pawns", page: "AJ:TMoC, p. 45" },
  "nuln state troops": {
    url: "unit/nuln-state-troops",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "State Trooper"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Sergeant"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 57, AJ:EoM, p. 29"
  },
  "blood frenzy": { url: "special-rules/blood-frenzy", page: "LM, p. 12" },
  "function over form": {
    url: "special-rules/function-over-form",
    page: "AJ:DMH, p. 33"
  },
  "armies of the sea lord": {
    url: "special-rules/armies-of-the-sea-lord",
    page: "AJ:HER, p. 33"
  },
  "from beneath the sands": {
    url: "special-rules/from-beneath-the-sands",
    page: "RH, p. 129"
  },
  "maddening aura": {
    url: "special-rules/maddening-aura",
    page: "RH, p. 105"
  },
  "vassals of the great land": {
    url: "special-rules/vassals-of-the-great-land",
    page: "AJ:TRoB, p. 37"
  },
  "shimmering quickness": {
    url: "special-rules/shimmering-quickness",
    page: "WCBMAoIFoF, p. 3"
  },
  "crusader's zeal": {
    url: "special-rules/crusaders-zeal",
    page: "AJ:KoB, p. 35"
  },
  "ancient sorcery": {
    url: "special-rules/ancient-sorcery",
    page: "AJ:BB, p. 33"
  },
  "honour thy king": {
    url: "special-rules/honour-thy-king",
    page: "AJ:TRoB, p. 37"
  },
  "primal magic": {
    url: "special-rules/primal-magic",
    page: "WCBMAoIRR, p. 3"
  },
  "transformation of the dragon": {
    url: "special-rules/transformation-of-the-dragon",
    page: "AJ:AoGC, p. 28"
  },
  "in tune with nature": {
    url: "special-rules/in-tune-with-nature",
    page: "AJ:WER, p. 33"
  },
  "grail monk": {
    url: "special-rules/grail-monk",
    page: "FoF, p. 92, AJ:KoB, p. 43"
  },
  "cult of the slithering serpent": {
    url: "special-rules/cult-of-the-slithering-serpent",
    page: "AJ:TRoW, p. 43"
  },
  "dance of death": {
    url: "special-rules/dance-of-death",
    page: "DE, p. 12"
  },
  "the outlaw & renegade": {
    url: "special-rules/the-outlaw-and-renegade",
    page: "AJ:TWoSF, p. 37"
  },
  "strike the runes": {
    url: "special-rules/strike-the-runes",
    page: "FoF, p. 15"
  },
  "martial prowess": {
    url: "special-rules/martial-prowess",
    page: "DE, p. 25, FoF, p. 129 & 185, AJ:WER, p. 39"
  },
  "solitary fighters": {
    url: "special-rules/solitary-fighters",
    page: "AJ:O&GT, p. 29"
  },
  "lybaras - the fourth dynasty": {
    url: "special-rules/lybaras-the-fourth-dynasty",
    page: "AJ:TDoLC, p. 45"
  },
  "worst among equals": {
    url: "special-rules/worst-among-equals",
    page: "AJ:TWoSF, p. 47"
  },
  "warriors of faith": {
    url: "special-rules/warriors-of-faith",
    page: "AJ:TDoLC, p. 35"
  },
  "pledges of honour": {
    url: "special-rules/pledges-of-honour",
    page: "AJ:TDoLC, p. 37"
  },
  "the hierophant": {
    url: "special-rules/the-hierophant",
    page: "RH, p. 129"
  },
  "cursed coven": { url: "special-rules/cursed-coven", page: "DE, p. 14" },
  "quatar - the fifth dynasty": {
    url: "special-rules/quatar-the-fifth-dynasty",
    page: "AJ:TDoLC, p. 45"
  },
  "noble pledges of honour": {
    url: "special-rules/noble-pledges-of-honour",
    page: "AJ:TDoLC, p. 37"
  },
  "the crusader's vow": {
    url: "special-rules/the-crusaders-vow",
    page: "AJ:KoB, p. 35"
  },
  "unseen threat": {
    url: "special-rules/unseen-threat",
    page: "AJ:TMoC, p. 45"
  },
  "grail reliquae": {
    url: "special-rules/grail-reliquae",
    page: "FoF, p. 94"
  },
  "veteran outriders": {
    url: "special-rules/veteran-outriders",
    page: "AJ:EoM, p. 29"
  },
  "squigs go wild": {
    url: "special-rules/squigs-go-wild",
    page: "RH, p. 27"
  },
  "clouds of soot & smoke": {
    url: "special-rules/clouds-of-soot-and-smoke",
    page: "FoF, p. 54"
  },
  "cult of the fell raptor": {
    url: "special-rules/cult-of-the-fell-raptor",
    page: "AJ:TRoW, p. 43"
  },
  "the wandering duelists": {
    url: "special-rules/the-wandering-duelists",
    page: "AJ:TWoSF, p. 37"
  },
  "engine of the gods": {
    url: "special-rules/engine-of-the-gods",
    page: "LM, p. 13"
  },
  "spawn of tzeentch": {
    url: "special-rules/spawn-of-tzeentch",
    page: "RH, p. 66"
  },
  "spurting bile blood": {
    url: "special-rules/spurting-bile-blood",
    page: "RH, p. 105"
  },
  "human form": { url: "special-rules/human-form", page: "AJ:AoGC, p. 28" },
  "dark coven": { url: "special-rules/dark-coven", page: "AJ:BB, p. 33" },
  "protectors of the ancient wood": {
    url: "special-rules/protectors-of-the-ancient-wood",
    page: "AJ:WER, p. 33"
  },
  "from the mists": {
    url: "special-rules/from-the-mists",
    page: "AJ:HER, p. 33"
  },
  forgefire: { url: "special-rules/forgefire", page: "FoF, p. 16" },
  "guardians of the wildwood": {
    url: "special-rules/guardians-of-the-wildwood",
    page: "FoF, p. 130"
  },
  "subterranean ambush": {
    url: "special-rules/subterranean-ambush",
    page: "AJ:DMH, p. 33"
  },
  "authority of the hierophant": {
    url: "special-rules/authority-of-the-hierophant",
    page: "AJ:TKoK, p. 35"
  },
  "enhanced regeneration": {
    url: "special-rules/enhanced-regeneration",
    page: "AJ:O&GT, p. 33"
  },
  "deflect shots": {
    url: "special-rules/deflect-shots",
    page: "FoF, p. 164"
  },
  "lumbering destruction": {
    url: "special-rules/lumbering-destruction",
    page: "CD, p. 11"
  },
  "implacable defence": {
    url: "special-rules/implacable-defence",
    page: "VC, p. 9"
  },
  "slime trail": { url: "special-rules/slime-trail", page: "DoC, p. 11" },
  "targeting weapon teams": {
    url: "special-rules/targeting-weapon-teams",
    page: "SK, p. 8"
  },
  "traps & snares": { url: "special-rules/traps-and-snares" },
  "dances of loec": {
    url: "special-rules/dances-of-loec",
    page: "FoF, p. 131"
  },
  grudgelore: { url: "special-rules/grudgelore", page: "AJ:DMH, p. 35" },
  "scintillating sorcery": {
    url: "special-rules/scintillating-sorcery",
    page: "DoC, p. 20"
  },
  "eternal taskmaster": {
    url: "special-rules/eternal-taskmaster",
    page: "RH, p. 130"
  },
  "harmonious incantations": {
    url: "special-rules/harmonious-incantations",
    page: "AJ:TKoK, p. 35"
  },
  "the awakened wood": {
    url: "special-rules/the-awakened-wood",
    page: "AJ:WER, p. 33"
  },
  "from the storm clouds": {
    url: "special-rules/from-the-storm-clouds",
    page: "AJ:HER, p. 33"
  },
  "dark runes": { url: "special-rules/dark-runes", page: "DE, p. 14" },
  "ravenous hunger": {
    url: "special-rules/ravenous-hunger",
    page: "OK, p. 19"
  },
  "commander of constructs": {
    url: "special-rules/commander-of-constructs",
    page: "AJ:TDoLC, p. 44"
  },
  pavise: { url: "special-rules/pavise", page: "SK, p. 10" },
  "gifts from the dark gods": {
    url: "special-rules/gifts-from-the-dark-gods",
    page: "AJ:BB, p. 33"
  },
  "bound spirits": {
    url: "special-rules/bound-spirits",
    page: "VC, p. 12"
  },
  "slayer of daemons": {
    url: "special-rules/slayer-of-daemons",
    page: "FoF, p. 17"
  },
  "ker-splat": { url: "special-rules/ker-splat", page: "RH, p. 37" },
  "stony stare": {
    url: "special-rules/stony-stare",
    page: "RH, p. 106, DE, p. 17 & 20"
  },
  "master of ballistics": {
    url: "special-rules/master-of-ballistics",
    page: "FoF, p. 54"
  },
  "the knightly orders": {
    url: "special-rules/the-knightly-orders",
    page: "AJ:EoM, p. 33"
  },
  "pledge of conquest": {
    url: "special-rules/pledge-of-conquest",
    page: "AJ:TDoLC, p. 37"
  },
  cannonade: { url: "special-rules/cannonade", page: "CD, p. 11" },
  "deepwood ambush": {
    url: "special-rules/deepwood-ambush",
    page: "AJ:TRoB, p. 41"
  },
  handler: { url: "special-rules/handler", page: "RH, p. 70" },
  "arcane configuration": {
    url: "special-rules/arcane-configuration",
    page: "LM, p. 13"
  },
  "retinue of the saints": {
    url: "special-rules/retinue-of-the-saints",
    page: "FoF, p. 94"
  },
  "warriors of the white tower": {
    url: "special-rules/warriors-of-the-white-tower",
    page: "FoF, p. 164"
  },
  "tilean stoicism": {
    url: "special-rules/tilean-stoicism",
    page: "AJ:TWoSF, p. 43"
  },
  "earn your spurs": {
    url: "special-rules/earn-your-spurs",
    page: "AJ:KoB, p. 35"
  },
  "dragon form": {
    url: "special-rules/dragon-form",
    page: "AJ:AoGC, p. 28"
  },
  "oi! dis way!": {
    url: "special-rules/oi-dis-way",
    page: "AJ:O&GT, p. 33"
  },
  "knights panther": {
    url: "special-rules/knights-panther",
    page: "AJ:EoM, p. 33"
  },
  "the grudgestone": {
    url: "special-rules/the-grudgestone",
    page: "AJ:DMH, p. 35"
  },
  "pledge of the duel": {
    url: "special-rules/pledge-of-the-duel",
    page: "AJ:TDoLC, p. 37"
  },
  ambushers: { url: "special-rules/ambushers", page: "RB, p. 166" },
  "roaming warbands": {
    url: "special-rules/roaming-warbands",
    page: "AJ:BB, p. 33"
  },
  "noble disdain": {
    url: "special-rules/noble-disdain",
    page: "AJ:TWoSF, p. 43"
  },
  "cloud of dust": {
    url: "special-rules/cloud-of-dust",
    page: "RH, p. 142"
  },
  ghostsight: { url: "special-rules/ghostsight", page: "RH, p. 107" },
  "old world rangers": {
    url: "special-rules/old-world-rangers",
    page: "AJ:HER, p. 33"
  },
  "death of a dragon": {
    url: "special-rules/death-of-a-dragon",
    page: "AJ:AoGC, p. 28"
  },
  "blessings of khaine": {
    url: "special-rules/blessings-of-khaine",
    page: "DE, p. 15"
  },
  "largely insignificant": {
    url: "special-rules/largely-insignificant",
    page: "OK, p. 24"
  },
  "daughters of eternity": {
    url: "special-rules/daughters-of-eternity",
    page: "FoF, p. 135"
  },
  "sepulchral animus": {
    url: "special-rules/sepulchral-animus",
    page: "AJ:TKoK, p. 35"
  },
  "wilful beast": {
    url: "special-rules/wilful-beast",
    page: "DE, p. 19, RH, p. 73"
  },
  "bhagar - the sixth dynasty": {
    url: "special-rules/bhagar-the-sixth-dynasty",
    page: "AJ:TDoLC, p. 45"
  },
  "aura of the fay": {
    url: "special-rules/aura-of-the-fay",
    page: "AJ:KoB, p. 36"
  },
  "slayer of dragons": {
    url: "special-rules/slayer-of-dragons",
    page: "FoF, p. 17"
  },
  "spiked ball & chains": {
    url: "special-rules/spiked-ball-and-chains",
    page: "RH, p. 37"
  },
  "accursed weapons": {
    url: "special-rules/accursed-weapons",
    page: "VC, p. 13"
  },
  "witness to destiny": {
    url: "special-rules/witness-to-destiny",
    page: "FoF, p. 165"
  },
  "leader of the pack skaven": {
    url: "special-rules/leader-of-the-pack-skaven",
    page: "SK, p. 11"
  },
  "living saints": {
    url: "special-rules/living-saints",
    page: "FoF, p. 97"
  },
  "spectral hounds": {
    url: "special-rules/spectral-hounds",
    page: "AJ:WER, p. 34"
  },
  "slashing attack": {
    url: "special-rules/slashing-attack",
    page: "DoC, p. 22"
  },
  skullcracker: { url: "special-rules/skullcracker", page: "CD, p. 11" },
  "troll tongue": {
    url: "special-rules/troll-tongue",
    page: "AJ:O&GT, p. 33"
  },
  "burning alignment": {
    url: "special-rules/burning-alignment",
    page: "LM, p. 13"
  },
  "fanatical zeal": {
    url: "special-rules/fanatical-zeal",
    page: "FoF, p. 61"
  },
  "king of the slayer hold": {
    url: "special-rules/king-of-the-slayer-hold",
    page: "AJ:DMH, p. 37"
  },
  "knights of the white wolf": {
    url: "special-rules/knights-of-the-white-wolf",
    page: "AJ:EoM, p. 33"
  },
  "boldest of the bold": {
    url: "special-rules/boldest-of-the-bold",
    page: "AJ:WER, p. 37"
  },
  "artillery master": {
    url: "special-rules/artillery-master",
    page: "FoF, p. 18"
  },
  "feel no pain": { url: "special-rules/feel-no-pain", page: "FoF, p. 61" },
  "future sight": {
    url: "special-rules/future-sight",
    page: "AJ:BB, p. 35"
  },
  "two-headed dragon": {
    url: "special-rules/two-headed-dragon",
    page: "RH, p. 74, AJ:WoC, p. 37"
  },
  "the terrors below": {
    url: "special-rules/the-terrors-below",
    page: "AJ:TKoK, p. 35"
  },
  "impervious defence": {
    url: "special-rules/impervious-defence",
    page: "LM, p. 14"
  },
  "deepwood coven": {
    url: "special-rules/deepwood-coven",
    page: "FoF, p. 135"
  },
  "soul-eater": { url: "special-rules/soul-eater", page: "RH, p. 107" },
  transformation: {
    url: "special-rules/transformation",
    page: "AJ:AoGC, p. 28"
  },
  "dynastic armies": {
    url: "special-rules/dynastic-armies",
    page: "AJ:TDoLC, p. 46"
  },
  "all sneaky like": {
    url: "special-rules/all-sneaky-like",
    page: "AJ:O&GT, p. 35"
  },
  "jump up & down": {
    url: "special-rules/jump-up-and-down",
    page: "RH, p. 38 & 108, OK, p. 17"
  },
  "thump with club": {
    url: "special-rules/thump-with-club",
    page: "RH, p. 38 & 108, OK, p. 17"
  },
  "mighty swing": {
    url: "special-rules/mighty-swing-bonegrinder-giant",
    page: "AJ:O&GT, p. 43"
  },
  "belly flop": {
    url: "special-rules/belly-flop",
    page: "RH, p. 38 & 108, OK, p. 17"
  },
  "'eadbutt": {
    url: "special-rules/eadbutt-bonegrinder-giant",
    page: "AJ:O&GT, p. 43"
  },
  "giant attacks": {
    url: "special-rules/giant-attacks",
    page: "RH, p. 38 & 108, OK, p. 17"
  },
  "warriors of nagarythe": {
    url: "special-rules/warriors-of-nagarythe",
    page: "FoF, p. 166"
  },
  "chaos armour daemons of chaos": {
    url: "special-rules/chaos-armour-daemons-of-chaos",
    page: "DoC, p. 24"
  },
  "feint & dodge": {
    url: "special-rules/feint-and-dodge",
    page: "AJ:TWoSF, p. 43"
  },
  "look-out gnoblar": {
    url: "special-rules/look-out-gnoblar",
    page: "OK, p. 24"
  },
  "dispersed formation": {
    url: "special-rules/dispersed-formation",
    page: "FoF, p. 28 & 98, AJ:DMH, p. 44"
  },
  "plague proboscis": {
    url: "special-rules/plague-proboscis",
    page: "DoC, p. 12"
  },
  "born of fire": { url: "special-rules/born-of-fire", page: "CD, p. 12" },
  "blessed knight": {
    url: "special-rules/blessed-knight",
    page: "AJ:KoB, p. 37"
  },
  "pledge of the hunter": {
    url: "special-rules/pledge-of-the-hunter",
    page: "AJ:TDoLC, p. 37"
  },
  "martial pride": {
    url: "special-rules/martial-pride",
    page: "VC, p. 13"
  },
  "armour bane": { url: "special-rules/armour-bane", page: "RB, p. 166" },
  "safe from harm": { url: "special-rules/safe-from-harm" },
  "abyssal howl": { url: "special-rules/abyssal-howl", page: "DE, p. 22" },
  "pride of the fleet": {
    url: "special-rules/pride-of-the-fleet",
    page: "AJ:HER, p. 33"
  },
  "unstoppable assault": {
    url: "special-rules/unstoppable-assault",
    page: "RH, p. 145"
  },
  "soporific musk": {
    url: "magic-item/soporific-musk",
    page: "DoC, p. 30"
  },
  entrenchment: { url: "special-rules/entrenchment", page: "FoF, p. 18" },
  "'it & run": { url: "special-rules/it-and-run", page: "AJ:O&GT, p. 35" },
  "mournfang charge": {
    url: "special-rules/mournfang-charge",
    page: "OK, p. 24"
  },
  "favour of the goddess": {
    url: "special-rules/favour-of-the-goddess",
    page: "AJ:WER, p. 37"
  },
  "eternal hatred": {
    url: "special-rules/eternal-hatred",
    page: "DE, p. 25"
  },
  "sons of caledor": {
    url: "special-rules/sons-of-caledor",
    page: "FoF, p. 170"
  },
  "blessings of the lady": {
    url: "special-rules/blessings-of-the-lady",
    page: "FoF, p. 107"
  },
  "swallow whole": {
    url: "special-rules/swallow-whole",
    page: "RH, p. 110"
  },
  "guardian of the sacred sites": {
    url: "special-rules/guardian-of-the-sacred-sites",
    page: "AJ:KoB, p. 37"
  },
  "pick up and...": {
    url: "special-rules/pick-up-and",
    page: "RH, p. 39 & 109, OK, p. 18"
  },
  "caged fury": { url: "special-rules/caged-fury", page: "RH, p. 76" },
  "knights of the blazing sun": {
    url: "special-rules/knights-of-the-blazing-sun",
    page: "AJ:EoM, p. 33"
  },
  "commander of legions": {
    url: "special-rules/commander-of-legions",
    page: "AJ:TKoK, p. 36"
  },
  "leering spirit": {
    url: "special-rules/leering-spirit",
    page: "AJ:BB, p. 35"
  },
  "slavering charge": {
    url: "special-rules/slavering-charge",
    page: "VC, p. 14"
  },
  "inner circle": { url: "special-rules/inner-circle", page: "FoF, p. 65" },
  "pledge of the mage-slayer": {
    url: "special-rules/pledge-of-the-mage-slayer",
    page: "AJ:TDoLC, p. 37"
  },
  "sorcerous miasma": {
    url: "special-rules/sorcerous-miasma",
    page: "CD, p. 13"
  },
  "armoured hide": {
    url: "special-rules/armoured-hide",
    page: "RB, p. 166"
  },
  daemonic: { url: "special-rules/daemonic", page: "DoC, p. 32" },
  "blessings of the horned rat": {
    url: "special-rules/blessings-of-the-horned-rat",
    page: "SK, p. 15"
  },
  "mighty constitution": {
    url: "special-rules/mighty-constitution",
    page: "AJ:HER, p. 35"
  },
  "elven reflexes": {
    url: "special-rules/elven-reflexes",
    page: "DE, p. 25, FoF, p. 145 & 185"
  },
  "soul reaper": { url: "special-rules/soul-reaper", page: "RH, p. 146" },
  "armies of khemri": {
    url: "special-rules/armies-of-khemri",
    page: "AJ:TDoLC, p. 46"
  },
  "prepared positions": {
    url: "special-rules/prepared-positions",
    page: "AJ:DMH, p. 39"
  },
  "ark of sotek": { url: "special-rules/ark-of-sotek", page: "LM, p. 14" },
  "harmony of stone & steel": {
    url: "special-rules/harmony-of-stone-and-steel",
    page: "AJ:AoGC, p. 30"
  },
  "blood greed": { url: "special-rules/blood-greed", page: "RH, p. 115" },
  "pledge of wrath": {
    url: "special-rules/pledge-of-wrath",
    page: "AJ:TDoLC, p. 37"
  },
  "pledge of victory": {
    url: "special-rules/pledge-of-victory",
    page: "AJ:TDoLC, p. 37"
  },
  "range finding optics": {
    url: "special-rules/range-finding-optics",
    page: "AJ:DMH, p. 39"
  },
  "settra does not kneel!": {
    url: "special-rules/settra-does-not-kneel",
    page: "AJ:TKoK, p. 36"
  },
  "skaryn the eye thief": {
    url: "special-rules/skaryn-the-eye-thief",
    page: "AJ:WER, p. 37"
  },
  "da troll calla": {
    url: "special-rules/da-troll-calla",
    page: "AJ:O&GT, p. 37"
  },
  quake: { url: "special-rules/quake", page: "CD, p. 15" },
  "holy fervour": { url: "special-rules/holy-fervour", page: "FoF, p. 67" },
  "breath weapon": {
    url: "special-rules/breath-weapon",
    page: "RB, p. 166"
  },
  "father of beasts": {
    url: "special-rules/father-of-beasts",
    page: "AJ:BB, p. 37"
  },
  "spectral reapers": {
    url: "special-rules/spectral-reapers",
    page: "VC, p. 15"
  },
  "finest warhorses": {
    url: "special-rules/finest-warhorses",
    page: "FoF, p. 107"
  },
  bully: { url: "special-rules/bully", page: "RH, p. 41" },
  "screaming skulls": {
    url: "special-rules/screaming-skulls",
    page: "RH, p. 147"
  },
  "daemonic instability": {
    url: "special-rules/daemonic-instability",
    page: "DoC, p. 32"
  },
  "from the ashes": {
    url: "special-rules/from-the-ashes",
    page: "FoF, p. 175"
  },
  "grand strategist": {
    url: "special-rules/grand-strategist",
    page: "AJ:AoGC, p. 31"
  },
  "slithering serpents": {
    url: "special-rules/slithering-serpents",
    page: "LM, p. 14"
  },
  "numbing chill": {
    url: "special-rules/numbing-chill",
    page: "OK, p. 24"
  },
  "talismanic tattoos": {
    url: "special-rules/talismanic-tattoos",
    page: "FoF, p. 145"
  },
  "armies of rasetra": {
    url: "special-rules/armies-of-rasetra",
    page: "AJ:TDoLC, p. 46"
  },
  '"stand back chief"': {
    url: "special-rules/stand-back-chief",
    page: "FoF, p. 18, AJ:DMH, p. 39"
  },
  "hellcannon misfire table": {
    url: "special-rules/hellcannon-misfire-table",
    page: "RH, p. 76"
  },
  "knights of morr": {
    url: "special-rules/knights-of-morr",
    page: "AJ:EoM, p. 33"
  },
  "commanding voice": {
    url: "special-rules/commanding-voice",
    page: "AJ:HER, p. 37"
  },
  "hekarti's blessing": {
    url: "special-rules/hekartis-blessing",
    page: "DE, p. 25"
  },
  "the wyrm slayer": {
    url: "special-rules/the-wyrm-slayer",
    page: "AJ:KoB, p. 39"
  },
  "tolling the bell": {
    url: "special-rules/tolling-the-bell",
    page: "SK, p. 15"
  },
  "symbol of might": {
    url: "special-rules/symbol-of-might",
    page: "FoF, p. 67"
  },
  "chariot runners": {
    url: "special-rules/chariot-runners",
    page: "RB, p. 167"
  },
  murderous: { url: "special-rules/murderous", page: "DE, p. 25" },
  "the sons of ghorros": {
    url: "special-rules/the-sons-of-ghorros",
    page: "AJ:BB, p. 37"
  },
  "big 'uns": { url: "special-rules/big-uns", page: "RH, p. 45" },
  "lance formation": {
    url: "special-rules/lance-formation",
    page: "FoF, p. 107"
  },
  "skulls of the foe": {
    url: "special-rules/skulls-of-the-foe",
    page: "RH, p. 147"
  },
  "spawn of sotek": {
    url: "special-rules/spawn-of-sotek",
    page: "LM, p. 14"
  },
  "slow reload": { url: "special-rules/slow-reload", page: "CD, p. 15" },
  "blood rage": { url: "special-rules/blood-rage", page: "RH, p. 115" },
  "arcane backlash": {
    url: "special-rules/arcane-backlash",
    page: "AJ:KoB, p. 41"
  },
  "knights of the fiery heart": {
    url: "special-rules/knights-of-the-fiery-heart",
    page: "AJ:EoM, p. 33"
  },
  "defensive stance": {
    url: "special-rules/defensive-stance",
    page: "AJ:AoGC, p. 32"
  },
  "ghoulish glamour": {
    url: "special-rules/ghoulish-glamour",
    page: "VC, p. 16"
  },
  "precision strikes": {
    url: "special-rules/precision-strikes",
    page: "AJ:HER, p. 37"
  },
  venerable: { url: "special-rules/venerable", page: "FoF, p. 20" },
  "chaos armour warriors of chaos": {
    url: "special-rules/chaos-armour-warriors-of-chaos",
    page: "RH, p. 81"
  },
  "daemonic locus": {
    url: "special-rules/daemonic-locus",
    page: "DoC, p. 32"
  },
  '"dig in!"': { url: "special-rules/dig-in", page: "AJ:DMH, p. 40" },
  "knightly pledges of honour": {
    url: "special-rules/knightly-pledges-of-honour",
    page: "AJ:TDoLC, p. 38"
  },
  "great censer": { url: "special-rules/great-censer", page: "SK, p. 16" },
  "protect da boss": {
    url: "special-rules/protect-da-boss",
    page: "AJ:O&GT, p. 37"
  },
  "courage beyond compare": {
    url: "special-rules/courage-beyond-compare",
    page: "AJ:WER, p. 38"
  },
  "tree spirit": { url: "special-rules/tree-spirit", page: "FoF, p. 145" },
  "settra the great": {
    url: "special-rules/settra-the-great",
    page: "AJ:TKoK, p. 36"
  },
  "wake of fire": {
    url: "special-rules/wake-of-fire",
    page: "FoF, p. 175"
  },
  "armies of zandri": {
    url: "special-rules/armies-of-zandri",
    page: "AJ:TDoLC, p. 47"
  },
  peasantry: { url: "special-rules/peasantry", page: "FoF, p. 107" },
  "tree whack": { url: "special-rules/tree-whack", page: "FoF, p. 145" },
  "ensorcelled weapons": {
    url: "special-rules/ensorcelled-weapons",
    page: "CD, p. 20, RH, p. 81 & 115"
  },
  "pledge of the beast-slayer": {
    url: "special-rules/pledge-of-the-beast-slayer",
    page: "AJ:TDoLC, p. 38"
  },
  "stone skeleton": {
    url: "special-rules/stone-skeleton",
    page: "OK, p. 24"
  },
  "close order": { url: "special-rules/close-order", page: "RB, p. 167" },
  "sea dragon cloak": {
    url: "special-rules/sea-dragon-cloak",
    page: "DE, p. 25"
  },
  "royal guard": { url: "special-rules/royal-guard", page: "FoF, p. 23" },
  "witch bane": { url: "special-rules/witch-bane", page: "FoF, p. 67" },
  "infernal favour": {
    url: "special-rules/infernal-favour",
    page: "DoC, p. 32"
  },
  "armies of lybaras": {
    url: "special-rules/armies-of-lybaras",
    page: "AJ:TDoLC, p. 47"
  },
  "hostile terrain": {
    url: "special-rules/hostile-terrain",
    page: "AJ:DMH, p. 40"
  },
  "bull-gors": { url: "special-rules/bull-gors", page: "RH, p. 115" },
  "syphoned strength": {
    url: "special-rules/syphoned-strength",
    page: "AJ:O&GT, p. 37"
  },
  "parry wood elves": {
    url: "special-rules/parry-wood-elves",
    page: "AJ:WER, p. 38"
  },
  "blizzard aura": {
    url: "special-rules/blizzard-aura",
    page: "FoF, p. 176"
  },
  "covenant of power": {
    url: "special-rules/covenant-of-power",
    page: "RH, p. 147"
  },
  "blessings of chaos": {
    url: "special-rules/blessings-of-chaos",
    page: "AJ:BB, p. 38"
  },
  choppas: { url: "special-rules/choppas", page: "RH, p. 45" },
  "scrying pool": { url: "special-rules/scrying-pool", page: "VC, p. 16" },
  "solar engine": { url: "special-rules/solar-engine", page: "LM, p. 14" },
  "cathayan cataphracts": {
    url: "special-rules/cathayan-cataphracts",
    page: "AJ:AoGC, p. 33"
  },
  "accomplished archers": {
    url: "special-rules/accomplished-archers",
    page: "AJ:HER, p. 39"
  },
  "untutored arcanist": {
    url: "special-rules/untutored-arcanist",
    page: "AJ:KoB, p. 42"
  },
  "scarab prince": {
    url: "special-rules/scarab-prince",
    page: "AJ:TKoK, p. 39"
  },
  backstab: { url: "special-rules/backstab", page: "CD, p. 20" },
  "crushing bulk": {
    url: "special-rules/crushing-bulk",
    page: "SK, p. 17"
  },
  "grand master of the knights panther": {
    url: "special-rules/grand-master-of-the-knights-panther",
    page: "AJ:EoM, p. 35"
  },
  "the chivalrous vows": {
    url: "special-rules/the-chivalrous-vows",
    page: "FoF, p. 108"
  },
  "woodland ambush": {
    url: "special-rules/woodland-ambush",
    page: "FoF, p. 145"
  },
  "indiscriminate hunger": {
    url: "special-rules/indiscriminate-hunger",
    page: "AJ:O&GT, p. 38"
  },
  "armies of quatar": {
    url: "special-rules/armies-of-quatar",
    page: "AJ:TDoLC, p. 48"
  },
  "grinding wheels": {
    url: "special-rules/grinding-wheels",
    page: "CD, p. 10, FoF, p. 68"
  },
  "da boyz": { url: "special-rules/da-boyz", page: "RH, p. 45" },
  "solar radiance": {
    url: "special-rules/solar-radiance",
    page: "LM, p. 14"
  },
  "pledge of liberation": {
    url: "special-rules/pledge-of-liberation",
    page: "AJ:TDoLC, p. 38"
  },
  "blackshard armour": {
    url: "special-rules/blackshard-armour",
    page: "CD, p. 20"
  },
  drunken: { url: "special-rules/drunken", page: "RH, p. 115" },
  "zzzzap!": { url: "special-rules/zzzzap", page: "SK, p. 17" },
  "accursed reliquary": {
    url: "special-rules/accursed-reliquary",
    page: "VC, p. 17"
  },
  "counter charge": {
    url: "special-rules/counter-charge",
    page: "RB, p. 167"
  },
  "skilled duellist": {
    url: "special-rules/skilled-duellist",
    page: "AJ:EoM, p. 35"
  },
  "usirian's reaper": {
    url: "special-rules/usirians-reaper",
    page: "AJ:TKoK, p. 39"
  },
  "leader of the pack beastmen": {
    url: "special-rules/leader-of-the-pack-beastmen",
    page: "AJ:BB, p. 39"
  },
  doomseeker: {
    url: "unit/doomseeker",
    stats: [
      {
        A: "2D3",
        I: "3",
        M: "3",
        S: "5",
        T: "4",
        W: "2",
        BS: "0",
        Ld: "10",
        WS: "5",
        Name: "Doomseeker"
      }
    ],
    troopType: "HI",
    page: "AJ:DMH, p. 41"
  },
  "champions of chrace": {
    url: "special-rules/champions-of-chrace",
    page: "AJ:HER, p. 42"
  },
  "run with the pack": {
    url: "special-rules/run-with-the-pack",
    page: "AJ:WER, p. 40"
  },
  "arrows of isha": {
    url: "special-rules/arrows-of-isha",
    page: "FoF, p. 184"
  },
  "daemonic alignment": {
    url: "special-rules/daemonic-alignment",
    page: "DoC, p. 33"
  },
  "gaze of the gods": {
    url: "special-rules/gaze-of-the-gods",
    page: "RH, p. 81 & 116"
  },
  "stoic defenders": {
    url: "special-rules/stoic-defenders",
    page: "FoF, p. 23"
  },
  "thunderous charge": {
    url: "special-rules/thunderous-charge",
    page: "OK, p. 24"
  },
  "immovable object": {
    url: "special-rules/immovable-object",
    page: "FoF, p. 14 & 101, RH, p. 147"
  },
  "the knight's vow": {
    url: "special-rules/the-knights-vow",
    page: "FoF, p. 108"
  },
  "eye of the dragon": {
    url: "special-rules/eye-of-the-dragon",
    page: "AJ:AoGC, p. 34"
  },
  "foe render": { url: "special-rules/foe-render", page: "RH, p. 115" },
  "armies of bhagar": {
    url: "special-rules/armies-of-bhagar",
    page: "AJ:TDoLC, p. 48"
  },
  "pledge of honourable warfare": {
    url: "special-rules/pledge-of-honourable-warfare",
    page: "AJ:TDoLC, p. 38"
  },
  "the questing vow": {
    url: "special-rules/the-questing-vow",
    page: "FoF, p. 108"
  },
  disengage: { url: "special-rules/disengage", page: "AJ:AoGC, p. 34" },
  "runes of protection": {
    url: "special-rules/runes-of-protection",
    page: "FoF, p. 24"
  },
  "endless malice": {
    url: "special-rules/endless-malice",
    page: "AJ:BB, p. 41"
  },
  "mixed unit": { url: "special-rules/mixed-unit", page: "AJ:BB, p. 40" },
  "abyssal cloak": {
    url: "special-rules/abyssal-cloak",
    page: "AJ:HER, p. 45"
  },
  "mercenary commander": {
    url: "special-rules/mercenary-commander",
    page: "AJ:EoM, p. 37"
  },
  "first to the fray": {
    url: "special-rules/first-to-the-fray",
    page: "AJ:DMH, p. 41"
  },
  "motherly love": {
    url: "special-rules/motherly-love",
    page: "AJ:O&GT, p. 39"
  },
  "herald of despair": {
    url: "special-rules/herald-of-despair",
    page: "AJ:TKoK, p. 41"
  },
  "blasphemous tome": {
    url: "special-rules/blasphemous-tome",
    page: "VC, p. 17"
  },
  "abominable attacks": {
    url: "special-rules/abominable-attacks",
    page: "SK, p. 18"
  },
  "beam of chotec": {
    url: "special-rules/beam-of-chotec",
    page: "LM, p. 14"
  },
  "daemon of khorne": {
    url: "special-rules/daemon-of-khorne",
    page: "DoC, p. 33"
  },
  "marks of chaos": {
    url: "special-rules/marks-of-chaos",
    page: "RH, p. 82"
  },
  "blazing body": { url: "special-rules/blazing-body", page: "CD, p. 20" },
  "blessings of asuryan": {
    url: "special-rules/blessings-of-asuryan",
    page: "FoF, p. 184"
  },
  "steam power": { url: "special-rules/steam-power", page: "FoF, p. 68" },
  "unbound spirits": {
    url: "special-rules/unbound-spirits",
    page: "RH, p. 149"
  },
  "fear of elves": {
    url: "special-rules/fear-of-elves",
    page: "RH, p. 45"
  },
  cumbersome: { url: "special-rules/cumbersome", page: "RB, p. 167" },
  "strategic mastery": {
    url: "special-rules/strategic-mastery",
    page: "AJ:EoM, p. 37"
  },
  "ignore goblin panic": {
    url: "special-rules/ignore-goblin-panic",
    page: "RH, p. 45"
  },
  "mark of chaos undivided": {
    url: "special-rules/mark-of-chaos-undivided",
    page: "RH, p. 82 & 116"
  },
  hellbound: { url: "special-rules/hellbound", page: "CD, p. 20" },
  "primal fury": { url: "special-rules/primal-fury", page: "RH, p. 116" },
  "heavenly beacon": {
    url: "special-rules/heavenly-beacon",
    page: "AJ:AoGC, p. 35"
  },
  "settra's champion": {
    url: "special-rules/settras-champion",
    page: "AJ:TKoK, p. 41"
  },
  "vortex of souls": {
    url: "special-rules/vortex-of-souls",
    page: "RH, p. 149"
  },
  "whirlwind of death": {
    url: "special-rules/whirlwind-of-death",
    page: "AJ:DMH, p. 41"
  },
  detachment: { url: "special-rules/detachment", page: "RB, p. 167" },
  "enfeebling cold": {
    url: "special-rules/enfeebling-cold",
    page: "AJ:HER, p. 45"
  },
  feed: { url: "special-rules/feed", page: "SK, p. 18" },
  "the grail vow": {
    url: "special-rules/the-grail-vow",
    page: "FoF, p. 108"
  },
  herdstones: { url: "special-rules/herdstones", page: "AJ:BB, p. 43" },
  "pledge of protection": {
    url: "special-rules/pledge-of-protection",
    page: "AJ:TDoLC, p. 38"
  },
  temperamental: {
    url: "special-rules/temperamental",
    page: "FoF, p. 69"
  },
  "primeval roar": {
    url: "special-rules/primeval-roar",
    page: "LM, p. 15"
  },
  "balefire brazier": {
    url: "special-rules/balefire-brazier",
    page: "VC, p. 18"
  },
  "slimy shanks": {
    url: "special-rules/slimy-shanks",
    page: "AJ:O&GT, p. 39"
  },
  "dragon armour": {
    url: "special-rules/dragon-armour",
    page: "FoF, p. 184"
  },
  "daemon of nurgle": {
    url: "special-rules/daemon-of-nurgle",
    page: "DoC, p. 33"
  },
  "runes of warding": { url: "special-rules/runes-of-warding" },
  "dragged along": {
    url: "special-rules/dragged-along",
    page: "RB, p. 167"
  },
  "avalanche of flesh": {
    url: "special-rules/avalanche-of-flesh",
    page: "SK, p. 18"
  },
  "ignore panic": { url: "special-rules/ignore-panic", page: "RH, p. 46" },
  "forming the lance": {
    url: "special-rules/forming-the-lance",
    page: "FoF, p. 110"
  },
  '"fight me!"': { url: "special-rules/fight-me", page: "FoF, p. 27" },
  "mark of khorne": {
    url: "special-rules/mark-of-khorne",
    page: "RH, p. 82"
  },
  zealot: { url: "special-rules/zealot", page: "AJ:EoM, p. 38" },
  stampede: { url: "special-rules/stampede", page: "CD, p. 20" },
  "prayer of the damned": {
    url: "special-rules/prayer-of-the-damned",
    page: "AJ:EoM, p. 38"
  },
  "arrows of asaph": {
    url: "special-rules/arrows-of-asaph",
    page: "RH, p. 153"
  },
  "warped tintinnabulation": {
    url: "special-rules/warped-tintinnabulation",
    page: "VC, p. 18"
  },
  "immortal overseer": {
    url: "special-rules/immortal-overseer",
    page: "AJ:TKoK, p. 42"
  },
  "two heads": { url: "special-rules/two-heads", page: "FoF, p. 70" },
  "pledge of swift rebuttal": {
    url: "special-rules/pledge-of-swift-rebuttal",
    page: "AJ:TDoLC, p. 38"
  },
  "arcane vassal": {
    url: "special-rules/arcane-vassal",
    page: "LM, p. 20"
  },
  "bonegrinder giant attacks": {
    url: "special-rules/bonegrinder-giant-attacks",
    page: "AJ:O&GT, p. 42"
  },
  "daemon of slaanesh": {
    url: "special-rules/daemon-of-slaanesh",
    page: "DoC, p. 33"
  },
  implacable: { url: "special-rules/implacable", page: "AJ:AoGC, p. 36" },
  "razor tusks": {
    url: "special-rules/razor-tusks",
    page: "RH, p. 116, AJ:WER, p. 41"
  },
  "stone shaper": {
    url: "special-rules/stone-shaper",
    page: "AJ:TKoK, p. 42"
  },
  helblaster: { url: "special-rules/helblaster", page: "FoF, p. 72" },
  "spectral coach": {
    url: "special-rules/spectral-coach",
    page: "VC, p. 19"
  },
  "ithilmar armour": {
    url: "special-rules/ithilmar-armour-ithilmar-barding",
    page: "FoF, p. 185"
  },
  "ithilmar barding": {
    url: "special-rules/ithilmar-armour-ithilmar-barding",
    page: "FoF, p. 185"
  },
  slayer: {
    url: "special-rules/slayer",
    page: "FoF, p. 27, AJ:DMH, p. 37, AJ:TWoSF, p. 48"
  },
  "crush underfoot": {
    url: "special-rules/crush-underfoot",
    page: "AJ:O&GT, p. 43"
  },
  "blessings of ulric": {
    url: "special-rules/blessings-of-ulric",
    page: "AJ:EoM, p. 39"
  },
  "pledge of annihilation": {
    url: "special-rules/pledge-of-annihilation",
    page: "AJ:TDoLC, p. 38"
  },
  "terracotta sentinel": {
    url: "special-rules/terracotta-sentinel",
    page: "AJ:AoGC, p. 37"
  },
  "mark of nurgle": {
    url: "special-rules/mark-of-nurgle",
    page: "RH, p. 82"
  },
  "manoeuvring a lance": {
    url: "special-rules/manoeuvring-a-lance",
    page: "FoF, p. 110"
  },
  "quell impetuosity": {
    url: "special-rules/quell-impetuosity",
    page: "RH, p. 46"
  },
  "the quickening storm": {
    url: "special-rules/the-quickening-storm",
    page: "RH, p. 116"
  },
  drilled: { url: "special-rules/drilled", page: "RB, p. 167" },
  "daemon of tzeentch": {
    url: "special-rules/daemon-of-tzeentch",
    page: "DoC, p. 33"
  },
  "too horrible to die": {
    url: "special-rules/too-horrible-to-die",
    page: "SK, p. 18"
  },
  "cleaving blow": {
    url: "special-rules/cleaving-blow",
    page: "DoC, p. 32, DE, p. 25, FoF, p. 164, LM, p. 20, RH, p. 153, VC, p. 27, AJ:HER, p. 44, AJ:WER, p. 41"
  },
  aquatic: { url: "special-rules/aquatic", page: "LM, p. 20" },
  "guardians of the temple": {
    url: "special-rules/guardians-of-the-temple",
    page: "AJ:EoM, p. 39"
  },
  "dive bomb": { url: "special-rules/dive-bomb", page: "FoF, p. 28" },
  "lightning strike": {
    url: "special-rules/lightning-strike",
    page: "SK, p. 19"
  },
  "mark of slaanesh": {
    url: "special-rules/mark-of-slaanesh",
    page: "RH, p. 82"
  },
  "carrion feeders": {
    url: "special-rules/carrion-feeders",
    page: "VC, p. 20"
  },
  "beast handlers": {
    url: "special-rules/beast-handlers",
    page: "LM, p. 20"
  },
  "the lance in combat": {
    url: "special-rules/the-lance-in-combat",
    page: "FoF, p. 110"
  },
  "ithilmar weapons": {
    url: "special-rules/ithilmar-weapons",
    page: "FoF, p. 185"
  },
  ethereal: { url: "special-rules/ethereal", page: "RB, p. 167" },
  "hit & run": { url: "special-rules/hit-and-run", page: "AJ:DMH, p. 44" },
  "tusker charge": {
    url: "special-rules/tusker-charge",
    page: "RH, p. 46"
  },
  "jade sentinel": {
    url: "special-rules/jade-sentinel",
    page: "AJ:AoGC, p. 37"
  },
  helstorm: { url: "special-rules/helstorm", page: "FoF, p. 73" },
  "curse of the necropolis": {
    url: "special-rules/curse-of-the-necropolis",
    page: "RH, p. 153"
  },
  "waaagh!": { url: "special-rules/waaagh", page: "RH, p. 46" },
  "obsidian sentinel": {
    url: "special-rules/obsidian-sentinel",
    page: "AJ:AoGC, p. 37"
  },
  "crushing weight": {
    url: "special-rules/crushing-weight",
    page: "AJ:EoM, p. 42"
  },
  "poisoned wind": {
    url: "special-rules/poisoned-wind",
    page: "SK, p. 23"
  },
  "bugman's cart": {
    url: "special-rules/bugmans-cart",
    page: "AJ:DMH, p. 45"
  },
  "grind its bones": {
    url: "special-rules/grind-its-bones",
    page: "AJ:O&GT, p. 43"
  },
  "lileath's blessing": {
    url: "special-rules/lileaths-blessing",
    page: "FoF, p. 185"
  },
  evasive: { url: "special-rules/evasive", page: "RB, p. 168" },
  "cold blooded": { url: "special-rules/cold-blooded", page: "LM, p. 20" },
  infested: { url: "special-rules/infested", page: "VC, p. 21" },
  "bombing run": { url: "special-rules/bombing-run", page: "FoF, p. 29" },
  "dry as dust": { url: "special-rules/dry-as-dust", page: "RH, p. 153" },
  "mark of tzeentch": {
    url: "special-rules/mark-of-tzeentch",
    page: "RH, p. 82"
  },
  "blunting the lance": {
    url: "special-rules/blunting-the-lance",
    page: "FoF, p. 111"
  },
  "bestial fury": { url: "special-rules/bestial-fury", page: "VC, p. 22" },
  "favour of the gods": {
    url: "magic-item/favour-of-the-gods",
    page: "RH, p. 80"
  },
  "extra attacks": {
    url: "special-rules/extra-attacks",
    page: "RB, p. 168"
  },
  "granite sentinel": {
    url: "special-rules/granite-sentinel",
    page: "AJ:AoGC, p. 37"
  },
  indomitable: {
    url: "special-rules/indomitable",
    page: "RH, p. 153, VC, p. 27"
  },
  "stable firing platform": {
    url: "special-rules/stable-firing-platform",
    page: "AJ:EoM, p. 42"
  },
  "casualty removal": {
    url: "special-rules/casualty-removal",
    page: "FoF, p. 111"
  },
  "miner's cart": {
    url: "special-rules/miners-cart",
    page: "AJ:DMH, p. 45"
  },
  warpaint: { url: "special-rules/warpaint", page: "RH, p. 46" },
  "drop rocks": { url: "special-rules/drop-rocks", page: "LM, p. 20" },
  deathblow: { url: "special-rules/deathblow", page: "FoF, p. 39" },
  "scurry away": { url: "special-rules/scurry-away", page: "SK, p. 23" },
  "lion cloak": { url: "special-rules/lion-cloak", page: "FoF, p. 185" },
  "assorted weapons": {
    url: "special-rules/assorted-weapons",
    page: "AJ:EoM, p. 43"
  },
  "scurrying masses": {
    url: "special-rules/scurrying-masses",
    page: "SK, p. 23"
  },
  "dark vitality": {
    url: "special-rules/dark-vitality",
    page: "VC, p. 27"
  },
  "valour of ages": {
    url: "special-rules/valour-of-ages",
    page: "FoF, p. 185"
  },
  vomit: { url: "special-rules/vomit", page: "AJ:O&GT, p. 43" },
  "whirling doom": {
    url: "special-rules/whirling-doom",
    page: "AJ:DMH, p. 46"
  },
  "sea-born raiders": {
    url: "special-rules/sea-born-raiders",
    page: "AJ:WoC, p. 29"
  },
  "lance formations & skirmishers": {
    url: "special-rules/lance-formations-and-skirmishers",
    page: "FoF, p. 111"
  },
  "dwarf crafted": {
    url: "special-rules/dwarf-crafted",
    page: "FoF, p. 39"
  },
  khopesh: { url: "special-rules/khopesh", page: "RH, p. 154" },
  "warpstone sentinel": {
    url: "special-rules/warpstone-sentinel",
    page: "AJ:AoGC, p. 37"
  },
  "fast cavalry": { url: "special-rules/fast-cavalry", page: "RB, p. 168" },
  "obsidian blades": {
    url: "special-rules/obsidian-blades",
    page: "LM, p. 20"
  },
  "verminous valour": {
    url: "special-rules/verminous-valour",
    page: "SK, p. 23"
  },
  "warriors' duel": {
    url: "special-rules/warriors-duel",
    page: "AJ:WoC, p. 29"
  },
  wallop: { url: "special-rules/wallop", page: "AJ:O&GT, p. 43" },
  "wailing spirits": {
    url: "special-rules/wailing-spirits",
    page: "AJ:AoGC, p. 39"
  },
  "gromril armour": {
    url: "special-rules/gromril-armour",
    page: "FoF, p. 39"
  },
  "nehekharan phalanx": {
    url: "special-rules/nehekharan-phalanx",
    page: "RH, p. 154"
  },
  "necromantic undead": {
    url: "special-rules/necromantic-undead",
    page: "VC, p. 27"
  },
  "characters joining a lance": {
    url: "special-rules/characters-joining-a-lance"
  },
  fear: { url: "special-rules/fear", page: "RB, p. 168" },
  "warpstone weapons": {
    url: "special-rules/warpstone-weapons",
    page: "SK, p. 23"
  },
  "thunderous impact": {
    url: "special-rules/thunderous-impact",
    page: "AJ:AoGC, p. 40"
  },
  "the newly dead": {
    url: "special-rules/the-newly-dead",
    page: "VC, p. 28"
  },
  "feigned flight": {
    url: "special-rules/feigned-flight",
    page: "RB, p. 168"
  },
  "nehekharan undead": {
    url: "special-rules/nehekharan-undead",
    page: "RH, p. 154"
  },
  "mounted host": {
    url: "special-rules/mounted-host",
    page: "AJ:WoC, p. 33"
  },
  "gromril weapons": {
    url: "special-rules/gromril-weapons",
    page: "FoF, p. 39"
  },
  "steeds of darkness": {
    url: "special-rules/steeds-of-darkness",
    page: "AJ:WoC, p. 33"
  },
  "wailing dirge": {
    url: "special-rules/wailing-dirge",
    page: "VC, p. 28"
  },
  "fight in extra rank": {
    url: "special-rules/fight-in-extra-rank",
    page: "RB, p. 169"
  },
  resolute: {
    url: "special-rules/resolute",
    page: "CD, p. 20, FoF, p. 39"
  },
  "enough for everyone": {
    url: "special-rules/enough-for-everyone",
    page: "AJ:AoGC, p. 41"
  },
  "resurrecting the fallen": {
    url: "special-rules/resurrecting-the-fallen",
    page: "RH, p. 154, VC, p. 28"
  },
  "rune lore": { url: "special-rules/rune-lore", page: "FoF, p. 39" },
  "the shadow grows": {
    url: "special-rules/the-shadow-grows",
    page: "AJ:WoC, p. 33, AJ:TMoC, p. 43"
  },
  "mercenary crew": {
    url: "special-rules/mercenary-crew",
    page: "AJ:AoGC, p. 41"
  },
  "fire & flee": { url: "special-rules/fire-and-flee", page: "RB, p. 169" },
  chainmaker: { url: "special-rules/chainmaker", page: "AJ:WoC, p. 35" },
  "first charge": { url: "special-rules/first-charge", page: "RB, p. 169" },
  "celestial forged armour": {
    url: "special-rules/celestial-forged-armour-x",
    page: "AJ:AoGC, p. 45, AJ:TBotGB, p. 48"
  },
  "commander & captain": {
    url: "special-rules/commander-and-captain",
    page: "AJ:WoC, p. 35"
  },
  "mastery of the elemental winds": {
    url: "special-rules/mastery-of-the-elemental-winds",
    page: "AJ:AoGC, p. 45, AJ:TBotGB, p. 48"
  },
  "flaming attacks": {
    url: "special-rules/flaming-attacks",
    page: "RB, p. 169"
  },
  "breath of change": {
    url: "special-rules/breath-of-change",
    page: "AJ:WoC, p. 36"
  },
  "peerless raider": {
    url: "special-rules/peerless-raider",
    page: "AJ:WoC, p. 35"
  },
  "will of the dragons": {
    url: "special-rules/will-of-the-dragons",
    page: "AJ:AoGC, p. 45, AJ:TBotGB, p. 48"
  },
  flammable: { url: "special-rules/flammable", page: "RB, p. 169" },
  fly: { url: "special-rules/fly", page: "RB, p. 170" },
  "the elemental winds": {
    url: "special-rules/the-elemental-winds",
    page: "AJ:AoGC, p. 45, AJ:TBotGB, p. 48"
  },
  "spirit of galrauch": {
    url: "special-rules/spirit-of-galrauch",
    page: "AJ:WoC, p. 37"
  },
  "relentless warriors": {
    url: "special-rules/relentless-warriors",
    page: "AJ:WoC, p. 39"
  },
  frenzy: { url: "special-rules/frenzy", page: "RB, p. 170" },
  "furious charge": {
    url: "special-rules/furious-charge",
    page: "RB, p. 171"
  },
  "warped form": {
    url: "special-rules/warped-form",
    page: "AJ:WoC, p. 40"
  },
  hatred: { url: "special-rules/hatred", page: "RB, p. 171" },
  "cursed by the gods": {
    url: "special-rules/cursed-by-the-gods",
    page: "AJ:WoC, p. 43"
  },
  "explosive demise": {
    url: "special-rules/explosive-demise",
    page: "AJ:WoC, p. 44"
  },
  horde: { url: "special-rules/horde", page: "RB, p. 171" },
  "gigantic spawn of khorne": {
    url: "special-rules/gigantic-spawn-of-khorne",
    page: "AJ:WoC, p. 43"
  },
  "warpfire aura": {
    url: "special-rules/warpfire-aura",
    page: "AJ:WoC, p. 45"
  },
  "gigantic spawn of nurgle": {
    url: "special-rules/gigantic-spawn-of-nurgle",
    page: "AJ:WoC, p. 43"
  },
  "fire & chaos": {
    url: "special-rules/fire-and-chaos",
    page: "AJ:WoC, p. 44"
  },
  howdah: { url: "special-rules/howdah", page: "RB, p. 171" },
  "gigantic spawn of slaanesh": {
    url: "special-rules/gigantic-spawn-of-slaanesh",
    page: "AJ:WoC, p. 43"
  },
  "ignores cover": {
    url: "special-rules/ignores-cover",
    page: "RB, p. 171"
  },
  "gigantic spawn of tzeentch": {
    url: "special-rules/gigantic-spawn-of-tzeentch",
    page: "AJ:WoC, p. 43"
  },
  "immune to psychology": {
    url: "special-rules/immune-to-psychology",
    page: "RB, p. 171"
  },
  "impact hits": { url: "special-rules/impact-hits", page: "RB, p. 172" },
  impetuous: { url: "special-rules/impetuous", page: "RB, p. 172" },
  "killing blow": { url: "special-rules/killing-blow", page: "RB, p. 172" },
  "large target": { url: "special-rules/large-target", page: "RB, p. 172" },
  levies: { url: "special-rules/levies", page: "RB, p. 172" },
  loner: { url: "special-rules/loner", page: "RB, p. 172" },
  "magical attacks": {
    url: "special-rules/magical-attacks",
    page: "RB, p. 172"
  },
  "magic resistance": {
    url: "special-rules/magic-resistance",
    page: "RB, p. 173"
  },
  mercenaries: { url: "special-rules/mercenaries", page: "RB, p. 173" },
  "monster handlers": {
    url: "special-rules/monster-handlers",
    page: "RB, p. 173"
  },
  "monster slayer": {
    url: "special-rules/monster-slayer",
    page: "RB, p. 173"
  },
  "motley crew": { url: "special-rules/motley-crew", page: "RB, p. 174" },
  "move & shoot": {
    url: "special-rules/move-and-shoot",
    page: "RB, p. 174"
  },
  "move or shoot": {
    url: "special-rules/move-or-shoot",
    page: "RB, p. 174"
  },
  "move through cover": {
    url: "special-rules/move-through-cover",
    page: "RB, p. 174"
  },
  "multiple shots": {
    url: "special-rules/multiple-shots",
    page: "RB, p. 174"
  },
  "multiple wounds": {
    url: "special-rules/multiple-wounds",
    page: "RB, p. 175"
  },
  "open order": { url: "special-rules/open-order", page: "RB, p. 175" },
  "poisoned attacks": {
    url: "special-rules/poisoned-attacks",
    page: "RB, p. 175"
  },
  ponderous: { url: "special-rules/ponderous", page: "RB, p. 175" },
  "quick shot": { url: "special-rules/quick-shot", page: "RB, p. 175" },
  "rallying cry": { url: "special-rules/rallying-cry", page: "RB, p. 175" },
  "random attacks": {
    url: "special-rules/random-attacks",
    page: "RB, p. 176"
  },
  "random movement": {
    url: "special-rules/random-movement",
    page: "RB, p. 176"
  },
  regeneration: { url: "special-rules/regeneration", page: "RB, p. 176" },
  "regimental unit": {
    url: "special-rules/regimental-unit",
    page: "RB, p. 176"
  },
  "requires two hands": {
    url: "special-rules/requires-two-hands",
    page: "RB, p. 176"
  },
  "reserve move": { url: "special-rules/reserve-move", page: "RB, p. 177" },
  scouts: { url: "special-rules/scouts", page: "RB, p. 177" },
  shieldwall: { url: "special-rules/shieldwall", page: "RB, p. 177" },
  skirmishers: { url: "special-rules/skirmishers", page: "RB, p. 177" },
  "stomp attacks": {
    url: "special-rules/stomp-attacks",
    page: "RB, p. 177"
  },
  "strike first": { url: "special-rules/strike-first", page: "RB, p. 177" },
  "strike last": { url: "special-rules/strike-last", page: "RB, p. 178" },
  stubborn: { url: "special-rules/stubborn", page: "RB, p. 178" },
  stupidity: { url: "special-rules/stupidity", page: "RB, p. 178" },
  swiftstride: { url: "special-rules/swiftstride", page: "RB, p. 178" },
  terror: { url: "special-rules/terror", page: "RB, p. 179" },
  "timmm-berrr!": { url: "special-rules/timmm-berrr", page: "RB, p. 179" },
  unbreakable: { url: "special-rules/unbreakable", page: "RB, p. 179" },
  unstable: { url: "special-rules/unstable", page: "RB, p. 180" },
  vanguard: { url: "special-rules/vanguard", page: "RB, p. 180" },
  veteran: { url: "special-rules/veteran", page: "RB, p. 180" },
  "volley fire": { url: "special-rules/volley-fire", page: "RB, p. 180" },
  warband: { url: "special-rules/warband", page: "RB, p. 180" },
  "warp-spawned": { url: "special-rules/warp-spawned", page: "RB, p. 180" },
  blowpipe: { url: "weapons-of-war/blowpipe", page: "LM, p. 4 & 7" },
  "blessed triptych": {
    url: "weapons-of-war/blessed-triptych",
    page: "FoF, p. 92, AJ:KoB, p. 43"
  },
  "iron talons": {
    url: "weapons-of-war/iron-talons",
    page: "AJ:AoGC, p. 29"
  },
  "dragon fire": {
    url: "weapons-of-war/dragon-fire",
    page: "FoF, p. 158, AJ:AoGC, p. 27"
  },
  "grisly totem": {
    url: "weapons-of-war/grisly-totem",
    page: "AJ:BB, p. 35"
  },
  braystaff: { url: "weapons-of-war/braystaff", page: "RH, p. 93" },
  "huge oaken fists": {
    url: "weapons-of-war/huge-oaken-fists",
    page: "AJ:TRoB, p. 42, AJ:TRoB, p. 43"
  },
  "dark fire of chaos": {
    url: "weapons-of-war/dark-fire-of-chaos",
    page: "RH, p. 74, AJ:WoC, p. 37"
  },
  "warplock musket": {
    url: "weapons-of-war/warplock-musket",
    page: "SK, p. 4"
  },
  "lashing talons": {
    url: "weapons-of-war/lashing-talons",
    page: "AJ:HER, p. 45"
  },
  "sacrificial dagger": {
    url: "weapons-of-war/sacrificial-dagger",
    page: "AJ:TMoC, p. 44"
  },
  bloodflail: { url: "weapons-of-war/bloodflail", page: "DoC, p. 3" },
  blunderbuss: {
    url: "weapons-of-war/blunderbuss",
    page: "AJ:KoB, p. 44, AJ:EoM, p. 43"
  },
  "fanatic ball & chain": {
    url: "weapons-of-war/fanatic-ball-and-chain",
    page: "RH, p. 23"
  },
  "wolf hammer": {
    url: "weapons-of-war/wolf-hammer",
    page: "AJ:EoM, p. 39"
  },
  "spectral scythe cairn wraith": {
    url: "weapons-of-war/spectral-scythe-cairn-wraith",
    page: "VC, p. 6"
  },
  "steam cannon": {
    url: "weapons-of-war/steam-cannon",
    page: "FoF, p. 69"
  },
  "ritual blade": {
    url: "weapons-of-war/ritual-blade",
    page: "RH, p. 135, AJ:TKoK, p. 43"
  },
  "steam cannonade": {
    url: "weapons-of-war/steam-cannonade",
    page: "CD, p. 11"
  },
  "swamp breath": {
    url: "weapons-of-war/swamp-breath",
    page: "AJ:O&GT, p. 39"
  },
  "great hammer": {
    url: "weapons-of-war/great-hammer",
    page: "FoF, p. 23"
  },
  "swarming mass": {
    url: "weapons-of-war/swarming-mass",
    page: "AJ:TKoK, p. 39"
  },
  "great throwing spears": {
    url: "weapons-of-war/great-throwing-spears",
    page: "OK, p. 5"
  },
  "dread halberd": {
    url: "weapons-of-war/dread-halberd",
    page: "DE, p. 10"
  },
  "long spear": {
    url: "weapons-of-war/long-spear",
    page: "AJ:TBotGB, p. 45"
  },
  "furnace hammer": {
    url: "weapons-of-war/furnace-hammer",
    page: "AJ:DMH, p. 39"
  },
  "spear of loec": {
    url: "weapons-of-war/spear-of-loec",
    page: "FoF, p. 122"
  },
  greatbow: { url: "weapons-of-war/greatbow", page: "RH, p. 135" },
  "filth-encrusted claws": {
    url: "weapons-of-war/filth-encrusted-claws",
    page: "VC, p. 11"
  },
  "warplock pistol": {
    url: "weapons-of-war/warplock-pistol",
    page: "SK, p. 4"
  },
  "crane gun": {
    url: "weapons-of-war/crane-gun",
    page: "AJ:TBotGB, p. 46"
  },
  polearm: {
    url: "weapons-of-war/polearm",
    page: "FoF, p. 92, AJ:KoB, p. 43"
  },
  "huge gob": { url: "weapons-of-war/huge-gob", page: "RH, p. 27 & 32" },
  "slythey tongue": {
    url: "weapons-of-war/slythey-tongue",
    page: "RH, p. 105"
  },
  "crown of horns": {
    url: "weapons-of-war/crown-of-horns-grand-cathay",
    page: "AJ:AoGC, p. 29"
  },
  "brace of drakefire pistols": {
    url: "weapons-of-war/brace-of-drakefire-pistols",
    page: "FoF, p. 24"
  },
  "steam gun empire": {
    url: "weapons-of-war/steam-gun-empire",
    page: "FoF, p. 69"
  },
  "trickster's blades": {
    url: "weapons-of-war/tricksters-blades",
    page: "FoF, p. 122"
  },
  "twisted antlers": {
    url: "weapons-of-war/twisted-antlers",
    page: "AJ:BB, p. 41"
  },
  "handmaiden's spear": {
    url: "weapons-of-war/handmaidens-spear",
    page: "FoF, p. 159"
  },
  "serpentine tail": {
    url: "weapons-of-war/serpentine-tail",
    page: "AJ:HER, p. 45"
  },
  "light cannon": {
    url: "weapons-of-war/light-cannon",
    page: "AJ:EoM, p. 40"
  },
  "trampling hooves": {
    url: "weapons-of-war/trampling-hooves",
    page: "CD, p. 12"
  },
  "great axe": { url: "weapons-of-war/great-axe", page: "DoC, p. 3" },
  "fumes of contagion": {
    url: "weapons-of-war/fumes-of-contagion",
    page: "RH, p. 74, AJ:WoC, p. 37"
  },
  "rivet gun": { url: "weapons-of-war/rivet-gun", page: "AJ:DMH, p. 39" },
  "bonegrinder giant's club": {
    url: "weapons-of-war/bonegrinder-giants-club",
    page: "AJ:O&GT, p. 42"
  },
  "root eruption": {
    url: "weapons-of-war/root-eruption",
    page: "AJ:TRoB, p. 42, AJ:TRoB, p. 43"
  },
  "fiery breath lizardmen": {
    url: "weapons-of-war/fiery-breath-lizardmen",
    page: "LM, p. 9"
  },
  "massive gob": { url: "weapons-of-war/massive-gob", page: "RH, p. 20" },
  bombard: { url: "weapons-of-war/bombard", page: "AJ:KoB, p. 45" },
  "har ganeth greatsword": {
    url: "weapons-of-war/har-ganeth-greatsword",
    page: "DE, p. 11"
  },
  "flaming breath ogre kingdoms": {
    url: "weapons-of-war/flaming-breath-ogre-kingdoms",
    page: "OK, p. 6"
  },
  "gromril great axe": {
    url: "weapons-of-war/gromril-great-axe",
    page: "AJ:DMH, p. 42"
  },
  "serrated maw": {
    url: "weapons-of-war/serrated-maw",
    page: "DE, p. 18, FoF, p. 70, 100, 138, 139, 173 & 177"
  },
  "razor barbs": { url: "weapons-of-war/razor-barbs", page: "LM, p. 9" },
  drakegun: { url: "weapons-of-war/drakegun", page: "FoF, p. 24" },
  "horns of stone": {
    url: "weapons-of-war/horns-of-stone",
    page: "OK, p. 7 & 15"
  },
  "writhing tail": {
    url: "weapons-of-war/writhing-tail",
    page: "RH, p. 140"
  },
  "lash & buckler": {
    url: "weapons-of-war/lash-and-buckler",
    page: "DE, p. 12"
  },
  "spectral scythe black coach": {
    url: "weapons-of-war/spectral-scythe-black-coach",
    page: "VC, p. 19"
  },
  "petrifying gaze": {
    url: "weapons-of-war/petrifying-gaze",
    page: "RH, p. 106 & 140, DE, p. 17 & 20"
  },
  "plague censer": {
    url: "weapons-of-war/plague-censer",
    page: "SK, p. 6 & 14"
  },
  "sky lantern bombs": {
    url: "weapons-of-war/sky-lantern-bombs",
    page: "AJ:AoGC, p. 35"
  },
  "goring horns": { url: "weapons-of-war/goring-horns", page: "CD, p. 12" },
  "long rifle": { url: "weapons-of-war/long-rifle", page: "AJ:EoM, p. 40" },
  "eagle-eye bolt thrower": {
    url: "weapons-of-war/eagle-eye-bolt-thrower",
    page: "FoF, p. 172"
  },
  "burning braziers": {
    url: "weapons-of-war/burning-braziers",
    page: "FoF, p. 93"
  },
  "troll vomit": {
    url: "weapons-of-war/troll-vomit",
    page: "RH, p. 28 & 65, AJ:O&GT, p. 39, BMGC, p. 40"
  },
  "slashing talons warriors of chaos": {
    url: "weapons-of-war/slashing-talons-warriors-of-chaos",
    page: "AJ:WoC, p. 43"
  },
  "lash of khorne": {
    url: "weapons-of-war/lash-of-khorne",
    page: "DoC, p. 3"
  },
  "flaming breath warriors of chaos": {
    url: "weapons-of-war/flaming-breath-warriors-of-chaos",
    page: "RH, p. 75"
  },
  "briny breath": {
    url: "weapons-of-war/briny-breath",
    page: "AJ:HER, p. 45"
  },
  "oaken fists": { url: "weapons-of-war/oaken-fists", page: "FoF, p. 124" },
  "ravager harpoon": {
    url: "weapons-of-war/ravager-harpoon",
    page: "DE, p. 16"
  },
  "iron hail gun": {
    url: "weapons-of-war/iron-hail-gun",
    page: "AJ:AoGC, p. 35, AJ:TBotGB, p. 47"
  },
  "wicked claws": {
    url: "weapons-of-war/wicked-claws",
    page: "RH, p. 35, 73, 74, 104, 142 & 143, DE, p. 18, 19 & 20, FoF, p. 56, 66, 70, 100, 127, 137, 138, 139, 158, 172, 173, 174, 175, 176 & 177, LM, p. 9, OK, p. 19, VC, p. 12, 20 & 22, AJ:WoC, p. 37 & 45, AJ:TWoSF, p. 31"
  },
  "repeating rifle": {
    url: "weapons-of-war/repeating-rifle",
    page: "AJ:EoM, p. 40"
  },
  "gnashing maws": {
    url: "weapons-of-war/gnashing-maws",
    page: "AJ:WoC, p. 43"
  },
  "goblin-hewer": {
    url: "unit/goblin-hewer",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Goblin-Hewer"
      },
      {
        A: "2",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "10",
        WS: "4",
        Name: "Slayer Crew"
      }
    ],
    troopType: "WM",
    page: "AJ:DMH, p. 46"
  },
  "mace tail": { url: "weapons-of-war/mace-tail", page: "CD, p. 13" },
  "pestilential breath": {
    url: "weapons-of-war/pestilential-breath",
    page: "VC, p. 20"
  },
  "doom-flayer": { url: "weapons-of-war/doom-flayer", page: "SK, p. 9" },
  "great tusks": {
    url: "weapons-of-war/great-tusks",
    page: "OK, p. 7 & 16"
  },
  "fireleech bolas": {
    url: "weapons-of-war/fireleech-bolas",
    page: "LM, p. 10"
  },
  "brass bound hooves": {
    url: "weapons-of-war/brass-bound-hooves",
    page: "DoC, p. 4"
  },
  "bow of avelorn": {
    url: "weapons-of-war/bow-of-avelorn",
    page: "FoF, p. 187"
  },
  strangleroots: {
    url: "weapons-of-war/strangleroots",
    page: "FoF, p. 124"
  },
  "helblaster volley gun": {
    url: "unit/helblaster-volley-gun",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Helblaster Volley Gun"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Gun Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 72"
  },
  "cinderblast bombs": {
    url: "weapons-of-war/cinderblast-bombs",
    page: "FoF, p. 25"
  },
  "breath of desiccation": {
    url: "weapons-of-war/breath-of-desiccation",
    page: "RH, p. 142"
  },
  "acidic vomit": {
    url: "weapons-of-war/acidic-vomit",
    page: "RH, p. 106"
  },
  "fiend tail": { url: "weapons-of-war/fiend-tail", page: "RH, p. 75" },
  "hand weapon": { url: "weapons-of-war/hand-weapon", page: "RB, p. 213" },
  "defensive stakes": {
    url: "weapons-of-war/defensive-stakes",
    page: "FoF, p. 93"
  },
  "sorcerous exhalation": {
    url: "weapons-of-war/sorcerous-exhalation",
    page: "CD, p. 13"
  },
  "venomous tail": {
    url: "weapons-of-war/venomous-tail",
    page: "DoC, p. 16, DE, p. 19, RH, p. 35 & 73"
  },
  "mighty antlers": {
    url: "weapons-of-war/mighty-antlers",
    page: "FoF, p. 126"
  },
  "two hand weapons": {
    url: "weapons-of-war/two-hand-weapons-additional-hand-weapon",
    page: "RB, p. 213"
  },
  "additional hand weapon": {
    url: "weapons-of-war/two-hand-weapons-additional-hand-weapon",
    page: "RB, p. 213"
  },
  "trollhammer torpedo": {
    url: "weapons-of-war/trollhammer-torpedo",
    page: "FoF, p. 25"
  },
  "noxious breath": {
    url: "weapons-of-war/noxious-breath",
    page: "DE, p. 18"
  },
  "envenomed sting": {
    url: "weapons-of-war/envenomed-sting",
    page: "RH, p. 143, AJ:TWoSF, p. 31"
  },
  "sky lantern crane gun": {
    url: "weapons-of-war/sky-lantern-crane-gun",
    page: "AJ:AoGC, p. 35"
  },
  "field trebuchet": {
    url: "unit/field-trebuchet",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "7",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Field Trebuchet"
      },
      {
        A: "4",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "4",
        BS: "2",
        Ld: "6",
        WS: "2",
        Name: "Peasant Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 101"
  },
  "hurl attack": { url: "weapons-of-war/hurl-attack", page: "RH, p. 107" },
  "ball & chain": {
    url: "weapons-of-war/ball-and-chain",
    page: "AJ:EoM, p. 40"
  },
  "filth-encrusted talons": {
    url: "weapons-of-war/filth-encrusted-talons",
    page: "VC, p. 21"
  },
  "poisoned wind mortar": {
    url: "weapons-of-war/poisoned-wind-mortar",
    page: "SK, p. 9"
  },
  doomfire: { url: "weapons-of-war/doomfire", page: "RH, p. 76" },
  "slashing talons lizardmen": {
    url: "weapons-of-war/slashing-talons-lizardmen",
    page: "LM, p. 12"
  },
  "chill breath": {
    url: "weapons-of-war/chill-breath",
    page: "OK, p. 7 & 16"
  },
  "cannon of khorne": {
    url: "weapons-of-war/cannon-of-khorne",
    page: "DoC, p. 8"
  },
  "ceremonial halberd": {
    url: "weapons-of-war/ceremonial-halberd",
    page: "FoF, p. 187"
  },
  "helstorm rocket battery": {
    url: "unit/helstorm-rocket-battery",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Helstorm Rocket Battery"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Gun Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 73"
  },
  "great blade": {
    url: "weapons-of-war/great-blade",
    page: "AJ:AoGC, p. 36"
  },
  "ratling gun": { url: "weapons-of-war/ratling-gun", page: "SK, p. 9" },
  "rancid maw": { url: "weapons-of-war/rancid-maw", page: "VC, p. 21" },
  "blasting charges": {
    url: "weapons-of-war/blasting-charges",
    page: "FoF, p. 26"
  },
  "great horns": { url: "weapons-of-war/great-horns", page: "LM, p. 13" },
  "chracian great blade": {
    url: "weapons-of-war/chracian-great-blade",
    page: "FoF, p. 187"
  },
  "serrated maws": {
    url: "weapons-of-war/serrated-maws",
    page: "DE, p. 20"
  },
  "cleaver-limbs": {
    url: "weapons-of-war/cleaver-limbs",
    page: "RH, p. 110"
  },
  flail: { url: "weapons-of-war/flail", page: "RB, p. 214" },
  "leadbelcher gun": {
    url: "weapons-of-war/leadbelcher-gun",
    page: "OK, p. 9"
  },
  "grenade launching blunderbuss": {
    url: "weapons-of-war/grenade-launching-blunderbuss",
    page: "FoF, p. 77"
  },
  "fiery roar": {
    url: "weapons-of-war/fiery-roar",
    page: "RH, p. 143, AJ:TWoSF, p. 31"
  },
  "venom surge": { url: "weapons-of-war/venom-surge", page: "RH, p. 35" },
  bilesword: { url: "weapons-of-war/bilesword", page: "DoC, p. 9" },
  "demolition rockets": {
    url: "weapons-of-war/demolition-rockets",
    page: "CD, p. 14"
  },
  "hooked halberd": {
    url: "weapons-of-war/hooked-halberd",
    page: "AJ:EoM, p. 40"
  },
  "asrai spear": {
    url: "weapons-of-war/asrai-spear",
    page: "FoF, p. 129, AJ:WER, p. 39"
  },
  "man-catcher": {
    url: "weapons-of-war/man-catcher",
    page: "AJ:EoM, p. 40"
  },
  "giant bow": { url: "weapons-of-war/giant-bow", page: "LM, p. 13" },
  "decapitating claws": {
    url: "weapons-of-war/decapitating-claws",
    page: "RH, p. 144"
  },
  "cathayan lance": {
    url: "weapons-of-war/cathayan-lance",
    page: "AJ:AoGC, p. 48"
  },
  "spidersilk lobber": {
    url: "weapons-of-war/spidersilk-lobber",
    page: "RH, p. 35"
  },
  "ranger's glaive": {
    url: "weapons-of-war/rangers-glaive",
    page: "FoF, p. 130"
  },
  "great weapon": {
    url: "weapons-of-war/great-weapon",
    page: "RB, p. 214"
  },
  "grimfrost weapon": {
    url: "weapons-of-war/grimfrost-weapon",
    page: "OK, p. 11"
  },
  "hochland long rifle": {
    url: "weapons-of-war/hochland-long-rifle",
    page: "FoF, p. 77"
  },
  "fiery breath dark elves": {
    url: "weapons-of-war/fiery-breath-dark-elves",
    page: "DE, p. 20"
  },
  "steam drill": { url: "weapons-of-war/steam-drill", page: "FoF, p. 26" },
  "grand cannon": {
    url: "weapons-of-war/grand-cannon",
    page: "AJ:AoGC, p. 40"
  },
  "infernal incendiaries": {
    url: "weapons-of-war/infernal-incendiaries",
    page: "CD, p. 14"
  },
  plagueflail: { url: "weapons-of-war/plagueflail", page: "DoC, p. 9" },
  "sword of hoeth": {
    url: "weapons-of-war/sword-of-hoeth",
    page: "FoF, p. 187"
  },
  "poisonous tail": {
    url: "weapons-of-war/poisonous-tail",
    page: "VC, p. 22"
  },
  "warpfire thrower": {
    url: "weapons-of-war/warpfire-thrower",
    page: "SK, p. 9"
  },
  "fire rain rocket": {
    url: "weapons-of-war/fire-rain-rocket",
    page: "AJ:AoGC, p. 39"
  },
  "colossal fang-filled gob": {
    url: "weapons-of-war/colossal-fang-filled-gob",
    page: "RH, p. 37"
  },
  "pigeon bombs": {
    url: "weapons-of-war/pigeon-bombs",
    page: "FoF, p. 77"
  },
  "celestial blade": {
    url: "weapons-of-war/celestial-blade",
    page: "AJ:AoGC, p. 48"
  },
  "blackbriar javelin": {
    url: "weapons-of-war/blackbriar-javelin",
    page: "FoF, p. 135"
  },
  "giant blowpipes": {
    url: "weapons-of-war/giant-blowpipes",
    page: "LM, p. 13"
  },
  "dreadquake mortar": {
    url: "unit/dreadquake-mortar",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "7",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Dreadquake Mortar"
      },
      {
        A: "3",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Chaos Dwarf Crew"
      },
      {
        A: "(+2)",
        I: "2",
        M: "-",
        S: "4",
        T: "-",
        W: "(+2)",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Ogre Loader"
      }
    ],
    troopType: "WM",
    page: "CD, p. 15"
  },
  "cavernous maw": {
    url: "weapons-of-war/cavernous-maw",
    page: "DE, p. 21"
  },
  "paired great khopeshes": {
    url: "weapons-of-war/paired-great-khopeshes",
    page: "RH, p. 145"
  },
  "writhing tentacles daemons of chaos": {
    url: "weapons-of-war/writhing-tentacles-daemons-of-chaos",
    page: "DoC, p. 11"
  },
  "monstrous tusks": {
    url: "weapons-of-war/monstrous-tusks",
    page: "OK, p. 12"
  },
  "warp grinder": { url: "weapons-of-war/warp-grinder", page: "SK, p. 9" },
  "steam gun dwarfs": {
    url: "weapons-of-war/steam-gun-dwarfs",
    page: "FoF, p. 28"
  },
  halberd: { url: "weapons-of-war/halberd", page: "RB, p. 214" },
  "giant's club": {
    url: "weapons-of-war/giants-club",
    page: "RH, p. 39 & 109, OK, p. 18"
  },
  "doom diver": { url: "weapons-of-war/doom-diver", page: "RH, p. 40" },
  "dragon fire pistol": {
    url: "weapons-of-war/dragon-fire-pistol",
    page: "AJ:AoGC, p. 48"
  },
  "thunderous bludgeon": {
    url: "weapons-of-war/thunderous-bludgeon",
    page: "LM, p. 14"
  },
  "writhing tentacles dark elves": {
    url: "weapons-of-war/writhing-tentacles-dark-elves",
    page: "DE, p. 21"
  },
  "warplock jezzail": {
    url: "weapons-of-war/warplock-jezzail",
    page: "SK, p. 10"
  },
  "blood of hashut": {
    url: "weapons-of-war/blood-of-hashut",
    page: "CD, p. 22"
  },
  "cleaving blades": {
    url: "weapons-of-war/cleaving-blades",
    page: "RH, p. 146"
  },
  "cannon of the sky-titans": {
    url: "weapons-of-war/cannon-of-the-sky-titans",
    page: "OK, p. 13"
  },
  "hunting spear": {
    url: "weapons-of-war/hunting-spear",
    page: "FoF, p. 136"
  },
  "morning star": {
    url: "weapons-of-war/morning-star",
    page: "RB, p. 214"
  },
  "brimstone gun": {
    url: "weapons-of-war/brimstone-gun",
    page: "FoF, p. 28"
  },
  "scraplauncher catapult": {
    url: "weapons-of-war/scraplauncher-catapult",
    page: "OK, p. 14"
  },
  clattergun: {
    url: "weapons-of-war/clattergun",
    page: "FoF, p. 28, AJ:DMH, p. 37, AJ:DMH, p. 44"
  },
  "venomous talons": {
    url: "weapons-of-war/venomous-talons",
    page: "LM, p. 15"
  },
  "gunpowder bombs": {
    url: "weapons-of-war/gunpowder-bombs",
    page: "AJ:AoGC, p. 48, AJ:TBotGB, p. 47"
  },
  whip: { url: "weapons-of-war/whip", page: "RB, p. 214" },
  "decapitating strike": {
    url: "weapons-of-war/decapitating-strike",
    page: "RH, p. 146"
  },
  "soporific breath": {
    url: "weapons-of-war/soporific-breath",
    page: "FoF, p. 138"
  },
  "venom sting": { url: "weapons-of-war/venom-sting", page: "DoC, p. 12" },
  "poisoned wind globes": {
    url: "weapons-of-war/poisoned-wind-globes",
    page: "SK, p. 10"
  },
  "darkforged weapon": {
    url: "weapons-of-war/darkforged-weapon",
    page: "CD, p. 22"
  },
  "asrai longbow": {
    url: "weapons-of-war/asrai-longbow",
    page: "FoF, p. 147"
  },
  "impaling claws": {
    url: "weapons-of-war/impaling-claws",
    page: "DoC, p. 13"
  },
  "things-catcher": {
    url: "weapons-of-war/things-catcher",
    page: "SK, p. 11"
  },
  chaintrap: { url: "weapons-of-war/chaintrap", page: "OK, p. 15 & 16" },
  "dragon fire bombs": {
    url: "weapons-of-war/dragon-fire-bombs",
    page: "AJ:AoGC, p. 48"
  },
  fireglaive: { url: "weapons-of-war/fireglaive", page: "CD, p. 22" },
  "screaming skull catapult": {
    url: "unit/screaming-skull-catapult",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Screaming Skull Catapult"
      },
      {
        A: "3",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Skeleton Crew"
      }
    ],
    troopType: "WM",
    page: "RH, p. 147"
  },
  "venom spray": { url: "weapons-of-war/venom-spray", page: "LM, p. 15" },
  "blood vulture": {
    url: "weapons-of-war/blood-vulture",
    page: "OK, p. 15 & 16"
  },
  "hailshot blunderbuss": {
    url: "weapons-of-war/hailshot-blunderbuss",
    page: "CD, p. 22"
  },
  "tzeentchian wand": {
    url: "weapons-of-war/tzeentchian-wand",
    page: "DoC, p. 18"
  },
  "enchanted arrows": {
    url: "weapons-of-war/enchanted-arrows",
    page: "FoF, p. 147"
  },
  lance: { url: "weapons-of-war/lance", page: "RB, p. 215" },
  "billowing death": {
    url: "weapons-of-war/billowing-death",
    page: "SK, p. 16"
  },
  warpflame: { url: "weapons-of-war/warpflame", page: "DoC, p. 23" },
  "naptha bombs": { url: "weapons-of-war/naptha-bombs", page: "CD, p. 22" },
  "distensible jaw": {
    url: "weapons-of-war/distensible-jaw",
    page: "OK, p. 19"
  },
  "arcane bodkins": {
    url: "weapons-of-war/arcane-bodkins",
    page: "FoF, p. 147"
  },
  "warpstone claws": {
    url: "weapons-of-war/warpstone-claws",
    page: "SK, p. 18"
  },
  "cavalry spear": {
    url: "weapons-of-war/cavalry-spear",
    page: "RB, p. 215"
  },
  "harpoon launcher": {
    url: "weapons-of-war/harpoon-launcher",
    page: "OK, p. 26"
  },
  "hagbane tips": {
    url: "weapons-of-war/hagbane-tips",
    page: "FoF, p. 147"
  },
  "warp lightning cannon": {
    url: "unit/warp-lightning-cannon",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Warp Lightning Cannon"
      },
      {
        A: "3",
        I: "3",
        M: "5",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Engineer & Crew"
      }
    ],
    troopType: "WM",
    page: "SK, p. 19"
  },
  "ensorcelled weapon": {
    url: "weapons-of-war/ensorcelled-weapon",
    page: "DoC, p. 24"
  },
  "throwing spear": {
    url: "weapons-of-war/throwing-spear",
    page: "RB, p. 215"
  },
  "moonfire shot": {
    url: "weapons-of-war/moonfire-shot",
    page: "FoF, p. 147"
  },
  "daemonic talons": {
    url: "weapons-of-war/daemonic-talons",
    page: "DoC, p. 25"
  },
  "thrusting spear": {
    url: "weapons-of-war/thrusting-spear",
    page: "RB, p. 215"
  },
  ironfist: {
    url: "weapons-of-war/ironfist",
    page: "OK, p. 26, AJ:O&GT, p. 40"
  },
  "plagueclaw catapult": {
    url: "unit/plagueclaw-catapult",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Plagueclaw Catapult"
      },
      {
        A: "D3+3",
        I: "2",
        M: "5",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Plague Monk Crew"
      }
    ],
    troopType: "WM",
    page: "SK, p. 19"
  },
  "iron claw": { url: "weapons-of-war/iron-claw", page: "DoC, p. 26" },
  "swiftshiver shards": {
    url: "weapons-of-war/swiftshiver-shards",
    page: "FoF, p. 147"
  },
  "ogre pistol": {
    url: "weapons-of-war/ogre-pistol",
    page: "AJ:EoM, p. 40, OK, p. 19"
  },
  "brace of ogre pistols": {
    url: "weapons-of-war/brace-of-ogre-pistols",
    page: "OK, p. 26"
  },
  "trueflight arrows": {
    url: "weapons-of-war/trueflight-arrows",
    page: "FoF, p. 147"
  },
  "harvester cannon": {
    url: "weapons-of-war/harvester-cannon",
    page: "DoC, p. 26"
  },
  "baleful torrent": {
    url: "weapons-of-war/baleful-torrent",
    page: "DoC, p. 26"
  },
  longbow: { url: "weapons-of-war/longbow", page: "RB, p. 216" },
  "warp gaze": { url: "weapons-of-war/warp-gaze", page: "DoC, p. 26" },
  hellblade: { url: "weapons-of-war/hellblade", page: "DoC, p. 35" },
  shortbow: { url: "weapons-of-war/shortbow", page: "RB, p. 216" },
  warbow: { url: "weapons-of-war/warbow", page: "RB, p. 216" },
  plaguesword: { url: "weapons-of-war/plaguesword", page: "DoC, p. 35" },
  "death's heads": {
    url: "weapons-of-war/deaths-heads",
    page: "DoC, p. 35"
  },
  "piercing claws": {
    url: "weapons-of-war/piercing-claws",
    page: "DoC, p. 35"
  },
  handgun: { url: "weapons-of-war/handgun", page: "RB, p. 217" },
  pistol: { url: "weapons-of-war/pistol", page: "RB, p. 217" },
  "flames of tzeentch": {
    url: "weapons-of-war/flames-of-tzeentch",
    page: "DoC, p. 35"
  },
  "lamprey's bite": {
    url: "weapons-of-war/lampreys-bite",
    page: "DoC, p. 35"
  },
  "brace of pistols": {
    url: "weapons-of-war/brace-of-pistols",
    page: "RB, p. 217"
  },
  "repeater handgun": {
    url: "weapons-of-war/repeater-handgun",
    page: "RB, p. 217"
  },
  "repeater pistol": {
    url: "weapons-of-war/repeater-pistol",
    page: "RB, p. 217"
  },
  crossbow: { url: "weapons-of-war/crossbow", page: "RB, p. 218" },
  "repeater crossbow": {
    url: "weapons-of-war/repeater-crossbow",
    page: "RB, p. 218"
  },
  "repeater handbow": {
    url: "weapons-of-war/repeater-handbow",
    page: "RB, p. 218"
  },
  "brace of repeater handbows": {
    url: "weapons-of-war/brace-of-repeater-handbows",
    page: "RB, p. 218"
  },
  "throwing weapons": {
    url: "weapons-of-war/throwing-weapons",
    page: "RB, p. 219"
  },
  javelin: { url: "weapons-of-war/javelin", page: "RB, p. 219" },
  sling: { url: "weapons-of-war/sling", page: "RB, p. 219" },
  "warpfire blast": {
    url: "weapons-of-war/warpfire-blast",
    page: "AJ:WoC, p. 45"
  },
  "throwing axe": {
    url: "weapons-of-war/throwing-axe",
    page: "RB, p. 219"
  },
  "light armour": {
    url: "weapons-of-war/light-armour",
    page: "RB, p. 220"
  },
  "heavy armour": {
    url: "weapons-of-war/heavy-armour",
    page: "RB, p. 220"
  },
  "full plate armour": {
    url: "weapons-of-war/full-plate-armour",
    page: "RB, p. 220"
  },
  shield: { url: "weapons-of-war/shield", page: "RB, p. 221" },
  barding: { url: "weapons-of-war/barding", page: "RB, p. 221" },
  "warpflame renegade": { url: "weapons-of-war/warpflame-renegade" },
  "bolt thrower": { url: "war-machines/bolt-throwers", page: "RB, p. 223" },
  "stone thrower": {
    url: "war-machines/stone-throwers",
    page: "RB, p. 224"
  },
  cannon: { url: "war-machines/cannon", page: "RB, p. 226" },
  mortar: { url: "war-machines/mortars", page: "RB, p. 228" },
  "fire thrower": { url: "war-machines/fire-throwers", page: "RB, p. 229" },
  "lore of chaos": {
    url: "the-lores-of-magic/lore-of-chaos",
    page: "RH, p. 83"
  },
  "lore of hashut": {
    url: "the-lores-of-magic/lore-of-hashut",
    page: "CD, p. 21"
  },
  "lore of naggaroth": {
    url: "the-lores-of-magic/lore-of-naggaroth",
    page: "DE, p. 26"
  },
  "lore of the horned rat": {
    url: "the-lores-of-magic/lore-of-the-horned-rat",
    page: "SK, p. 24"
  },
  "lore of yang": {
    url: "the-lores-of-magic/lore-of-yang",
    page: "AJ:AoGC, p. 46"
  },
  "lore of daemons": {
    url: "the-lores-of-magic/lore-of-daemons",
    page: "DoC, p. 34"
  },
  "lore of nehekhara": {
    url: "the-lores-of-magic/lore-of-nehekhara",
    page: "RH, p. 155"
  },
  "lore of beasts": {
    url: "the-lores-of-magic/lore-of-beasts",
    page: "RH, p. 117"
  },
  "lore of saphery": {
    url: "the-lores-of-magic/lore-of-saphery",
    page: "FoF, p. 186"
  },
  "lore of the great maw": {
    url: "the-lores-of-magic/lore-of-the-great-maw",
    page: "OK, p. 25"
  },
  "lore of lustria": {
    url: "the-lores-of-magic/lore-of-lustria",
    page: "LM, p. 21"
  },
  "lore of the lady": {
    url: "the-lores-of-magic/lore-of-the-lady",
    page: "FoF, p. 109"
  },
  "lore of gork": {
    url: "the-lores-of-magic/lore-of-gork",
    page: "RH, p. 47"
  },
  "lore of undeath": {
    url: "the-lores-of-magic/lore-of-undeath",
    page: "VC, p. 29"
  },
  "lore of athel loren": {
    url: "the-lores-of-magic/lore-of-athel-loren",
    page: "FoF, p. 146"
  },
  "lore of primal magic": {
    url: "the-lores-of-magic/lore-of-primal-magic",
    page: "AJ:BB, p. 44"
  },
  "lore of yin": {
    url: "the-lores-of-magic/lore-of-yin",
    page: "AJ:AoGC, p. 47"
  },
  "lore of the shadowlands": {
    url: "the-lores-of-magic/lore-of-the-shadowlands",
    page: "AJ:TRoW, p. 44"
  },
  "lore of the wilds": {
    url: "the-lores-of-magic/lore-of-the-wilds",
    page: "AJ:WER, p. 44"
  },
  "lore of mork": {
    url: "the-lores-of-magic/lore-of-mork",
    page: "RH, p. 47"
  },
  "lore of troll magic": {
    url: "the-lores-of-magic/lore-of-troll-magic",
    page: "AJ:O&GT, p. 44"
  },
  "battle magic": {
    url: "the-lores-of-magic/battle-magic",
    page: "RB, p. 320"
  },
  daemonology: {
    url: "the-lores-of-magic/daemonology",
    page: "RB, p. 322"
  },
  "dark magic": {
    url: "the-lores-of-magic/dark-magic",
    page: "RB, p. 324"
  },
  elementalism: {
    url: "the-lores-of-magic/elementalism",
    page: "RB, p. 326"
  },
  "high magic": {
    url: "the-lores-of-magic/high-magic",
    page: "RB, p. 328"
  },
  illusion: { url: "the-lores-of-magic/illusion", page: "RB, p. 330" },
  necromancy: {
    url: "the-lores-of-magic/necromancy",
    page: "RB, p. 332"
  },
  "waaagh! magic": {
    url: "the-lores-of-magic/waaagh-magic",
    page: "RB, p. 334"
  },
  "'eadbuttin' 'at": { url: "magic-item/eadbuttin-at", page: "RH, p. 44" },
  "a befuddlement of mischiefs": {
    url: "magic-item/a-befuddlement-of-mischiefs",
    page: "FoF, p. 141"
  },
  "a blight of terrors": {
    url: "magic-item/a-blight-of-terrors",
    page: "FoF, p. 141"
  },
  "a lamentation of despairs": {
    url: "magic-item/a-lamentation-of-despairs",
    page: "FoF, p. 141"
  },
  "a murder of spites": {
    url: "magic-item/a-murder-of-spites",
    page: "FoF, p. 141"
  },
  "a muster of malevolents": {
    url: "magic-item/a-muster-of-malevolents",
    page: "FoF, p. 141"
  },
  "a resplendence of luminescents": {
    url: "magic-item/a-resplendence-of-luminescents",
    page: "FoF, p. 141"
  },
  "acid ichor": { url: "magic-item/acid-ichor", page: "RH, p. 77" },
  "æther blade": { url: "magic-item/aether-blade", page: "DoC, p. 27" },
  "alchemist's mask": {
    url: "magic-item/alchemists-mask",
    page: "AJ:AoGC, p. 44"
  },
  "allure of slaanesh": {
    url: "magic-item/allure-of-slaanesh",
    page: "DoC, p. 30"
  },
  "amulet of spell attraction": {
    url: "magic-item/amulet-of-spell-attraction",
    page: "AJ:TMoC, p. 47"
  },
  "amulet of the serpent": {
    url: "magic-item/amulet-of-the-serpent",
    page: "AJ:TKoK, p. 47"
  },
  "amulet of the tempest": {
    url: "magic-item/amulet-of-the-tempest",
    page: "AJ:HER, p. 48"
  },
  "an annoyance of netlings": {
    url: "magic-item/an-annoyance-of-netlings",
    page: "FoF, p. 141"
  },
  "annulian crystal": {
    url: "magic-item/annulian-crystal",
    page: "FoF, p. 183"
  },
  "anointed armour": {
    url: "magic-item/anointed-armour",
    page: "AJ:KoB, p. 47"
  },
  "anointed of asuryan": {
    url: "magic-item/anointed-of-asuryan",
    page: "FoF, p. 179"
  },
  "antlers of the great hunt": {
    url: "magic-item/antlers-of-the-great-hunt",
    page: "FoF, p. 106"
  },
  "arcane familiar": {
    url: "magic-item/arcane-familiar",
    page: "RB, p. 343"
  },
  "arch-lightning rod": {
    url: "magic-item/arch-lightning-rod",
    page: "AJ:TRoW, p. 48"
  },
  "ariel's favour": {
    url: "magic-item/ariels-favour",
    page: "AJ:WER, p. 47"
  },
  "armour of bazherak the cruel": {
    url: "magic-item/armour-of-bazherak-the-cruel",
    page: "CD, p. 18"
  },
  "armour of caledor": {
    url: "magic-item/armour-of-caledor",
    page: "FoF, p. 182"
  },
  "armour of dark faith": {
    url: "magic-item/armour-of-dark-faith",
    page: "AJ:TMoC, p. 47"
  },
  "armour of destiny": {
    url: "magic-item/armour-of-destiny",
    page: "RB, p. 340"
  },
  "armour of fortune": {
    url: "magic-item/armour-of-fortune",
    page: "FoF, p. 75"
  },
  "armour of khorne": {
    url: "magic-item/armour-of-khorne",
    page: "DoC, p. 28"
  },
  "armour of meteoric iron": {
    url: "magic-item/armour-of-meteoric-iron",
    page: "RB, p. 340"
  },
  "armour of mork": { url: "magic-item/armour-of-mork", page: "RH, p. 43" },
  "armour of silvered steel": {
    url: "magic-item/armour-of-silvered-steel",
    page: "RB, p. 340"
  },
  "armour of stars": {
    url: "magic-item/armour-of-stars",
    page: "AJ:HER, p. 47"
  },
  "armour of tarnus": {
    url: "magic-item/armour-of-tarnus",
    page: "FoF, p. 75"
  },
  "armour of the ages": {
    url: "magic-item/armour-of-the-ages",
    page: "RH, p. 151"
  },
  "armour of the damned": {
    url: "magic-item/armour-of-the-damned",
    page: "RH, p. 79"
  },
  "ashen banner": { url: "magic-item/ashen-banner", page: "CD, p. 18" },
  "aspect of the bear": {
    url: "magic-item/aspect-of-the-bear",
    page: "AJ:WER, p. 42"
  },
  "aspect of the boar": {
    url: "magic-item/aspect-of-the-boar",
    page: "AJ:WER, p. 42"
  },
  "aspect of the cat": {
    url: "magic-item/aspect-of-the-cat",
    page: "AJ:WER, p. 42"
  },
  "aspect of the hound": {
    url: "magic-item/aspect-of-the-hound",
    page: "AJ:WER, p. 42"
  },
  "asyendi's bane": {
    url: "magic-item/asyendis-bane",
    page: "FoF, p. 142"
  },
  "aura of pain": { url: "magic-item/aura-of-pain", page: "RH, p. 77" },
  "aura of quetzl": { url: "magic-item/aura-of-quetzl", page: "LM, p. 18" },
  "axe of khorne": { url: "magic-item/axe-of-khorne", page: "DoC, p. 28" },
  "axe of men": { url: "magic-item/axe-of-men", page: "RH, p. 112" },
  "backstabber's blade": {
    url: "magic-item/backstabbers-blade",
    page: "AJ:O&GT, p. 46"
  },
  "banner of acquiescence": {
    url: "magic-item/banner-of-acquiescence",
    page: "DoC, p. 30"
  },
  "banner of arcane protection": {
    url: "magic-item/banner-of-arcane-protection",
    page: "FoF, p. 182"
  },
  "banner of balance": {
    url: "magic-item/banner-of-balance",
    page: "AJ:HER, p. 47"
  },
  "banner of châlons": {
    url: "magic-item/banner-of-chalons",
    page: "FoF, p. 105"
  },
  "banner of change": {
    url: "magic-item/banner-of-change",
    page: "DoC, p. 31"
  },
  "banner of confidence": {
    url: "magic-item/banner-of-confidence",
    page: "AJ:HER, p. 47"
  },
  "banner of discord": {
    url: "magic-item/banner-of-discord",
    page: "DoC, p. 31"
  },
  "banner of duty": {
    url: "magic-item/banner-of-duty",
    page: "FoF, p. 75"
  },
  "banner of ellyrion": {
    url: "magic-item/banner-of-ellyrion",
    page: "FoF, p. 182"
  },
  "banner of har ganeth": {
    url: "magic-item/banner-of-har-ganeth",
    page: "DE, p. 23"
  },
  "banner of honourable warfare": {
    url: "magic-item/banner-of-honourable-warfare",
    page: "AJ:KoB, p. 47"
  },
  "banner of iron resolve": {
    url: "magic-item/banner-of-iron-resolve",
    page: "RB, p. 341"
  },
  "banner of midsummer's eve": {
    url: "magic-item/banner-of-midsummers-eve",
    page: "FoF, p. 143"
  },
  "banner of nagarythe": {
    url: "magic-item/banner-of-nagarythe",
    page: "DE, p. 23"
  },
  "banner of outrage": {
    url: "magic-item/banner-of-outrage",
    page: "RH, p. 113"
  },
  "banner of rage": { url: "magic-item/banner-of-rage", page: "RH, p. 79" },
  "banner of renown": {
    url: "magic-item/banner-of-renown",
    page: "BMGC, p. 47"
  },
  "banner of resilience": {
    url: "magic-item/banner-of-resilience",
    page: "AJ:HER, p. 47"
  },
  "banner of springtide": {
    url: "magic-item/banner-of-springtide",
    page: "AJ:WER, p. 47"
  },
  "banner of swirling wind": {
    url: "magic-item/banner-of-swirling-wind",
    page: "AJ:TRoW, p. 47"
  },
  "banner of the barrows": {
    url: "magic-item/banner-of-the-barrows",
    page: "VC, p. 25"
  },
  "banner of the bastion": {
    url: "magic-item/banner-of-the-bastion",
    page: "AJ:AoGC, p. 43"
  },
  "banner of the baying hound": {
    url: "magic-item/banner-of-the-baying-hound",
    page: "AJ:WoC, p. 47"
  },
  "banner of the dark powers": {
    url: "magic-item/banner-of-the-dark-powers",
    page: "AJ:WoC, p. 47"
  },
  "banner of the desert winds": {
    url: "magic-item/banner-of-the-desert-winds",
    page: "AJ:TKoK, p. 47"
  },
  "banner of the dragon's wrath": {
    url: "magic-item/banner-of-the-dragons-wrath",
    page: "AJ:DotSD, p. 47"
  },
  "banner of the eternal queen": {
    url: "magic-item/banner-of-the-eternal-queen",
    page: "FoF, p. 143"
  },
  "banner of the gods": {
    url: "magic-item/banner-of-the-gods",
    page: "RH, p. 79"
  },
  "banner of the hunter king": {
    url: "magic-item/banner-of-the-hunter-king",
    page: "FoF, p. 143"
  },
  "banner of the knights panther": {
    url: "magic-item/banner-of-the-knights-panther",
    page: "AJ:EoM, p. 47"
  },
  "banner of the lady's grace": {
    url: "magic-item/banner-of-the-ladys-grace",
    page: "AJ:KoB, p. 47"
  },
  "banner of the steadfast": {
    url: "magic-item/banner-of-the-steadfast",
    page: "AJ:TRoW, p. 47"
  },
  "banner of the warped moon": {
    url: "magic-item/banner-of-the-warped-moon",
    page: "AJ:BB, p. 47"
  },
  "banner of the wild hunt": {
    url: "magic-item/banner-of-the-wild-hunt",
    page: "AJ:WER, p. 47"
  },
  "banner of the wildwood": {
    url: "magic-item/banner-of-the-wildwood",
    page: "FoF, p. 143"
  },
  "banner of the wildz": {
    url: "magic-item/banner-of-the-wildz",
    page: "AJ:O&GT, p. 47"
  },
  "banner of the zealous knight": {
    url: "magic-item/banner-of-the-zealous-knight",
    page: "AJ:KoB, p. 47"
  },
  "banner of unholy victory": {
    url: "magic-item/banner-of-unholy-victory",
    page: "DoC, p. 27"
  },
  "banner of verminous scurrying": {
    url: "magic-item/banner-of-verminous-scurrying",
    page: "SK, p. 21"
  },
  "barrow-dirt": { url: "magic-item/barrow-dirt", page: "AJ:TRoB, p. 48" },
  "battle banner": { url: "magic-item/battle-banner", page: "FoF, p. 182" },
  "battle hunger": {
    url: "magic-item/battle-hunger",
    page: "AJ:TRoW, p. 41"
  },
  "battleaxe of the last big waaagh!": {
    url: "magic-item/battleaxe-of-the-last-big-waaagh",
    page: "RH, p. 42"
  },
  "beast reaver": { url: "magic-item/beast-reaver", page: "AJ:EoM, p. 35" },
  beastkiller: { url: "magic-item/beastkiller", page: "OK, p. 20" },
  "becalming cogitation": {
    url: "magic-item/becalming-cogitation",
    page: "LM, p. 16"
  },
  "becalming orb": {
    url: "magic-item/becalming-orb",
    page: "AJ:TRoW, p. 48"
  },
  "bedazzling helm": {
    url: "magic-item/bedazzling-helm",
    page: "RB, p. 340"
  },
  beguile: { url: "magic-item/beguile", page: "VC, p. 23" },
  "berserker blade": {
    url: "magic-item/berserker-blade",
    page: "RB, p. 339"
  },
  "big boss 'at": { url: "magic-item/big-boss-at", page: "RH, p. 44" },
  "bigger, choppier axe": {
    url: "magic-item/bigger-choppier-axe",
    page: "AJ:O&GT, p. 46"
  },
  "biting blade": { url: "magic-item/biting-blade", page: "RB, p. 339" },
  "black dragon egg": {
    url: "magic-item/black-dragon-egg",
    page: "DE, p. 24"
  },
  "black hammer of hashut": {
    url: "magic-item/black-hammer-of-hashut",
    page: "CD, p. 17"
  },
  "black staff": { url: "magic-item/black-staff", page: "DE, p. 24" },
  "blade of antarhak": {
    url: "magic-item/blade-of-antarhak",
    page: "AJ:TKoK, p. 46"
  },
  "blade of nurglitch": {
    url: "magic-item/blade-of-nurglitch",
    page: "SK, p. 20"
  },
  "blade of revered tzunki": {
    url: "magic-item/blade-of-revered-tzunki",
    page: "LM, p. 17"
  },
  "blade of sea gold": {
    url: "magic-item/blade-of-sea-gold",
    page: "AJ:HER, p. 46"
  },
  "blade of silvered steel": {
    url: "magic-item/blade-of-silvered-steel",
    page: "AJ:EoM, p. 46"
  },
  "blades of endless flame": {
    url: "magic-item/blades-of-endless-flame",
    page: "AJ:WER, p. 46"
  },
  "blades of loec": {
    url: "magic-item/blades-of-loec",
    page: "FoF, p. 142"
  },
  "blasted standard": {
    url: "magic-item/blasted-standard",
    page: "RH, p. 79"
  },
  "blessings of the ash": {
    url: "magic-item/blessings-of-the-ash",
    page: "AJ:TRoB, p. 41"
  },
  "blessings of the oak": {
    url: "magic-item/blessings-of-the-oak",
    page: "AJ:TRoB, p. 41"
  },
  "blessings of the willow": {
    url: "magic-item/blessings-of-the-willow",
    page: "AJ:TRoB, p. 41"
  },
  "blessings of the yew": {
    url: "magic-item/blessings-of-the-yew",
    page: "AJ:TRoB, p. 41"
  },
  "blight-tipped arrows": {
    url: "magic-item/blight-tipped-arrows",
    page: "AJ:WER, p. 48"
  },
  "blood armour": { url: "magic-item/blood-armour", page: "DE, p. 23" },
  "blood drinker": { url: "magic-item/blood-drinker", page: "VC, p. 24" },
  "blood of caledor": {
    url: "magic-item/blood-of-caledor",
    page: "FoF, p. 180"
  },
  "blood of the shadowgave": {
    url: "magic-item/blood-of-the-shadowgave",
    page: "AJ:BB, p. 48"
  },
  bloodcleaver: { url: "magic-item/bloodcleaver", page: "OK, p. 21" },
  "bloodskull pendant": {
    url: "magic-item/bloodskull-pendant",
    page: "AJ:WoC, p. 48"
  },
  "bog-wood staff": {
    url: "magic-item/bog-wood-staff",
    page: "AJ:O&GT, p. 37"
  },
  "book of ashur": { url: "magic-item/book-of-ashur", page: "FoF, p. 76" },
  "bow of loren": { url: "magic-item/bow-of-loren", page: "FoF, p. 142" },
  "bow of the seafarer": {
    url: "magic-item/bow-of-the-seafarer",
    page: "AJ:HER, p. 46"
  },
  "brass orb": { url: "magic-item/brass-orb", page: "SK, p. 22" },
  "brazen collar": { url: "magic-item/brazen-collar", page: "RH, p. 79" },
  "brazen will": { url: "magic-item/brazen-will", page: "AJ:TRoW, p. 41" },
  "breath of hashut": {
    url: "magic-item/breath-of-hashut",
    page: "CD, p. 19"
  },
  "bull standard": { url: "magic-item/bull-standard", page: "OK, p. 22" },
  "burning blade": { url: "magic-item/burning-blade", page: "RB, p. 339" },
  "buzgob's knobbly staff": {
    url: "magic-item/buzgobs-knobbly-staff",
    page: "RH, p. 44"
  },
  "cackling blade": {
    url: "magic-item/cackling-blade",
    page: "AJ:TRoW, p. 46"
  },
  "cacophonous dirge": {
    url: "magic-item/cacophonous-dirge",
    page: "AJ:BB, p. 48"
  },
  "cannibal totem": { url: "magic-item/cannibal-totem", page: "OK, p. 22" },
  "cathayan jet pendant": {
    url: "magic-item/cathayan-jet-pendant",
    page: "OK, p. 22"
  },
  "cautious shield": {
    url: "magic-item/cautious-shield",
    page: "SK, p. 21"
  },
  "chalice of brionne": {
    url: "magic-item/chalice-of-brionne",
    page: "AJ:KoB, p. 41"
  },
  "chalice of dark rain": {
    url: "magic-item/chalice-of-dark-rain",
    page: "AJ:BB, p. 47"
  },
  "chaos runesword": {
    url: "magic-item/chaos-runesword",
    page: "RH, p. 78"
  },
  "charmed shield": {
    url: "magic-item/charmed-shield",
    page: "RB, p. 340"
  },
  chayal: { url: "magic-item/chayal", page: "AJ:HER, p. 35" },
  "chieftain's blade": {
    url: "magic-item/chieftains-blade",
    page: "AJ:WoC, p. 46"
  },
  "chracian hunter": {
    url: "magic-item/chracian-hunter",
    page: "FoF, p. 180"
  },
  "circlet of atrazar": {
    url: "magic-item/circlet-of-atrazar",
    page: "AJ:HER, p. 47"
  },
  "cloak of feathers": {
    url: "magic-item/cloak-of-feathers",
    page: "LM, p. 19"
  },
  "cloak of isha": {
    url: "magic-item/cloak-of-isha",
    page: "AJ:WER, p. 35"
  },
  "cloak of mist & shadows": {
    url: "magic-item/cloak-of-mist-and-shadows",
    page: "VC, p. 26"
  },
  "cloak of po mei": {
    url: "magic-item/cloak-of-po-mei",
    page: "AJ:AoGC, p. 44"
  },
  "cloak of the dunes": {
    url: "magic-item/cloak-of-the-dunes",
    page: "RH, p. 152"
  },
  "cloak of tumbling leaves": {
    url: "magic-item/cloak-of-tumbling-leaves",
    page: "AJ:WER, p. 47"
  },
  "clockwork compass": {
    url: "magic-item/clockwork-compass",
    page: "AJ:DotSD, p. 48"
  },
  "cold-blooded banner": {
    url: "magic-item/cold-blooded-banner",
    page: "DE, p. 23"
  },
  "collar of khorne": {
    url: "magic-item/collar-of-khorne",
    page: "DoC, p. 28"
  },
  "collar of shapesh": {
    url: "magic-item/collar-of-shapesh",
    page: "RH, p. 151"
  },
  "conqueror's tapestry": {
    url: "magic-item/conquerors-tapestry",
    page: "FoF, p. 105"
  },
  "cornucopia of corpulence": {
    url: "magic-item/cornucopia-of-corpulence",
    page: "AJ:BB, p. 47"
  },
  "crimson armour of dargan": {
    url: "magic-item/crimson-armour-of-dargan",
    page: "RH, p. 79"
  },
  "crook & flail of radiance": {
    url: "magic-item/crook-and-flail-of-radiance",
    page: "RH, p. 150"
  },
  "crown of everlasting conquest": {
    url: "magic-item/crown-of-everlasting-conquest",
    page: "RH, p. 79"
  },
  "crown of horns beastmen": {
    url: "magic-item/crown-of-horns-beastmen",
    page: "RH, p. 111"
  },
  "crown of jade": {
    url: "magic-item/crown-of-jade",
    page: "AJ:AoGC, p. 43"
  },
  "crown of kings": {
    url: "magic-item/crown-of-kings",
    page: "RH, p. 151"
  },
  "crown of the damned": {
    url: "magic-item/crown-of-the-damned",
    page: "VC, p. 25"
  },
  "crude canopics": {
    url: "magic-item/crude-canopics",
    page: "AJ:TRoB, p. 48"
  },
  "crusader's clarion": {
    url: "magic-item/crusaders-clarion",
    page: "AJ:KoB, p. 48"
  },
  "crusader's lance": {
    url: "magic-item/crusaders-lance",
    page: "AJ:KoB, p. 46"
  },
  "crusader's tapestry": {
    url: "magic-item/crusaders-tapestry",
    page: "AJ:KoB, p. 47"
  },
  "crystal ball": { url: "magic-item/crystal-ball", page: "AJ:EoM, p. 48" },
  "crystal of kunlan": {
    url: "magic-item/crystal-of-kunlan",
    page: "AJ:AoGC, p. 43"
  },
  "cube of darkness": {
    url: "magic-item/cube-of-darkness",
    page: "LM, p. 19"
  },
  "cupped hands of the old ones": {
    url: "magic-item/cupped-hands-of-the-old-ones",
    page: "LM, p. 19"
  },
  "curse of the revenant": {
    url: "magic-item/curse-of-the-revenant",
    page: "VC, p. 23"
  },
  "curse-weaver wand": {
    url: "magic-item/curse-weaver-wand",
    page: "AJ:TKoK, p. 48"
  },
  "da akrit axe": {
    url: "magic-item/da-akrit-axe",
    page: "AJ:O&GT, p. 46"
  },
  "da angry ladz flag": {
    url: "magic-item/da-angry-ladz-flag",
    page: "AJ:O&GT, p. 47"
  },
  "da banner of butchery": {
    url: "magic-item/da-banner-of-butchery",
    page: "RH, p. 43"
  },
  "da banner of da nomadz": {
    url: "magic-item/da-banner-of-da-nomadz",
    page: "AJ:O&GT, p. 47"
  },
  "da boss' trophy rack": {
    url: "magic-item/da-boss-trophy-rack",
    page: "AJ:O&GT, p. 35"
  },
  "da choppiest choppa": {
    url: "magic-item/da-choppiest-choppa",
    page: "RH, p. 42"
  },
  "da hag's brew": {
    url: "magic-item/da-hags-brew",
    page: "AJ:O&GT, p. 48"
  },
  "da skull smasha": {
    url: "magic-item/da-skull-smasha",
    page: "AJ:O&GT, p. 35"
  },
  "da spider banner": {
    url: "magic-item/da-spider-banner",
    page: "AJ:O&GT, p. 47"
  },
  "da thinkin' orc's 'at": {
    url: "magic-item/da-thinkin-orcs-at",
    page: "AJ:O&GT, p. 48"
  },
  "daemon flask": { url: "magic-item/daemon-flask", page: "CD, p. 19" },
  "daemon heart": { url: "magic-item/daemon-heart", page: "AJ:BB, p. 48" },
  "daemon-blooded steed": {
    url: "magic-item/daemon-blooded-steed",
    page: "AJ:TMoC, p. 48"
  },
  "daemon-flesh": { url: "magic-item/daemon-flesh", page: "RH, p. 77" },
  "daemon-forged barding": {
    url: "magic-item/daemon-forged-barding",
    page: "AJ:WoC, p. 48"
  },
  "daemon-slayer scars": {
    url: "magic-item/daemon-slayer-scars",
    page: "OK, p. 23"
  },
  "daemonic familiar": {
    url: "magic-item/daemonic-familiar",
    page: "CD, p. 19"
  },
  "daemonic platemail": {
    url: "magic-item/daemonic-platemail",
    page: "AJ:WoC, p. 47"
  },
  "daemonic robes": {
    url: "magic-item/daemonic-robes",
    page: "DoC, p. 27"
  },
  daemonsword: { url: "magic-item/daemonsword", page: "RH, p. 78" },
  "dagger of malice": {
    url: "magic-item/dagger-of-malice",
    page: "CD, p. 17"
  },
  "dagger of the dark pantheon": {
    url: "magic-item/dagger-of-the-dark-pantheon",
    page: "AJ:WoC, p. 46"
  },
  "daith's reaper": {
    url: "magic-item/daiths-reaper",
    page: "AJ:WER, p. 46"
  },
  "dark acolyte": { url: "magic-item/dark-acolyte", page: "VC, p. 23" },
  "dark heart": { url: "magic-item/dark-heart", page: "RH, p. 113" },
  "dark hearts": { url: "magic-item/dark-hearts", page: "AJ:TRoW, p. 41" },
  "dark majesty": { url: "magic-item/dark-majesty", page: "RH, p. 77" },
  "dark maul": { url: "magic-item/dark-maul", page: "CD, p. 17" },
  dawnstone: { url: "magic-item/dawnstone", page: "RB, p. 341" },
  "dead 'ard armour": {
    url: "magic-item/dead-ard-armour",
    page: "AJ:O&GT, p. 47"
  },
  "death globe": { url: "magic-item/death-globe", page: "SK, p. 20" },
  "death mask of kharnutt": {
    url: "magic-item/death-mask-of-kharnutt",
    page: "RH, p. 152"
  },
  deathcheater: { url: "magic-item/deathcheater", page: "OK, p. 20" },
  "deepwood sphere": {
    url: "magic-item/deepwood-sphere",
    page: "FoF, p. 144"
  },
  "destroyer of eternities": {
    url: "magic-item/destroyer-of-eternities",
    page: "RH, p. 150"
  },
  "diabolic splendour": {
    url: "magic-item/diabolic-splendour",
    page: "RH, p. 77"
  },
  "diadem of power": {
    url: "magic-item/diadem-of-power",
    page: "AJ:KoB, p. 48"
  },
  "diestro's blade": { url: "magic-item/diestros-blade" },
  "dispel scroll": { url: "magic-item/dispel-scroll", page: "RB, p. 343" },
  "doom totem": { url: "magic-item/doom-totem", page: "RH, p. 79" },
  "dragon bow": { url: "magic-item/dragon-bow", page: "FoF, p. 74" },
  "dragon helm": { url: "magic-item/dragon-helm", page: "FoF, p. 182" },
  "dragon slaying sword": {
    url: "magic-item/dragon-slaying-sword",
    page: "RB, p. 338"
  },
  "dragon's eye banner": {
    url: "magic-item/dragons-eye-banner",
    page: "AJ:AoGC, p. 43"
  },
  dragonblade: { url: "magic-item/dragonblade", page: "RoR PUDC, p. 1" },
  "dragonhide banner": {
    url: "magic-item/dragonhide-banner",
    page: "OK, p. 22"
  },
  "dragonhide cloak": {
    url: "magic-item/dragonhide-cloak",
    page: "AJ:KoB, p. 39"
  },
  "drakenhof banner": {
    url: "magic-item/drakenhof-banner",
    page: "VC, p. 25"
  },
  dreadlance: { url: "magic-item/dreadlance", page: "VC, p. 24" },
  "duellist's blades": {
    url: "magic-item/duellists-blades",
    page: "RB, p. 338"
  },
  "dwarf hide banner": {
    url: "magic-item/dwarf-hide-banner",
    page: "SK, p. 21"
  },
  "earthing rod": { url: "magic-item/earthing-rod", page: "RB, p. 343" },
  "effigy of mork": {
    url: "magic-item/effigy-of-mork",
    page: "AJ:O&GT, p. 47"
  },
  "elixir of power": {
    url: "magic-item/elixir-of-power",
    page: "AJ:TMoC, p. 48"
  },
  "enchanted almanack": {
    url: "magic-item/enchanted-almanack",
    page: "BMGC, p. 48"
  },
  "enchanted rune": { url: "magic-item/enchanted-rune" },
  "enchanted shield": {
    url: "magic-item/enchanted-shield",
    page: "RB, p. 340"
  },
  "enchanting aura": {
    url: "magic-item/enchanting-aura",
    page: "RH, p. 77"
  },
  "enhanced reflexes": {
    url: "magic-item/enhanced-reflexes",
    page: "AJ:TRoW, p. 41"
  },
  "enkhil's kanopi": {
    url: "magic-item/enkhils-kanopi",
    page: "RH, p. 152"
  },
  "enrapturing gaze": {
    url: "magic-item/enrapturing-gaze",
    page: "DoC, p. 30"
  },
  "errantry banner": {
    url: "magic-item/errantry-banner",
    page: "FoF, p. 105"
  },
  "eternal kindred": {
    url: "magic-item/eternal-kindred",
    page: "AJ:WER, p. 43"
  },
  "executioner's axe": {
    url: "magic-item/executioners-axe",
    page: "DE, p. 22"
  },
  "extra arm": { url: "magic-item/extra-arm", page: "RH, p. 77" },
  "falcon-horn of fredemund": {
    url: "magic-item/falcon-horn-of-fredemund",
    page: "FoF, p. 106"
  },
  "feedback scroll": {
    url: "magic-item/feedback-scroll",
    page: "RB, p. 343"
  },
  "filth mace": { url: "magic-item/filth-mace", page: "RH, p. 78" },
  "fistful of laurels": {
    url: "magic-item/fistful-of-laurels",
    page: "OK, p. 23"
  },
  "flail of skulls": {
    url: "magic-item/flail-of-skulls",
    page: "RH, p. 150"
  },
  "flail of wrecks": {
    url: "magic-item/flail-of-wrecks",
    page: "AJ:TMoC, p. 46"
  },
  "flamestrike wand": {
    url: "magic-item/flamestrike-wand",
    page: "AJ:KoB, p. 48"
  },
  "flying carpet": { url: "magic-item/flying-carpet", page: "RB, p. 342" },
  "flying horror": { url: "magic-item/flying-horror", page: "VC, p. 23" },
  "focus familiar": { url: "magic-item/focus-familiar", page: "DE, p. 24" },
  "foe bane": { url: "magic-item/foe-bane", page: "FoF, p. 181" },
  foebreaker: { url: "magic-item/foebreaker", page: "AJ:KoB, p. 46" },
  "frontier axe": { url: "magic-item/frontier-axe", page: "AJ:KoB, p. 46" },
  frostblade: { url: "magic-item/frostblade", page: "VC, p. 24" },
  "full plate chaos armour": {
    url: "magic-item/full-plate-chaos-armour",
    page: "AJ:BB, p. 47"
  },
  "fungus wine": { url: "magic-item/fungus-wine", page: "RH, p. 44" },
  "gauntlet of the duel": {
    url: "magic-item/gauntlet-of-the-duel",
    page: "FoF, p. 106"
  },
  "gem of courage": {
    url: "magic-item/gem-of-courage",
    page: "AJ:HER, p. 48"
  },
  "giant blade": { url: "magic-item/giant-blade", page: "RB, p. 339" },
  giantbreaker: { url: "magic-item/giantbreaker", page: "OK, p. 20" },
  "gilded cuirass": {
    url: "magic-item/gilded-cuirass",
    page: "FoF, p. 105"
  },
  "glamour weave kindred": {
    url: "magic-item/glamour-weave-kindred",
    page: "AJ:WER, p. 43"
  },
  glamourweave: { url: "magic-item/glamourweave", page: "FoF, p. 143" },
  "glittering scales": {
    url: "magic-item/glittering-scales",
    page: "RB, p. 340"
  },
  "glittering wotnots": {
    url: "magic-item/glittering-wotnots",
    page: "RH, p. 44"
  },
  "glowy green amulet": {
    url: "magic-item/glowy-green-amulet",
    page: "RH, p. 43"
  },
  "glyph necklace": { url: "magic-item/glyph-necklace", page: "LM, p. 18" },
  "gnarled hide": { url: "magic-item/gnarled-hide", page: "RH, p. 111" },
  "golden lion": { url: "magic-item/golden-lion", page: "AJ:DotSD, p. 48" },
  goretooth: { url: "magic-item/goretooth", page: "AJ:BB, p. 48" },
  "gouge-tusks": { url: "magic-item/gouge-tusks", page: "RH, p. 111" },
  "grail pendant": {
    url: "magic-item/grail-pendant",
    page: "AJ:KoB, p. 47"
  },
  "grand banner of superiority": {
    url: "magic-item/grand-banner-of-superiority",
    page: "SK, p. 21"
  },
  "great standard of sundering": {
    url: "magic-item/great-standard-of-sundering",
    page: "DoC, p. 28"
  },
  "griffon standard": {
    url: "magic-item/griffon-standard",
    page: "FoF, p. 75"
  },
  "grim verdict": {
    url: "magic-item/grim-verdict",
    page: "AJ:TMoC, p. 46"
  },
  "grimoire of ogvold": {
    url: "magic-item/grimoire-of-ogvold",
    page: "AJ:WoC, p. 48"
  },
  "grisly trophy rack": {
    url: "magic-item/grisly-trophy-rack",
    page: "AJ:O&GT, p. 48"
  },
  "gromril great helm": {
    url: "magic-item/gromril-great-helm",
    page: "FoF, p. 105"
  },
  "grudge rune": { url: "magic-item/grudge-rune", page: "FoF, p. 34" },
  "grudge-settler": { url: "magic-item/grudge-settler" },
  "grut's sickle": { url: "magic-item/gruts-sickle", page: "OK, p. 23" },
  "guardian feng shi bo": {
    url: "magic-item/guardian-feng-shi-bo",
    page: "AJ:AoGC, p. 44"
  },
  "guff's windy banner": {
    url: "magic-item/guffs-windy-banner",
    page: "RH, p. 43"
  },
  "gut maw": { url: "magic-item/gut-maw", page: "OK, p. 22" },
  "hagtree fetish": {
    url: "magic-item/hagtree-fetish",
    page: "RH, p. 114"
  },
  "hail of doom arrow": {
    url: "magic-item/hail-of-doom-arrow",
    page: "FoF, p. 144"
  },
  "halfling cookbook": {
    url: "magic-item/halfling-cookbook",
    page: "OK, p. 23"
  },
  "hammer of righteousness": {
    url: "magic-item/hammer-of-righteousness",
    page: "AJ:EoM, p. 46"
  },
  "hand of dust": { url: "magic-item/hand-of-dust", page: "VC, p. 26" },
  "harrowing scrutiny": {
    url: "magic-item/harrowing-scrutiny",
    page: "LM, p. 16"
  },
  "hawk's talon": { url: "magic-item/hawks-talon", page: "AJ:WER, p. 35" },
  "headsman's axe": { url: "magic-item/headsmans-axe", page: "RB, p. 338" },
  "healing potion": {
    url: "magic-item/healing-potion",
    page: "RB, p. 342"
  },
  "heart of the wilds": {
    url: "magic-item/heart-of-the-wilds",
    page: "AJ:KoB, p. 48"
  },
  "heartwood lance": {
    url: "magic-item/heartwood-lance",
    page: "FoF, p. 104"
  },
  "heartwood pendant": {
    url: "magic-item/heartwood-pendant",
    page: "AJ:WER, p. 48"
  },
  "heavy chaos armour": {
    url: "magic-item/heavy-chaos-armour",
    page: "AJ:BB, p. 47"
  },
  "hell-forged axe": {
    url: "magic-item/hell-forged-axe",
    page: "AJ:TRoW, p. 46"
  },
  hellheart: { url: "magic-item/hellheart", page: "OK, p. 23" },
  hellshard: { url: "magic-item/hellshard", page: "CD, p. 18" },
  "helm of commandment": {
    url: "magic-item/helm-of-commandment",
    page: "VC, p. 26"
  },
  "helm of courage": {
    url: "magic-item/helm-of-courage",
    page: "BMGC, p. 47"
  },
  "helm of many eyes": {
    url: "magic-item/helm-of-many-eyes",
    page: "RH, p. 80"
  },
  "helm of the hunt": {
    url: "magic-item/helm-of-the-hunt",
    page: "FoF, p. 143"
  },
  helmcutter: { url: "magic-item/helmcutter", page: "AJ:TRoB, p. 46" },
  "hide of the cold ones": {
    url: "magic-item/hide-of-the-cold-ones",
    page: "LM, p. 18"
  },
  "hieratic jar": { url: "magic-item/hieratic-jar", page: "RH, p. 152" },
  "higher state of mind": {
    url: "magic-item/higher-state-of-mind",
    page: "LM, p. 16"
  },
  "horn of the first beast": {
    url: "magic-item/horn-of-the-first-beast",
    page: "RH, p. 114"
  },
  "horn of the great hunt": {
    url: "magic-item/horn-of-the-great-hunt",
    page: "AJ:BB, p. 48"
  },
  "horn of the wild hunt": {
    url: "magic-item/horn-of-the-wild-hunt",
    page: "AJ:WER, p. 35"
  },
  "horned one": { url: "magic-item/horned-one", page: "LM, p. 19" },
  "hunt master's pride": {
    url: "magic-item/hunt-masters-pride",
    page: "AJ:WER, p. 46"
  },
  "hunter's scorn": {
    url: "magic-item/hunters-scorn",
    page: "AJ:TMoC, p. 46"
  },
  "hunter's spear": { url: "magic-item/hunters-spear", page: "RH, p. 112" },
  "hydra's tooth": { url: "magic-item/hydras-tooth", page: "DE, p. 24" },
  "icon of darkness": {
    url: "magic-item/icon-of-darkness",
    page: "AJ:WoC, p. 47"
  },
  "icon of endless war": {
    url: "magic-item/icon-of-endless-war",
    page: "DoC, p. 28"
  },
  "icon of eternal virulence": {
    url: "magic-item/icon-of-eternal-virulence",
    page: "DoC, p. 29"
  },
  "icon of fortitude": {
    url: "magic-item/icon-of-fortitude",
    page: "AJ:TRoW, p. 47"
  },
  "icon of heavenly fury": {
    url: "magic-item/icon-of-heavenly-fury",
    page: "AJ:AoGC, p. 43"
  },
  "icon of morr": { url: "magic-item/icon-of-morr", page: "AJ:EoM, p. 47" },
  "icon of rakaph": {
    url: "magic-item/icon-of-rakaph",
    page: "RH, p. 151"
  },
  "icon of rulership": {
    url: "magic-item/icon-of-rulership",
    page: "RH, p. 152"
  },
  "icon of sorcery": {
    url: "magic-item/icon-of-sorcery",
    page: "DoC, p. 31"
  },
  "icon of the sacred eye": {
    url: "magic-item/icon-of-the-sacred-eye",
    page: "RH, p. 151"
  },
  "idol of gork": {
    url: "magic-item/idol-of-gork",
    page: "AJ:O&GT, p. 48"
  },
  "idol of mork": { url: "magic-item/idol-of-mork", page: "RH, p. 44" },
  "imperial banner": {
    url: "magic-item/imperial-banner",
    page: "FoF, p. 75"
  },
  "infernal enrapturess": {
    url: "magic-item/infernal-enrapturess",
    page: "DoC, p. 30"
  },
  "infernal familiar": {
    url: "magic-item/infernal-familiar",
    page: "AJ:TMoC, p. 48"
  },
  "infernal puppet": {
    url: "magic-item/infernal-puppet",
    page: "RH, p. 80"
  },
  "iridescent corona": {
    url: "magic-item/iridescent-corona",
    page: "DoC, p. 31"
  },
  "iron-rimmed shield": {
    url: "magic-item/iron-rimmed-shield",
    page: "BMGC, p. 47"
  },
  "ironhide talisman": {
    url: "magic-item/ironhide-talisman",
    page: "AJ:TRoW, p. 47"
  },
  "ironspike shield": {
    url: "magic-item/ironspike-shield",
    page: "AJ:KoB, p. 47"
  },
  "itxi grub": { url: "magic-item/itxi-grub", page: "LM, p. 19" },
  "jade amulet": { url: "magic-item/jade-amulet", page: "FoF, p. 75" },
  "jade armour of beichai": {
    url: "magic-item/jade-armour-of-beichai",
    page: "AJ:DotSD, p. 47"
  },
  "jade blade of the great fleet": {
    url: "magic-item/jade-blade-of-the-great-fleet",
    page: "AJ:AoGC, p. 42"
  },
  "jade lion": { url: "magic-item/jade-lion", page: "OK, p. 23" },
  "jagged dagger": { url: "magic-item/jagged-dagger", page: "RH, p. 114" },
  "jaguar standard": {
    url: "magic-item/jaguar-standard",
    page: "LM, p. 18"
  },
  judgement: { url: "magic-item/judgement", page: "AJ:EoM, p. 37" },
  kineater: { url: "magic-item/kineater", page: "OK, p. 20" },
  "laurels of victory": {
    url: "magic-item/laurels-of-victory",
    page: "FoF, p. 76"
  },
  "learned feng shi bo": {
    url: "magic-item/learned-feng-shi-bo",
    page: "AJ:AoGC, p. 44"
  },
  "levitating shield": {
    url: "magic-item/levitating-shield",
    page: "AJ:TRoW, p. 47"
  },
  lifetaker: { url: "magic-item/lifetaker", page: "DE, p. 22" },
  "lion standard": { url: "magic-item/lion-standard", page: "FoF, p. 182" },
  longstrider: { url: "magic-item/longstrider", page: "OK, p. 20" },
  longstriders: {
    url: "magic-item/longstriders",
    page: "AJ:TRoW, p. 41"
  },
  "lord of the night": {
    url: "magic-item/lord-of-the-night",
    page: "VC, p. 23"
  },
  "lore familiar": { url: "magic-item/lore-familiar", page: "RB, p. 343" },
  loremaster: { url: "magic-item/loremaster", page: "FoF, p. 179" },
  luckstone: { url: "magic-item/luckstone", page: "RB, p. 341" },
  "lucky heirloom": {
    url: "magic-item/lucky-heirloom",
    page: "AJ:KoB, p. 47"
  },
  "mace of helsturm": {
    url: "magic-item/mace-of-helsturm",
    page: "FoF, p. 74"
  },
  "manbane standard": {
    url: "magic-item/manbane-standard",
    page: "RH, p. 113"
  },
  mangelder: { url: "magic-item/mangelder", page: "RH, p. 112" },
  mansmasher: { url: "magic-item/mansmasher", page: "AJ:BB, p. 37" },
  "mantle of drifting shadow": {
    url: "magic-item/mantle-of-drifting-shadow",
    page: "AJ:TMoC, p. 47"
  },
  "mantle of rebirth": {
    url: "magic-item/mantle-of-rebirth",
    page: "AJ:WER, p. 47"
  },
  "mantle of stone": {
    url: "magic-item/mantle-of-stone",
    page: "CD, p. 18"
  },
  "mantle of the damsel elena": {
    url: "magic-item/mantle-of-the-damsel-elena",
    page: "FoF, p. 105"
  },
  "many arms": { url: "magic-item/many-arms", page: "DoC, p. 27" },
  "many-limbed fiend": {
    url: "magic-item/many-limbed-fiend",
    page: "RH, p. 111"
  },
  "martog's best basha": {
    url: "magic-item/martogs-best-basha",
    page: "AJ:O&GT, p. 46"
  },
  "master of mortals": {
    url: "magic-item/master-of-mortals",
    page: "RH, p. 77"
  },
  "master of the black arts": {
    url: "magic-item/master-of-the-black-arts",
    page: "VC, p. 23"
  },
  "master rune of adamant": {
    url: "magic-item/master-rune-of-adamant",
    page: "FoF, p. 35"
  },
  "master rune of alaric the mad": {
    url: "magic-item/master-rune-of-alaric-the-mad",
    page: "FoF, p. 33"
  },
  "master rune of balance": {
    url: "magic-item/master-rune-of-balance",
    page: "FoF, p. 36"
  },
  "master rune of breaking": {
    url: "magic-item/master-rune-of-breaking",
    page: "FoF, p. 33"
  },
  "master rune of bursting flame": {
    url: "magic-item/master-rune-of-bursting-flame"
  },
  "master rune of calm": {
    url: "magic-item/master-rune-of-calm",
    page: "FoF, p. 36"
  },
  "master rune of disguise": {
    url: "magic-item/master-rune-of-disguise",
    page: "FoF, p. 38"
  },
  "master rune of dragon slaying": {
    url: "magic-item/master-rune-of-dragon-slaying",
    page: "FoF, p. 33"
  },
  "master rune of flight": {
    url: "magic-item/master-rune-of-flight",
    page: "FoF, p. 33"
  },
  "master rune of gromril": {
    url: "magic-item/master-rune-of-gromril",
    page: "FoF, p. 35"
  },
  "master rune of grungni": {
    url: "magic-item/master-rune-of-grungni",
    page: "FoF, p. 37"
  },
  "master rune of hesitation": {
    url: "magic-item/master-rune-of-hesitation",
    page: "FoF, p. 37"
  },
  "master rune of immolation": {
    url: "magic-item/master-rune-of-immolation",
    page: "FoF, p. 38"
  },
  "master rune of piercing": { url: "magic-item/master-rune-of-piercing" },
  "master rune of skalf blackhammer": {
    url: "magic-item/master-rune-of-skalf-blackhammer",
    page: "FoF, p. 33"
  },
  "master rune of slaying": { url: "magic-item/master-rune-of-slaying" },
  "master rune of smiting": {
    url: "magic-item/master-rune-of-smiting",
    page: "FoF, p. 33"
  },
  "master rune of spite": {
    url: "magic-item/master-rune-of-spite",
    page: "FoF, p. 36"
  },
  "master rune of stromni redbeard": {
    url: "magic-item/master-rune-of-stromni-redbeard",
    page: "FoF, p. 37"
  },
  "master rune of swiftness": {
    url: "magic-item/master-rune-of-swiftness",
    page: "FoF, p. 33"
  },
  "mastodon armour": {
    url: "magic-item/mastodon-armour",
    page: "OK, p. 22"
  },
  "mathlann's ire": {
    url: "magic-item/mathlanns-ire",
    page: "AJ:HER, p. 37"
  },
  "maw shard": { url: "magic-item/maw-shard", page: "AJ:AoGC, p. 44" },
  mawseeker: { url: "magic-item/mawseeker", page: "OK, p. 20" },
  "merciw's locus": {
    url: "magic-item/merciws-locus",
    page: "FoF, p. 143"
  },
  "meteor hammer": {
    url: "magic-item/meteor-hammer",
    page: "AJ:TRoW, p. 46"
  },
  "might of khorne": {
    url: "magic-item/might-of-khorne",
    page: "DoC, p. 28"
  },
  "mighty serpent's scalemail": {
    url: "magic-item/mighty-serpents-scalemail",
    page: "AJ:WoC, p. 47"
  },
  "mirage banner": { url: "magic-item/mirage-banner", page: "RH, p. 151" },
  "monster hunter's tapestry": {
    url: "magic-item/monster-hunters-tapestry",
    page: "AJ:TRoW, p. 47"
  },
  "moonstone of the hidden ways": {
    url: "magic-item/moonstone-of-the-hidden-ways",
    page: "AJ:WER, p. 48"
  },
  "morithein's magnifier": {
    url: "magic-item/moritheins-magnifier",
    page: "AJ:TRoB, p. 48"
  },
  "morning star of fracasse": {
    url: "magic-item/morning-star-of-fracasse",
    page: "FoF, p. 104"
  },
  mountaineater: { url: "magic-item/mountaineater", page: "OK, p. 20" },
  "muscular monstrosity": {
    url: "magic-item/muscular-monstrosity",
    page: "RH, p. 111"
  },
  "necklace of blessed teef": {
    url: "magic-item/necklace-of-blessed-teef",
    page: "AJ:O&GT, p. 48"
  },
  "null stone": { url: "magic-item/null-stone", page: "FoF, p. 183" },
  "nurgling infestation": {
    url: "magic-item/nurgling-infestation",
    page: "DoC, p. 29"
  },
  "oaken stave": { url: "magic-item/oaken-stave", page: "FoF, p. 144" },
  "obsidian dread-glaive": {
    url: "magic-item/obsidian-dread-glaive",
    page: "AJ:WoC, p. 46"
  },
  "obsidian lodestone": {
    url: "magic-item/obsidian-lodestone",
    page: "RB, p. 341"
  },
  "obsidian vambraces": {
    url: "magic-item/obsidian-vambraces",
    page: "CD, p. 19"
  },
  "ogre blade": { url: "magic-item/ogre-blade", page: "RB, p. 338" },
  "opal amulet": { url: "magic-item/opal-amulet", page: "FoF, p. 182" },
  "orb of midsummer": {
    url: "magic-item/orb-of-midsummer",
    page: "AJ:WER, p. 48"
  },
  "orb of ptra": { url: "magic-item/orb-of-ptra", page: "AJ:TKoK, p. 48" },
  "order of the blazing sun": {
    url: "magic-item/order-of-the-blazing-sun",
    page: "AJ:EoM, p. 45"
  },
  "order of the fiery heart": {
    url: "magic-item/order-of-the-fiery-heart",
    page: "AJ:EoM, p. 45"
  },
  "order of the knights of morr": {
    url: "magic-item/order-of-the-knights-of-morr",
    page: "AJ:EoM, p. 45"
  },
  "order of the knights panther": {
    url: "magic-item/order-of-the-knights-panther",
    page: "AJ:EoM, p. 45"
  },
  "order of the white wolf": {
    url: "magic-item/order-of-the-white-wolf",
    page: "AJ:EoM, p. 45"
  },
  "orion's favour": {
    url: "magic-item/orions-favour",
    page: "AJ:WER, p. 47"
  },
  "overseer's sigil": {
    url: "magic-item/overseers-sigil",
    page: "CD, p. 18"
  },
  "padded hauberk": {
    url: "magic-item/padded-hauberk",
    page: "BMGC, p. 47"
  },
  "paymaster's coin": {
    url: "magic-item/paymasters-coin",
    page: "RB, p. 341"
  },
  "pearl daggers": {
    url: "magic-item/pearl-daggers",
    page: "AJ:EoM, p. 46"
  },
  "pearl of infinite bleakness": {
    url: "magic-item/pearl-of-infinite-bleakness",
    page: "DE, p. 23"
  },
  "pelt of midnight": {
    url: "magic-item/pelt-of-midnight",
    page: "RH, p. 111"
  },
  "pelt of the dark young": {
    url: "magic-item/pelt-of-the-dark-young",
    page: "RH, p. 113"
  },
  "pendant of damnation": {
    url: "magic-item/pendant-of-damnation",
    page: "RH, p. 80"
  },
  "pendant of khaeleth": {
    url: "magic-item/pendant-of-khaeleth",
    page: "DE, p. 23"
  },
  "periapt of soul exchange": {
    url: "magic-item/periapt-of-soul-exchange",
    page: "AJ:TMoC, p. 47"
  },
  "phakth's blades of justice": {
    url: "magic-item/phakths-blades-of-justice",
    page: "AJ:TKoK, p. 46"
  },
  "phâzerakt's kanopi": {
    url: "magic-item/phazerakts-kanopi",
    page: "AJ:TKoK, p. 48"
  },
  "piranha blade": { url: "magic-item/piranha-blade", page: "LM, p. 17" },
  "poisonous slime": {
    url: "magic-item/poisonous-slime",
    page: "RH, p. 77"
  },
  "porko's pigstikka": {
    url: "magic-item/porkos-pigstikka",
    page: "RH, p. 42"
  },
  "potion of fervour": {
    url: "magic-item/potion-of-fervour",
    page: "AJ:TRoW, p. 48"
  },
  "potion of foolhardiness": {
    url: "magic-item/potion-of-foolhardiness",
    page: "RB, p. 342"
  },
  "potion of speed": {
    url: "magic-item/potion-of-speed",
    page: "RB, p. 342"
  },
  "potion of strength": {
    url: "magic-item/potion-of-strength",
    page: "RB, p. 342"
  },
  "potion of toughness": {
    url: "magic-item/potion-of-toughness",
    page: "RB, p. 342"
  },
  "power scroll": { url: "magic-item/power-scroll", page: "RB, p. 343" },
  "power vortex": { url: "magic-item/power-vortex", page: "DoC, p. 31" },
  "prayer icon of quenelles": {
    url: "magic-item/prayer-icon-of-quenelles",
    page: "FoF, p. 106"
  },
  "primeval club": { url: "magic-item/primeval-club", page: "RH, p. 112" },
  "prophetic foresight": {
    url: "magic-item/prophetic-foresight",
    page: "AJ:TRoW, p. 41"
  },
  "pure of heart": { url: "magic-item/pure-of-heart", page: "FoF, p. 180" },
  "railarian's mantle": {
    url: "magic-item/railarians-mantle",
    page: "FoF, p. 143"
  },
  "rampaging banner": {
    url: "magic-item/rampaging-banner",
    page: "RB, p. 341"
  },
  "rapturous standard": {
    url: "magic-item/rapturous-standard",
    page: "DoC, p. 30"
  },
  "razor standard": {
    url: "magic-item/razor-standard",
    page: "RB, p. 341"
  },
  "reaver bow": { url: "magic-item/reaver-bow", page: "FoF, p. 181" },
  "relic of the desert sun": {
    url: "magic-item/relic-of-the-desert-sun",
    page: "AJ:TKoK, p. 47"
  },
  "ring of doom": {
    url: "magic-item/ring-of-doom",
    page: "AJ:TMoC, p. 48"
  },
  "ring of fortune": {
    url: "magic-item/ring-of-fortune",
    page: "AJ:EoM, p. 48"
  },
  "ring of fury": { url: "magic-item/ring-of-fury", page: "AJ:HER, p. 48" },
  "ring of jet": { url: "magic-item/ring-of-jet", page: "AJ:DotSD, p. 48" },
  "ring of taal": { url: "magic-item/ring-of-taal", page: "AJ:EoM, p. 48" },
  "robes of phakth": {
    url: "magic-item/robes-of-phakth",
    page: "AJ:TRoB, p. 48"
  },
  "rod of might": {
    url: "magic-item/rod-of-might",
    page: "AJ:TMoC, p. 48"
  },
  "rod of the damned": {
    url: "magic-item/rod-of-the-damned",
    page: "AJ:WoC, p. 48"
  },
  "rotten icon": { url: "magic-item/rotten-icon", page: "DoC, p. 29" },
  "royal mantle": {
    url: "magic-item/royal-mantle",
    page: "AJ:TKoK, p. 47"
  },
  "royal standard of settra": {
    url: "magic-item/royal-standard-of-settra",
    page: "AJ:TKoK, p. 47"
  },
  "ruby ring of ruin": {
    url: "magic-item/ruby-ring-of-ruin",
    page: "RB, p. 342"
  },
  "rune maw": { url: "magic-item/rune-maw", page: "OK, p. 22" },
  "rune of accuracy": { url: "magic-item/rune-of-accuracy" },
  "rune of banishment": {
    url: "magic-item/rune-of-banishment",
    page: "FoF, p. 34"
  },
  "rune of battle": {
    url: "magic-item/rune-of-battle",
    page: "FoF, p. 37"
  },
  "rune of blazing fury": { url: "magic-item/rune-of-blazing-fury" },
  "rune of burning": {
    url: "magic-item/rune-of-burning",
    page: "FoF, p. 38"
  },
  "rune of cleaving": {
    url: "magic-item/rune-of-cleaving",
    page: "FoF, p. 34"
  },
  "rune of concussive force": { url: "magic-item/rune-of-concussive-force" },
  "rune of confusion": {
    url: "magic-item/rune-of-confusion",
    page: "FoF, p. 37"
  },
  "rune of courage": {
    url: "magic-item/rune-of-courage",
    page: "FoF, p. 37"
  },
  "rune of endless battle": { url: "magic-item/rune-of-endless-battle" },
  "rune of fear": { url: "magic-item/rune-of-fear", page: "FoF, p. 37" },
  "rune of fire": { url: "magic-item/rune-of-fire", page: "FoF, p. 34" },
  "rune of forging": {
    url: "magic-item/rune-of-forging",
    page: "FoF, p. 38"
  },
  "rune of fortitude": {
    url: "magic-item/rune-of-fortitude",
    page: "FoF, p. 35"
  },
  "rune of fury": { url: "magic-item/rune-of-fury", page: "FoF, p. 34" },
  "rune of grit": { url: "magic-item/rune-of-grit" },
  "rune of iron": { url: "magic-item/rune-of-iron", page: "FoF, p. 35" },
  "rune of luck": { url: "magic-item/rune-of-luck", page: "FoF, p. 36" },
  "rune of might": { url: "magic-item/rune-of-might", page: "FoF, p. 34" },
  "rune of molten steel": { url: "magic-item/rune-of-molten-steel" },
  "rune of parrying": {
    url: "magic-item/rune-of-parrying",
    page: "FoF, p. 34"
  },
  "rune of passage": {
    url: "magic-item/rune-of-passage",
    page: "FoF, p. 36"
  },
  "rune of preservation": {
    url: "magic-item/rune-of-preservation",
    page: "FoF, p. 35"
  },
  "rune of rapid fire": { url: "magic-item/rune-of-rapid-fire" },
  "rune of reloading": {
    url: "magic-item/rune-of-reloading",
    page: "FoF, p. 38"
  },
  "rune of shielding": {
    url: "magic-item/rune-of-shielding",
    page: "FoF, p. 35"
  },
  "rune of skewering": {
    url: "magic-item/rune-of-skewering",
    page: "FoF, p. 38"
  },
  "rune of speed": { url: "magic-item/rune-of-speed", page: "FoF, p. 34" },
  "rune of spellbreaking": {
    url: "magic-item/rune-of-spellbreaking",
    page: "FoF, p. 36"
  },
  "rune of stone": { url: "magic-item/rune-of-stone", page: "FoF, p. 35" },
  "rune of striking": {
    url: "magic-item/rune-of-striking",
    page: "FoF, p. 34"
  },
  "rune of the beast ascendant": {
    url: "magic-item/rune-of-the-beast-ascendant",
    page: "RH, p. 111"
  },
  "rune of the dauntless": { url: "magic-item/rune-of-the-dauntless" },
  "rune of the dishonoured": { url: "magic-item/rune-of-the-dishonoured" },
  "rune of the furnace": {
    url: "magic-item/rune-of-the-furnace",
    page: "FoF, p. 36"
  },
  "rune of the hateful": { url: "magic-item/rune-of-the-hateful" },
  "rune of the reckless": { url: "magic-item/rune-of-the-reckless" },
  "rune of the true beast": {
    url: "magic-item/rune-of-the-true-beast",
    page: "RH, p. 113"
  },
  "rune of warding": {
    url: "magic-item/rune-of-warding",
    page: "FoF, p. 36"
  },
  "rune of wrath": { url: "magic-item/rune-of-wrath" },
  runefang: { url: "magic-item/runefang", page: "FoF, p. 74" },
  "sacrament of the lady": {
    url: "magic-item/sacrament-of-the-lady",
    page: "FoF, p. 106"
  },
  "sacred incense": {
    url: "magic-item/sacred-incense",
    page: "AJ:HER, p. 47"
  },
  "scale of false promise": {
    url: "magic-item/scale-of-false-promise",
    page: "AJ:TMoC, p. 47"
  },
  "scarab brooch": { url: "magic-item/scarab-brooch", page: "RH, p. 152" },
  "sceptre of de noirot": {
    url: "magic-item/sceptre-of-de-noirot",
    page: "VC, p. 26"
  },
  "sceptre of power": {
    url: "magic-item/sceptre-of-power",
    page: "AJ:WoC, p. 48"
  },
  "scimitar of skultar": {
    url: "magic-item/scimitar-of-skultar",
    page: "AJ:BB, p. 46"
  },
  "scimitar of the sun resplendent": {
    url: "magic-item/scimitar-of-the-sun-resplendent",
    page: "LM, p. 17"
  },
  "scourge of the burdened": {
    url: "magic-item/scourge-of-the-burdened",
    page: "AJ:BB, p. 48"
  },
  "scout kindred": {
    url: "magic-item/scout-kindred",
    page: "AJ:WER, p. 43"
  },
  "scroll of awakening": {
    url: "magic-item/scroll-of-awakening",
    page: "AJ:TWoSF, p. 33"
  },
  "scroll of binding": {
    url: "magic-item/scroll-of-binding",
    page: "CD, p. 19"
  },
  "scroll of deathly whispers": {
    url: "magic-item/scroll-of-deathly-whispers",
    page: "BMGC, p. 48"
  },
  "scroll of disruption": {
    url: "magic-item/scroll-of-disruption",
    page: "AJ:TRoW, p. 48"
  },
  "scroll of fiery convocation": {
    url: "magic-item/scroll-of-fiery-convocation",
    page: "BMGC, p. 48"
  },
  "scroll of invocation": {
    url: "magic-item/scroll-of-invocation",
    page: "AJ:TMoC, p. 48"
  },
  "scroll of obfuscation": {
    url: "magic-item/scroll-of-obfuscation",
    page: "BMGC, p. 48"
  },
  "scroll of righteous smiting": {
    url: "magic-item/scroll-of-righteous-smiting",
    page: "AJ:TWoSF, p. 33"
  },
  "scroll of summoning": {
    url: "magic-item/scroll-of-summoning",
    page: "AJ:TWoSF, p. 33"
  },
  "scroll of the outcast dead": {
    url: "magic-item/scroll-of-the-outcast-dead",
    page: "AJ:TWoSF, p. 33"
  },
  "scroll of transmogrification": {
    url: "magic-item/scroll-of-transmogrification",
    page: "RB, p. 343"
  },
  "scroll of urgency": {
    url: "magic-item/scroll-of-urgency",
    page: "AJ:TWoSF, p. 33"
  },
  "scroll of withering": {
    url: "magic-item/scroll-of-withering",
    page: "AJ:TWoSF, p. 33"
  },
  "scrolls of wei-jin": {
    url: "magic-item/scrolls-of-wei-jin",
    page: "AJ:DotSD, p. 48"
  },
  "sea guard": { url: "magic-item/sea-guard", page: "FoF, p. 180" },
  "sea raider's crest": {
    url: "magic-item/sea-raiders-crest",
    page: "AJ:WoC, p. 47"
  },
  "seal of xing po": {
    url: "magic-item/seal-of-xing-po",
    page: "AJ:DotSD, p. 48"
  },
  "seed of rebirth": {
    url: "magic-item/seed-of-rebirth",
    page: "FoF, p. 183"
  },
  "serpent staff": { url: "magic-item/serpent-staff", page: "RH, p. 150" },
  "shadow magnet": { url: "magic-item/shadow-magnet", page: "SK, p. 21" },
  "shadow stalker": {
    url: "magic-item/shadow-stalker",
    page: "FoF, p. 179"
  },
  "shadowed mantle": {
    url: "magic-item/shadowed-mantle",
    page: "BMGC, p. 47"
  },
  "shield of ghrond": {
    url: "magic-item/shield-of-ghrond",
    page: "DE, p. 23"
  },
  "shield of nan-gau": {
    url: "magic-item/shield-of-nan-gau",
    page: "AJ:AoGC, p. 43"
  },
  "shield of ptra": {
    url: "magic-item/shield-of-ptra",
    page: "RH, p. 151"
  },
  "shield of the gorgon": {
    url: "magic-item/shield-of-the-gorgon",
    page: "AJ:EoM, p. 47"
  },
  "shield of the mirror pool": {
    url: "magic-item/shield-of-the-mirror-pool",
    page: "LM, p. 18"
  },
  "shield of the warrior true": {
    url: "magic-item/shield-of-the-warrior-true",
    page: "RB, p. 340"
  },
  "shroud of iron": {
    url: "magic-item/shroud-of-iron",
    page: "FoF, p. 76"
  },
  "shroud of the ancestor": {
    url: "magic-item/shroud-of-the-ancestor",
    page: "CD, p. 18"
  },
  "sigil of asuryan": {
    url: "magic-item/sigil-of-asuryan",
    page: "FoF, p. 183"
  },
  "sigil of centuries": {
    url: "magic-item/sigil-of-centuries",
    page: "AJ:TKoK, p. 47"
  },
  "sigil of smoke & powder": {
    url: "magic-item/sigil-of-smoke-and-powder",
    page: "AJ:DotSD, p. 47"
  },
  "sigil of the mage queen": {
    url: "magic-item/sigil-of-the-mage-queen",
    page: "AJ:WER, p. 48"
  },
  "silver mirror": { url: "magic-item/silver-mirror", page: "FoF, p. 106" },
  "silvery wand": { url: "magic-item/silvery-wand", page: "FoF, p. 183" },
  "siren song": { url: "magic-item/siren-song", page: "DoC, p. 30" },
  "siren standard": {
    url: "magic-item/siren-standard",
    page: "DoC, p. 30"
  },
  "sirienne's locket": {
    url: "magic-item/siriennes-locket",
    page: "FoF, p. 105"
  },
  skalm: { url: "magic-item/skalm", page: "SK, p. 22" },
  skavenbrew: { url: "magic-item/skavenbrew", page: "SK, p. 22" },
  "skavenpelt banner": {
    url: "magic-item/skavenpelt-banner",
    page: "LM, p. 18"
  },
  "skin of man": { url: "magic-item/skin-of-man", page: "RH, p. 114" },
  "skirmisher's blade": {
    url: "magic-item/skirmishers-blade",
    page: "BMGC, p. 46"
  },
  "skull of katam": { url: "magic-item/skull-of-katam", page: "RH, p. 80" },
  "skull staff": { url: "magic-item/skull-staff", page: "VC, p. 26" },
  "skull totem": { url: "magic-item/skull-totem", page: "DoC, p. 28" },
  skullplucker: { url: "magic-item/skullplucker", page: "OK, p. 21" },
  "slayer's hourglass": {
    url: "magic-item/slayers-hourglass",
    page: "AJ:EoM, p. 47"
  },
  "sloppity bilepiper": {
    url: "magic-item/sloppity-bilepiper",
    page: "DoC, p. 29"
  },
  "slug-skin": { url: "magic-item/slug-skin", page: "RH, p. 111" },
  "sorcerous void": { url: "magic-item/sorcerous-void", page: "LM, p. 16" },
  "sorrow's end": { url: "magic-item/sorrows-end", page: "AJ:KoB, p. 39" },
  "soul of stone": { url: "magic-item/soul-of-stone", page: "LM, p. 16" },
  spangleshard: { url: "magic-item/spangleshard", page: "OK, p. 22" },
  "sparkly wizard finda": {
    url: "magic-item/sparkly-wizard-finda",
    page: "AJ:O&GT, p. 47"
  },
  "spear of talsyn": {
    url: "magic-item/spear-of-talsyn",
    page: "AJ:WER, p. 37"
  },
  "spear of twilight": {
    url: "magic-item/spear-of-twilight",
    page: "FoF, p. 142"
  },
  "spell eater": { url: "magic-item/spell-eater", page: "DoC, p. 28" },
  "spell familiar": {
    url: "magic-item/spell-familiar",
    page: "VC, p. 26, RH, p. 80"
  },
  "spelleater axe": {
    url: "magic-item/spelleater-axe",
    page: "RB, p. 339"
  },
  spellshield: { url: "magic-item/spellshield", page: "RB, p. 340" },
  "spellthieving sword": {
    url: "magic-item/spellthieving-sword",
    page: "RH, p. 78"
  },
  "spirit lantern": {
    url: "magic-item/spirit-lantern",
    page: "AJ:AoGC, p. 44"
  },
  "spirit longma spear": {
    url: "magic-item/spirit-longma-spear",
    page: "AJ:AoGC, p. 42"
  },
  "spiteful shield": {
    url: "magic-item/spiteful-shield",
    page: "AJ:O&GT, p. 47"
  },
  "spoilpox scrivener": {
    url: "magic-item/spoilpox-scrivener",
    page: "DoC, p. 29"
  },
  "squintsoffen's marvellous magnifier": {
    url: "magic-item/squintsoffens-marvellous-magnifier",
    page: "AJ:EoM, p. 48"
  },
  "staff of aeons": {
    url: "magic-item/staff-of-aeons",
    page: "AJ:TKoK, p. 46"
  },
  "staff of awakening": {
    url: "magic-item/staff-of-awakening",
    page: "AJ:TKoK, p. 48"
  },
  "staff of baduumm": {
    url: "magic-item/staff-of-baduumm",
    page: "AJ:O&GT, p. 48"
  },
  "staff of change": {
    url: "magic-item/staff-of-change",
    page: "DoC, p. 31"
  },
  "staff of quietude": {
    url: "magic-item/staff-of-quietude",
    page: "AJ:TRoW, p. 48"
  },
  "staff of solidity": {
    url: "magic-item/staff-of-solidity",
    page: "AJ:HER, p. 48"
  },
  "staff of the lost sun": {
    url: "magic-item/staff-of-the-lost-sun",
    page: "LM, p. 17"
  },
  "stalwart rune": { url: "magic-item/stalwart-rune", page: "FoF, p. 38" },
  "standard of chaotic glory": {
    url: "magic-item/standard-of-chaotic-glory",
    page: "DoC, p. 27"
  },
  "standard of hellish vigour": {
    url: "magic-item/standard-of-hellish-vigour",
    page: "VC, p. 25"
  },
  "standard of morning's chill": {
    url: "magic-item/standard-of-mornings-chill",
    page: "AJ:WER, p. 47"
  },
  "standard of seeping decay": {
    url: "magic-item/standard-of-seeping-decay",
    page: "DoC, p. 29"
  },
  "standard of slaughter": {
    url: "magic-item/standard-of-slaughter",
    page: "DE, p. 23"
  },
  "standard of the cursing word": {
    url: "magic-item/standard-of-the-cursing-word",
    page: "RH, p. 151"
  },
  "standard of the fell warrior": {
    url: "magic-item/standard-of-the-fell-warrior",
    page: "AJ:TMoC, p. 47"
  },
  "standard of wei-jin": {
    url: "magic-item/standard-of-wei-jin",
    page: "AJ:AoGC, p. 43"
  },
  "star lance": { url: "magic-item/star-lance", page: "AJ:HER, p. 46" },
  "stone of spite": {
    url: "magic-item/stone-of-spite",
    page: "RH, p. 114"
  },
  "storm banner": { url: "magic-item/storm-banner", page: "SK, p. 21" },
  "storm daemon": { url: "magic-item/storm-daemon", page: "SK, p. 22" },
  "storm's wrath": {
    url: "magic-item/storms-wrath",
    page: "AJ:WoC, p. 34"
  },
  "stream of contagion": {
    url: "magic-item/stream-of-contagion",
    page: "DoC, p. 29"
  },
  "strollaz' rune": { url: "magic-item/strollaz-rune", page: "FoF, p. 37" },
  "sun & moon blades": {
    url: "magic-item/sun-and-moon-blades",
    page: "AJ:AoGC, p. 42"
  },
  "sun standard of chotec": {
    url: "magic-item/sun-standard-of-chotec",
    page: "LM, p. 18"
  },
  "supernatural horror": {
    url: "magic-item/supernatural-horror",
    page: "VC, p. 23"
  },
  "sword of battle": {
    url: "magic-item/sword-of-battle",
    page: "RB, p. 338"
  },
  "sword of heroes": {
    url: "magic-item/sword-of-heroes",
    page: "FoF, p. 104"
  },
  "sword of justice": {
    url: "magic-item/sword-of-justice",
    page: "FoF, p. 74"
  },
  "sword of kings": { url: "magic-item/sword-of-kings", page: "VC, p. 24" },
  "sword of might": {
    url: "magic-item/sword-of-might",
    page: "RB, p. 339"
  },
  "sword of reaving": {
    url: "magic-item/sword-of-reaving",
    page: "AJ:TMoC, p. 46"
  },
  "sword of ruin": { url: "magic-item/sword-of-ruin", page: "DE, p. 22" },
  "sword of sorrow": {
    url: "magic-item/sword-of-sorrow",
    page: "AJ:TRoW, p. 46"
  },
  "sword of striking": {
    url: "magic-item/sword-of-striking",
    page: "RB, p. 339"
  },
  "sword of swiftness": {
    url: "magic-item/sword-of-swiftness",
    page: "RB, p. 339"
  },
  "sword of the quest": {
    url: "magic-item/sword-of-the-quest",
    page: "FoF, p. 104"
  },
  "sword of the stout hearted": {
    url: "magic-item/sword-of-the-stout-hearted",
    page: "AJ:KoB, p. 46"
  },
  "tablets of tahoth": {
    url: "magic-item/tablets-of-tahoth",
    page: "AJ:TKoK, p. 48"
  },
  "talisman of authority": {
    url: "magic-item/talisman-of-authority",
    page: "BMGC, p. 47"
  },
  "talisman of protection": {
    url: "magic-item/talisman-of-protection",
    page: "RB, p. 341"
  },
  "talisman of the carrion crow": {
    url: "magic-item/talisman-of-the-carrion-crow",
    page: "AJ:WoC, p. 47"
  },
  "talisman of the soaring eagle": {
    url: "magic-item/talisman-of-the-soaring-eagle",
    page: "AJ:WoC, p. 47"
  },
  "talons of the storm": {
    url: "magic-item/talons-of-the-storm",
    page: "AJ:AoGC, p. 27"
  },
  "tapestry of conquered lands": {
    url: "magic-item/tapestry-of-conquered-lands",
    page: "AJ:TKoK, p. 47"
  },
  "tapestry of sigmar's triumph": {
    url: "magic-item/tapestry-of-sigmars-triumph",
    page: "AJ:EoM, p. 47"
  },
  "tapestry of talsyn": {
    url: "magic-item/tapestry-of-talsyn",
    page: "AJ:WER, p. 47"
  },
  "taskmaster's scourge": {
    url: "magic-item/taskmasters-scourge",
    page: "AJ:WoC, p. 46"
  },
  tenderiser: { url: "magic-item/tenderiser", page: "OK, p. 21" },
  "the accursed armour": {
    url: "magic-item/the-accursed-armour",
    page: "VC, p. 25"
  },
  "the all-seeing eye of numas": {
    url: "magic-item/the-all-seeing-eye-of-numas",
    page: "BMGC, p. 48"
  },
  "the armour of dust": {
    url: "magic-item/the-armour-of-dust",
    page: "AJ:TRoB, p. 47"
  },
  "the armour of fate": {
    url: "magic-item/the-armour-of-fate",
    page: "AJ:TRoB, p. 47"
  },
  "the armour of jet": {
    url: "magic-item/the-armour-of-jet",
    page: "AJ:TRoB, p. 47"
  },
  "the armour of skaldour": {
    url: "magic-item/the-armour-of-skaldour",
    page: "AJ:DMH, p. 35"
  },
  "the armour of the warbird": {
    url: "magic-item/the-armour-of-the-warbird",
    page: "AJ:AoGC, p. 43"
  },
  "the axe of abandon": {
    url: "magic-item/the-axe-of-abandon",
    page: "AJ:TRoB, p. 46"
  },
  "the axe of dargo": { url: "magic-item/the-axe-of-dargo" },
  "the axes of khorgor": {
    url: "magic-item/the-axes-of-khorgor",
    page: "AJ:BB, p. 46"
  },
  "the banner of lothern": {
    url: "magic-item/the-banner-of-lothern",
    page: "AJ:HER, p. 47"
  },
  "the banner of the bold": {
    url: "magic-item/the-banner-of-the-bold",
    page: "BMGC, p. 47"
  },
  "the banner of the dark heart": {
    url: "magic-item/the-banner-of-the-dark-heart",
    page: "AJ:TMoC, p. 47"
  },
  "the banner of the free state of nuln": {
    url: "magic-item/the-banner-of-the-free-state-of-nuln",
    page: "AJ:EoM, p. 47"
  },
  "the banner of the resolute dead": {
    url: "magic-item/the-banner-of-the-resolute-dead",
    page: "AJ:TRoB, p. 47"
  },
  "the banner of xen wun": {
    url: "magic-item/the-banner-of-xen-wun",
    page: "AJ:DotSD, p. 47"
  },
  "the beast banner": {
    url: "magic-item/the-beast-banner",
    page: "AJ:BB, p. 47"
  },
  "the big red raggedy flag": {
    url: "magic-item/the-big-red-raggedy-flag",
    page: "RH, p. 43"
  },
  "the black maul": {
    url: "magic-item/the-black-maul",
    page: "AJ:BB, p. 46"
  },
  "the blackened plate": {
    url: "magic-item/the-blackened-plate",
    page: "RH, p. 113"
  },
  "the blade of leaping gold": {
    url: "magic-item/the-blade-of-leaping-gold",
    page: "FoF, p. 181"
  },
  "the blazing banner": {
    url: "magic-item/the-blazing-banner",
    page: "RB, p. 341"
  },
  "the blessed blade of ptra": {
    url: "magic-item/the-blessed-blade-of-ptra",
    page: "AJ:TKoK, p. 37"
  },
  "the brass cleaver": {
    url: "magic-item/the-brass-cleaver",
    page: "AJ:BB, p. 46"
  },
  "the brazen blade": {
    url: "magic-item/the-brazen-blade",
    page: "AJ:DotSD, p. 46"
  },
  "the briar-bow": {
    url: "magic-item/the-briar-bow",
    page: "AJ:TRoB, p. 46"
  },
  "the bronze shield": {
    url: "magic-item/the-bronze-shield",
    page: "AJ:TRoB, p. 47"
  },
  "the chariot of the gods": {
    url: "magic-item/the-chariot-of-the-gods",
    page: "AJ:TKoK, p. 37"
  },
  "the cloak of beards": {
    url: "magic-item/the-cloak-of-beards",
    page: "FoF, p. 183"
  },
  "the collar of zorga": {
    url: "magic-item/the-collar-of-zorga",
    page: "RH, p. 43"
  },
  "the conqueror's blade": {
    url: "magic-item/the-conquerors-blade",
    page: "AJ:TKoK, p. 46"
  },
  "the crown of fury": {
    url: "magic-item/the-crown-of-fury",
    page: "AJ:TRoB, p. 48"
  },
  "the crown of nehekhara": {
    url: "magic-item/the-crown-of-nehekhara",
    page: "AJ:TKoK, p. 37"
  },
  "the dolorous blade": {
    url: "magic-item/the-dolorous-blade",
    page: "AJ:KoB, p. 37"
  },
  "the fellblade": { url: "magic-item/the-fellblade", page: "SK, p. 20" },
  "the fires of nan-gau": {
    url: "magic-item/the-fires-of-nan-gau",
    page: "AJ:DotSD, p. 48"
  },
  "the flail of conquered kings": {
    url: "magic-item/the-flail-of-conquered-kings",
    page: "AJ:TKoK, p. 41"
  },
  "the flaming sword": {
    url: "magic-item/the-flaming-sword",
    page: "AJ:TRoB, p. 46"
  },
  "the flayed hauberk": {
    url: "magic-item/the-flayed-hauberk",
    page: "VC, p. 25"
  },
  "the fur of sharggu": {
    url: "magic-item/the-fur-of-sharggu",
    page: "AJ:BB, p. 47"
  },
  "the gleaming pennant": {
    url: "magic-item/the-gleaming-pennant",
    page: "FoF, p. 75"
  },
  "the golden shield": {
    url: "magic-item/the-golden-shield",
    page: "AJ:HER, p. 47"
  },
  "the gore banner": {
    url: "magic-item/the-gore-banner",
    page: "AJ:BB, p. 47"
  },
  "the graven sceptre": {
    url: "magic-item/the-graven-sceptre",
    page: "CD, p. 17"
  },
  "the griffon helm": {
    url: "magic-item/the-griffon-helm",
    page: "AJ:EoM, p. 37"
  },
  "the guiding eye": {
    url: "magic-item/the-guiding-eye",
    page: "DE, p. 24"
  },
  "the jade banner": {
    url: "magic-item/the-jade-banner",
    page: "AJ:DotSD, p. 47"
  },
  "the kinbands of argwylon": {
    url: "magic-item/the-kinbands-of-argwylon",
    page: "AJ:TRoB, p. 45"
  },
  "the kinbands of atylwyth": {
    url: "magic-item/the-kinbands-of-atylwyth",
    page: "AJ:TRoB, p. 45"
  },
  "the kinbands of cavaroc": {
    url: "magic-item/the-kinbands-of-cavaroc",
    page: "AJ:TRoB, p. 45"
  },
  "the kinbands of cythral": {
    url: "magic-item/the-kinbands-of-cythral",
    page: "AJ:TRoB, p. 45"
  },
  "the kinbands of modryn": {
    url: "magic-item/the-kinbands-of-modryn",
    page: "AJ:TRoB, p. 45"
  },
  "the kinbands of torgovann": {
    url: "magic-item/the-kinbands-of-torgovann",
    page: "AJ:TRoB, p. 45"
  },
  "the lammasu's beard": {
    url: "magic-item/the-lammasus-beard",
    page: "CD, p. 18"
  },
  "the loremaster's cloak": {
    url: "magic-item/the-loremasters-cloak",
    page: "FoF, p. 182"
  },
  "the mantle of heaven": {
    url: "magic-item/the-mantle-of-heaven",
    page: "AJ:DotSD, p. 47"
  },
  "the mask of the furnace": {
    url: "magic-item/the-mask-of-the-furnace",
    page: "CD, p. 18"
  },
  "the might of miragliano": {
    url: "magic-item/the-might-of-miragliano",
    page: "AJ:TWoSF, p. 43"
  },
  "the monkey king's wisdom": {
    url: "magic-item/the-monkey-kings-wisdom",
    page: "AJ:AoGC, p. 42"
  },
  "the mouldering banner": {
    url: "magic-item/the-mouldering-banner",
    page: "AJ:TRoB, p. 47"
  },
  "the noble outlaw": {
    url: "magic-item/the-noble-outlaw",
    page: "AJ:TWoSF, p. 43"
  },
  "the obsidian pendant": {
    url: "magic-item/the-obsidian-pendant",
    page: "AJ:TRoB, p. 47"
  },
  "the pariah stone": {
    url: "magic-item/the-pariah-stone",
    page: "AJ:TRoB, p. 47"
  },
  "the pelt of charandis": {
    url: "magic-item/the-pelt-of-charandis",
    page: "AJ:HER, p. 35"
  },
  "the plague chalice": {
    url: "magic-item/the-plague-chalice",
    page: "RH, p. 114"
  },
  "the ranger's glass": {
    url: "magic-item/the-rangers-glass",
    page: "BMGC, p. 48"
  },
  "the renegade knight": {
    url: "magic-item/the-renegade-knight",
    page: "AJ:TWoSF, p. 43"
  },
  "the scarab brooch of usirian": {
    url: "magic-item/the-scarab-brooch-of-usirian",
    page: "AJ:TKoK, p. 37"
  },
  "the screaming banner": {
    url: "magic-item/the-screaming-banner",
    page: "VC, p. 25"
  },
  "the seal of parravon": {
    url: "magic-item/the-seal-of-parravon",
    page: "AJ:KoB, p. 48"
  },
  "the shroud of shiyama": {
    url: "magic-item/the-shroud-of-shiyama",
    page: "AJ:DotSD, p. 47"
  },
  "the silver horn": {
    url: "magic-item/the-silver-horn",
    page: "FoF, p. 76"
  },
  "the skull of the unicorn lord": {
    url: "magic-item/the-skull-of-the-unicorn-lord",
    page: "AJ:BB, p. 37"
  },
  "the slayer crown": { url: "magic-item/the-slayer-crown" },
  "the soiled tapestry": {
    url: "magic-item/the-soiled-tapestry",
    page: "AJ:BB, p. 47"
  },
  "the spear of kurnous": {
    url: "magic-item/the-spear-of-kurnous",
    page: "AJ:WER, p. 35"
  },
  "the staff of the elements": {
    url: "magic-item/the-staff-of-the-elements",
    page: "AJ:KoB, p. 41"
  },
  "the sword of nan-gau": {
    url: "magic-item/the-sword-of-nan-gau",
    page: "AJ:DotSD, p. 46"
  },
  "the sword of reason": {
    url: "magic-item/the-sword-of-reason",
    page: "AJ:DotSD, p. 46"
  },
  "the tome of oppression": {
    url: "magic-item/the-tome-of-oppression",
    page: "AJ:TRoB, p. 48"
  },
  "the trickster's pendant": {
    url: "magic-item/the-tricksters-pendant",
    page: "AJ:HER, p. 48"
  },
  "the vortex shard": {
    url: "magic-item/the-vortex-shard",
    page: "AJ:HER, p. 48"
  },
  "the wandering diestro": {
    url: "magic-item/the-wandering-diestro",
    page: "AJ:TWoSF, p. 43"
  },
  "the warding talisman": {
    url: "magic-item/the-warding-talisman",
    page: "BMGC, p. 47"
  },
  "the white cloak": {
    url: "magic-item/the-white-cloak",
    page: "FoF, p. 75"
  },
  "the white sword": {
    url: "magic-item/the-white-sword",
    page: "FoF, p. 181"
  },
  "the wrath of xen yang": {
    url: "magic-item/the-wrath-of-xen-yang",
    page: "AJ:DotSD, p. 46"
  },
  "thornspitter stave": {
    url: "magic-item/thornspitter-stave",
    page: "BMGC, p. 46"
  },
  thundermace: { url: "magic-item/thundermace", page: "OK, p. 21" },
  "tome of furion": { url: "magic-item/tome-of-furion", page: "DE, p. 24" },
  "tome of midnight": {
    url: "magic-item/tome-of-midnight",
    page: "AJ:EoM, p. 48"
  },
  "tome of spellcraft": {
    url: "magic-item/tome-of-spellcraft",
    page: "AJ:TRoW, p. 48"
  },
  "tome of the dark gods": {
    url: "magic-item/tome-of-the-dark-gods",
    page: "AJ:WoC, p. 48"
  },
  "totem of eternal war": {
    url: "magic-item/totem-of-eternal-war",
    page: "DoC, p. 27"
  },
  "totem of prophecy": {
    url: "magic-item/totem-of-prophecy",
    page: "LM, p. 18"
  },
  "totem of rust": { url: "magic-item/totem-of-rust", page: "RH, p. 113" },
  "totem of wrath": {
    url: "magic-item/totem-of-wrath",
    page: "AJ:TRoW, p. 47"
  },
  "trailblazer's hatchet": {
    url: "magic-item/trailblazers-hatchet",
    page: "BMGC, p. 46"
  },
  "trailblazer's hauberk": {
    url: "magic-item/trailblazers-hauberk",
    page: "AJ:TRoW, p. 47"
  },
  "transcendent healing": {
    url: "magic-item/transcendent-healing",
    page: "LM, p. 16"
  },
  "trappings of nurgle": {
    url: "magic-item/trappings-of-nurgle",
    page: "DoC, p. 29"
  },
  "trollhide shawl": {
    url: "magic-item/trollhide-shawl",
    page: "AJ:O&GT, p. 37"
  },
  "trollhide trousers": {
    url: "magic-item/trollhide-trousers",
    page: "RH, p. 43"
  },
  "twice-blessed armour": {
    url: "magic-item/twice-blessed-armour",
    page: "AJ:EoM, p. 47"
  },
  "twin heads": { url: "magic-item/twin-heads", page: "DoC, p. 31" },
  "twin-tailed wand": {
    url: "magic-item/twin-tailed-wand",
    page: "AJ:EoM, p. 48"
  },
  "uncanny senses": {
    url: "magic-item/uncanny-senses",
    page: "RH, p. 111"
  },
  "unnatural fortitude": {
    url: "magic-item/unnatural-fortitude",
    page: "AJ:TRoW, p. 41"
  },
  "valorous standard": {
    url: "magic-item/valorous-standard",
    page: "FoF, p. 105"
  },
  "vaul's wrath": { url: "magic-item/vauls-wrath", page: "AJ:WER, p. 46" },
  "venom of the firefly frog": {
    url: "magic-item/venom-of-the-firefly-frog",
    page: "LM, p. 19"
  },
  "vermilion quills": {
    url: "magic-item/vermilion-quills",
    page: "AJ:DotSD, p. 47"
  },
  "vial of lammasu blood": {
    url: "magic-item/vial-of-lammasu-blood",
    page: "CD, p. 19"
  },
  "virtue of audacity": {
    url: "magic-item/virtue-of-audacity",
    page: "FoF, p. 102"
  },
  "virtue of confidence": {
    url: "magic-item/virtue-of-confidence",
    page: "FoF, p. 103"
  },
  "virtue of discipline": {
    url: "magic-item/virtue-of-discipline",
    page: "FoF, p. 103"
  },
  "virtue of duty": {
    url: "magic-item/virtue-of-duty",
    page: "FoF, p. 103"
  },
  "virtue of empathy": {
    url: "magic-item/virtue-of-empathy",
    page: "FoF, p. 103"
  },
  "virtue of heroism": {
    url: "magic-item/virtue-of-heroism",
    page: "FoF, p. 102"
  },
  "virtue of knightly temper": {
    url: "magic-item/virtue-of-knightly-temper",
    page: "FoF, p. 102"
  },
  "virtue of noble disdain": {
    url: "magic-item/virtue-of-noble-disdain",
    page: "FoF, p. 103"
  },
  "virtue of purity": {
    url: "magic-item/virtue-of-purity",
    page: "FoF, p. 102"
  },
  "virtue of stoicism": {
    url: "magic-item/virtue-of-stoicism",
    page: "FoF, p. 102"
  },
  "virtue of the ideal": {
    url: "magic-item/virtue-of-the-ideal",
    page: "FoF, p. 102"
  },
  "virtue of the impetuous knight": {
    url: "magic-item/virtue-of-the-impetuous-knight",
    page: "FoF, p. 102"
  },
  "virtue of the joust": {
    url: "magic-item/virtue-of-the-joust",
    page: "FoF, p. 103"
  },
  "virtue of the penitent": {
    url: "magic-item/virtue-of-the-penitent",
    page: "FoF, p. 102"
  },
  "vitriolic totem": {
    url: "magic-item/vitriolic-totem",
    page: "RH, p. 113"
  },
  "von carstein ring": {
    url: "magic-item/von-carstein-ring",
    page: "VC, p. 25"
  },
  "von trickschotte's wondrous arquebus": {
    url: "magic-item/von-trickschottes-wondrous-arquebus",
    page: "AJ:EoM, p. 46"
  },
  "waaagh! banner": { url: "magic-item/waaagh-banner", page: "RH, p. 43" },
  "wailing arrow": { url: "magic-item/wailing-arrow", page: "FoF, p. 144" },
  "wand of jet": { url: "magic-item/wand-of-jet", page: "RB, p. 343" },
  "wand of wych elm": {
    url: "magic-item/wand-of-wych-elm",
    page: "FoF, p. 144"
  },
  "wandering deliberations": {
    url: "magic-item/wandering-deliberations",
    page: "LM, p. 16"
  },
  "war banner": { url: "magic-item/war-banner", page: "RB, p. 341" },
  "warden of saphery": {
    url: "magic-item/warden-of-saphery",
    page: "FoF, p. 180"
  },
  "warding splint": {
    url: "magic-item/warding-splint",
    page: "AJ:TKoK, p. 47"
  },
  "warp condenser": { url: "magic-item/warp-condenser", page: "SK, p. 22" },
  "warpstone amulet": {
    url: "magic-item/warpstone-amulet",
    page: "SK, p. 21"
  },
  "warpstone armour": {
    url: "magic-item/warpstone-armour",
    page: "SK, p. 21"
  },
  "warpstone tokens": {
    url: "magic-item/warpstone-tokens",
    page: "SK, p. 22"
  },
  "warrior's rune": { url: "magic-item/warriors-rune" },
  "weeping blade": { url: "magic-item/weeping-blade", page: "SK, p. 20" },
  "whip of agony": { url: "magic-item/whip-of-agony", page: "DE, p. 22" },
  "wild rider kindred": {
    url: "magic-item/wild-rider-kindred",
    page: "AJ:WER, p. 43"
  },
  "wilderness map": {
    url: "magic-item/wilderness-map",
    page: "BMGC, p. 48"
  },
  "will of tzeentch": {
    url: "magic-item/will-of-tzeentch",
    page: "DoC, p. 31"
  },
  "winged horror": { url: "magic-item/winged-horror", page: "DoC, p. 27" },
  "witch hunter's ward": {
    url: "magic-item/witch-hunters-ward",
    page: "AJ:EoM, p. 47"
  },
  "wizard's familiar": {
    url: "magic-item/wizards-familiar",
    page: "FoF, p. 76"
  },
  "wizard's staff": { url: "magic-item/wizards-staff", page: "FoF, p. 76" },
  "wizarding hat": { url: "magic-item/wizarding-hat", page: "RB, p. 342" },
  "wollopa's one hit wunda": {
    url: "magic-item/wollopas-one-hit-wunda",
    page: "RH, p. 42"
  },
  "woodsman's axe": {
    url: "magic-item/woodsmans-axe",
    page: "AJ:HER, p. 46"
  },
  wraithstone: { url: "magic-item/wraithstone", page: "FoF, p. 144" },
  "wyrdstone shard": {
    url: "magic-item/wyrdstone-shard",
    page: "BMGC, p. 48"
  },
  "wyrmbreath vial": {
    url: "magic-item/wyrmbreath-vial",
    page: "AJ:KoB, p. 48"
  },
  "abyssal terror": {
    url: "unit/abyssal-terror",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "5",
        T: "(+1)",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Abyssal Terror"
      }
    ],
    troopType: "MCr",
    page: "VC, p. 22"
  },
  "ancient stegadon": {
    url: "unit/ancient-stegadon",
    stats: [
      {
        A: "3",
        I: "1",
        M: "6",
        S: "6",
        T: "6",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Ancient Stegadon"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "6",
        WS: "2",
        Name: "Skink Crew (x5)"
      }
    ],
    troopType: "Be",
    page: "LM, p. 13"
  },
  "anvil of doom": {
    url: "unit/anvil-of-doom",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "7",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Anvil of Doom"
      },
      {
        A: "5",
        I: "3",
        M: "3",
        S: "4",
        T: "5",
        W: "4",
        BS: "4",
        Ld: "9",
        WS: "6",
        Name: "Forgefather & Anvil Guard"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 14"
  },
  "arachnarok spider": {
    url: "unit/arachnarok-spider",
    stats: [
      {
        A: "6",
        I: "4",
        M: "7",
        S: "5",
        T: "6",
        W: "7",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Arachnarok Spider"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "2",
        Name: "Goblin Crew (x8)"
      }
    ],
    troopType: "Be",
    page: "RH, p. 36"
  },
  "araloth, lord of talsyn": {
    url: "unit/araloth-lord-of-talsyn",
    stats: [
      {
        A: "4",
        I: "8",
        M: "5",
        S: "4",
        T: "3",
        W: "3",
        BS: "7",
        Ld: "10",
        WS: "8",
        Name: "Araloth, Lord of Talsyn"
      }
    ],
    troopType: "RI",
    page: "AJ:WER, p. 37"
  },
  "arch necrotect": {
    url: "unit/arch-necrotect",
    stats: [
      {
        A: "3",
        I: "3",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Arch Necrotect"
      }
    ],
    troopType: "RI",
    page: "AJ:TKoK, p. 42"
  },
  archmage: {
    url: "unit/archmage",
    stats: [
      {
        A: "2",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "3",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Archmage"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 157"
  },
  "aspiring champion": {
    url: "unit/aspiring-champion",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Aspiring Champion"
      }
    ],
    troopType: "HI",
    page: "RH, p. 56"
  },
  astromancer: {
    url: "unit/astromancer",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "Astromancer"
      }
    ],
    troopType: "RI",
    page: "AJ:TBotGB, p. 44"
  },
  "badlands ogre bulls": {
    url: "unit/badlands-ogre-bulls",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Ogre"
      },
      {
        A: "4",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Crusher"
      }
    ],
    troopType: "MI",
    page: "AJ:O&GT, p. 40"
  },
  "baggage carts": {
    url: "unit/baggage-carts",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Baggage Cart"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "2",
        Ld: "6",
        WS: "2",
        Name: "Driver"
      },
      {
        A: "1",
        I: "3",
        M: "6",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Draft Animal (x2)"
      }
    ],
    troopType: "HCh",
    page: "BMGC, p. 37"
  },
  "bale taurus": {
    url: "unit/bale-taurus",
    stats: [
      {
        A: "4",
        I: "3",
        M: "6",
        S: "6",
        T: "(+1)",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Bale Taurus"
      }
    ],
    troopType: "Be",
    page: "CD, p. 12"
  },
  "barded elven steed": {
    url: "unit/barded-elven-steed",
    stats: [
      {
        A: "1",
        I: "4",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Elven Steed"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 160"
  },
  "barded pegasus": {
    url: "unit/barded-pegasus",
    stats: [
      {
        A: "2",
        I: "4",
        M: "7",
        S: "4",
        T: "-",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Pegasus"
      }
    ],
    troopType: "MCa",
    page: "FoF, p. 90"
  },
  "barded skeletal steed": {
    url: "unit/barded-skeletal-steed",
    stats: [
      {
        A: "1",
        I: "2",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Barded Skeletal Steed"
      }
    ],
    troopType: "HCa",
    page: "AJ:TWoSF, p. 30"
  },
  "barded warhorse": {
    url: "unit/barded-warhorse",
    stats: [
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Warhorse"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 55, AJ:TWoSF, p. 38"
  },
  baron: {
    url: "unit/baron",
    stats: [
      {
        A: "4",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "6",
        Name: "Baron"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 86"
  },
  bastiladon: {
    url: "unit/bastiladon",
    stats: [
      {
        A: "3",
        I: "1",
        M: "4",
        S: "4",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Bastiladon"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "6",
        WS: "2",
        Name: "Skink Crew (x3)"
      }
    ],
    troopType: "MCr",
    page: "LM, p. 14"
  },
  "bat swarms": {
    url: "unit/bat-swarms",
    stats: [
      {
        A: "5",
        I: "4",
        M: "1",
        S: "2",
        T: "2",
        W: "5",
        BS: "0",
        Ld: "3",
        WS: "3",
        Name: "Bat Swarm"
      }
    ],
    troopType: "Sw",
    page: "VC, p. 11"
  },
  "battle pilgrims": {
    url: "unit/battle-pilgrims",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "8",
        WS: "2",
        Name: "Battle Pilgrim"
      },
      {
        A: "6",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "6",
        BS: "2",
        Ld: "8",
        WS: "2",
        Name: "Grail Reliquae"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 94"
  },
  "bear of loren": {
    url: "unit/bear-of-loren",
    stats: [
      {
        A: "2",
        I: "3",
        M: "5",
        S: "4",
        T: "4",
        W: "2",
        BS: "-",
        Ld: "6",
        WS: "4",
        Name: "Bear of Loren"
      }
    ],
    troopType: "WB",
    page: "AJ:WER, p. 41"
  },
  "beast keeper": {
    url: "unit/beast-keeper",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Beast Keeper"
      }
    ],
    troopType: "RI",
    page: "AJ:WER, p. 40"
  },
  beastlord: {
    url: "unit/beastlord",
    stats: [
      {
        A: "4",
        I: "5",
        M: "5",
        S: "5",
        T: "5",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "6",
        Name: "Beastlord"
      }
    ],
    troopType: "HI",
    page: "RH, p. 92"
  },
  "beasts of nurgle": {
    url: "unit/beasts-of-nurgle",
    stats: [
      {
        A: "D6+1",
        I: "2",
        M: "5",
        S: "4",
        T: "5",
        W: "4",
        BS: "0",
        Ld: "7",
        WS: "3",
        Name: "Beast of Nurgle"
      }
    ],
    troopType: "MI",
    page: "DoC, p. 11"
  },
  "bestigor herd": {
    url: "unit/bestigor-herd",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Bestigor"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Gourge-horn"
      }
    ],
    troopType: "HI",
    page: "RH, p. 96"
  },
  "black ark corsairs": {
    url: "unit/black-ark-corsairs",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Corsair"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Reaver"
      }
    ],
    troopType: "RI",
    page: "DE, p. 10"
  },
  "black coach": {
    url: "unit/black-coach",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "6",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Black Coach"
      },
      {
        A: "2",
        I: "2",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "0",
        Ld: "5",
        WS: "3",
        Name: "Wraith (x1)"
      },
      {
        A: "1",
        I: "2",
        M: "8",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Nightmares (x2)"
      }
    ],
    troopType: "HCh",
    page: "VC, p. 19"
  },
  "black dragon": {
    url: "unit/black-dragon",
    stats: [
      {
        A: "6",
        I: "4",
        M: "6",
        S: "7",
        T: "(+3)",
        W: "(+6)",
        BS: "-",
        Ld: "-",
        WS: "6",
        Name: "Black Dragon"
      }
    ],
    troopType: "Be",
    page: "DE, p. 18"
  },
  "black guard of naggarond": {
    url: "unit/black-guard-of-naggarond",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Black Guard"
      },
      {
        A: "2",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Tower Master"
      }
    ],
    troopType: "RI",
    page: "DE, p. 10"
  },
  "black knights": {
    url: "unit/black-knights",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "6",
        WS: "3",
        Name: "Black Knight"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "6",
        WS: "3",
        Name: "Hell Knight"
      },
      {
        A: "1",
        I: "2",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Skeletal Steed"
      }
    ],
    troopType: "HCa",
    page: "VC, p. 14"
  },
  "black orc bigboss": {
    url: "unit/black-orc-bigboss",
    stats: [
      {
        A: "3",
        I: "5",
        M: "4",
        S: "4",
        T: "5",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "6",
        Name: "Black Orc Bigboss"
      }
    ],
    troopType: "HI",
    page: "RH, p. 12"
  },
  "black orc boar chariot": {
    url: "unit/black-orc-boar-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "4",
        T: "4",
        W: "-",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Black Orc Crew (x2)"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "War Boars (x2)"
      }
    ],
    troopType: "HCh",
    page: "AJ:O&GT, p. 41"
  },
  "black orc mob": {
    url: "unit/black-orc-mob",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Black Orc"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Black Orc Boss"
      }
    ],
    troopType: "HI",
    page: "RH, p. 21"
  },
  "black orc warboss": {
    url: "unit/black-orc-warboss",
    stats: [
      {
        A: "4",
        I: "6",
        M: "4",
        S: "5",
        T: "5",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "7",
        Name: "Black Orc Warboss"
      }
    ],
    troopType: "HI",
    page: "RH, p. 12"
  },
  "blood knights": {
    url: "unit/blood-knights",
    stats: [
      {
        A: "2",
        I: "4",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Blood Knight"
      },
      {
        A: "3",
        I: "4",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Kastellan"
      },
      {
        A: "1",
        I: "2",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Nightmare"
      }
    ],
    troopType: "HCa",
    page: "VC, p. 13"
  },
  "blood throne of khorne": {
    url: "unit/blood-throne-of-khorne",
    stats: [
      {
        A: "3",
        I: "2",
        M: "7",
        S: "5",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Blood Throne"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Bloodletter Crew (x2)"
      }
    ],
    troopType: "HCh",
    page: "DoC, p. 7"
  },
  "bloodcrushers of khorne": {
    url: "unit/bloodcrushers-of-khorne",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Bloodletter"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Bloodreaper"
      },
      {
        A: "2",
        I: "2",
        M: "7",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Juggernaut of Khorne"
      }
    ],
    troopType: "MCa",
    page: "DoC, p. 6"
  },
  "bloodletters of khorne": {
    url: "unit/bloodletters-of-khorne",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Bloodletter"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Bloodreaper"
      }
    ],
    troopType: "HI",
    page: "DoC, p. 5"
  },
  bloodthirster: {
    url: "unit/bloodthirster",
    stats: [
      {
        A: "6",
        I: "7",
        M: "8",
        S: "6",
        T: "6",
        W: "6",
        BS: "5",
        Ld: "9",
        WS: "10",
        Name: "Bloodthirster"
      }
    ],
    troopType: "Be",
    page: "DoC, p. 3"
  },
  "bloodwrack medusa": {
    url: "unit/bloodwrack-medusa",
    stats: [
      {
        A: "3",
        I: "5",
        M: "7",
        S: "4",
        T: "4",
        W: "4",
        BS: "5",
        Ld: "7",
        WS: "5",
        Name: "Bloodwrack Medusa"
      }
    ],
    troopType: "MCr",
    page: "DE, p. 20"
  },
  "bloodwrack shrine": {
    url: "unit/bloodwrack-shrine",
    stats: [
      {
        A: "-",
        I: "-",
        M: "2",
        S: "5",
        T: "5",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Bloodwrack Shrine"
      },
      {
        A: "1",
        I: "5",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Shrinekeeper (x2)"
      },
      {
        A: "3",
        I: "5",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "5",
        Ld: "-",
        WS: "5",
        Name: "Bloodwrack Medusa"
      }
    ],
    troopType: "HCh",
    page: "DE, p. 17"
  },
  "blue horrors of tzeentch": {
    url: "unit/blue-horrors-of-tzeentch",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "2",
        Name: "Blue Horror"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "2",
        Name: "Ectoplasmic Horror"
      }
    ],
    troopType: "RI",
    page: "DoC, p. 20"
  },
  "bolt thrower dwarfs": {
    url: "unit/bolt-thrower",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Bolt Thrower"
      },
      {
        A: "3",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Dwarf Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 30"
  },
  "bonegrinder giant": {
    url: "unit/bonegrinder-giant",
    stats: [
      {
        A: "*",
        I: "3",
        M: "6",
        S: "7",
        T: "7",
        W: "8",
        BS: "1",
        Ld: "10",
        WS: "3",
        Name: "Bonegrinder Giant"
      }
    ],
    troopType: "Be",
    page: "AJ:O&GT, p. 42"
  },
  "border princes bombard": {
    url: "unit/border-princes-bombard",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "7",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Bombard"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Crew"
      }
    ],
    troopType: "WM",
    page: "AJ:KoB, p. 45"
  },
  "border princes brigands": {
    url: "unit/border-princes-brigands",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Brigand"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Desperado"
      }
    ],
    troopType: "RI",
    page: "AJ:KoB, p. 44"
  },
  "border princes mortar": {
    url: "unit/border-princes-mortar",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "7",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Mortar"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Gun Crew"
      }
    ],
    troopType: "WM",
    page: "AJ:TWoSF, p. 42"
  },
  "border princes organ gun": {
    url: "unit/border-princes-organ-gun",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "7",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Organ Gun"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Gun Crew"
      }
    ],
    troopType: "WM",
    page: "AJ:TWoSF, p. 42"
  },
  branchwraith: {
    url: "unit/branchwraith",
    stats: [
      {
        A: "2",
        I: "6",
        M: "6",
        S: "4",
        T: "4",
        W: "2",
        BS: "6",
        Ld: "8",
        WS: "6",
        Name: "Branchwraith"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 125"
  },
  "bray-shaman": {
    url: "unit/bray-shaman",
    stats: [
      {
        A: "1",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Bray-Shaman"
      }
    ],
    troopType: "RI",
    page: "RH, p. 93"
  },
  "bretonnian warhorse": {
    url: "unit/bretonnian-warhorse",
    stats: [
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Bretonnian Warhorse"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 89"
  },
  "brimstone horrors of tzeentch": {
    url: "unit/brimstone-horrors-of-tzeentch",
    stats: [
      {
        A: "4",
        I: "2",
        M: "5",
        S: "2",
        T: "3",
        W: "6",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Brimstone Horrors"
      }
    ],
    troopType: "Sw",
    page: "DoC, p. 21"
  },
  "brotherhood of grimnir": {
    url: "unit/brotherhood-of-grimnir",
    stats: [
      {
        A: "2",
        I: "3",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "10",
        WS: "5",
        Name: "Shrine Guards"
      },
      {
        A: "2",
        I: "3",
        M: "3",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "10",
        WS: "6",
        Name: "Shrine Keeper"
      }
    ],
    troopType: "RI",
    page: "AJ:TWoSF, p. 48"
  },
  bruiser: {
    url: "unit/bruiser",
    stats: [
      {
        A: "4",
        I: "4",
        M: "6",
        S: "5",
        T: "5",
        W: "4",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Bruiser"
      }
    ],
    troopType: "MI",
    page: "OK, p. 3"
  },
  "bull centaur renders": {
    url: "unit/bull-centaur-renders",
    stats: [
      {
        A: "2",
        I: "3",
        M: "7",
        S: "4",
        T: "5",
        W: "3",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Bull Centaur Render"
      },
      {
        A: "3",
        I: "3",
        M: "7",
        S: "4",
        T: "5",
        W: "3",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Bull Centaur Ba'hal"
      }
    ],
    troopType: "MCa",
    page: "CD, p. 9"
  },
  "bull centaur taur'ruk": {
    url: "unit/bull-centaur-taurruk",
    stats: [
      {
        A: "4",
        I: "4",
        M: "7",
        S: "5",
        T: "5",
        W: "4",
        BS: "2",
        Ld: "9",
        WS: "5",
        Name: "Taur'ruk"
      }
    ],
    troopType: "MCa",
    page: "CD, p. 4"
  },
  "burlok damminson": {
    url: "unit/burlok-damminson",
    stats: [
      {
        A: "3",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "2",
        BS: "5",
        Ld: "10",
        WS: "5",
        Name: "Burlok Damminson"
      }
    ],
    troopType: "HI",
    page: "AJ:DMH, p. 39"
  },
  "burning chariot of tzeentch": {
    url: "unit/burning-chariot-of-tzeentch",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "4",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Burning Chariot of Tzeentch"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "5",
        Ld: "7",
        WS: "2",
        Name: "Exalted Flamer"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "2",
        Name: "Blue Horror Crew (x3)"
      },
      {
        A: "2",
        I: "4",
        M: "1",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Screamer (x2)"
      }
    ],
    troopType: "HCh",
    page: "DoC, p. 23"
  },
  butcher: {
    url: "unit/butcher",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "4",
        T: "5",
        W: "4",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Butcher"
      }
    ],
    troopType: "MI",
    page: "OK, p. 4"
  },
  "cairn wraith": {
    url: "unit/cairn-wraith",
    stats: [
      {
        A: "2",
        I: "2",
        M: "6",
        S: "3",
        T: "3",
        W: "3",
        BS: "0",
        Ld: "6",
        WS: "4",
        Name: "Cairn Wraith"
      }
    ],
    troopType: "RI",
    page: "VC, p. 6"
  },
  "cannon dwarfs": {
    url: "unit/cannon",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "7",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Cannon"
      },
      {
        A: "3",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Dwarf Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 31"
  },
  "captain of the empire": {
    url: "unit/captain-of-the-empire",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "5",
        Ld: "9",
        WS: "5",
        Name: "Captain of the Empire"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 48"
  },
  carnosaur: {
    url: "unit/carnosaur",
    stats: [
      {
        A: "4",
        I: "2",
        M: "7",
        S: "7",
        T: "(+1)",
        W: "(+4)",
        BS: "0",
        Ld: "-",
        WS: "3",
        Name: "Carnosaur"
      }
    ],
    troopType: "Be",
    page: "LM, p. 12"
  },
  carrion: {
    url: "unit/carrion",
    stats: [
      {
        A: "3",
        I: "3",
        M: "2",
        S: "4",
        T: "4",
        W: "2",
        BS: "0",
        Ld: "4",
        WS: "3",
        Name: "Carrion"
      }
    ],
    troopType: "MI",
    page: "RH, p. 136"
  },
  "casket of souls": {
    url: "unit/casket-of-souls",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Casket of Souls"
      },
      {
        A: "4",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "4",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "Casket Guardians"
      }
    ],
    troopType: "WM",
    page: "RH, p. 148"
  },
  "cathayan grand cannon": {
    url: "unit/cathayan-grand-cannon",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Grand Cannon"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Cathayan Artillery Crew (x3)"
      }
    ],
    troopType: "WM",
    page: "AJ:AoGC, p. 40"
  },
  "cathayan horse": {
    url: "unit/cathayan-horse",
    stats: [
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Cathayan Horse"
      }
    ],
    troopType: "HCa",
    page: "AJ:TBotGB, p. 44"
  },
  "cathayan sentinel": {
    url: "unit/cathayan-sentinel",
    stats: [
      {
        A: "3",
        I: "3",
        M: "6",
        S: "6",
        T: "6",
        W: "6",
        BS: "1",
        Ld: "10",
        WS: "5",
        Name: "Cathayan Sentinel"
      }
    ],
    troopType: "Be",
    page: "AJ:AoGC, p. 36"
  },
  "cathayan warhorse": {
    url: "unit/cathayan-warhorse",
    stats: [
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Cathayan Warhorse"
      }
    ],
    troopType: "HCa",
    page: "AJ:AoGC, p. 30"
  },
  "cauldron of blood": {
    url: "unit/cauldron-of-blood",
    stats: [
      {
        A: "-",
        I: "-",
        M: "2",
        S: "5",
        T: "5",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Cauldron of Blood"
      },
      {
        A: "1",
        I: "5",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "9",
        WS: "4",
        Name: "Witch Elf Crew (x2)"
      }
    ],
    troopType: "HCh",
    page: "DE, p. 15"
  },
  "centigor herd": {
    url: "unit/centigor-herd",
    stats: [
      {
        A: "1",
        I: "2",
        M: "8",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "4",
        Name: "Centigor"
      },
      {
        A: "2",
        I: "2",
        M: "8",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Gorehoof"
      }
    ],
    troopType: "LCa",
    page: "RH, p. 100"
  },
  "chameleon skinks": {
    url: "unit/chameleon-skinks",
    stats: [
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "2",
        W: "1",
        BS: "4",
        Ld: "6",
        WS: "2",
        Name: "Chameleon Skink"
      },
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "2",
        W: "1",
        BS: "5",
        Ld: "6",
        WS: "2",
        Name: "Patrol Leader"
      }
    ],
    troopType: "RI",
    page: "LM, p. 7"
  },
  "champion of ruin": {
    url: "unit/champion-of-ruin",
    stats: [
      {
        A: "3",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "6",
        Name: "Champions of Ruin"
      }
    ],
    troopType: "HI",
    page: "AJ:TMoC, p. 36"
  },
  "chaos chariot": {
    url: "unit/chaos-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Chaos Charioteer (x2)"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Chaos Steed (x2)"
      }
    ],
    troopType: "HCh",
    page: "RH, p. 71"
  },
  "chaos cultists": {
    url: "unit/chaos-cultists",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Chaos Cultist"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Apostle"
      }
    ],
    troopType: "RI",
    page: "AJ:TMoC, p. 45"
  },
  "chaos dragon": {
    url: "unit/chaos-dragon",
    stats: [
      {
        A: "6",
        I: "4",
        M: "6",
        S: "7",
        T: "(+1)",
        W: "(+6)",
        BS: "-",
        Ld: "-",
        WS: "6",
        Name: "Chaos Dragon"
      }
    ],
    troopType: "Be",
    page: "RH, p. 74"
  },
  "chaos furies": {
    url: "unit/chaos-furies",
    stats: [
      {
        A: "1",
        I: "4",
        M: "4",
        S: "4",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "5",
        WS: "3",
        Name: "Chaos Fury"
      }
    ],
    troopType: "RI",
    page: "DoC, p. 25"
  },
  "chaos giant": {
    url: "unit/chaos-giant",
    stats: [
      {
        A: "*",
        I: "2",
        M: "6",
        S: "6",
        T: "7",
        W: "6",
        BS: "1",
        Ld: "10",
        WS: "3",
        Name: "Giant"
      }
    ],
    troopType: "Be",
    page: "RH, p. 108"
  },
  "chaos knights": {
    url: "unit/chaos-knights",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Chaos Knight"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Champion"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Chaos Steed"
      }
    ],
    troopType: "HCa",
    page: "RH, p. 67"
  },
  "chaos lord": {
    url: "unit/chaos-lord",
    stats: [
      {
        A: "5",
        I: "6",
        M: "4",
        S: "5",
        T: "5",
        W: "4",
        BS: "3",
        Ld: "9",
        WS: "7",
        Name: "Chaos Lord"
      }
    ],
    troopType: "HI",
    page: "RH, p. 56"
  },
  "chaos marauders": {
    url: "unit/chaos-marauders",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "4",
        Name: "Chaos Marauder"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Marauder Headman"
      }
    ],
    troopType: "RI",
    page: "AJ:TRoW, p. 38"
  },
  "chaos ogres": {
    url: "unit/chaos-ogres",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Chaos Ogre"
      },
      {
        A: "4",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Champion"
      }
    ],
    troopType: "MI",
    page: "RH, p. 64"
  },
  "chaos spawn": {
    url: "unit/chaos-spawn",
    stats: [
      {
        A: "D6",
        I: "3",
        M: "2D6+1",
        S: "4",
        T: "5",
        W: "3",
        BS: "0",
        Ld: "10",
        WS: "3",
        Name: "Chaos Spawn"
      }
    ],
    troopType: "MI",
    page: "RH, p. 66"
  },
  "chaos steed": {
    url: "unit/chaos-steed",
    stats: [
      {
        A: "1",
        I: "3",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Chaos Steed"
      }
    ],
    troopType: "HCa",
    page: "RH, p. 59"
  },
  "chaos trolls": {
    url: "unit/chaos-trolls",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "1",
        Ld: "6",
        WS: "3",
        Name: "Chaos Troll"
      }
    ],
    troopType: "MI",
    page: "RH, p. 65"
  },
  "chaos warhound handler": {
    url: "unit/chaos-warhound-handler",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Chaos Warhound Handler"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "6",
        WS: "4",
        Name: "Chaos Warhound"
      }
    ],
    troopType: "RI",
    page: "RH, p. 70"
  },
  "chaos warhounds": {
    url: "unit/chaos-warhounds",
    stats: [
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "6",
        WS: "4",
        Name: "Chaos Warhound"
      }
    ],
    troopType: "WB",
    page: "RH, p. 70 & 102"
  },
  "chaos warriors": {
    url: "unit/chaos-warriors",
    stats: [
      {
        A: "1",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Chaos Warrior"
      },
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Champion"
      }
    ],
    troopType: "HI",
    page: "RH, p. 60"
  },
  "chapter master": {
    url: "unit/chapter-master",
    stats: [
      {
        A: "3",
        I: "5",
        M: "-",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Chapter Master"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 50"
  },
  "chariot of tzeentch": {
    url: "unit/chariot-of-tzeentch",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "4",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot of Tzeentch"
      },
      {
        A: "2",
        I: "4",
        M: "1",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Screamer (x2)"
      }
    ],
    troopType: "HCh",
    page: "DoC, p. 22"
  },
  "chieftain of ruin": {
    url: "unit/chieftain-of-ruin",
    stats: [
      {
        A: "3",
        I: "4",
        M: "5",
        S: "4",
        T: "5",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Chieftain of Ruin"
      }
    ],
    troopType: "HI",
    page: "AJ:TMoC, p. 37"
  },
  "chieftain's chariot": {
    url: "unit/chieftains-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "4",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chieftain's Chariot"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "-",
        WS: "5",
        Name: "Charioteer (x1)"
      },
      {
        A: "2",
        I: "4",
        M: "8",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Chracian Lion (x2)"
      }
    ],
    troopType: "HCh",
    page: "AJ:HER, p. 38"
  },
  chimera: {
    url: "unit/chimera",
    stats: [
      {
        A: "6",
        I: "3",
        M: "6",
        S: "6",
        T: "5",
        W: "5",
        BS: "0",
        Ld: "5",
        WS: "4",
        Name: "Chimera"
      }
    ],
    troopType: "MCr",
    page: "RH, p. 75"
  },
  "chosen chaos chariot": {
    url: "unit/chosen-chaos-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Chosen Charioteer (x2)"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Chaos Steed (x2)"
      }
    ],
    troopType: "HCh",
    page: "AJ:WoC, p. 42"
  },
  "chosen chaos knights": {
    url: "unit/chosen-chaos-knights",
    stats: [
      {
        A: "2",
        I: "4",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Chosen Chaos Knight"
      },
      {
        A: "3",
        I: "4",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Champion"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Chaos Steed"
      }
    ],
    troopType: "HCa",
    page: "RH, p. 68"
  },
  "chosen chaos warriors": {
    url: "unit/chosen-chaos-warriors",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Chosen Chaos Warrior"
      },
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Champion"
      }
    ],
    troopType: "HI",
    page: "RH, p. 61"
  },
  "chracian chieftain": {
    url: "unit/chracian-chieftain",
    stats: [
      {
        A: "3",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "3",
        BS: "4",
        Ld: "9",
        WS: "6",
        Name: "Chracian Chieftain"
      }
    ],
    troopType: "HI",
    page: "AJ:HER, p. 38"
  },
  "chracian woodsmen": {
    url: "unit/chracian-woodsmen",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Chracian Woodsman"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Chracian Captain"
      }
    ],
    troopType: "RI",
    page: "AJ:HER, p. 43"
  },
  clanrats: {
    url: "unit/clanrats",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "4",
        WS: "3",
        Name: "Clanrat"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Clawleader"
      }
    ],
    troopType: "RI",
    page: "SK, p. 7"
  },
  cockatrice: {
    url: "unit/cockatrice",
    stats: [
      {
        A: "6",
        I: "6",
        M: "4",
        S: "4",
        T: "5",
        W: "4",
        BS: "5",
        Ld: "6",
        WS: "4",
        Name: "Cockatrice"
      }
    ],
    troopType: "MCr",
    page: "RH, p. 106"
  },
  "cold one dark elves": {
    url: "unit/cold-one-dark-elves",
    stats: [
      {
        A: "2",
        I: "2",
        M: "7",
        S: "4",
        T: "(+1)",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Cold One"
      }
    ],
    troopType: "HCa",
    page: "DE, p. 8"
  },
  "cold one lizardmen": {
    url: "unit/cold-one-lizardmen",
    stats: [
      {
        A: "2",
        I: "2",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Cold One"
      }
    ],
    troopType: "HCa",
    page: "LM, p. 5"
  },
  "cold one chariot": {
    url: "unit/cold-one-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "5",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Knight Charioteer (x2)"
      },
      {
        A: "2",
        I: "2",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Cold One (x2)"
      }
    ],
    troopType: "HCh",
    page: "DE, p. 16"
  },
  "cold one knights": {
    url: "unit/cold-one-knights",
    stats: [
      {
        A: "1",
        I: "5",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Cold One Knight"
      },
      {
        A: "2",
        I: "5",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Dread Knight"
      },
      {
        A: "2",
        I: "2",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Cold One"
      }
    ],
    troopType: "HCa",
    page: "DE, p. 13"
  },
  "cold one riders": {
    url: "unit/cold-one-riders",
    stats: [
      {
        A: "2",
        I: "2",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "8",
        WS: "4",
        Name: "Cold One Rider"
      },
      {
        A: "3",
        I: "2",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "8",
        WS: "4",
        Name: "Pack Leader"
      },
      {
        A: "2",
        I: "2",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Cold One"
      }
    ],
    troopType: "HCa",
    page: "LM, p. 10"
  },
  "common troll mob": {
    url: "unit/common-troll-mob",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "1",
        Ld: "6",
        WS: "3",
        Name: "Common Troll"
      }
    ],
    troopType: "MI",
    page: "RH, p. 28"
  },
  "corpse cart": {
    url: "unit/corpse-cart",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "4",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Corpse Cart"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "0",
        Ld: "5",
        WS: "3",
        Name: "Corpsemaster (x1)"
      },
      {
        A: "2D6",
        I: "1",
        M: "4",
        S: "3",
        T: "-",
        W: "-",
        BS: "0",
        Ld: "-",
        WS: "1",
        Name: "The Restless Dead"
      }
    ],
    troopType: "HCh",
    page: "VC, p. 18"
  },
  "coven throne": {
    url: "unit/coven-throne",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Coven Throne"
      },
      {
        A: "2",
        I: "5",
        M: "-",
        S: "5",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Pallid Handmaidens (x2)"
      },
      {
        A: "D6",
        I: "1",
        M: "6",
        S: "3",
        T: "-",
        W: "-",
        BS: "0",
        Ld: "-",
        WS: "3",
        Name: "Spirit Horde"
      }
    ],
    troopType: "HCh",
    page: "VC, p. 16"
  },
  "crane gunner teams": {
    url: "unit/crane-gunner-teams",
    stats: [
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Crane Gunner Team"
      }
    ],
    troopType: "RI",
    page: "AJ:TBotGB, p. 46"
  },
  "crypt ghouls": {
    url: "unit/crypt-ghouls",
    stats: [
      {
        A: "2",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Crypt Ghoul"
      },
      {
        A: "3",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Crypt Ghast"
      }
    ],
    troopType: "RI",
    page: "VC, p. 11"
  },
  "crypt horrors": {
    url: "unit/crypt-horrors",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "4",
        T: "5",
        W: "3",
        BS: "0",
        Ld: "5",
        WS: "3",
        Name: "Crypt Horror"
      },
      {
        A: "4",
        I: "2",
        M: "6",
        S: "4",
        T: "5",
        W: "3",
        BS: "0",
        Ld: "5",
        WS: "3",
        Name: "Crypt Haunter"
      }
    ],
    troopType: "MI",
    page: "VC, p. 11"
  },
  "cult magister": {
    url: "unit/cult-magister",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "2",
        Ld: "8",
        WS: "5",
        Name: "Cult Magister"
      }
    ],
    troopType: "RI",
    page: "AJ:TMoC, p. 44"
  },
  cygor: {
    url: "unit/cygor",
    stats: [
      {
        A: "4",
        I: "3",
        M: "7",
        S: "6",
        T: "6",
        W: "6",
        BS: "1",
        Ld: "8",
        WS: "2",
        Name: "Cygor"
      }
    ],
    troopType: "Be",
    page: "RH, p. 107"
  },
  "daemon prince daemons of chaos": {
    url: "unit/daemon-prince-daemons-of-chaos",
    stats: [
      {
        A: "5",
        I: "7",
        M: "6",
        S: "6",
        T: "5",
        W: "4",
        BS: "5",
        Ld: "9",
        WS: "7",
        Name: "Daemon Prince"
      }
    ],
    troopType: "MI",
    page: "DoC, p. 24"
  },
  "daemon prince warriors of chaos": {
    url: "unit/daemon-prince-warriors-of-chaos",
    stats: [
      {
        A: "5",
        I: "7",
        M: "6",
        S: "6",
        T: "5",
        W: "5",
        BS: "5",
        Ld: "9",
        WS: "7",
        Name: "Daemon Prince"
      }
    ],
    troopType: "MCr",
    page: "RH, p. 57"
  },
  "daemon slayer": {
    url: "unit/daemon-slayer",
    stats: [
      {
        A: "4",
        I: "5",
        M: "3",
        S: "4",
        T: "5",
        W: "3",
        BS: "3",
        Ld: "10",
        WS: "7",
        Name: "Daemon Slayer"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 17"
  },
  "daemonettes of slaanesh": {
    url: "unit/daemonettes-of-slaanesh",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Daemonette"
      },
      {
        A: "2",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Alluress"
      }
    ],
    troopType: "RI",
    page: "DoC, p. 15"
  },
  "daemonic herald of khorne": {
    url: "unit/daemonic-herald-of-khorne",
    stats: [
      {
        A: "3",
        I: "6",
        M: "5",
        S: "5",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "8",
        WS: "7",
        Name: "Herald of Khorne"
      }
    ],
    troopType: "HI",
    page: "DoC, p. 4"
  },
  "daemonic herald of nurgle": {
    url: "unit/daemonic-herald-of-nurgle",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "5",
        T: "5",
        W: "2",
        BS: "5",
        Ld: "8",
        WS: "5",
        Name: "Herald of Nurgle"
      }
    ],
    troopType: "RI",
    page: "DoC, p. 10"
  },
  "daemonic herald of slaanesh": {
    url: "unit/daemonic-herald-of-slaanesh",
    stats: [
      {
        A: "3",
        I: "6",
        M: "6",
        S: "4",
        T: "3",
        W: "2",
        BS: "4",
        Ld: "8",
        WS: "6",
        Name: "Herald of Slaanesh"
      }
    ],
    troopType: "RI",
    page: "DoC, p. 14"
  },
  "daemonic herald of tzeentch": {
    url: "unit/daemonic-herald-of-tzeentch",
    stats: [
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "4",
        Ld: "8",
        WS: "3",
        Name: "Herald of Tzeentch"
      }
    ],
    troopType: "RI",
    page: "DoC, p. 19"
  },
  "daemonic mount": {
    url: "unit/daemonic-mount",
    stats: [
      {
        A: "2",
        I: "3",
        M: "8",
        S: "5",
        T: "-",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Daemonic Mount"
      }
    ],
    troopType: "MCa",
    page: "RH, p. 59"
  },
  "daemonsmith sorcerer": {
    url: "unit/daemonsmith-sorcerer",
    stats: [
      {
        A: "2",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "9",
        WS: "4",
        Name: "Daemonsmith Sorcerer"
      }
    ],
    troopType: "HI",
    page: "CD, p. 3"
  },
  damsel: {
    url: "unit/damsel",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Damsel"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 87"
  },
  "dark elf dreadlord": {
    url: "unit/dark-elf-dreadlord",
    stats: [
      {
        A: "4",
        I: "6",
        M: "5",
        S: "4",
        T: "3",
        W: "3",
        BS: "7",
        Ld: "10",
        WS: "7",
        Name: "Dark Elf Dreadlord"
      }
    ],
    troopType: "RI",
    page: "DE, p. 3"
  },
  "dark elf master": {
    url: "unit/dark-elf-master",
    stats: [
      {
        A: "3",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "2",
        BS: "6",
        Ld: "9",
        WS: "6",
        Name: "Dark Elf Master"
      }
    ],
    troopType: "RI",
    page: "DE, p. 3"
  },
  "dark elf shades": {
    url: "unit/dark-elf-shades",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "5",
        Name: "Shade"
      },
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "6",
        Ld: "8",
        WS: "5",
        Name: "Bloodshade"
      }
    ],
    troopType: "RI",
    page: "DE, p. 11"
  },
  "dark elf warriors": {
    url: "unit/dark-elf-warriors",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Dark Elf Warrior"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Lordling"
      }
    ],
    troopType: "RI",
    page: "DE, p. 9"
  },
  "dark pegasus": {
    url: "unit/dark-pegasus",
    stats: [
      {
        A: "3",
        I: "4",
        M: "8",
        S: "4",
        T: "-",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Dark Pegasus"
      }
    ],
    troopType: "MCa",
    page: "DE, p. 9"
  },
  "dark riders": {
    url: "unit/dark-riders",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Dark Rider"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Herald"
      },
      {
        A: "1",
        I: "4",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Dark Steed"
      }
    ],
    troopType: "LCa",
    page: "DE, p. 13"
  },
  "dark steed": {
    url: "unit/dark-steed",
    stats: [
      {
        A: "1",
        I: "4",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Dark Steed"
      }
    ],
    troopType: "LCa",
    page: "DE, p. 8"
  },
  "death hag": {
    url: "unit/death-hag",
    stats: [
      {
        A: "3",
        I: "7",
        M: "5",
        S: "4",
        T: "3",
        W: "2",
        BS: "6",
        Ld: "8",
        WS: "6",
        Name: "Death Hag"
      }
    ],
    troopType: "RI",
    page: "DE, p. 6"
  },
  "deathshrieker rocket launcher": {
    url: "unit/deathshrieker-rocket-launcher",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Deathshrieker Rocket Launcher"
      },
      {
        A: "3",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Chaos Dwarf Crew"
      }
    ],
    troopType: "WM",
    page: "CD, p. 14"
  },
  "deepwood hound": {
    url: "unit/deepwood-hound",
    stats: [
      {
        A: "1",
        I: "3",
        M: "9",
        S: "3",
        T: "3",
        W: "1",
        BS: "-",
        Ld: "5",
        WS: "4",
        Name: "Deepwood Hound"
      }
    ],
    troopType: "WB",
    page: "AJ:WER, p. 41"
  },
  "deepwood scouts": {
    url: "unit/deepwood-scouts",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Deepwood Scout"
      },
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "4",
        Name: "Lord's Bowman"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 128"
  },
  demigryph: {
    url: "unit/demigryph",
    stats: [
      {
        A: "3",
        I: "4",
        M: "7",
        S: "5",
        T: "-",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Demigryph"
      }
    ],
    troopType: "MCa",
    page: "FoF, p. 56"
  },
  "demigryph knights": {
    url: "unit/demigryph-knights",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Demigryph Knight"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Demigryph Preceptor"
      },
      {
        A: "3",
        I: "4",
        M: "7",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Demigryph"
      }
    ],
    troopType: "MCa",
    page: "FoF, p. 66"
  },
  "dire wolves": {
    url: "unit/dire-wolves",
    stats: [
      {
        A: "1",
        I: "3",
        M: "9",
        S: "3",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "3",
        WS: "3",
        Name: "Dire Wolf"
      },
      {
        A: "2",
        I: "3",
        M: "9",
        S: "3",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "3",
        WS: "3",
        Name: "Doom Wolf"
      }
    ],
    troopType: "WB",
    page: "VC, p. 14"
  },
  "disc of tzeentch": {
    url: "unit/disc-of-tzeentch",
    stats: [
      {
        A: "3",
        I: "4",
        M: "1",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Disc of Tzeentch"
      }
    ],
    troopType: "LCa",
    page: "DoC, p. 19"
  },
  "doom diver catapult": {
    url: "unit/doom-diver-catapult",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "5",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Doom Diver Catapult"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "4",
        WS: "2",
        Name: "Goblin Crew"
      }
    ],
    troopType: "WM",
    page: "RH, p. 40"
  },
  doombull: {
    url: "unit/doombull",
    stats: [
      {
        A: "5",
        I: "5",
        M: "6",
        S: "6",
        T: "5",
        W: "5",
        BS: "3",
        Ld: "8",
        WS: "6",
        Name: "Doombull"
      }
    ],
    troopType: "MI",
    page: "RH, p. 94"
  },
  "doomfire warlocks": {
    url: "unit/doomfire-warlocks",
    stats: [
      {
        A: "1",
        I: "5",
        M: "-",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Doomfire Warlock"
      },
      {
        A: "2",
        I: "5",
        M: "-",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Master"
      },
      {
        A: "1",
        I: "4",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Dark Steed"
      }
    ],
    troopType: "LCa",
    page: "DE, p. 14"
  },
  doomwheel: {
    url: "unit/doomwheel",
    stats: [
      {
        A: "-",
        I: "-",
        M: "3D6",
        S: "5",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Doomwheel"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Warlock (x1)"
      },
      {
        A: "2D6",
        I: "4",
        M: "-",
        S: "2",
        T: "-",
        W: "-",
        BS: "0",
        Ld: "5",
        WS: "2",
        Name: "Rats"
      }
    ],
    troopType: "HCh",
    page: "SK, p. 17"
  },
  "dragon mage": {
    url: "unit/dragon-mage",
    stats: [
      {
        A: "2",
        I: "5",
        M: "-",
        S: "3",
        T: "5",
        W: "6",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Dragon Mage"
      },
      {
        A: "4",
        I: "4",
        M: "6",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Sun Dragon"
      }
    ],
    troopType: "Be",
    page: "FoF, p. 158"
  },
  "dragon ogre shaggoth": {
    url: "unit/dragon-ogre-shaggoth",
    stats: [
      {
        A: "5",
        I: "4",
        M: "7",
        S: "6",
        T: "5",
        W: "6",
        BS: "2",
        Ld: "9",
        WS: "6",
        Name: "Shaggoth"
      }
    ],
    troopType: "MCr",
    page: "RH, p. 104"
  },
  "dragon ogres": {
    url: "unit/dragon-ogres",
    stats: [
      {
        A: "3",
        I: "2",
        M: "7",
        S: "5",
        T: "4",
        W: "4",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Dragon Ogre"
      },
      {
        A: "4",
        I: "2",
        M: "7",
        S: "5",
        T: "4",
        W: "4",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Shartak"
      }
    ],
    troopType: "MCa",
    page: "RH, p. 101"
  },
  "dragon princes": {
    url: "unit/dragon-princes",
    stats: [
      {
        A: "2",
        I: "5",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Dragon Prince"
      },
      {
        A: "3",
        I: "5",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Drakemaster"
      },
      {
        A: "1",
        I: "4",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Elven Steed"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 170"
  },
  "dragon slayer": {
    url: "unit/dragon-slayer",
    stats: [
      {
        A: "3",
        I: "4",
        M: "3",
        S: "4",
        T: "5",
        W: "2",
        BS: "3",
        Ld: "10",
        WS: "6",
        Name: "Dragon Slayer"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 17"
  },
  dryads: {
    url: "unit/dryads",
    stats: [
      {
        A: "2",
        I: "4",
        M: "6",
        S: "3",
        T: "4",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Dryad"
      },
      {
        A: "3",
        I: "4",
        M: "6",
        S: "3",
        T: "4",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Nymph"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 133"
  },
  duke: {
    url: "unit/duke",
    stats: [
      {
        A: "5",
        I: "5",
        M: "4",
        S: "5",
        T: "4",
        W: "4",
        BS: "3",
        Ld: "9",
        WS: "7",
        Name: "Duke"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 86"
  },
  "dwarf cart": {
    url: "unit/dwarf-cart",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "5",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Dwarf Cart"
      },
      {
        A: "1",
        I: "2",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Dwarf Crew (x1)"
      },
      {
        A: "1",
        I: "3",
        M: "6",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Draft Pony"
      }
    ],
    troopType: "LCh",
    page: "AJ:DMH, p. 45"
  },
  "dwarf warriors": {
    url: "unit/dwarf-warriors",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Dwarf Warrior"
      },
      {
        A: "2",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Veteran"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 19"
  },
  "eagle-claw bolt thrower": {
    url: "unit/eagle-claw-bolt-thrower",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "2",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Eagle-Claw Bolt Thrower"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "2",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Sea Guard Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 178"
  },
  "ellyrian reavers": {
    url: "unit/ellyrian-reavers",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Ellyrian Reaver"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "4",
        Name: "Harbinger"
      },
      {
        A: "1",
        I: "4",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Elven Steed"
      }
    ],
    troopType: "LCa",
    page: "FoF, p. 168"
  },
  "elven archers": {
    url: "unit/elven-archers",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Elven Archer"
      },
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "4",
        Name: "Sentinel"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 161"
  },
  "elven spearmen": {
    url: "unit/elven-spearmen",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Elven Spearman"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Sentinel"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 161"
  },
  "elven steed": {
    url: "unit/elven-steed",
    stats: [
      {
        A: "1",
        I: "4",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Elven Steed"
      }
    ],
    troopType: "LCa",
    page: "FoF, p. 126 & 160"
  },
  "empire archers": {
    url: "unit/empire-archers",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Archer"
      },
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Marksman"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 59"
  },
  "empire engineer": {
    url: "unit/empire-engineer",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Empire Engineer"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 54"
  },
  "empire greatswords": {
    url: "unit/empire-greatswords",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "4",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Greatsword"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "4",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Count's Champion"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 60"
  },
  "empire knights": {
    url: "unit/empire-knights",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Empire Knight"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Preceptor"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Warhorse"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 64"
  },
  "empire road wardens": {
    url: "unit/empire-road-wardens",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Road Warden"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "7",
        WS: "3",
        Name: "Captain"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhorse"
      }
    ],
    troopType: "LCa",
    page: "AJ:EoM, p. 41"
  },
  "empire steam tank": {
    url: "unit/empire-steam-tank",
    stats: [
      {
        A: "-",
        I: "-",
        M: "4",
        S: "6",
        T: "7",
        W: "10",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Steam Tank"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "8",
        WS: "3",
        Name: "Engineer Commander (x1)"
      }
    ],
    troopType: "HCh",
    page: "FoF, p. 68"
  },
  "empire war wagon": {
    url: "unit/empire-war-wagon",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "6",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "War Wagon"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "War Wagon Crew (x6)"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Warhorse (x2)"
      }
    ],
    troopType: "HCh",
    page: "AJ:EoM, p. 42"
  },
  "empire warhorse": {
    url: "unit/empire-warhorse",
    stats: [
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Empire Warhorse"
      }
    ],
    troopType: "LCa",
    page: "FoF, p. 55"
  },
  engineer: {
    url: "unit/engineer",
    stats: [
      {
        A: "2",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "2",
        BS: "5",
        Ld: "9",
        WS: "4",
        Name: "Engineer"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 18"
  },
  "engineer sapper": {
    url: "unit/engineer-sapper",
    stats: [
      {
        A: "2",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "2",
        BS: "5",
        Ld: "9",
        WS: "4",
        Name: "Engineer Sapper"
      }
    ],
    troopType: "HI",
    page: "AJ:DMH, p. 40"
  },
  "enraged troll": {
    url: "unit/enraged-troll",
    stats: [
      {
        A: "3",
        I: "10",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "1",
        Ld: "5",
        WS: "3",
        Name: "Enraged Troll"
      }
    ],
    troopType: "MI",
    page: "BMGC, p. 40"
  },
  "eternal guard": {
    url: "unit/eternal-guard",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Eternal Guard"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Eternal Warden"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 129"
  },
  "exalted champion": {
    url: "unit/exalted-champion",
    stats: [
      {
        A: "4",
        I: "5",
        M: "4",
        S: "5",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "6",
        Name: "Exalted Champion"
      }
    ],
    troopType: "HI",
    page: "RH, p. 56"
  },
  "exalted seeker chariot of slaanesh": {
    url: "unit/exalted-seeker-chariot-of-slaanesh",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "4",
        W: "6",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Exalted Seeker Chariot"
      },
      {
        A: "1",
        I: "5",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Daemonette Crew (x3)"
      },
      {
        A: "1",
        I: "5",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Steed of Slaanesh (x4)"
      }
    ],
    troopType: "HCh",
    page: "DoC, p. 17"
  },
  "exalted sorcerer": {
    url: "unit/exalted-sorcerer",
    stats: [
      {
        A: "2",
        I: "3",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Exalted Sorcerer"
      }
    ],
    troopType: "HI",
    page: "RH, p. 58"
  },
  fanatic: {
    url: "unit/fanatic",
    stats: [
      {
        A: "*",
        I: "5",
        M: "*",
        S: "5",
        T: "3",
        W: "1",
        BS: "*",
        Ld: "10",
        WS: "*",
        Name: "Fanatic"
      }
    ],
    troopType: "RI",
    page: "RH, p. 26"
  },
  "fell bats": {
    url: "unit/fell-bats",
    stats: [
      {
        A: "2",
        I: "3",
        M: "1",
        S: "3",
        T: "3",
        W: "2",
        BS: "0",
        Ld: "3",
        WS: "3",
        Name: "Fell Bat"
      }
    ],
    troopType: "MI",
    page: "VC, p. 12"
  },
  "fiends of slaanesh": {
    url: "unit/fiends-of-slaanesh",
    stats: [
      {
        A: "3",
        I: "6",
        M: "8",
        S: "4",
        T: "4",
        W: "3",
        BS: "0",
        Ld: "7",
        WS: "4",
        Name: "Fiend of Slaanesh"
      }
    ],
    troopType: "MCa",
    page: "DoC, p. 16"
  },
  "fire rain rocket battery": {
    url: "unit/fire-rain-rocket-battery",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Fire Rain Rocket"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Cathayan Artillery Crew (x3)"
      }
    ],
    troopType: "WM",
    page: "AJ:AoGC, p. 39"
  },
  firebelly: {
    url: "unit/firebelly",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "4",
        T: "5",
        W: "4",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Firebelly"
      }
    ],
    troopType: "MI",
    page: "OK, p. 6"
  },
  flagellants: {
    url: "unit/flagellants",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "3",
        Name: "Flagellant"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "3",
        Name: "Prophet of Doom"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 61"
  },
  "flame cannon": {
    url: "unit/flame-cannon",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Flame Cannon"
      },
      {
        A: "3",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Dwarf Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 31"
  },
  "flamers of tzeentch": {
    url: "unit/flamers-of-tzeentch",
    stats: [
      {
        A: "2",
        I: "4",
        M: "6",
        S: "4",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "7",
        WS: "2",
        Name: "Flamer"
      },
      {
        A: "2",
        I: "4",
        M: "6",
        S: "4",
        T: "4",
        W: "2",
        BS: "5",
        Ld: "7",
        WS: "2",
        Name: "Pyroclaster"
      },
      {
        A: "2",
        I: "4",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "5",
        Ld: "7",
        WS: "2",
        Name: "Exalted Flamer"
      }
    ],
    troopType: "RI",
    page: "DoC, p. 21"
  },
  "flamespyre phoenix": {
    url: "unit/flamespyre-phoenix",
    stats: [
      {
        A: "3",
        I: "4",
        M: "2",
        S: "5",
        T: "5",
        W: "5",
        BS: "0",
        Ld: "7",
        WS: "5",
        Name: "Flamespyre Phoenix"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 175"
  },
  "flamespyre phoenix mount": {
    url: "unit/flamespyre-phoenix-mount",
    stats: [
      {
        A: "3",
        I: "4",
        M: "2",
        S: "5",
        T: "(+2)",
        W: "(+3)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Flamespyre Phoenix (Mount)"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 175"
  },
  "flesh hounds of khorne": {
    url: "unit/flesh-hounds-of-khorne",
    stats: [
      {
        A: "2",
        I: "4",
        M: "8",
        S: "4",
        T: "4",
        W: "2",
        BS: "0",
        Ld: "7",
        WS: "5",
        Name: "Flesh Hound"
      }
    ],
    troopType: "HCa",
    page: "DoC, p. 5"
  },
  "forest cat": {
    url: "unit/forest-cat",
    stats: [
      {
        A: "1",
        I: "4",
        M: "7",
        S: "3",
        T: "3",
        W: "1",
        BS: "-",
        Ld: "5",
        WS: "4",
        Name: "Forest Cat"
      }
    ],
    troopType: "WB",
    page: "AJ:WER, p. 41"
  },
  "forest dragon": {
    url: "unit/forest-dragon",
    stats: [
      {
        A: "6",
        I: "4",
        M: "6",
        S: "7",
        T: "(+3)",
        W: "(+6)",
        BS: "-",
        Ld: "-",
        WS: "6",
        Name: "Forest Dragons"
      }
    ],
    troopType: "Be",
    page: "FoF, p. 138"
  },
  forsaken: {
    url: "unit/forsaken",
    stats: [
      {
        A: "D3",
        I: "3",
        M: "5",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "8",
        WS: "4",
        Name: "Forsaken"
      }
    ],
    troopType: "HI",
    page: "RH, p. 63"
  },
  "free company militia": {
    url: "unit/free-company-militia",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Militia Fighter"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Militia Leader"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 59"
  },
  "freeblade knights": {
    url: "unit/freeblade-knights",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Freeblade Knight"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Commander"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhorse"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Warhorse"
      }
    ],
    troopType: "HCa",
    page: "AJ:TWoSF, p. 40"
  },
  "frostheart phoenix": {
    url: "unit/frostheart-phoenix",
    stats: [
      {
        A: "4",
        I: "3",
        M: "2",
        S: "6",
        T: "6",
        W: "5",
        BS: "0",
        Ld: "8",
        WS: "6",
        Name: "Frostheart Phoenix"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 176"
  },
  "frostheart phoenix mount": {
    url: "unit/frostheart-phoenix-mount",
    stats: [
      {
        A: "4",
        I: "3",
        M: "2",
        S: "6",
        T: "(+3)",
        W: "(+3)",
        BS: "-",
        Ld: "-",
        WS: "6",
        Name: "Frostheart Phoenix (Mount)"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 176"
  },
  "frydaal the chainmaker": {
    url: "unit/frydaal-the-chainmaker",
    stats: [
      {
        A: "4",
        I: "5",
        M: "4",
        S: "5",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "6",
        Name: "Frydaal The Chainmaker"
      }
    ],
    troopType: "HI",
    page: "AJ:WoC, p. 35"
  },
  galrauch: {
    url: "unit/galrauch",
    stats: [
      {
        A: "6",
        I: "4",
        M: "6",
        S: "6",
        T: "6",
        W: "6",
        BS: "3",
        Ld: "9",
        WS: "6",
        Name: "Galrauch"
      }
    ],
    troopType: "Be",
    page: "AJ:WoC, p. 36"
  },
  "gargantuan treeman": {
    url: "unit/gargantuan-treeman",
    stats: [
      {
        A: "6",
        I: "1",
        M: "5",
        S: "6",
        T: "7",
        W: "7",
        BS: "4",
        Ld: "10",
        WS: "6",
        Name: "Gargantuan Treeman"
      }
    ],
    troopType: "Be",
    page: "AJ:TRoB, p. 43"
  },
  "gargantuan treeman ancient": {
    url: "unit/gargantuan-treeman-ancient",
    stats: [
      {
        A: "4",
        I: "1",
        M: "5",
        S: "6",
        T: "7",
        W: "7",
        BS: "5",
        Ld: "10",
        WS: "5",
        Name: "Gargantuan Treeman Ancient"
      }
    ],
    troopType: "Be",
    page: "AJ:TRoB, p. 42"
  },
  "gate keeper": {
    url: "unit/gate-keeper",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "8",
        WS: "6",
        Name: "Gate Keeper"
      }
    ],
    troopType: "HI",
    page: "AJ:AoGC, p. 30"
  },
  "gate master": {
    url: "unit/gate-master",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "4",
        Ld: "9",
        WS: "7",
        Name: "Gate Master"
      }
    ],
    troopType: "HI",
    page: "AJ:AoGC, p. 30"
  },
  "general hans von löwenhacke": {
    url: "unit/general-hans-von-loewenhacke",
    stats: [
      {
        A: "4",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "5",
        Ld: "10",
        WS: "6",
        Name: "General Hans von Löwenhacke"
      }
    ],
    troopType: "RI",
    page: "AJ:EoM, p. 37"
  },
  "general of the empire": {
    url: "unit/general-of-the-empire",
    stats: [
      {
        A: "3",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "5",
        Ld: "10",
        WS: "5",
        Name: "General of the Empire"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 48"
  },
  ghorgon: {
    url: "unit/ghorgon",
    stats: [
      {
        A: "5",
        I: "4",
        M: "7",
        S: "6",
        T: "7",
        W: "6",
        BS: "0",
        Ld: "9",
        WS: "4",
        Name: "Ghorgon"
      }
    ],
    troopType: "Be",
    page: "RH, p. 110"
  },
  "ghorros warhoof": {
    url: "unit/ghorros-warhoof",
    stats: [
      {
        A: "4",
        I: "4",
        M: "8",
        S: "5",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Ghorros Warhoof"
      }
    ],
    troopType: "HCa",
    page: "AJ:BB, p. 37"
  },
  giant: {
    url: "unit/giant",
    stats: [
      {
        A: "*",
        I: "2",
        M: "6",
        S: "6",
        T: "7",
        W: "6",
        BS: "1",
        Ld: "10",
        WS: "3",
        Name: "Giant"
      }
    ],
    troopType: "Be",
    page: "OK, p. 17, RH, p. 38"
  },
  "giant cave squig": {
    url: "unit/giant-cave-squig",
    stats: [
      {
        A: "3",
        I: "3",
        M: "3D6",
        S: "5",
        T: "-",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Giant Cave Squig"
      }
    ],
    troopType: "MCa",
    page: "RH, p. 20"
  },
  "giant rats": {
    url: "unit/giant-rats",
    stats: [
      {
        A: "1",
        I: "4",
        M: "6",
        S: "2",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "3",
        WS: "2",
        Name: "Giant Rat"
      },
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Packmaster"
      }
    ],
    troopType: "WB",
    page: "SK, p. 12"
  },
  "giant wolf": {
    url: "unit/giant-wolf",
    stats: [
      {
        A: "1",
        I: "3",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Giant Wolf"
      }
    ],
    troopType: "LCa",
    page: "CD, p. 5, RH, p. 19"
  },
  "gigantic spawn of chaos": {
    url: "unit/gigantic-spawn-of-chaos",
    stats: [
      {
        A: "D6+1",
        I: "3",
        M: "3D6",
        S: "6",
        T: "6",
        W: "6",
        BS: "0",
        Ld: "10",
        WS: "3",
        Name: "Gigantic Spawn"
      }
    ],
    troopType: "Be",
    page: "AJ:WoC, p. 43"
  },
  "gigantic spider": {
    url: "unit/gigantic-spider",
    stats: [
      {
        A: "3",
        I: "4",
        M: "7",
        S: "4",
        T: "-",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Gigantic Spider"
      }
    ],
    troopType: "LCa",
    page: "RH, p. 20"
  },
  "glade captain": {
    url: "unit/glade-captain",
    stats: [
      {
        A: "3",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "2",
        BS: "6",
        Ld: "9",
        WS: "6",
        Name: "Glade Captain"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 120"
  },
  "glade guard": {
    url: "unit/glade-guard",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Glade Guard"
      },
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "4",
        Name: "Lord's Bowman"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 128"
  },
  "glade lord": {
    url: "unit/glade-lord",
    stats: [
      {
        A: "4",
        I: "6",
        M: "5",
        S: "4",
        T: "3",
        W: "3",
        BS: "7",
        Ld: "10",
        WS: "7",
        Name: "Glade Lord"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 120"
  },
  "glade riders": {
    url: "unit/glade-riders",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Glade Rider"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "4",
        Name: "Glade Knight"
      },
      {
        A: "1",
        I: "4",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Elven Steed"
      }
    ],
    troopType: "LCa",
    page: "FoF, p. 134"
  },
  "gnoblar fighters": {
    url: "unit/gnoblar-fighters",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "2",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Gnoblar Fighter"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "2",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Groinbiter"
      }
    ],
    troopType: "RI",
    page: "OK, p. 10"
  },
  "gnoblar scraplauncher": {
    url: "unit/gnoblar-scraplauncher",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Scraplauncher"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "2",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Gnoblar Scrapper (x7)"
      },
      {
        A: "3",
        I: "2",
        M: "6",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Rhinox (x1)"
      }
    ],
    troopType: "HCh",
    page: "OK, p. 14"
  },
  "gnoblar trappers": {
    url: "unit/gnoblar-trappers",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "2",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Gnoblar Trapper"
      },
      {
        A: "1",
        I: "3",
        M: "4",
        S: "2",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "5",
        WS: "2",
        Name: "Snarefinger"
      }
    ],
    troopType: "RI",
    page: "OK, p. 9"
  },
  "goblin bigboss": {
    url: "unit/goblin-bigboss",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "6",
        WS: "4",
        Name: "Goblin Bigboss"
      }
    ],
    troopType: "RI",
    page: "RH, p. 15"
  },
  "goblin bolt throwa": {
    url: "unit/goblin-bolt-throwa",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "5",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Bolt Throwa"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "4",
        WS: "2",
        Name: "Goblin Crew"
      }
    ],
    troopType: "WM",
    page: "RH, p. 40"
  },
  "goblin mob": {
    url: "unit/goblin-mob",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Goblin"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "2",
        Name: "Boss"
      }
    ],
    troopType: "RI",
    page: "RH, p. 23"
  },
  "goblin oddgit": {
    url: "unit/goblin-oddgit",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Goblin Oddgit"
      }
    ],
    troopType: "RI",
    page: "RH, p. 16"
  },
  "goblin oddnob": {
    url: "unit/goblin-oddnob",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Goblin Oddnob"
      }
    ],
    troopType: "RI",
    page: "RH, p. 16"
  },
  "goblin rock lobber": {
    url: "unit/goblin-rock-lobber",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Rock Lobber"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "4",
        BS: "3",
        Ld: "4",
        WS: "2",
        Name: "Goblin Crew"
      }
    ],
    troopType: "WM",
    page: "RH, p. 41"
  },
  "goblin spider rider mob": {
    url: "unit/goblin-spider-rider-mob",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Spider Rider"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "2",
        Name: "Boss"
      },
      {
        A: "1",
        I: "4",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Giant Spider"
      }
    ],
    troopType: "LCa",
    page: "RH, p. 30"
  },
  "goblin warboss": {
    url: "unit/goblin-warboss",
    stats: [
      {
        A: "4",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Goblin Warboss"
      }
    ],
    troopType: "RI",
    page: "RH, p. 15"
  },
  "goblin wolf chariot": {
    url: "unit/goblin-wolf-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "4",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "6",
        WS: "2",
        Name: "Goblin Crew (x3)"
      },
      {
        A: "1",
        I: "3",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Giant Wolves (x2)"
      }
    ],
    troopType: "LCh",
    page: "RH, p. 34"
  },
  "goblin wolf rider mob": {
    url: "unit/goblin-wolf-rider-mob",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Wolf Rider"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "2",
        Name: "Boss"
      },
      {
        A: "1",
        I: "3",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Giant Wolf"
      }
    ],
    troopType: "LCa",
    page: "RH, p. 31"
  },
  "gor herd": {
    url: "unit/gor-herd",
    stats: [
      {
        A: "1",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "2",
        Ld: "6",
        WS: "4",
        Name: "Gor"
      },
      {
        A: "2",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "2",
        Ld: "7",
        WS: "4",
        Name: "True-horn"
      }
    ],
    troopType: "RI",
    page: "RH, p. 97"
  },
  "gorebeast chariot": {
    url: "unit/gorebeast-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Chaos Charioteer (x2)"
      },
      {
        A: "3",
        I: "2",
        M: "6",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Gorebeast (x1)"
      }
    ],
    troopType: "HCh",
    page: "RH, p. 72"
  },
  gorebull: {
    url: "unit/gorebull",
    stats: [
      {
        A: "4",
        I: "4",
        M: "6",
        S: "5",
        T: "5",
        W: "4",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Gorebull"
      }
    ],
    troopType: "MI",
    page: "RH, p. 94"
  },
  gorger: {
    url: "unit/gorger",
    stats: [
      {
        A: "4",
        I: "2",
        M: "6",
        S: "5",
        T: "5",
        W: "4",
        BS: "0",
        Ld: "8",
        WS: "3",
        Name: "Gorger"
      }
    ],
    troopType: "MCr",
    page: "OK, p. 19"
  },
  "grail knights": {
    url: "unit/grail-knights",
    stats: [
      {
        A: "2",
        I: "5",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "2",
        Ld: "9",
        WS: "6",
        Name: "Grail Knight"
      },
      {
        A: "3",
        I: "5",
        M: "-",
        S: "4",
        T: "4",
        W: "1",
        BS: "2",
        Ld: "9",
        WS: "6",
        Name: "Grail Guardian"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Bretonnian Warhorse"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 97"
  },
  "grand master": {
    url: "unit/grand-master",
    stats: [
      {
        A: "4",
        I: "6",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "6",
        Name: "Grand Master"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 50"
  },
  "grave guard": {
    url: "unit/grave-guard",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Grave Guard"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Seneschal"
      }
    ],
    troopType: "HI",
    page: "VC, p. 9"
  },
  "great bray-shaman": {
    url: "unit/great-bray-shaman",
    stats: [
      {
        A: "2",
        I: "4",
        M: "5",
        S: "4",
        T: "5",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Great Bray-Shaman"
      }
    ],
    troopType: "RI",
    page: "RH, p. 93"
  },
  "great cannon empire": {
    url: "unit/great-cannon",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Great Cannon"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Gun Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 71"
  },
  "great eagle": {
    url: "unit/great-eagle",
    stats: [
      {
        A: "3",
        I: "4",
        M: "2",
        S: "4",
        T: "4",
        W: "3",
        BS: "0",
        Ld: "6",
        WS: "5",
        Name: "Great Eagle"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 139 & 177"
  },
  "great eagle mount": {
    url: "unit/great-eagle-mount",
    stats: [
      {
        A: "3",
        I: "4",
        M: "2",
        S: "4",
        T: "(+1)",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Great Eagle (Mount)"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 139 & 177"
  },
  "great stag": {
    url: "unit/great-stag",
    stats: [
      {
        A: "2",
        I: "4",
        M: "8",
        S: "5",
        T: "(+1)",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Great Stag"
      }
    ],
    troopType: "MCa",
    page: "FoF, p. 126"
  },
  "great taurus": {
    url: "unit/great-taurus",
    stats: [
      {
        A: "3",
        I: "3",
        M: "6",
        S: "5",
        T: "-",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Great Taurus"
      }
    ],
    troopType: "Be",
    page: "CD, p. 12"
  },
  "great unclean one": {
    url: "unit/great-unclean-one",
    stats: [
      {
        A: "5",
        I: "4",
        M: "5",
        S: "6",
        T: "7",
        W: "7",
        BS: "3",
        Ld: "9",
        WS: "6",
        Name: "Great Unclean One"
      }
    ],
    troopType: "Be",
    page: "DoC, p. 9"
  },
  "grey seer": {
    url: "unit/grey-seer",
    stats: [
      {
        A: "2",
        I: "5",
        M: "5",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Grey Seer"
      }
    ],
    troopType: "RI",
    page: "SK, p. 3"
  },
  "griffon empire": {
    url: "unit/griffon-empire",
    stats: [
      {
        A: "4",
        I: "5",
        M: "6",
        S: "5",
        T: "(+1)",
        W: "(+3)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Griffon"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 70"
  },
  "griffon high elves": {
    url: "unit/griffon-high-elves",
    stats: [
      {
        A: "4",
        I: "5",
        M: "6",
        S: "5",
        T: "(+2)",
        W: "(+3)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Griffon"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 173"
  },
  "grudge thrower": {
    url: "unit/grudge-thrower",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "7",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Grudge Thrower"
      },
      {
        A: "3",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Dwarf Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 30"
  },
  "guardians of talsyn": {
    url: "unit/guardians-of-talsyn",
    stats: [
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Guardian of Talsyn"
      },
      {
        A: "3",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Watchmaster"
      }
    ],
    troopType: "RI",
    page: "AJ:WER, p. 39"
  },
  "gutter runners": {
    url: "unit/gutter-runners",
    stats: [
      {
        A: "1",
        I: "5",
        M: "6",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "4",
        Name: "Gutter Runner"
      },
      {
        A: "2",
        I: "5",
        M: "6",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "4",
        Name: "Assassin"
      }
    ],
    troopType: "RI",
    page: "SK, p. 13"
  },
  gyrobomber: {
    url: "unit/gyrobomber",
    stats: [
      {
        A: "2",
        I: "2",
        M: "1",
        S: "4",
        T: "5",
        W: "4",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Gyrobomber"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 29"
  },
  gyrocopter: {
    url: "unit/gyrocopter",
    stats: [
      {
        A: "2",
        I: "2",
        M: "1",
        S: "4",
        T: "5",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Gyrocopter"
      }
    ],
    troopType: "MCa",
    page: "FoF, p. 28"
  },
  hammerers: {
    url: "unit/hammerers",
    stats: [
      {
        A: "1",
        I: "3",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Hammerer"
      },
      {
        A: "2",
        I: "3",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Royal Champion"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 23"
  },
  "handmaiden of the everqueen": {
    url: "unit/handmaiden-of-the-everqueen",
    stats: [
      {
        A: "2",
        I: "6",
        M: "5",
        S: "4",
        T: "3",
        W: "2",
        BS: "7",
        Ld: "8",
        WS: "6",
        Name: "Handmaiden of the Everqueen"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 159"
  },
  "har ganeth executioners": {
    url: "unit/har-ganeth-executioners",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Executioner"
      },
      {
        A: "2",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Draich Master"
      }
    ],
    troopType: "RI",
    page: "DE, p. 11"
  },
  "harald gemunsen": {
    url: "unit/harald-gemunsen",
    stats: [
      {
        A: "4",
        I: "6",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "7",
        Name: "Harald Gemunsen"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Warhorse"
      }
    ],
    troopType: "HCa",
    page: "AJ:EoM, p. 35"
  },
  "harbinger of doom": {
    url: "unit/harbinger-of-doom",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "2",
        Ld: "8",
        WS: "5",
        Name: "Harbinger of Doom"
      }
    ],
    troopType: "RI",
    page: "AJ:EoM, p. 38"
  },
  harpies: {
    url: "unit/harpies",
    stats: [
      {
        A: "2",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "6",
        WS: "3",
        Name: "Harpy"
      }
    ],
    troopType: "RI",
    page: "RH, p. 98, DE, p. 12"
  },
  "hell pit abomination": {
    url: "unit/hell-pit-abomination",
    stats: [
      {
        A: "D6+1",
        I: "4",
        M: "3D6",
        S: "6",
        T: "5",
        W: "6",
        BS: "1",
        Ld: "8",
        WS: "3",
        Name: "Hell Pit Abomination"
      }
    ],
    troopType: "Be",
    page: "SK, p. 18"
  },
  "hell pit abomination renegade": {
    url: "unit/hell-pit-abomination-renegade",
    stats: [
      {
        A: "D6+1",
        I: "4",
        M: "3D6",
        S: "6",
        T: "6",
        W: "6",
        BS: "1",
        Ld: "8",
        WS: "3",
        Name: "Hell Pit Abomination"
      }
    ],
    troopType: "Be",
    page: "SK, p. 18"
  },
  hellcannon: {
    url: "unit/hellcannon",
    stats: [
      {
        A: "5",
        I: "1",
        M: "3",
        S: "5",
        T: "6",
        W: "5",
        BS: "3",
        Ld: "4",
        WS: "4",
        Name: "Hellcannon"
      },
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "9",
        WS: "4",
        Name: "Chaos Dwarf Handlers (x3)"
      }
    ],
    troopType: "Be",
    page: "RH, p. 76"
  },
  "hellflayer of slaanesh": {
    url: "unit/hellflayer-of-slaanesh",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "4",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Hellflayer"
      },
      {
        A: "2",
        I: "5",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Exalted Alluress"
      },
      {
        A: "1",
        I: "5",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Daemonette Crew (x2)"
      },
      {
        A: "1",
        I: "5",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Steed of Slaanesh (x2)"
      }
    ],
    troopType: "LCh",
    page: "DoC, p. 16"
  },
  herdstone: {
    url: "unit/herdstone",
    stats: [
      {
        Name: "Herdstone",
        M: "-",
        WS: "-",
        BS: "-",
        S: "-",
        T: "-",
        W: "-",
        I: "-",
        A: "-",
        Ld: "-"
      }
    ],
    page: "AJ:BB, p. 43"
  },
  hexwraiths: {
    url: "unit/hexwraiths",
    stats: [
      {
        A: "1",
        I: "2",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "5",
        WS: "3",
        Name: "Hexwraith"
      },
      {
        Name: "Hellwraith",
        M: "-",
        WS: "3",
        BS: "0",
        S: "3",
        T: "3",
        W: "1",
        I: "2",
        A: "2",
        Ld: "5"
      },
      {
        Name: "Spectral Steed",
        M: "8",
        WS: "2",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "2",
        A: "1",
        Ld: "-"
      }
    ],
    troopType: "LCa",
    page: "VC, p. 15"
  },
  "high beastmaster": {
    url: "unit/high-beastmaster",
    stats: [
      {
        A: "3",
        I: "5",
        M: "-",
        S: "4",
        T: "3",
        W: "3",
        BS: "7",
        Ld: "9",
        WS: "7",
        Name: "High Beastmaster"
      }
    ],
    troopType: "RI",
    page: "DE, p. 5"
  },
  "high priest": {
    url: "unit/high-priest",
    stats: [
      {
        A: "2",
        I: "2",
        M: "4",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "High Priest"
      }
    ],
    troopType: "RI",
    page: "RH, p. 128"
  },
  "high priest of ulric": {
    url: "unit/high-priest-of-ulric",
    stats: [
      {
        A: "3",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "High Priest of Ulric"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 53"
  },
  hippogryph: {
    url: "unit/hippogryph",
    stats: [
      {
        A: "4",
        I: "5",
        M: "7",
        S: "5",
        T: "(+1)",
        W: "(+3)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Hippogryph"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 100"
  },
  "hireling outriders": {
    url: "unit/hireling-outriders",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Hireling Outrider"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Captain"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhorse"
      }
    ],
    troopType: "LCa",
    page: "AJ:TWoSF, p. 41"
  },
  "hobgoblin bolt thrower": {
    url: "unit/hobgoblin-bolt-thrower",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "4",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Bolt Thrower"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Hobgoblin Crew"
      }
    ],
    troopType: "WM",
    page: "CD, p. 16"
  },
  "hobgoblin cutthroats": {
    url: "unit/hobgoblin-cutthroats",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "4",
        WS: "3",
        Name: "Cutthroat"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Boss"
      }
    ],
    troopType: "RI",
    page: "CD, p. 8"
  },
  "hobgoblin khan": {
    url: "unit/hobgoblin-khan",
    stats: [
      {
        A: "3",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "7",
        WS: "5",
        Name: "Hobgoblin Khan"
      }
    ],
    troopType: "RI",
    page: "CD, p. 5"
  },
  "hobgoblin wolf riders": {
    url: "unit/hobgoblin-wolf-riders",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Hobgoblin Wolf Rider"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "6",
        WS: "3",
        Name: "Boss"
      },
      {
        A: "1",
        I: "3",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Giant Wolf"
      }
    ],
    troopType: "LCa",
    page: "CD, p. 9"
  },
  "hounds of orion": {
    url: "unit/hounds-of-orion",
    stats: [
      {
        A: "1",
        I: "4",
        M: "9",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "6",
        WS: "4",
        Name: "Hound of Orion"
      }
    ],
    troopType: "WB",
    page: "AJ:WER, p. 34"
  },
  hunter: {
    url: "unit/hunter",
    stats: [
      {
        A: "4",
        I: "3",
        M: "6",
        S: "5",
        T: "5",
        W: "4",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Hunter"
      }
    ],
    troopType: "MI",
    page: "OK, p. 5"
  },
  "imperial dwarf mercenaries": {
    url: "unit/imperial-dwarf-mercenaries",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Warrior"
      },
      {
        A: "2",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Veteran"
      }
    ],
    troopType: "HI",
    page: "AJ:DMH, p. 43"
  },
  "imperial griffon": {
    url: "unit/imperial-griffon",
    stats: [
      {
        A: "4",
        I: "4",
        M: "6",
        S: "6",
        T: "(+1)",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Imperial Griffon"
      }
    ],
    troopType: "Be",
    page: "FoF, p. 70"
  },
  "imperial ogres": {
    url: "unit/imperial-ogres",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Imperial Ogre"
      },
      {
        A: "4",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Ogre Captain"
      }
    ],
    troopType: "MI",
    page: "AJ:EoM, p. 40"
  },
  "indentured ogres renegade": {
    url: "unit/indentured-ogres-renegade",
    stats: [
      {
        A: "2",
        I: "2",
        M: "-",
        S: "4",
        T: "-",
        W: "(+2)",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "Ogre Loader"
      }
    ],
    troopType: "WM"
  },
  "infernal castellan": {
    url: "unit/infernal-castellan",
    stats: [
      {
        A: "4",
        I: "3",
        M: "3",
        S: "5",
        T: "5",
        W: "3",
        BS: "4",
        Ld: "10",
        WS: "6",
        Name: "Infernal Castellan"
      }
    ],
    troopType: "HI",
    page: "CD, p. 4"
  },
  "infernal guard": {
    url: "unit/infernal-guard",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Infernal Guard"
      },
      {
        A: "2",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Deathmask"
      }
    ],
    troopType: "HI",
    page: "CD, p. 7"
  },
  "infernal ironsworn": {
    url: "unit/infernal-ironsworn",
    stats: [
      {
        A: "2",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Infernal Ironsworn"
      },
      {
        A: "3",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Overseer"
      }
    ],
    troopType: "HI",
    page: "CD, p. 6"
  },
  "infernal seneschal": {
    url: "unit/infernal-seneschal",
    stats: [
      {
        A: "3",
        I: "2",
        M: "3",
        S: "4",
        T: "5",
        W: "2",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Infernal Seneschal"
      }
    ],
    troopType: "HI",
    page: "CD, p. 4"
  },
  "inner circle knights": {
    url: "unit/inner-circle-knights",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Inner Circle Knight"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "4",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Inner Circle Preceptor"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Warhorse"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 65"
  },
  "iron daemon": {
    url: "unit/iron-daemon",
    stats: [
      {
        A: "-",
        I: "-",
        M: "5",
        S: "8",
        T: "7",
        W: "7",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Iron Daemon"
      },
      {
        A: "1",
        I: "2",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "9",
        WS: "4",
        Name: "Chaos Dwarf Crew (x3)"
      }
    ],
    troopType: "HCh",
    page: "CD, p. 10"
  },
  "iron hail gunners": {
    url: "unit/iron-hail-gunners",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Iron Hail Gunner"
      },
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Marksman"
      }
    ],
    troopType: "RI",
    page: "AJ:TBotGB, p. 47"
  },
  ironblaster: {
    url: "unit/ironblaster",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "6",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Ironblaster"
      },
      {
        A: "3",
        I: "2",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Leadbelcher (x1)"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "2",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Gnoblar Scrapper (x1)"
      },
      {
        A: "3",
        I: "2",
        M: "6",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Rhinox (x1)"
      }
    ],
    troopType: "HCh",
    page: "OK, p. 13"
  },
  ironbreakers: {
    url: "unit/ironbreakers",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Ironbreaker"
      },
      {
        A: "2",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Ironbeard"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 24"
  },
  irondrakes: {
    url: "unit/irondrakes",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "4",
        Name: "Irondrake"
      },
      {
        A: "1",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "5",
        Ld: "9",
        WS: "4",
        Name: "Ironwarden"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 25"
  },
  ironguts: {
    url: "unit/ironguts",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "2",
        Ld: "8",
        WS: "3",
        Name: "Irongut"
      },
      {
        A: "4",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "2",
        Ld: "8",
        WS: "3",
        Name: "Gutlord"
      }
    ],
    troopType: "MI",
    page: "OK, p. 8"
  },
  "ishaya vess": {
    url: "unit/ishaya-vess",
    stats: [
      {
        A: "3",
        I: "7",
        M: "5",
        S: "4",
        T: "3",
        W: "3",
        BS: "7",
        Ld: "9",
        WS: "7",
        Name: "Ishaya Vess"
      }
    ],
    troopType: "NChar",
    page: "AJ:HER, p. 37"
  },
  jabberslythe: {
    url: "unit/jabberslythe",
    stats: [
      {
        A: "5",
        I: "3",
        M: "6",
        S: "5",
        T: "5",
        W: "5",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Jabberslythe"
      }
    ],
    troopType: "MCr",
    page: "RH, p. 105"
  },
  "jade lancers": {
    url: "unit/jade-lancers",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Jade Lancer"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Jade Lancer Officer"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Cathayan Warhorse"
      }
    ],
    troopType: "HCa",
    page: "AJ:AoGC, p. 33"
  },
  "jade warriors": {
    url: "unit/jade-warriors",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Jade Warrior"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Jade Officer"
      }
    ],
    troopType: "HI",
    page: "AJ:AoGC, p. 32"
  },
  "juggernaut of khorne": {
    url: "unit/juggernaut-of-khorne",
    stats: [
      {
        A: "2",
        I: "2",
        M: "7",
        S: "5",
        T: "(+1)",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Juggernaut of Khorne"
      }
    ],
    troopType: "MCa",
    page: "DoC, p. 4"
  },
  "jungle swarms": {
    url: "unit/jungle-swarms",
    stats: [
      {
        A: "5",
        I: "1",
        M: "5",
        S: "2",
        T: "2",
        W: "5",
        BS: "0",
        Ld: "5",
        WS: "3",
        Name: "Jungle Swarm"
      }
    ],
    troopType: "Sw",
    page: "LM, p. 8"
  },
  "k'daai fireborn": {
    url: "unit/kdaai-fireborn",
    stats: [
      {
        A: "3",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "2",
        BS: "2",
        Ld: "7",
        WS: "4",
        Name: "K'daai Fireborn"
      },
      {
        A: "4",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "2",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Manburner"
      }
    ],
    troopType: "MI",
    page: "CD, p. 7"
  },
  "k'daai fireborn renegade": {
    url: "unit/kdaai-fireborn-renegade",
    stats: [
      {
        A: "3",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "2",
        BS: "2",
        Ld: "7",
        WS: "4",
        Name: "K'daai Fireborn"
      },
      {
        A: "4",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "2",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Manburner"
      }
    ],
    troopType: "MI"
  },
  "keeper of secrets": {
    url: "unit/keeper-of-secrets",
    stats: [
      {
        A: "6",
        I: "7",
        M: "8",
        S: "6",
        T: "6",
        W: "6",
        BS: "6",
        Ld: "9",
        WS: "7",
        Name: "Keeper of Secrets"
      }
    ],
    troopType: "Be",
    page: "DoC, p. 13"
  },
  "khainite assassin": {
    url: "unit/khainite-assassin",
    stats: [
      {
        A: "3",
        I: "7",
        M: "5",
        S: "4",
        T: "3",
        W: "2",
        BS: "7",
        Ld: "8",
        WS: "8",
        Name: "Khainite Assassin"
      }
    ],
    troopType: "RI",
    page: "DE, p. 7"
  },
  kharibdyss: {
    url: "unit/kharibdyss",
    stats: [
      {
        A: "5",
        I: "3",
        M: "6",
        S: "7",
        T: "5",
        W: "5",
        BS: "0",
        Ld: "6",
        WS: "5",
        Name: "Kharibdyss"
      },
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "8",
        WS: "4",
        Name: "Beastmaster Handlers (x2)"
      }
    ],
    troopType: "Be",
    page: "DE, p. 21"
  },
  "khemrian warsphinx": {
    url: "unit/khemrian-warsphinx",
    stats: [
      {
        A: "4",
        I: "1",
        M: "6",
        S: "5",
        T: "6",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Khemrian Warsphinx"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "Tomb Guard Crew (x2)"
      }
    ],
    troopType: "Be",
    page: "RH, p. 143"
  },
  "kiknik toofsnatcha": {
    url: "unit/kiknik-toofsnatcha",
    stats: [
      {
        A: "4",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Kiknik Toofsnatcha"
      },
      {
        A: "2",
        I: "3",
        M: "9",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Chompa"
      }
    ],
    troopType: "LCa",
    page: "AJ:O&GT, p. 35"
  },
  king: {
    url: "unit/king",
    stats: [
      {
        A: "4",
        I: "4",
        M: "3",
        S: "4",
        T: "5",
        W: "3",
        BS: "4",
        Ld: "10",
        WS: "7",
        Name: "King"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 12"
  },
  "knights errant": {
    url: "unit/knights-errant",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Knight Errant"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Gallant"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Bretonnian Warhorse"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 95"
  },
  "knights of the realm on foot": {
    url: "unit/knights-of-the-realm-on-foot",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Knight of the Realm"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "First Knight"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 91"
  },
  "korhil lionmane": {
    url: "unit/korhil-lionmane",
    stats: [
      {
        A: "4",
        I: "6",
        M: "5",
        S: "4",
        T: "3",
        W: "3",
        BS: "5",
        Ld: "9",
        WS: "7",
        Name: "Korhil Lionmane"
      }
    ],
    troopType: "NChar",
    page: "AJ:HER, p. 35"
  },
  "kralmaw, the prophet of ruin": {
    url: "unit/kralmaw-the-prophet-of-ruin",
    stats: [
      {
        A: "2",
        I: "3",
        M: "5",
        S: "4",
        T: "5",
        W: "4",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "Kralmaw, the Prophet of Ruin"
      }
    ],
    troopType: "RI",
    page: "AJ:BB, p. 35"
  },
  kroxigor: {
    url: "unit/kroxigor",
    stats: [
      {
        A: "3",
        I: "3",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "0",
        Ld: "7",
        WS: "3",
        Name: "Kroxigor"
      },
      {
        A: "4",
        I: "3",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "0",
        Ld: "7",
        WS: "3",
        Name: "Ancient"
      }
    ],
    troopType: "MI",
    page: "LM, p. 8"
  },
  "lady élisse duchaard": {
    url: "unit/lady-elisse-duchaard",
    stats: [
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "4",
        W: "5",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Lady Élisse Duchaard"
      },
      {
        Name: "Ariandir",
        M: "10",
        WS: "4",
        BS: "-",
        S: "4",
        T: "-",
        W: "-",
        I: "5",
        A: "2",
        Ld: "-"
      }
    ],
    troopType: "MCa",
    page: "AJ:KoB, p. 41"
  },
  lammasu: {
    url: "unit/lammasu",
    stats: [
      {
        A: "2",
        I: "2",
        M: "6",
        S: "5",
        T: "-",
        W: "(+3)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Lammasu"
      }
    ],
    troopType: "MCr",
    page: "CD, p. 13"
  },
  leadbelchers: {
    url: "unit/leadbelchers",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Leadbelcher"
      },
      {
        A: "4",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Thunderfist"
      }
    ],
    troopType: "MI",
    page: "OK, p. 9"
  },
  "leadbelchers renegade": {
    url: "unit/leadbelchers-renegade",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Leadbelcher"
      },
      {
        A: "4",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Thunderfist"
      }
    ],
    troopType: "MI",
    page: "OK, p. 9"
  },
  "lector of sigmar": {
    url: "unit/lector-of-sigmar",
    stats: [
      {
        A: "3",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Lector of Sigmar"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 52"
  },
  "lion chariot of chrace": {
    url: "unit/lion-chariot-of-chrace",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "4",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Lion Chariot"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "8",
        WS: "5",
        Name: "Lion Charioteer (x2)"
      },
      {
        A: "2",
        I: "4",
        M: "8",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "War Lion (x2)"
      }
    ],
    troopType: "HCh",
    page: "FoF, p. 171"
  },
  "lion guard": {
    url: "unit/lion-guard",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "6",
        Name: "Lion Guard"
      },
      {
        A: "2",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "6",
        Name: "Lion Guard Captain"
      }
    ],
    troopType: "HI",
    page: "AJ:HER, p. 42"
  },
  longbeards: {
    url: "unit/longbeards",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Longbeard"
      },
      {
        A: "2",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Elder"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 20"
  },
  "lord magistrate": {
    url: "unit/lord-magistrate",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Lord Magistrate"
      }
    ],
    troopType: "RI",
    page: "AJ:AoGC, p. 31"
  },
  "lord of change": {
    url: "unit/lord-of-change",
    stats: [
      {
        A: "4",
        I: "6",
        M: "6",
        S: "6",
        T: "6",
        W: "6",
        BS: "6",
        Ld: "9",
        WS: "6",
        Name: "Lord of Change"
      }
    ],
    troopType: "Be",
    page: "DoC, p. 18"
  },
  "lothern sea guard": {
    url: "unit/lothern-sea-guard",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Sea Guard"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "4",
        Name: "Sea Master"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 162"
  },
  "lothern skycutter": {
    url: "unit/lothern-skycutter",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "4",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Lothern Skycutter"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Sea Guard Crew (x3)"
      },
      {
        A: "2",
        I: "4",
        M: "2",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Swiftfeather Roc (x1)"
      }
    ],
    troopType: "HCh",
    page: "FoF, p. 172"
  },
  mage: {
    url: "unit/mage",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "2",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Mage"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 157"
  },
  "magma cannon": {
    url: "unit/magma-cannon",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Magma Cannon"
      },
      {
        A: "3",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Chaos Dwarf Crew"
      }
    ],
    troopType: "WM",
    page: "CD, p. 16"
  },
  "magma cannon renegade": {
    url: "unit/magma-cannon-renegade",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Magma Cannon"
      },
      {
        A: "3",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Chaos Dwarf Crew"
      }
    ],
    troopType: "WM"
  },
  maneaters: {
    url: "unit/maneaters",
    stats: [
      {
        A: "4",
        I: "3",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Maneater"
      },
      {
        A: "5",
        I: "3",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Maneater Captain"
      }
    ],
    troopType: "MI",
    page: "OK, p. 10"
  },
  "mangler squigs": {
    url: "unit/mangler-squigs",
    stats: [
      {
        A: "D6",
        I: "3",
        M: "3D6",
        S: "6",
        T: "5",
        W: "4",
        BS: "0",
        Ld: "4",
        WS: "4",
        Name: "Mangler Squig"
      }
    ],
    troopType: "Be",
    page: "RH, p. 37"
  },
  "manticore dark elves": {
    url: "unit/manticore-dark-elves",
    stats: [
      {
        A: "4",
        I: "5",
        M: "6",
        S: "5",
        T: "(+1)",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Manticore"
      }
    ],
    troopType: "MCr",
    page: "DE, p. 19"
  },
  "manticore warriors of chaos": {
    url: "unit/manticore-warriors-of-chaos",
    stats: [
      {
        A: "4",
        I: "5",
        M: "6",
        S: "5",
        T: "-",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Manticore"
      }
    ],
    troopType: "MCr",
    page: "RH, p. 73"
  },
  "marauder horsemen": {
    url: "unit/marauder-horsemen",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "4",
        Name: "Marauder Horseman"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Marauder Horsemaster"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhorse"
      }
    ],
    troopType: "LCa",
    page: "AJ:TRoW, p. 39"
  },
  "marauder tribe berserkers": {
    url: "unit/marauder-tribe-berserkers",
    stats: [
      {
        A: "1",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Marauder Tribe Berserker"
      },
      {
        A: "2",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Headtaker"
      }
    ],
    troopType: "RI",
    page: "AJ:WoC, p. 39"
  },
  "marauder tribe chieftain": {
    url: "unit/marauder-tribe-chieftain",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Marauder Tribe Chieftains"
      }
    ],
    troopType: "RI",
    page: "AJ:WoC, p. 38"
  },
  "marauder tribe huscarls": {
    url: "unit/marauder-tribe-huscarls",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Marauder Tribe Huscarl"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "First Sword"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhorse"
      }
    ],
    troopType: "LCa",
    page: "AJ:WoC, p. 41"
  },
  "master assassin": {
    url: "unit/master-assassin",
    stats: [
      {
        A: "3",
        I: "8",
        M: "6",
        S: "4",
        T: "4",
        W: "2",
        BS: "7",
        Ld: "7",
        WS: "8",
        Name: "Master Assassin"
      }
    ],
    troopType: "RI",
    page: "SK, p. 5"
  },
  "master mage": {
    url: "unit/master-mage",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Master Mage"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 49"
  },
  "master moulder": {
    url: "unit/master-moulder",
    stats: [
      {
        A: "2",
        I: "4",
        M: "6",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Master Moulder"
      },
      {
        A: "1",
        I: "4",
        M: "6",
        S: "2",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "3",
        WS: "2",
        Name: "Giant Rat"
      },
      {
        A: "3",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "1",
        Ld: "5",
        WS: "4",
        Name: "Rat Ogre"
      }
    ],
    troopType: "RI",
    page: "SK, p. 11"
  },
  "master necromancer": {
    url: "unit/master-necromancer",
    stats: [
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "Master Necromancer"
      }
    ],
    troopType: "RI",
    page: "VC, p. 5"
  },
  "men-at-arms": {
    url: "unit/men-at-arms",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Man-at-Arms"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "6",
        WS: "2",
        Name: "Yeoman"
      },
      {
        A: "2",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "6",
        WS: "2",
        Name: "Grail Monk"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 92"
  },
  merwyrm: {
    url: "unit/merwyrm",
    stats: [
      {
        A: "4",
        I: "3",
        M: "6",
        S: "6",
        T: "6",
        W: "6",
        BS: "0",
        Ld: "8",
        WS: "6",
        Name: "Merwyrm"
      }
    ],
    troopType: "Be",
    page: "AJ:HER, p. 45"
  },
  "miao ying": {
    url: "unit/miao-ying",
    stats: [
      {
        A: "4",
        I: "7",
        M: "4",
        S: "4",
        T: "4",
        W: "7",
        BS: "5",
        Ld: "10",
        WS: "7",
        Name: "Human Form"
      },
      {
        A: "6",
        I: "6",
        M: "8",
        S: "7",
        T: "6",
        W: "7",
        BS: "3",
        Ld: "10",
        WS: "8",
        Name: "Dragon Form"
      }
    ],
    troopType: "HI",
    page: "AJ:AoGC, p. 26"
  },
  miners: {
    url: "unit/miners",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Miner"
      },
      {
        A: "2",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Prospector"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 26"
  },
  "minotaur herd": {
    url: "unit/minotaur-herd",
    stats: [
      {
        A: "3",
        I: "3",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Minotaur"
      },
      {
        A: "4",
        I: "3",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Bloodkine"
      }
    ],
    troopType: "MI",
    page: "RH, p. 99"
  },
  "moon dragon": {
    url: "unit/moon-dragon",
    stats: [
      {
        A: "5",
        I: "3",
        M: "6",
        S: "6",
        T: "(+2)",
        W: "(+5)",
        BS: "-",
        Ld: "-",
        WS: "6",
        Name: "Moon Dragon"
      }
    ],
    troopType: "Be",
    page: "FoF, p. 174"
  },
  "mortar empire": {
    url: "unit/mortar",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Mortar"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Gun Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 71"
  },
  "mortis engine": {
    url: "unit/mortis-engine",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Mortis Engine"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "0",
        Ld: "5",
        WS: "3",
        Name: "Banshees (x3)"
      },
      {
        A: "D6",
        I: "1",
        M: "6",
        S: "3",
        T: "-",
        W: "-",
        BS: "0",
        Ld: "-",
        WS: "3",
        Name: "Spirit Horde"
      }
    ],
    troopType: "HCh",
    page: "VC, p. 17"
  },
  "mortuary priest": {
    url: "unit/mortuary-priest",
    stats: [
      {
        A: "1",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Mortuary Priest"
      }
    ],
    troopType: "RI",
    page: "RH, p. 128"
  },
  "mounted knights of the realm": {
    url: "unit/mounted-knights-of-the-realm",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Knight of the Realm"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "First Knight"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Bretonnian Warhorse"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 95"
  },
  "mounted yeomen": {
    url: "unit/mounted-yeomen",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Mounted Yeoman"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Warden"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhorse"
      }
    ],
    troopType: "LCa",
    page: "FoF, p. 99"
  },
  "mournfang cavalry": {
    url: "unit/mournfang-cavalry",
    stats: [
      {
        A: "3",
        I: "2",
        M: "-",
        S: "4",
        T: "4",
        W: "4",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Ogre"
      },
      {
        A: "4",
        I: "2",
        M: "-",
        S: "4",
        T: "4",
        W: "4",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Crusher"
      },
      {
        A: "3",
        I: "2",
        M: "8",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Mournfang"
      }
    ],
    troopType: "MCa",
    page: "OK, p. 12"
  },
  "nasty skulker": {
    url: "unit/nasty-skulker",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "4",
        Name: "Nasty Skulker"
      }
    ],
    troopType: "RI",
    page: "RH, p. 24"
  },
  "necrolith bone dragon": {
    url: "unit/necrolith-bone-dragon",
    stats: [
      {
        A: "5",
        I: "2",
        M: "6",
        S: "6",
        T: "(+1)",
        W: "(+5)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Necrolith Bone Dragon"
      }
    ],
    troopType: "Be",
    page: "RH, p. 142"
  },
  "necrolith colossus": {
    url: "unit/necrolith-colossus",
    stats: [
      {
        A: "4",
        I: "1",
        M: "6",
        S: "6",
        T: "6",
        W: "5",
        BS: "2",
        Ld: "8",
        WS: "3",
        Name: "Necrolith Colossus"
      }
    ],
    troopType: "Be",
    page: "RH, p. 145"
  },
  "necromantic acolyte": {
    url: "unit/necromantic-acolyte",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Necromantic Acolyte"
      }
    ],
    troopType: "RI",
    page: "VC, p. 5"
  },
  "necropolis knights": {
    url: "unit/necropolis-knights",
    stats: [
      {
        A: "2",
        I: "3",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Necropolis Knight"
      },
      {
        A: "3",
        I: "3",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Necropolis Captain"
      },
      {
        A: "3",
        I: "3",
        M: "7",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Necroserpent"
      }
    ],
    troopType: "MCa",
    page: "RH, p. 139"
  },
  necroserpents: {
    url: "unit/necroserpents",
    stats: [
      {
        A: "3",
        I: "3",
        M: "7",
        S: "5",
        T: "4",
        W: "3",
        BS: "0",
        Ld: "7",
        WS: "3",
        Name: "Necroserpent"
      }
    ],
    troopType: "MCa",
    page: "AJ:TKoK, p. 44"
  },
  necrosphinx: {
    url: "unit/necrosphinx",
    stats: [
      {
        A: "5",
        I: "1",
        M: "6",
        S: "5",
        T: "6",
        W: "6",
        BS: "0",
        Ld: "8",
        WS: "4",
        Name: "Necrosphinx"
      }
    ],
    troopType: "Be",
    page: "RH, p. 146"
  },
  necrotect: {
    url: "unit/necrotect",
    stats: [
      {
        A: "2",
        I: "3",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Necrotect"
      }
    ],
    troopType: "RI",
    page: "RH, p. 130"
  },
  nekaph: {
    url: "unit/nekaph",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Nekaph"
      }
    ],
    troopType: "RI",
    page: "AJ:TKoK, p. 41"
  },
  "night goblin bigboss": {
    url: "unit/night-goblin-bigboss",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "5",
        WS: "4",
        Name: "Night Goblin Bigboss"
      }
    ],
    troopType: "RI",
    page: "RH, p. 17"
  },
  "night goblin mob": {
    url: "unit/night-goblin-mob",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "4",
        WS: "2",
        Name: "Night Goblin"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Boss"
      }
    ],
    troopType: "RI",
    page: "RH, p. 25"
  },
  "night goblin oddgit": {
    url: "unit/night-goblin-oddgit",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Night Goblin Oddgit"
      }
    ],
    troopType: "RI",
    page: "RH, p. 18"
  },
  "night goblin oddnob": {
    url: "unit/night-goblin-oddnob",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "6",
        WS: "4",
        Name: "Night Goblin Oddnob"
      }
    ],
    troopType: "RI",
    page: "RH, p. 18"
  },
  "night goblin squig herd": {
    url: "unit/night-goblin-squig-herd",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "2",
        Name: "Squig Herder"
      },
      {
        A: "2",
        I: "4",
        M: "4",
        S: "5",
        T: "3",
        W: "1",
        BS: "-",
        Ld: "3",
        WS: "4",
        Name: "Cave Squig"
      }
    ],
    troopType: "RI",
    page: "RH, p. 27"
  },
  "night goblin squig hopper mob": {
    url: "unit/night-goblin-squig-hopper-mob",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Squig Hopper"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "2",
        Name: "Boss"
      },
      {
        A: "2",
        I: "4",
        M: "3D6",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: " Bounder Squig"
      }
    ],
    troopType: "LCa",
    page: "RH, p. 32"
  },
  "night goblin warboss": {
    url: "unit/night-goblin-warboss",
    stats: [
      {
        A: "4",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "6",
        WS: "5",
        Name: "Night Goblin Warboss"
      }
    ],
    troopType: "RI",
    page: "RH, p. 17"
  },
  "night runners": {
    url: "unit/night-runners",
    stats: [
      {
        A: "1",
        I: "5",
        M: "6",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Night Runner"
      },
      {
        A: "2",
        I: "5",
        M: "6",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Nightleader"
      }
    ],
    troopType: "RI",
    page: "SK, p. 13"
  },
  nightmare: {
    url: "unit/nightmare",
    stats: [
      {
        A: "1",
        I: "2",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Nightmare"
      }
    ],
    troopType: "HCa",
    page: "VC, p. 8"
  },
  noble: {
    url: "unit/noble",
    stats: [
      {
        A: "3",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "2",
        BS: "6",
        Ld: "9",
        WS: "6",
        Name: "Noble"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 156"
  },
  "nuln state missile troops": {
    url: "unit/nuln-state-missile-troops",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "State Missile Trooper"
      },
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Sergeant"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 58, AJ:EoM, p. 29"
  },
  "nuln swordsmen": {
    url: "unit/nuln-swordsmen",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Swordsman"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Sergeant"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 57, AJ:EoM, p. 29"
  },
  "nuln veteran state troops": {
    url: "unit/nuln-veteran-state-troops",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Veteran State Trooper"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Veteran Sergeant"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 57, AJ:EoM, p. 29"
  },
  nurglings: {
    url: "unit/nurglings",
    stats: [
      {
        A: "D3+1",
        I: "2",
        M: "4",
        S: "2",
        T: "3",
        W: "7",
        BS: "0",
        Ld: "5",
        WS: "2",
        Name: "Nurglings"
      }
    ],
    troopType: "Sw",
    page: "DoC, p. 12"
  },
  "ogdruz swampdigga": {
    url: "unit/ogdruz-swampdigga",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "5",
        W: "3",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Ogdruz Swampdigga"
      }
    ],
    troopType: "RI",
    page: "AJ:O&GT, p. 37"
  },
  "ogre bulls": {
    url: "unit/ogre-bulls",
    stats: [
      {
        A: "3",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Ogre"
      },
      {
        A: "4",
        I: "2",
        M: "6",
        S: "4",
        T: "4",
        W: "3",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Crusher"
      }
    ],
    troopType: "MI",
    page: "OK, p. 8"
  },
  "ogre loader": {
    url: "unit/ogre-loader",
    stats: [
      {
        A: "3",
        I: "2",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "Ogre Loader"
      }
    ],
    troopType: "MI",
    page: "AJ:AoGC, p. 41"
  },
  "orc bigboss": {
    url: "unit/orc-bigboss",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "5",
        W: "2",
        BS: "2",
        Ld: "7",
        WS: "5",
        Name: "Orc Bigboss"
      }
    ],
    troopType: "RI",
    page: "RH, p. 13"
  },
  "orc boar boy mob": {
    url: "unit/orc-boar-boy-mob",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Boar Boy"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Boss"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "War Boar"
      }
    ],
    troopType: "HCa",
    page: "RH, p. 29"
  },
  "orc boar chariot": {
    url: "unit/orc-boar-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Orc Crew (x2)"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "War Boars (x2)"
      }
    ],
    troopType: "HCh",
    page: "RH, p. 33"
  },
  "orc bully": {
    url: "unit/orc-bully",
    stats: [
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Orc Bully"
      },
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "5",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Doom Diver Catapult"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "4",
        WS: "2",
        Name: "Goblin Crew"
      },
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "5",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Bolt Throwa"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "4",
        WS: "2",
        Name: "Goblin Crew"
      },
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Rock Lobber"
      },
      {
        A: "3",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "4",
        BS: "3",
        Ld: "4",
        WS: "2",
        Name: "Goblin Crew"
      }
    ],
    troopType: "RI",
    page: "RH, p. 41"
  },
  "orc mob": {
    url: "unit/orc-mob",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Orc Boy"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Boss"
      }
    ],
    troopType: "RI",
    page: "RH, p. 22"
  },
  "orc warboss": {
    url: "unit/orc-warboss",
    stats: [
      {
        A: "4",
        I: "5",
        M: "4",
        S: "5",
        T: "5",
        W: "3",
        BS: "2",
        Ld: "8",
        WS: "6",
        Name: "Orc Warboss"
      }
    ],
    troopType: "RI",
    page: "RH, p. 13"
  },
  "orc weirdboy": {
    url: "unit/orc-weirdboy",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "2",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Orc Weirdboy"
      }
    ],
    troopType: "RI",
    page: "RH, p. 14"
  },
  "orc weirdnob": {
    url: "unit/orc-weirdnob",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "5",
        W: "3",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Orc Weirdnob"
      }
    ],
    troopType: "RI",
    page: "RH, p. 14"
  },
  "organ gun": {
    url: "unit/organ-gun",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "7",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Organ Gun"
      },
      {
        A: "3",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Dwarf Crew"
      }
    ],
    troopType: "WM",
    page: "FoF, p. 31"
  },
  "orion, the king in the woods": {
    url: "unit/orion-the-king-in-the-woods",
    stats: [
      {
        A: "5",
        I: "8",
        M: "9",
        S: "5",
        T: "6",
        W: "5",
        BS: "6",
        Ld: "10",
        WS: "8",
        Name: "Orion, the King in the Woods"
      },
      {
        A: "1",
        I: "4",
        M: "9",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "6",
        WS: "4",
        Name: "Hound of Orion"
      }
    ],
    troopType: "MI",
    page: "AJ:WER, p. 34"
  },
  "outcast wizard": {
    url: "unit/outcast-wizard",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Outcast Wizards"
      }
    ],
    troopType: "RI",
    page: "AJ:KoB, p. 42"
  },
  outriders: {
    url: "unit/outriders",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Outrider"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "7",
        WS: "3",
        Name: "Sharpshooter"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Empire Warhorse"
      }
    ],
    troopType: "LCa",
    page: "FoF, p. 63"
  },
  packmaster: {
    url: "unit/packmaster",
    stats: [
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Packmaster"
      },
      {
        A: "1",
        I: "4",
        M: "6",
        S: "2",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "3",
        WS: "2",
        Name: "Giant Rat"
      },
      {
        A: "3",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "1",
        Ld: "5",
        WS: "4",
        Name: "Rat Ogre"
      }
    ],
    troopType: "RI",
    page: "SK, p. 11"
  },
  paladin: {
    url: "unit/paladin",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "6",
        Name: "Paladin"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 86"
  },
  "palanquin of nurgle": {
    url: "unit/palanquin-of-nurgle",
    stats: [
      {
        A: "D6+1",
        I: "3",
        M: "4",
        S: "3",
        T: "-",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Palanquin of Nurgle"
      }
    ],
    troopType: "MCa",
    page: "DoC, p. 10"
  },
  "peasant bowmen": {
    url: "unit/peasant-bowmen",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "2",
        Name: "Peasant Bowman"
      },
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "2",
        Name: "Villein"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 93"
  },
  "peasant levy": {
    url: "unit/peasant-levy",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Peasant Soldier"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "6",
        WS: "2",
        Name: "Peasant Elder"
      }
    ],
    troopType: "RI",
    page: "AJ:TBotGB, p. 45"
  },
  pegasus: {
    url: "unit/pegasus",
    stats: [
      {
        A: "2",
        I: "4",
        M: "8",
        S: "4",
        T: "-",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Pegasus"
      }
    ],
    troopType: "MCa",
    page: "FoF, p. 56"
  },
  "pegasus knights": {
    url: "unit/pegasus-knights",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "4",
        T: "4",
        W: "2",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Pegasus Knight"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "4",
        T: "4",
        W: "2",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "First Knight"
      },
      {
        A: "2",
        I: "4",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Pegasus"
      }
    ],
    troopType: "MCa",
    page: "FoF, p. 98"
  },
  "phoenix guard": {
    url: "unit/phoenix-guard",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Phoenix Guard"
      },
      {
        A: "2",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Keeper of the Flame"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 165"
  },
  "pink horrors of tzeentch": {
    url: "unit/pink-horrors-of-tzeentch",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Pink Horror"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Iridescent Horror"
      }
    ],
    troopType: "RI",
    page: "DoC, p. 20"
  },
  pistoliers: {
    url: "unit/pistoliers",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Pistolier"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Veteran"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Empire Warhorse"
      }
    ],
    troopType: "LCa",
    page: "FoF, p. 62"
  },
  "plague censer bearers": {
    url: "unit/plague-censer-bearers",
    stats: [
      {
        A: "1",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Plague Censer Bearer"
      }
    ],
    troopType: "RI",
    page: "SK, p. 14"
  },
  "plague drones of nurgle": {
    url: "unit/plague-drones-of-nurgle",
    stats: [
      {
        A: "1",
        I: "2",
        M: "-",
        S: "4",
        T: "5",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Plaguebearer"
      },
      {
        A: "2",
        I: "2",
        M: "-",
        S: "4",
        T: "5",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Plagueridden"
      },
      {
        A: "3",
        I: "2",
        M: "1",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Rot Fly"
      }
    ],
    troopType: "MCa",
    page: "DoC, p. 12"
  },
  "plague furnace": {
    url: "unit/plague-furnace",
    stats: [
      {
        A: "-",
        I: "-",
        M: "2",
        S: "5",
        T: "6",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Plague Furnace"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "0",
        Ld: "5",
        WS: "3",
        Name: "Plague Monk Crew (x3)"
      }
    ],
    troopType: "HCh",
    page: "SK, p. 16"
  },
  "plague monks": {
    url: "unit/plague-monks",
    stats: [
      {
        A: "1",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Plague Monk"
      },
      {
        A: "2",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Plague Deacon"
      }
    ],
    troopType: "RI",
    page: "SK, p. 14"
  },
  "plague priest": {
    url: "unit/plague-priest",
    stats: [
      {
        A: "3",
        I: "5",
        M: "5",
        S: "4",
        T: "5",
        W: "2",
        BS: "3",
        Ld: "6",
        WS: "5",
        Name: "Plague Priest"
      }
    ],
    troopType: "RI",
    page: "SK, p. 6"
  },
  "plaguebearers of nurgle": {
    url: "unit/plaguebearers-of-nurgle",
    stats: [
      {
        A: "1",
        I: "2",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Plaguebearer"
      },
      {
        A: "2",
        I: "2",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Plagueridden"
      }
    ],
    troopType: "RI",
    page: "DoC, p. 11"
  },
  "poisoned wind globadiers": {
    url: "unit/poisoned-wind-globadiers",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Globadier"
      }
    ],
    troopType: "RI",
    page: "SK, p. 10"
  },
  preyton: {
    url: "unit/preyton",
    stats: [
      {
        A: "4",
        I: "5",
        M: "6",
        S: "5",
        T: "5",
        W: "5",
        BS: "0",
        Ld: "6",
        WS: "5",
        Name: "Preyton"
      }
    ],
    troopType: "MCr",
    page: "AJ:BB, p. 41"
  },
  "priest of sigmar": {
    url: "unit/priest-of-sigmar",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Priest of Sigmar"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 52"
  },
  "priest of ulric": {
    url: "unit/priest-of-ulric",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Priest of Ulric"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 53"
  },
  "primal warherd": {
    url: "unit/primal-warherd",
    stats: [
      {
        A: "1",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "2",
        Ld: "6",
        WS: "4",
        Name: "Gor"
      },
      {
        A: "1",
        I: "3",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Ungor"
      },
      {
        A: "2",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "2",
        Ld: "7",
        WS: "4",
        Name: "Foe-render"
      }
    ],
    troopType: "RI",
    page: "AJ:BB, p. 40"
  },
  "primal warhounds": {
    url: "unit/primal-warhounds",
    stats: [
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "5",
        WS: "4",
        Name: "Primal Warhound"
      }
    ],
    troopType: "WB",
    page: "AJ:BB, p. 39"
  },
  prince: {
    url: "unit/prince",
    stats: [
      {
        A: "4",
        I: "6",
        M: "5",
        S: "4",
        T: "3",
        W: "3",
        BS: "7",
        Ld: "10",
        WS: "7",
        Name: "Prince"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 156"
  },
  "prince apophas": {
    url: "unit/prince-apophas",
    stats: [
      {
        A: "5",
        I: "1",
        M: "4",
        S: "4",
        T: "3",
        W: "4",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Prince Apophas"
      }
    ],
    troopType: "RI",
    page: "AJ:TKoK, p. 39"
  },
  "prince ulther's dragon company": {
    url: "unit/prince-ulthers-dragon-company",
    stats: [
      {
        A: "3",
        I: "2",
        M: "3",
        S: "4",
        T: "5",
        W: "2",
        BS: "5",
        Ld: "10",
        WS: "5",
        Name: "Prince Ulther Stonehammer"
      },
      {
        A: "2",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "4",
        Name: "Borri Forkbeard (champion)"
      },
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Dragon Company trooper"
      }
    ],
    troopType: "HI",
    page: "RoR PUDC, p. 1"
  },
  prophetess: {
    url: "unit/prophetess",
    stats: [
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Prophetess"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 87"
  },
  quarrellers: {
    url: "unit/quarrellers",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Quarreller"
      },
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "3",
        Name: "Veteran"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 21"
  },
  "questing knights": {
    url: "unit/questing-knights",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "8",
        WS: "5",
        Name: "Questing Knight"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "4",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "8",
        WS: "5",
        Name: "Paragon"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Bretonnian Warhorse"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 96"
  },
  rangers: {
    url: "unit/rangers",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "4",
        Name: "Ranger"
      },
      {
        A: "2",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "4",
        Name: "Ol' Deadeye"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 22"
  },
  "rat ogres": {
    url: "unit/rat-ogres",
    stats: [
      {
        A: "3",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "1",
        Ld: "5",
        WS: "4",
        Name: "Rat Ogre"
      },
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Packmaster"
      }
    ],
    troopType: "MI",
    page: "SK, p. 12"
  },
  "rat swarms": {
    url: "unit/rat-swarms",
    stats: [
      {
        A: "5",
        I: "4",
        M: "6",
        S: "2",
        T: "2",
        W: "5",
        BS: "0",
        Ld: "4",
        WS: "2",
        Name: "Rat Swarm"
      }
    ],
    troopType: "Sw",
    page: "SK, p. 11"
  },
  "razordon pack": {
    url: "unit/razordon-pack",
    stats: [
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "2",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Skink Handler"
      },
      {
        A: "2",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "4",
        Ld: "4",
        WS: "3",
        Name: "Razordon"
      }
    ],
    troopType: "RI",
    page: "LM, p. 9"
  },
  "razorgor chariot": {
    url: "unit/razorgor-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Bestigor Crew (x1)"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Gor Crew (x1)"
      },
      {
        A: "4",
        I: "2",
        M: "7",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Razorgor (x1)"
      }
    ],
    troopType: "HCh",
    page: "RH, p. 103"
  },
  "razorgor herd": {
    url: "unit/razorgor-herd",
    stats: [
      {
        A: "4",
        I: "2",
        M: "7",
        S: "5",
        T: "5",
        W: "3",
        BS: "0",
        Ld: "6",
        WS: "3",
        Name: "Razorgor"
      }
    ],
    troopType: "WB",
    page: "RH, p. 102"
  },
  "reaper bolt thrower": {
    url: "unit/reaper-bolt-thrower",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "-",
        T: "6",
        W: "2",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Reaper Bolt Thrower"
      },
      {
        Name: "Dark Elf Crew",
        M: "5",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "2",
        I: "4",
        A: "2",
        Ld: "8"
      }
    ],
    troopType: "WM",
    page: "DE, p. 21"
  },
  "renegade captain": {
    url: "unit/renegade-captain",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "7",
        WS: "5",
        Name: "Renegade Captain"
      }
    ],
    troopType: "RI",
    page: "AJ:TWoSF, p. 38"
  },
  "renegade prince": {
    url: "unit/renegade-prince",
    stats: [
      {
        A: "3",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "4",
        Ld: "8",
        WS: "6",
        Name: "Renegade Prince"
      }
    ],
    troopType: "RI",
    page: "AJ:TWoSF, p. 38"
  },
  "repeater crossbowmen": {
    url: "unit/repeater-crossbowmen",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Repeater Crossbowman"
      },
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "4",
        Name: "Lordling"
      }
    ],
    troopType: "RI",
    page: "DE, p. 9"
  },
  ripperdactyl: {
    url: "unit/ripperdactyl",
    stats: [
      {
        A: "2",
        I: "2",
        M: "2",
        S: "4",
        T: "(+1)",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Ripperdactyl"
      }
    ],
    troopType: "MCa",
    page: "LM, p. 5"
  },
  "ripperdactyl riders": {
    url: "unit/ripperdactyl-riders",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Ripperdactyl Rider"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Ripperdactyl Champion"
      },
      {
        A: "2",
        I: "3",
        M: "2",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Ripperdactyl"
      }
    ],
    troopType: "MCa",
    page: "LM, p. 11"
  },
  "river troll mob": {
    url: "unit/river-troll-mob",
    stats: [
      {
        A: "3",
        I: "1",
        M: "6",
        S: "5",
        T: "4",
        W: "4",
        BS: "1",
        Ld: "6",
        WS: "3",
        Name: "River Troll"
      }
    ],
    troopType: "MI",
    page: "RH, p. 28"
  },
  "royal clan warriors": {
    url: "unit/royal-clan-warriors",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Royal Clan Warrior"
      },
      {
        A: "2",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "4",
        Name: "Royal Clan Veteran"
      }
    ],
    troopType: "HI",
    page: "AJ:DMH, p. 42"
  },
  "royal herald": {
    url: "unit/royal-herald",
    stats: [
      {
        A: "3",
        I: "3",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Royal Herald"
      }
    ],
    troopType: "RI",
    page: "RH, p. 127"
  },
  "royal pegasus": {
    url: "unit/royal-pegasus",
    stats: [
      {
        A: "3",
        I: "5",
        M: "8",
        S: "5",
        T: "(+1)",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Royal Pegasus"
      }
    ],
    troopType: "MCr",
    page: "FoF, p. 90"
  },
  runelord: {
    url: "unit/runelord",
    stats: [
      {
        A: "3",
        I: "3",
        M: "3",
        S: "4",
        T: "5",
        W: "3",
        BS: "4",
        Ld: "9",
        WS: "6",
        Name: "Runelord"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 16"
  },
  runesmith: {
    url: "unit/runesmith",
    stats: [
      {
        A: "2",
        I: "2",
        M: "3",
        S: "4",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Runesmith"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 16"
  },
  "sabretusk pack": {
    url: "unit/sabretusk-pack",
    stats: [
      {
        A: "2",
        I: "4",
        M: "8",
        S: "4",
        T: "4",
        W: "2",
        BS: "0",
        Ld: "6",
        WS: "4",
        Name: "Sabretusk"
      }
    ],
    troopType: "WB",
    page: "OK, p. 11"
  },
  "salamander pack": {
    url: "unit/salamander-pack",
    stats: [
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "2",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Skink Handler"
      },
      {
        A: "2",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "4",
        WS: "3",
        Name: "Salamander"
      }
    ],
    troopType: "RI",
    page: "LM, p. 9"
  },
  "saurus oldblood": {
    url: "unit/saurus-oldblood",
    stats: [
      {
        A: "5",
        I: "3",
        M: "4",
        S: "5",
        T: "5",
        W: "3",
        BS: "0",
        Ld: "8",
        WS: "6",
        Name: "Saurus Oldblood"
      }
    ],
    troopType: "HI",
    page: "LM, p. 3"
  },
  "saurus scar-veteran": {
    url: "unit/saurus-scar-veteran",
    stats: [
      {
        A: "4",
        I: "3",
        M: "4",
        S: "5",
        T: "5",
        W: "2",
        BS: "0",
        Ld: "8",
        WS: "5",
        Name: "Saurus Scar-Veteran"
      }
    ],
    troopType: "HI",
    page: "LM, p. 3"
  },
  "saurus warriors": {
    url: "unit/saurus-warriors",
    stats: [
      {
        A: "2",
        I: "1",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "8",
        WS: "3",
        Name: "Saurus Warrior"
      },
      {
        A: "3",
        I: "1",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "8",
        WS: "3",
        Name: "Spawn Leader"
      }
    ],
    troopType: "HI",
    page: "LM, p. 6"
  },
  "scourgerunner chariot": {
    url: "unit/scourgerunner-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "4",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Beastmaster Crew (x2)"
      },
      {
        A: "1",
        I: "4",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Dark Steed (x2)"
      }
    ],
    troopType: "LCh",
    page: "DE, p. 16"
  },
  "scout gyrocopter": {
    url: "unit/scout-gyrocopter",
    stats: [
      {
        A: "2",
        I: "2",
        M: "1",
        S: "4",
        T: "4",
        W: "3",
        BS: "4",
        Ld: "9",
        WS: "4",
        Name: "Scout Gyrocopters"
      }
    ],
    troopType: "MCa",
    page: "AJ:DMH, p. 44"
  },
  "screamers of tzeentch": {
    url: "unit/screamers-of-tzeentch",
    stats: [
      {
        A: "2",
        I: "4",
        M: "1",
        S: "4",
        T: "4",
        W: "2",
        BS: "0",
        Ld: "7",
        WS: "3",
        Name: "Screamer"
      }
    ],
    troopType: "WB",
    page: "DoC, p. 22"
  },
  "screaming bell": {
    url: "unit/screaming-bell",
    stats: [
      {
        A: "-",
        I: "-",
        M: "2",
        S: "5",
        T: "6",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Screaming Bell"
      },
      {
        A: "3",
        I: "4",
        M: "-",
        S: "5",
        T: "-",
        W: "-",
        BS: "0",
        Ld: "5",
        WS: "3",
        Name: "Rat Ogre Crew (x1)"
      }
    ],
    troopType: "HCh",
    page: "SK, p. 15"
  },
  "sea guard garrison commander": {
    url: "unit/sea-guard-garrison-commander",
    stats: [
      {
        A: "3",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "2",
        BS: "7",
        Ld: "9",
        WS: "6",
        Name: "Sea Guard Garrison Commander"
      }
    ],
    troopType: "RI",
    page: "AJ:HER, p. 39"
  },
  "seeker chariot of slaanesh": {
    url: "unit/seeker-chariot-of-slaanesh",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "4",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Seeker Chariot"
      },
      {
        A: "1",
        I: "5",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Daemonette Crew (x2)"
      },
      {
        A: "1",
        I: "5",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Steed of Slaanesh (x2)"
      }
    ],
    troopType: "LCh",
    page: "DoC, p. 17"
  },
  "seekers of slaanesh": {
    url: "unit/seekers-of-slaanesh",
    stats: [
      {
        A: "1",
        I: "5",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Seeker"
      },
      {
        A: "2",
        I: "5",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Heartseeker"
      },
      {
        A: "1",
        I: "5",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Steed of Slaanesh"
      }
    ],
    troopType: "LCa",
    page: "DoC, p. 15"
  },
  "sellsword infantry": {
    url: "unit/sellsword-infantry",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Sellsword"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Officer"
      }
    ],
    troopType: "RI",
    page: "AJ:TWoSF, p. 39"
  },
  "sepulchral stalkers": {
    url: "unit/sepulchral-stalkers",
    stats: [
      {
        A: "2",
        I: "3",
        M: "7",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "Sepulchral Stalkers"
      }
    ],
    troopType: "MCa",
    page: "RH, p. 140"
  },
  "sergeant-at-arms": {
    url: "unit/sergeant-at-arms",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "3",
        W: "2",
        BS: "2",
        Ld: "7",
        WS: "4",
        Name: "Sergeant-at-Arms"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 88"
  },
  "settra the imperishable": {
    url: "unit/settra-the-imperishable",
    stats: [
      {
        A: "5",
        I: "3",
        M: "-",
        S: "6",
        T: "5",
        W: "-",
        BS: "3",
        Ld: "10",
        WS: "7",
        Name: "Settra the Imperishable"
      },
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "8",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot of the Gods"
      },
      {
        A: "1",
        I: "2",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Skeletal Steed (x4)"
      }
    ],
    troopType: "HCh",
    page: "AJ:TKoK, p. 36"
  },
  "shadow warriors": {
    url: "unit/shadow-warriors",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "5",
        Name: "Shadow Warrior"
      },
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "6",
        Ld: "8",
        WS: "5",
        Name: "Shadow-walker"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 166"
  },
  shadowdancer: {
    url: "unit/shadowdancer",
    stats: [
      {
        A: "3",
        I: "7",
        M: "5",
        S: "4",
        T: "3",
        W: "2",
        BS: "6",
        Ld: "8",
        WS: "8",
        Name: "Shadowdancer"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 122"
  },
  shieldbearers: {
    url: "unit/shieldbearers",
    stats: [
      {
        A: "3",
        I: "2",
        M: "3",
        S: "4",
        T: "-",
        W: "(+3)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Shieldbearers"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 13"
  },
  "ship's company": {
    url: "unit/ships-company",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Ship's Company"
      },
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "4",
        Name: "Midshipman"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Bosun"
      }
    ],
    troopType: "RI",
    page: "AJ:HER, p. 41"
  },
  "shugengan general": {
    url: "unit/shugengan-general",
    stats: [
      {
        A: "3",
        I: "5",
        M: "-",
        S: "4",
        T: "5",
        W: "6",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Shugengan General"
      },
      {
        A: "3",
        I: "4",
        M: "8",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Great Spirit Longma"
      }
    ],
    troopType: "MCr",
    page: "AJ:AoGC, p. 29"
  },
  "shugengan lord": {
    url: "unit/shugengan-lord",
    stats: [
      {
        A: "4",
        I: "6",
        M: "-",
        S: "4",
        T: "5",
        W: "7",
        BS: "3",
        Ld: "9",
        WS: "6",
        Name: "Shugengan Lord"
      },
      {
        A: "3",
        I: "4",
        M: "8",
        S: "5",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Great Spirit Longma"
      }
    ],
    troopType: "MCr",
    page: "AJ:AoGC, p. 29"
  },
  "silver helms": {
    url: "unit/silver-helms",
    stats: [
      {
        A: "1",
        I: "5",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Silver Helm"
      },
      {
        A: "2",
        I: "5",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "High Helm"
      },
      {
        A: "1",
        I: "4",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Elven Steed"
      }
    ],
    troopType: "HCa",
    page: "FoF, p. 169"
  },
  "sir cecil gastonne": {
    url: "unit/sir-cecil-gastonne",
    stats: [
      {
        A: "4",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "7",
        Name: "Sir Cecil Gastonne"
      }
    ],
    troopType: "RI",
    page: "AJ:KoB, p. 39"
  },
  "sisters of avelorn": {
    url: "unit/sisters-of-avelorn",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "5",
        Name: "Sister of Avelorn"
      },
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "6",
        Ld: "8",
        WS: "5",
        Name: "High Sister"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 167"
  },
  "sisters of slaughter": {
    url: "unit/sisters-of-slaughter",
    stats: [
      {
        A: "2",
        I: "6",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Sister of Slaughter"
      },
      {
        A: "3",
        I: "6",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "5",
        Name: "Hag"
      }
    ],
    troopType: "RI",
    page: "DE, p. 12"
  },
  "sisters of the thorn": {
    url: "unit/sisters-of-the-thorn",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "9",
        WS: "4",
        Name: "Sister of the Thorn"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "6",
        Ld: "9",
        WS: "4",
        Name: "Handmaiden of the Thorn"
      },
      {
        A: "1",
        I: "4",
        M: "8",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Steed of Isha"
      }
    ],
    troopType: "LCa",
    page: "FoF, p. 135"
  },
  "skaven chieftain": {
    url: "unit/skaven-chieftain",
    stats: [
      {
        A: "3",
        I: "6",
        M: "5",
        S: "4",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "6",
        WS: "5",
        Name: "Skaven Chieftain"
      }
    ],
    troopType: "RI",
    page: "SK, p. 3"
  },
  "skaven warlord": {
    url: "unit/skaven-warlord",
    stats: [
      {
        A: "4",
        I: "7",
        M: "5",
        S: "4",
        T: "4",
        W: "3",
        BS: "4",
        Ld: "7",
        WS: "6",
        Name: "Skaven Warlord"
      }
    ],
    troopType: "RI",
    page: "SK, p. 3"
  },
  "skeletal steed tomb kings": {
    url: "unit/skeletal-steed-tomb-kings",
    stats: [
      {
        A: "1",
        I: "2",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Skeletal Steed"
      }
    ],
    troopType: "LCa",
    page: "RH, p. 131"
  },
  "skeletal steed vampire counts": {
    url: "unit/skeletal-steed-vampire-counts",
    stats: [
      {
        A: "1",
        I: "2",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Skeletal Steed"
      }
    ],
    troopType: "HCa",
    page: "VC, p. 8"
  },
  "skeleton archers": {
    url: "unit/skeleton-archers",
    stats: [
      {
        A: "1",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Skeleton Archer"
      },
      {
        A: "1",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Master of Arrows"
      }
    ],
    troopType: "RI",
    page: "RH, p. 134"
  },
  "skeleton cavalry cohort": {
    url: "unit/skeleton-cavalry-cohort",
    stats: [
      {
        A: "1",
        I: "2",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Royal Host Horseman"
      },
      {
        A: "1",
        I: "2",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Royal Host Horse Archer"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Master of Horse"
      },
      {
        A: "1",
        I: "2",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Skeletal Steed"
      }
    ],
    troopType: "HCa",
    page: "AJ:TKoK, p. 44"
  },
  "skeleton chariot": {
    url: "unit/skeleton-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "2",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Skeletal Steed (x2)"
      }
    ],
    troopType: "LCh",
    page: "RH, p. 131"
  },
  "skeleton chariots": {
    url: "unit/skeleton-chariots",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "2",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Skeletal Crew (x2)"
      },
      {
        A: "2",
        I: "2",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "2",
        Ld: "7",
        WS: "3",
        Name: "Master Charioteer"
      },
      {
        A: "1",
        I: "2",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Skeletal Steed (x2)"
      }
    ],
    troopType: "LCh",
    page: "RH, p. 141"
  },
  "skeleton horse archers": {
    url: "unit/skeleton-horse-archers",
    stats: [
      {
        A: "1",
        I: "2",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Skeleton Horse Archer"
      },
      {
        A: "1",
        I: "2",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Master of Horse"
      },
      {
        A: "1",
        I: "2",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Skeletal Steed"
      }
    ],
    troopType: "LCa",
    page: "RH, p. 138"
  },
  "skeleton horsemen": {
    url: "unit/skeleton-horsemen",
    stats: [
      {
        A: "1",
        I: "2",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Skeleton Horseman"
      },
      {
        A: "2",
        I: "2",
        M: "-",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Master of Horse"
      },
      {
        A: "1",
        I: "2",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Skeletal Steed"
      }
    ],
    troopType: "HCa",
    page: "RH, p. 137"
  },
  "skeleton infantry cohort": {
    url: "unit/skeleton-infantry-cohort",
    stats: [
      {
        A: "1",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Royal Host Warrior"
      },
      {
        A: "1",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Royal Host Archer"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Master of Arms"
      }
    ],
    troopType: "RI",
    page: "AJ:TKoK, p. 43"
  },
  "skeleton skirmishers": {
    url: "unit/skeleton-skirmishers",
    stats: [
      {
        A: "1",
        I: "2",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "4",
        WS: "2",
        Name: "Skeleton Skirmisher"
      }
    ],
    troopType: "RI",
    page: "RH, p. 134"
  },
  "skeleton warriors tomb kings": {
    url: "unit/skeleton-warriors-tomb-kings",
    stats: [
      {
        A: "1",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Skeleton Warrior"
      },
      {
        A: "2",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Master of Arms"
      }
    ],
    troopType: "RI",
    page: "RH, p. 133"
  },
  "skeleton warriors vampire counts": {
    url: "unit/skeleton-warriors-vampire-counts",
    stats: [
      {
        A: "1",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Skeleton Warrior"
      },
      {
        A: "2",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "5",
        WS: "2",
        Name: "Skeleton Champion"
      }
    ],
    troopType: "RI",
    page: "VC, p. 10"
  },
  "skin wolves": {
    url: "unit/skin-wolves",
    stats: [
      {
        A: "3",
        I: "4",
        M: "7",
        S: "4",
        T: "4",
        W: "3",
        BS: "-",
        Ld: "7",
        WS: "5",
        Name: "Skin Wolf"
      },
      {
        A: "4",
        I: "4",
        M: "7",
        S: "4",
        T: "4",
        W: "3",
        BS: "-",
        Ld: "7",
        WS: "5",
        Name: "Skin Wolf Jarl"
      }
    ],
    troopType: "MI",
    page: "AJ:WoC, p. 40"
  },
  "skink chief": {
    url: "unit/skink-chief",
    stats: [
      {
        A: "3",
        I: "6",
        M: "6",
        S: "4",
        T: "3",
        W: "2",
        BS: "5",
        Ld: "6",
        WS: "4",
        Name: "Skink Chief"
      }
    ],
    troopType: "RI",
    page: "LM, p. 4"
  },
  "skink priest": {
    url: "unit/skink-priest",
    stats: [
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "2",
        W: "2",
        BS: "3",
        Ld: "6",
        WS: "2",
        Name: "Skink Priest"
      }
    ],
    troopType: "RI",
    page: "LM, p. 4"
  },
  "skink skirmishers": {
    url: "unit/skink-skirmishers",
    stats: [
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "2",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Skink"
      },
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "2",
        W: "1",
        BS: "4",
        Ld: "5",
        WS: "2",
        Name: "Patrol Leader"
      }
    ],
    troopType: "RI",
    page: "LM, p. 7"
  },
  "skull cannon of khorne": {
    url: "unit/skull-cannon-of-khorne",
    stats: [
      {
        A: "3",
        I: "2",
        M: "7",
        S: "5",
        T: "5",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Skull Cannon"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Bloodletter Crew (2x)"
      }
    ],
    troopType: "HCh",
    page: "DoC, p. 8"
  },
  "sky lantern": {
    url: "unit/sky-lantern",
    stats: [
      {
        A: "-",
        I: "-",
        M: "1",
        S: "5",
        T: "4",
        W: "7",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Sky Lantern"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "8",
        WS: "3",
        Name: "Lantern Gunners (x4)"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "5",
        Ld: "8",
        WS: "3",
        Name: "Commander (x1)"
      }
    ],
    troopType: "HCh",
    page: "AJ:AoGC, p. 34"
  },
  "slann mage-priest": {
    url: "unit/slann-mage-priest",
    stats: [
      {
        A: "1",
        I: "2",
        M: "2",
        S: "3",
        T: "4",
        W: "5",
        BS: "3",
        Ld: "9",
        WS: "2",
        Name: "Slann Mage-Priest"
      }
    ],
    troopType: "MCr",
    page: "LM, p. 3"
  },
  slaughtermaster: {
    url: "unit/slaughtermaster",
    stats: [
      {
        A: "4",
        I: "3",
        M: "6",
        S: "4",
        T: "5",
        W: "5",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Slaughtermaster"
      }
    ],
    troopType: "MI",
    page: "OK, p. 4"
  },
  slayers: {
    url: "unit/slayers",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "10",
        WS: "4",
        Name: "Troll Slayer"
      },
      {
        A: "2",
        I: "3",
        M: "3",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "10",
        WS: "5",
        Name: "Giant Slayer"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 27"
  },
  "sneaky gits": {
    url: "unit/sneaky-gits",
    stats: [
      {
        A: "1",
        I: "4",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "5",
        WS: "4",
        Name: "Sneaking Git"
      },
      {
        A: "2",
        I: "4",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "5",
        WS: "4",
        Name: "Murder Boss"
      }
    ],
    troopType: "RI",
    page: "CD, p. 8"
  },
  "snotling mob": {
    url: "unit/snotling-mob",
    stats: [
      {
        A: "5",
        I: "3",
        M: "5",
        S: "2",
        T: "2",
        W: "6",
        BS: "2",
        Ld: "4",
        WS: "2",
        Name: "Snotlings"
      }
    ],
    troopType: "Sw",
    page: "RH, p. 24"
  },
  "snotling pump wagon": {
    url: "unit/snotling-pump-wagon",
    stats: [
      {
        A: "-",
        I: "-",
        M: "2D6",
        S: "4",
        T: "4",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Pump Wagon"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "2",
        T: "-",
        W: "-",
        BS: "2",
        Ld: "4",
        WS: "2",
        Name: "Snotling Crew (x6)"
      }
    ],
    troopType: "LCh",
    page: "RH, p. 34"
  },
  "sorcerer lord": {
    url: "unit/sorcerer-lord",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Sorcerer Lord"
      }
    ],
    troopType: "HI",
    page: "RH, p. 58"
  },
  "sorcerer-prophet": {
    url: "unit/sorcerer-prophet",
    stats: [
      {
        A: "3",
        I: "2",
        M: "3",
        S: "4",
        T: "5",
        W: "3",
        BS: "4",
        Ld: "10",
        WS: "5",
        Name: "Sorcerer-Prophet"
      }
    ],
    troopType: "HI",
    page: "CD, p. 3"
  },
  sorceress: {
    url: "unit/sorceress",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "2",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Sorceress"
      }
    ],
    troopType: "RI",
    page: "DE, p. 4"
  },
  "soul grinder": {
    url: "unit/soul-grinder",
    stats: [
      {
        A: "4",
        I: "3",
        M: "8",
        S: "6",
        T: "6",
        W: "6",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Soul Grinder"
      }
    ],
    troopType: "Be",
    page: "DoC, p. 26"
  },
  spellsinger: {
    url: "unit/spellsinger",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "2",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Spellsinger"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 121"
  },
  spellweaver: {
    url: "unit/spellweaver",
    stats: [
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "3",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Spellweaver"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 121"
  },
  "spirit hosts": {
    url: "unit/spirit-hosts",
    stats: [
      {
        A: "4",
        I: "1",
        M: "6",
        S: "3",
        T: "3",
        W: "4",
        BS: "0",
        Ld: "4",
        WS: "3",
        Name: "Spirit Host"
      }
    ],
    troopType: "Sw",
    page: "VC, p. 12"
  },
  squires: {
    url: "unit/squires",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Squire"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Esquire"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 91"
  },
  "star dragon": {
    url: "unit/star-dragon",
    stats: [
      {
        A: "6",
        I: "2",
        M: "6",
        S: "7",
        T: "(+3)",
        W: "(+6)",
        BS: "-",
        Ld: "-",
        WS: "7",
        Name: "Star Dragon"
      }
    ],
    troopType: "Be",
    page: "FoF, p. 174"
  },
  "state missile troops": {
    url: "unit/state-missile-troops",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "State Missile Trooper"
      },
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "7",
        WS: "3",
        Name: "Sergeant"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 58"
  },
  "state troops": {
    url: "unit/state-troops",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "State Trooper"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Sergeant"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 57"
  },
  "steed of slaanesh": {
    url: "unit/steed-of-slaanesh",
    stats: [
      {
        A: "1",
        I: "5",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Steed of Slaanesh"
      }
    ],
    troopType: "LCa",
    page: "DoC, p. 14"
  },
  stegadon: {
    url: "unit/stegadon",
    stats: [
      {
        A: "4",
        I: "2",
        M: "6",
        S: "5",
        T: "6",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Stegadon"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "6",
        WS: "2",
        Name: "Skink Crew (x5)"
      }
    ],
    troopType: "Be",
    page: "LM, p. 13"
  },
  "stone troll mob": {
    url: "unit/stone-troll-mob",
    stats: [
      {
        A: "3",
        I: "1",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "1",
        Ld: "7",
        WS: "3",
        Name: "Stone Troll"
      }
    ],
    troopType: "MI",
    page: "RH, p. 28"
  },
  stonehorn: {
    url: "unit/stonehorn",
    stats: [
      {
        A: "4",
        I: "2",
        M: "7",
        S: "6",
        T: "(+1)",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Stonehorn"
      }
    ],
    troopType: "Be",
    page: "OK, p. 7"
  },
  "stonehorn riders": {
    url: "unit/stonehorn-riders",
    stats: [
      {
        A: "4",
        I: "2",
        M: "7",
        S: "6",
        T: "6",
        W: "6",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Stonehorn"
      },
      {
        A: "3",
        I: "2",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Ogre Beast Rider (x1)"
      },
      {
        A: "3",
        I: "2",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Ogre Crew (x1)"
      }
    ],
    troopType: "Be",
    page: "OK, p. 15"
  },
  "storm weaver": {
    url: "unit/storm-weaver",
    stats: [
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "2",
        BS: "4",
        Ld: "9",
        WS: "4",
        Name: "Storm Weaver"
      }
    ],
    troopType: "RI",
    page: "AJ:HER, p. 40"
  },
  stormvermin: {
    url: "unit/stormvermin",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "4",
        Name: "Stormvermin"
      },
      {
        A: "2",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "4",
        Name: "Fangleader"
      }
    ],
    troopType: "RI",
    page: "SK, p. 7"
  },
  strategist: {
    url: "unit/strategist",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "2",
        BS: "4",
        Ld: "9",
        WS: "4",
        Name: "Strategist"
      }
    ],
    troopType: "RI",
    page: "AJ:AoGC, p. 31"
  },
  "strigoi ghoul king": {
    url: "unit/strigoi-ghoul-king",
    stats: [
      {
        A: "5",
        I: "7",
        M: "6",
        S: "5",
        T: "5",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "6",
        Name: "Strigoi Ghoul King"
      }
    ],
    troopType: "RI",
    page: "VC, p. 6"
  },
  "sun dragon": {
    url: "unit/sun-dragon",
    stats: [
      {
        A: "4",
        I: "4",
        M: "6",
        S: "5",
        T: "(+2)",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Sun Dragon"
      }
    ],
    troopType: "Be",
    page: "FoF, p. 174"
  },
  "supreme astromancer": {
    url: "unit/supreme-astromancer",
    stats: [
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "3",
        Name: "Supreme Astromancer"
      }
    ],
    troopType: "RI",
    page: "AJ:TBotGB, p. 44"
  },
  "supreme sorceress": {
    url: "unit/supreme-sorceress",
    stats: [
      {
        A: "2",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "3",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Supreme Sorceress"
      }
    ],
    troopType: "RI",
    page: "DE, p. 4"
  },
  "swordmasters of hoeth": {
    url: "unit/swordmasters-of-hoeth",
    stats: [
      {
        A: "1",
        I: "6",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "6",
        Name: "Swordmaster"
      },
      {
        A: "2",
        I: "6",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "6",
        Name: "Bladelord"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 164"
  },
  "sylvan boar": {
    url: "unit/sylvan-boar",
    stats: [
      {
        A: "1",
        I: "3",
        M: "6",
        S: "4",
        T: "4",
        W: "1",
        BS: "-",
        Ld: "5",
        WS: "3",
        Name: "Sylvan Boar"
      }
    ],
    troopType: "WB",
    page: "AJ:WER, p. 41"
  },
  "temple guard": {
    url: "unit/temple-guard",
    stats: [
      {
        A: "2",
        I: "1",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "8",
        WS: "4",
        Name: "Temple Guard"
      },
      {
        A: "3",
        I: "1",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "8",
        WS: "4",
        Name: "Revered Guardian"
      }
    ],
    troopType: "HI",
    page: "LM, p. 6"
  },
  terradon: {
    url: "unit/terradon",
    stats: [
      {
        A: "1",
        I: "2",
        M: "2",
        S: "4",
        T: "(+1)",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Terradon"
      }
    ],
    troopType: "MCa",
    page: "LM, p. 5"
  },
  "terradon riders": {
    url: "unit/terradon-riders",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "5",
        WS: "2",
        Name: "Terradon Rider"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "3",
        W: "2",
        BS: "4",
        Ld: "5",
        WS: "2",
        Name: "Sky Leader"
      },
      {
        A: "1",
        I: "2",
        M: "2",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Terradon"
      }
    ],
    troopType: "MCa",
    page: "LM, p. 10"
  },
  terrorgheist: {
    url: "unit/terrorgheist",
    stats: [
      {
        A: "4",
        I: "3",
        M: "6",
        S: "5",
        T: "6",
        W: "6",
        BS: "0",
        Ld: "4",
        WS: "3",
        Name: "Terrorgheist"
      }
    ],
    troopType: "Be",
    page: "VC, p. 21"
  },
  "terrorgheist mount": {
    url: "unit/terrorgheist-mount",
    stats: [
      {
        A: "4",
        I: "3",
        M: "6",
        S: "5",
        T: "(+1)",
        W: "(+5)",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Terrorgheist (Mount)"
      }
    ],
    troopType: "Be",
    page: "VC, p. 21"
  },
  "teutogen guard": {
    url: "unit/teutogen-guard",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Teutogen Guard"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "First Knight"
      }
    ],
    troopType: "HI",
    page: "AJ:EoM, p. 39"
  },
  thane: {
    url: "unit/thane",
    stats: [
      {
        A: "3",
        I: "3",
        M: "3",
        S: "4",
        T: "5",
        W: "2",
        BS: "4",
        Ld: "9",
        WS: "6",
        Name: "Thane"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 12"
  },
  "the green knight": {
    url: "unit/the-green-knight",
    stats: [
      {
        A: "4",
        I: "6",
        M: "-",
        S: "4",
        T: "4",
        W: "4",
        BS: "3",
        Ld: "9",
        WS: "7",
        Name: "The Green Knight"
      },
      {
        A: "1",
        I: "4",
        M: "8",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "The Shadow Steed"
      }
    ],
    troopType: "HCa",
    page: "AJ:KoB, p. 36"
  },
  "thorgrim ulleksson": {
    url: "unit/thorgrim-ulleksson",
    stats: [
      {
        A: "3",
        I: "3",
        M: "3",
        S: "4",
        T: "5",
        W: "3",
        BS: "4",
        Ld: "10",
        WS: "6",
        Name: "Thorgrim Ulleksson"
      }
    ],
    troopType: "HI",
    page: "AJ:DMH, p. 35"
  },
  thunderers: {
    url: "unit/thunderers",
    stats: [
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "9",
        WS: "3",
        Name: "Thunderer"
      },
      {
        A: "1",
        I: "2",
        M: "3",
        S: "3",
        T: "4",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "3",
        Name: "Veteran"
      }
    ],
    troopType: "HI",
    page: "FoF, p. 21"
  },
  thundertusk: {
    url: "unit/thundertusk",
    stats: [
      {
        A: "4",
        I: "2",
        M: "6",
        S: "6",
        T: "(+1)",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Thundertusk"
      }
    ],
    troopType: "Be",
    page: "OK, p. 7"
  },
  "thundertusk riders": {
    url: "unit/thundertusk-riders",
    stats: [
      {
        A: "4",
        I: "2",
        M: "6",
        S: "6",
        T: "6",
        W: "6",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Thundertusk"
      },
      {
        A: "3",
        I: "2",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Ogre Beast Rider (x1)"
      },
      {
        A: "3",
        I: "2",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Ogre Crew (x1)"
      }
    ],
    troopType: "Be",
    page: "OK, p. 16"
  },
  "tiranoc chariot": {
    url: "unit/tiranoc-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "4",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Tiranoc Chariot"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Tiranoc Charioteer (x2)"
      },
      {
        A: "1",
        I: "4",
        M: "9",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Elven Steed (x2)"
      }
    ],
    troopType: "LCh",
    page: "FoF, p. 171"
  },
  "tomb banshee": {
    url: "unit/tomb-banshee",
    stats: [
      {
        A: "1",
        I: "3",
        M: "6",
        S: "3",
        T: "3",
        W: "2",
        BS: "0",
        Ld: "6",
        WS: "3",
        Name: "Tomb Banshee"
      }
    ],
    troopType: "RI",
    page: "VC, p. 7"
  },
  "tomb guard": {
    url: "unit/tomb-guard",
    stats: [
      {
        A: "1",
        I: "2",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Tomb Guard"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Tomb Captain"
      }
    ],
    troopType: "RI",
    page: "RH, p. 132"
  },
  "tomb guard chariots": {
    url: "unit/tomb-guard-chariots",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "4",
        T: "4",
        W: "3",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "2",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Tomb Guard Crew (x2)"
      },
      {
        A: "2",
        I: "2",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Tomb Captain"
      },
      {
        A: "1",
        I: "2",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "2",
        Name: "Skeletal Steed (x2)"
      }
    ],
    troopType: "LCh",
    page: "AJ:TKoK, p. 45"
  },
  "tomb king": {
    url: "unit/tomb-king",
    stats: [
      {
        A: "4",
        I: "4",
        M: "4",
        S: "5",
        T: "5",
        W: "4",
        BS: "3",
        Ld: "10",
        WS: "6",
        Name: "Tomb King"
      }
    ],
    troopType: "RI",
    page: "RH, p. 126"
  },
  "tomb prince": {
    url: "unit/tomb-prince",
    stats: [
      {
        A: "3",
        I: "3",
        M: "4",
        S: "4",
        T: "5",
        W: "3",
        BS: "3",
        Ld: "9",
        WS: "5",
        Name: "Tomb Prince"
      }
    ],
    troopType: "RI",
    page: "RH, p. 126"
  },
  "tomb scorpion": {
    url: "unit/tomb-scorpion",
    stats: [
      {
        A: "4",
        I: "3",
        M: "7",
        S: "5",
        T: "5",
        W: "3",
        BS: "0",
        Ld: "8",
        WS: "4",
        Name: "Tomb Scorpion"
      }
    ],
    troopType: "MCr",
    page: "RH, p. 144"
  },
  "tomb swarms": {
    url: "unit/tomb-swarms",
    stats: [
      {
        A: "5",
        I: "1",
        M: "5",
        S: "2",
        T: "2",
        W: "5",
        BS: "0",
        Ld: "10",
        WS: "3",
        Name: "Tomb Swarm"
      }
    ],
    troopType: "Sw",
    page: "RH, p. 136"
  },
  "tree kin": {
    url: "unit/tree-kin",
    stats: [
      {
        A: "3",
        I: "3",
        M: "5",
        S: "4",
        T: "6",
        W: "3",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Tree Kin"
      },
      {
        A: "4",
        I: "3",
        M: "5",
        S: "4",
        T: "6",
        W: "3",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Elder"
      }
    ],
    troopType: "MI",
    page: "FoF, p. 133"
  },
  treeman: {
    url: "unit/treeman",
    stats: [
      {
        A: "5",
        I: "2",
        M: "5",
        S: "5",
        T: "6",
        W: "5",
        BS: "4",
        Ld: "9",
        WS: "6",
        Name: "Treeman"
      }
    ],
    troopType: "Be",
    page: "FoF, p. 140"
  },
  "treeman ancient": {
    url: "unit/treemen-ancient",
    stats: [
      {
        A: "3",
        I: "2",
        M: "5",
        S: "5",
        T: "6",
        W: "6",
        BS: "5",
        Ld: "10",
        WS: "5",
        Name: "Treeman Ancient"
      }
    ],
    troopType: "Be",
    page: "FoF, p. 124"
  },
  troglodon: {
    url: "unit/troglodon",
    stats: [
      {
        A: "3",
        I: "2",
        M: "7",
        S: "5",
        T: "5",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Troglodon"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "8",
        WS: "2",
        Name: "Skink Oracle"
      }
    ],
    troopType: "MCr",
    page: "LM, p. 15"
  },
  "troll hag": {
    url: "unit/troll-hag",
    stats: [
      {
        A: "3",
        I: "2",
        M: "5",
        S: "6",
        T: "5",
        W: "6",
        BS: "2",
        Ld: "8",
        WS: "3",
        Name: "Troll Hag"
      }
    ],
    troopType: "Be",
    page: "AJ:O&GT, p. 38"
  },
  "tuskgor chariot": {
    url: "unit/tuskgor-chariot",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "4",
        W: "4",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "Chariot"
      },
      {
        A: "1",
        I: "4",
        M: "-",
        S: "4",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Bestigor Crew (x1)"
      },
      {
        A: "1",
        I: "3",
        M: "-",
        S: "3",
        T: "-",
        W: "-",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Gor Crew (x1)"
      },
      {
        A: "1",
        I: "2",
        M: "7",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Tuskgor (x2)"
      }
    ],
    troopType: "HCh",
    page: "RH, p. 103"
  },
  tyrant: {
    url: "unit/tyrant",
    stats: [
      {
        A: "5",
        I: "5",
        M: "6",
        S: "5",
        T: "5",
        W: "5",
        BS: "4",
        Ld: "9",
        WS: "6",
        Name: "Tyrant"
      }
    ],
    troopType: "MI",
    page: "OK, p. 3"
  },
  "ungor herd": {
    url: "unit/ungor-herd",
    stats: [
      {
        A: "1",
        I: "3",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Ungor"
      },
      {
        A: "2",
        I: "3",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Half-horn"
      }
    ],
    troopType: "RI",
    page: "RH, p. 98"
  },
  "ungor ravagers": {
    url: "unit/ungor-ravagers",
    stats: [
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Ungor Ravager"
      }
    ],
    troopType: "RI",
    page: "AJ:BB, p. 39"
  },
  "ungrim ironfist": {
    url: "unit/ungrim-ironfist",
    stats: [
      {
        A: "4",
        I: "5",
        M: "3",
        S: "4",
        T: "6",
        W: "3",
        BS: "4",
        Ld: "10",
        WS: "9",
        Name: "Ungrim Ironfist"
      }
    ],
    troopType: "HI",
    page: "AJ:DMH, p. 37"
  },
  unicorn: {
    url: "unit/unicorn",
    stats: [
      {
        A: "2",
        I: "5",
        M: "10",
        S: "4",
        T: "-",
        W: "(+1)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Unicorn"
      }
    ],
    troopType: "MCa",
    page: "FoF, p. 90 & 127, AJ:HER, p. 40"
  },
  ushabti: {
    url: "unit/ushabti",
    stats: [
      {
        A: "3",
        I: "2",
        M: "5",
        S: "4",
        T: "4",
        W: "3",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Ushabti"
      },
      {
        A: "4",
        I: "2",
        M: "5",
        S: "4",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Ancient"
      }
    ],
    troopType: "MI",
    page: "RH, p. 135"
  },
  "vampire count": {
    url: "unit/vampire-count",
    stats: [
      {
        A: "4",
        I: "6",
        M: "6",
        S: "5",
        T: "5",
        W: "3",
        BS: "5",
        Ld: "8",
        WS: "7",
        Name: "Vampire Count"
      }
    ],
    troopType: "RI",
    page: "VC, p. 3"
  },
  "vampire thrall": {
    url: "unit/vampire-thrall",
    stats: [
      {
        A: "3",
        I: "5",
        M: "6",
        S: "5",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "7",
        WS: "6",
        Name: "Vampire Thrall"
      }
    ],
    troopType: "RI",
    page: "VC, p. 3"
  },
  vargheists: {
    url: "unit/vargheists",
    stats: [
      {
        A: "3",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "0",
        Ld: "7",
        WS: "4",
        Name: "Vargheist"
      },
      {
        A: "4",
        I: "4",
        M: "6",
        S: "5",
        T: "4",
        W: "3",
        BS: "0",
        Ld: "7",
        WS: "4",
        Name: "Vargoyle"
      }
    ],
    troopType: "MI",
    page: "VC, p. 12"
  },
  varghulf: {
    url: "unit/varghulf",
    stats: [
      {
        A: "4",
        I: "4",
        M: "8",
        S: "5",
        T: "5",
        W: "4",
        BS: "0",
        Ld: "4",
        WS: "5",
        Name: "Varghulf"
      }
    ],
    troopType: "MCr",
    page: "VC, p. 22"
  },
  "venerable ushabti": {
    url: "unit/venerable-ushabti",
    stats: [
      {
        A: "3",
        I: "2",
        M: "4",
        S: "5",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Venerable Ushabti"
      },
      {
        A: "4",
        I: "2",
        M: "4",
        S: "5",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Venerable Ancient"
      }
    ],
    troopType: "MI",
    page: "AJ:TKoK, p. 43"
  },
  "veteran freeblades": {
    url: "unit/veteran-freeblades",
    stats: [
      {
        A: "1",
        I: "3",
        M: "-",
        S: "4",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Veteran Freeblade"
      },
      {
        A: "2",
        I: "3",
        M: "-",
        S: "4",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Commander"
      },
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhorse"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Warhorse"
      }
    ],
    troopType: "HCa",
    page: "AJ:TWoSF, p. 40"
  },
  "veteran sellswords": {
    url: "unit/veteran-sellswords",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "5",
        WS: "4",
        Name: "Veteran Sellsword"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "4",
        Name: "Veteran Officer"
      }
    ],
    troopType: "RI",
    page: "AJ:TWoSF, p. 39"
  },
  "veteran state troops": {
    url: "unit/veteran-state-troops",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Veteran State Trooper"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "4",
        Name: "Veteran Sergeant"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 57"
  },
  "wandering mercenaries": {
    url: "unit/wandering-mercenaries",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "7",
        WS: "3",
        Name: "Wandering Mercenary"
      }
    ],
    troopType: "RI",
    page: "BMGC, p. 41"
  },
  "war altar of sigmar": {
    url: "unit/war-altar-of-sigmar",
    stats: [
      {
        A: "-",
        I: "-",
        M: "-",
        S: "5",
        T: "5",
        W: "5",
        BS: "-",
        Ld: "-",
        WS: "-",
        Name: "War Altar"
      },
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Barded Warhorse (x2)"
      }
    ],
    troopType: "HCh",
    page: "FoF, p. 67"
  },
  "war boar": {
    url: "unit/war-boar",
    stats: [
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "War Boar"
      }
    ],
    troopType: "HCa",
    page: "RH, p. 19"
  },
  "war hydra": {
    url: "unit/war-hydra",
    stats: [
      {
        A: "2",
        I: "3",
        M: "6",
        S: "5",
        T: "5",
        W: "5",
        BS: "0",
        Ld: "6",
        WS: "4",
        Name: "War Hydra"
      },
      {
        A: "1",
        I: "4",
        M: "6",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "8",
        WS: "4",
        Name: "Beastmaster Handlers (x2)"
      }
    ],
    troopType: "Be",
    page: "DE, p. 20"
  },
  "war lions": {
    url: "unit/war-lions",
    stats: [
      {
        A: "2",
        I: "4",
        M: "8",
        S: "4",
        T: "4",
        W: "1",
        BS: "0",
        Ld: "7",
        WS: "5",
        Name: "War Lion"
      }
    ],
    troopType: "WB",
    page: "AJ:HER, p. 44"
  },
  wardancers: {
    url: "unit/wardancers",
    stats: [
      {
        A: "2",
        I: "6",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "6",
        Name: "Wardancer"
      },
      {
        A: "3",
        I: "6",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "6",
        Name: "Bladesinger"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 131"
  },
  "warden of talsyn": {
    url: "unit/warden-of-talsyn",
    stats: [
      {
        A: "4",
        I: "6",
        M: "5",
        S: "4",
        T: "3",
        W: "3",
        BS: "4",
        Ld: "9",
        WS: "7",
        Name: "Warden of Talsyn"
      }
    ],
    troopType: "RI",
    page: "AJ:WER, p. 38"
  },
  wargor: {
    url: "unit/wargor",
    stats: [
      {
        A: "3",
        I: "4",
        M: "5",
        S: "4",
        T: "5",
        W: "2",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Wargor"
      }
    ],
    troopType: "HI",
    page: "RH, p. 92"
  },
  warhawk: {
    url: "unit/warhawk",
    stats: [
      {
        A: "2",
        I: "4",
        M: "2",
        S: "4",
        T: "(+1)",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhawk"
      }
    ],
    troopType: "MCa",
    page: "FoF, p. 127"
  },
  "warhawk riders": {
    url: "unit/warhawk-riders",
    stats: [
      {
        A: "1",
        I: "4",
        M: "-",
        S: "3",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Warhawk Rider"
      },
      {
        A: "2",
        I: "4",
        M: "-",
        S: "3",
        T: "4",
        W: "2",
        BS: "5",
        Ld: "8",
        WS: "4",
        Name: "Wind Rider"
      },
      {
        A: "2",
        I: "4",
        M: "2",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhawk"
      }
    ],
    troopType: "MCa",
    page: "FoF, p. 137"
  },
  warhoof: {
    url: "unit/warhoof",
    stats: [
      {
        A: "4",
        I: "3",
        M: "8",
        S: "5",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "7",
        WS: "5",
        Name: "Warhoof"
      }
    ],
    troopType: "LCa",
    page: "RH, p. 95"
  },
  "warhorse bretonnia": {
    url: "unit/warhorse-bretonnia",
    stats: [
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhorse"
      }
    ],
    troopType: "LCa",
    page: "FoF, p. 89"
  },
  warhorse: {
    url: "unit/warhorse-realms-of-men",
    stats: [
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhorse"
      }
    ],
    troopType: "LCa",
    page: "AJ:TWoSF, p. 38"
  },
  "warhorse warriors of chaos": {
    url: "unit/warhorse-warriors-of-chaos",
    stats: [
      {
        A: "1",
        I: "3",
        M: "8",
        S: "3",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Warhorse"
      }
    ],
    troopType: "LCa",
    page: "AJ:WoC, p. 38"
  },
  "warlock engineer": {
    url: "unit/warlock-engineer",
    stats: [
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Warlock Engineer"
      }
    ],
    troopType: "RI",
    page: "SK, p. 4"
  },
  "warped gors": {
    url: "unit/warped-gors",
    stats: [
      {
        A: "D3",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "2",
        Ld: "7",
        WS: "4",
        Name: "Warped Gor"
      },
      {
        A: "D3",
        I: "3",
        M: "5",
        S: "3",
        T: "4",
        W: "1",
        BS: "2",
        Ld: "8",
        WS: "4",
        Name: "Splice-horn"
      }
    ],
    troopType: "RI",
    page: "AJ:BB, p. 38"
  },
  "warpfire dragon": {
    url: "unit/warpfire-dragon",
    stats: [
      {
        A: "5",
        I: "3",
        M: "6",
        S: "6",
        T: "6",
        W: "6",
        BS: "0",
        Ld: "8",
        WS: "6",
        Name: "Warpfire Dragon"
      }
    ],
    troopType: "Be",
    page: "AJ:WoC, p. 44"
  },
  "warplock jezzails": {
    url: "unit/warplock-jezzails",
    stats: [
      {
        A: "2",
        I: "3",
        M: "5",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "5",
        WS: "3",
        Name: "Jezzail Team"
      }
    ],
    troopType: "RI",
    page: "SK, p. 10"
  },
  waystalker: {
    url: "unit/waystalker",
    stats: [
      {
        A: "2",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "2",
        BS: "7",
        Ld: "8",
        WS: "6",
        Name: "Waystalker"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 123"
  },
  waywatchers: {
    url: "unit/waywatchers",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "5",
        Ld: "8",
        WS: "4",
        Name: "Waywatcher"
      },
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "6",
        Ld: "8",
        WS: "4",
        Name: "Sentinel"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 132"
  },
  "weapon team": {
    url: "unit/weapon-team",
    stats: [
      {
        A: "2",
        I: "3",
        M: "5",
        S: "3",
        T: "3",
        W: "2",
        BS: "3",
        Ld: "4",
        WS: "3",
        Name: "Weapon Team Crew"
      }
    ],
    troopType: "RI",
    page: "SK, p. 8"
  },
  "white lions of chrace": {
    url: "unit/white-lions-of-chrace",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "5",
        Name: "White Lion"
      },
      {
        A: "2",
        I: "5",
        M: "5",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "5",
        Name: "Guardian"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 163"
  },
  "wight king": {
    url: "unit/wight-king",
    stats: [
      {
        A: "3",
        I: "4",
        M: "4",
        S: "5",
        T: "5",
        W: "3",
        BS: "0",
        Ld: "9",
        WS: "5",
        Name: "Wight King"
      }
    ],
    troopType: "RI",
    page: "VC, p. 7"
  },
  "wight lord": {
    url: "unit/wight-lord",
    stats: [
      {
        A: "2",
        I: "4",
        M: "4",
        S: "4",
        T: "5",
        W: "2",
        BS: "0",
        Ld: "8",
        WS: "4",
        Name: "Wight Lord"
      }
    ],
    troopType: "RI",
    page: "VC, p. 7"
  },
  "wild riders": {
    url: "unit/wild-riders",
    stats: [
      {
        A: "1",
        I: "5",
        M: "-",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Wild Rider"
      },
      {
        A: "2",
        I: "5",
        M: "-",
        S: "4",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Wild Hunter"
      },
      {
        A: "1",
        I: "4",
        M: "9",
        S: "4",
        T: "-",
        W: "-",
        BS: "-",
        Ld: "-",
        WS: "3",
        Name: "Steed of Kurnous"
      }
    ],
    troopType: "LCa",
    page: "FoF, p. 136"
  },
  "wildwood rangers": {
    url: "unit/wildwood-rangers",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Wildwood Ranger"
      },
      {
        A: "2",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "9",
        WS: "5",
        Name: "Wildwood Warden"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 130"
  },
  "winged warsphinx": {
    url: "unit/winged-warsphinx",
    stats: [
      {
        A: "4",
        I: "1",
        M: "6",
        S: "5",
        T: "6",
        W: "5",
        BS: "0",
        Ld: "8",
        WS: "4",
        Name: "Winged Warsphinx"
      }
    ],
    troopType: "Be",
    page: "AJ:TWoSF, p. 31"
  },
  "witch elves": {
    url: "unit/witch-elves",
    stats: [
      {
        A: "1",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Witch Elf"
      },
      {
        A: "2",
        I: "5",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Hag"
      }
    ],
    troopType: "RI",
    page: "DE, p. 12"
  },
  "witch hunter": {
    url: "unit/witch-hunter",
    stats: [
      {
        A: "2",
        I: "5",
        M: "4",
        S: "4",
        T: "4",
        W: "2",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Witch Hunter"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 51"
  },
  "wizard lord": {
    url: "unit/wizard-lord",
    stats: [
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "4",
        W: "3",
        BS: "3",
        Ld: "8",
        WS: "4",
        Name: "Wizard Lord"
      }
    ],
    troopType: "RI",
    page: "FoF, p. 49"
  },
  "wood elf beast pack": {
    url: "unit/wood-elf-beast-pack",
    stats: [
      {
        A: "1",
        I: "4",
        M: "5",
        S: "3",
        T: "3",
        W: "1",
        BS: "4",
        Ld: "8",
        WS: "4",
        Name: "Beast Keeper"
      },
      {
        A: "1",
        I: "3",
        M: "9",
        S: "3",
        T: "3",
        W: "1",
        BS: "-",
        Ld: "5",
        WS: "4",
        Name: "Deepwood Hound"
      },
      {
        A: "1",
        I: "4",
        M: "7",
        S: "3",
        T: "3",
        W: "1",
        BS: "-",
        Ld: "5",
        WS: "4",
        Name: "Forest Cat"
      },
      {
        A: "1",
        I: "3",
        M: "6",
        S: "4",
        T: "4",
        W: "1",
        BS: "-",
        Ld: "5",
        WS: "3",
        Name: "Sylvan Boar"
      },
      {
        A: "2",
        I: "3",
        M: "5",
        S: "4",
        T: "4",
        W: "2",
        BS: "-",
        Ld: "6",
        WS: "4",
        Name: "Bear of Loren"
      }
    ],
    page: "AJ:WER, p. 41"
  },
  wyvern: {
    url: "unit/wyvern",
    stats: [
      {
        A: "3",
        I: "3",
        M: "4",
        S: "6",
        T: "(+1)",
        W: "(+4)",
        BS: "-",
        Ld: "-",
        WS: "5",
        Name: "Wyvern"
      }
    ],
    troopType: "MCr",
    page: "RH, p. 35"
  },
  "yeomen guard": {
    url: "unit/yeomen-guard",
    stats: [
      {
        A: "1",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Yeoman Guard"
      },
      {
        A: "2",
        I: "3",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "3",
        Ld: "6",
        WS: "3",
        Name: "Warden"
      },
      {
        A: "2",
        I: "2",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "2",
        Ld: "6",
        WS: "3",
        Name: "Grail Monk"
      }
    ],
    troopType: "RI",
    page: "AJ:KoB, p. 43"
  },
  yhetees: {
    url: "unit/yhetees",
    stats: [
      {
        A: "3",
        I: "4",
        M: "7",
        S: "5",
        T: "4",
        W: "3",
        BS: "0",
        Ld: "7",
        WS: "3",
        Name: "Yhetee"
      },
      {
        A: "4",
        I: "4",
        M: "7",
        S: "5",
        T: "4",
        W: "3",
        BS: "0",
        Ld: "7",
        WS: "3",
        Name: "Greyback"
      }
    ],
    troopType: "MI",
    page: "OK, p. 11"
  },
  "zombie dragon": {
    url: "unit/zombie-dragon",
    stats: [
      {
        A: "5",
        I: "2",
        M: "6",
        S: "6",
        T: "(+1)",
        W: "(+5)",
        BS: "-",
        Ld: "-",
        WS: "4",
        Name: "Zombie Dragon"
      }
    ],
    troopType: "Be",
    page: "VC, p. 20"
  },
  zombies: {
    url: "unit/zombies",
    stats: [
      {
        A: "1",
        I: "1",
        M: "4",
        S: "3",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "2",
        WS: "2",
        Name: "Zombies"
      }
    ],
    troopType: "RI",
    page: "VC, p. 10"
  },
  "chaos warhounds warriors of chaos": {
    url: "unit/chaos-warhounds",
    stats: [
      {
        A: "1",
        I: "3",
        M: "7",
        S: "3",
        T: "3",
        W: "1",
        BS: "0",
        Ld: "6",
        WS: "4",
        Name: "Chaos Warhound"
      },
      {
        A: "1",
        I: "4",
        M: "5",
        S: "4",
        T: "4",
        W: "1",
        BS: "3",
        Ld: "8",
        WS: "5",
        Name: "Chaos Warhound Handler"
      }
    ],
    troopType: "WB",
    page: "RH, p. 70"
  },
  "'ere we go!": { url: "spell/ere-we-go", page: "RB, p. 335" },
  "'neath the shaden wodespan": {
    url: "spell/neath-the-shaden-wodespan",
    page: "AJ:BB, p. 45"
  },
  "accursed mirror": {
    url: "spell/accursed-mirror",
    page: "AJ:AoGC, p. 47"
  },
  "acidic bile": { url: "spell/acidic-bile" },
  acquiescence: { url: "spell/acquiescence", page: "RH, p. 83" },
  "ancestral warriors": {
    url: "spell/ancestral-warriors",
    page: "AJ:AoGC, p. 47"
  },
  apotheosis: { url: "spell/apotheosis", page: "LM, p. 21" },
  "arcane urgency": { url: "spell/arcane-urgency", page: "RB, p. 321" },
  "ariel's blessing": {
    url: "spell/ariels-blessing",
    page: "AJ:WER, p. 45"
  },
  "bad moon rizin'": { url: "spell/bad-moon-rizin", page: "RB, p. 335" },
  "battle lust": { url: "spell/battle-lust", page: "RB, p. 325" },
  "big smartz": { url: "spell/big-smartz" },
  "black horror": { url: "spell/black-horror", page: "DE, p. 26" },
  "blackened bolts": {
    url: "spell/blackened-bolts",
    page: "AJ:TRoW, p. 45"
  },
  "blue fire": { url: "spell/blue-fire", page: "RH, p. 83" },
  "brain bursta": { url: "spell/brain-bursta", page: "RH, p. 47" },
  "burning gaze": { url: "spell/burning-gaze", page: "FoF, p. 109" },
  "cacophonic hymn": { url: "spell/cacophonic-hymn", page: "DoC, p. 34" },
  "call of the wild": {
    url: "spell/call-of-the-wild",
    page: "AJ:BB, p. 45"
  },
  "chains of darkness": {
    url: "spell/chains-of-darkness",
    page: "AJ:TRoW, p. 45"
  },
  "cloud of corruption": {
    url: "spell/cloud-of-corruption",
    page: "SK, p. 24"
  },
  "column of crystal": {
    url: "spell/column-of-crystal",
    page: "RB, p. 331"
  },
  "confounding convocation": {
    url: "spell/confounding-convocation",
    page: "RB, p. 331"
  },
  "constellation of the dragon": {
    url: "spell/constellation-of-the-dragon",
    page: "AJ:AoGC, p. 46"
  },
  "corporeal unmaking": {
    url: "spell/corporeal-unmaking",
    page: "RB, p. 329"
  },
  "courage of aenarion": {
    url: "spell/courage-of-aenarion",
    page: "FoF, p. 186"
  },
  "crawling mists": { url: "spell/crawling-mists", page: "AJ:TRoW, p. 45" },
  "curse of arrow attraction": {
    url: "spell/curse-of-arrow-attraction",
    page: "RB, p. 321"
  },
  "curse of cowardly flight": {
    url: "spell/curse-of-cowardly-flight",
    page: "RB, p. 321"
  },
  "curse of hashut": { url: "spell/curse-of-hashut", page: "CD, p. 21" },
  "curse of years": { url: "spell/curse-of-years", page: "RB, p. 333" },
  "cursing word": { url: "spell/cursing-word", page: "DE, p. 26" },
  "daemonic familiars": {
    url: "spell/daemonic-familiars",
    page: "RB, p. 323"
  },
  "daemonic vessel": { url: "spell/daemonic-vessel", page: "RB, p. 323" },
  "daemonic vigour": { url: "spell/daemonic-vigour", page: "RB, p. 323" },
  "deathly cabal": { url: "spell/deathly-cabal", page: "RB, p. 333" },
  devolve: { url: "spell/devolve", page: "RH, p. 117" },
  "djaf's incantation of cursed blades": {
    url: "spell/djafs-incantation-of-cursed-blades",
    page: "RH, p. 155"
  },
  doombolt: { url: "spell/doombolt", page: "RB, p. 324" },
  "drain magic": { url: "spell/drain-magic", page: "RB, p. 328" },
  "durthu's wrath": { url: "spell/durthus-wrath", page: "AJ:WER, p. 45" },
  "earthen ramparts": { url: "spell/earthen-ramparts", page: "RB, p. 327" },
  "evil sun shinin'": { url: "spell/evil-sun-shinin", page: "RB, p. 335" },
  "fiery convocation": {
    url: "spell/fiery-convocation",
    page: "RB, p. 329"
  },
  fireball: { url: "spell/fireball", page: "RB, p. 321" },
  "fist of gork": { url: "spell/fist-of-gork-or-mork", page: "RB, p. 334" },
  "flames of hashut": { url: "spell/flames-of-hashut", page: "CD, p. 21" },
  "flaming sword": { url: "spell/flaming-sword", page: "RB, p. 327" },
  "fleshy abundance": { url: "spell/fleshy-abundance", page: "RH, p. 83" },
  "flock of doom beastmen": {
    url: "spell/flock-of-doom-beastmen",
    page: "AJ:BB, p. 45"
  },
  "flock of doom wood elves": {
    url: "spell/flock-of-doom-wood-elves",
    page: "FoF, p. 146"
  },
  "foetid whirlpool": { url: "spell/foetid-whirlpool" },
  "foot of gork": { url: "spell/foot-of-gork-or-mork", page: "RB, p. 335" },
  "forest walker": { url: "spell/forest-walker", page: "FoF, p. 146" },
  "fury of athel loren": {
    url: "spell/fury-of-athel-loren",
    page: "AJ:WER, p. 45"
  },
  "fury of khaine": { url: "spell/fury-of-khaine", page: "RB, p. 329" },
  "fury of the beast": {
    url: "spell/fury-of-the-beast",
    page: "AJ:BB, p. 45"
  },
  "gathering darkness": {
    url: "spell/gathering-darkness",
    page: "RB, p. 323"
  },
  "gaze of gork": { url: "spell/gaze-of-gork", page: "RH, p. 47" },
  "gift of mutation": { url: "spell/gift-of-mutation", page: "DoC, p. 34" },
  "glittering robe": { url: "spell/glittering-robe", page: "RB, p. 330" },
  "great bastion": { url: "spell/great-bastion", page: "AJ:AoGC, p. 46" },
  hammerhand: { url: "spell/hammerhand", page: "RB, p. 320" },
  "hand of khaine": { url: "spell/hand-of-khaine", page: "FoF, p. 186" },
  "hand of mork": { url: "spell/hand-of-mork-or-gork", page: "RB, p. 335" },
  "hellish vigour": { url: "spell/hellish-vigour", page: "VC, p. 29" },
  "hidden pathways": {
    url: "spell/hidden-pathways",
    page: "AJ:WER, p. 45"
  },
  "in the gloaming wildwood": {
    url: "spell/in-the-gloaming-wildwood",
    page: "AJ:BB, p. 45"
  },
  "infernal gateway": { url: "spell/infernal-gateway", page: "RB, p. 325" },
  "itchy nuisance": { url: "spell/itchy-nuisance", page: "RH, p. 47" },
  "khsar's incantation of the desert wind": {
    url: "spell/khsars-incantation-of-the-desert-wind",
    page: "RH, p. 155"
  },
  "light of death": { url: "spell/light-of-death", page: "RH, p. 149" },
  "light of protection": {
    url: "spell/light-of-protection",
    page: "RH, p. 149"
  },
  "maelstrom of chaos": {
    url: "spell/maelstrom-of-chaos",
    page: "AJ:TRoW, p. 44"
  },
  "mantle of ghorok": { url: "spell/mantle-of-ghorok", page: "RH, p. 117" },
  "miasmic mirage": { url: "spell/miasmic-mirage", page: "RB, p. 331" },
  "might of heaven & earth": {
    url: "spell/might-of-heaven-and-earth",
    page: "AJ:AoGC, p. 46"
  },
  "mind razor": { url: "spell/mind-razor", page: "RB, p. 331" },
  monsoon: { url: "spell/monsoon", page: "LM, p. 21" },
  "mork’s curse": { url: "spell/morks-curse", page: "RH, p. 47" },
  "oaken shield": { url: "spell/oaken-shield", page: "RB, p. 321" },
  phantasmagoria: { url: "spell/phantasmagoria", page: "RB, p. 325" },
  "pillar of fire": { url: "spell/pillar-of-fire", page: "RB, p. 321" },
  "pink fire": { url: "spell/pink-fire", page: "DoC, p. 34" },
  "plague of rust": { url: "spell/plague-of-rust", page: "RB, p. 327" },
  "plague wind": { url: "spell/plague-wind", page: "DoC, p. 34" },
  "primordial gloom": {
    url: "spell/primordial-gloom",
    page: "AJ:BB, p. 44"
  },
  "raise dead": { url: "spell/raise-dead", page: "VC, p. 29" },
  "rapid regeneration": { url: "spell/rapid-regeneration" },
  "ravenous recourse": { url: "spell/ravenous-recourse" },
  "rune of haste & urgency": {
    url: "spell/rune-of-haste-and-urgency",
    page: "FoF, p. 15"
  },
  "rune of hearth & home": {
    url: "spell/rune-of-hearth-and-home",
    page: "FoF, p. 15"
  },
  "rune of oath & steel": {
    url: "spell/rune-of-oath-and-steel",
    page: "FoF, p. 15"
  },
  "rune of wrath & ruin": {
    url: "spell/rune-of-wrath-and-ruin",
    page: "FoF, p. 15"
  },
  "sapping blight": { url: "spell/sapping-blight", page: "AJ:WER, p. 45" },
  "shadowed assailants": {
    url: "spell/shadowed-assailants",
    page: "AJ:TRoW, p. 45"
  },
  "shield of saphery": {
    url: "spell/shield-of-saphery",
    page: "RB, p. 329"
  },
  "shimmering dragon": {
    url: "spell/shimmering-dragon",
    page: "RB, p. 331"
  },
  skitterleap: { url: "spell/skitterleap", page: "SK, p. 24" },
  "soul eater": { url: "spell/soul-eater", page: "RB, p. 325" },
  "spectral doppelganger": {
    url: "spell/spectral-doppelganger",
    page: "RB, p. 331"
  },
  "spectral steed": { url: "spell/spectral-steed", page: "RB, p. 333" },
  "spirit leech": { url: "spell/spirit-leech", page: "RB, p. 333" },
  "spirits of wind & shadow": {
    url: "spell/spirits-of-wind-and-shadow",
    page: "AJ:AoGC, p. 47"
  },
  "spiritual vortex": { url: "spell/spiritual-vortex", page: "RB, p. 333" },
  "spiteful torrent": {
    url: "spell/spiteful-torrent",
    page: "AJ:WER, p. 45"
  },
  "steed of shadows": { url: "spell/steed-of-shadows", page: "RB, p. 323" },
  "storm of ash": { url: "spell/storm-of-ash", page: "CD, p. 21" },
  strangleroot: { url: "spell/strangleroot", page: "AJ:BB, p. 45" },
  "stream of corruption": {
    url: "spell/stream-of-corruption",
    page: "RB, p. 325"
  },
  "summon elemental spirit": {
    url: "spell/summon-elemental-spirit",
    page: "RB, p. 327"
  },
  "swirling mists": { url: "spell/swirling-mists", page: "AJ:WER, p. 44" },
  tempest: { url: "spell/tempest", page: "RB, p. 329" },
  "the dwellers below": {
    url: "spell/the-dwellers-below",
    page: "RB, p. 332"
  },
  "the lady's gift": { url: "spell/the-ladys-gift", page: "FoF, p. 109" },
  "the lady's wrath": { url: "spell/the-ladys-wrath", page: "FoF, p. 109" },
  "the storm dragon's fury": {
    url: "spell/the-storm-dragons-fury",
    page: "AJ:AoGC, p. 27"
  },
  "the summoning": { url: "spell/the-summoning", page: "RB, p. 322" },
  toothcracker: { url: "spell/toothcracker", page: "OK, p. 25" },
  "torrent of filth": { url: "spell/torrent-of-filth" },
  "travel mystical pathway": {
    url: "spell/travel-mystical-pathway",
    page: "RB, p. 327"
  },
  "tree singing": { url: "spell/tree-singing", page: "FoF, p. 146" },
  "troll brainz": { url: "spell/troll-brainz" },
  trollguts: { url: "spell/trollguts", page: "OK, p. 25" },
  "unquiet spirits": { url: "spell/unquiet-spirits", page: "RB, p. 333" },
  "usekhp's incantation of desiccation": {
    url: "spell/usekhps-incantation-of-desiccation",
    page: "RH, p. 155"
  },
  "vanhal's danse macabre": {
    url: "spell/vanhals-danse-macabre",
    page: "VC, p. 29"
  },
  "vaul's unmaking": { url: "spell/vauls-unmaking", page: "FoF, p. 186" },
  "veil of gloom": { url: "spell/veil-of-gloom", page: "AJ:TRoW, p. 45" },
  viletide: { url: "spell/viletide", page: "RH, p. 117" },
  "vindictive glare": { url: "spell/vindictive-glare", page: "RB, p. 335" },
  "vortex of chaos": { url: "spell/vortex-of-chaos", page: "RB, p. 323" },
  "vortex of darkness": {
    url: "spell/vortex-of-darkness",
    page: "AJ:TRoW, p. 45"
  },
  "walk between worlds": {
    url: "spell/walk-between-worlds",
    page: "RB, p. 329"
  },
  "warp lightning": { url: "spell/warp-lightning", page: "SK, p. 24" },
  "wind blast": { url: "spell/wind-blast", page: "RB, p. 327" },
  "winds of chaos": { url: "spell/winds-of-chaos", page: "RH, p. 83" },
  "word of pain": { url: "spell/word-of-pain", page: "RB, p. 325" }
};

// zrodla/owb/src/components/rules-index/renegade-rules-map.json
var renegade_rules_map_default = {
  rules: {
    "abyssal howl renegade": "special-rules/abyssal-howl-renegade",
    "accursed reliquary renegade": "special-rules/accursed-reliquary-renegade",
    "accursed weapons renegade": "special-rules/accursed-weapons-renegade",
    "æther blade renegade": "magic-item/aether-blade-renegade",
    "altar of khaine renegade": "special-rules/altar-of-khaine-renegade",
    "ancient stegadon renegade": "unit/ancient-stegadon-renegade",
    "apotheosis renegade": "spell/apotheosis-renegade",
    "aquatic renegade": "special-rules/aquatic-renegade",
    "arcane configuration renegade": "special-rules/arcane-configuration-renegade",
    "arcane vassal renegade": "special-rules/arcane-vassal-renegade",
    "ark of sotek renegade": "special-rules/ark-of-sotek-renegade",
    "armour of bazherak the cruel renegade": "magic-item/armour-of-bazherak-the-cruel-renegade",
    "armour of khorne renegade": "magic-item/armour-of-khorne-renegade",
    "ashen banner renegade": "magic-item/ashen-banner-renegade",
    "aura of agony renegade": "special-rules/aura-of-agony-renegade",
    "avert your gaze! renegade": "special-rules/avert-your-gaze-renegade",
    "axe of khorne renegade": "magic-item/axe-of-khorne-renegade",
    "bale taurus renegade": "unit/bale-taurus-renegade",
    "balefire brazier renegade": "special-rules/balefire-brazier-renegade",
    "banner of acquiescence renegade": "magic-item/banner-of-acquiescence-renegade",
    "banner of discord renegade": "magic-item/banner-of-discord-renegade",
    "banner of nagarythe renegade": "magic-item/banner-of-nagarythe-renegade",
    "banner of the barrows renegade": "magic-item/banner-of-the-barrows-renegade",
    "banner of unholy victory renegade": "magic-item/banner-of-unholy-victory-renegade",
    "bastiladon renegade": "unit/bastiladon-renegade",
    "bat swarms renegade": "unit/bat-swarms-renegade",
    "beast handlers renegade": "special-rules/beast-handlers-renegade",
    "beastkiller renegade": "magic-item/beastkiller-renegade",
    "beasts of nurgle renegade": "unit/beasts-of-nurgle-renegade",
    "becalming cogitation renegade": "magic-item/becalming-cogitation-renegade",
    "beguile renegade": "magic-item/beguile-renegade",
    "black ark corsairs renegade": "unit/black-ark-corsairs-renegade",
    "black coach renegade": "unit/black-coach-renegade",
    "black dragon egg renegade": "magic-item/black-dragon-egg-renegade",
    "black guard of naggarond renegade": "unit/black-guard-of-naggarond-renegade",
    "black horror renegade": "spell/black-horror-renegade",
    "black knights renegade": "unit/black-knights-renegade",
    "black lotus renegade": "magic-item/black-lotus-renegade",
    "blackshard armour renegade": "special-rules/blackshard-armour-renegade",
    "blade of nurglitch renegade": "magic-item/blade-of-nurglitch-renegade",
    "blasphemous tome renegade": "special-rules/blasphemous-tome-renegade",
    "blazing body renegade": "special-rules/blazing-body-renegade",
    "blessings of khaine renegade": "special-rules/blessings-of-khaine-renegade",
    "blessings of the horned rat renegade": "special-rules/blessings-of-the-horned-rat-renegade",
    "blessings of the volcano god renegade": "special-rules/blessings-of-the-volcano-god-renegade",
    "blood knights renegade": "unit/blood-knights-renegade",
    "blood throne of khorne renegade": "unit/blood-throne-of-khorne-renegade",
    "bloodcleaver renegade": "magic-item/bloodcleaver-renegade",
    "bloodcrushers of khorne renegade": "unit/bloodcrushers-of-khorne-renegade",
    "bloodflail renegade": "weapons-of-war/bloodflail-renegade",
    "bloodletters of khorne renegade": "unit/bloodletters-of-khorne-renegade",
    "bloodthirster renegade": "unit/bloodthirster-renegade",
    "bloodwrack medusas renegade": "unit/bloodwrack-medusas-renegade",
    "bloodwrack shrines renegade": "unit/bloodwrack-shrines-renegade",
    "bloodwrack stare renegade": "weapons-of-war/bloodwrack-stare-renegade",
    "blowpipe renegade": "weapons-of-war/blowpipe-renegade",
    "blowpipes renegade": "weapons-of-war/blowpipe-renegade",
    "blue fire renegade": "spell/blue-fire-renegade",
    "blue horrors of tzeentch renegade": "unit/blue-horrors-of-tzeentch-renegade",
    "blunderbuss decimators renegade": "unit/blunderbuss-decimators-renegade",
    "born of fire renegade": "special-rules/born-of-fire-renegade",
    "brass orb renegade": "magic-item/brass-orb-renegade",
    "brimstone horrors of tzeentch renegade": "unit/brimstone-horrors-of-tzeentch-renegade",
    "bruiser renegade": "unit/bruiser-renegade",
    "bull centaur renders renegade": "unit/bull-centaur-renders-renegade",
    "bull centaur taur'ruk renegade": "unit/bull-centaur-taurruk-renegade",
    "bull charge renegade": "special-rules/bull-charge-renegade",
    "burning alignment renegade": "special-rules/burning-alignment-renegade",
    "burning chariot of tzeentch renegade": "unit/burning-chariot-of-tzeentch-renegade",
    "butcher renegade": "unit/butcher-renegade",
    "butcher's cauldron renegade": "special-rules/butchers-cauldron-renegade",
    "cairn wraith renegade": "unit/cairn-wraith-renegade",
    "cannon of khorne renegade": "weapons-of-war/cannon-of-khorne-renegade",
    "cannon of the sky-titans renegade": "weapons-of-war/cannon-of-the-sky-titans-renegade",
    "carnosaur renegade": "unit/carnosaur-renegade",
    "carriage hauler renegade": "special-rules/carriage-hauler-renegade",
    "carrion feeders renegade": "special-rules/carrion-feeders-renegade",
    "castellan renegade": "unit/castellan-renegade",
    "cathayan jet pendant renegade": "magic-item/cathayan-jet-pendant-renegade",
    "cauldron of blood renegade": "unit/cauldron-of-blood-renegade",
    "cavernous maw renegade": "weapons-of-war/cavernous-maw-renegade",
    "chaintrap renegade": "weapons-of-war/chaintrap-renegade",
    "chameleon renegade": "special-rules/chameleon-renegade",
    "chameleon skinks renegade": "unit/chameleon-skinks-renegade",
    "chaos dwarf warriors renegade": "unit/chaos-dwarf-warriors-renegade",
    "chaos furies of khorne renegade": "unit/chaos-furies-renegade",
    "chaos furies of nurgle renegade": "unit/chaos-furies-renegade",
    "chaos furies of slaanesh renegade": "unit/chaos-furies-renegade",
    "chaos furies of tzeentch renegade": "unit/chaos-furies-renegade",
    "chaos furies renegade": "unit/chaos-furies-renegade",
    "chromatic tome renegade": "magic-item/chromatic-tome-renegade",
    "clanrats renegade": "unit/clanrats-renegade",
    "cloud of corruption renegade": "spell/cloud-of-corruption-renegade",
    "cloud of horror renegade": "special-rules/cloud-of-horror-renegade",
    "cold blooded renegade": "special-rules/cold-blooded-renegade",
    "cold one chariot renegade": "unit/cold-one-chariot-renegade",
    "cold one dark elves renegade": "unit/cold-one-dark-elves-renegade",
    "cold one knights renegade": "unit/cold-one-knights-renegade",
    "cold one lizardmen renegade": "unit/cold-one-lizardmen-renegade",
    "cold one riders renegade": "unit/cold-one-riders-renegade",
    "cold-blooded banner renegade": "magic-item/cold-blooded-banner-renegade",
    "cornered rats renegade": "special-rules/cornered-rats-renegade",
    "corpse cart renegade": "unit/corpse-cart-renegade",
    "coven throne renegade": "unit/coven-throne-renegade",
    "crushing bulk renegade": "special-rules/crushing-bulk-renegade",
    "cry of war renegade": "magic-item/cry-of-war-renegade",
    "crypt ghouls renegade": "unit/crypt-ghouls-renegade",
    "crypt horrors renegade": "unit/crypt-horrors-renegade",
    "curse of the revenant renegade": "magic-item/curse-of-the-revenant-renegade",
    "cursed coven renegade": "special-rules/cursed-coven-renegade",
    "cursing word renegade": "spell/cursing-word-renegade",
    "daemon of khorne renegade": "special-rules/daemon-of-khorne-renegade",
    "daemon of nurgle renegade": "special-rules/daemon-of-nurgle-renegade",
    "daemon of slaanesh renegade": "special-rules/daemon-of-slaanesh-renegade",
    "daemon of tzeentch renegade": "special-rules/daemon-of-tzeentch-renegade",
    "daemon prince daemons of chaos renegade": "unit/daemon-prince-renegade",
    "daemonettes of slaanesh renegade": "unit/daemonettes-of-slaanesh-renegade",
    "daemonic alignment renegade": "special-rules/daemonic-alignment-renegade",
    "daemonic charge renegade": "special-rules/daemonic-charge-renegade",
    "daemonic chargerenegade": "special-rules/daemonic-charge-renegade",
    "daemonic herald of khorne renegade": "unit/daemonic-herald-of-khorne-renegade",
    "daemonic herald of nurgle renegade": "unit/daemonic-herald-of-nurgle-renegade",
    "daemonic herald of slaanesh renegade": "unit/daemonic-herald-of-slaanesh-renegade",
    "daemonic herald of tzeentch renegade": "unit/daemonic-herald-of-tzeentch-renegade",
    "daemonic instability renegade": "special-rules/daemonic-instability-renegade",
    "daemonic locus renegade": "special-rules/daemonic-locus-renegade",
    "daemonic locusrenegade": "special-rules/daemonic-locus-renegade",
    "daemonic psychology renegade": "special-rules/daemonic-psychology-renegade",
    "daemonic renegade": "special-rules/daemonic-renegade",
    "daemonsmith sorcerer renegade": "unit/daemonsmith-sorcerer-renegade",
    "dance of death renegade": "special-rules/dance-of-death-renegade",
    "dark acolyte renegade": "special-rules/dark-acolyte-renegade",
    "dark elf dreadlord renegade": "unit/dark-elf-dreadlord-renegade",
    "dark elf master renegade": "unit/dark-elf-master-renegade",
    "dark elf shades renegade": "unit/dark-elf-shades-renegade",
    "dark elf warriors renegade": "unit/dark-elf-warriors-renegade",
    "dark pegasus renegade": "unit/dark-pegasus-renegade",
    "dark riders renegade": "unit/dark-riders-renegade",
    "dark runes renegade": "special-rules/dark-runes-renegade",
    "dark vitality renegade": "special-rules/dark-vitality-renegade",
    "darkforged weapon renegade": "weapons-of-war/darkforged-weapon-renegade",
    "death globe renegade": "magic-item/death-globe-renegade",
    "death hag renegade": "unit/death-hag-renegade",
    "deathcheater renegade": "magic-item/deathcheater-renegade",
    "deathshrieker rocket launcher renegade": "unit/deathshrieker-rocket-launcher-renegade",
    "deluge of sharp instruments renegade": "special-rules/deluge-of-sharp-instruments-renegade",
    "demolition rockets renegade": "weapons-of-war/demolition-rockets-renegade",
    "despot renegade": "unit/despot-renegade",
    "dire wolves renegade": "unit/dire-wolves-renegade",
    "disc of tzeentch renegade": "unit/disc-of-tzeentch-renegade",
    "dispersed formation renegade": "special-rules/dispersed-formation-renegade",
    "distensible jaw renegade": "weapons-of-war/distensible-jaw-renegade",
    "dodge renegade": "special-rules/dodge-renegade",
    "doom-flayer renegade": "weapons-of-war/doom-flayer-renegade",
    "doomfire warlocks renegade": "unit/doomfire-warlocks-renegade",
    "doomrocket renegade": "weapons-of-war/doomrocket-renegade",
    "doomwheel renegade": "unit/doomwheel-renegade",
    "dragged along renegade": "special-rules/dragged-along-renegade",
    "dragonhide banner renegade": "magic-item/dragonhide-banner-renegade",
    "drakenhof banner renegade": "magic-item/drakenhof-banner-renegade",
    "dread halberds renegade": "weapons-of-war/dread-halberds-renegade",
    "dreadquake mortar renegade": "unit/dreadquake-mortar-renegade",
    "drop rocks renegade": "special-rules/drop-rocks-renegade",
    "engine of the gods renegade": "special-rules/engine-of-the-gods-renegade",
    "enough for everyone renegade": "special-rules/enough-for-everyone-renegade",
    "enrapturing gaze renegade": "magic-item/enrapturing-gaze-renegade",
    "entourage renegade": "special-rules/entourage-renegade",
    "eshin infiltration renegade": "special-rules/eshin-infiltration-renegade",
    "exalted locus renegade": "magic-item/exalted-locus-renegade",
    "exalted seeker chariot of slaanesh renegade": "unit/exalted-seeker-chariot-of-slaanesh-renegade",
    "executioner's axe renegade": "magic-item/executioners-axe-renegade",
    "expendable renegade": "special-rules/expendable-renegade",
    "feint renegade": "special-rules/feint-renegade",
    "fell bats renegade": "unit/fell-bats-renegade",
    "fiends of slaanesh renegade": "unit/fiends-of-slaanesh-renegade",
    "fiery breath renegade": "weapons-of-war/fiery-breath-renegade",
    "firebelly renegade": "unit/firebelly-renegade",
    "fireleech bolas renegade": "weapons-of-war/fireleech-bolas-renegade",
    "flamers of tzeentch renegade": "unit/flamers-of-tzeentch-renegade",
    "flames of hashut renegade": "spell/flames-of-hashut-renegade",
    "flesh hounds of khorne renegade": "unit/flesh-hounds-of-khorne-renegade",
    "focus familiar renegade": "magic-item/focus-familiar-renegade",
    "focus of mystery renegade": "magic-item/focus-of-mystery-renegade",
    "ghoulkin renegade": "special-rules/ghoulkin-renegade",
    "giant blowpipes renegade": "weapons-of-war/giant-blowpipes-renegade",
    "giant bow renegade": "weapons-of-war/giant-bow-renegade",
    "giant rats renegade": "unit/giant-rats-renegade",
    "giant renegade": "unit/giant-renegade",
    "giantbreaker renegade": "magic-item/giantbreaker-renegade",
    "gift of mutation renegade": "spell/gift-of-mutation-renegade",
    "gnoblar fighters renegade": "unit/gnoblar-fighters-renegade",
    "gnoblar scraplauncher renegade": "unit/gnoblar-scraplauncher-renegade",
    "gnoblar trappers renegade": "unit/gnoblar-trappers-renegade",
    "gorger renegade": "unit/gorger-renegade",
    "grand banner of superiority renegade": "magic-item/grand-banner-of-superiority-renegade",
    "grave guard renegade": "unit/grave-guard-renegade",
    "great axe renegade": "weapons-of-war/great-axe-renegade",
    "great censer renegade": "special-rules/great-censer-renegade",
    "great horns renegade": "special-rules/great-horns-renegade",
    "great taurus renegade": "unit/great-taurus-renegade",
    "great unclean one renegade": "unit/great-unclean-one-renegade",
    "grey seer renegade": "unit/grey-seer-renegade",
    "grut's sickle renegade": "magic-item/gruts-sickle-renegade",
    "guardians renegade": "special-rules/guardians-renegade",
    "gut maw renegade": "magic-item/gut-maw-renegade",
    "gutter runners renegade": "unit/gutter-runners-renegade",
    "hailfire! renegade": "special-rules/hailfire-renegade",
    "hailshot blunderbuss renegade": "weapons-of-war/hailshot-blunderbuss-renegade",
    "hand of dust renegade": "magic-item/hand-of-dust-renegade",
    "har ganeth executioners renegade": "unit/har-ganeth-executioners-renegade",
    "har ganeth greatswords renegade": "weapons-of-war/har-ganeth-greatswords-renegade",
    "harpies renegade": "unit/harpies-renegade",
    "harpoon launcher renegade": "weapons-of-war/harpoon-launcher-renegade",
    "harrowing scrutiny renegade": "magic-item/harrowing-scrutiny-renegade",
    "hekarti's blessing renegade": "special-rules/hekartis-blessing-renegade",
    "hell pit abomination renegade": "unit/hell-pit-abomination-renegade",
    "hellbound renegade": "special-rules/hellbound-renegade",
    "hellcannon renegade": "unit/hellcannon-renegade",
    "hellflayer of slaanesh renegade": "unit/hellflayer-of-slaanesh-renegade",
    "hellish vigour renegade": "spell/hellish-vigour-renegade",
    "helm of commandment renegade": "magic-item/helm-of-commandment-renegade",
    "hexwraiths renegade": "unit/hexwraiths-renegade",
    "hidden dark elves renegade": "special-rules/hidden-dark-elves-renegade",
    "high beastmaster renegade": "unit/high-beastmaster-renegade",
    "higher state of consciousness renegade": "magic-item/higher-state-of-consciousness-renegade",
    "hobgoblin bolt thrower renegade": "unit/hobgoblin-bolt-thrower-renegade",
    "hobgoblin cutthroats renegade": "unit/hobgoblin-cutthroats-renegade",
    "hobgoblin khan renegade": "unit/hobgoblin-khan-renegade",
    "hobgoblin wolf riders renegade": "unit/hobgoblin-wolf-riders-renegade",
    "honour or death renegade": "magic-item/honour-or-death-renegade",
    "howdah renegade": "special-rules/howdah-renegade",
    "hunter renegade": "unit/hunter-renegade",
    "hydra's tooth renegade": "magic-item/hydras-tooth-renegade",
    "icon of endless war renegade": "magic-item/icon-of-endless-war-renegade",
    "icon of sorcery renegade": "magic-item/icon-of-sorcery-renegade",
    "icon of the eternal dance renegade": "magic-item/icon-of-the-eternal-dance-renegade",
    "if one head is severed… another takes its place renegade": "special-rules/if-one-head-is-severed-another-takes-its-place-renegade",
    "indentured crew renegade": "special-rules/indentured-crew-renegade",
    "infernal engineer renegade": "special-rules/infernal-engineer-renegade",
    "infernal enrapturess renegade": "magic-item/infernal-enrapturess-renegade",
    "infernal guard renegade": "unit/infernal-guard-renegade",
    "infernal incendiaries renegade": "weapons-of-war/infernal-incendiaries-renegade",
    "infernal ironsworn renegade": "unit/infernal-ironsworn-renegade",
    "infernal taskmaster renegade": "special-rules/infernal-taskmaster-renegade",
    "infested renegade": "special-rules/infested-renegade",
    "infinite hatred renegade": "magic-item/infinite-hatred-renegade",
    "invocation of nehek renegade": "special-rules/invocation-of-nehek-renegade",
    "iridescent corona renegade": "magic-item/iridescent-corona-renegade",
    "iron daemon renegade": "unit/iron-daemon-renegade",
    "ironblaster renegade": "unit/ironblaster-renegade",
    "ironfist renegade": "weapons-of-war/ironfist-renegade",
    "ironfists renegade": "weapons-of-war/ironfist-renegade",
    "ironguts renegade": "unit/ironguts-renegade",
    "itxi grub renegade": "magic-item/itxi-grub-renegade",
    "jaguar standard renegade": "magic-item/jaguar-standard-renegade",
    "juggernaut of khorne renegade": "unit/juggernaut-of-khorne-renegade",
    "jungle swarms renegade": "unit/jungle-swarms-renegade",
    "k'daai fireborn renegade": "unit/kdaai-fireborn-renegade",
    "keeper of secrets renegade": "unit/keeper-of-secrets-renegade",
    "khainite assassin renegade": "unit/khainite-assassin-renegade",
    "khainite renegade": "special-rules/khainite-renegade",
    "kharibdyss renegade": "unit/kharibdyss-renegade",
    "kineater renegade": "magic-item/kineater-renegade",
    "kroxigors renegade": "unit/kroxigors-renegade",
    "lamprey's bite renegade": "weapons-of-war/lampreys-bite-renegade",
    "largely insignificant renegade": "special-rules/largely-insignificant-renegade",
    "lash & buckler renegade": "weapons-of-war/lash-and-buckler-renegade",
    "lash of khorne renegade": "weapons-of-war/lash-of-khorne-renegade",
    "leadbelcher guns renegade": "weapons-of-war/leadbelcher-gun-renegade",
    "leadbelchers renegade": "unit/leadbelchers-renegade",
    "leader of the pack renegade": "special-rules/leader-of-the-pack-renegade",
    "life is cheap renegade": "special-rules/life-is-cheap-renegade",
    "lifetaker renegade": "magic-item/lifetaker-renegade",
    "lightning strike renegade": "special-rules/lightning-strike-renegade",
    "locus of change renegade": "special-rules/locus-of-change-renegade",
    "locus of fecundity renegade": "special-rules/locus-of-fecundity-renegade",
    "locus of swiftness renegade": "special-rules/locus-of-swiftness-renegade",
    "locus of wrath renegade": "special-rules/locus-of-wrath-renegade",
    "longstrider renegade": "magic-item/longstrider-renegade",
    "lord of change renegade": "unit/lord-of-change-renegade",
    "lore of daemons renegade": "the-lores-of-magic/lore-of-daemons-renegade",
    "lore of hashut renegade": "the-lores-of-magic/lore-of-hashut-renegade",
    "lore of lustria renegade": "the-lores-of-magic/lore-of-lustria-renegade",
    "lore of naggaroth renegade": "the-lores-of-magic/lore-of-naggaroth-renegade",
    "lore of the great maw renegade": "the-lores-of-magic/lore-of-the-great-maw-renegade",
    "lore of the horned rat renegade": "the-lores-of-magic/lore-of-the-horned-rat-renegade",
    "lore of undeath renegade": "the-lores-of-magic/lore-of-undeath-renegade",
    "magma cannon renegade": "unit/magma-cannon-renegade",
    "maneaters renegade": "unit/maneaters-renegade",
    "manticore renegade": "unit/manticore-renegade",
    "mantle of stone renegade": "magic-item/mantle-of-stone-renegade",
    "many arms renegade": "magic-item/many-arms-renegade",
    "master assassin renegade": "unit/master-assassin-renegade",
    "master necromancer renegade": "unit/master-necromancer-renegade",
    "master of sorcery renegade": "special-rules/master-of-sorcery-renegade",
    "master of the black arts renegade": "magic-item/master-of-the-black-arts-renegade",
    "master of the dead renegade": "special-rules/master-of-the-dead-renegade",
    "mawseeker renegade": "magic-item/mawseeker-renegade",
    "monsoon renegade": "spell/monsoon-renegade",
    "monstrous ranks renegade": "special-rules/monstrous-ranks-renegade",
    "mortis engine renegade": "unit/mortis-engine-renegade",
    "mountaineater renegade": "magic-item/mountaineater-renegade",
    "mournfang cavalry renegade": "unit/mournfang-cavalry-renegade",
    "mournfang charge renegade": "special-rules/mournfang-charge-renegade",
    "murderous renegade": "special-rules/murderous-renegade",
    "naptha bombs renegade": "weapons-of-war/naptha-bombs-renegade",
    "necromantic acolyte renegade": "unit/necromantic-acolyte-renegade",
    "night runners renegade": "unit/night-runners-renegade",
    "numbing chill renegade": "special-rules/numbing-chill-renegade",
    "nurglings renegade": "unit/nurglings-renegade",
    "ogre bulls renegade": "unit/ogre-bulls-renegade",
    "ogre club renegade": "special-rules/ogre-club-renegade",
    "ogre kingdoms charge renegade": "special-rules/ogre-kingdoms-charge-renegade",
    "ogre kingdoms ironfist renegade": "weapons-of-war/ogre-kingdoms-ironfist-renegade",
    "ogre kingdoms ironfists renegade": "weapons-of-war/ogre-kingdoms-ironfist-renegade",
    "ogre loader renegade": "unit/ogre-loader-renegade",
    "palanquin of nurgle renegade": "unit/palanquin-of-nurgle-renegade",
    "palanquin renegade": "special-rules/palanquin-renegade",
    "pendant of khaeleth renegade": "magic-item/pendant-of-khaeleth-renegade",
    "phlegm bombardment renegade": "weapons-of-war/phlegm-bombardment-renegade",
    "pink horrors of tzeentch renegade": "unit/pink-horrors-of-tzeentch-renegade",
    "plague banner renegade": "magic-item/plague-banner-renegade",
    "plague censer bearers renegade": "unit/plague-censer-bearers-renegade",
    "plague censer renegade": "weapons-of-war/plague-censer-renegade",
    "plague censers renegade": "weapons-of-war/plague-censer-renegade",
    "plague disciples renegade": "special-rules/plague-disciples-renegade",
    "plague drones of nurgle renegade": "unit/plague-drones-of-nurgle-renegade",
    "plague furnace renegade": "unit/plague-furnace-renegade",
    "plague monks renegade": "unit/plague-monks-renegade",
    "plague priest renegade": "unit/plague-priest-renegade",
    "plague wind renegade": "spell/plague-wind-renegade",
    "plaguebearers of nurgle renegade": "unit/plaguebearers-of-nurgle-renegade",
    "plagueclaw catapult renegade": "unit/plagueclaw-catapult-renegade",
    "plagueflail renegade": "weapons-of-war/plagueflail-renegade",
    "plaguesword renegade": "weapons-of-war/plaguesword-renegade",
    "plagueswords renegade": "weapons-of-war/plaguesword-renegade",
    "poisoned wind globadiers renegade": "unit/poisoned-wind-globadiers-renegade",
    "poisoned wind globes renegade": "weapons-of-war/poisoned-wind-globes-renegade",
    "poisoned wind mortar renegade": "weapons-of-war/poisoned-wind-mortar-renegade",
    "poisoned wind renegade": "special-rules/poisoned-wind-renegade",
    "portent of warding renegade": "special-rules/portent-of-warding-renegade",
    "predatory fighter renegade": "special-rules/predatory-fighter-renegade",
    "primeval roar renegade": "special-rules/primeval-roar-renegade",
    "pushed into battle renegade": "special-rules/pushed-into-battle-renegade",
    "quake renegade": "special-rules/quake-renegade",
    "quickblood renegade": "magic-item/quickblood-renegade",
    "raise dead renegade": "spell/raise-dead-renegade",
    "rat ogres renegade": "unit/rat-ogres-renegade",
    "rat swarms renegade": "unit/rat-swarms-renegade",
    "ratling gun renegade": "weapons-of-war/ratling-gun-renegade",
    "ravager harpoon renegade": "weapons-of-war/ravager-harpoon-renegade",
    "ravenous hunger renegade": "special-rules/ravenous-hunger-renegade",
    "razor barbs renegade": "weapons-of-war/razor-barbs-renegade",
    "razordon pack renegade": "unit/razordon-pack-renegade",
    "reaper bolt thrower renegade": "unit/reaper-bolt-thrower-renegade",
    "red fury renegade": "magic-item/red-fury-renegade",
    "reign of chaos renegade": "special-rules/reign-of-chaos-renegade",
    "relentless march renegade": "special-rules/relentless-march-renegade",
    "repeater crossbowmen renegade": "unit/repeater-crossbowmen-renegade",
    "ripperdactyl renegade": "unit/ripperdactyl-renegade",
    "ripperdactyl riders renegade": "unit/ripperdactyl-riders-renegade",
    "rotten icon renegade": "magic-item/rotten-icon-renegade",
    "running with the pack renegade": "special-rules/running-with-the-pack-renegade",
    "sabretusk pack renegade": "unit/sabretusk-pack-renegade",
    "salamander pack renegade": "unit/salamander-pack-renegade",
    "saurus oldblood renegade": "unit/saurus-oldblood-renegade",
    "saurus scar-veteran renegade": "unit/saurus-scar-veteran-renegade",
    "saurus warriors renegade": "unit/saurus-warriors-renegade",
    "sceptre de noirot renegade": "magic-item/sceptre-de-noirot-renegade",
    "scintillating sorcery renegade": "special-rules/scintillating-sorcery-renegade",
    "scourgerunner chariot renegade": "unit/scourgerunner-chariots-renegade",
    "scourgerunner chariots renegade": "unit/scourgerunner-chariots-renegade",
    "scraplauncher catapult renegade": "weapons-of-war/scraplauncher-catapult-renegade",
    "screamers of tzeentch renegade": "unit/screamers-of-tzeentch-renegade",
    "screaming bell renegade": "unit/screaming-bell-renegade",
    "scurrying masses renegade": "special-rules/scurrying-masses-renegade",
    "seeker chariot of slaanesh renegade": "unit/seeker-chariot-of-slaanesh-renegade",
    "seekers of slaanesh renegade": "unit/seekers-of-slaanesh-renegade",
    "seneschal renegade": "unit/seneschal-renegade",
    "serrated maws renegade": "weapons-of-war/serrated-maws-renegade",
    "shambling horde renegade": "special-rules/shambling-horde-renegade",
    "shield of the mirror pool renegade": "magic-item/shield-of-the-mirror-pool-renegade",
    "singular essence renegade": "special-rules/singular-essence-renegade",
    "siren song renegade": "magic-item/siren-song-renegade",
    "siren standard renegade": "magic-item/siren-standard-renegade",
    "sisters of slaughter renegade": "unit/sisters-of-slaughter-renegade",
    "skalm renegade": "magic-item/skalm-renegade",
    "skaven chieftain renegade": "unit/skaven-chieftain-renegade",
    "skaven dregs renegade": "unit/skaven-dregs-renegade",
    "skaven misfire table renegade": "special-rules/skaven-misfire-table-renegade",
    "skaven warlord renegade": "unit/skaven-warlord-renegade",
    "skeletal steed vampire counts renegade": "unit/skeletal-steed-vampire-counts-renegade",
    "skeleton warriors renegade": "unit/skeleton-warriors-renegade",
    "skink chief renegade": "unit/skink-chief-renegade",
    "skink cohort renegade": "unit/skink-cohort-renegade",
    "skink priest renegade": "unit/skink-priest-renegade",
    "skink riders renegade": "special-rules/skink-riders-renegade",
    "skink skirmishers renegade": "unit/skink-skirmishers-renegade",
    "skitterleap renegade": "spell/skitterleap-renegade",
    "skull cannon of khorne renegade": "unit/skull-cannon-of-khorne-renegade",
    "skull totem renegade": "magic-item/skull-totem-renegade",
    "skullcracker renegade": "special-rules/skullcracker-renegade",
    "slann mage-priest renegade": "unit/slann-mage-priest-renegade",
    "slashing attack renegade": "special-rules/slashing-attack-renegade",
    "slashing attackrenegade": "special-rules/slashing-attack-renegade",
    "slashing talons renegade": "weapons-of-war/slashing-talons-renegade",
    "slaughtermaster renegade": "unit/slaughtermaster-renegade",
    "smooth ride renegade": "special-rules/smooth-ride-renegade",
    "sneaky gits renegade": "unit/sneaky-gits-renegade",
    "sorcerer-prophet renegade": "unit/sorcerer-prophet-renegade",
    "sorceress renegade": "unit/sorceress-renegade",
    "sorcerous void renegade": "magic-item/sorcerous-void-renegade",
    "soul grinder of khorne renegade": "unit/soul-grinder-renegade",
    "soul grinder renegade": "unit/soul-grinder-renegade",
    "soul of stone renegade": "magic-item/soul-of-stone-renegade",
    "spangleshard renegade": "magic-item/spangleshard-renegade",
    "spawn-kin renegade": "special-rules/spawn-kin-renegade",
    "spectral lance renegade": "weapons-of-war/spectral-lance-renegade",
    "spectral steed renegade": "special-rules/spectral-steed-renegade",
    "spell eater renegade": "magic-item/spell-eater-renegade",
    "sphere of frost-wreathed ice renegade": "weapons-of-war/sphere-of-frost-wreathed-ice-renegade",
    "spirit hosts renegade": "unit/spirit-hosts-renegade",
    "standard of chaotic glory renegade": "magic-item/standard-of-chaotic-glory-renegade",
    "stegadon renegade": "unit/stegadon-renegade",
    "stonehorn renegade": "unit/stonehorn-renegade",
    "stonehorn riders renegade": "unit/stonehorn-riders-renegade",
    "storm banner renegade": "magic-item/storm-banner-renegade",
    "storm daemon renegade": "magic-item/storm-daemon-renegade",
    "storm of ash renegade": "spell/storm-of-ash-renegade",
    "stormvermin renegade": "unit/stormvermin-renegade",
    "strigoi ghoul king renegade": "unit/strigoi-ghoul-king-renegade",
    "sun standard of chotec renegade": "magic-item/sun-standard-of-chotec-renegade",
    "supreme sorceress renegade": "unit/supreme-sorceress-renegade",
    "sword of ruin renegade": "magic-item/sword-of-ruin-renegade",
    "temple guard renegade": "unit/temple-guard-renegade",
    "terradon renegade": "unit/terradon-renegade",
    "terradon riders renegade": "unit/terradon-riders-renegade",
    "terrorgheist mount renegade": "unit/terrorgheist-mount-renegade",
    "terrorgheist renegade": "unit/terrorgheist-renegade",
    "the fellblade renegade": "magic-item/the-fellblade-renegade",
    "the focused rumination renegade": "magic-item/the-focused-rumination-renegade",
    "the hunger renegade": "special-rules/the-hunger-renegade",
    "the newly dead renegade": "special-rules/the-newly-dead-renegade",
    "the screaming banner renegade": "magic-item/the-screaming-banner-renegade",
    "thundermace renegade": "magic-item/thundermace-renegade",
    "thunderous bludgeon renegade": "weapons-of-war/thunderous-bludgeon-renegade",
    "thundertusk renegade": "unit/thundertusk-renegade",
    "thundertusk riders renegade": "unit/thundertusk-riders-renegade",
    "toad rage renegade": "special-rules/toad-rage-renegade",
    "tolling the bell renegade": "special-rules/tolling-the-bell-renegade",
    "tomb banshee renegade": "unit/tomb-banshee-renegade",
    "tome of furion renegade": "magic-item/tome-of-furion-renegade",
    "toothcracker renegade": "spell/toothcracker-renegade",
    "transcendent healing renegade": "magic-item/transcendent-healing-renegade",
    "trappings of nurgle renegade": "magic-item/trappings-of-nurgle-renegade",
    "traps & snares renegade": "special-rules/traps-and-snares-renegade",
    "troglodon renegade": "unit/troglodon-renegade",
    "trollguts renegade": "spell/trollguts-renegade",
    "twin heads renegade": "magic-item/twin-heads-renegade",
    "tyrant renegade": "unit/tyrant-renegade",
    "vampire count renegade": "unit/vampire-count-renegade",
    "vampire lord renegade": "unit/vampire-lord-renegade",
    "vampire thrall renegade": "unit/vampire-thrall-renegade",
    "vanhal’s danse macabre renegade": "spell/vanhals-danse-macabre-renegade",
    "vargheists renegade": "unit/vargheists-renegade",
    "varghulf renegade": "unit/varghulf-renegade",
    "venom of the firefly frog renegade": "magic-item/venom-of-the-firefly-frog-renegade",
    "venom sting renegade": "weapons-of-war/venom-sting-renegade",
    "venomous tail renegade": "weapons-of-war/venomous-tail-renegade",
    "verminous valour renegade": "special-rules/verminous-valour-renegade",
    "vigor mortis renegade": "special-rules/vigor-mortis-renegade",
    "von carstein ring renegade": "magic-item/von-carstein-ring-renegade",
    "wailing dirge renegade": "special-rules/wailing-dirge-renegade",
    "wailing dirgerenegade": "special-rules/wailing-dirge-renegade",
    "wallcrusher renegade": "magic-item/wallcrusher-renegade",
    "wandering deliberations renegade": "magic-item/wandering-deliberations-renegade",
    "war hydra renegade": "unit/war-hydra-renegade",
    "warlock engineer renegade": "unit/warlock-engineer-renegade",
    "warlock optics renegade": "special-rules/warlock-optics-renegade",
    "warp lightning bolt renegade": "weapons-of-war/warp-lightning-bolt-renegade",
    "warp lightning cannon renegade": "unit/warp-lightning-cannon-renegade",
    "warp lightning renegade": "spell/warp-lightning-renegade",
    "warped tintinnabulation renegade": "special-rules/warped-tintinnabulation-renegade",
    "warpfire thrower renegade": "weapons-of-war/warpfire-thrower-renegade",
    "warpflame renegade": "weapons-of-war/warpflame-renegade",
    "warplock jezzails renegade": "unit/warplock-jezzails-renegade",
    "warpstone armour renegade": "magic-item/warpstone-armour-renegade",
    "warpstone spikes renegade": "special-rules/warpstone-spikes-renegade",
    "warpstone tokens renegade": "magic-item/warpstone-tokens-renegade",
    "weapon team renegade": "unit/weapon-team-renegade",
    "weeping blade renegade": "magic-item/weeping-blade-renegade",
    "whip of agony renegade": "magic-item/whip-of-agony-renegade",
    "wight king renegade": "unit/wight-king-renegade",
    "wight lord renegade": "unit/wight-lord-renegade",
    "will of the gods renegade": "special-rules/will-of-the-gods-renegade",
    "will of tzeentch renegade": "magic-item/will-of-tzeentch-renegade",
    "winged horror renegade": "magic-item/winged-horror-renegade",
    "wisdom of the old ones renegade": "special-rules/wisdom-of-the-old-ones-renegade",
    "witch elves renegade": "unit/witch-elves-renegade",
    "witchbrew renegade": "magic-item/witchbrew-renegade",
    "yhetees renegade": "unit/yhetees-renegade",
    "zombie dragon renegade": "unit/zombie-dragon-renegade",
    "zombies renegade": "unit/zombies-renegade",
    "zzzzap! renegade": "special-rules/zzzzap-renegade"
  },
  armies: {
    "cd-renegade": {
      "flames of hashut": "spell/flames-of-hashut-renegade",
      "storm of ash": "spell/storm-of-ash-renegade"
    },
    "de-renegade": {
      "black horror": "spell/black-horror-renegade",
      "cursing word": "spell/cursing-word-renegade"
    },
    "doc-renegade": {
      "gift of mutation": "spell/gift-of-mutation-renegade",
      "plague wind": "spell/plague-wind-renegade"
    },
    "lm-renegade": {
      apotheosis: "spell/apotheosis-renegade",
      monsoon: "spell/monsoon-renegade"
    },
    "ok-renegade": {
      toothcracker: "spell/toothcracker-renegade",
      trollguts: "spell/trollguts-renegade"
    },
    "sk-renegade": {
      "cloud of corruption": "spell/cloud-of-corruption-renegade",
      skitterleap: "spell/skitterleap-renegade",
      "warp lightning": "spell/warp-lightning-renegade"
    },
    "vc-renegade": {
      "hellish vigour": "spell/hellish-vigour-renegade",
      "raise dead": "spell/raise-dead-renegade",
      "vanhal's danse macabre": "spell/vanhals-danse-macabre-renegade"
    }
  }
};

// zrodla/owb/src/components/rules-index/renegade-rules-export.json
var renegade_rules_export_default = {
  "ancient stegadon renegade": {
    url: "unit/ancient-stegadon-renegade",
    stats: [
      {
        Name: "Ancient Stegadon",
        M: "6",
        WS: "4",
        BS: "-",
        S: "6",
        T: "6",
        W: "6",
        I: "1",
        A: "3",
        Ld: "-"
      },
      {
        Name: "Skink Crew (x5)",
        M: "-",
        WS: "2",
        BS: "3",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "6"
      }
    ]
  },
  "bale taurus renegade": {
    url: "unit/bale-taurus-renegade",
    stats: [
      {
        Name: "Bale Taurus",
        M: "6",
        WS: "5",
        BS: "-",
        S: "6",
        T: "(+1)",
        W: "(+4)",
        I: "3",
        A: "4",
        Ld: "-"
      }
    ]
  },
  "bastiladon renegade": {
    url: "unit/bastiladon-renegade",
    stats: [
      {
        Name: "Bastiladon",
        M: "4",
        WS: "3",
        BS: "-",
        S: "4",
        T: "5",
        W: "4",
        I: "1",
        A: "3",
        Ld: "-"
      },
      {
        Name: "Skink Crew (x3)",
        M: "-",
        WS: "2",
        BS: "3",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "6"
      }
    ]
  },
  "bat swarms renegade": {
    url: "unit/bat-swarms-renegade",
    stats: [
      {
        Name: "Bat Swarm",
        M: "1",
        WS: "3",
        BS: "0",
        S: "2",
        T: "2",
        W: "5",
        I: "4",
        A: "5",
        Ld: "3"
      }
    ]
  },
  "beasts of nurgle renegade": {
    url: "unit/beasts-of-nurgle-renegade",
    stats: [
      {
        Name: "Beast of Nurgle",
        M: "5",
        WS: "3",
        BS: "0",
        S: "4",
        T: "5",
        W: "4",
        I: "2",
        A: "D6+1",
        Ld: "7"
      }
    ]
  },
  "black ark corsairs renegade": {
    url: "unit/black-ark-corsairs-renegade",
    stats: [
      {
        Name: "Corsair",
        M: "5",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "8"
      },
      {
        Name: "Reaver",
        M: "5",
        WS: "4",
        BS: "5",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "2",
        Ld: "8"
      }
    ]
  },
  "black coach renegade": {
    url: "unit/black-coach-renegade",
    stats: [
      {
        Name: "Black Coach",
        M: "-",
        WS: "-",
        BS: "-",
        S: "5",
        T: "6",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Wraith (x1)",
        M: "-",
        WS: "3",
        BS: "0",
        S: "3",
        T: "-",
        W: "-",
        I: "2",
        A: "2",
        Ld: "5"
      },
      {
        Name: "Nightmares (x2)",
        M: "8",
        WS: "3",
        BS: "-",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "black guard of naggarond renegade": {
    url: "unit/black-guard-of-naggarond-renegade",
    stats: [
      {
        Name: "Black Guard",
        M: "5",
        WS: "5",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "9"
      },
      {
        Name: "Tower Master",
        M: "5",
        WS: "5",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "2",
        Ld: "9"
      }
    ]
  },
  "black knights renegade": {
    url: "unit/black-knights-renegade",
    stats: [
      {
        Name: "Black Knight",
        M: "-",
        WS: "3",
        BS: "0",
        S: "4",
        T: "4",
        W: "1",
        I: "3",
        A: "1",
        Ld: "6"
      },
      {
        Name: "Hell Knight",
        M: "-",
        WS: "3",
        BS: "0",
        S: "4",
        T: "4",
        W: "1",
        I: "3",
        A: "2",
        Ld: "6"
      },
      {
        Name: "Skeletal Steed",
        M: "8",
        WS: "2",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "2",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "blood knights renegade": {
    url: "unit/blood-knights-renegade",
    stats: [
      {
        Name: "Blood Knight",
        M: "-",
        WS: "5",
        BS: "3",
        S: "4",
        T: "4",
        W: "1",
        I: "4",
        A: "2",
        Ld: "7"
      },
      {
        Name: "Kastellan",
        M: "-",
        WS: "5",
        BS: "3",
        S: "4",
        T: "4",
        W: "1",
        I: "4",
        A: "3",
        Ld: "7"
      },
      {
        Name: "Nightmare",
        M: "7",
        WS: "3",
        BS: "-",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "blood throne of khorne renegade": {
    url: "unit/blood-throne-of-khorne-renegade",
    stats: [
      {
        Name: "Blood Throne",
        M: "7",
        WS: "5",
        BS: "-",
        S: "5",
        T: "5",
        W: "4",
        I: "2",
        A: "3",
        Ld: "-"
      },
      {
        Name: "Bloodletter Crew (x2)",
        M: "-",
        WS: "5",
        BS: "3",
        S: "4",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "7"
      }
    ]
  },
  "bloodcrushers of khorne renegade": {
    url: "unit/bloodcrushers-of-khorne-renegade",
    stats: [
      {
        Name: "Bloodletter",
        M: "-",
        WS: "5",
        BS: "3",
        S: "4",
        T: "4",
        W: "3",
        I: "4",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Bloodreaper",
        M: "-",
        WS: "5",
        BS: "3",
        S: "4",
        T: "4",
        W: "3",
        I: "4",
        A: "2",
        Ld: "7"
      },
      {
        Name: "Juggernaut of Khorne",
        M: "7",
        WS: "4",
        BS: "-",
        S: "5",
        T: "-",
        W: "-",
        I: "2",
        A: "2",
        Ld: "-"
      }
    ]
  },
  "bloodletters of khorne renegade": {
    url: "unit/bloodletters-of-khorne-renegade",
    stats: [
      {
        Name: "Bloodletter",
        M: "5",
        WS: "5",
        BS: "3",
        S: "4",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Bloodreaper",
        M: "5",
        WS: "5",
        BS: "3",
        S: "4",
        T: "3",
        W: "1",
        I: "4",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "bloodthirster renegade": {
    url: "unit/bloodthirster-renegade",
    stats: [
      {
        Name: "Bloodthirster",
        M: "8",
        WS: "10",
        BS: "5",
        S: "6",
        T: "6",
        W: "6",
        I: "7",
        A: "6",
        Ld: "9"
      }
    ]
  },
  "bloodwrack medusas renegade": {
    url: "unit/bloodwrack-medusas-renegade",
    stats: [
      {
        Name: "Bloodwrack Medusa",
        M: "7",
        WS: "5",
        BS: "5",
        S: "4",
        T: "4",
        W: "4",
        I: "5",
        A: "3",
        Ld: "7"
      }
    ]
  },
  "bloodwrack shrines renegade": {
    url: "unit/bloodwrack-shrines-renegade",
    stats: [
      {
        Name: "Bloodwrack Shrine",
        M: "7",
        WS: "-",
        BS: "-",
        S: "5",
        T: "5",
        W: "5",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Shrinekeeper (x2)",
        M: "-",
        WS: "4",
        BS: "4",
        S: "3",
        T: "-",
        W: "-",
        I: "5",
        A: "1",
        Ld: "8"
      },
      {
        Name: "Bloodwrack Medusa",
        M: "-",
        WS: "5",
        BS: "5",
        S: "4",
        T: "-",
        W: "-",
        I: "5",
        A: "3",
        Ld: "-"
      }
    ]
  },
  "blue horrors of tzeentch renegade": {
    url: "unit/blue-horrors-of-tzeentch-renegade",
    stats: [
      {
        Name: "Blue Horror",
        M: "4",
        WS: "2",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "3",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Ectoplasmic Horror",
        M: "4",
        WS: "2",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "3",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "blunderbuss decimators renegade": {
    url: "unit/blunderbuss-decimators-renegade",
    stats: [
      {
        Name: "Blunderbuss Decimator",
        M: "3",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "1",
        I: "2",
        A: "1",
        Ld: "9"
      },
      {
        Name: "Veteran Warrior",
        M: "3",
        WS: "3",
        BS: "4",
        S: "3",
        T: "4",
        W: "1",
        I: "2",
        A: "1",
        Ld: "9"
      }
    ]
  },
  "brimstone horrors of tzeentch renegade": {
    url: "unit/brimstone-horrors-of-tzeentch-renegade",
    stats: [
      {
        Name: "Brimstone Horrors",
        M: "5",
        WS: "2",
        BS: "2",
        S: "2",
        T: "3",
        W: "6",
        I: "2",
        A: "4",
        Ld: "5"
      }
    ]
  },
  "bruiser renegade": {
    url: "unit/bruiser-renegade",
    stats: [
      {
        Name: "Bruiser",
        M: "6",
        WS: "5",
        BS: "3",
        S: "5",
        T: "5",
        W: "4",
        I: "4",
        A: "4",
        Ld: "8"
      }
    ]
  },
  "bull centaur renders renegade": {
    url: "unit/bull-centaur-renders-renegade",
    stats: [
      {
        Name: "Bull Centaur Render",
        M: "7",
        WS: "4",
        BS: "2",
        S: "4",
        T: "5",
        W: "3",
        I: "3",
        A: "3",
        Ld: "8"
      },
      {
        Name: "Bull Centaur Ba'hal",
        M: "7",
        WS: "4",
        BS: "2",
        S: "4",
        T: "5",
        W: "3",
        I: "3",
        A: "4",
        Ld: "8"
      }
    ]
  },
  "bull centaur taur'ruk renegade": {
    url: "unit/bull-centaur-taurruk-renegade",
    stats: [
      {
        Name: "Taur'ruk",
        M: "7",
        WS: "5",
        BS: "2",
        S: "5",
        T: "5",
        W: "4",
        I: "4",
        A: "4",
        Ld: "9"
      }
    ]
  },
  "burning chariot of tzeentch renegade": {
    url: "unit/burning-chariot-of-tzeentch-renegade",
    stats: [
      {
        Name: "Burning Chariot of Tzeentch",
        M: "-",
        WS: "-",
        BS: "-",
        S: "4",
        T: "4",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Exalted Flamer",
        M: "-",
        WS: "2",
        BS: "5",
        S: "4",
        T: "-",
        W: "-",
        I: "4",
        A: "2",
        Ld: "7"
      },
      {
        Name: "Blue Horror Crew (x3)",
        M: "-",
        WS: "2",
        BS: "3",
        S: "3",
        T: "-",
        W: "-",
        I: "3",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Screamer (x2)",
        M: "1",
        WS: "3",
        BS: "-",
        S: "4",
        T: "-",
        W: "-",
        I: "4",
        A: "2",
        Ld: "-"
      }
    ]
  },
  "butcher renegade": {
    url: "unit/butcher-renegade",
    stats: [
      {
        Name: "Butcher",
        M: "6",
        WS: "3",
        BS: "2",
        S: "4",
        T: "5",
        W: "4",
        I: "2",
        A: "3",
        Ld: "7"
      }
    ]
  },
  "cairn wraith renegade": {
    url: "unit/cairn-wraith-renegade",
    stats: [
      {
        Name: "Cairn Wraith",
        M: "6",
        WS: "4",
        BS: "0",
        S: "3",
        T: "3",
        W: "3",
        I: "2",
        A: "2",
        Ld: "6"
      }
    ]
  },
  "carnosaur renegade": {
    url: "unit/carnosaur-renegade",
    stats: [
      {
        Name: "Carnosaur",
        M: "7",
        WS: "4",
        BS: "0",
        S: "7",
        T: "(+1)",
        W: "(+4)",
        I: "2",
        A: "4",
        Ld: "-"
      }
    ]
  },
  "castellan renegade": {
    url: "unit/castellan-renegade",
    stats: [
      {
        Name: "Castellan",
        M: "3",
        WS: "6",
        BS: "4",
        S: "5",
        T: "5",
        W: "3",
        I: "2",
        A: "3",
        Ld: "9"
      }
    ]
  },
  "cauldron of blood renegade": {
    url: "unit/cauldron-of-blood-renegade",
    stats: [
      {
        Name: "Cauldron of Blood",
        M: "5",
        WS: "-",
        BS: "-",
        S: "5",
        T: "5",
        W: "5",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Witch Elf Crew (x2)",
        M: "-",
        WS: "4",
        BS: "4",
        S: "3",
        T: "-",
        W: "-",
        I: "5",
        A: "1",
        Ld: "8"
      }
    ]
  },
  "chameleon skinks renegade": {
    url: "unit/chameleon-skinks-renegade",
    stats: [
      {
        Name: "Chameleon Skink",
        M: "6",
        WS: "2",
        BS: "4",
        S: "3",
        T: "2",
        W: "1",
        I: "4",
        A: "1",
        Ld: "6"
      },
      {
        Name: "Patrol Leader",
        M: "6",
        WS: "2",
        BS: "5",
        S: "3",
        T: "2",
        W: "1",
        I: "4",
        A: "1",
        Ld: "6"
      }
    ]
  },
  "chaos dwarf warriors renegade": {
    url: "unit/chaos-dwarf-warriors-renegade",
    stats: [
      {
        Name: "Chaos Dwarf Warrior",
        M: "3",
        WS: "4",
        BS: "3",
        S: "3",
        T: "4",
        W: "1",
        I: "2",
        A: "1",
        Ld: "9"
      },
      {
        Name: "Veteran Warrior",
        M: "3",
        WS: "4",
        BS: "3",
        S: "3",
        T: "4",
        W: "1",
        I: "2",
        A: "2",
        Ld: "9"
      }
    ]
  },
  "chaos furies of khorne renegade": {
    url: "unit/chaos-furies-renegade",
    stats: [
      {
        Name: "Chaos Fury",
        M: "4",
        WS: "3",
        BS: "0",
        S: "4",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      }
    ]
  },
  "chaos furies of nurgle renegade": {
    url: "unit/chaos-furies-renegade",
    stats: [
      {
        Name: "Chaos Fury",
        M: "4",
        WS: "3",
        BS: "0",
        S: "4",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      }
    ]
  },
  "chaos furies of slaanesh renegade": {
    url: "unit/chaos-furies-renegade",
    stats: [
      {
        Name: "Chaos Fury",
        M: "4",
        WS: "3",
        BS: "0",
        S: "4",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      }
    ]
  },
  "chaos furies of tzeentch renegade": {
    url: "unit/chaos-furies-renegade",
    stats: [
      {
        Name: "Chaos Fury",
        M: "4",
        WS: "3",
        BS: "0",
        S: "4",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      }
    ]
  },
  "chaos furies renegade": {
    url: "unit/chaos-furies-renegade",
    stats: [
      {
        Name: "Chaos Fury",
        M: "4",
        WS: "3",
        BS: "0",
        S: "4",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      }
    ]
  },
  "clanrats renegade": {
    url: "unit/clanrats-renegade",
    stats: [
      {
        Name: "Clanrat",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "4"
      },
      {
        Name: "Clawleader",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "cold one chariot renegade": {
    url: "unit/cold-one-chariot-renegade",
    stats: [
      {
        Name: "Chariot",
        M: "-",
        WS: "-",
        BS: "-",
        S: "5",
        T: "5",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Knight Charioteer (x2)",
        M: "-",
        WS: "5",
        BS: "4",
        S: "4",
        T: "-",
        W: "-",
        I: "5",
        A: "1",
        Ld: "9"
      },
      {
        Name: "Cold One (x2)",
        M: "7",
        WS: "3",
        BS: "-",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "2",
        Ld: "-"
      }
    ]
  },
  "cold one dark elves renegade": {
    url: "unit/cold-one-dark-elves-renegade",
    stats: [
      {
        Name: "Cold One",
        M: "7",
        WS: "3",
        BS: "-",
        S: "4",
        T: "(+1)",
        W: "-",
        I: "2",
        A: "2",
        Ld: "-"
      }
    ]
  },
  "cold one knights renegade": {
    url: "unit/cold-one-knights-renegade",
    stats: [
      {
        Name: "Cold One Knight",
        M: "-",
        WS: "5",
        BS: "4",
        S: "4",
        T: "4",
        W: "1",
        I: "5",
        A: "1",
        Ld: "9"
      },
      {
        Name: "Dread Knight",
        M: "-",
        WS: "5",
        BS: "4",
        S: "4",
        T: "4",
        W: "1",
        I: "5",
        A: "2",
        Ld: "9"
      },
      {
        Name: "Cold One",
        M: "7",
        WS: "3",
        BS: "-",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "2",
        Ld: "-"
      }
    ]
  },
  "cold one lizardmen renegade": {
    url: "unit/cold-one-lizardmen-renegade",
    stats: [
      {
        Name: "Cold One",
        M: "7",
        WS: "3",
        BS: "-",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "2",
        Ld: "-"
      }
    ]
  },
  "cold one riders renegade": {
    url: "unit/cold-one-riders-renegade",
    stats: [
      {
        Name: "Cold One Rider",
        M: "-",
        WS: "4",
        BS: "0",
        S: "4",
        T: "4",
        W: "1",
        I: "2",
        A: "2",
        Ld: "8"
      },
      {
        Name: "Pack Leader",
        M: "-",
        WS: "4",
        BS: "0",
        S: "4",
        T: "4",
        W: "1",
        I: "2",
        A: "3",
        Ld: "8"
      },
      {
        Name: "Cold One",
        M: "7",
        WS: "3",
        BS: "-",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "2",
        Ld: "-"
      }
    ]
  },
  "corpse cart renegade": {
    url: "unit/corpse-cart-renegade",
    stats: [
      {
        Name: "Corpse Cart",
        M: "-",
        WS: "-",
        BS: "-",
        S: "4",
        T: "4",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Corpsemaster (x1)",
        M: "-",
        WS: "3",
        BS: "0",
        S: "3",
        T: "-",
        W: "-",
        I: "3",
        A: "1",
        Ld: "5"
      },
      {
        Name: "The Restless Dead",
        M: "4",
        WS: "1",
        BS: "0",
        S: "3",
        T: "-",
        W: "-",
        I: "1",
        A: "2D6",
        Ld: "-"
      }
    ]
  },
  "coven throne renegade": {
    url: "unit/coven-throne-renegade",
    stats: [
      {
        Name: "Coven Throne",
        M: "-",
        WS: "-",
        BS: "-",
        S: "5",
        T: "5",
        W: "5",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Pallid Handmaidens (x2)",
        M: "-",
        WS: "5",
        BS: "3",
        S: "5",
        T: "-",
        W: "-",
        I: "5",
        A: "2",
        Ld: "7"
      },
      {
        Name: "Spirit Horde",
        M: "6",
        WS: "3",
        BS: "0",
        S: "3",
        T: "-",
        W: "-",
        I: "1",
        A: "D6",
        Ld: "-"
      }
    ]
  },
  "crypt ghouls renegade": {
    url: "unit/crypt-ghouls-renegade",
    stats: [
      {
        Name: "Crypt Ghoul",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "1",
        I: "3",
        A: "2",
        Ld: "5"
      },
      {
        Name: "Crypt Ghast",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "1",
        I: "3",
        A: "3",
        Ld: "5"
      }
    ]
  },
  "crypt horrors renegade": {
    url: "unit/crypt-horrors-renegade",
    stats: [
      {
        Name: "Crypt Horror",
        M: "6",
        WS: "3",
        BS: "0",
        S: "4",
        T: "5",
        W: "3",
        I: "2",
        A: "3",
        Ld: "5"
      },
      {
        Name: "Crypt Haunter",
        M: "6",
        WS: "3",
        BS: "0",
        S: "4",
        T: "5",
        W: "3",
        I: "2",
        A: "4",
        Ld: "5"
      }
    ]
  },
  "daemon prince daemons of chaos renegade": {
    url: "unit/daemon-prince-renegade",
    stats: [
      {
        Name: "Daemon Prince",
        M: "6",
        WS: "7",
        BS: "5",
        S: "6",
        T: "5",
        W: "4",
        I: "7",
        A: "5",
        Ld: "9"
      }
    ]
  },
  "daemonettes of slaanesh renegade": {
    url: "unit/daemonettes-of-slaanesh-renegade",
    stats: [
      {
        Name: "Daemonette",
        M: "6",
        WS: "4",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Alluress",
        M: "6",
        WS: "4",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "daemonic herald of khorne renegade": {
    url: "unit/daemonic-herald-of-khorne-renegade",
    stats: [
      {
        Name: "Herald of Khorne",
        M: "5",
        WS: "7",
        BS: "4",
        S: "5",
        T: "4",
        W: "2",
        I: "6",
        A: "3",
        Ld: "8"
      }
    ]
  },
  "daemonic herald of nurgle renegade": {
    url: "unit/daemonic-herald-of-nurgle-renegade",
    stats: [
      {
        Name: "Herald of Nurgle",
        M: "4",
        WS: "5",
        BS: "5",
        S: "5",
        T: "5",
        W: "2",
        I: "4",
        A: "3",
        Ld: "8"
      }
    ]
  },
  "daemonic herald of slaanesh renegade": {
    url: "unit/daemonic-herald-of-slaanesh-renegade",
    stats: [
      {
        Name: "Herald of Slaanesh",
        M: "6",
        WS: "6",
        BS: "4",
        S: "4",
        T: "3",
        W: "2",
        I: "6",
        A: "3",
        Ld: "8"
      }
    ]
  },
  "daemonic herald of tzeentch renegade": {
    url: "unit/daemonic-herald-of-tzeentch-renegade",
    stats: [
      {
        Name: "Herald of Tzeentch",
        M: "4",
        WS: "3",
        BS: "4",
        S: "3",
        T: "3",
        W: "2",
        I: "3",
        A: "2",
        Ld: "8"
      }
    ]
  },
  "daemonsmith sorcerer renegade": {
    url: "unit/daemonsmith-sorcerer-renegade",
    stats: [
      {
        Name: "Daemonsmith Sorcerer",
        M: "3",
        WS: "4",
        BS: "4",
        S: "4",
        T: "4",
        W: "2",
        I: "2",
        A: "2",
        Ld: "9"
      }
    ]
  },
  "dark elf dreadlord renegade": {
    url: "unit/dark-elf-dreadlord-renegade",
    stats: [
      {
        Name: "Dark Elf Dreadlord",
        M: "5",
        WS: "7",
        BS: "7",
        S: "4",
        T: "3",
        W: "3",
        I: "6",
        A: "4",
        Ld: "10"
      }
    ]
  },
  "dark elf master renegade": {
    url: "unit/dark-elf-master-renegade",
    stats: [
      {
        Name: "Dark Elf Master",
        M: "5",
        WS: "6",
        BS: "6",
        S: "4",
        T: "3",
        W: "2",
        I: "5",
        A: "3",
        Ld: "9"
      }
    ]
  },
  "dark elf shades renegade": {
    url: "unit/dark-elf-shades-renegade",
    stats: [
      {
        Name: "Shade",
        M: "5",
        WS: "5",
        BS: "5",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "8"
      },
      {
        Name: "Bloodshade",
        M: "5",
        WS: "5",
        BS: "6",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "8"
      }
    ]
  },
  "dark elf warriors renegade": {
    url: "unit/dark-elf-warriors-renegade",
    stats: [
      {
        Name: "Dark Elf Warrior",
        M: "5",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "8"
      },
      {
        Name: "Lordling",
        M: "5",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "2",
        Ld: "8"
      }
    ]
  },
  "dark pegasus renegade": {
    url: "unit/dark-pegasus-renegade",
    stats: [
      {
        Name: "Dark Pegasus",
        M: "8",
        WS: "3",
        BS: "-",
        S: "4",
        T: "-",
        W: "(+1)",
        I: "4",
        A: "3",
        Ld: "-"
      }
    ]
  },
  "dark riders renegade": {
    url: "unit/dark-riders-renegade",
    stats: [
      {
        Name: "Dark Rider",
        M: "-",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "8"
      },
      {
        Name: "Herald",
        M: "-",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "2",
        Ld: "8"
      },
      {
        Name: "Dark Steed",
        M: "9",
        WS: "3",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "death hag renegade": {
    url: "unit/death-hag-renegade",
    stats: [
      {
        Name: "Death Hag",
        M: "5",
        WS: "6",
        BS: "6",
        S: "4",
        T: "3",
        W: "2",
        I: "7",
        A: "3",
        Ld: "8"
      }
    ]
  },
  "deathshrieker rocket launcher renegade": {
    url: "unit/deathshrieker-rocket-launcher-renegade",
    stats: [
      {
        Name: "Deathshrieker Rocket Launcher",
        M: "-",
        WS: "-",
        BS: "-",
        S: "-",
        T: "6",
        W: "3",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Chaos Dwarf Crew",
        M: "3",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "3",
        I: "2",
        A: "3",
        Ld: "9"
      }
    ]
  },
  "despot renegade": {
    url: "unit/despot-renegade",
    stats: [
      {
        Name: "Despot",
        M: "3",
        WS: "7",
        BS: "4",
        S: "4",
        T: "5",
        W: "3",
        I: "4",
        A: "4",
        Ld: "10"
      }
    ]
  },
  "dire wolves renegade": {
    url: "unit/dire-wolves-renegade",
    stats: [
      {
        Name: "Dire Wolf",
        M: "9",
        WS: "3",
        BS: "0",
        S: "3",
        T: "3",
        W: "1",
        I: "3",
        A: "1",
        Ld: "3"
      },
      {
        Name: "Doom Wolf",
        M: "9",
        WS: "3",
        BS: "0",
        S: "3",
        T: "3",
        W: "1",
        I: "3",
        A: "2",
        Ld: "3"
      }
    ]
  },
  "disc of tzeentch renegade": {
    url: "unit/disc-of-tzeentch-renegade",
    stats: [
      {
        Name: "Disc of Tzeentch",
        M: "1",
        WS: "3",
        BS: "-",
        S: "4",
        T: "(+1)",
        W: "-",
        I: "4",
        A: "3",
        Ld: "-"
      }
    ]
  },
  "doomfire warlocks renegade": {
    url: "unit/doomfire-warlocks-renegade",
    stats: [
      {
        Name: "Doomfire Warlock",
        M: "-",
        WS: "4",
        BS: "4",
        S: "4",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "8"
      },
      {
        Name: "Master",
        M: "-",
        WS: "4",
        BS: "4",
        S: "4",
        T: "3",
        W: "1",
        I: "5",
        A: "2",
        Ld: "8"
      },
      {
        Name: "Dark Steed",
        M: "9",
        WS: "3",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "doomwheel renegade": {
    url: "unit/doomwheel-renegade",
    stats: [
      {
        Name: "Doomwheel",
        M: "3D6",
        WS: "-",
        BS: "-",
        S: "6",
        T: "5",
        W: "5",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Warlock (x1)",
        M: "-",
        WS: "3",
        BS: "3",
        S: "3",
        T: "-",
        W: "-",
        I: "3",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Rats",
        M: "-",
        WS: "2",
        BS: "0",
        S: "2",
        T: "-",
        W: "-",
        I: "4",
        A: "2D6",
        Ld: "5"
      }
    ]
  },
  "dreadquake mortar renegade": {
    url: "unit/dreadquake-mortar-renegade",
    stats: [
      {
        Name: "Dreadquake Mortar",
        M: "-",
        WS: "-",
        BS: "-",
        S: "-",
        T: "7",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Chaos Dwarf Crew",
        M: "3",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "3",
        I: "2",
        A: "3",
        Ld: "9"
      }
    ]
  },
  "exalted seeker chariot of slaanesh renegade": {
    url: "unit/exalted-seeker-chariot-of-slaanesh-renegade",
    stats: [
      {
        Name: "Exalted Seeker Chariot",
        M: "-",
        WS: "-",
        BS: "-",
        S: "4",
        T: "4",
        W: "5",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Daemonette Crew (x3)",
        M: "-",
        WS: "4",
        BS: "3",
        S: "3",
        T: "-",
        W: "-",
        I: "5",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Steed of Slaanesh (x4)",
        M: "9",
        WS: "3",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "5",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "fell bats renegade": {
    url: "unit/fell-bats-renegade",
    stats: [
      {
        Name: "Fell Bat",
        M: "1",
        WS: "3",
        BS: "0",
        S: "3",
        T: "3",
        W: "2",
        I: "3",
        A: "2",
        Ld: "3"
      }
    ]
  },
  "fiends of slaanesh renegade": {
    url: "unit/fiends-of-slaanesh-renegade",
    stats: [
      {
        Name: "Fiend of Slaanesh",
        M: "8",
        WS: "4",
        BS: "0",
        S: "4",
        T: "4",
        W: "3",
        I: "6",
        A: "3",
        Ld: "7"
      }
    ]
  },
  "firebelly renegade": {
    url: "unit/firebelly-renegade",
    stats: [
      {
        Name: "Firebelly",
        M: "6",
        WS: "3",
        BS: "2",
        S: "4",
        T: "5",
        W: "4",
        I: "2",
        A: "3",
        Ld: "7"
      }
    ]
  },
  "flamers of tzeentch renegade": {
    url: "unit/flamers-of-tzeentch-renegade",
    stats: [
      {
        Name: "Flamer",
        M: "6",
        WS: "2",
        BS: "4",
        S: "4",
        T: "4",
        W: "2",
        I: "4",
        A: "2",
        Ld: "7"
      },
      {
        Name: "Pyroclaster",
        M: "6",
        WS: "2",
        BS: "5",
        S: "4",
        T: "4",
        W: "2",
        I: "4",
        A: "2",
        Ld: "7"
      },
      {
        Name: "Exalted Flamer",
        M: "6",
        WS: "2",
        BS: "5",
        S: "4",
        T: "4",
        W: "2",
        I: "4",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "flesh hounds of khorne renegade": {
    url: "unit/flesh-hounds-of-khorne-renegade",
    stats: [
      {
        Name: "Flesh Hound",
        M: "8",
        WS: "5",
        BS: "0",
        S: "4",
        T: "4",
        W: "2",
        I: "4",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "giant rats renegade": {
    url: "unit/giant-rats-renegade",
    stats: [
      {
        Name: "Giant Rat",
        M: "6",
        WS: "2",
        BS: "0",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "3"
      },
      {
        Name: "Packmaster",
        M: "6",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "6"
      },
      {
        Name: "Master Moulder",
        M: "6",
        WS: "5",
        BS: "3",
        S: "4",
        T: "4",
        W: "2",
        I: "5",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "giant renegade": {
    url: "unit/giant-renegade",
    stats: [
      {
        Name: "Giant",
        M: "6",
        WS: "3",
        BS: "1",
        S: "6",
        T: "7",
        W: "6",
        I: "2",
        A: "*",
        Ld: "10"
      }
    ]
  },
  "gnoblar fighters renegade": {
    url: "unit/gnoblar-fighters-renegade",
    stats: [
      {
        Name: "Gnoblar Fighter",
        M: "4",
        WS: "2",
        BS: "3",
        S: "2",
        T: "3",
        W: "1",
        I: "3",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Groinbiter",
        M: "4",
        WS: "2",
        BS: "3",
        S: "2",
        T: "3",
        W: "1",
        I: "3",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "gnoblar scraplauncher renegade": {
    url: "unit/gnoblar-scraplauncher-renegade",
    stats: [
      {
        Name: "Scraplauncher",
        M: "-",
        WS: "-",
        BS: "-",
        S: "5",
        T: "5",
        W: "5",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Gnoblar Scrapper (x7)",
        M: "-",
        WS: "2",
        BS: "3",
        S: "2",
        T: "-",
        W: "-",
        I: "3",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Rhinox (x1)",
        M: "6",
        WS: "3",
        BS: "-",
        S: "5",
        T: "-",
        W: "-",
        I: "2",
        A: "3",
        Ld: "-"
      }
    ]
  },
  "gnoblar trappers renegade": {
    url: "unit/gnoblar-trappers-renegade",
    stats: [
      {
        Name: "Gnoblar Trapper",
        M: "4",
        WS: "2",
        BS: "3",
        S: "2",
        T: "3",
        W: "1",
        I: "3",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Snarefinger",
        M: "4",
        WS: "2",
        BS: "4",
        S: "2",
        T: "3",
        W: "1",
        I: "3",
        A: "1",
        Ld: "5"
      }
    ]
  },
  "gorger renegade": {
    url: "unit/gorger-renegade",
    stats: [
      {
        Name: "Gorger",
        M: "6",
        WS: "3",
        BS: "0",
        S: "5",
        T: "5",
        W: "5",
        I: "2",
        A: "4",
        Ld: "8"
      }
    ]
  },
  "grave guard renegade": {
    url: "unit/grave-guard-renegade",
    stats: [
      {
        Name: "Grave Guard",
        M: "4",
        WS: "3",
        BS: "3",
        S: "4",
        T: "4",
        W: "1",
        I: "3",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Seneschal",
        M: "4",
        WS: "3",
        BS: "3",
        S: "4",
        T: "4",
        W: "1",
        I: "3",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "great taurus renegade": {
    url: "unit/great-taurus-renegade",
    stats: [
      {
        Name: "Great Taurus",
        M: "6",
        WS: "5",
        BS: "-",
        S: "5",
        T: "-",
        W: "(+4)",
        I: "3",
        A: "3",
        Ld: "-"
      }
    ]
  },
  "great unclean one renegade": {
    url: "unit/great-unclean-one-renegade",
    stats: [
      {
        Name: "Great Unclean One",
        M: "6",
        WS: "6",
        BS: "3",
        S: "6",
        T: "7",
        W: "7",
        I: "4",
        A: "5",
        Ld: "9"
      }
    ]
  },
  "grey seer renegade": {
    url: "unit/grey-seer-renegade",
    stats: [
      {
        Name: "Grey Seer",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "3",
        I: "5",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "gutter runners renegade": {
    url: "unit/gutter-runners-renegade",
    stats: [
      {
        Name: "Gutter Runner",
        M: "6",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Assassin",
        M: "6",
        WS: "4",
        BS: "5",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "har ganeth executioners renegade": {
    url: "unit/har-ganeth-executioners-renegade",
    stats: [
      {
        Name: "Executioner",
        M: "5",
        WS: "5",
        BS: "4",
        S: "4",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "9"
      },
      {
        Name: "Draich Master",
        M: "5",
        WS: "5",
        BS: "4",
        S: "4",
        T: "3",
        W: "1",
        I: "5",
        A: "2",
        Ld: "9"
      }
    ]
  },
  "harpies renegade": {
    url: "unit/harpies-renegade",
    stats: [
      {
        Name: "Harpy",
        M: "5",
        WS: "3",
        BS: "0",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "2",
        Ld: "6"
      }
    ]
  },
  "hell pit abomination renegade": {
    url: "unit/hell-pit-abomination-renegade",
    stats: [
      {
        Name: "Hell Pit Abomination",
        M: "3D6",
        WS: "3",
        BS: "1",
        S: "6",
        T: "6",
        W: "6",
        I: "4",
        A: "D6+1",
        Ld: "8"
      }
    ]
  },
  "hellcannon renegade": {
    url: "unit/hellcannon-renegade",
    stats: [
      {
        Name: "Hellcannon",
        M: "3",
        WS: "4",
        BS: "3",
        S: "5",
        T: "6",
        W: "5",
        I: "1",
        A: "5",
        Ld: "4"
      },
      {
        Name: "Chaos Dwarf Handlers (x3)",
        M: "3",
        WS: "4",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "2",
        A: "1",
        Ld: "9"
      }
    ]
  },
  "hellflayer of slaanesh renegade": {
    url: "unit/hellflayer-of-slaanesh-renegade",
    stats: [
      {
        Name: "Hellflayer",
        M: "-",
        WS: "-",
        BS: "-",
        S: "4",
        T: "4",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Exalted Alluress",
        M: "-",
        WS: "5",
        BS: "3",
        S: "3",
        T: "-",
        W: "-",
        I: "5",
        A: "2",
        Ld: "7"
      },
      {
        Name: "Daemonette Crew (x2)",
        M: "-",
        WS: "4",
        BS: "3",
        S: "3",
        T: "-",
        W: "-",
        I: "5",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Steed of Slaanesh (x2)",
        M: "9",
        WS: "3",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "5",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "hexwraiths renegade": {
    url: "unit/hexwraiths-renegade",
    stats: [
      {
        Name: "Hexwraith",
        M: "-",
        WS: "3",
        BS: "0",
        S: "3",
        T: "3",
        W: "1",
        I: "2",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Hellwraith",
        M: "-",
        WS: "3",
        BS: "0",
        S: "3",
        T: "3",
        W: "1",
        I: "2",
        A: "2",
        Ld: "5"
      },
      {
        Name: "Skeletal Steed",
        M: "8",
        WS: "2",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "2",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "high beastmaster renegade": {
    url: "unit/high-beastmaster-renegade",
    stats: [
      {
        Name: "High Beastmaster",
        M: "-",
        WS: "7",
        BS: "7",
        S: "4",
        T: "3",
        W: "3",
        I: "5",
        A: "3",
        Ld: "9"
      }
    ]
  },
  "hobgoblin bolt thrower renegade": {
    url: "unit/hobgoblin-bolt-thrower-renegade",
    stats: [
      {
        Name: "Bolt Thrower",
        M: "-",
        WS: "-",
        BS: "-",
        S: "-",
        T: "5",
        W: "3",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Hobgoblin Crew",
        M: "4",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "2",
        I: "3",
        A: "2",
        Ld: "6"
      }
    ]
  },
  "hobgoblin cutthroats renegade": {
    url: "unit/hobgoblin-cutthroats-renegade",
    stats: [
      {
        Name: "Cutthroat",
        M: "4",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "3",
        A: "1",
        Ld: "4"
      },
      {
        Name: "Boss",
        M: "4",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "3",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "hobgoblin khan renegade": {
    url: "unit/hobgoblin-khan-renegade",
    stats: [
      {
        Name: "Hobgoblin Khan",
        M: "4",
        WS: "5",
        BS: "4",
        S: "4",
        T: "4",
        W: "2",
        I: "5",
        A: "3",
        Ld: "7"
      }
    ]
  },
  "hobgoblin wolf riders renegade": {
    url: "unit/hobgoblin-wolf-riders-renegade",
    stats: [
      {
        Name: "Hobgoblin Wolf Rider",
        M: "-",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "3",
        A: "1",
        Ld: "6"
      },
      {
        Name: "Boss",
        M: "-",
        WS: "3",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "3",
        A: "2",
        Ld: "6"
      },
      {
        Name: "Giant Wolf",
        M: "9",
        WS: "3",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "3",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "hunter renegade": {
    url: "unit/hunter-renegade",
    stats: [
      {
        Name: "Hunter",
        M: "6",
        WS: "5",
        BS: "4",
        S: "5",
        T: "5",
        W: "4",
        I: "3",
        A: "4",
        Ld: "9"
      }
    ]
  },
  "infernal guard renegade": {
    url: "unit/infernal-guard-renegade",
    stats: [
      {
        Name: "Infernal Guard",
        M: "3",
        WS: "4",
        BS: "3",
        S: "4",
        T: "4",
        W: "1",
        I: "2",
        A: "1",
        Ld: "9"
      },
      {
        Name: "Deathmask",
        M: "3",
        WS: "4",
        BS: "3",
        S: "4",
        T: "4",
        W: "1",
        I: "2",
        A: "2",
        Ld: "9"
      }
    ]
  },
  "infernal ironsworn renegade": {
    url: "unit/infernal-ironsworn-renegade",
    stats: [
      {
        Name: "Infernal Ironsworn",
        M: "3",
        WS: "5",
        BS: "3",
        S: "4",
        T: "4",
        W: "1",
        I: "2",
        A: "2",
        Ld: "9"
      },
      {
        Name: "Overseer",
        M: "3",
        WS: "5",
        BS: "3",
        S: "4",
        T: "4",
        W: "1",
        I: "2",
        A: "3",
        Ld: "9"
      }
    ]
  },
  "iron daemon renegade": {
    url: "unit/iron-daemon-renegade",
    stats: [
      {
        Name: "Iron Daemon",
        M: "5",
        WS: "-",
        BS: "-",
        S: "8",
        T: "7",
        W: "7",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Chaos Dwarf Crew (x3)",
        M: "-",
        WS: "4",
        BS: "4",
        S: "3",
        T: "-",
        W: "-",
        I: "2",
        A: "1",
        Ld: "9"
      }
    ]
  },
  "ironblaster renegade": {
    url: "unit/ironblaster-renegade",
    stats: [
      {
        Name: "Ironblaster",
        M: "-",
        WS: "-",
        BS: "-",
        S: "5",
        T: "6",
        W: "5",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Leadbelcher (x1)",
        M: "-",
        WS: "3",
        BS: "3",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "3",
        Ld: "7"
      },
      {
        Name: "Gnoblar Scrapper (x1)",
        M: "-",
        WS: "2",
        BS: "3",
        S: "2",
        T: "-",
        W: "-",
        I: "3",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Rhinox (x1)",
        M: "6",
        WS: "3",
        BS: "-",
        S: "5",
        T: "-",
        W: "-",
        I: "2",
        A: "3",
        Ld: "-"
      }
    ]
  },
  "ironguts renegade": {
    url: "unit/ironguts-renegade",
    stats: [
      {
        Name: "Irongut",
        M: "6",
        WS: "3",
        BS: "2",
        S: "4",
        T: "4",
        W: "3",
        I: "2",
        A: "3",
        Ld: "8"
      },
      {
        Name: "Gutlord",
        M: "6",
        WS: "3",
        BS: "2",
        S: "4",
        T: "4",
        W: "3",
        I: "2",
        A: "4",
        Ld: "8"
      }
    ]
  },
  "juggernaut of khorne renegade": {
    url: "unit/juggernaut-of-khorne-renegade",
    stats: [
      {
        Name: "Juggernaut of Khorne",
        M: "7",
        WS: "4",
        BS: "-",
        S: "5",
        T: "(+1)",
        W: "(+1)",
        I: "2",
        A: "2",
        Ld: "-"
      }
    ]
  },
  "jungle swarms renegade": {
    url: "unit/jungle-swarms-renegade",
    stats: [
      {
        Name: "Jungle Swarm",
        M: "5",
        WS: "3",
        BS: "0",
        S: "2",
        T: "2",
        W: "5",
        I: "1",
        A: "5",
        Ld: "5"
      }
    ]
  },
  "k'daai fireborn renegade": {
    url: "unit/kdaai-fireborn-renegade",
    stats: [
      {
        Name: "K'daai Fireborn",
        M: "6",
        WS: "4",
        BS: "2",
        S: "5",
        T: "4",
        W: "3",
        I: "4",
        A: "3",
        Ld: "7"
      },
      {
        Name: "Manburner",
        M: "6",
        WS: "4",
        BS: "2",
        S: "5",
        T: "4",
        W: "3",
        I: "4",
        A: "4",
        Ld: "8"
      }
    ]
  },
  "keeper of secrets renegade": {
    url: "unit/keeper-of-secrets-renegade",
    stats: [
      {
        Name: "Keeper of Secrets",
        M: "10",
        WS: "9",
        BS: "6",
        S: "6",
        T: "6",
        W: "6",
        I: "8",
        A: "6",
        Ld: "9"
      }
    ]
  },
  "khainite assassin renegade": {
    url: "unit/khainite-assassin-renegade",
    stats: [
      {
        Name: "Khainite Assassin",
        M: "5",
        WS: "8",
        BS: "7",
        S: "4",
        T: "3",
        W: "2",
        I: "7",
        A: "3",
        Ld: "8"
      }
    ]
  },
  "kharibdyss renegade": {
    url: "unit/kharibdyss-renegade",
    stats: [
      {
        Name: "Kharibdyss",
        M: "6",
        WS: "5",
        BS: "0",
        S: "7",
        T: "6",
        W: "5",
        I: "4",
        A: "5",
        Ld: "6"
      },
      {
        Name: "Beastmaster Handlers (x2)",
        M: "6",
        WS: "4",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "8"
      }
    ]
  },
  "kroxigors renegade": {
    url: "unit/kroxigors-renegade",
    stats: [
      {
        Name: "Kroxigor",
        M: "6",
        WS: "3",
        BS: "0",
        S: "5",
        T: "4",
        W: "3",
        I: "3",
        A: "3",
        Ld: "7"
      },
      {
        Name: "Ancient",
        M: "6",
        WS: "3",
        BS: "0",
        S: "5",
        T: "4",
        W: "3",
        I: "3",
        A: "4",
        Ld: "7"
      }
    ]
  },
  "leadbelchers renegade": {
    url: "unit/leadbelchers-renegade",
    stats: [
      {
        Name: "Leadbelcher",
        M: "6",
        WS: "3",
        BS: "3",
        S: "4",
        T: "4",
        W: "3",
        I: "2",
        A: "3",
        Ld: "7"
      },
      {
        Name: "Thunderfist",
        M: "6",
        WS: "3",
        BS: "4",
        S: "4",
        T: "4",
        W: "3",
        I: "2",
        A: "4",
        Ld: "7"
      }
    ]
  },
  "lord of change renegade": {
    url: "unit/lord-of-change-renegade",
    stats: [
      {
        Name: "Lord of Change",
        M: "6",
        WS: "6",
        BS: "6",
        S: "6",
        T: "6",
        W: "6",
        I: "6",
        A: "4",
        Ld: "9"
      }
    ]
  },
  "magma cannon renegade": {
    url: "unit/magma-cannon-renegade",
    stats: [
      {
        Name: "Magma Cannon",
        M: "-",
        WS: "-",
        BS: "-",
        S: "-",
        T: "6",
        W: "3",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Chaos Dwarf Crew",
        M: "3",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "3",
        I: "2",
        A: "3",
        Ld: "9"
      }
    ]
  },
  "maneaters renegade": {
    url: "unit/maneaters-renegade",
    stats: [
      {
        Name: "Maneater",
        M: "6",
        WS: "4",
        BS: "4",
        S: "5",
        T: "4",
        W: "3",
        I: "3",
        A: "4",
        Ld: "8"
      },
      {
        Name: "Maneater Captain",
        M: "6",
        WS: "4",
        BS: "4",
        S: "5",
        T: "4",
        W: "3",
        I: "3",
        A: "5",
        Ld: "8"
      }
    ]
  },
  "manticore renegade": {
    url: "unit/manticore-renegade",
    stats: [
      {
        Name: "Manticore",
        M: "6",
        WS: "5",
        BS: "-",
        S: "5",
        T: "(+2)",
        W: "(+4)",
        I: "5",
        A: "4",
        Ld: "-"
      }
    ]
  },
  "master assassin renegade": {
    url: "unit/master-assassin-renegade",
    stats: [
      {
        Name: "Master Assassin",
        M: "6",
        WS: "8",
        BS: "7",
        S: "4",
        T: "4",
        W: "2",
        I: "8",
        A: "4",
        Ld: "7"
      }
    ]
  },
  "master necromancer renegade": {
    url: "unit/master-necromancer-renegade",
    stats: [
      {
        Name: "Master Necromancer",
        M: "4",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "3",
        I: "3",
        A: "2",
        Ld: "8"
      }
    ]
  },
  "mortis engine renegade": {
    url: "unit/mortis-engine-renegade",
    stats: [
      {
        Name: "Mortis Engine",
        M: "-",
        WS: "-",
        BS: "-",
        S: "5",
        T: "5",
        W: "5",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Banshees (x3)",
        M: "-",
        WS: "3",
        BS: "0",
        S: "3",
        T: "-",
        W: "-",
        I: "3",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Spirit Horde",
        M: "6",
        WS: "3",
        BS: "0",
        S: "3",
        T: "-",
        W: "-",
        I: "1",
        A: "D6",
        Ld: "-"
      }
    ]
  },
  "mournfang cavalry renegade": {
    url: "unit/mournfang-cavalry-renegade",
    stats: [
      {
        Name: "Ogre",
        M: "-",
        WS: "3",
        BS: "2",
        S: "4",
        T: "4",
        W: "4",
        I: "2",
        A: "3",
        Ld: "7"
      },
      {
        Name: "Crusher",
        M: "-",
        WS: "3",
        BS: "2",
        S: "4",
        T: "4",
        W: "4",
        I: "2",
        A: "4",
        Ld: "7"
      },
      {
        Name: "Mournfang",
        M: "8",
        WS: "3",
        BS: "-",
        S: "5",
        T: "-",
        W: "-",
        I: "2",
        A: "3",
        Ld: "-"
      }
    ]
  },
  "necromantic acolyte renegade": {
    url: "unit/necromantic-acolyte-renegade",
    stats: [
      {
        Name: "Necromantic Acolyte",
        M: "4",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "2",
        I: "3",
        A: "1",
        Ld: "7"
      }
    ]
  },
  "night runners renegade": {
    url: "unit/night-runners-renegade",
    stats: [
      {
        Name: "Night Runner",
        M: "6",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Nightleader",
        M: "6",
        WS: "3",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "nurglings renegade": {
    url: "unit/nurglings-renegade",
    stats: [
      {
        Name: "Nurglings",
        M: "4",
        WS: "2",
        BS: "0",
        S: "2",
        T: "3",
        W: "7",
        I: "2",
        A: "D3+1",
        Ld: "5"
      }
    ]
  },
  "ogre bulls renegade": {
    url: "unit/ogre-bulls-renegade",
    stats: [
      {
        Name: "Ogre",
        M: "6",
        WS: "3",
        BS: "2",
        S: "4",
        T: "4",
        W: "3",
        I: "2",
        A: "3",
        Ld: "7"
      },
      {
        Name: "Crusher",
        M: "6",
        WS: "3",
        BS: "2",
        S: "4",
        T: "4",
        W: "3",
        I: "2",
        A: "4",
        Ld: "7"
      }
    ]
  },
  "ogre loader renegade": {
    url: "unit/ogre-loader-renegade",
    stats: [
      {
        Name: "Ogre Loader",
        M: "-",
        WS: "3",
        BS: "3",
        S: "4",
        T: "-",
        W: "(+2)",
        I: "2",
        A: "2",
        Ld: "8"
      }
    ]
  },
  "palanquin of nurgle renegade": {
    url: "unit/palanquin-of-nurgle-renegade",
    stats: [
      {
        Name: "Palanquin of Nurgle",
        M: "4",
        WS: "3",
        BS: "-",
        S: "3",
        T: "-",
        W: "(+4)",
        I: "3",
        A: "D6+1",
        Ld: "-"
      }
    ]
  },
  "pink horrors of tzeentch renegade": {
    url: "unit/pink-horrors-of-tzeentch-renegade",
    stats: [
      {
        Name: "Pink Horror",
        M: "4",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "3",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Iridescent Horror",
        M: "4",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "3",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "plague censer bearers renegade": {
    url: "unit/plague-censer-bearers-renegade",
    stats: [
      {
        Name: "Censer Bearer",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "1",
        I: "3",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "plague drones of nurgle renegade": {
    url: "unit/plague-drones-of-nurgle-renegade",
    stats: [
      {
        Name: "Plaguebearer",
        M: "-",
        WS: "3",
        BS: "3",
        S: "4",
        T: "5",
        W: "3",
        I: "2",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Plagueridden",
        M: "-",
        WS: "3",
        BS: "3",
        S: "4",
        T: "5",
        W: "3",
        I: "2",
        A: "2",
        Ld: "7"
      },
      {
        Name: "Rot Fly",
        M: "1",
        WS: "3",
        BS: "-",
        S: "5",
        T: "-",
        W: "-",
        I: "2",
        A: "3",
        Ld: "-"
      }
    ]
  },
  "plague furnace renegade": {
    url: "unit/plague-furnace-renegade",
    stats: [
      {
        Name: "Plague Furnace",
        M: "5",
        WS: "-",
        BS: "-",
        S: "5",
        T: "6",
        W: "5",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Plague Monk Crew (x3)",
        M: "-",
        WS: "3",
        BS: "0",
        S: "3",
        T: "-",
        W: "-",
        I: "3",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "plague monks renegade": {
    url: "unit/plague-monks-renegade",
    stats: [
      {
        Name: "Plague Monk",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "1",
        I: "3",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Plague Deacon",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "1",
        I: "3",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "plague priest renegade": {
    url: "unit/plague-priest-renegade",
    stats: [
      {
        Name: "Plague Priest",
        M: "5",
        WS: "5",
        BS: "3",
        S: "4",
        T: "5",
        W: "2",
        I: "5",
        A: "3",
        Ld: "6"
      }
    ]
  },
  "plaguebearers of nurgle renegade": {
    url: "unit/plaguebearers-of-nurgle-renegade",
    stats: [
      {
        Name: "Plaguebearer",
        M: "4",
        WS: "3",
        BS: "3",
        S: "4",
        T: "4",
        W: "1",
        I: "2",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Plagueridden",
        M: "4",
        WS: "3",
        BS: "3",
        S: "4",
        T: "4",
        W: "1",
        I: "2",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "plagueclaw catapult renegade": {
    url: "unit/plagueclaw-catapult-renegade",
    stats: [
      {
        Name: "Plagueclaw Catapult",
        M: "-",
        WS: "-",
        BS: "-",
        S: "-",
        T: "6",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Plague Monk Crew",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "4",
        W: "3",
        I: "2",
        A: "D3+3",
        Ld: "6"
      }
    ]
  },
  "poisoned wind globadiers renegade": {
    url: "unit/poisoned-wind-globadiers-renegade",
    stats: [
      {
        Name: "Globadiers",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      }
    ]
  },
  "rat ogres renegade": {
    url: "unit/rat-ogres-renegade",
    stats: [
      {
        Name: "Rat Ogre",
        M: "6",
        WS: "4",
        BS: "1",
        S: "5",
        T: "4",
        W: "3",
        I: "4",
        A: "3",
        Ld: "5"
      },
      {
        Name: "Packmaster",
        M: "6",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "6"
      },
      {
        Name: "Master Moulder",
        M: "6",
        WS: "5",
        BS: "3",
        S: "4",
        T: "4",
        W: "2",
        I: "5",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "rat swarms renegade": {
    url: "unit/rat-swarms-renegade",
    stats: [
      {
        Name: "Rat Swarms",
        M: "6",
        WS: "2",
        BS: "0",
        S: "2",
        T: "2",
        W: "5",
        I: "4",
        A: "5",
        Ld: "4"
      }
    ]
  },
  "razordon pack renegade": {
    url: "unit/razordon-pack-renegade",
    stats: [
      {
        Name: "Razordon",
        M: "6",
        WS: "3",
        BS: "3",
        S: "5",
        T: "4",
        W: "3",
        I: "4",
        A: "2",
        Ld: "5"
      },
      {
        Name: "Skink Handler (x3)",
        M: "6",
        WS: "2",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "reaper bolt thrower renegade": {
    url: "unit/reaper-bolt-thrower-renegade",
    stats: [
      {
        Name: "Reaper Bolt Thrower",
        M: "-",
        WS: "-",
        BS: "-",
        S: "-",
        T: "6",
        W: "2",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Dark Elf Crew",
        M: "5",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "2",
        I: "4",
        A: "2",
        Ld: "8"
      }
    ]
  },
  "repeater crossbowmen renegade": {
    url: "unit/repeater-crossbowmen-renegade",
    stats: [
      {
        Name: "Repeater Crossbowman",
        M: "5",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "8"
      },
      {
        Name: "Lordling",
        M: "5",
        WS: "4",
        BS: "5",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "8"
      }
    ]
  },
  "ripperdactyl renegade": {
    url: "unit/ripperdactyl-renegade",
    stats: [
      {
        Name: "Ripperdactyl",
        M: "2",
        WS: "4",
        BS: "-",
        S: "4",
        T: "(+1)",
        W: "(+1)",
        I: "3",
        A: "3",
        Ld: "-"
      }
    ]
  },
  "ripperdactyl riders renegade": {
    url: "unit/ripperdactyl-riders-renegade",
    stats: [
      {
        Name: "Ripperdactyl Rider",
        M: "-",
        WS: "2",
        BS: "3",
        S: "3",
        T: "3",
        W: "2",
        I: "4",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Ripperdactyl Champion",
        M: "-",
        WS: "2",
        BS: "3",
        S: "3",
        T: "3",
        W: "2",
        I: "4",
        A: "2",
        Ld: "5"
      },
      {
        Name: "Ripperdactyl",
        M: "2",
        WS: "4",
        BS: "-",
        S: "4",
        T: "-",
        W: "-",
        I: "3",
        A: "3",
        Ld: "-"
      }
    ]
  },
  "sabretusk pack renegade": {
    url: "unit/sabretusk-pack-renegade",
    stats: [
      {
        Name: "Sabretusk",
        M: "8",
        WS: "4",
        BS: "0",
        S: "4",
        T: "4",
        W: "2",
        I: "4",
        A: "2",
        Ld: "6"
      }
    ]
  },
  "salamander pack renegade": {
    url: "unit/salamander-pack-renegade",
    stats: [
      {
        Name: "Salamander",
        M: "6",
        WS: "3",
        BS: "3",
        S: "5",
        T: "4",
        W: "3",
        I: "4",
        A: "2",
        Ld: "5"
      },
      {
        Name: "Skink Handler (x3)",
        M: "6",
        WS: "2",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "saurus oldblood renegade": {
    url: "unit/saurus-oldblood-renegade",
    stats: [
      {
        Name: "Saurus Oldblood",
        M: "4",
        WS: "6",
        BS: "0",
        S: "5",
        T: "5",
        W: "3",
        I: "3",
        A: "5",
        Ld: "8"
      }
    ]
  },
  "saurus scar-veteran renegade": {
    url: "unit/saurus-scar-veteran-renegade",
    stats: [
      {
        Name: "Saurus Scar-Veteran",
        M: "4",
        WS: "5",
        BS: "0",
        S: "5",
        T: "5",
        W: "2",
        I: "3",
        A: "4",
        Ld: "8"
      }
    ]
  },
  "saurus warriors renegade": {
    url: "unit/saurus-warriors-renegade",
    stats: [
      {
        Name: "Saurus Warrior",
        M: "4",
        WS: "3",
        BS: "0",
        S: "4",
        T: "4",
        W: "1",
        I: "1",
        A: "2",
        Ld: "8"
      },
      {
        Name: "Spawn Leader",
        M: "4",
        WS: "3",
        BS: "0",
        S: "4",
        T: "4",
        W: "1",
        I: "1",
        A: "3",
        Ld: "8"
      }
    ]
  },
  "scourgerunner chariot renegade": {
    url: "unit/scourgerunner-chariots-renegade",
    stats: [
      {
        Name: "Chariot",
        M: "-",
        WS: "-",
        BS: "-",
        S: "4",
        T: "4",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Beastmaster Crew (x2)",
        M: "-",
        WS: "4",
        BS: "4",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "8"
      },
      {
        Name: "Dark Steed (x2)",
        M: "9",
        WS: "3",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "scourgerunner chariots renegade": {
    url: "unit/scourgerunner-chariots-renegade",
    stats: [
      {
        Name: "Chariot",
        M: "-",
        WS: "-",
        BS: "-",
        S: "4",
        T: "4",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Beastmaster Crew (x2)",
        M: "-",
        WS: "4",
        BS: "4",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "8"
      },
      {
        Name: "Dark Steed (x2)",
        M: "9",
        WS: "3",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "screamers of tzeentch renegade": {
    url: "unit/screamers-of-tzeentch-renegade",
    stats: [
      {
        Name: "Screamer",
        M: "1",
        WS: "3",
        BS: "0",
        S: "4",
        T: "4",
        W: "2",
        I: "4",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "screaming bell renegade": {
    url: "unit/screaming-bell-renegade",
    stats: [
      {
        Name: "Screaming Bell",
        M: "5",
        WS: "-",
        BS: "-",
        S: "5",
        T: "6",
        W: "5",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Rat Ogre Crew (x1)",
        M: "-",
        WS: "3",
        BS: "0",
        S: "5",
        T: "-",
        W: "-",
        I: "4",
        A: "3",
        Ld: "5"
      }
    ]
  },
  "seeker chariot of slaanesh renegade": {
    url: "unit/seeker-chariot-of-slaanesh-renegade",
    stats: [
      {
        Name: "Seeker Chariot",
        M: "-",
        WS: "-",
        BS: "-",
        S: "4",
        T: "4",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Daemonette Crew (x2)",
        M: "-",
        WS: "4",
        BS: "3",
        S: "3",
        T: "-",
        W: "-",
        I: "5",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Steed of Slaanesh (x2)",
        M: "9",
        WS: "3",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "5",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "seekers of slaanesh renegade": {
    url: "unit/seekers-of-slaanesh-renegade",
    stats: [
      {
        Name: "Seeker",
        M: "-",
        WS: "4",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "7"
      },
      {
        Name: "Heartseeker",
        M: "-",
        WS: "4",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "2",
        Ld: "7"
      },
      {
        Name: "Steed of Slaanesh",
        M: "9",
        WS: "3",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "5",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "seneschal renegade": {
    url: "unit/seneschal-renegade",
    stats: [
      {
        Name: "Seneschal",
        M: "3",
        WS: "6",
        BS: "4",
        S: "4",
        T: "5",
        W: "2",
        I: "3",
        A: "3",
        Ld: "9"
      }
    ]
  },
  "sisters of slaughter renegade": {
    url: "unit/sisters-of-slaughter-renegade",
    stats: [
      {
        Name: "Sister of Slaughter",
        M: "5",
        WS: "6",
        BS: "4",
        S: "4",
        T: "3",
        W: "1",
        I: "6",
        A: "2",
        Ld: "9"
      },
      {
        Name: "Handmaiden of Shards",
        M: "5",
        WS: "6",
        BS: "4",
        S: "4",
        T: "3",
        W: "1",
        I: "6",
        A: "3",
        Ld: "9"
      }
    ]
  },
  "skaven chieftain renegade": {
    url: "unit/skaven-chieftain-renegade",
    stats: [
      {
        Name: "Skaven Chieftain",
        M: "5",
        WS: "5",
        BS: "4",
        S: "4",
        T: "4",
        W: "2",
        I: "6",
        A: "3",
        Ld: "6"
      }
    ]
  },
  "skaven dregs renegade": {
    url: "unit/skaven-dregs-renegade",
    stats: [
      {
        Name: "Dreg-rat",
        M: "5",
        WS: "2",
        BS: "2",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "2"
      },
      {
        Name: "Packmaster",
        M: "6",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "6"
      },
      {
        Name: "Master Moulder",
        M: "6",
        WS: "5",
        BS: "3",
        S: "4",
        T: "4",
        W: "2",
        I: "5",
        A: "2",
        Ld: "7"
      }
    ]
  },
  "skaven warlord renegade": {
    url: "unit/skaven-warlord-renegade",
    stats: [
      {
        Name: "Skaven Warlord",
        M: "5",
        WS: "6",
        BS: "4",
        S: "4",
        T: "4",
        W: "3",
        I: "7",
        A: "4",
        Ld: "7"
      }
    ]
  },
  "skeletal steed vampire counts renegade": {
    url: "unit/skeletal-steed-vampire-counts-renegade",
    stats: [
      {
        Name: "Skeletal Steed",
        M: "8",
        WS: "2",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "2",
        A: "1",
        Ld: "-"
      }
    ]
  },
  "skeleton warriors renegade": {
    url: "unit/skeleton-warriors-renegade",
    stats: [
      {
        Name: "Skeleton Warrior",
        M: "4",
        WS: "2",
        BS: "2",
        S: "3",
        T: "3",
        W: "1",
        I: "2",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Skeleton Champion",
        M: "4",
        WS: "2",
        BS: "2",
        S: "3",
        T: "3",
        W: "1",
        I: "2",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "skink chief renegade": {
    url: "unit/skink-chief-renegade",
    stats: [
      {
        Name: "Skink Chief",
        M: "6",
        WS: "4",
        BS: "5",
        S: "4",
        T: "3",
        W: "2",
        I: "6",
        A: "3",
        Ld: "6"
      }
    ]
  },
  "skink cohort renegade": {
    url: "unit/skink-cohort-renegade",
    stats: [
      {
        Name: "Skink",
        M: "6",
        WS: "2",
        BS: "3",
        S: "3",
        T: "2",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Skink Brave",
        M: "6",
        WS: "2",
        BS: "4",
        S: "3",
        T: "2",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      }
    ]
  },
  "skink priest renegade": {
    url: "unit/skink-priest-renegade",
    stats: [
      {
        Name: "Skink Priest",
        M: "6",
        WS: "2",
        BS: "3",
        S: "3",
        T: "2",
        W: "2",
        I: "4",
        A: "1",
        Ld: "6"
      }
    ]
  },
  "skink skirmishers renegade": {
    url: "unit/skink-skirmishers-renegade",
    stats: [
      {
        Name: "Skink Skirmisher",
        M: "6",
        WS: "2",
        BS: "3",
        S: "3",
        T: "2",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Patrol Leader",
        M: "6",
        WS: "2",
        BS: "4",
        S: "3",
        T: "2",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      }
    ]
  },
  "skull cannon of khorne renegade": {
    url: "unit/skull-cannon-of-khorne-renegade",
    stats: [
      {
        Name: "Skull Cannon",
        M: "7",
        WS: "5",
        BS: "-",
        S: "5",
        T: "5",
        W: "4",
        I: "2",
        A: "3",
        Ld: "-"
      },
      {
        Name: "Bloodletter Crew (x2)",
        M: "-",
        WS: "5",
        BS: "3",
        S: "4",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "7"
      }
    ]
  },
  "slann mage-priest renegade": {
    url: "unit/slann-mage-priest-renegade",
    stats: [
      {
        Name: "Slann Mage-Priest",
        M: "4",
        WS: "2",
        BS: "3",
        S: "3",
        T: "4",
        W: "5",
        I: "2",
        A: "1",
        Ld: "9"
      }
    ]
  },
  "slaughtermaster renegade": {
    url: "unit/slaughtermaster-renegade",
    stats: [
      {
        Name: "Slaughtermaster",
        M: "6",
        WS: "4",
        BS: "3",
        S: "4",
        T: "5",
        W: "5",
        I: "3",
        A: "4",
        Ld: "8"
      }
    ]
  },
  "sneaky gits renegade": {
    url: "unit/sneaky-gits-renegade",
    stats: [
      {
        Name: "Sneaky Git",
        M: "4",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Murder Boss",
        M: "4",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "4",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "sorcerer-prophet renegade": {
    url: "unit/sorcerer-prophet-renegade",
    stats: [
      {
        Name: "Sorcerer-Prophet",
        M: "3",
        WS: "5",
        BS: "4",
        S: "4",
        T: "5",
        W: "3",
        I: "2",
        A: "3",
        Ld: "10"
      }
    ]
  },
  "sorceress renegade": {
    url: "unit/sorceress-renegade",
    stats: [
      {
        Name: "Sorceress",
        M: "5",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "2",
        I: "4",
        A: "1",
        Ld: "8"
      }
    ]
  },
  "soul grinder of khorne renegade": {
    url: "unit/soul-grinder-renegade",
    stats: [
      {
        Name: "Soul Grinder",
        M: "8",
        WS: "3",
        BS: "3",
        S: "6",
        T: "6",
        W: "6",
        I: "3",
        A: "4",
        Ld: "7"
      }
    ]
  },
  "soul grinder renegade": {
    url: "unit/soul-grinder-renegade",
    stats: [
      {
        Name: "Soul Grinder",
        M: "8",
        WS: "3",
        BS: "3",
        S: "6",
        T: "6",
        W: "6",
        I: "3",
        A: "4",
        Ld: "7"
      }
    ]
  },
  "spirit hosts renegade": {
    url: "unit/spirit-hosts-renegade",
    stats: [
      {
        Name: "Spirit Host",
        M: "6",
        WS: "3",
        BS: "0",
        S: "3",
        T: "3",
        W: "4",
        I: "1",
        A: "4",
        Ld: "4"
      }
    ]
  },
  "stegadon renegade": {
    url: "unit/stegadon-renegade",
    stats: [
      {
        Name: "Stegadon",
        M: "6",
        WS: "3",
        BS: "-",
        S: "5",
        T: "6",
        W: "6",
        I: "2",
        A: "4",
        Ld: "-"
      },
      {
        Name: "Skink Crew (x5)",
        M: "-",
        WS: "2",
        BS: "3",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "6"
      }
    ]
  },
  "stonehorn renegade": {
    url: "unit/stonehorn-renegade",
    stats: [
      {
        Name: "Stonehorn",
        M: "7",
        WS: "3",
        BS: "-",
        S: "6",
        T: "6",
        W: "5",
        I: "2",
        A: "4",
        Ld: "-"
      },
      {
        Name: "Ogre Crew",
        M: "-",
        WS: "3",
        BS: "3",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "3",
        Ld: "7"
      }
    ]
  },
  "stonehorn riders renegade": {
    url: "unit/stonehorn-riders-renegade",
    stats: [
      {
        Name: "Stonehorn",
        M: "7",
        WS: "3",
        BS: "-",
        S: "6",
        T: "6",
        W: "6",
        I: "2",
        A: "4",
        Ld: "-"
      },
      {
        Name: "Ogre Beast Rider (x1)",
        M: "-",
        WS: "3",
        BS: "3",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "4",
        Ld: "7"
      },
      {
        Name: "Ogre Crew",
        M: "-",
        WS: "3",
        BS: "3",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "3",
        Ld: "7"
      }
    ]
  },
  "stormvermin renegade": {
    url: "unit/stormvermin-renegade",
    stats: [
      {
        Name: "Stormvermin",
        M: "5",
        WS: "4",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Fangleader",
        M: "5",
        WS: "4",
        BS: "3",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "2",
        Ld: "6"
      }
    ]
  },
  "strigoi ghoul king renegade": {
    url: "unit/strigoi-ghoul-king-renegade",
    stats: [
      {
        Name: "Strigoi Ghoul King",
        M: "6",
        WS: "6",
        BS: "3",
        S: "5",
        T: "5",
        W: "3",
        I: "7",
        A: "5",
        Ld: "8"
      }
    ]
  },
  "supreme sorceress renegade": {
    url: "unit/supreme-sorceress-renegade",
    stats: [
      {
        Name: "Supreme Sorceress",
        M: "5",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "3",
        I: "5",
        A: "2",
        Ld: "8"
      }
    ]
  },
  "temple guard renegade": {
    url: "unit/temple-guard-renegade",
    stats: [
      {
        Name: "Temple Guard",
        M: "4",
        WS: "4",
        BS: "0",
        S: "4",
        T: "4",
        W: "1",
        I: "2",
        A: "2",
        Ld: "8"
      },
      {
        Name: "Revered Guardian",
        M: "4",
        WS: "4",
        BS: "0",
        S: "4",
        T: "4",
        W: "1",
        I: "2",
        A: "3",
        Ld: "8"
      }
    ]
  },
  "terradon renegade": {
    url: "unit/terradon-renegade",
    stats: [
      {
        Name: "Terradon",
        M: "2",
        WS: "3",
        BS: "-",
        S: "4",
        T: "(+1)",
        W: "(+1)",
        I: "2",
        A: "2",
        Ld: "-"
      }
    ]
  },
  "terradon riders renegade": {
    url: "unit/terradon-riders-renegade",
    stats: [
      {
        Name: "Terradon Rider",
        M: "-",
        WS: "2",
        BS: "3",
        S: "3",
        T: "3",
        W: "2",
        I: "4",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Sky Leader",
        M: "-",
        WS: "2",
        BS: "4",
        S: "3",
        T: "3",
        W: "2",
        I: "4",
        A: "1",
        Ld: "5"
      },
      {
        Name: "Terradon",
        M: "2",
        WS: "3",
        BS: "-",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "2",
        Ld: "-"
      }
    ]
  },
  "terrorgheist mount renegade": {
    url: "unit/terrorgheist-mount-renegade",
    stats: [
      {
        Name: "Terrorgheist",
        M: "6",
        WS: "3",
        BS: "-",
        S: "5",
        T: "(+1)",
        W: "(+5)",
        I: "3",
        A: "4",
        Ld: "-"
      }
    ]
  },
  "terrorgheist renegade": {
    url: "unit/terrorgheist-renegade",
    stats: [
      {
        Name: "Terrorgheist",
        M: "6",
        WS: "3",
        BS: "0",
        S: "5",
        T: "6",
        W: "6",
        I: "3",
        A: "4",
        Ld: "4"
      }
    ]
  },
  "thundertusk renegade": {
    url: "unit/thundertusk-renegade",
    stats: [
      {
        Name: "Thundertusk",
        M: "6",
        WS: "3",
        BS: "-",
        S: "6",
        T: "6",
        W: "5",
        I: "2",
        A: "4",
        Ld: "-"
      },
      {
        Name: "Ogre Crew (x1)",
        M: "-",
        WS: "3",
        BS: "3",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "3",
        Ld: "7"
      }
    ]
  },
  "thundertusk riders renegade": {
    url: "unit/thundertusk-riders-renegade",
    stats: [
      {
        Name: "Thundertusk",
        M: "6",
        WS: "3",
        BS: "-",
        S: "6",
        T: "6",
        W: "6",
        I: "2",
        A: "4",
        Ld: "-"
      },
      {
        Name: "Ogre Beast Rider (x1)",
        M: "-",
        WS: "3",
        BS: "3",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "4",
        Ld: "7"
      },
      {
        Name: "Ogre Crew",
        M: "-",
        WS: "3",
        BS: "3",
        S: "4",
        T: "-",
        W: "-",
        I: "2",
        A: "3",
        Ld: "7"
      }
    ]
  },
  "tomb banshee renegade": {
    url: "unit/tomb-banshee-renegade",
    stats: [
      {
        Name: "Tomb Banshee",
        M: "6",
        WS: "3",
        BS: "0",
        S: "3",
        T: "3",
        W: "2",
        I: "3",
        A: "1",
        Ld: "6"
      }
    ]
  },
  "troglodon renegade": {
    url: "unit/troglodon-renegade",
    stats: [
      {
        Name: "Troglodon",
        M: "8",
        WS: "3",
        BS: "-",
        S: "5",
        T: "5",
        W: "5",
        I: "2",
        A: "3",
        Ld: "-"
      },
      {
        Name: "Skink Oracle",
        M: "-",
        WS: "2",
        BS: "3",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "8"
      }
    ]
  },
  "tyrant renegade": {
    url: "unit/tyrant-renegade",
    stats: [
      {
        Name: "Tyrant",
        M: "6",
        WS: "6",
        BS: "4",
        S: "5",
        T: "5",
        W: "5",
        I: "5",
        A: "5",
        Ld: "9"
      }
    ]
  },
  "vampire lord renegade": {
    url: "unit/vampire-lord-renegade",
    stats: [
      {
        Name: "Vampire Lord",
        M: "6",
        WS: "7",
        BS: "5",
        S: "5",
        T: "5",
        W: "4",
        I: "6",
        A: "5",
        Ld: "9"
      }
    ]
  },
  "vampire thrall renegade": {
    url: "unit/vampire-thrall-renegade",
    stats: [
      {
        Name: "Vampire Thrall",
        M: "6",
        WS: "6",
        BS: "4",
        S: "5",
        T: "4",
        W: "2",
        I: "5",
        A: "3",
        Ld: "7"
      }
    ]
  },
  "vargheists renegade": {
    url: "unit/vargheists-renegade",
    stats: [
      {
        Name: "Vargheist",
        M: "6",
        WS: "4",
        BS: "0",
        S: "5",
        T: "4",
        W: "3",
        I: "4",
        A: "3",
        Ld: "7"
      },
      {
        Name: "Vargoyle",
        M: "6",
        WS: "4",
        BS: "0",
        S: "5",
        T: "4",
        W: "3",
        I: "4",
        A: "4",
        Ld: "7"
      }
    ]
  },
  "varghulf renegade": {
    url: "unit/varghulf-renegade",
    stats: [
      {
        Name: "Varghulf",
        M: "8",
        WS: "5",
        BS: "0",
        S: "5",
        T: "5",
        W: "4",
        I: "4",
        A: "5",
        Ld: "4"
      }
    ]
  },
  "war hydra renegade": {
    url: "unit/war-hydra-renegade",
    stats: [
      {
        Name: "War Hydra",
        M: "6",
        WS: "4",
        BS: "0",
        S: "5",
        T: "5",
        W: "5",
        I: "3",
        A: "2",
        Ld: "6"
      },
      {
        Name: "Beastmaster Handlers (x2)",
        M: "6",
        WS: "4",
        BS: "-",
        S: "3",
        T: "-",
        W: "-",
        I: "4",
        A: "1",
        Ld: "8"
      }
    ]
  },
  "warlock engineer renegade": {
    url: "unit/warlock-engineer-renegade",
    stats: [
      {
        Name: "Warlock Engineer",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "2",
        I: "4",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "warp lightning cannon renegade": {
    url: "unit/warp-lightning-cannon-renegade",
    stats: [
      {
        Name: "Warp Lightning Cannon",
        M: "-",
        WS: "-",
        BS: "-",
        S: "-",
        T: "6",
        W: "4",
        I: "-",
        A: "-",
        Ld: "-"
      },
      {
        Name: "Engineer & Crew",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "3",
        I: "3",
        A: "3",
        Ld: "6"
      }
    ]
  },
  "warplock jezzails renegade": {
    url: "unit/warplock-jezzails-renegade",
    stats: [
      {
        Name: "Jezzail Team",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "2",
        I: "3",
        A: "2",
        Ld: "5"
      }
    ]
  },
  "weapon team renegade": {
    url: "unit/weapon-team-renegade",
    stats: [
      {
        Name: "Weapon Team Crew",
        M: "5",
        WS: "3",
        BS: "3",
        S: "3",
        T: "3",
        W: "2",
        I: "3",
        A: "2",
        Ld: "4"
      }
    ]
  },
  "wight king renegade": {
    url: "unit/wight-king-renegade",
    stats: [
      {
        Name: "Wight King",
        M: "4",
        WS: "5",
        BS: "0",
        S: "5",
        T: "5",
        W: "3",
        I: "4",
        A: "3",
        Ld: "9"
      }
    ]
  },
  "wight lord renegade": {
    url: "unit/wight-lord-renegade",
    stats: [
      {
        Name: "Wight Lord",
        M: "4",
        WS: "4",
        BS: "0",
        S: "4",
        T: "5",
        W: "2",
        I: "4",
        A: "2",
        Ld: "8"
      }
    ]
  },
  "witch elves renegade": {
    url: "unit/witch-elves-renegade",
    stats: [
      {
        Name: "Witch Elf",
        M: "5",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "1",
        Ld: "8"
      },
      {
        Name: "Hag",
        M: "5",
        WS: "4",
        BS: "4",
        S: "3",
        T: "3",
        W: "1",
        I: "5",
        A: "2",
        Ld: "8"
      }
    ]
  },
  "yhetees renegade": {
    url: "unit/yhetees-renegade",
    stats: [
      {
        Name: "Yhetee",
        M: "7",
        WS: "3",
        BS: "0",
        S: "5",
        T: "4",
        W: "3",
        I: "4",
        A: "3",
        Ld: "7"
      },
      {
        Name: "Greyback",
        M: "7",
        WS: "3",
        BS: "0",
        S: "5",
        T: "4",
        W: "3",
        I: "4",
        A: "4",
        Ld: "7"
      }
    ]
  },
  "zombie dragon renegade": {
    url: "unit/zombie-dragon-renegade",
    stats: [
      {
        Name: "Zombie Dragon",
        M: "6",
        WS: "4",
        BS: "-",
        S: "6",
        T: "(+1)",
        W: "(+5)",
        I: "2",
        A: "5",
        Ld: "-"
      }
    ]
  },
  "zombies renegade": {
    url: "unit/zombies-renegade",
    stats: [
      {
        Name: "Zombie",
        M: "4",
        WS: "1",
        BS: "0",
        S: "3",
        T: "2",
        W: "1",
        I: "1",
        A: "1",
        Ld: "2"
      }
    ]
  }
};

// zrodla/owb/src/components/rules-index/rules-map.js
var WHFB_RULES_URL = "https://tow.whfb.app";
var RENEGADE_RULES_URL = "https://renegade-rules.old-world-builder.com";
var additionalOWBRules = {
  "throwing spears": { url: "weapons-of-war/throwing-spear" },
  halberds: { url: "weapons-of-war/halberd" },
  "additional hand weapons": {
    url: "weapons-of-war/two-hand-weapons-additional-hand-weapon"
  },
  "cavalry spears": { url: "weapons-of-war/cavalry-spear" },
  "repeater handguns": { url: "weapons-of-war/repeater-handgun" },
  "hand weapons": { url: "weapons-of-war/hand-weapon" },
  flails: { url: "weapons-of-war/flail" },
  "plague censers": { url: "weapons-of-war/plague-censer" },
  "great weapons": { url: "weapons-of-war/great-weapon" },
  whips: { url: "weapons-of-war/whip" },
  spears: { url: "weapons-of-war/spears" },
  "morning stars": { url: "weapons-of-war/morning-star" },
  blowpipes: { url: "weapons-of-war/blowpipe" },
  handguns: { url: "weapons-of-war/handgun" },
  lances: { url: "weapons-of-war/lance" },
  shortbows: { url: "weapons-of-war/shortbow" },
  "thrusting spears": { url: "weapons-of-war/thrusting-spear" },
  javelins: { url: "weapons-of-war/javelin" },
  longbows: { url: "weapons-of-war/longbow" },
  pistols: { url: "weapons-of-war/pistol" },
  "throwing axes": { url: "weapons-of-war/throwing-axe" },
  hellblades: { url: "weapons-of-war/hellblade" },
  "repeater pistols": { url: "weapons-of-war/repeater-pistol" },
  "blackbriar javelins": { url: "weapons-of-war/blackbriar-javelin" },
  drakeguns: { url: "weapons-of-war/drakegun" },
  "great hammers": { url: "weapons-of-war/great-hammer" },
  "brimstone guns": { url: "weapons-of-war/brimstone-gun" },
  clatterguns: { url: "weapons-of-war/clattergun" },
  crossbows: { url: "weapons-of-war/crossbow" },
  "throwing weapons": { url: "weapons-of-war/throwing-weapons" },
  slings: { url: "weapons-of-war/sling" },
  blunderbusses: { url: "weapons-of-war/blunderbuss" },
  "repeater handbows": { url: "weapons-of-war/repeater-handbow" },
  "repeater crossbows": { url: "weapons-of-war/repeater-crossbow" },
  "daemons of khorne": { url: "special-rules/daemon-of-khorne" },
  "daemons of tzeentch": { url: "special-rules/daemon-of-tzeentch" },
  "daemons of nurgle": { url: "special-rules/daemon-of-nurgle" },
  "daemons of slaanesh": { url: "special-rules/daemon-of-slaanesh" },
  "asrai spears": { url: "weapons-of-war/asrai-spear" },
  "asrai longbows": { url: "weapons-of-war/asrai-longbow" },
  general: { url: "characters/the-general-characters" },
  "moonfire shots": { url: "weapons-of-war/moonfire-shot" },
  "battle standard bearer": { url: "characters/the-battle-standard" },
  champions: { url: "command-groups/champions" },
  musician: { url: "command-groups/musicians" },
  "standard bearer": { url: "command-groups/standard-bearers" },
  wizard: { url: "magic/wizards" },
  "level 1 wizard": { url: "magic/levels-of-wizardry" },
  "level 2 wizard": { url: "magic/levels-of-wizardry" },
  "level 3 wizard": { url: "magic/levels-of-wizardry" },
  "level 4 wizard": { url: "magic/levels-of-wizardry" },
  "storm call warriors": {
    url: "special-rules/storm-call"
  },
  "doomseeker dwarfs": {
    url: "special-rules/doomseeker"
  },
  "armour piercing": {
    url: "the-shooting-phase/armour-piercing"
  },
  "nuln state troops empire": {
    url: "special-rules/nuln-state-troops"
  },
  "crown of horns beastmen": {
    url: "magic-item/crown-of-horns-beastmen"
  },
  "crown of horns cathay": {
    url: "weapons-of-war/crown-of-horns-grand-cathay"
  },
  "engine of the gods renegade": {
    url: "special-rules/engine-of-the-gods-renegade"
  },
  "crown of antlers beastmen": {
    url: "special-rules/crown-of-antlers"
  },
  "crown of antlers wood-elf-realms": {
    url: "magic-item/crown-of-antlers"
  },
  "heavy infantry": { url: "troop-types-in-detail/heavy-infantry" },
  "helblaster volley gun weapon": {
    url: "weapons-of-war/helblaster-volley-gun"
  },
  "helstorm rocket battery weapon": {
    url: "weapons-of-war/helstorm-rocket-battery"
  },
  "organ gun weapon": {
    url: "war-machines/organ-guns"
  },
  "screaming skull catapult weapon": {
    url: "weapons-of-war/screaming-skull-catapult"
  },
  "open-war": {
    url: "matched-play/open-war"
  },
  "grand-melee": {
    url: "matched-play/grand-melee"
  },
  "combined-arms": {
    url: "matched-play/combined-arms"
  },
  "grand-melee-combined-arms": {
    url: "warhammer-armies/army-composition-lists"
  },
  "battle-march": {
    url: "warhammer-armies/battle-march"
  },
  "dreadquake mortar weapon": {
    url: "weapons-of-war/dreadquake-mortar"
  },
  "the arch hierophant": {
    url: "battle-march/the-arch-hierophant"
  }
};
var synonyms = {
  "khemrian spearmen": "armies of khemri",
  "royal honour guard": "armies of rasetra",
  "zandrian charioteers": "armies of zandri",
  "royal archers": "armies of lybaras",
  "alabaster sentinels": "armies of quatar",
  "bhagaran cavalry": "armies of bhagar",
  "bhagaran horse archers": "armies of bhagar",
  "the witch": "suffer not...",
  "the revenant": "suffer not...",
  "the mutant": "suffer not...",
  "the daemon": "suffer not...",
  "spear of kurnous": "the spear of kurnous",
  warbows: "warbow",
  "ritual blades": "ritual blade",
  greatbows: "greatbow",
  "chracian great blades": "chracian great blade",
  "swords of hoeth": "sword of hoeth",
  "gromril great axes": "gromril great axe",
  "bows of avelorn": "bow of avelorn",
  "ceremonial halberds": "ceremonial halberd",
  "wolf hammers": "wolf hammer",
  shields: "shield",
  bellower: "bellowers & musicians",
  "revered guardian": "champions",
  "patrol leader": "champions",
  "sky leader": "champions",
  "great cannon": "cannon",
  "repeater bolt thrower": "bolt thrower",
  "bolt thrower": "bolt throwers",
  plagueswords: "plaguesword",
  "steam guns dwarfs": "steam gun dwarfs",
  "har ganeth greatswords": "har ganeth greatsword",
  "dread halberds": "dread halberd",
  fanatics: "fanatic",
  "nasty skulkers": "nasty skulker",
  "leadbelcher guns": "leadbelcher gun",
  "leadbelcher guns renegade": "leadbelcher gun renegade",
  "grimfrost weapons": "grimfrost weapon",
  "tiranoc chariots": "tiranoc chariot",
  "steam tank": "empire steam tank",
  halberds: "halberd",
  polearms: "polearm",
  "crane guns": "crane gun",
  gyrocopters: "gyrocopter",
  "scout gyrocopters": "scout gyrocopter",
  ironfists: "ironfist",
  "ironfists renegade": "ironfist renegade",
  "great throwing spear": "great throwing spears",
  "huge gobs": "huge gob",
  "marauder chieftain": "champions",
  "marauder horsemaster": "champions",
  "lion guard captain": "champions",
  "chracian captain": "champions",
  "jade officer": "champions",
  "jade lancer officer": "champions",
  boss: "champions",
  marksman: "champions",
  preceptor: "champions",
  seneschal: "champions",
  "skeleton champion": "champions",
  "inner circle preceptor": "champions",
  "doom wolf": "champions",
  "crypt haunter": "champions",
  "crypt ghast": "champions",
  "glade knight": "champions",
  kastellan: "champions",
  sharpshooter: "champions",
  hellwraith: "champions",
  crusher: "champions",
  "demigryph preceptor": "champions",
  "count's champion": "champions",
  vargoyle: "champions",
  lordling: "champions",
  reaver: "champions",
  hag: "champions",
  master: "champions",
  bloodshade: "champions",
  "tower master": "champions",
  "draich master": "champions",
  "wildwood warden": "champions",
  "first knight": "champions",
  "dread knight": "champions",
  bladesinger: "champions",
  "handmaiden of the thorn": "champions",
  "hell knight": "champions",
  plagueridden: "champions",
  "spawn leader": "champions",
  "iridescent horror": "champions",
  "ectoplasmic horror": "champions",
  heartseeker: "champions",
  alluress: "champions",
  "master moulder": "champions",
  sergeant: "champions",
  "veteran sergeant": "champions",
  bloodreaper: "champions",
  nymph: "champions",
  guardian: "champions",
  harbinger: "champions",
  "high sister": "champions",
  groinbiter: "champions",
  snarefinger: "champions",
  "high helm": "champions",
  bloodkine: "champions",
  "gouge-horn": "champions",
  "true-horn": "champions",
  "half-horn": "champions",
  gorehoof: "champions",
  shartak: "champions",
  "maneater captain": "champions",
  thunderfist: "champions",
  "keeper of the flame": "champions",
  nightleader: "champions",
  assassin: "champions",
  greyback: "champions",
  "sea master": "champions",
  "pack leader": "champions",
  "grail guardian": "champions",
  champion: "champions",
  gutlord: "champions",
  desperado: "champions",
  "wild hunter": "champions",
  "wind rider": "champions",
  esquire: "champions",
  elder: "champions",
  "lord's bowmen": "champions",
  "ol' deadeye": "champions",
  "royal champion": "champions",
  sentinel: "champions",
  yeoman: "champions",
  gallant: "champions",
  pyroclaster: "champions",
  villein: "champions",
  paragon: "champions",
  warden: "champions",
  "militia leader": "champions",
  ironbeard: "champions",
  "ripperdactyl champion": "champions",
  prospector: "champions",
  "eternal warden": "champions",
  ironwarden: "champions",
  "prophet of doom": "champions",
  overseer: "champions",
  deathmask: "champions",
  "plague deacon": "champions",
  fangleader: "champions",
  watchmaster: "champions",
  "foe-render": "champions",
  "splice-horn": "champions",
  clawleader: "champions",
  "master of arms": "champions",
  "master of arrows": "champions",
  "tomb captain": "champions",
  "master charioteer": "champions",
  "master of horse": "champions",
  kroxigors: "kroxigor",
  ancient: "champions",
  "venerable ancient": "champions",
  "necropolis captain": "champions",
  "royal clan veteran": "champions",
  "borri forkbeard": "champions",
  headtaker: "champions",
  "skin wolf jarl": "champions",
  "first sword": "champions",
  captain: "champions",
  officer: "champions",
  "veteran officer": "champions",
  commander: "champions",
  "shrine keeper": "champions",
  "veteran commander": "champions",
  "peasant elder": "champions",
  "skink brave": "champions",
  "veteran warrior": "champions",
  "ba'hal": "champions",
  "boar chariot": "orc boar chariot",
  "wolf chariot": "goblin wolf chariot",
  fireglaives: "fireglaive",
  "warplock jezzails": "warplock jezzails",
  "warplock jezzails skaven": "warplock jezzail",
  "scourgerunner chariots": "scourgerunner chariot",
  "bloodwrack shrines": "bloodwrack shrine",
  "bloodwrack medusas": "bloodwrack medusa",
  "snotling pump wagons": "snotling pump wagon",
  "goblin wolf chariots": "goblin wolf chariot",
  "expeditionary marksman": "expeditionary marksmen",
  "braces of pistols": "brace of pistols",
  "troll magic": "lore of troll magic",
  "empire knights panther": "empire knights",
  "empire knights of the white wolf": "empire knights",
  "empire knights of the fiery heart": "empire knights",
  "empire knights of the blazing sun": "empire knights",
  "empire knights of morr": "empire knights",
  "inner circle knights panther": "inner circle knights",
  "inner circle knights of the white wolf": "inner circle knights",
  "inner circle knights of the fiery heart": "inner circle knights",
  "inner circle knights of the blazing sun": "inner circle knights",
  "inner circle knights of morr": "inner circle knights",
  "demigryph knights panther": "demigryph knights",
  "demigryph knights of the white wolf": "demigryph knights",
  "demigryph knights of the fiery heart": "demigryph knights",
  "demigryph knights of the blazing sun": "demigryph knights",
  "demigryph knights of morr": "demigryph knights",
  "ogre pistols": "ogre pistol",
  "light cannons": "light cannon",
  "bigger choppier axe": "bigger, choppier axe",
  orion: "orion, the king in the woods",
  araloth: "araloth, lord of talsyn",
  kralmaw: "kralmaw, the prophet of ruin",
  ghorros: "ghorros warhoof",
  "primal magic": "lore of primal magic",
  "a tingle in the air": "herdstones",
  "dark sorcery": "herdstones",
  "fearsome edifice": "herdstones",
  "bestial fury beastmen": "herdstones",
  "cathayan lances": "cathayan lance",
  "sky lantern crane guns": "sky lantern crane gun",
  "iron hail guns": "iron hail gun",
  warhorses: "warhorse",
  "barded warhorses": "barded warhorse",
  "chaos furies of tzeentch": "chaos furies",
  "chaos furies of nurgle": "chaos furies",
  "chaos furies of slaanesh": "chaos furies",
  "chaos furies of khorne": "chaos furies",
  shadowlands: "lore of the shadowlands",
  "celestial dragon guard": "supreme matriarch of nan-gau",
  "long spears": "long spear"
};
var renegadeRules = Object.fromEntries(
  Object.entries(renegade_rules_export_default).map(([name, rule]) => [
    name,
    { ...rules_index_export_default[name], ...rule }
  ])
);
var rulesMap = {
  ...rules_index_export_default,
  ...additionalOWBRules,
  ...renegadeRules
};
var getRenegadeRuleData = (path, exportData) => ({
  ...exportData,
  url: `${RENEGADE_RULES_URL}/${path}?minimal=true&theme=light`
});
var armyCompositionPages = {
  "renegade-crowns": `${WHFB_RULES_URL}/warhammer-armies/renegade-crowns`,
  "empire-of-man": `${WHFB_RULES_URL}/warhammer-armies/empire-of-man-army-list`,
  "city-state-of-nuln": `${WHFB_RULES_URL}/warhammer-armies/city-state-of-nuln`,
  "knightly-order-panther": `${WHFB_RULES_URL}/warhammer-armies/knightly-order`,
  "knightly-order-white-wolf": `${WHFB_RULES_URL}/warhammer-armies/knightly-order`,
  "knightly-order-blazing-sun": `${WHFB_RULES_URL}/warhammer-armies/knightly-order`,
  "knightly-order-morr": `${WHFB_RULES_URL}/warhammer-armies/knightly-order`,
  "knightly-order-fiery-heart": `${WHFB_RULES_URL}/warhammer-armies/knightly-order`,
  "witchfinders-crusade-bm": `${WHFB_RULES_URL}/warhammer-armies/witchfinders-crusade`,
  "orc-and-goblin-tribes": `${WHFB_RULES_URL}/warhammer-armies/orc-and-goblin-tribes-army-list`,
  "nomadic-waaagh": `${WHFB_RULES_URL}/warhammer-armies/nomadic-waaagh`,
  "troll-horde": `${WHFB_RULES_URL}/warhammer-armies/troll-horde`,
  "black-orc-brawlerz-bm": `${WHFB_RULES_URL}/warhammer-armies/black-orc-brawlerz`,
  "dwarfen-mountain-holds": `${WHFB_RULES_URL}/warhammer-armies/dwarfen-mountain-holds-army-list`,
  "royal-clan": `${WHFB_RULES_URL}/warhammer-armies/royal-clans`,
  "expeditionary-force": `${WHFB_RULES_URL}/warhammer-armies/expeditionary-force`,
  "slayer-host": `${WHFB_RULES_URL}/warhammer-armies/slayer-host`,
  "guardians-of-the-underway-bm": `${WHFB_RULES_URL}/warhammer-armies/guardians-of-the-underway`,
  "warriors-of-chaos": `${WHFB_RULES_URL}/warhammer-armies/warriors-of-chaos-army-list`,
  "wolves-of-the-sea": `${WHFB_RULES_URL}/warhammer-armies/wolves-of-the-sea`,
  "heralds-of-darkness": `${WHFB_RULES_URL}/warhammer-armies/heralds-of-darkness`,
  "hordes-of-chaos": `${WHFB_RULES_URL}/warhammer-armies/hordes-of-chaos`,
  "ruinous-cults-bm": `${WHFB_RULES_URL}/warhammer-armies/ruinous-cults`,
  "kingdom-of-bretonnia": `${WHFB_RULES_URL}/warhammer-armies/kingdom-of-bretonnia-army-list`,
  "errantry-crusades": `${WHFB_RULES_URL}/warhammer-armies/errantry-crusade`,
  "bretonnian-exiles": `${WHFB_RULES_URL}/warhammer-armies/bretonnian-exiles`,
  "questing-host": `${WHFB_RULES_URL}/warhammer-armies/questing-host`,
  "beastmen-brayherds": `${WHFB_RULES_URL}/warhammer-armies/beastmen-brayherds-army-list`,
  "minotaur-blood-herd": `${WHFB_RULES_URL}/warhammer-armies/minotaur-blood-herd`,
  "wild-herd": `${WHFB_RULES_URL}/warhammer-armies/wild-herd`,
  "centigor-warherds-bm": `${WHFB_RULES_URL}/warhammer-armies/centigor-warherds`,
  "wood-elf-realms": `${WHFB_RULES_URL}/warhammer-armies/wood-elf-realms-army-list`,
  "orions-wild-hunt": `${WHFB_RULES_URL}/warhammer-armies/orions-wild-hunt`,
  "host-of-talsyn": `${WHFB_RULES_URL}/warhammer-armies/host-of-talsyn`,
  "spirits-of-the-forest": `${WHFB_RULES_URL}/warhammer-armies/spirits-of-the-forest`,
  "kinbands-of-fyr-darric-bm": `${WHFB_RULES_URL}/warhammer-armies/kinbands-of-fyr-darric`,
  "tomb-kings-of-khemri": `${WHFB_RULES_URL}/warhammer-armies/tomb-kings-of-khemri-army-list`,
  "nehekharan-royal-hosts": `${WHFB_RULES_URL}/warhammer-armies/nehekharan-royal-host`,
  "mortuary-cults": `${WHFB_RULES_URL}/warhammer-armies/mortuary-cult`,
  "barrow-kingdoms": `${WHFB_RULES_URL}/warhammer-armies/barrow-kingdoms`,
  "high-elf-realms": `${WHFB_RULES_URL}/warhammer-armies/high-elf-realms-army-list`,
  "the-chracian-warhost": `${WHFB_RULES_URL}/warhammer-armies/the-chracian-warhost`,
  "sea-guard-garrison": `${WHFB_RULES_URL}/warhammer-armies/sea-guard-garrison`,
  "dark-elves": `${WHFB_RULES_URL}/warhammer-armies/dark-elves-legacy-army-list`,
  "de-renegade": `${RENEGADE_RULES_URL}/army/dark-elves-renegade`,
  skaven: `${WHFB_RULES_URL}/warhammer-armies/skaven-legacy-army-list`,
  "sk-renegade": `${RENEGADE_RULES_URL}/army/skaven-renegade`,
  "vampire-counts": `${WHFB_RULES_URL}/warhammer-armies/vampire-counts-legacy-army-list`,
  "vc-renegade": `${RENEGADE_RULES_URL}/army/vampire-counts-renegade`,
  "daemons-of-chaos": `${WHFB_RULES_URL}/warhammer-armies/daemons-of-chaos-legacy-army-list`,
  "doc-renegade": `${RENEGADE_RULES_URL}/army/daemons-of-chaos-renegade`,
  "ogre-kingdoms": `${WHFB_RULES_URL}/warhammer-armies/ogre-kingdoms-legacy-army-list`,
  "ok-renegade": `${RENEGADE_RULES_URL}/army/ogre-kingdoms-renegade`,
  lizardmen: `${WHFB_RULES_URL}/warhammer-armies/lizardmen-legacy-army-list`,
  "lm-renegade": `${RENEGADE_RULES_URL}/army/lizardmen-renegade`,
  "chaos-dwarfs": `${WHFB_RULES_URL}/warhammer-armies/chaos-dwarfs-legacy-army-list`,
  "cd-renegade": `${RENEGADE_RULES_URL}/army/chaos-dwarfs-renegade`,
  "grand-cathay": `${WHFB_RULES_URL}/warhammer-armies/grand-cathay-army-list`,
  "jade-fleet": `${WHFB_RULES_URL}/warhammer-armies/jade-fleet`,
  "warriors-of-wind-and-field": `${WHFB_RULES_URL}/warhammer-armies/warriors-of-wind-and-field`
};
var ARMY_COMPOSITION_PREFIX = "army-composition:";
var getArmyCompositionRuleName = (armyComposition) => `${ARMY_COMPOSITION_PREFIX}${armyComposition}`;
var getRuleData = (name = "", armyComposition) => {
  if (name.startsWith(ARMY_COMPOSITION_PREFIX)) {
    const url = armyCompositionPages[name.slice(ARMY_COMPOSITION_PREFIX.length)];
    if (!url) {
      return void 0;
    }
    return {
      url: url.startsWith(RENEGADE_RULES_URL) ? `${url}?minimal=true&theme=light` : `${url}?minimal=true&utm_source=owb&utm_medium=referral`
    };
  }
  const isRenegadeList = armyComposition?.endsWith("-renegade");
  if (isRenegadeList && name.toLowerCase().includes("renegade")) {
    const normalizedName2 = normalizeRuleName(name);
    const renegadePath = renegade_rules_map_default.rules[normalizedName2];
    return renegadePath ? getRenegadeRuleData(
      renegadePath,
      rulesMap[normalizedName2] || rulesMap[synonyms[normalizedName2]]
    ) : void 0;
  }
  if (isRenegadeList) {
    const baseName = normalizeRuleName(name.replace(/ *\{[^}]*\}/g, ""));
    const armyRules = renegade_rules_map_default.armies[armyComposition] || {};
    const renegadePath = armyRules[baseName] || armyRules[synonyms[baseName]];
    if (renegadePath) {
      return getRenegadeRuleData(
        renegadePath,
        rulesMap[baseName] || rulesMap[synonyms[baseName]]
      );
    }
  }
  const normalizedName = normalizeRuleName(name.replace(/ *\{renegade\}/g, ""));
  const ruleData = rulesMap[normalizedName] || rulesMap[synonyms[normalizedName]];
  return ruleData?.url ? {
    ...ruleData,
    url: `${WHFB_RULES_URL}/${ruleData.url}?minimal=true&utm_source=owb&utm_medium=referral`
  } : void 0;
};

// zrodla/owb/src/assets/lores-of-magic-with-spells.json
var lores_of_magic_with_spells_default = {
  "battle-magic": {
    hammerhand: {
      index: "signature"
    },
    fireball: {
      index: "1"
    },
    "curse of arrow attraction": {
      index: "2"
    },
    "pillar of fire": {
      index: "3"
    },
    "arcane urgency": {
      index: "4"
    },
    "oaken shield": {
      index: "5"
    },
    "curse of cowardly flight": {
      index: "6"
    }
  },
  daemonology: {
    "the summoning": {
      index: "signature"
    },
    "steed of shadows": {
      index: "1"
    },
    "gathering darkness": {
      index: "2"
    },
    "daemonic familiars": {
      index: "3"
    },
    "daemonic vessel": {
      index: "4"
    },
    "vortex of chaos": {
      index: "5"
    },
    "daemonic vigour": {
      index: "6"
    }
  },
  "dark-magic": {
    doombolt: {
      index: "signature"
    },
    "word of pain": {
      index: "1"
    },
    "stream of corruption": {
      index: "2"
    },
    "infernal gateway": {
      index: "3"
    },
    phantasmagoria: {
      index: "4"
    },
    "battle lust": {
      index: "5"
    },
    "soul eater": {
      index: "6"
    }
  },
  elementalism: {
    "storm call": {
      index: "signature"
    },
    "flaming sword": {
      index: "1"
    },
    "plague of rust": {
      index: "2"
    },
    "summon elemental spirit": {
      index: "3"
    },
    "earthen ramparts": {
      index: "4"
    },
    "wind blast": {
      index: "5"
    },
    "travel mystical pathway": {
      index: "6"
    }
  },
  "high-magic": {
    "drain magic": {
      index: "signature"
    },
    "walk between worlds": {
      index: "1"
    },
    "fiery convocation": {
      index: "2"
    },
    tempest: {
      index: "3"
    },
    "corporeal unmaking": {
      index: "4"
    },
    "fury of khaine": {
      index: "5"
    },
    "shield of saphery": {
      index: "6"
    }
  },
  illusion: {
    "glittering robe": {
      index: "signature"
    },
    "mind razor": {
      index: "1"
    },
    "shimmering dragon": {
      index: "2"
    },
    "column of crystal": {
      index: "3"
    },
    "confounding convocation": {
      index: "4"
    },
    "spectral doppelganger": {
      index: "5"
    },
    "miasmic mirage": {
      index: "6"
    }
  },
  necromancy: {
    "the dwellers below": {
      index: "signature"
    },
    "deathly cabal": {
      index: "1"
    },
    "unquiet spirits": {
      index: "2"
    },
    "spiritual vortex": {
      index: "3"
    },
    "curse of years": {
      index: "4"
    },
    "spectral steed": {
      index: "5"
    },
    "spirit leech": {
      index: "6"
    }
  },
  "waaagh-magic": {
    "fist of gork (or mork)": {
      index: "signature"
    },
    "vindictive glare": {
      index: "1"
    },
    "hand of mork (or gork)": {
      index: "2"
    },
    "bad moon rizin'": {
      index: "3"
    },
    "evil sun shinin'": {
      index: "4"
    },
    "'ere we go!": {
      index: "5"
    },
    "foot of gork (or mork)": {
      index: "6"
    }
  },
  "troll-magic": {
    "big smartz": {
      index: "signature"
    },
    "acidic bile": {
      index: "1"
    },
    "troll brainz": {
      index: "2"
    },
    "ravenous recourse": {
      index: "3"
    },
    "foetid whirlpool": {
      index: "4"
    },
    "torrent of filth": {
      index: "5"
    },
    "rapid regeneration": {
      index: "6"
    }
  },
  "lore-of-athel-loren": {
    "tree singing": {
      index: "signature"
    },
    "forest walker": {
      index: "signature"
    },
    "flock of doom wood elves": {
      index: "signature"
    }
  },
  "lore-of-beasts": {
    viletide: {
      index: "signature"
    },
    devolve: {
      index: "signature"
    },
    "mantle of ghorok": {
      index: "signature"
    }
  },
  "lore-of-chaos": {
    "winds of chaos": {
      index: "signature",
      "mark-of-chaos": "chaos-undivided"
    },
    acquiescence: {
      index: "signature",
      "mark-of-chaos": "slaanesh"
    },
    "fleshy abundance": {
      index: "signature",
      "mark-of-chaos": "nurgle"
    },
    "blue fire": {
      index: "signature",
      "mark-of-chaos": "tzeentch"
    }
  },
  "lore-of-daemons": {
    "plague wind": {
      index: "signature"
    },
    "cacophonic hymn": {
      index: "signature"
    },
    "pink fire": {
      index: "signature"
    },
    "gift of mutation": {
      index: "signature"
    }
  },
  "lore-of-gork": {
    "brain bursta": {
      index: "signature"
    },
    "gaze of gork": {
      index: "signature"
    }
  },
  "lore-of-hashut": {
    "curse of hashut": {
      index: "signature"
    },
    "storm of ash": {
      index: "signature"
    },
    "flames of hashut": {
      index: "signature"
    }
  },
  "lore-of-lustria": {
    apotheosis: {
      index: "signature"
    },
    monsoon: {
      index: "signature"
    }
  },
  "lore-of-naggaroth": {
    "cursing word": {
      index: "signature"
    },
    "black horror": {
      index: "signature"
    }
  },
  "lore-of-naggaroth-renegade": {
    "cursing word": {
      index: "signature"
    },
    "black horror": {
      index: "signature"
    }
  },
  "lore-of-mork": {
    "mork’s curse": {
      index: "signature"
    },
    "itchy nuisance": {
      index: "signature"
    }
  },
  "lore-of-nehekhara": {
    "djaf's incantation of cursed blades": {
      index: "signature"
    },
    "khsar's incantation of the desert wind": {
      index: "signature"
    },
    "usekhp's incantation of desiccation": {
      index: "signature"
    }
  },
  "lore-of-saphery": {
    "hand of khaine": {
      index: "signature"
    },
    "courage of aenarion": {
      index: "signature"
    },
    "vaul's unmaking": {
      index: "signature"
    }
  },
  "lore-of-the-great-maw": {
    toothcracker: {
      index: "signature"
    },
    trollguts: {
      index: "signature"
    }
  },
  "lore-of-the-horned-rat": {
    skitterleap: {
      index: "signature"
    },
    "warp lightning": {
      index: "signature"
    },
    "cloud of corruption": {
      index: "signature"
    }
  },
  "lore-of-the-lady": {
    "the lady's gift": {
      index: "signature"
    },
    "burning gaze": {
      index: "signature"
    },
    "the lady's wrath": {
      index: "signature"
    }
  },
  "lore-of-undeath": {
    "vanhal's danse macabre": {
      index: "signature"
    },
    "hellish vigour": {
      index: "signature"
    },
    "raise dead": {
      index: "signature"
    }
  },
  "lore-of-the-wilds": {
    "swirling-mists": {
      index: "signature"
    },
    "fury of athel loren": {
      index: "1"
    },
    "ariel's blessing": {
      index: "2"
    },
    "spiteful torrent": {
      index: "3"
    },
    "durthu's wrath": {
      index: "4"
    },
    "hidden pathways": {
      index: "5"
    },
    "sapping blight": {
      index: "6"
    }
  },
  "primal-magic": {
    "primordial gloom": {
      index: "signature"
    },
    "call of the wild": {
      index: "1"
    },
    "in the gloaming wildwood": {
      index: "2"
    },
    "flock of doom beastmen": {
      index: "3"
    },
    "fury of the beast": {
      index: "4"
    },
    strangleroot: {
      index: "5"
    },
    "'neath the shaden wodespan": {
      index: "6"
    }
  },
  "lore-of-yang": {
    "constellation of the dragon": {
      index: "signature"
    },
    "great bastion": {
      index: "signature"
    },
    "might of heaven & earth": {
      index: "signature"
    }
  },
  "lore-of-yin": {
    "spirits of wind & shadow": {
      index: "signature"
    },
    "accursed mirror": {
      index: "signature"
    },
    "ancestral warriors": {
      index: "signature"
    }
  },
  "miao-ying": {
    "the storm dragons fury": {
      index: "signature"
    }
  },
  shadowlands: {
    "maelstrom-of-chaos": {
      index: "signature"
    },
    "blackened-bolts": {
      index: "1"
    },
    "veil-of-gloom": {
      index: "2"
    },
    "vortex-of-darkness": {
      index: "3"
    },
    "shadowed-assailants": {
      index: "4"
    },
    "crawling-mists": {
      index: "5"
    },
    "chains-of-darkness": {
      index: "6"
    }
  }
};

// zrodla/owb/src/utils/unit.jsx
var getUnitRuleData = (unitName) => {
  const normalizedRuleName = normalizeRuleName(unitName);
  const synonym = synonyms[normalizedRuleName];
  return rulesMap[synonym || normalizedRuleName];
};
var getUnitLeadership = ({ unit, list }) => {
  const unitName = unit.name_en.includes("renegade") && list.armyComposition?.includes("renegade") ? unit.name_en : unit.name_en.replace(" {renegade}", "");
  const ruleData = getUnitRuleData(unitName);
  const includesCommandOptionIncreasingLeadership = unit.command.find(
    (command) => command.name_en === "The Might of Miragliano" && command.active || command.name_en === "The Noble Outlaw" && command.active
  );
  let leadership = 0;
  if (!ruleData) {
    return false;
  }
  leadership = ruleData.stats?.length ? ruleData.stats.reduce(
    (previousValue, statLine) => (parseInt(statLine.Ld) || 0) > previousValue ? parseInt(statLine.Ld) : previousValue,
    0
  ) : 0;
  if (leadership && includesCommandOptionIncreasingLeadership) {
    leadership += 1;
  }
  return leadership;
};
var getAllOptions = ({
  mounts,
  equipment,
  armor,
  options,
  command,
  items,
  detachments,
  activeLore,
  lores: unitLores,
  armyComposition: unitArmyComposition
}, {
  removeFactionName = true,
  noMagic,
  language: overrideLanguage,
  pageNumbers,
  armyComposition,
  compositionRule,
  dynasty
} = {}) => {
  const language = overrideLanguage || localStorage.getItem("lang");
  const detachmentActive = options?.length > 0 && Boolean(
    options.find(
      (option) => option.name_en === "Detachment" && option.active
    )
  );
  const lores = unitArmyComposition?.[armyComposition]?.lores || unitLores;
  const allCommand = [];
  const allMounts = [];
  const allOptions = [];
  if (command && !detachmentActive) {
    command.forEach(({ active, magic, name_en, options: options2, ...entry }) => {
      if (active) {
        let commandEntry = entry[`name_${language}`] || name_en;
        const selectedOptions = [];
        if (options2 && options2.length > 0) {
          options2.forEach((option) => {
            if ((option.active || option.alwaysActive) && optionIsAvailable(option, armyComposition, compositionRule, dynasty)) {
              selectedOptions.push(option.name_en);
            }
          });
        }
        if (magic && magic?.selected?.length && !noMagic) {
          magic.selected.forEach((selectedItem) => {
            selectedOptions.push(
              selectedItem.amount > 1 ? `${selectedItem.amount}x ` + selectedItem[`name_${language}`] || selectedItem.name_en : selectedItem[`name_${language}`] || selectedItem.name_en
            );
          });
        }
        if (selectedOptions.length) {
          commandEntry += ` [${selectedOptions.join(" + ")}]`;
        }
        allCommand.push(commandEntry);
      }
    });
  }
  const allEquipment = equipment ? equipment.filter(
    ({
      active,
      equippedDefault,
      requiredMagicItem,
      armyComposition: optionArmyComposition
    }) => active && !requiredMagicItem && (optionArmyComposition === armyComposition || !optionArmyComposition) || equippedDefault && !requiredMagicItem && (optionArmyComposition === armyComposition || !optionArmyComposition) || active && requiredMagicItem && (optionArmyComposition === armyComposition || !optionArmyComposition) && unitHasItem({ items }, requiredMagicItem)
  ).map(({ name_en, ...item }) => item[`name_${language}`] || name_en) : [];
  const allArmor = armor ? armor.filter(
    ({
      active,
      equippedDefault,
      requiredMagicItem,
      armyComposition: optionArmyComposition
    }) => active && !requiredMagicItem && (optionArmyComposition === armyComposition || !optionArmyComposition) || equippedDefault && !requiredMagicItem && (optionArmyComposition === armyComposition || !optionArmyComposition) || active && requiredMagicItem && (optionArmyComposition === armyComposition || !optionArmyComposition) && unitHasItem({ items }, requiredMagicItem)
  ).map(({ name_en, ...item }) => item[`name_${language}`] || name_en) : [];
  if (options) {
    options.forEach(
      ({
        active,
        alwaysActive,
        armyComposition: optionArmyComposition,
        name_en,
        options: subOptions,
        stackableCount,
        requiredMagicItem,
        ...entry
      }) => {
        if ((alwaysActive || active && !requiredMagicItem || active && requiredMagicItem && unitHasItem({ items }, requiredMagicItem)) && optionIsAvailable({ armyComposition: optionArmyComposition, ...entry }, armyComposition, compositionRule, dynasty)) {
          let optionEntry = entry[`name_${language}`] || name_en;
          const selectedOptions = [];
          if (subOptions && subOptions.length > 0) {
            subOptions.forEach((option) => {
              if (option.active) {
                selectedOptions.push(option.name_en);
              }
            });
          }
          if (selectedOptions.length) {
            optionEntry += ` [${selectedOptions.join(" + ")}]`;
          }
          allOptions.push(optionEntry);
        } else if (stackableCount > 0) {
          allOptions.push(
            `${stackableCount}x ${entry[`name_${language}`] || name_en}`
          );
        }
      }
    );
  }
  if (mounts) {
    mounts.filter(
      ({ active, equippedDefault, requiredMagicItem }) => active && !requiredMagicItem || equippedDefault && !requiredMagicItem || active && requiredMagicItem && unitHasItem({ items }, requiredMagicItem)
    ).forEach(({ active, name_en, options: options2, ...entry }) => {
      if (active) {
        let mountEntry = entry[`name_${language}`] || name_en;
        const selectedOptions = [];
        if (options2 && options2.length > 0) {
          options2.forEach((option) => {
            if (option.active) {
              selectedOptions.push(option.name_en);
            }
          });
        }
        if (selectedOptions.length) {
          mountEntry += ` [${selectedOptions.join(" + ")}]`;
        }
        allMounts.push(mountEntry);
      }
    });
  }
  const allItems = [];
  if (items?.length) {
    items.forEach((item) => {
      (item.selected || []).forEach((selectedItem) => {
        allItems.push(
          selectedItem.amount > 1 ? `${selectedItem.amount}x ` + (selectedItem[`name_${language}`] || selectedItem.name_en) : selectedItem[`name_${language}`] || selectedItem.name_en
        );
      });
    });
  }
  const allDetachments = detachments ? detachments.filter(({ strength }) => strength > 0).map(({ name_en, strength, equipment: equipment2, armor: armor2, options: options2, ...item }) => {
    let equipmentSelection = [];
    if (equipment2 && equipment2.length) {
      equipment2.forEach((option) => {
        if (option.stackable && option.stackableCount > 0) {
          equipmentSelection.push(
            `${option.stackableCount}x ${option[`name_${language}`]}` || option.name_en
          );
        } else {
          (option.active || option.equippedDefault) && equipmentSelection.push(
            `${option[`name_${language}`]}` || option.name_en
          );
        }
      });
    }
    if (armor2 && armor2.length) {
      armor2.forEach((option) => {
        option.active && equipmentSelection.push(
          `${option[`name_${language}`]}` || option.name_en
        );
      });
    }
    if (options2 && options2.length) {
      options2.forEach((option) => {
        option.active && equipmentSelection.push(
          `${option[`name_${language}`]}` || option.name_en
        );
      });
    }
    return `${strength}x ${item[`name_${language}`] || name_en}${equipmentSelection.length ? ` [${equipmentSelection.map((option) => option.replace(", ", " + ")).join(" + ")}]` : ""}`;
  }) : [];
  const lore = [];
  if (isWizard({ options, command, mounts })) {
    if (activeLore && nameMap[activeLore].name_en !== "None") {
      lore.push(
        nameMap[activeLore][`name_${language}`] || nameMap[activeLore].name_en
      );
    } else if (lores?.length && nameMap[lores[0]].name_en !== "None") {
      lore.push(
        nameMap[lores[0]][`name_${language}`] || nameMap[lores[0]].name_en
      );
    }
  }
  let allOptionsArray = [
    ...allEquipment,
    ...allArmor,
    ...allOptions,
    ...allCommand,
    ...allMounts,
    ...!noMagic ? allItems : [],
    ...allDetachments,
    ...lore
  ];
  if (pageNumbers) {
    allOptionsArray = allOptionsArray.map((option) => {
      const page = getPage(option);
      if (page) {
        return `${option} [${page}]`;
      }
      return option;
    });
  }
  let allOptionsString = allOptionsArray.join(", ").replace(/\*/g, "");
  if (removeFactionName) {
    allOptionsString = allOptionsString.replace(/ *\{[^}]*\}/g, "");
  }
  if (allOptionsString) {
    return allOptionsString;
  }
  return null;
};
var getPage = (name) => {
  const page = getUnitRuleData(name)?.page || "";
  return page.replace(/,/g, "");
};
var getStats = (unit, armyComposition) => {
  const normalizedName = unit.name_en.includes("renegade") && armyComposition?.includes("renegade") ? normalizeRuleName(unit.name_en) : normalizeRuleName(unit.name_en.replace(" {renegade}", ""));
  const synonym = synonyms[normalizedName];
  const stats = rulesMap[synonym || normalizedName]?.stats || [];
  const activeMount = unit.mounts ? unit.mounts.find((mount) => mount.active) : null;
  const mountStats = getUnitRuleData(activeMount?.name_en || "")?.stats || [];
  const detachments = unit.detachments || [];
  const detachmentStats = [];
  detachments.forEach((detachment) => {
    const normalizedDetachment = normalizeRuleName(detachment?.name_en || "");
    const detachmentSynonym = synonyms[normalizedDetachment];
    detachmentStats.push(
      ...rulesMap[detachmentSynonym || normalizedDetachment]?.stats || []
    );
  });
  return [...stats, ...mountStats, ...detachmentStats];
};
var getUnitName = ({ unit, language }) => {
  return (unit.name || unit[`name_${language}`] || unit.name_en).replace(
    / *\{[^)]*\}/g,
    ""
  );
};
var getUnitSpecialRules = ({ unit, armyComposition, dynasty }) => {
  const specialRules = unit.armyComposition?.[armyComposition]?.specialRules || unit.specialRules;
  const dynastyRules2 = unit.army ? void 0 : unit.dynasty?.[dynasty]?.specialRules;
  const hasRequiredMount = !dynastyRules2?.requiresMount || unit.mounts?.some(
    (mount) => mount.active && dynastyRules2.requiresMount.includes(mount.name_en)
  );
  const additionalRules = [
    ...dynastyRules2 && hasRequiredMount ? [dynastyRules2] : [],
    ...(unit.options || []).filter((option) => option.active && option.specialRules).map((option) => option.specialRules)
  ];
  if (!specialRules?.name_en || additionalRules.length === 0) {
    return specialRules;
  }
  return additionalRules.reduce((result, { replaces, ...rules2 }) => {
    const replacedIndex = result.name_en.split(", ").indexOf(replaces);
    return Object.fromEntries(
      Object.entries(result).map(([key, value]) => {
        const names = (value || result.name_en).split(", ");
        const newNames = rules2[key] || rules2.name_en;
        if (replacedIndex >= 0) {
          names[replacedIndex] = newNames;
        } else {
          names.push(newNames);
        }
        return [key, names.join(", ")];
      })
    );
  }, specialRules);
};
var getUnitNotes = ({
  unit,
  armyComposition,
  compositionRule,
  dynasty,
  language
}) => {
  const composition = unit.armyComposition?.[armyComposition];
  const compositionRuleNotes = composition?.compositionRule?.[compositionRule]?.notes;
  const notes = compositionRuleNotes ? [compositionRuleNotes] : [composition?.notes || unit.notes, unit.dynasty?.[dynasty]?.notes];
  return notes.map((note) => note?.[`name_${language}`] || note?.name_en).filter(Boolean).join(", ");
};
var findOption = (options, testFunc, onlyFollowActiveOptions = true) => {
  if (Array.isArray(options)) {
    for (const option of options) {
      const foundOption = findOption(option, testFunc, onlyFollowActiveOptions);
      if (foundOption) {
        return foundOption;
      }
    }
  } else if (testFunc(options)) {
    return options;
  } else if ((!onlyFollowActiveOptions || options.active) && options.options) {
    return findOption(options.options, testFunc, onlyFollowActiveOptions);
  }
  return void 0;
};
var findAllOptions = (options, testFunc, onlyFollowActiveOptions = true) => {
  const foundOptions = [];
  if (Array.isArray(options)) {
    for (const option of options) {
      foundOptions.push(
        ...findAllOptions(option, testFunc, onlyFollowActiveOptions)
      );
    }
  } else if (options) {
    if (testFunc(options)) {
      foundOptions.push(options);
    }
    if ((!onlyFollowActiveOptions || options.active) && options.options) {
      foundOptions.push(
        ...findAllOptions(options.options, testFunc, onlyFollowActiveOptions)
      );
    }
  }
  return foundOptions;
};
var unitHasItem = (unit, itemName) => {
  if (unit.items) {
    for (const itemCategory of unit.items) {
      if (itemCategory.selected && itemCategory.selected.find(
        ({ name_en }) => name_en.toLowerCase() === itemName.toLowerCase()
      )) {
        return true;
      }
    }
  }
  if (unit.command) {
    for (const commandOption of unit.command) {
      if (commandOption.magic?.selected?.find(
        ({ name_en }) => name_en.toLowerCase() === itemName.toLowerCase()
      )) {
        return true;
      }
    }
  }
  return false;
};
var isWizard = (unitToCheck) => {
  const unit = {
    ...unitToCheck,
    options: unitToCheck.options || []
  };
  return optionsHaveActiveWizard(unit) || hasActiveWizardOption(unitToCheck.command) || hasActiveWizardOption(unitToCheck.mounts);
};
var optionsHaveActiveWizard = (optionHolder) => {
  return Boolean(
    findOption(
      optionHolder.options,
      ({ name_en, active }) => active && name_en.toLowerCase().includes("wizard")
    )
  );
};
var hasActiveWizardOption = (optionHoldersList) => {
  const allOptionsForActiveHolders = {
    ...optionHoldersList,
    options: optionHoldersList && optionHoldersList.length ? optionHoldersList.filter((optionHolder) => optionHolder.active).filter((activeOptionHolder) => activeOptionHolder.options).flatMap(
      (activeOptionHolderWithOptions) => activeOptionHolderWithOptions.options
    ) : []
  };
  return optionsHaveActiveWizard(allOptionsForActiveHolders);
};
var getUnitLoresWithSpells = (unit, armyComposition) => {
  const specialRuleLores = (unit?.specialRules?.name_en || "").split(", ").filter((rule) => /^Lore of/.test(rule)).reduce((result, rule) => {
    const loreId = rule.toLowerCase().replace(/ /g, "-").replace("-{renegade}", "");
    if (loreId === "lore-of-chaos") {
      const markOfChaosOption = findOption(
        unit.options,
        ({ active, name_en }) => active && /^Mark of (Chaos Undivided|Nurgle|Khorne|Slaanesh|Tzeentch)/.test(
          name_en
        )
      );
      const markOfChaos = markOfChaosOption ? markOfChaosOption.name_en.slice(8).toLowerCase().replace(/ /g, "-") : "chaos-undivided";
      if (markOfChaos === "khorne") {
        return result;
      }
      const loreOfChaosSpell = Object.entries(
        lores_of_magic_with_spells_default[loreId]
      ).find(
        ([spellId, spellData]) => spellData["mark-of-chaos"] === markOfChaos
      );
      return {
        ...result,
        [loreId]: {
          [loreOfChaosSpell[0]]: loreOfChaosSpell[1]
        }
      };
    }
    const renegadeLore = rule.includes("{renegade}") && lores_of_magic_with_spells_default[`${loreId}-renegade`];
    return {
      ...result,
      [loreId]: renegadeLore || lores_of_magic_with_spells_default[loreId]
    };
  }, {});
  if (unit.id.includes("miao-ying")) {
    specialRuleLores["miao-ying"] = lores_of_magic_with_spells_default["miao-ying"];
  }
  let optionsLore = findOption(
    unit.options,
    ({ active, name_en }) => active && /Lore of Yang|Lore of Yin/.test(name_en)
  );
  if (optionsLore) {
    const loreId = optionsLore.name_en.toLowerCase().replace(/ /g, "-");
    specialRuleLores[loreId] = lores_of_magic_with_spells_default[loreId];
  }
  const unitLores = unit.armyComposition ? unit.armyComposition[armyComposition]?.lores ? unit.armyComposition[armyComposition].lores : unit.lores || [] : unit.lores || [];
  const selectedLores = unitHasItem(unit, "Wizarding Hat") ? {
    "battle-magic": lores_of_magic_with_spells_default["battle-magic"],
    daemonology: lores_of_magic_with_spells_default["daemonology"],
    "dark-magic": lores_of_magic_with_spells_default["dark-magic"],
    elementalism: lores_of_magic_with_spells_default["elementalism"],
    "high-magic": lores_of_magic_with_spells_default["high-magic"],
    illusion: lores_of_magic_with_spells_default["illusion"],
    necromancy: lores_of_magic_with_spells_default["necromancy"],
    "waaagh-magic": lores_of_magic_with_spells_default["waaagh-magic"],
    shadowlands: lores_of_magic_with_spells_default["shadowlands"]
  } : unitHasItem(unit, "Loremaster") ? {
    "lore-of-saphery": lores_of_magic_with_spells_default["lore-of-saphery"],
    "battle-magic": lores_of_magic_with_spells_default["battle-magic"],
    elementalism: lores_of_magic_with_spells_default["elementalism"],
    "high-magic": lores_of_magic_with_spells_default["high-magic"],
    illusion: lores_of_magic_with_spells_default["illusion"]
  } : findOption(
    unit.options || [],
    ({ active, name_en }) => active && /^Arise!, Level 1 Wizard/.test(name_en)
  ) ? { necromancy: lores_of_magic_with_spells_default["necromancy"] } : unitLores.length > 0 ? {
    [unit.activeLore ?? unitLores[0]]: lores_of_magic_with_spells_default[unit.activeLore ?? unitLores[0]]
  } : {};
  if (unit.arcaneFamiliar || unitHasItem(unit, "Arcane Familiar") || unit.spellCount) {
    unitLores.forEach((lore) => {
      selectedLores[lore] = lores_of_magic_with_spells_default[lore];
    });
  }
  return { ...specialRuleLores, ...selectedLores };
};
var getUnitWizardryLevel = (unit) => {
  if (unitHasItem(unit, "Loremaster")) {
    return 1;
  }
  const levelOptions = findAllOptions(
    [...unit?.options || [], ...unit?.command || []],
    (option) => /^(Arise!, )?Level [1234] Wizard/.test(option?.name_en)
  );
  if (unit?.command) {
    unit?.command.forEach(({ active, options }) => {
      if (active && options) {
        const activeLevelOptions = findAllOptions(
          options,
          (option) => /^Level [1234] Wizard/.test(option?.name_en)
        );
        levelOptions.push(...activeLevelOptions);
      }
    });
  }
  let wizardryLevel = 4;
  for (let i = 0; i < levelOptions.length; i++) {
    const levelOptionValue = Number(levelOptions[i].name_en.match(/[1234]/)[0]);
    if (levelOptions[i].active) {
      return unitHasItem(unit, "Master of The Black Arts") ? levelOptionValue + 1 : levelOptionValue;
    }
    if (levelOptionValue <= wizardryLevel) {
      wizardryLevel = levelOptionValue - 1;
    }
  }
  return wizardryLevel === 4 ? 0 : wizardryLevel;
};
var getUnitGeneratedSpellCount = (unit) => {
  let generatedSpellsCount = unit.spellCount || getUnitWizardryLevel(unit);
  if (unitHasItem(unit, "Wizarding Hat")) {
    generatedSpellsCount += 1;
  }
  if (unitHasItem(unit, "Spell Familiar*") || unitHasItem(unit, "Twin Heads") || unitHasItem(unit, "Silvery Wand") || unitHasItem(unit, "Tome of Furion") || unitHasItem(unit, "Tome of Midnight") || unitHasItem(unit, "Scrolls of Wei-jin")) {
    generatedSpellsCount += 1;
  }
  if (unitHasItem(unit, "Learned Feng Shi Bo*")) {
    generatedSpellsCount += unit.items.find(({ name_en }) => name_en.toLowerCase() === "magic items").selected?.find(
      ({ name_en }) => name_en.toLowerCase() === "Learned Feng Shi Bo*".toLowerCase()
    )?.amount || 0;
  }
  return Math.min(generatedSpellsCount, 6);
};
var unitStrengthByType = {
  RI: 1,
  HI: 1,
  NChar: 1,
  MI: 3,
  Sw: 3,
  LCa: 2,
  HCa: 2,
  MCa: 3,
  WB: 1,
  LCh: 3,
  HCh: 5,
  MCr: "w",
  Be: "w",
  WM: "w"
};
var getUnitStrength = (unit, includeDetachments) => {
  if (unit) {
    const unitRules = getUnitRuleData(unit.name_en);
    const activeMount = unit.mounts?.find((mount) => mount.active);
    const mountRules = activeMount ? getUnitRuleData(activeMount.name_en) : void 0;
    const unitType = mountRules?.troopType || unitRules?.troopType || "RI";
    let str = unitStrengthByType[unitType];
    if (str === "w") {
      const stats = (unitRules?.stats || []).concat(mountRules?.stats || []);
      let additionalWounds = 0;
      str = stats.reduce((prev, cur) => {
        if (cur["W"].startsWith("(+")) {
          additionalWounds += parseInt(cur["W"].slice(2));
          return prev;
        } else {
          return Math.max(parseInt(cur["W"]) || 1, prev);
        }
      }, 0);
      str += additionalWounds;
    }
    str = str * (unit.strength || (unit.detachmentsInUnitStr ? 0 : 1));
    if ((includeDetachments || unit.detachmentsInUnitStr) && unit.detachments) {
      unit.detachments.forEach((detachment) => {
        const detachmentRules = getUnitRuleData(detachment.name_en);
        const detachmentType = detachmentRules?.troopType || "RI";
        str += unitStrengthByType[detachmentType] * (detachment.strength || 1);
      });
    }
    return str;
  } else {
    return 0;
  }
};
var optionIsAvailable = (option, armyComp, compRule, dynasty) => {
  return matchesRestriction(option.armyComposition, armyComp) && matchesRestriction(option.compositionRule, compRule) && matchesRestriction(option.dynasty, dynasty);
};

// zrodla/owb/src/utils/points.js
var getPointsPerModel = (unit) => {
  let modelPoints = unit.points;
  if (unit.options) {
    unit.options.forEach((option) => {
      if (option.active && option.perModel) {
        modelPoints += option.points;
      } else if (option.active && option.options && option.options.length > 0) {
        option.options.forEach((subOption) => {
          if (subOption.active) {
            if (subOption.perModel) {
              modelPoints += subOption.points;
            }
          }
        });
      }
    });
  }
  if (unit.equipment) {
    unit.equipment.forEach((option) => {
      if (option.active && option.perModel) {
        modelPoints += option.points;
      }
    });
  }
  if (unit.mounts) {
    unit.mounts.forEach((option) => {
      if (option.active && option.perModel) {
        modelPoints += option.points;
      }
    });
  }
  if (unit.armor) {
    unit.armor.forEach((option) => {
      if (option.active && option.perModel) {
        modelPoints += option.points;
      }
    });
  }
  if (unit?.items && unit?.items.length) {
    unit.items.forEach((item) => {
      (item.selected || []).forEach((selected) => {
        if (unit.type !== "characters" && selected.perModel) {
          modelPoints += selected.amount ? selected.amount * selected.perModelPoints : selected.perModelPoints;
        }
      });
    });
  }
  return modelPoints;
};
var getUnitPoints = (unit, settings) => {
  const detachmentActive = unit?.options?.length > 0 && Boolean(
    unit.options.find(
      (option) => option.name_en === "Detachment" && option.active
    )
  );
  let unitPoints = 0;
  const unitStrength = unit.strength || unit.minimum || 1;
  if (unitStrength > 1) {
    unitPoints = unitStrength * unit.points;
  } else {
    unitPoints = unit.points;
  }
  if (unit.options) {
    unit.options.forEach((option) => {
      if (option.stackable) {
        unitPoints += (option.stackableCount || option.minimum || 0) * option.points;
      } else if ((option.active || option.alwaysActive) && option.perModel) {
        unitPoints += (unit.strength || 1) * option.points;
      } else if ((option.active || option.alwaysActive) && option.options && option.options.length > 0) {
        unitPoints += option.points;
        option.options.forEach((subOption) => {
          if (subOption.active) {
            if (subOption.perModel) {
              unitPoints += (unit.strength || 1) * subOption.points;
            } else {
              unitPoints += subOption.points;
            }
          }
        });
      } else if (option.active || option.alwaysActive && option.armyComposition === unit.army || option.alwaysActive && option.armyComposition === settings.armyComposition || option.alwaysActive && option.armyComposition === settings.ally) {
        unitPoints += option.points;
      }
    });
  }
  if (unit.equipment) {
    unit.equipment.filter(
      ({ active, requiredMagicItem }) => active && !requiredMagicItem || active && requiredMagicItem && unitHasItem(unit, requiredMagicItem)
    ).forEach((option) => {
      if (option.active && option.perModel) {
        unitPoints += (unit.strength || 1) * option.points;
      } else if (option.active) {
        unitPoints += option.points;
      }
    });
  }
  if (unit.armor) {
    unit.armor.filter(
      ({ active, requiredMagicItem }) => active && !requiredMagicItem || active && requiredMagicItem && unitHasItem(unit, requiredMagicItem)
    ).forEach((option) => {
      if (option.active && option.perModel) {
        unitPoints += (unit.strength || 1) * option.points;
      } else if (option.active) {
        unitPoints += option.points;
      }
    });
  }
  if (unit.command && !detachmentActive) {
    unit.command.forEach((option) => {
      if (option.active) {
        unitPoints += option.points;
      }
      if (option.active && option.magic && option.magic?.selected?.length) {
        option.magic.selected.forEach((selected) => {
          unitPoints += selected.amount ? selected.amount * selected.points : selected.points;
        });
      }
      if (option.active && option.options && option.options.length > 0) {
        option.options.forEach((commandOption) => {
          if (commandOption.active && commandOption.perModel) {
            unitPoints += (unit.strength || 1) * commandOption.points;
          } else if (commandOption.active) {
            unitPoints += commandOption.points;
          }
        });
      }
    });
  }
  if (unit.mounts) {
    unit.mounts.filter(
      ({ active, requiredMagicItem }) => active && !requiredMagicItem || active && requiredMagicItem && unitHasItem(unit, requiredMagicItem)
    ).forEach((option) => {
      if (option.active && option.perModel) {
        unitPoints += (unit.strength || 1) * option.points;
      } else if (option.active) {
        unitPoints += option.points;
      }
      if (option.active && option.options && option.options.length > 0) {
        option.options.forEach((mountOption) => {
          if (mountOption.active && mountOption.perModel) {
            unitPoints += (unit.strength || 1) * mountOption.points;
          } else if (mountOption.active) {
            unitPoints += mountOption.points;
          }
        });
      }
    });
  }
  unitPoints += getUnitMagicPoints({ unit });
  if (unit.detachments && (!settings.noDetachments || unit.ignoreNoDetachment)) {
    unit.detachments.forEach(
      ({ strength, points, equipment, armor, options }) => {
        unitPoints += strength * points;
        if (equipment && equipment.length) {
          equipment.forEach((option) => {
            if (option.stackable) {
              unitPoints += (option.stackableCount || option.minimum || 0) * option.points;
            } else if (option.active && option.perModel) {
              unitPoints += strength * option.points;
            } else if (option.active && !option.perModel) {
              unitPoints += option.points;
            }
          });
        }
        if (armor && armor.length) {
          armor.forEach((option) => {
            if (option.active && option.perModel) {
              unitPoints += strength * option.points;
            } else if (option.active && !option.perModel) {
              unitPoints += option.points;
            }
          });
        }
        if (options && options.length) {
          options.forEach((option) => {
            if (option.active && option.perModel) {
              unitPoints += strength * option.points;
            } else if (option.active && !option.perModel) {
              unitPoints += option.points;
            }
          });
        }
      }
    );
  }
  return unitPoints;
};
var getMagicItemPoints = ({ item, unit }) => {
  let unitPoints = 0;
  const isCharacter = unit.type === "characters" || !!unit.unitType && unit.unitType === "characters";
  if (!isCharacter && item.perModel) {
    unitPoints += (unit.strength || 1) * (item.amount ? item.amount * item.perModelPoints : item.perModelPoints);
  } else if (!isCharacter && item.perUnitPoints) {
    unitPoints += item.amount ? item.amount * item.perUnitPoints : item.perUnitPoints;
  } else {
    unitPoints += item.amount ? item.amount * item.points : item.points;
  }
  return unitPoints;
};
var getUnitMagicPoints = ({ unit, item }) => {
  let unitPoints = 0;
  if (item) {
    (item.selected || []).forEach((selected) => {
      unitPoints += getMagicItemPoints({ item: selected, unit });
    });
  } else if (unit?.items && unit?.items.length) {
    unit.items.forEach((item2) => {
      (item2.selected || []).forEach((selected) => {
        unitPoints += getMagicItemPoints({ item: selected, unit });
      });
    });
  }
  return unitPoints;
};
var getUnitCommandMagicPoints = ({ selected, strength }) => {
  let unitPoints = 0;
  selected && selected.forEach((option) => {
    const isCharacter = !strength || strength === 1;
    if (option.perModelPoints && !isCharacter) {
      unitPoints += option.amount ? option.amount * option.perModelPoints * strength : option.perModelPoints * strength;
    } else {
      unitPoints += option.amount ? option.amount * option.points : option.points;
    }
  });
  return unitPoints;
};
var getPoints = ({ type, list }) => {
  let points = 0;
  list[type] && list[type].forEach((unit) => {
    points += getUnitPoints(
      { ...unit, type },
      {
        armyComposition: list.armyComposition || list.army
      }
    );
  });
  return points;
};
var getAllPoints = (list) => {
  const lordsPoints = getPoints({ list, type: "lords" });
  const heroesPoints = getPoints({ list, type: "heroes" });
  const corePoints = getPoints({ list, type: "core" });
  const specialPoints = getPoints({ list, type: "special" });
  const rarePoints = getPoints({ list, type: "rare" });
  const charactersPoints = getPoints({ list, type: "characters" });
  const mercenariesPoints = getPoints({ list, type: "mercenaries" });
  const alliesPoints = getPoints({ list, type: "allies" });
  return lordsPoints + heroesPoints + corePoints + specialPoints + rarePoints + charactersPoints + mercenariesPoints + alliesPoints;
};

// zrodla/owb/src/utils/id.js
var getRandomId = () => Math.random().toString(36).replace(/[^a-z]+/g, "");
var updateIds = (type = []) => {
  return type.map((unit) => {
    return {
      ...unit,
      command: unit.command ? unit.command.map((commandData, index) => ({
        ...commandData,
        id: commandData.id || index
      })) : null,
      equipment: unit.equipment ? unit.equipment.map((equipmentData, index) => ({
        ...equipmentData,
        id: equipmentData.id || index
      })) : null,
      armor: unit.armor ? unit.armor.map((armorData, index) => ({
        ...armorData,
        activeDefault: armorData.active && unit.armor.length === 1,
        id: armorData.id || index
      })) : null,
      mounts: unit.mounts ? unit.mounts.map((mountsData, index) => ({
        ...mountsData,
        id: mountsData.id || index
      })) : null,
      options: unit.options ? unit.options.map((optionsData, index) => ({
        ...optionsData,
        id: optionsData.id || index
      })) : null
    };
  });
};

// zrodla/owb/src/utils/army.js
var getArmyData = ({ data, armyComposition, dynasty }) => {
  const isAvailable = (unit) => !unit.armyComposition || unit.armyComposition[armyComposition] && matchesRestriction(
    unit.armyComposition[armyComposition].dynasty,
    dynasty
  );
  const characters = data && data.characters.filter(isAvailable);
  const core = data && data.core.filter(isAvailable);
  const special = data && data.special.filter(isAvailable);
  const rare = data && data.rare.filter(isAvailable);
  const specialToCore = special.filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "core"
  );
  const rareToCore = rare.filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "core"
  );
  const rareToSpecial = rare.filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "special"
  );
  const coreToSpecial = core.filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "special"
  );
  const coreToRare = core.filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "rare"
  );
  const specialToRare = special.filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "rare"
  );
  const charactersToRare = characters?.length ? characters.filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "rare"
  ) : [];
  const allCore = [...core, ...specialToCore, ...rareToCore].filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "core" || !unit.armyComposition
  );
  const allSpecial = [...special, ...coreToSpecial, ...rareToSpecial].filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "special" || !unit.armyComposition
  );
  const allRare = [
    ...rare,
    ...specialToRare,
    ...charactersToRare,
    ...coreToRare
  ].filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "rare" || !unit.armyComposition
  );
  const allCharacters = [...characters].filter(
    (unit) => unit?.armyComposition && unit.armyComposition[armyComposition].category === "characters" || !unit.armyComposition
  );
  return {
    lords: updateIds(data.lords),
    heroes: updateIds(data.heroes),
    characters: updateIds(allCharacters),
    core: updateIds(allCore),
    special: updateIds(allSpecial),
    rare: updateIds(allRare),
    mercenaries: updateIds(data.mercenaries),
    allies: updateIds(data.allies)
  };
};
var getGenerals = (list) => list?.characters?.length ? list.characters.filter(
  (unit) => unit.command && unit.command.find(
    (command) => command.active && command.name_en === "General"
  )
) : [];

// zrodla/owb/src/utils/collection.js
var uniq = (array) => {
  const seen = {};
  return array.filter(function(item) {
    return seen.hasOwnProperty(item) ? false : seen[item] = true;
  });
};

// zrodla/owb/src/utils/dynasties.js
var dynastyRules = {
  khemri: {
    characters: [{ ids: ["tomb-king"], min: 0, max: 1 }],
    maxTroopTypes: {
      types: ["MI", "MCa", "MCr", "Be"],
      max: 1,
      points: 1e3
    }
  },
  rasetra: {
    characters: [
      { ids: ["royal-herald"], min: 1 },
      { ids: ["mortuary-priest"], min: 1, points: 1e3 }
    ],
    special: [
      {
        // The Royal Host can already include any number of them
        armyComposition: ["tomb-kings-of-khemri"],
        ids: ["tomb-guard-chariots"],
        min: 0,
        max: 1
      }
    ]
  },
  zandri: {
    core: [{ ids: ["skeleton-chariots"], min: 1, points: 1e3 }],
    mountedCharacters: {
      mounts: ["Skeleton Chariot"],
      general: true,
      min: 1,
      points: 1e3
    }
  },
  lybaras: {
    core: [{ ids: ["skeleton-archers"], min: 1, points: 1e3 }],
    special: [
      {
        ids: [
          "sepulchral-stalkers",
          "sepulchral-stalkers-core",
          "necropolis-knights"
        ],
        requiredByType: "all",
        min: 1
      },
      { ids: ["necroserpents-special"], min: 0, max: 1 }
    ],
    upgrades: [{ id: "royal-archers", max: 1, notLargestUnit: true }]
  },
  quatar: {
    core: [{ ids: ["ushabti"], min: 0, max: 1 }],
    special: [{ ids: ["necroserpents-special"], min: 0, max: 1, points: 1e3 }],
    rare: [{ ids: ["venerable-ushabti"], min: 0, max: 1, points: 1e3 }]
  },
  bhagar: {
    core: [
      {
        // The cavalry cohort takes the place of Skeleton Horsemen in the Royal Host
        ids: ["skeleton-horsemen", "skeleton-cavalry-cohort"],
        min: 1,
        points: 1e3
      }
    ],
    mountedCharacters: {
      mounts: ["Skeletal Steed {tomb kings}", "Barded Skeletal Steed"],
      min: 1,
      points: 1e3
    },
    upgrades: [
      { id: "bhagaran-cavalry", max: 1, points: 1e3 },
      { id: "bhagaran-horse-archers", max: 1, points: 1e3 }
    ]
  }
};
var getDynastyUnitRules = (dynasty, armyComposition, category) => (dynastyRules[dynasty]?.[category] || []).filter(
  (ruleUnit) => matchesRestriction(ruleUnit.armyComposition, armyComposition)
);
var getDynasties = (army, armyComposition) => (army?.dynasties || []).filter(
  (dynasty) => matchesRestriction(dynasty.armyComposition, armyComposition)
);
var deselectDynastyOptions = (unit, dynasty) => {
  if (!unit.options?.some(
    (option) => option.active && !matchesRestriction(option.dynasty, dynasty)
  )) {
    return unit;
  }
  return {
    ...unit,
    options: unit.options.map(
      (option) => matchesRestriction(option.dynasty, dynasty) ? option : { ...option, active: false }
    )
  };
};

// zrodla/owb/src/utils/rules.js
var rules = {
  "grand-army": {
    lords: { maxPercent: 25 },
    heroes: { maxPercent: 25 },
    characters: { maxPercent: 50 },
    core: { minPercent: 25 },
    special: {
      maxPercent: 50
    },
    rare: {
      maxPercent: 25
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "kingdom-of-bretonnia": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["duke"],
          min: 0,
          max: 1
        },
        {
          ids: [
            "baron",
            "prophetess",
            "sir-cecil-gastonne-the-wyrm-slayer",
            "lady-élisse-duachaard"
          ],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["knights-of-the-realm", "mounted-knights-of-the-realm"],
          min: 1
        },
        {
          ids: ["men-at-arms", "peasant-bowmen"],
          min: 1
        },
        {
          ids: ["knights-errant"],
          min: 0,
          max: 1,
          requiresType: "core",
          requires: ["knights-of-the-realm", "mounted-knights-of-the-realm"],
          perUnit: true
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["battle-pilgrims-special"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["field-trebuchet"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: {
      maxPercent: 25
    }
  },
  "errantry-crusades": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["duke"],
          min: 0,
          max: 1
        },
        {
          ids: [
            "baron",
            "prophetess",
            "sir-cecil-gastonne-the-wyrm-slayer",
            "lady-élisse-duachaard"
          ],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["paladin"],
          min: 1
        }
      ]
    },
    core: {
      minPercent: 33,
      units: [
        {
          ids: ["knights-errant"],
          min: 1,
          points: 1e3
        },
        {
          ids: ["battle-pilgrims"],
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["field-trebuchet"],
          min: 0,
          max: 1
        }
      ]
    },
    mercenaries: {
      maxPercent: 25
    }
  },
  "bretonnian-exiles": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["baron", "sir-cecil-gastonne-the-wyrm-slayer"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["damsel"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["knights-of-the-realm", "mounted-knights-of-the-realm"],
          min: 1
        },
        {
          ids: ["yeoman-guard", "peasant-bowmen"],
          min: 1
        },
        {
          ids: ["knights-errant"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 33,
      units: [
        {
          ids: ["battle-pilgrims-special"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["field-trebuchet"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["border-princes-bombard"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: {
      maxPercent: 25
    }
  },
  "questing-host": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "baron",
            "prophetess",
            "sir-cecil-gastonne-the-wyrm-slayer",
            "lady-élisse-duachaard"
          ],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["outcast-wizard"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["questing-knights-core"],
          min: 1,
          points: 1e3
        },
        {
          ids: ["knights-of-the-realm", "mounted-knights-of-the-realm"],
          min: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["pegasus-knights"],
          min: 0,
          max: 1
        },
        {
          ids: ["knights-errant"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["battle-pilgrims-special"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["border-princes-brigands"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "tomb-kings-of-khemri": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "tomb-king",
            "tomb-prince",
            "settra-the-imperishable-the-great-king-of-nehekhara",
            "prince-apophas-the-cursed-scarab-lord"
          ],
          min: 1,
          compositionRule: [
            "open-war",
            "grand-melee",
            "combined-arms",
            "grand-melee-combined-arms"
          ]
        },
        {
          ids: ["high-priest", "mortuary-priest"],
          min: 1,
          compositionRule: [
            "open-war",
            "grand-melee",
            "combined-arms",
            "grand-melee-combined-arms"
          ]
        },
        {
          ids: [
            "tomb-king",
            "high-priest",
            "settra-the-imperishable-the-great-king-of-nehekhara"
          ],
          min: 0,
          max: 1,
          points: 1e3,
          compositionRule: [
            "open-war",
            "grand-melee",
            "combined-arms",
            "grand-melee-combined-arms"
          ]
        },
        {
          ids: [
            "tomb-king",
            "high-priest",
            "settra-the-imperishable-the-great-king-of-nehekhara"
          ],
          max: 0,
          compositionRule: [
            "battle-march"
          ]
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["skeleton-warriors", "skeleton-archers"],
          min: 1
        },
        {
          ids: ["tomb-guard-core", "sepulchral-stalkers-core"],
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["tomb-scorpion"],
          min: 0,
          max: 3,
          points: 1e3
        },
        {
          ids: ["khemrian-warsphinx"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["screaming-skull-catapult"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["casket-of-souls"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["winged-warsphinx"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: {
      maxPercent: 20
    },
    allies: {
      maxPercent: 25
    }
  },
  "nehekharan-royal-hosts": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "tomb-king",
            "tomb-prince",
            "settra-the-imperishable-the-great-king-of-nehekhara",
            "prince-apophas-the-cursed-scarab-lord"
          ],
          min: 1,
          requiresGeneral: true,
          requires: [
            "tomb-king",
            "tomb-prince",
            "settra-the-imperishable-the-great-king-of-nehekhara"
          ]
        }
      ]
    },
    core: {
      minPercent: 33,
      units: [
        {
          ids: ["skeleton-chariots"],
          min: 1
        },
        {
          ids: ["tomb-guard-core", "tomb-guard-chariots-core"],
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["tomb-scorpion"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["khemrian-warsphinx"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["screaming-skull-catapult"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    }
  },
  "mortuary-cults": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["high-priest", "mortuary-priest"],
          min: 1
        },
        {
          ids: [
            "tomb-prince",
            "arch-necrotect",
            "prince-apophas-the-cursed-scarab-lord"
          ],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 33,
      units: [
        {
          ids: ["tomb-swarms"],
          min: 0,
          max: 1
        },
        {
          ids: ["ushabti"],
          min: 0,
          max: 1
        },
        {
          ids: ["necroserpents"],
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["tomb-scorpion"],
          min: 1,
          points: 1e3
        },
        {
          ids: ["necrolith-colossus", "necrosphinx-special"],
          min: 0,
          max: 1
        }
      ]
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["screaming-skull-catapult"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["casket-of-souls"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["winged-warsphinx"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "barrow-kingdoms": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "tomb-prince",
            "prince-apophas-the-cursed-scarab-lord",
            "royal-herald"
          ],
          min: 1
        },
        {
          ids: ["high-priest", "mortuary-priest"],
          min: 1
        },
        {
          ids: [
            "tomb-king",
            "high-priest",
            "settra-the-imperishable-the-great-king-of-nehekhara"
          ],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["skeleton-warriors", "skeleton-archers"],
          min: 1
        },
        {
          ids: ["tomb-guard-core"],
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["tomb-scorpion", "khemrian-warsphinx"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["necrolith-colossus", "necrosphinx", "winged-warsphinx"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["screaming-skull-catapult"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    }
  },
  "orc-and-goblin-tribes": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "black-orc-warboss",
            "orc-warboss",
            "orc-weirdnob",
            "ogdruz-swampdigga"
          ],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["black-orc-warboss", "black-orc-bigboss"],
          requires: ["black-orc-mob", "black-orc-mob-core"],
          requiresType: "all",
          perUnit: true,
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["night-goblin-mob"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: [
            "night-goblin-warboss",
            "night-goblin-bigboss",
            "night-goblin-oddnob",
            "night-goblin-oddgit"
          ],
          perUnit: true
        },
        {
          ids: ["night-goblin-squig-herd"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: [
            "night-goblin-warboss",
            "night-goblin-bigboss",
            "night-goblin-oddnob",
            "night-goblin-oddgit"
          ],
          perUnit: true
        },
        {
          ids: ["black-orc-mob-core"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["black-orc-warboss", "black-orc-bigboss"]
        },
        {
          ids: ["black-orc-mob-core", "black-orc-mob"],
          requires: ["black-orc-warboss", "black-orc-bigboss"],
          requiresType: "characters",
          requiredByType: "all",
          perUnit: true,
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["night-goblin-squig-hopper-mob"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: [
            "night-goblin-warboss",
            "night-goblin-bigboss",
            "night-goblin-oddnob",
            "night-goblin-oddgit"
          ],
          perUnit: true
        },
        {
          ids: ["goblin-bolt-throwa"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["black-orc-mob-core", "black-orc-mob"],
          requires: ["black-orc-warboss", "black-orc-bigboss"],
          requiresType: "characters",
          requiredByType: "all",
          perUnit: true,
          min: 0,
          max: 1
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["mangler-squigs"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: [
            "night-goblin-warboss",
            "night-goblin-bigboss",
            "night-goblin-oddnob",
            "night-goblin-oddgit"
          ],
          perUnit: true
        },
        {
          ids: ["goblin-rock-lobber"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["doom-diver-catapult"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["troll-hag"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "common-troll-mob-special",
            "river-troll-mob-special",
            "stone-troll-mob-special"
          ]
        }
      ]
    },
    mercenaries: {
      maxPercent: 20,
      units: [
        {
          ids: ["bonegrinder-giant"],
          min: 0,
          max: 1
        }
      ]
    },
    allies: { maxPercent: 25 }
  },
  "nomadic-waaagh": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["black-orc-warboss", "black-orc-bigboss"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: ["black-orc-boar-chariot", "black-orc-boar-chariot-rare"],
          perUnit: true
        },
        {
          ids: ["orc-warboss", "orc-weirdnob"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: [
            "black-orc-warboss",
            "black-orc-bigboss",
            "orc-warboss",
            "orc-bigboss",
            "orc-weirdnob",
            "orc-weirdboy",
            "goblin-warboss",
            "goblin-bigboss",
            "goblin-oddnob",
            "goblin-oddgit"
          ],
          requiresMounted: true
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["orc-boar-boy-mob-core"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["orc-warboss", "orc-bigboss"]
        },
        {
          ids: ["black-orc-boar-chariot"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["black-orc-warboss", "black-orc-bigboss"]
        }
      ]
    },
    special: {
      maxPercent: 50
    },
    rare: {
      maxPercent: 25,
      units: []
    },
    mercenaries: {
      maxPercent: 25,
      units: [
        {
          ids: ["bonegrinder-giant"],
          min: 0,
          max: 1
        }
      ]
    }
  },
  "troll-horde": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["orc-warboss", "orc-weirdnob", "ogdruz-swampdigga"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 33,
      units: [
        {
          ids: ["common-troll-mob", "river-troll-mob", "stone-troll-mob"],
          min: 1,
          points: 1e3,
          requiresType: "characters",
          requires: ["troll-hag"],
          perUnit: true
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["orc-boar-boy-mob"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["orc-boar-chariots"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25
    },
    mercenaries: {
      maxPercent: 25,
      units: [
        {
          ids: ["bonegrinder-giant"],
          min: 0,
          max: 1
        }
      ]
    }
  },
  "black-orc-brawlerz-bm": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["black-orc-bigboss"],
          min: 1,
          max: 1
        },
        {
          ids: ["orc-weirdboy"],
          min: 0,
          max: 1
        },
        {
          ids: ["orc-bigboss"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["black-orc-mob"],
          min: 1,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50
    },
    rare: {
      maxPercent: 25
    },
    mercenaries: {
      maxPercent: 20
    }
  },
  "warriors-of-chaos": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["chaos-lord", "daemon-prince"],
          min: 0,
          max: 1
        },
        {
          ids: ["exalted-champion", "sorcerer-lord", "frydaal-the-chainmaker"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["chosen-chaos-warriors"],
          min: 0,
          max: 1
        },
        {
          ids: ["chosen-chaos-knights"],
          min: 0,
          max: 1
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["hellcannon"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["dragon-ogre-shaggoth"],
          min: 0,
          max: 1,
          requiresType: "special",
          requires: ["dragon-ogres"],
          perUnit: true
        },
        {
          ids: ["chaos-giant"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["warpfire-dragon"],
          min: 0,
          max: 1
        },
        {
          ids: ["gigantic-spawn-of-chaos"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: {
      maxPercent: 20,
      units: [
        {
          ids: ["bonegrinder-giant"],
          min: 0,
          max: 1
        }
      ]
    },
    allies: { maxPercent: 25 }
  },
  "wolves-of-the-sea": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["chaos-lord", "daemon-prince", "sorcerer-lord"],
          min: 0,
          max: 1
        },
        {
          ids: [
            "exalted-champion",
            "exalted-sorcerer",
            "frydaal-the-chainmaker"
          ],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25
    },
    special: {
      maxPercent: 50
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["gigantic-spawn-of-chaos"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["dragon-ogre-shaggoth"],
          min: 0,
          max: 1,
          requiresType: "rare",
          requires: ["dragon-ogres"],
          perUnit: true
        },
        {
          ids: ["chaos-giant"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 25 }
  },
  "heralds-of-darkness": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["chaos-lord", "daemon-prince"],
          min: 0,
          max: 1
        },
        {
          ids: ["exalted-champion", "sorcerer-lord"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: [
            "exalted-champion",
            "sorcerer-lord",
            "chaos-lord",
            "exalted-sorcerer",
            "aspiring-champion"
          ],
          requiresMounted: true
        },
        {
          ids: ["daemon-prince"],
          requiresOption: {
            id: "fly",
            unit: "daemon-prince"
          }
        }
      ]
    },
    core: {
      minPercent: 33,
      units: [
        {
          ids: ["chaos-knights"],
          min: 1
        },
        {
          ids: ["chaos-chariot-core"],
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["chosen-chaos-knights"],
          min: 0,
          max: 1
        },
        {
          ids: ["chosen-chaos-chariot"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["dragon-ogre-shaggoth"],
          min: 0,
          max: 1,
          requiresType: "special",
          requires: ["dragon-ogres"],
          perUnit: true
        },
        {
          ids: ["gigantic-spawn-of-chaos"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["chaos-giant"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["warpfire-dragon"],
          min: 0,
          max: 1
        }
      ]
    },
    mercenaries: { maxPercent: 25 }
  },
  "hordes-of-chaos": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["chaos-lord", "daemon-prince", "beastlord"],
          min: 0,
          max: 1
        },
        {
          ids: ["exalted-champion", "sorcerer-lord", "great-bray-shaman"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 33,
      units: [
        {
          ids: ["chaos-marauders", "chaos-warriors"],
          min: 1
        },
        {
          ids: ["gor-herds", "ungor-herd"],
          min: 1
        },
        {
          ids: ["chosen-chaos-warriors"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requiresType: "characters",
          requires: ["chaos-lord", "exalted-champion", "daemon-prince"]
        },
        {
          ids: ["bestigor-herds"],
          min: 0,
          max: 1,
          points: 1e3,
          requiresGeneral: true,
          requiresType: "characters",
          requires: ["beastlord", "wargor"]
        }
      ]
    },
    special: {
      maxPercent: 33,
      units: [
        {
          ids: ["chosen-chaos-knights"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requiresType: "characters",
          requires: ["chaos-lord", "exalted-champion", "daemon-prince"]
        }
      ]
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["dragon-ogre-shaggoth"],
          min: 0,
          max: 1
        }
      ]
    }
  },
  "ruinous-cults-bm": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["exalted-sorcerer"],
          min: 1,
          max: 1
        },
        {
          ids: ["marauder-tribe-chieftain"],
          min: 0,
          max: 2
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["chaos-marauders"],
          min: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["chaos-trolls"],
          min: 0,
          max: 1
        }
      ]
    },
    rare: {
      maxPercent: 25
    }
  },
  "beastmen-brayherds": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["beastlord", "great-bray-shaman", "doombull"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["gor-herds"],
          min: 1
        },
        {
          ids: ["bestigor-herds-core"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["beastlord", "wargor"]
        },
        {
          ids: ["minotaur-herds-core"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["doombull", "gorebull"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["jabberslythe", "cygor-special"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["great-bray-shaman", "bray-shaman"]
        },
        {
          ids: ["ghorgon"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["doombull", "gorebull"]
        },
        {
          ids: ["herdstone"],
          min: 0,
          max: 1
        },
        {
          ids: ["preyton"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["gigantic-spawn-of-chaos"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: {
      maxPercent: 20,
      units: [
        {
          ids: ["bonegrinder-giant"],
          min: 0,
          max: 1
        }
      ]
    },
    allies: { maxPercent: 25 }
  },
  "minotaur-blood-herd": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["doombull"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["bray-shaman"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 33,
      units: [
        {
          ids: ["minotaur-herds-core"],
          min: 1,
          max: 1,
          points: 1e3
        },
        {
          ids: ["herdstone"],
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["dragon-ogres"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["dragon-ogre-shaggoth-"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "wild-herd": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["beastlord", "great-bray-shaman"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 33,
      units: [
        {
          ids: ["primal-warherd"],
          min: 1
        },
        {
          ids: ["centigor-herd-core"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["warhoof", "ghorros"],
          perUnit: true
        },
        {
          ids: ["tuskgor-chariots"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["dragon-ogres"],
          min: 0,
          max: 1
        },
        {
          ids: ["cockatrice", "preyton"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["herdstone"],
          min: 0,
          max: 1
        }
      ]
    },
    rare: {
      maxPercent: 33,
      units: []
    }
  },
  "centigor-warherds-bm": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["warhoof", "ghorros"],
          min: 1
        },
        {
          ids: ["bray-shaman"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["centigor-herds"],
          min: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["cockatrice", "preyton"],
          min: 0,
          max: 1
        }
      ]
    },
    rare: {
      maxPercent: 25
    }
  },
  "dwarfen-mountain-holds": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["king", "anvil-of-doom", "runelord", "ungrim-ironfist"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["rangers-core"],
          min: 0,
          max: 1
        },
        {
          ids: ["long-beards-core"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["king", "ungrim-ironfist"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["hammerers"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["king", "thane", "ungrim-ironfist", "thorgrim-ullekson"],
          perUnit: true
        },
        {
          ids: ["bolt-thrower", "grudge-thrower", "cannon"],
          min: 0,
          max: 3,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["organ-gun", "flame-cannon"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["dwarf-cart"],
          min: 0,
          max: 4
        },
        {
          ids: ["goblin-hewer"],
          min: 0,
          max: 1,
          points: 1e3,
          requiresType: "characters",
          requires: ["daemon-slayer", "dragon-slayer"]
        }
      ]
    },
    mercenaries: {
      maxPercent: 20,
      units: [
        {
          ids: ["doomseeker-merc"],
          min: 0,
          max: 3
        },
        {
          ids: ["imperial-dwarf-mercenaries"],
          min: 0,
          max: 1
        },
        {
          ids: ["imperial-ogres"],
          min: 0,
          max: 1
        }
      ]
    },
    allies: { maxPercent: 25 }
  },
  "royal-clan": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["king", "thane", "ungrim-ironfist", "thorgrim-ullekson"],
          min: 1
        },
        {
          ids: ["anvil-of-doom", "runelord"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["daemon-slayer", "dragon-slayer"],
          requiresGeneral: true,
          requires: ["ungrim-ironfist"]
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["slayers"],
          min: 0,
          max: 1,
          points: 1e3,
          requiresGeneral: true,
          requires: ["ungrim-ironfist"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["doomseeker"],
          min: 0,
          max: 4,
          points: 1e3,
          requiresGeneral: true,
          requires: ["ungrim-ironfist"]
        },
        {
          ids: ["bolt-thrower", "grudge-thrower"],
          min: 0,
          max: 3,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25
    },
    mercenaries: {
      maxPercent: 25,
      units: [
        {
          ids: ["doomseeker-merc"],
          min: 0,
          max: 4
        },
        {
          ids: ["goblin-hewer-merc"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "expeditionary-force": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["engineer", "engineer-sapper", "burlok-damminson"],
          min: 1
        },
        {
          ids: ["daemon-slayer", "dragon-slayer"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["rangers-core"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["scout-gyrocopters"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["bolt-thrower", "grudge-thrower", "cannon"],
          min: 0,
          max: 3,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["slayers"],
          min: 0,
          max: 1
        },
        {
          ids: ["organ-gun", "flame-cannon"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    mercenaries: {
      maxPercent: 25,
      units: [
        {
          ids: ["doomseeker-merc"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["goblin-hewer-merc"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "slayer-host": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["ungrim-ironfist"],
          min: 0,
          max: 1
        },
        {
          ids: ["daemon-slayer"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["dragon-slayer"],
          min: 0,
          max: 2,
          requiresType: "core",
          requires: ["slayers"],
          perUnit: true
        }
      ]
    },
    core: {
      minPercent: 20,
      units: []
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["brotherhood-of-grimnir"],
          min: 0,
          max: 1
        },
        {
          ids: ["doomseeker"],
          min: 0,
          max: 4,
          requiresType: "characters",
          requires: ["daemon-slayer", "dragon-slayer"],
          perUnit: true
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["goblin-hewer"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["dwarf-cart-bugman"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["hammerers"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["ungrim-ironfist"]
        }
      ]
    },
    mercenaries: {
      maxPercent: 20,
      units: [
        {
          ids: ["rangers"],
          min: 0,
          max: 1
        }
      ]
    }
  },
  "guardians-of-the-underway-bm": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["thane"],
          min: 1
        },
        {
          ids: ["runesmith"],
          min: 0,
          max: 1
        },
        {
          ids: ["dragon-slayer"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 20,
      units: [
        {
          "ids": ["ironbreakers"],
          min: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["dwarf-cart"],
          min: 0,
          max: 1
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["flame-cannon", "organ-gun"],
          min: 0,
          max: 1
        }
      ]
    },
    mercenaries: {
      maxPercent: 20,
      units: [
        {
          ids: ["rangers"],
          min: 0,
          max: 1
        }
      ]
    }
  },
  "empire-of-man": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["general-of-the-empire", "grand-master"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["lector-of-sigmar", "high-priest-of-ulric"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["veteran-state-troops"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: [
            "empire-knights-panther",
            "empire-knights-white-wolf",
            "empire-knights-blazing-sun",
            "empire-knights-morr",
            "empire-knights-fiery-heart",
            "inner-circle-knights-panther",
            "inner-circle-knights-white-wolf",
            "inner-circle-knights-blazing-sun",
            "inner-circle-knights-morr",
            "inner-circle-knights-fiery-heart",
            "demigryph-knights-panther",
            "demigryph-knights-white-wolf",
            "demigryph-knights-blazing-sun",
            "demigryph-knights-morr",
            "demigryph-knights-fiery-heart"
          ],
          min: 0,
          max: 1,
          requiredByType: "all"
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "inner-circle-knights",
            "inner-circle-knights-panther",
            "inner-circle-knights-white-wolf",
            "inner-circle-knights-blazing-sun",
            "inner-circle-knights-morr",
            "inner-circle-knights-fiery-heart"
          ],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: [
            "empire-knights-panther",
            "empire-knights-white-wolf",
            "empire-knights-blazing-sun",
            "empire-knights-morr",
            "empire-knights-fiery-heart",
            "inner-circle-knights-panther",
            "inner-circle-knights-white-wolf",
            "inner-circle-knights-blazing-sun",
            "inner-circle-knights-morr",
            "inner-circle-knights-fiery-heart",
            "demigryph-knights-panther",
            "demigryph-knights-white-wolf",
            "demigryph-knights-blazing-sun",
            "demigryph-knights-morr",
            "demigryph-knights-fiery-heart"
          ],
          min: 0,
          max: 1,
          requiredByType: "all"
        },
        {
          ids: ["great-cannon", "mortar"],
          min: 0,
          max: 3,
          points: 1e3
        },
        {
          ids: ["empire-road-wardens"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["teutogen-guard"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["priest-of-ulric", "high-priest-of-ulric"]
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["helblaster-volley-gun", "helstrom-rocket-battery"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["steam-tank"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["war-wagon"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: {
      maxPercent: 20,
      units: [
        {
          ids: ["doomseeker-merc"],
          min: 0,
          max: 3
        },
        {
          ids: ["imperial-dwarf-mercenaries"],
          min: 0,
          max: 1
        },
        {
          ids: ["imperial-ogres"],
          min: 0,
          max: 1
        }
      ]
    },
    allies: { maxPercent: 25 }
  },
  "city-state-of-nuln": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["general-of-the-empire", "lector-of-sigmar"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["war-altar-of-sigmar"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["nuln-state-troops", "nuln-veteran-state-troops"],
          min: 1
        },
        {
          ids: ["outriders-core"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["great-cannon", "mortar"],
          min: 0,
          max: 3,
          points: 1e3
        },
        {
          ids: [
            "empire-knights-panther",
            "empire-knights-white-wolf",
            "empire-knights-blazing-sun",
            "empire-knights-morr",
            "empire-knights-fiery-heart"
          ],
          min: 0,
          max: 1
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: [
            "helblaster-volley-gun",
            "helstrom-rocket-battery",
            "steam-tank"
          ],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["steam-tank"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: {
      maxPercent: 25,
      units: [
        {
          ids: ["doomseeker-merc"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["imperial-dwarf-mercenaries", "imperial-ogres"]
        }
      ]
    }
  },
  "knightly-order-panther": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["grand-master"],
          min: 0,
          max: 1
        },
        {
          ids: ["chapter-master"],
          min: 1
        },
        {
          ids: ["lector-of-sigmar", "high-priest-of-ulric"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["inner-circle-knights-panther-core"],
          min: 0,
          max: 1
        },
        {
          ids: ["empire-knights-panther"],
          min: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["state-troops", "state-missile-troops"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: []
    },
    mercenaries: {
      maxPercent: 25,
      units: [
        {
          ids: ["inner-circle-knights-white-wolf", "empire-knights-white-wolf"],
          min: 0,
          max: 1
        }
      ]
    }
  },
  "knightly-order-white-wolf": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["grand-master"],
          min: 0,
          max: 1
        },
        {
          ids: ["chapter-master"],
          min: 1
        },
        {
          ids: ["lector-of-sigmar", "high-priest-of-ulric"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["inner-circle-knights-white-wolf-core"],
          min: 0,
          max: 1
        },
        {
          ids: ["empire-knights-white-wolf"],
          min: 1,
          points: 1e3
        },
        {
          ids: ["free-company-militia"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["state-troops", "state-missile-troops"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: []
    }
  },
  "knightly-order-blazing-sun": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["grand-master"],
          min: 0,
          max: 1
        },
        {
          ids: ["chapter-master"],
          min: 1
        },
        {
          ids: ["master-mage"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["inner-circle-knights-blazing-sun-core"],
          min: 0,
          max: 1
        },
        {
          ids: ["empire-knights-blazing-sun"],
          min: 1,
          points: 1e3
        },
        {
          ids: ["free-company-militia"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["state-troops", "state-missile-troops"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["great-cannon", "mortar"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: []
    }
  },
  "knightly-order-morr": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["grand-master"],
          min: 0,
          max: 1
        },
        {
          ids: ["chapter-master"],
          min: 1
        },
        {
          ids: ["lector-of-sigmar", "high-priest-of-ulric"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["inner-circle-knights-morr-core"],
          min: 0,
          max: 1
        },
        {
          ids: ["empire-knights-morr"],
          min: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["state-troops", "state-missile-troops"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: []
    }
  },
  "knightly-order-fiery-heart": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["grand-master"],
          min: 0,
          max: 1
        },
        {
          ids: ["chapter-master"],
          min: 1
        },
        {
          ids: ["lector-of-sigmar", "high-priest-of-ulric"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["inner-circle-knights-fiery-heart-core"],
          min: 0,
          max: 1
        },
        {
          ids: ["empire-knights-fiery-heart"],
          min: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["state-troops", "state-missile-troops"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: []
    }
  },
  "witchfinders-crusade-bm": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["witch-hunter"],
          min: 1
        },
        {
          ids: ["priest-of-sigmar"],
          min: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["free-company-militia"],
          min: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["flagellants"],
          min: 0,
          max: 1
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["empire-road-wardens"],
          min: 0,
          max: 1
        }
      ]
    },
    mercenaries: {
      maxPercent: 50,
      units: [
        {
          ids: ["imperial-ogres"]
        }
      ]
    }
  },
  "wood-elf-realms": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["glade-lord", "spellweaver"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["treeman-ancient"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["gargantuan-treeman-ancient"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["glade-guard"],
          min: 1
        },
        {
          ids: ["deepwood-scouts-core"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["treekin"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["waywatchers"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["waystalker"],
          perUnit: true
        },
        {
          ids: ["giant-eagle"],
          min: 0,
          max: 3,
          points: 1e3
        },
        {
          ids: ["gargantuan-treeman"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "orions-wild-hunt": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["glade-lord"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["shadowdancer", "spellsinger", "waystalker"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["wild-riders-core"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["sisters-of-the-thorn"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["waywatchers"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["waystalker"],
          perUnit: true
        },
        {
          ids: ["giant-eagle"],
          min: 0,
          max: 3,
          points: 1e3
        }
      ]
    }
  },
  "host-of-talsyn": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["glade-lord", "spellweaver"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["treeman-ancient"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["warden-of-talsyn"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["shadowdancer"],
          min: 0,
          max: 1,
          requiresType: "rare",
          requires: ["wardancers"]
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["eternal-guard"],
          min: 1
        },
        {
          ids: ["glade-guard"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["deepwood-scouts-core"],
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["treekin"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["giant-eagle"],
          min: 0,
          max: 3,
          points: 1e3
        }
      ]
    }
  },
  "spirits-of-the-forest": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["treeman-ancient", "gargantuan-treeman-ancient"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["spellweaver"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["dryads"],
          min: 1
        },
        {
          ids: ["deepwood-scouts-core", "glade-guard"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["treekin-core"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["treeman-ancient", "gargantuan-treeman-ancient"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: []
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["gargantuan-treeman"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "kinbands-of-fyr-darric-bm": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["shadowdancer"],
          min: 1
        },
        {
          ids: ["spellsinger"],
          min: 0,
          max: 1
        },
        {
          ids: ["glade-captain"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["wardancers"],
          min: 1
        }
      ]
    },
    special: {
      maxPercent: 50
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["giant-eagle"],
          min: 0,
          max: 2
        }
      ]
    }
  },
  "high-elf-realms": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["prince", "archmage"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["dragon-mage", "handmaiden-of-the-everqueen"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["storm-weaver"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["sister-of-avelorn-core"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["handmaiden-of-the-everqueen"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["dragon-princes"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["lion-chariot-of-chrace"],
          min: 0,
          max: 1,
          points: 1e3,
          requiresMagicItem: "chracian-hunter"
        },
        {
          ids: ["lothern-skycutters"],
          min: 0,
          max: 1,
          requiresMagicItem: "sea-guard"
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["flamespyre-phoenix", "frostheart-phoenix-"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["great-eagle"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["eagle-claw-bolt-thrower"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["war-lions"],
          min: 0,
          max: 1,
          requiresType: "special",
          requires: ["white-lions"]
        },
        {
          ids: ["merwyrms"],
          min: 0,
          max: 1,
          requiresType: "core",
          requires: ["lothern-sea-guard"]
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "the-chracian-warhost": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["prince", "archmage"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["chracian-chieftain", "storm-weaver"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 33,
      units: [
        {
          ids: ["white-lions-core"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["war-lions"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["lothern-skycutters"],
          min: 0,
          max: 1,
          requiresMagicItem: "sea-guard"
        }
      ]
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["lion-guard"],
          min: 0,
          max: 1
        },
        {
          ids: ["shadow-warriors", "sister-of-avelorn"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["great-eagle"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["eagle-claw-bolt-thrower"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "sea-guard-garrison": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["prince", "archmage"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["dragon-mage", "noble", "mage"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 33,
      units: [
        {
          ids: ["shadow-warriors"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["great-eagle"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["eagle-claw-bolt-thrower"],
          min: 0,
          max: 3,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 33,
      units: [
        {
          ids: ["flamespyre-phoenix", "frostheart-phoenix-"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "chaos-dwarfs": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["sorcerer-prophet", "infernal-castellan"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["bull-centaur-taur'ruk"],
          min: 0,
          max: 1,
          requiresType: "special",
          requires: ["bull-centaur-renders"],
          perUnit: true
        },
        {
          ids: ["black-orc-bigboss", "black-orc-warboss"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["infernal-guard"],
          min: 1
        },
        {
          ids: ["black-orc-mob"],
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["iron-daemon"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["deathshrieker-rocket-launcher", "magma-cannon"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["hobgoblin-bolt-thrower"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["hobgoblin-wolf-raiders"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["hobgoblin-khan"],
          perUnit: true
        },
        {
          ids: ["dreadquake-mortar", "hellcannon"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "cd-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["sorcerer-prophet-renegade", "despot-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["black-orc-bigboss", "black-orc-warboss"],
          min: 0,
          max: 1
        },
        {
          ids: ["bull-centaur-taur'ruk-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["black-orc-mob"],
          min: 0,
          max: 1
        },
        {
          ids: ["hobgoblin-wolf-raiders-core-renegade"],
          min: 0,
          max: 1
        },
        {
          ids: ["infernal-ironsworn-core-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["castellan-renegade"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["iron-daemon-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["deathshrieker-rocket-launcher-renegade"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["hobgoblin-bolt-thrower-renegade"],
          min: 0,
          max: 3,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: []
    },
    mercenaries: {
      maxPercent: 20,
      units: [
        {
          ids: ["bonegrinder-giant"],
          min: 0,
          max: 1
        }
      ]
    },
    allies: { maxPercent: 25 }
  },
  "daemons-of-chaos": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "bloodthirster",
            "great-unclean-one",
            "keeper-of-secrets",
            "lord-of-change"
          ],
          min: 0,
          max: 1
        },
        {
          ids: ["daemonic-herald-of-khorne"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "bloodletters-of-khorne",
            "flesh-hounds-of-khorne",
            "flesh-hounds-of-khorne-core",
            "bloodcrushers-of-khorne",
            "skull-cannon-of-khorne",
            "chaos-furies-of-khorne"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-nurgle"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "plaguebearers-of-nurgle",
            "nurglings",
            "nurglings-core",
            "beasts-of-nurgle",
            "plague-drones-of-nurgle",
            "chaos-furies-of-nurgle"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-slaanesh"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "daemonettes-of-slaanesh",
            "seekers-of-slaanesh",
            "seekers-of-slaanesh-core",
            "fiends-of-slaanesh",
            "hellflayer-of-slaanesh",
            "seeker-chariot-of-slaanesh",
            "chaos-furies-of-slaanesh"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-tzeentch"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "pink-horrors-of-tzeentch",
            "blue-horrors-of-tzeentch",
            "pink-horrors-of-tzeentch-core",
            "blue-horrors-of-tzeentch-core",
            "brimstone-horrors-of-tzeentch",
            "brimstone-horrors-of-tzeentch-core",
            "flamers-of-tzeentch",
            "screamers-of-tzeentch",
            "burning-chariot-of-tzeentch",
            "chaos-furies-of-tzeentch"
          ],
          perUnit: true
        },
        {
          ids: ["daemon-prince"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["bloodletters-of-khorne", "flesh-hounds-of-khorne-core"],
          requiresGeneral: true,
          requires: [
            "bloodthirster",
            "daemonic-herald-of-khorne",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-khorne",
            unit: "daemon-prince"
          }
        },
        {
          ids: ["plaguebearers-of-nurgle", "nurglings-core"],
          requiresGeneral: true,
          requires: [
            "great-unclean-one",
            "daemonic-herald-of-nurgle",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-nurgle",
            unit: "daemon-prince"
          }
        },
        {
          ids: ["daemonettes-of-slaanesh", "seekers-of-slaanesh-core"],
          requiresGeneral: true,
          requires: [
            "keeper-of-secrets",
            "daemonic-herald-of-slaanesh",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-slaanesh",
            unit: "daemon-prince"
          }
        },
        {
          ids: [
            "pink-horrors-of-tzeentch-core",
            "blue-horrors-of-tzeentch-core",
            "brimstone-horrors-of-tzeentch-core"
          ],
          requiresGeneral: true,
          requires: [
            "lord-of-change",
            "daemonic-herald-of-tzeentch",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-tzeentch",
            unit: "daemon-prince"
          }
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["bloodcrushers-of-khorne"],
          requiresGeneral: true,
          requires: [
            "bloodthirster",
            "daemonic-herald-of-khorne",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-khorne",
            unit: "daemon-prince"
          }
        },
        {
          ids: ["beasts-of-nurgle", "plague-drones-of-nurgle"],
          requiresGeneral: true,
          requires: [
            "great-unclean-one",
            "daemonic-herald-of-nurgle",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-nurgle",
            unit: "daemon-prince"
          }
        },
        {
          ids: [
            "fiends-of-slaanesh",
            "hellflayer-of-slaanesh",
            "seeker-chariot-of-slaanesh"
          ],
          requiresGeneral: true,
          requires: [
            "keeper-of-secrets",
            "daemonic-herald-of-slaanesh",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-slaanesh",
            unit: "daemon-prince"
          }
        },
        {
          ids: ["flamers-of-tzeentch", "screamers-of-tzeentch"],
          requiresGeneral: true,
          requires: [
            "lord-of-change",
            "daemonic-herald-of-tzeentch",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-tzeentch",
            unit: "daemon-prince"
          }
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["skull-cannon-of-khorne"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "doc-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "bloodthirster-renegade",
            "great-unclean-one-renegade",
            "keeper-of-secrets-renegade",
            "lord-of-change-renegade"
          ],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["bloodthirster-renegade"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "chaos-furies-of-khorne-renegade",
            "bloodletters-of-khorne-renegade",
            "flesh-hounds-of-khorne-renegade",
            "flesh-hounds-of-khorne-core-renegade",
            "bloodcrushers-of-khorne-renegade",
            "skull-cannon-of-khorne-renegade",
            "soul-grinder-khorne-renegade"
          ],
          perUnit: true
        },
        {
          ids: ["great-unclean-one-renegade"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "chaos-furies-of-nurgle-renegade",
            "plaguebearers-of-nurgle-renegade",
            "nurglings-renegade",
            "nurglings-core-renegade",
            "beasts-of-nurgle-renegade",
            "plague-drones-of-nurgle-renegade"
          ],
          perUnit: true
        },
        {
          ids: ["keeper-of-secrets-renegade"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "chaos-furies-of-slaanesh-renegade",
            "daemonettes-of-slaanesh-renegade",
            "seekers-of-slaanesh-renegade",
            "seekers-of-slaanesh-core-renegade",
            "fiends-of-slaanesh-renegade",
            "hellflayer-of-slaanesh-renegade",
            "seeker-chariot-of-slaanesh-renegade"
          ],
          perUnit: true
        },
        {
          ids: ["lord-of-change-renegade"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "chaos-furies-of-tzeentch-renegade",
            "blue-horrors-of-tzeentch-renegade",
            "pink-horrors-of-tzeentch-core-renegade",
            "blue-horrors-of-tzeentch-core-renegade",
            "brimstone-horrors-of-tzeentch-renegade",
            "brimstone-horrors-of-tzeentch-core-renegade",
            "flamers-of-tzeentch-renegade",
            "screamers-of-tzeentch-renegade",
            "burning-chariot-of-tzeentch-renegade"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-khorne-renegade"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "chaos-furies-of-khorne-renegade",
            "bloodletters-of-khorne-renegade",
            "flesh-hounds-of-khorne-renegade",
            "flesh-hounds-of-khorne-core-renegade",
            "bloodcrushers-of-khorne-renegade",
            "skull-cannon-of-khorne-renegade",
            "soul-grinder-khorne-renegade"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-nurgle-renegade"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "chaos-furies-of-nurgle-renegade",
            "plaguebearers-of-nurgle-renegade",
            "nurglings-renegade",
            "nurglings-core-renegade",
            "beasts-of-nurgle-renegade",
            "plague-drones-of-nurgle-renegade"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-slaanesh-renegade"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "chaos-furies-of-slaanesh-renegade",
            "daemonettes-of-slaanesh-renegade",
            "seekers-of-slaanesh-renegade",
            "seekers-of-slaanesh-core-renegade",
            "fiends-of-slaanesh-renegade",
            "hellflayer-of-slaanesh-renegade",
            "seeker-chariot-of-slaanesh-renegade"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-tzeentch-renegade"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "chaos-furies-of-tzeentch-renegade",
            "blue-horrors-of-tzeentch-renegade",
            "pink-horrors-of-tzeentch-core-renegade",
            "blue-horrors-of-tzeentch-core-renegade",
            "brimstone-horrors-of-tzeentch-renegade",
            "brimstone-horrors-of-tzeentch-core-renegade",
            "flamers-of-tzeentch-renegade",
            "screamers-of-tzeentch-renegade",
            "burning-chariot-of-tzeentch-renegade"
          ],
          perUnit: true
        },
        {
          ids: ["daemon-prince-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["flesh-hounds-of-khorne-core-renegade"],
          requiresGeneral: true,
          requires: [
            "bloodthirster-renegade",
            "daemonic-herald-of-khorne-renegade",
            "daemon-prince-renegade"
          ],
          requiresOption: {
            id: "daemon-of-khorne",
            unit: "daemon-prince-renegade"
          }
        },
        {
          ids: ["nurglings-core-renegade"],
          requiresGeneral: true,
          requires: [
            "great-unclean-one-renegade",
            "daemonic-herald-of-nurgle-renegade",
            "daemon-prince-renegade"
          ],
          requiresOption: {
            id: "daemon-of-nurgle",
            unit: "daemon-prince-renegade"
          }
        },
        {
          ids: ["seekers-of-slaanesh-core-renegade"],
          requiresGeneral: true,
          requires: [
            "keeper-of-secrets-renegade",
            "daemonic-herald-of-slaanesh-renegade",
            "daemon-prince-renegade"
          ],
          requiresOption: {
            id: "daemon-of-slaanesh",
            unit: "daemon-prince-renegade"
          }
        },
        {
          ids: [
            "blue-horrors-of-tzeentch-core-renegade",
            "brimstone-horrors-of-tzeentch-core-renegade"
          ],
          requiresGeneral: true,
          requires: [
            "lord-of-change-renegade",
            "daemonic-herald-of-tzeentch-renegade",
            "daemon-prince-renegade"
          ],
          requiresOption: {
            id: "daemon-of-tzeentch",
            unit: "daemon-prince-renegade"
          }
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["soul-grinder-khorne-renegade"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: [
            "bloodthirster-renegade",
            "daemonic-herald-of-khorne-renegade",
            "daemon-prince-renegade"
          ],
          requiresOption: {
            id: "daemon-of-khorne",
            unit: "daemon-prince-renegade"
          }
        },
        {
          ids: ["plague-drones-of-nurgle-renegade"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: [
            "great-unclean-one-renegade",
            "daemonic-herald-of-nurgle-renegade",
            "daemon-prince-renegade"
          ],
          requiresOption: {
            id: "daemon-of-nurgle",
            unit: "daemon-prince-renegade"
          }
        },
        {
          ids: ["hellflayer-of-slaanesh-renegade"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: [
            "keeper-of-secrets-renegade",
            "daemonic-herald-of-slaanesh-renegade",
            "daemon-prince-renegade"
          ],
          requiresOption: {
            id: "daemon-of-slaanesh",
            unit: "daemon-prince-renegade"
          }
        },
        {
          ids: ["burning-chariot-of-tzeentch-renegade"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: [
            "lord-of-change-renegade",
            "daemonic-herald-of-tzeentch-renegade",
            "daemon-prince-renegade"
          ],
          requiresOption: {
            id: "daemon-of-tzeentch",
            unit: "daemon-prince-renegade"
          }
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["skull-cannon-of-khorne-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    allies: { maxPercent: 25 }
  },
  "dark-elves": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["dark-elf-dreadlord", "supreme-sorceress"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["witch-elves-core"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["death-hag"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["black-guard-of-naggarond"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["dark-elf-dreadlord", "dark-elf-master"],
          perUnit: true
        },
        {
          ids: ["cold-one-knights"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["scourgerunner-chariots", "cold-one-chariots"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["war-hydra-special", "kharibdyss-special"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["high-beastmaster"]
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["doomfire-warlocks"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["reaper-bolt-throwers"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "de-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["dark-elf-dreadlord-renegade", "supreme-sorceress-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["witch-elves-core-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["death-hag-renegade"]
        },
        {
          ids: ["black-guard-of-naggarond-core-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["dark-elf-dreadlord-renegade"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["war-hydra-special-renegade", "kharibdyss-special-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["high-beastmaster-renegade"]
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["cauldron-of-blood-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["doomfire-warlocks-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["reaper-bolt-throwers-renegade"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  lizardmen: {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["slann-mage-priest"],
          min: 0,
          max: 1
        },
        {
          ids: ["slann-mage-priest", "saurus-oldblood", "skink-priest"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["saurus-warrior"],
          min: 1
        },
        {
          ids: ["temple-guard"],
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["terradon-riders"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["skink-chief", "skink-priest"],
          perUnit: true
        },
        {
          ids: ["ripperdactyl-riders"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["skink-chief", "skink-priest"],
          perUnit: true
        },
        {
          ids: ["bastiladon"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["salamander-packs", "razordon-packs"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["ancient-stegadon", "stegadon", "troglodon"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "lm-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["slann-mage-priest-renegade", "saurus-oldblood-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["temple-guard-renegade"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["slann-mage-priest-renegade"]
        }
      ]
    },
    special: {
      maxPercent: 50
    },
    rare: {
      maxPercent: 25
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "ogre-kingdoms": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["tyrant", "slaughtermaster"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["ogre-bulls"],
          min: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["maneaters"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["mournfang-cavalry"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["ironblaster", "gnoblar-scraplauncher"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["thundertusk-riders"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["stonehorn-riders"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["gorgers"],
          min: 0,
          max: 3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "ok-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["tyrant-renegade", "slaughtermaster-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["maneaters-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["mournfang-cavalry-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["ironblaster-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["thundertusk-riders-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["stonehorn-riders-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "vampire-counts": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "vampire-count",
            "vampire-thrall",
            "master-necromancer",
            "necromantic-acolyte",
            "strigoi-ghoul-king"
          ],
          min: 1
        },
        {
          ids: ["vampire-count", "master-necromancer", "strigoi-ghoul-king"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["wight-king", "tomb-banshee"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["grave-guard-core", "black-knights-core"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["wight-king", "wight-lord"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["grave-guard", "black-knights"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["crypt-horrors", "fell-bats"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["corpse-cart"],
          min: 0,
          max: 3
        },
        {
          ids: ["spirit-hosts"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["cairn-wraith", "tomb-banshee"],
          perUnit: true
        },
        {
          ids: ["vargheists", "terrorgheist"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["strigoi-ghoul-king"]
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["vargheists"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["black-coach"],
          min: 0,
          max: 2
        },
        {
          ids: ["terrorgheist", "varghulf"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["blood-knights"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["hexwraiths"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["cairn-wraith", "tomb-banshee"],
          perUnit: true
        }
      ]
    },
    allies: { maxPercent: 25 }
  },
  "vc-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "vampire-lord-renegade",
            "vampire-thrall-renegade",
            "master-necromancer-renegade",
            "necromantic-acolyte-renegade",
            "strigoi-ghoul-king-renegade"
          ],
          min: 1
        },
        {
          ids: [
            "vampire-lord-renegade",
            "master-necromancer-renegade",
            "strigoi-ghoul-king-renegade"
          ],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["wight-king-renegade", "tomb-banshee-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["grave-guard-core-renegade", "black-knights-core-renegade"],
          min: 0,
          max: 1
        },
        {
          ids: ["corpse-cart-core-renegade"],
          min: 0,
          max: 3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["varghulf-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["blood-knights-special-renegade"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["vampire-lord-renegade"]
        },
        {
          ids: ["vargheists-special-renegade", "terrorgheist-special-renegade"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["strigoi-ghoul-king-renegade"]
        },
        {
          ids: ["spirit-hosts-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["cairn-wraith-renegade", "tomb-banshee-renegade"],
          perUnit: true
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["black-coach-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["hexwraiths-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["cairn-wraith-renegade", "tomb-banshee-renegade"],
          perUnit: true
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  skaven: {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["skaven-warlord", "grey-seer"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["warlock-engineer", "master-assassin", "plague-priest"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["stormvermin-core"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["clanrats"],
          min: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["rat-ogres"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["plague-monks"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["plague-priest"],
          perUnit: true
        },
        {
          ids: ["warplock-jezzails"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["warlock-engineer"],
          perUnit: true
        },
        {
          ids: ["poisoned-wind-globadiers"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["warlock-engineer"],
          perUnit: true
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["hell-pit-abomination"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["doomwheel", "warp-lightning-cannon"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["warlock-engineer"],
          points: 1e3
        },
        {
          ids: ["plagueclaw-catapult", "plague-censer-bearers"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["plague-priest"],
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "sk-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["skaven-warlord-renegade", "master-assassin-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["grey-seer-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["stormvermin-core-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["skaven-warlord-renegade"]
        },
        {
          ids: ["plague-monks-core-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["plague-priest-renegade"]
        },
        {
          ids: ["plague-monks-core-renegade", "stormvermin-core-renegade"],
          min: 0,
          max: 1
        },
        {
          ids: ["skaven-dregs-renegade"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: ["clanrats-renegade"],
          perUnit: true
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["warplock-jezzails-renegade"],
          requiresType: "characters",
          requires: ["warlock-engineer-renegade"]
        },
        {
          ids: ["poisoned-wind-globadiers-renegade"],
          requiresType: "characters",
          requires: ["warlock-engineer-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["hell-pit-abomination-renegade"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["doomwheel-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["warlock-engineer-renegade"],
          points: 1e3
        },
        {
          ids: ["warp-lightning-cannon-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["warlock-engineer-renegade"],
          points: 1e3
        },
        {
          ids: ["plagueclaw-catapult-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["plague-priest-renegade"],
          points: 1e3
        },
        {
          ids: ["plague-censer-bearers-renegade"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["plague-priest-renegade"],
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "grand-cathay": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["miao-ying"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: [
            "shugengan-lord",
            "gate-master",
            "lord-magistrate",
            "supreme-astromancer"
          ],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["jade-lancers-core"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requiresType: "characters",
          requires: ["gate-master", "gate-keeper"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["fire-rain-rocket-battery", "cathayan-grand-cannon"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["cathayan-sentinel-special"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requiresType: "characters",
          requires: ["shugengan-lord", "shugengan"]
        },
        {
          ids: ["sky-lantern-special"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requiresType: "characters",
          requires: ["lord-magistrate", "strategist"]
        }
      ]
    },
    rare: {
      maxPercent: 25
    },
    mercenaries: {
      maxPercent: 20
    },
    allies: { maxPercent: 25 }
  },
  "warriors-of-wind-and-field": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["gate-master", "lord-magistrate", "supreme-astromancer"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["peasant-levy"],
          min: 1
        },
        {
          ids: ["jade-warriors"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["fire-rain-rocket-battery", "cathayan-grand-cannon"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["jade-lancers"],
          min: 0,
          max: 1
        }
      ]
    },
    rare: {
      maxPercent: 25
    },
    mercenaries: {
      maxPercent: 20
    }
  },
  "jade-fleet": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["miao-ying"]
        },
        {
          ids: ["shugengan-lord", "lord-magistrate"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["jade-lancers-core"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["fire-rain-rocket-battery", "cathayan-grand-cannon"],
          min: 0,
          max: 3,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25
    },
    mercenaries: {
      maxPercent: 33,
      units: [
        {
          ids: [
            "captain-of-the-empire",
            "master-mage",
            "priest-of-sigmar",
            "priest-of-ulric"
          ],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["pistoliers", "outriders"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "renegade-crowns": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["renegade-prince"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["veteran-sellswords"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    special: {
      maxPercent: 33,
      units: [
        {
          ids: ["border-princes-mortar"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["border-princes-organ-gun", "border-princes-bombard"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["steam-tank"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["war-wagon"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: {
      maxPercent: 33,
      units: []
    },
    allies: {
      maxPercent: 25
    }
  }
};
var rules15 = {
  "cd-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["sorcerer-prophet", "infernal-castellan"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["black-orc-bigboss", "black-orc-warboss"],
          min: 0,
          max: 1
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["black-orc-mob"],
          min: 0,
          max: 1
        },
        {
          ids: ["infernal-ironsworn-core"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["infernal-castellan"],
          perUnit: true
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["iron-daemon"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["deathshrieker-rocket-launcher", "magma-cannon"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["hobgoblin-bolt-thrower"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["hobgoblin-wolf-raiders"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["hobgoblin-khan"],
          perUnit: true
        },
        {
          ids: ["bull-centaur-taur'ruk"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["dreadquake-mortar", "hellcannon"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["chaos-giant"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: {
      maxPercent: 20,
      units: [
        {
          ids: ["bonegrinder-giant"],
          min: 0,
          max: 1
        }
      ]
    },
    allies: { maxPercent: 25 }
  },
  "doc-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "bloodthirster",
            "great-unclean-one",
            "keeper-of-secrets",
            "lord-of-change"
          ],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["bloodthirster"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "bloodletters-of-khorne",
            "flesh-hounds-of-khorne",
            "flesh-hounds-of-khorne-core",
            "bloodcrushers-of-khorne",
            "skull-cannon-of-khorne"
          ],
          perUnit: true
        },
        {
          ids: ["great-unclean-one"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "plaguebearers-of-nurgle",
            "nurglings",
            "nurglings-core",
            "beasts-of-nurgle",
            "plague-drones-of-nurgle"
          ],
          perUnit: true
        },
        {
          ids: ["keeper-of-secrets"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "daemonettes-of-slaanesh",
            "seekers-of-slaanesh",
            "seekers-of-slaanesh-core",
            "fiends-of-slaanesh",
            "hellflayer-of-slaanesh",
            "seeker-chariot-of-slaanesh"
          ],
          perUnit: true
        },
        {
          ids: ["lord-of-change"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "pink-horrors-of-tzeentch",
            "blue-horrors-of-tzeentch",
            "pink-horrors-of-tzeentch-core",
            "blue-horrors-of-tzeentch-core",
            "brimstone-horrors-of-tzeentch-core",
            "flamers-of-tzeentch",
            "screamers-of-tzeentch",
            "burning-chariot-of-tzeentch"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-khorne"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "bloodletters-of-khorne",
            "flesh-hounds-of-khorne",
            "flesh-hounds-of-khorne-core",
            "bloodcrushers-of-khorne",
            "skull-cannon-of-khorne"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-nurgle"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "plaguebearers-of-nurgle",
            "nurglings",
            "nurglings-core",
            "beasts-of-nurgle",
            "plague-drones-of-nurgle"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-slaanesh"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "daemonettes-of-slaanesh",
            "seekers-of-slaanesh",
            "seekers-of-slaanesh-core",
            "fiends-of-slaanesh",
            "hellflayer-of-slaanesh",
            "seeker-chariot-of-slaanesh"
          ],
          perUnit: true
        },
        {
          ids: ["daemonic-herald-of-tzeentch"],
          min: 0,
          max: 1,
          requiresType: "all",
          requires: [
            "pink-horrors-of-tzeentch",
            "blue-horrors-of-tzeentch",
            "pink-horrors-of-tzeentch-core",
            "blue-horrors-of-tzeentch-core",
            "brimstone-horrors-of-tzeentch-core",
            "flamers-of-tzeentch",
            "screamers-of-tzeentch",
            "burning-chariot-of-tzeentch"
          ],
          perUnit: true
        },
        {
          ids: ["daemon-prince"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["flesh-hounds-of-khorne-core"],
          requiresGeneral: true,
          requires: [
            "bloodthirster",
            "daemonic-herald-of-khorne",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-khorne",
            unit: "daemon-prince"
          }
        },
        {
          ids: ["nurglings-core"],
          requiresGeneral: true,
          requires: [
            "great-unclean-one",
            "daemonic-herald-of-nurgle",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-nurgle",
            unit: "daemon-prince"
          }
        },
        {
          ids: ["seekers-of-slaanesh-core"],
          requiresGeneral: true,
          requires: [
            "keeper-of-secrets",
            "daemonic-herald-of-slaanesh",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-slaanesh",
            unit: "daemon-prince"
          }
        },
        {
          ids: [
            "blue-horrors-of-tzeentch-core",
            "brimstone-horrors-of-tzeentch-core"
          ],
          requiresGeneral: true,
          requires: [
            "lord-of-change",
            "daemonic-herald-of-tzeentch",
            "daemon-prince"
          ],
          requiresOption: {
            id: "daemon-of-tzeentch",
            unit: "daemon-prince"
          }
        }
      ]
    },
    special: {
      maxPercent: 50
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["skull-cannon-of-khorne"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    }
  },
  "de-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["dark-elf-dreadlord", "supreme-sorceress"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["witch-elves"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["death-hag"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["black-guard-of-naggarond"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["dark-elf-dreadlord", "dark-elf-master"],
          perUnit: true
        },
        {
          ids: ["cold-one-knights"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["scourgerunner-chariots", "cold-one-chariots"],
          min: 0,
          max: 2,
          points: 1e3
        },
        {
          ids: ["war-hydra", "kharybdiss"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["high-beastmaster"]
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["doomfire-warlocks"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["reaper-bolt-throwers"],
          min: 0,
          max: 2,
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "lm-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["slann-mage-priest"],
          min: 0,
          max: 1,
          points: 1500
        },
        {
          ids: ["saurus-oldblood"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["temple-guard"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["slann-mage-priest"]
        }
      ]
    },
    special: {
      maxPercent: 50
    },
    rare: {
      maxPercent: 25
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "ok-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["tyrant", "slaughtermaster"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["maneaters"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["mournfang-cavalry"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["ironblaster"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["thundertusk-riders"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["stonehorn-riders"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  },
  "vc-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: [
            "vampire-count",
            "vampire-thrall",
            "master-necromancer",
            "necromantic-acolyte",
            "strigoi-ghoul-king"
          ],
          min: 1
        },
        {
          ids: ["vampire-count", "master-necromancer", "strigoi-ghoul-king"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["wight-king", "tomb-banshee"],
          min: 0,
          max: 1,
          points: 1e3
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["grave-guard", "black-knights"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["wight-king", "wight-lord"]
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["grave-guard", "black-knights"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["crypt-horrors", "fell-bats"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["corpse-cart"],
          min: 0,
          max: 3
        },
        {
          ids: ["spirit-hosts"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["cairn-wraith", "tomb-banshee"],
          perUnit: true
        },
        {
          ids: ["vargheists", "terrorgheist"],
          min: 0,
          max: 1,
          requiresGeneral: true,
          requires: ["strigoi-ghoul-king"]
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["vargheists"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["black-coach"],
          min: 0,
          max: 2
        },
        {
          ids: ["terrorgheist", "varghulf"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["blood-knights"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["hexwraiths"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["cairn-wraith", "tomb-banshee"],
          perUnit: true
        }
      ]
    },
    allies: { maxPercent: 25 }
  },
  "sk-renegade": {
    characters: {
      maxPercent: 50,
      units: [
        {
          ids: ["skaven-warlord"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["grey-seer"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["plague-priest"],
          requiresType: "all",
          requires: ["plague-monks", "plague-monks-core"],
          perUnit: true
        }
      ]
    },
    core: {
      minPercent: 25,
      units: [
        {
          ids: ["stormvermin"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["skaven-warlord"]
        },
        {
          ids: ["plague-monks-core"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["plague-priest"]
        },
        {
          ids: ["plague-monks-core", "stormvermin"],
          min: 0,
          max: 1
        }
      ]
    },
    special: {
      maxPercent: 50,
      units: [
        {
          ids: ["warplock-jezzails"],
          requiresType: "characters",
          requires: ["warlock-engineer"]
        },
        {
          ids: ["poisoned-wind-globadiers"],
          requiresType: "characters",
          requires: ["warlock-engineer"]
        }
      ]
    },
    rare: {
      maxPercent: 25,
      units: [
        {
          ids: ["hell-pit-abomination"],
          min: 0,
          max: 1,
          points: 1e3
        },
        {
          ids: ["doomwheel"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["warlock-engineer"],
          points: 1e3
        },
        {
          ids: ["warp-lightning-cannon"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["warlock-engineer"],
          points: 1e3
        },
        {
          ids: ["plagueclaw-catapult"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["plague-priest"],
          points: 1e3
        },
        {
          ids: ["plague-censer-bearers"],
          min: 0,
          max: 1,
          requiresType: "characters",
          requires: ["plague-priest"],
          points: 1e3
        }
      ]
    },
    mercenaries: { maxPercent: 20 },
    allies: { maxPercent: 25 }
  }
};
var getMaxPercentData = ({
  type,
  armyPoints,
  points,
  armyComposition
}) => {
  const categoryData = rules[armyComposition] ? rules[armyComposition][type] : rules["grand-army"][type];
  if (!categoryData) {
    return null;
  }
  const maxPercent = categoryData.maxPercent;
  const maxPoints = Math.floor(armyPoints / 100 * maxPercent);
  return {
    points: maxPoints,
    overLimit: points > maxPoints,
    diff: points > maxPoints ? Math.ceil(points - maxPoints) : 0
  };
};
var getMinPercentData = ({
  type,
  armyPoints,
  points,
  armyComposition
}) => {
  const minPercent = rules[armyComposition] ? rules[armyComposition][type].minPercent : rules["grand-army"][type].minPercent;
  const minPoints = Math.floor(armyPoints / 100 * minPercent);
  return {
    points: minPoints,
    overLimit: points <= minPoints,
    diff: points <= minPoints ? Math.ceil(minPoints - points) : 0
  };
};
var getUnitRulesByCategory = (armyComp, category, version, dynasty) => {
  const rulesToUse = version === "1.5" ? rules15 : rules;
  const unitRules = rulesToUse[armyComp] ? rulesToUse[armyComp][category]?.units || [] : rulesToUse["grand-army"][category]?.units || [];
  return [...unitRules, ...getDynastyUnitRules(dynasty, armyComp, category)];
};

// zrodla/owb/src/utils/validation-checks.js
var DIVIDED_MARKS = [
  "Mark of Khorne",
  "Mark of Nurgle",
  "Mark of Slaanesh",
  "Mark of Tzeentch"
];
var oneGeneral = (list) => {
  const errors = [];
  const generals = getGenerals(list);
  if (generals.length < 1) {
    errors.push({
      message: "misc.error.noGeneral",
      section: "characters"
    });
  } else if (generals.length > 1) {
    errors.push({
      message: "misc.error.multipleGenerals",
      section: "characters"
    });
  }
  return errors;
};
var generalLeadership = (list) => {
  const errors = [];
  let highestLeadership = 0;
  const generals = getGenerals(list);
  if (generals.length === 1) {
    if (list?.characters?.length) {
      list.characters.forEach((unit) => {
        if (unit.command && unit.command.find(
          (command) => command.name_en === "General" && (!command.armyComposition || equalsOrIncludes(
            command.armyComposition,
            list.armyComposition
          ))
        )) {
          const leadership = getUnitLeadership({ unit, list });
          if (leadership && leadership > highestLeadership) {
            highestLeadership = leadership;
          }
        }
      });
    }
    const unitLeadership = getUnitLeadership({ unit: generals[0], list });
    if (unitLeadership && unitLeadership < highestLeadership) {
      errors.push({
        message: "misc.error.generalLeadership",
        section: "characters"
      });
    }
  }
  return errors;
};
var maxOneBSB = (list) => {
  const errors = [];
  const BSBs = list.characters?.length ? list.characters.filter(
    (unit) => unit.command && unit.command.find(
      (command) => command.active && command.name_en.includes("Battle Standard Bearer")
    )
  ) : [];
  if (BSBs.length > 1) {
    errors.push({
      message: "misc.error.multipleBSBs",
      section: "characters"
    });
  }
  return errors;
};
var hierophantChecks = (list) => {
  let hasArchHierophant = false;
  if (list.compositionRule && list.compositionRule === "battle-march") {
    hasArchHierophant = list?.characters?.length ? list.characters.find(
      (unit) => unit.command && unit.command.find(
        (command) => command.active && command.name_en === "General" && command.options?.find(
          (commandSubOption) => commandSubOption.active && commandSubOption.name_en === "The Arch Hierophant"
        )
      )
    ) : false;
  }
  const hierophants = list?.characters?.length ? list.characters.filter(
    (unit) => unit.command && unit.command.find(
      (command) => command.active && command.name_en === "The Hierophant"
    )
  ) : [];
  if (hasArchHierophant) {
    if (hierophants.length > 0) {
      return [
        {
          message: "misc.error.multipleHierophants",
          section: "characters"
        }
      ];
    } else {
      return [];
    }
  } else if (hierophants.length < 1) {
    return [
      {
        message: "misc.error.noHierophant",
        section: "characters"
      }
    ];
  } else if (hierophants.length > 1) {
    return [
      {
        message: "misc.error.multipleHierophants",
        section: "characters"
      }
    ];
  } else {
    let highestLichePriestLevel = 0;
    if (list?.characters?.length) {
      list.characters.forEach((unit) => {
        if (unit.command && unit.command?.find(
          (command) => command.name_en === "The Hierophant" && (!command.armyComposition || equalsOrIncludes(
            command.armyComposition,
            list.armyComposition
          ))
        )) {
          const hasLanguageOfThePriests2 = (unit.name_en === "Tomb King" || unit.name_en === "Tomb Prince") && unit.command[0].options?.find(
            (option) => option.name_en === "Arise!, Level 1 Wizard" && option.active
          ) !== void 0;
          const wizardLevel = unit.name_en === "Settra the Imperishable" || hasLanguageOfThePriests2 ? 6 : getWizardLevels(unit).lastIndexOf(1);
          if (wizardLevel && wizardLevel > highestLichePriestLevel) {
            highestLichePriestLevel = wizardLevel;
          }
        }
      });
    }
    const hasLanguageOfThePriests = (hierophants[0].name_en === "Tomb King" || hierophants[0].name_en === "Tomb Prince") && hierophants[0].command[0].options?.find(
      (option) => option.name_en === "Arise!, Level 1 Wizard" && option.active
    ) !== void 0;
    const hierophantLevel = hierophants[0].name_en === "Settra the Imperishable" || hasLanguageOfThePriests ? 6 : getWizardLevels(hierophants[0]).lastIndexOf(1);
    if (hierophantLevel < highestLichePriestLevel) {
      return [
        {
          message: "misc.error.hierophantLevel",
          section: "characters"
        }
      ];
    } else {
      return [];
    }
  }
};
var generalIsHierophant = (list) => {
  const errors = [];
  const generals = getGenerals(list);
  if (generals.length === 1) {
    const isHierophant = generals[0].command.find(
      (command) => command.active && command.name_en === "The Hierophant"
    );
    if (!isHierophant) {
      errors.push({
        message: "misc.error.hierophantGeneral",
        section: "characters"
      });
    }
  }
  return errors;
};
var generalIsWizard = (list) => {
  const errors = [];
  const generals = getGenerals(list);
  if (generals.length === 1) {
    if (getWizardLevels(generals[0]).lastIndexOf(1) < 0) {
      errors.push({
        message: "misc.error.wizardGeneral",
        section: "characters"
      });
    }
  }
  return errors;
};
function createMinNonCharacters(minNum, notCountedTypes, errorMsg) {
  return (list) => {
    const allUnits = [
      ...list.core || [],
      ...list.special || [],
      ...list.rare || [],
      ...list.mercenaries || [],
      ...list.allies || []
    ];
    const count = allUnits.filter((unit) => unit.unitType !== "characters").filter((unit) => {
      const ruleData = getUnitRuleData(unit.name_en);
      return !notCountedTypes.includes(ruleData?.troopType);
    }).length;
    if (count < minNum) {
      return [
        {
          message: errorMsg,
          section: "global"
        }
      ];
    } else {
      return [];
    }
  };
}
function createMaxPointsSingleUnit(maxPoints, unitCategory, errorMsg, skipNamed) {
  return (list) => {
    const errors = [];
    list[unitCategory] && list[unitCategory].forEach((unit) => {
      if (!(!!skipNamed && unit.named)) {
        const unitPoints = getUnitPoints(
          { ...unit, type: unitCategory },
          {
            armyComposition: list.armyComposition || list.army
          }
        );
        if (unitPoints > maxPoints) {
          errors.push({
            message: errorMsg,
            section: unitCategory
          });
        }
      }
    });
    return errors;
  };
}
var grandMeleeWizardLimits = (list) => {
  const errors = [];
  const level3Max = Math.floor(list.points / 1e3);
  const level4Max = Math.floor(list.points / 2e3);
  let characterWizards = [0, 0, 0, 0, 0];
  let specialWizards = [0, 0, 0, 0, 0];
  let rareWizards = [0, 0, 0, 0, 0];
  let totalWizards = [0, 0, 0, 0, 0];
  list?.characters && list.characters.forEach((unit) => {
    if (!unit.named) {
      getWizardLevels(unit).forEach((numberAtThisLevel, level) => {
        characterWizards[level] += numberAtThisLevel;
        totalWizards[level] += numberAtThisLevel;
      });
    }
  });
  list?.special && list.special.forEach((unit) => {
    if (!unit.named) {
      getWizardLevels(unit).forEach((numberAtThisLevel, level) => {
        specialWizards[level] += numberAtThisLevel;
        totalWizards[level] += numberAtThisLevel;
      });
    }
  });
  list?.rare && list.rare.forEach((unit) => {
    if (!unit.named) {
      getWizardLevels(unit).forEach((numberAtThisLevel, level) => {
        rareWizards[level] += numberAtThisLevel;
        totalWizards[level] += numberAtThisLevel;
      });
    }
  });
  if (totalWizards[4] > level4Max) {
    if (characterWizards[4] > 0) {
      errors.push({
        message: "misc.error.grandMeleeLevel4",
        section: "characters"
      });
    }
    if (specialWizards[4] > 0) {
      errors.push({
        message: "misc.error.grandMeleeLevel4",
        section: "special"
      });
    }
    if (rareWizards[4] > 0) {
      errors.push({
        message: "misc.error.grandMeleeLevel4",
        section: "rare"
      });
    }
  }
  if (totalWizards[3] > level3Max) {
    if (characterWizards[3] > 0) {
      errors.push({
        message: "misc.error.grandMeleeLevel3",
        section: "characters"
      });
    }
    if (specialWizards[3] > 0) {
      errors.push({
        message: "misc.error.grandMeleeLevel3",
        section: "special"
      });
    }
    if (rareWizards[3] > 0) {
      errors.push({
        message: "misc.error.grandMeleeLevel3",
        section: "rare"
      });
    }
  }
  return errors;
};
var grandMeleeMaxModelsSingleUnit = (list) => {
  const unitEntries = getArmyModelEntries(list);
  const totalModels = unitEntries.reduce(
    (total, { models }) => total + models,
    0
  );
  if (totalModels <= 0) {
    return [];
  }
  return unitEntries.filter(({ models }) => models > totalModels / 2).map(({ section }) => ({
    message: "misc.error.grandMelee50Models",
    section
  }));
};
function createLimitUnitRepeats(max, unitCategory, errorMsg) {
  return (list, language) => {
    const errors = [];
    const restrictedUnits = [];
    list[unitCategory] && list[unitCategory].forEach((unit) => {
      const unitRules = getUnitRulesByCategory(
        list.armyComposition,
        unitCategory,
        list.version,
        list.dynasty
      );
      const restrictions = Boolean(
        unitRules && (unitRules.find(
          (ruleUnit) => ruleUnit.ids.includes(unit.id.split(".")[0])
        )?.max || unitRules.find(
          (ruleUnit) => ruleUnit.ids.includes(unit.id.split(".")[0])
        )?.min)
      );
      const count = list[unitCategory].filter(
        (targetUnit) => targetUnit.id.split(".")[0] === unit.id.split(".")[0] || hasSharedCombinedArmsLimit(targetUnit, unit)
      ).length;
      if (!restrictions && count > max && !restrictedUnits.find(
        (restrictedUnit) => restrictedUnit.id === unit.id.split(".")[0]
      )) {
        restrictedUnits.push({
          id: unit.id.split(".")[0],
          name: getUnitName({ unit, language }),
          section: unitCategory,
          diff: count - max
        });
      }
    });
    restrictedUnits.forEach((restrictedUnit) => {
      errors.push({
        message: errorMsg,
        section: restrictedUnit.section,
        diff: restrictedUnit.diff,
        name: restrictedUnit.name
      });
    });
    return errors;
  };
}
var theShadowGrows = (list) => {
  const characterMarkCounts = countActiveMarks(list?.characters);
  const coreMarks = countActiveMarks(list?.core);
  const specialMarks = countActiveMarks(list?.special);
  const rareMarks = countActiveMarks(list?.rare);
  const errors = [];
  const allKeys = /* @__PURE__ */ new Set([
    ...Object.keys(characterMarkCounts ?? {}),
    ...Object.keys(coreMarks ?? {}),
    ...Object.keys(specialMarks ?? {}),
    ...Object.keys(rareMarks ?? {})
  ]);
  for (const mark of allKeys) {
    const charCount = characterMarkCounts?.[mark] ?? 0;
    const coreCount = coreMarks?.[mark] ?? 0;
    const specialCount = specialMarks?.[mark] ?? 0;
    const rareCount = rareMarks?.[mark] ?? 0;
    const armyCount = coreCount + specialCount + rareCount;
    if (charCount !== armyCount) {
      const involvedSections = [
        "characters",
        ...coreCount > 0 ? ["core"] : [],
        ...specialCount > 0 ? ["special"] : [],
        ...rareCount > 0 ? ["rare"] : []
      ];
      involvedSections.forEach(
        (section) => errors.push({
          message: "misc.error.shadowGrows",
          section,
          name: mark,
          min: charCount,
          max: armyCount
        })
      );
    }
  }
  return errors;
};
var countActiveMarks = (items) => {
  const flattenOptions = (optionList) => {
    if (!Array.isArray(optionList)) return [];
    return optionList.flatMap((opt) => {
      if (!opt) return [];
      return [
        opt,
        ...flattenOptions(opt.options)
        // Recursively unpack deeper levels
      ];
    });
  };
  const allRootOptions = (items ?? []).flatMap((item) => item?.options ?? []);
  const completelyFlatOptions = flattenOptions(allRootOptions);
  return completelyFlatOptions.filter(
    (subOption) => subOption?.active && DIVIDED_MARKS.includes(subOption?.name_en)
  ).reduce((acc, subOption) => {
    const name = subOption.name_en;
    acc[name] = (acc[name] ?? 0) + 1;
    return acc;
  }, {});
};
var hasSharedCombinedArmsLimit = (otherUnit, unitToValidate) => {
  return otherUnit.sharedCombinedArmsUnits && otherUnit.sharedCombinedArmsUnits.includes(unitToValidate.id.split(".")[0]);
};
var unitCategories = [
  "lords",
  "heroes",
  "characters",
  "core",
  "special",
  "rare",
  "mercenaries",
  "allies"
];
var getModelCount = (unit) => {
  const modelCount = Number(unit?.strength || unit?.minimum || 1);
  return Number.isFinite(modelCount) ? modelCount : 1;
};
var getArmyModelEntries = (list) => {
  return unitCategories.flatMap(
    (section) => (list[section] || []).flatMap((unit) => [
      {
        section,
        models: getModelCount(unit)
      },
      ...(unit.detachments || []).map((detachment) => ({
        section,
        models: getModelCount(detachment)
      }))
    ])
  );
};
var getWizardLevels = (unitToCheck) => {
  let wizardLevels = [0, 0, 0, 0, 0];
  incrementLevels([unitToCheck], wizardLevels);
  incrementLevels(unitToCheck.command, wizardLevels);
  incrementLevels(unitToCheck.mounts, wizardLevels);
  return wizardLevels;
};
function incrementLevels(listOfOptionHolders, wizardLevels) {
  if (listOfOptionHolders && listOfOptionHolders.length) {
    listOfOptionHolders.filter((optionHolder) => optionHolder.options).flatMap((optionHolder) => optionHolder.options).filter((option) => option.active).forEach((activeOption) => {
      const match = activeOption.name_en.toLowerCase().match(/level\s*(\d+)\s*wizard/);
      if (match && match[1]) {
        wizardLevels[parseInt(match[1], 10)]++;
      }
      activeOption.options && incrementLevels([activeOption], wizardLevels);
    });
  }
}
var dynastyChecks = (list, language) => {
  const errors = [];
  const { maxTroopTypes, mountedCharacters, upgrades } = dynastyRules[list.dynasty] || {};
  const isBattleMarch = Boolean(list.compositionRule?.includes("battle-march"));
  const units = ["core", "special", "rare", "mercenaries"].flatMap(
    (section) => (list[section] || []).map((unit) => ({ unit, section }))
  );
  const getMax = ({ max, points }) => points ? Math.max(Math.floor(list.points / points) * max, isBattleMarch ? 1 : 0) : max;
  units.forEach(({ unit, section }) => {
    const unitDynasty = unit.armyComposition?.[list.armyComposition]?.dynasty;
    if (!unit.army && !matchesRestriction(unitDynasty, list.dynasty)) {
      errors.push({
        message: "misc.error.dynastyUnit",
        section,
        name: getUnitName({ unit, language })
      });
    }
  });
  if (maxTroopTypes) {
    const matchingUnits = units.filter(
      ({ unit }) => maxTroopTypes.types.includes(getUnitRuleData(unit.name_en)?.troopType)
    );
    const max = getMax(maxTroopTypes);
    if (matchingUnits.length > max) {
      errors.push({
        message: "misc.error.dynastyMonsters",
        section: "global",
        diff: matchingUnits.length - max
      });
    }
  }
  if (mountedCharacters) {
    const { mounts, general, min, points } = mountedCharacters;
    const generals = getGenerals(list);
    const isMounted = (unit) => Boolean(
      unit.mounts?.find(
        (mount) => mount.active && mounts.includes(mount.name_en)
      )
    );
    const allMounts = list.characters.flatMap((unit) => unit.mounts || []);
    const mountNames = joinWithOr(
      mounts.map(
        (name_en) => getUnitName({
          unit: allMounts.find((mount) => mount.name_en === name_en) || {
            name_en
          },
          language
        })
      )
    );
    const minMounted = Math.floor(list.points / points) * min;
    const mounted = list.characters.filter(
      (unit) => !generals.includes(unit) && isMounted(unit)
    );
    if (general && generals.length > 0 && !generals.every(isMounted)) {
      errors.push({
        message: "misc.error.dynastyGeneralMount",
        section: "characters",
        name: mountNames
      });
    }
    if (mounted.length < minMounted) {
      errors.push({
        message: "misc.error.dynastyCharacterMounts",
        section: "characters",
        name: mountNames,
        min: minMounted
      });
    }
  }
  (upgrades || []).forEach((upgrade) => {
    const getUpgrade = (unit) => unit.options?.find((option) => option.id === upgrade.id && option.active);
    const upgradedUnits = units.filter(({ unit }) => getUpgrade(unit));
    if (upgradedUnits.length === 0) {
      return;
    }
    const { unit: upgradedUnit, section } = upgradedUnits[0];
    const max = getMax(upgrade);
    const name = getUnitName({ unit: getUpgrade(upgradedUnit), language });
    if (upgradedUnits.length > max) {
      errors.push({
        message: "misc.error.maxUnits",
        section,
        name,
        diff: upgradedUnits.length - max
      });
    }
    if (upgrade.notLargestUnit) {
      const getSize = (unit) => Number(unit.strength || unit.minimum);
      const unitId = upgradedUnit.id.split(".")[0];
      const otherSizes = units.filter(
        ({ unit }) => unit.id.split(".")[0] === unitId && !getUpgrade(unit)
      ).map(({ unit }) => getSize(unit));
      if (upgradedUnits.some(({ unit }) => getSize(unit) > Math.max(0, ...otherSizes))) {
        errors.push({
          message: "misc.error.dynastyLargestUnit",
          section,
          name,
          option: getUnitName({
            unit: { ...upgradedUnit, name: void 0 },
            language
          })
        });
      }
    }
  });
  return errors;
};

// zrodla/owb/src/utils/validation.js
var validateList = ({ list, language, intl }) => {
  let errors = [];
  let checks = [oneGeneral, generalLeadership, maxOneBSB];
  if (list.compositionRule && list.compositionRule.includes("grand-melee")) {
    checks.push(
      createMaxPointsSingleUnit(
        0.25 * list.points,
        "characters",
        "misc.error.grandMelee25",
        true
      )
    );
    checks.push(
      createMaxPointsSingleUnit(
        0.25 * list.points,
        "core",
        "misc.error.grandMelee25",
        true
      )
    );
    checks.push(
      createMaxPointsSingleUnit(
        0.25 * list.points,
        "special",
        "misc.error.grandMelee25",
        true
      )
    );
    checks.push(
      createMaxPointsSingleUnit(
        0.25 * list.points,
        "rare",
        "misc.error.grandMelee25",
        true
      )
    );
    checks.push(
      createMaxPointsSingleUnit(
        0.25 * list.points,
        "mercenaries",
        "misc.error.grandMelee25",
        true
      )
    );
    checks.push(grandMeleeWizardLimits);
    checks.push(grandMeleeMaxModelsSingleUnit);
  }
  if (list.compositionRule && list.compositionRule.includes("combined-arms")) {
    const additionalUnits = Math.max(
      Math.floor((list.points - 2e3) / 1e3),
      0
    );
    checks.push(
      createLimitUnitRepeats(
        3 + additionalUnits,
        "characters",
        "misc.error.maxUnits"
      )
    );
    checks.push(
      createLimitUnitRepeats(
        4 + additionalUnits,
        "core",
        "misc.error.maxUnits"
      )
    );
    checks.push(
      createLimitUnitRepeats(
        3 + additionalUnits,
        "special",
        "misc.error.maxUnits"
      )
    );
    checks.push(
      createLimitUnitRepeats(
        2 + additionalUnits,
        "rare",
        "misc.error.maxUnits"
      )
    );
    checks.push(
      createLimitUnitRepeats(
        2 + additionalUnits,
        "mercenaries",
        "misc.error.maxUnits"
      )
    );
  }
  if (list.compositionRule && list.compositionRule.includes("battle-march")) {
    checks.push(
      createMinNonCharacters(
        2,
        ["WB", "Sw"],
        "misc.error.notEnoughNonCharactersBattleMarch"
      )
    );
    checks.push(
      createMaxPointsSingleUnit(
        0.25 * list.points,
        "characters",
        "misc.error.battleMarch25PercentPerCharacter",
        false
      )
    );
    checks.push(
      createMaxPointsSingleUnit(
        0.35 * list.points,
        "core",
        "misc.error.battleMarch35PercentPerCore",
        false
      )
    );
    checks.push(
      createMaxPointsSingleUnit(
        0.3 * list.points,
        "special",
        "misc.error.battleMarch30PercentPerSpecial",
        false
      )
    );
    checks.push(
      createMaxPointsSingleUnit(
        0.25 * list.points,
        "rare",
        "misc.error.battleMarch25PercentPerRare",
        false
      )
    );
    checks.push(
      createMaxPointsSingleUnit(
        0.25 * list.points,
        "mercenaries",
        "misc.error.battleMarch25PercentPerMercenary",
        false
      )
    );
  } else {
    checks.push(
      createMinNonCharacters(
        3,
        ["WM", "WB", "Sw"],
        "misc.error.notEnoughNonCharacters"
      )
    );
  }
  if (list?.army === "tomb-kings-of-khemri") {
    checks.push(hierophantChecks);
    checks.push(dynastyChecks);
    if (list.armyComposition === "mortuary-cults") {
      checks.push(generalIsHierophant);
    }
  }
  if (list?.army === "warriors-of-chaos") {
    if (list.armyComposition === "heralds-of-darkness" || list.armyComposition === "hordes-of-chaos") {
      checks.push(theShadowGrows);
    }
  }
  if (list?.army === "vampire-counts") {
    checks.push(generalIsWizard);
  }
  for (let check of checks) {
    errors = errors.concat(check(list, language, intl));
  }
  let used0XUnits = [];
  const checkRules = ({ ruleUnit, type }) => {
    const compRule = list?.compositionRule || "open-war";
    if (ruleUnit.compositionRule && !ruleUnit.compositionRule.includes(compRule)) {
      return;
    }
    const generals = getGenerals(list);
    const unitsInList = (ruleUnit?.requiredByType === "all" ? [...list.characters, ...list.core, ...list.special, ...list.rare] : list[type]).filter(
      (unit) => ruleUnit.ids && ruleUnit.ids.includes(unit.id.split(".")[0])
    );
    const requiredUnitsInList = ruleUnit.requiresType && (ruleUnit.requiresType === "all" ? [...list.characters, ...list.core, ...list.special, ...list.rare] : list[ruleUnit.requiresType]).filter(
      (unit) => ruleUnit.requires && ruleUnit.requires.includes(unit.id.split(".")[0])
    );
    const namesInList = joinWithOr(
      uniq(unitsInList.map((unit) => getUnitName({ unit, language })))
    );
    const unitNames = ruleUnit.min > 0 && joinWithOr(
      uniq(
        ruleUnit.ids.map((id) => {
          const name = intl.formatMessage({
            id: id.replace("-renegade", "")
          });
          return getUnitName({ unit: { name }, language });
        })
      )
    );
    const requiredNames = ruleUnit.requires && joinWithOr(
      uniq(
        ruleUnit.requires.map((id) => {
          const name = intl.formatMessage({
            id: id.replace("-renegade", "").replace("-rare", "").replace("-special", "")
          });
          return getUnitName({ unit: { name }, language });
        })
      )
    );
    const points = ruleUnit.points;
    const min = points ? Math.floor(list.points / points) * ruleUnit.min : ruleUnit.min;
    const max = points ? Math.floor(list.points / points) * ruleUnit.max : ruleUnit.max;
    if ((!ruleUnit.requires || ruleUnit.requires && ruleUnit.requiresGeneral) && unitsInList.length < min) {
      errors.push({
        message: "misc.error.minUnits",
        section: type,
        name: unitNames,
        min
      });
    }
    if ((!ruleUnit.requires || ruleUnit.requires && ruleUnit.requiresGeneral) && unitsInList.length > max && !(list.compositionRule && list.compositionRule.includes("battle-march") && points)) {
      errors.push({
        message: "misc.error.maxUnits",
        section: type,
        name: namesInList,
        diff: unitsInList.length - max
      });
    }
    if (unitsInList.length > max && points && list.compositionRule && list.compositionRule.includes("battle-march") && used0XUnits.length > 1) {
      errors.push({
        message: "misc.error.battleMarchMultiple0XUnits",
        section: type
      });
    }
    if (ruleUnit.requiresGeneral && unitsInList.length > 0) {
      const matchingGeneral = generals.find((general) => {
        return ruleUnit.requires.includes(general.id.split(".")[0]);
      });
      !matchingGeneral && errors.push({
        message: "misc.error.requiresGeneral",
        section: type,
        name: requiredNames
      });
      if (ruleUnit.requiresOption) {
        const generalWithOption = generals.filter(
          (general) => ruleUnit.requiresOption.unit === general.id.split(".")[0]
        ).find(
          (general) => general.options.find(
            (option) => option.id === ruleUnit.requiresOption.id && option.active
          )
        );
        if (!generalWithOption && matchingGeneral && matchingGeneral.id.split(".")[0] === ruleUnit.requiresOption.unit) {
          errors.push({
            message: "misc.error.requiresOption",
            section: type,
            name: intl.formatMessage({ id: ruleUnit.requiresOption.unit }),
            option: intl.formatMessage({ id: ruleUnit.requiresOption.id })
          });
        }
      }
    }
    if (ruleUnit.requiresIfGeneral && generals.length > 0) {
      const requiredUnitsByGeneralInList = [
        ...list.characters,
        ...list.core,
        ...list.special,
        ...list.rare
      ].filter(
        (unit) => ruleUnit.requiresIfGeneral && ruleUnit.requiresIfGeneral.includes(unit.id.split(".")[0])
      );
      if (requiredUnitsByGeneralInList.length === 0) {
        errors.push({
          message: "misc.error.requiresUnits",
          section: type,
          name: ruleUnit.requiresIfGeneral,
          diff: 1
        });
      }
    }
    if (ruleUnit.requiresMounted && unitsInList.length > 0) {
      const charactersNotMounted = unitsInList.filter(
        (character) => !Boolean(
          character.mounts.find(
            (mount) => mount.active && mount.name_en !== "On foot"
          )
        )
      );
      const requiredNames2 = joinWithAnd(
        charactersNotMounted.map((unit) => getUnitName({ unit, language }))
      );
      charactersNotMounted.length && errors.push({
        message: "misc.error.requiresMounted",
        section: type,
        name: requiredNames2
      });
    }
    if (ruleUnit.requiresOption) {
      const charactersInList = unitsInList.filter(
        (character) => ruleUnit.requiresOption.unit === character.id.split(".")[0]
      );
      const characterWithOption = charactersInList.find(
        (character) => character.options.find(
          (option) => option.id === ruleUnit.requiresOption.id && option.active
        )
      );
      if (charactersInList.length && !characterWithOption) {
        errors.push({
          message: "misc.error.requiresOption",
          section: type,
          name: intl.formatMessage({ id: ruleUnit.requiresOption.unit }),
          option: intl.formatMessage({ id: ruleUnit.requiresOption.id })
        });
      }
    }
    if (ruleUnit.requiresCommand) {
      const charactersInList = unitsInList.filter(
        (character) => ruleUnit.requiresCommand.unit === character.id.split(".")[0]
      );
      const characterWithCommand = charactersInList.find(
        (character) => character.command.find(
          (command) => command.id === ruleUnit.requiresCommand.id && command.active
        )
      );
      if (charactersInList.length && !characterWithCommand) {
        errors.push({
          message: "misc.error.requiresCommand",
          section: type,
          name: intl.formatMessage({ id: ruleUnit.requiresCommand.unit }),
          command: intl.formatMessage({ id: ruleUnit.requiresCommand.id })
        });
      }
    }
    if (!ruleUnit.requiresGeneral && ruleUnit.requires) {
      if (!max && ruleUnit.perUnit && unitsInList.length < min) {
        errors.push({
          message: "misc.error.minUnits",
          section: type,
          name: unitNames,
          min
        });
      }
      if (max && ruleUnit.perUnit && unitsInList.length > requiredUnitsInList.length * max) {
        errors.push({
          message: "misc.error.requiresUnits",
          section: type,
          name: requiredNames,
          diff: unitsInList.length - requiredUnitsInList.length * max
        });
      } else if (!max && ruleUnit.perUnit && unitsInList.length > requiredUnitsInList.length + min) {
        errors.push({
          message: "misc.error.requiresUnits",
          section: type,
          name: requiredNames,
          diff: unitsInList.length - requiredUnitsInList.length - min
        });
      } else if (!ruleUnit.perUnit && !requiredUnitsInList.length && unitsInList.length > 0) {
        errors.push({
          message: "misc.error.requiresUnits",
          section: type,
          name: requiredNames,
          diff: 1
        });
      }
      if (!ruleUnit.perUnit && unitsInList.length > max && !(list.compositionRule && list.compositionRule.includes("battle-march") && points)) {
        errors.push({
          message: "misc.error.maxUnits",
          section: type,
          name: namesInList,
          diff: unitsInList.length - max
        });
      }
    }
    if (ruleUnit.requiresMagicItem && unitsInList.length > 0) {
      let hasMagicItem;
      generals.forEach((unit) => {
        unit.items.forEach((itemCategory) => {
          if (itemCategory.selected.find(
            (item) => item.name_en.replace(/ /g, "-").toLowerCase() === ruleUnit.requiresMagicItem
          )) {
            hasMagicItem = true;
          }
        });
      });
      !hasMagicItem && errors.push({
        message: "misc.error.requiresMagicItem",
        section: type,
        name: intl.formatMessage({ id: ruleUnit.requiresMagicItem })
      });
    }
  };
  const checkFor0XRules = ({ ruleUnit, type }) => {
    const unitsInList = (ruleUnit?.requiredByType === "all" ? [...list.characters, ...list.core, ...list.special, ...list.rare] : list[type]).filter(
      (unit) => ruleUnit.ids && ruleUnit.ids.includes(unit.id.split(".")[0])
    );
    if (ruleUnit.max > 0 && ruleUnit.points === 1e3 && unitsInList.length > 0) {
      used0XUnits = [
        ...used0XUnits,
        ...unitsInList.map((unit) => unit.id.split(".")[0])
      ];
    }
  };
  const characterUnitsRules = getUnitRulesByCategory(
    list.armyComposition,
    "characters",
    list.version,
    list.dynasty
  );
  const coreUnitsRules = getUnitRulesByCategory(
    list.armyComposition,
    "core",
    list.version,
    list.dynasty
  );
  const specialUnitsRules = getUnitRulesByCategory(
    list.armyComposition,
    "special",
    list.version,
    list.dynasty
  );
  const rareUnitsRules = getUnitRulesByCategory(
    list.armyComposition,
    "rare",
    list.version,
    list.dynasty
  );
  const alliesUnitsRules = getUnitRulesByCategory(
    list.armyComposition,
    "allies",
    list.version,
    list.dynasty
  );
  const mercenariesUnitsRules = getUnitRulesByCategory(
    list.armyComposition,
    "mercenaries",
    list.version,
    list.dynasty
  );
  characterUnitsRules.forEach((ruleUnit) => {
    checkFor0XRules({ ruleUnit, type: "characters" });
  });
  coreUnitsRules.forEach((ruleUnit) => {
    checkFor0XRules({ ruleUnit, type: "core" });
  });
  specialUnitsRules.forEach((ruleUnit) => {
    checkFor0XRules({ ruleUnit, type: "special" });
  });
  rareUnitsRules.forEach((ruleUnit) => {
    checkFor0XRules({ ruleUnit, type: "rare" });
  });
  alliesUnitsRules.forEach((ruleUnit) => {
    checkFor0XRules({ ruleUnit, type: "allies" });
  });
  mercenariesUnitsRules.forEach((ruleUnit) => {
    checkFor0XRules({ ruleUnit, type: "mercenaries" });
  });
  characterUnitsRules.forEach((ruleUnit) => {
    checkRules({ ruleUnit, type: "characters" });
  });
  coreUnitsRules.forEach((ruleUnit) => {
    checkRules({ ruleUnit, type: "core" });
  });
  specialUnitsRules.forEach((ruleUnit) => {
    checkRules({ ruleUnit, type: "special" });
  });
  rareUnitsRules.forEach((ruleUnit) => {
    checkRules({ ruleUnit, type: "rare" });
  });
  alliesUnitsRules.forEach((ruleUnit) => {
    checkRules({ ruleUnit, type: "allies" });
  });
  mercenariesUnitsRules.forEach((ruleUnit) => {
    checkRules({ ruleUnit, type: "mercenaries" });
  });
  return errors;
};

// zrodla/owb/src/utils/magic-item-limitations.js
var isMultipleAllowedItem = ({ stackable, maximum }) => Boolean(stackable || maximum);
var maxAllowedOfItem = (magicItem, selectedAmount, unitPointsRemaining) => {
  if (!magicItem.stackable && !magicItem.maximum) {
    return 1;
  }
  const pointsRemainingMax = Math.floor(unitPointsRemaining / magicItem.points) + selectedAmount;
  if (magicItem.maximum) {
    return Math.min(magicItem.maximum, pointsRemainingMax);
  }
  return pointsRemainingMax;
};
var itemsUsedElsewhere = (items, list, excludeId) => {
  const unitCategories2 = [
    "characters",
    "core",
    "special",
    "rare",
    "mercenaries",
    "allies"
  ];
  let errors = [];
  for (let i in items) {
    let item = items[i];
    if (item.onePerArmy === true) {
      for (let categoryIndex in unitCategories2) {
        let category = unitCategories2[categoryIndex];
        for (let j in list[category]) {
          let unit = list[category][j];
          if (unit.id !== excludeId) {
            for (let itemGroup in unit.items) {
              for (let targetItem in unit.items[itemGroup].selected) {
                if (unit.items[itemGroup].selected[targetItem].name_en === item.name_en) {
                  errors.push({
                    itemName: item.name_en,
                    unit,
                    url: `/editor/${list.id}/${category}/${unit.id}/items/${itemGroup}`
                  });
                }
              }
            }
            for (let commandGroup in unit.command) {
              if (unit.command[commandGroup].active) {
                for (let targetItem in unit.command[commandGroup].magic?.selected) {
                  if (unit.command[commandGroup].magic.selected[targetItem].name_en === item.name_en) {
                    errors.push({
                      itemName: item.name_en,
                      unit,
                      url: `/editor/${list.id}/${category}/${unit.id}/magic/${commandGroup}`
                    });
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return errors;
};
var comboExclusiveCategories = [
  "weapon-runes",
  "armor-runes",
  "talismanic-runes",
  "banner-runes",
  "engineering-runes",
  "ranged-weapon-runes",
  "runic-tattoos",
  "incantation-scroll"
];
var combosUsedElsewhere = (items, list, excludeId) => {
  const unitCategories2 = [
    "characters",
    "core",
    "special",
    "rare",
    "mercenaries",
    "allies"
  ];
  let errors = [];
  let groupedByType = {};
  for (let i in items) {
    let item = items[i];
    groupedByType[item.type] = groupedByType[item.type] || [];
    groupedByType[item.type].push(item);
  }
  for (let itemType in groupedByType) {
    let categoryItems = groupedByType[itemType];
    for (let categoryIndex in unitCategories2) {
      let category = unitCategories2[categoryIndex];
      for (let i in list[category]) {
        let unit = list[category][i];
        if (unit.id !== excludeId) {
          let collectedItemCombos = [];
          for (let itemGroup in unit.items) {
            let targetCategoryItems = unit.items[itemGroup].selected.filter(
              (targetItem) => targetItem.type === itemType
            );
            if (targetCategoryItems.length > 0) {
              collectedItemCombos.push({
                itemCombos: targetCategoryItems,
                url: `/editor/${list.id}/${category}/${unit.id}/items/${itemGroup}`
              });
            }
          }
          for (let commandGroup in unit.command) {
            if (unit.command[commandGroup].active && unit.command[commandGroup].magic?.selected) {
              let targetCategoryItems = unit.command[commandGroup].magic?.selected.filter(
                (targetItem) => targetItem.type === itemType
              );
              if (targetCategoryItems.length > 0) {
                collectedItemCombos.push({
                  itemCombos: targetCategoryItems,
                  url: `/editor/${list.id}/${category}/${unit.id}/magic/${commandGroup}`
                });
              }
            }
          }
          for (let j in collectedItemCombos) {
            let targetItemComboObj = collectedItemCombos[j];
            if (targetItemComboObj.itemCombos.length === categoryItems.length) {
              if (categoryItems.every(
                (item) => targetItemComboObj.itemCombos.some(
                  (targetItem) => item.name_en === targetItem.name_en && (item.amount || 1) === (targetItem.amount || 1)
                )
              )) {
                errors.push({
                  category: itemType,
                  unit,
                  url: targetItemComboObj.url
                });
              }
            }
          }
        }
      }
    }
  }
  return errors;
};
export {
  comboExclusiveCategories,
  combosUsedElsewhere,
  deselectDynastyOptions,
  equalsOrIncludes,
  getAllOptions,
  getAllPoints,
  getArmyCompositionRuleName,
  getArmyData,
  getDynasties,
  getMaxPercentData,
  getMinPercentData,
  getPoints,
  getPointsPerModel,
  getRandomId,
  getRuleData,
  getStats,
  getUnitCommandMagicPoints,
  getUnitGeneratedSpellCount,
  getUnitLoresWithSpells,
  getUnitMagicPoints,
  getUnitNotes,
  getUnitPoints,
  getUnitSpecialRules,
  getUnitStrength,
  getUnitWizardryLevel,
  isMultipleAllowedItem,
  isWizard,
  itemsUsedElsewhere,
  maxAllowedOfItem,
  nameMap,
  normalizeRuleName,
  optionIsAvailable,
  rules,
  rulesMap,
  unitHasItem,
  validateList
};
