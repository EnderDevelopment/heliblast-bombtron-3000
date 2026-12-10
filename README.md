# HeliBlast: Bombtron 3000 — Minecraft Bedrock Bomb Helicopter Add-on

HeliBlast: Bombtron 3000 is a Minecraft Bedrock Edition add-on that adds a rideable helicopter vehicle with aerial bombing capability. Once seated in the helicopter, the pilot can drop three distinct styles of bombs — a high-explosive (HE) bomb, a napalm bomb that ignites the impact area, and a cluster bomb that splits into six explosive shards on impact. Bomb style is selected simply by what item the player is holding, drops respect a 1-second cooldown, and everything is powered by a lightweight behavior pack plus a Bedrock scripting API script, with no experimental gameplay required beyond the Beta APIs experiment.

## Install

1. Get the packaged add-on file `BombHelicopter.mcaddon`.
2. Open (double-click / tap) the `.mcaddon` file on a device running Minecraft Bedrock Edition. Minecraft will import both the behavior pack and the resource pack automatically.
3. Create or edit a world and activate the **Bomb Helicopter** behavior pack (and optionally its resource pack) in the world settings.
4. Enable the **Beta APIs** experiment for that world if the game requests it (the add-on uses the `@minecraft/server` scripting module).
5. Start the world.

## Use

1. Spawn the helicopter with the command: `/summon bhel:helicopter`
2. Interact with the helicopter to ride it (one pilot seat).
3. Steer the helicopter while riding it (it is item-controllable; control item: iron ingot).
4. Choose your bomb style by holding one of these items in your main hand:
   - **TNT** (or nothing held) → HE bomb: a standard explosion, power 4.
   - **Magma Cream** → Napalm bomb: creates a lingering fire/damage area on impact and can cause fire.
   - **Fire Charge** → Cluster bomb: splits into 6 shards on impact; each shard explodes with power 2.
5. Press **Jump** while riding to drop the selected bomb below and slightly ahead of the helicopter.
6. Wait 1 second between drops (built-in cooldown of 20 ticks).
7. All bombs also have a fallback timer: if they somehow do not explode on impact, they detonate on their own after a few seconds.

Notes:
- Explosions respect the world's mobGriefing game rule.
- The helicopter has 60 health, does not despawn from distance, can be named, leashed, and balloonable.
- Custom textures/models: helicopter and bombs currently use default visuals; custom PNG textures and models can be added by hand into the resource pack.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/6690b003-edc5-4ee9-9340-ae9cbe641bd3?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=6690b003-edc5-4ee9-9340-ae9cbe641bd3
