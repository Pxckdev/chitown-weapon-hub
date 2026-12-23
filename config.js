/* ============================================================================
   CHI-TOWN ROLEPLAY  |  WEAPON & DRUG HUB  |  config.js
   ----------------------------------------------------------------------------
   This is the ONLY file you need to edit to change the site.
   Save it, commit it to GitHub, and the site updates (hard refresh: Ctrl+F5).

   QUICK GUIDE
   - Add a weapon ........ copy one weapon line inside a tier's `weapons: [ ]`
                           and change the name / img / rarity.
   - Add a tier .......... copy a whole tier block inside `tiers: [ ]`, give it
                           a NEW unique `id`, then change the label and weapons.
   - Add a drug .......... copy one drug block inside `drugs: [ ]`.
   - Add a drug tier ..... copy a line inside `drugTiers: [ ]`.
   - Images .............. put files in the root of the repo (same folder as index.html) and point `img` at
                           them, for example "my-gun.png".
                           A missing image shows the item's name instead.

   RULES: every line in a list ends with a comma, text goes in "quotes", and
   every { has a matching }. If something breaks, the site shows a red
   banner at the top telling you what is wrong.
   ============================================================================ */

window.CONFIG = {

  /* ----------------------------- SITE BRANDING ---------------------------- */
  site: {
    name: "Chi-Town Roleplay",        // big name in the header + browser tab
    short: "CT:RP",                   // short name
    pageTitle: "Weapon Stats",        // subtitle under the name
    tagline: "Faction drops, weapon tiers and street pharmacy.",
    logo: "",                         // optional, e.g. "images/logo.png" (empty = "CT" monogram)
    discord: "",                      // optional invite link, adds a Discord button
    footer: "Chi-Town Roleplay  |  CT:RP"
  },

  /* ------------------------------- CREDITS -------------------------------- */
  // Shown in the "Info" tab at the bottom-left. Add or remove lines freely.
  credits: [
    { label: "Original concept", value: "0wik" },
    { label: "Weapon images",    value: "Iconic" }
  ],

  /* ------------------------------ RANDOMIZER ------------------------------ */
  randomizer: {
    defaultTier: "tier1",     // tier selected when the page opens (a tier `id` below)
    duplicateChance: 0.22,    // 0 = never the same weapon twice in one spin, 1 = always allowed
    reelCards: 90,            // how many cards scroll past in the animation
    spinMs: 1400,             // how long each reel spin lasts (milliseconds)
    // Tick sound while spinning. Use "" to turn the sound off.
    sound: "https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae3b2.mp3"
  },

  /* -------------------------------- RARITY -------------------------------- */
  // `weight` = how common it is. Bigger number = drops more often.
  // Give a weapon one of these with  rarity: "rare"  (no rarity = "common").
  // You can rename these, change colors, or add your own (e.g. "legendary").
  rarities: {
    common:   { label: "Common",   weight: 6, color: "#9ea3aa" },
    uncommon: { label: "Uncommon", weight: 4, color: "#7fb08f" },
    rare:     { label: "Rare",     weight: 3, color: "#7b9fc7" },
    epic:     { label: "Epic",     weight: 2, color: "#b08fd0" }
  },

  /* --------------------------------- TIERS --------------------------------- */
  // Every tier is both a gallery tab (its `weapons`) and an option in the
  // weapon spinner. Fields:
  //   id       unique short name, no spaces (used internally)
  //   label    what players see
  //   drops    how many weapons one spin gives out
  //   weapons  this tier's own weapons. Leave [] for a spin-only tier
  //            (it will not get a gallery tab).
  //   weight   how heavily this tier's OWN weapons count in its spin (default 1)
  //   include  pull another tier's own weapons into this tier's spin:
  //              { tier: "tier1", weight: 2, exclude: ["Canik"] }
  //            weight  = how heavily those weapons count
  //            exclude = weapon names to leave out
  //   Optional per weapon:  weight: 0.5 (rarer) / 2 (more common),
  //                         rarity: "rare",  note: "text shown on hover / in the preview"
  //   Tip: open Randomize > "Show drop odds" to see the exact % chance of
  //   every weapon after you change weights.
  tiers: [

    {
      id: "test",
      label: "Test Drops",
      drops: 2,
      weapons: [],
      include: [ { tier: "tier1", weight: 2 } ]
    },

    {
      id: "tier1",
      label: "Tier 1",
      drops: 4,
      weight: 2,
      weapons: [
        { name: "Canik TP9", img: "WEAPON_CANIK.png", rarity: "uncommon" },
        { name: "Walther P88P", img: "WEAPON_P88P.png" },
        { name: "G20", img: "WEAPON_G20.png" },
        { name: "G26", img: "WEAPON_G26.png" },
        { name: "Olive Glock 17", img: "WEAPON_OLIVE17.png" },
        { name: "SIG-P320", img: "WEAPON_P320.png" },
        { name: "HK45 Tactical", img: "WEAPON_HK45.png" },
        { name: "G22", img: "WEAPON_G22.png" },
        { name: "G41", img: "WEAPON_G41.png" },
        { name: "1911 Pistol", img: "WEAPON_1911.png", rarity: "epic" },
        { name: "G30", img: "WEAPON_G30.png" },
        { name: "Glock 19 Gflex", img: "WEAPON_G19FLEX.png" },
        { name: "FN-57", img: "WEAPON_FN57.png", rarity: "epic" },
        { name: "G40", img: "WEAPON_G40.png" },
      ],
      include: []
    },

    {
      id: "tier15",
      label: "Tier 1.5",
      drops: 4,
      weight: 4,
      weapons: [
        { name: "Glock 21 Binary", img: "WEAPON_G21B.png" },
        { name: "Glock 47 Switch", img: "WEAPON_G47.png" },
        { name: "Honey Badger", img: "WEAPON_HONEYBADGER.png" },
      ],
      include: [
        { tier: "tier1", weight: 2,
          exclude: ["Canik TP9", "Walther P88P", "G20", "G26", "Olive Glock 17", "SIG-P320", "HK45 Tactical"] }
      ]
    },

    {
      id: "tier2",
      label: "Tier 2",
      drops: 6,
      weight: 3,
      weapons: [
        { name: "FN-57", img: "WEAPON_FN57.png", rarity: "epic" },
        { name: "FNX-45", img: "WEAPON_FNX45.png" },
        { name: "G With A Switch", img: "WEAPON_AP3.png" },
        { name: "Glock 20 With A Switch", img: "WEAPON_G205.png" },
        { name: "MAC 10", img: "WEAPON_MAC10.png" },
        { name: "TEC 9", img: "WEAPON_TEC9.png" },
      ],
      include: [
        { tier: "tier1",  weight: 2, exclude: ["Canik TP9", "Walther P88P", "G20", "G26"] },
        { tier: "tier15", weight: 1 }
      ]
    },

    {
      id: "more",
      label: "More Weapons",
      drops: 1,
      weight: 1,
      weapons: [
        { name: "Desert Eagle", img: "WEAPON_DE.png" },
        { name: "Desert Eagle C", img: "WEAPON_DE2.png" },
        { name: "FN Binary", img: "WEAPON_FNB.png" },
        { name: "Glock 19 With A Switch", img: "WEAPON_19SWITCH.png" },
        { name: "G19X Rambo", img: "WEAPON_GLOCK19X.png" },
        { name: "Black Glock 21", img: "WEAPON_BLACKG21.png" },
        { name: "Bluetip FN 5.7", img: "WEAPON_BLUETIP57.png" },
        { name: "FN57 (G-Flex)", img: "WEAPON_FNGFLEX.png" },
        { name: "Glock 23", img: "WEAPON_G23.png" },
        { name: "Glock 48", img: "WEAPON_G48.png" },
        { name: "ARP .300 Blackout", img: "WEAPON_300B.png" },
        { name: "Draco", img: "WEAPON_DRACOZ.png" },
        { name: "Olive Glock 19", img: "WEAPON_OLIVEG19.png" },
        { name: "Knife", img: "WEAPON_KNIFE.png" },
        { name: "Baseball Bat", img: "WEAPON_BAT.png" },
        { name: "Brass Knuckles", img: "WEAPON_KNUCKLE.png" },
        { name: "Ar Pistol", img: "WEAPON_APRD.png" },
        { name: "(Frt) Mini Arp", img: "WEAPON_ARPSH.png" },
        { name: "Draco", img: "WEAPON_DRACO2.png" },
        { name: "(Frt) Mini Draco", img: "WEAPON_FULLYMINIDRACO.png" },
        { name: "Grey Fully ARP", img: "WEAPON_GREYFULLY.png" },
        { name: "Micro Draco", img: "WEAPON_MDRACO.png" },
        { name: "(Frt) Mini Draco", img: "WEAPON_MINIDRACO.png" },
        { name: "Switch Green", img: "WEAPON_SWITCHGREEN.png" },
        { name: "Switch Purple", img: "WEAPON_SWITCHPURPLE.png" },
        { name: "AK-47", img: "WEAPON_AK47.png" },
        { name: "FN-509", img: "WEAPON_FN509.png" },
        { name: "Glock 17 Binary", img: "WEAPON_G17B.png" },
        { name: "Glock 17 Christmas Edition", img: "WEAPON_G17CH.png" },
        { name: "Ghost-G-17", img: "WEAPON_G17G.png" },
        { name: "G18 Prizepicks Edition", img: "WEAPON_G18.png" },
        { name: "G19-XG", img: "WEAPON_G19XG.png" },
        { name: "Glock 23 With A Beam (Ghost)", img: "WEAPON_G23B.png" },
        { name: "G23B", img: "WEAPON_G23B2.png" },
        { name: "Ghost Glock", img: "WEAPON_GH.png" },
        { name: "Hellcat-Pistol", img: "WEAPON_HELLCAT.png" },
        { name: "Kitchen Knife", img: "WEAPON_KITCHENKNIFE.png" },
        { name: "Beretta M9", img: "WEAPON_M9.png" },
        { name: "P80-PFS9", img: "WEAPON_P80.png" },
        { name: "Switch Blue", img: "WEAPON_SWITCHBLUE.png" },
        { name: "Switch Gold", img: "WEAPON_SWITCHGOLD.png" },
        { name: "Switch Red", img: "WEAPON_SWITCHRED.png" },
        { name: "Taurus", img: "WEAPON_TAURUS.png" },
        { name: "TP9-Elite", img: "WEAPON_TP9.png" },
        { name: "S-XD9", img: "WEAPON_XD9.png" },
        { name: "XDM-Elite", img: "WEAPON_XDM.png" },
      ],
      include: []
    },

    {
      id: "halloween",
      label: "Halloween",
      drops: 1,
      weight: 3,
      weapons: [
        // Knife and Wrench use weight 0.33 so they drop 3x less than the rest.
        { name: "+1", img: "+1.png" },
        { name: "100X 10MM", img: "10010.png" },
        { name: "100X .45 ACP", img: "10045.png" },
        { name: "100X 9MM", img: "1009mm.png" },
        { name: "50X COCAINE", img: "50Coke.png" },
        { name: "50X METH", img: "50meth.png" },
        { name: "50X MARIJUANA", img: "50weed.png" },
        { name: "Desert Eagle", img: "WEAPON_DE.png" },
        { name: "FN Binary", img: "WEAPON_FNB.png" },
        { name: "Get Out Of Jail Free", img: "Jail.png" },
        { name: "Keltec Sub2000", img: "Keltec Sub2000.png" },
        { name: "Knife", img: "Knife.png", weight: 0.33 },
        { name: "Scatpack", img: "Scatpack.png" },
        { name: "Wrench", img: "Wrench.png", weight: 0.33 },
      ],
      include: []
    },

    {
      id: "refill",
      label: "Refill",
      drops: 1,
      weapons: [],
      include: [ { tier: "tier1", weight: 1 } ]
    }

  ],

  /* ------------------------------- DRUG TIERS ------------------------------ */
  // One spin hands out a random amount between `min` and `max` items, split
  // randomly across the drugs available to that tier.
  drugTiers: [
    { id: "t1", label: "T1", min: 75,  max: 100 },
    { id: "t2", label: "T2", min: 100, max: 180 }
  ],

  /* --------------------------------- DRUGS --------------------------------- */
  // Optional per drug:
  //   tiers: ["t2"]   only available in those drug tiers (default = every tier)
  //   weight: 2       drops twice as often in the spin (default 1)
  drugs: [
    {
      name: "Actavis OG",
      img: "actavis_og.png",
      effect: "+15 Armor",
      stats: "+15 Armor",
      price: "$10,000 – $16,000",
      description: "Rare and discontinued high-quality purple syrup.",
    },
    {
      name: "Adderall",
      img: "adderall.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Adderall Pill Baggie",
      img: "adderall_pill_baggie.png",
      description: "A small baggie of Adderall pills.",
    },
    {
      name: "ALG",
      img: "alg.png",
      effect: "Bonus Sprint Speed + 2% Stamina Regen",
      stats: "Bonus Sprint Speed, +2% Stamina Regen",
      price: "$1200 – $1800",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Blackout",
      img: "blackout.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Blitz",
      img: "blitz.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Blue Dream (1g)",
      img: "blue_dream_gram.png",
      description: "A single gram of Blue Dream. A sweet, smooth sativa-leaning hybrid.",
    },
    {
      name: "Blue Dream (1oz Bag)",
      img: "blue_dream_oz_bag.png",
      description: "An ounce of Blue Dream in a sealed bag. A sweet, smooth sativa-leaning hybrid.",
    },
    {
      name: "Blue Xanax",
      img: "blue_xanax.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Chrome",
      img: "chrome.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Cocaine",
      img: "cocaine.png",
      effect: "Focus Boost",
      stats: "+Sharper reaction / energy",
      price: "$2200 – $3200",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Crack",
      img: "crack.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "DeadEye",
      img: "dead_eye.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Flakka",
      img: "flakka.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "FreezeFrame",
      img: "freeze_frame.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "G6 Pill",
      img: "g6pill.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "GhostWire",
      img: "ghost_wire.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Gorilla Glue (1g)",
      img: "gorilla_glue_gram.png",
      description: "A single gram of Gorilla Glue. A strong, sticky hybrid with a heavy pine smell.",
    },
    {
      name: "Gorilla Glue (1oz Bag)",
      img: "gorilla_glue_oz_bag.png",
      description: "An ounce of Gorilla Glue in a sealed bag. A strong, sticky hybrid with a heavy pine smell.",
    },
    {
      name: "Grenade Pill",
      img: "grenade_pill.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Heroin",
      img: "heroin.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Hi-Tech Syrup",
      img: "hitech_syrup.png",
      description: "Pharmaceutical-grade purple syrup, commonly used in lean.",
    },
    {
      name: "Hydrocodone",
      img: "hydrocodone.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Hydrocodone 30",
      img: "hydrocodone_30.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "HyperGel",
      img: "hyper_gel.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "K2",
      img: "k2.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Ketamine",
      img: "ketamine.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Lemon Haze (1g)",
      img: "lemon_haze_gram.png",
      description: "A single gram of Lemon Haze. A bright, citrusy sativa.",
    },
    {
      name: "Lemon Haze (1oz Bag)",
      img: "lemon_haze_oz_bag.png",
      description: "An ounce of Lemon Haze in a sealed bag. A bright, citrusy sativa.",
    },
    {
      name: "Liquid Nova",
      img: "liquid_nova.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "LSD",
      img: "lsd.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "MDMA",
      img: "mdma.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Methamphetamine",
      img: "meth.png",
      effect: "Stamina Boost",
      stats: "+Fast sprint / high alert",
      price: "$1800 – $2600",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Neon Dust",
      img: "neon_dust.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "OG Kush (1g)",
      img: "og_kush_gram.png",
      description: "A single gram of OG Kush. A classic earthy kush.",
    },
    {
      name: "OG Kush (1oz Bag)",
      img: "og_kush_oz_bag.png",
      description: "An ounce of OG Kush in a sealed bag. A classic earthy kush.",
    },
    {
      name: "Opioids",
      img: "opioids.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Oxycodone",
      img: "oxycodone.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "PCP",
      img: "pcp.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Percocet 10mg",
      img: "perc_10.png",
      effect: "+10 Pain Relief",
      stats: "+Light euphoria / calm",
      price: "$900 – $1400",
      description: "10mg prescription painkiller",
    },
    {
      name: "Bottle of Percocet 10mg",
      img: "perc_10_bottle.png",
      description: "A prescription bottle filled with 10mg Percocet tablets",
    },
    {
      name: "Percocet 15mg",
      img: "perc_15.png",
      description: "15mg prescription painkiller",
    },
    {
      name: "Bottle of Percocet 15mg",
      img: "perc_15_bottle.png",
      description: "A prescription bottle filled with 15mg Percocet tablets",
    },
    {
      name: "Percocet 30mg",
      img: "perc_30.png",
      effect: "+30 Pain Relief",
      stats: "+Heavy euphoria / numb",
      price: "$1500 – $2300",
      description: "30mg prescription painkiller",
    },
    {
      name: "Bottle of Percocet 30mg",
      img: "perc_30_bottle.png",
      description: "A prescription bottle filled with 30mg Percocet tablets",
    },
    {
      name: "Percocet 5mg",
      img: "perc_5.png",
      description: "5mg prescription painkiller",
    },
    {
      name: "Bottle of Percocet 5mg",
      img: "perc_5_bottle.png",
      description: "A prescription bottle filled with 5mg Percocet tablets",
    },
    {
      name: "Percocet 7.5mg",
      img: "perc_7_5.png",
      description: "7.5mg prescription painkiller",
    },
    {
      name: "Bottle of Percocet 7.5mg",
      img: "perc_7_5_bottle.png",
      description: "A prescription bottle filled with 7.5mg Percocet tablets",
    },
    {
      name: "Pulse X",
      img: "pulse_x.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Red Mist",
      img: "red_mist.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Diamond Crunch",
      img: "reserved_diamondcrunch.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Frozen Lemonade",
      img: "reserved_frozenlemonade.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Munchie Bar",
      img: "reserved_munchiebar.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Riot Juice",
      img: "riot_juice.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Robitussin AC",
      img: "robitussin_ac.png",
      description: "Weaker red syrup containing codeine, often used as a cheap lean alternative.",
    },
    {
      name: "Shrooms",
      img: "shrooms.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Spice",
      img: "spice.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Spongebob Pill",
      img: "spongebob_pill.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Static",
      img: "static.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Juice (Steroids)",
      img: "steroids.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Superman Pill",
      img: "superman_pill.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Tesla Pill",
      img: "tesla_pill.png",
      effect: "Highly Increased Sprint Speed + 7% Stamina Regen",
      stats: "Highly Increased Sprint Speed, +7% Stamina Regen",
      price: "$800 – $1600",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Tussionex Syrup",
      img: "tussionex_yellow.png",
      description: "Thick yellow syrup containing hydrocodone.",
    },
    {
      name: "Venom Pack",
      img: "venom_pack.png",
      description: "Using this will have an effect on you.",
    },
    {
      name: "Viper Fuel",
      img: "viper_fuel.png",
      description: "Using this will have an effect on you.",
    },
  ]

};
