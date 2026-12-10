import { world, system } from "@minecraft/server";

const HELO_ID = "bhel:helicopter";
const BOMBS = {
  bhel_he: "bhel:he_bomb",
  bhel_napalm: "bhel:napalm_bomb",
  bhel_cluster: "bhel:cluster_bomb"
};
const COOLDOWN_TICKS = 20;
const cooldowns = new Map(); // player.id -> next tick allowed

function getSeatHelo(player) {
  try {
    const body = player.getComponent("riding")?.entityRiding?.entity;
    return body && body.typeId === HELO_ID ? body : undefined;
  } catch {
    return undefined;
  }
}

function dropBomb(player, helo, typeId) {
  const now = system.currentTick;
  const next = cooldowns.get(player.id) ?? 0;
  if (now < next) return;
  cooldowns.set(player.id, now + COOLDOWN_TICKS);

  const loc = helo.location;
  const dim = helo.dimension;
  const view = helo.getViewDirection();
  dim.spawnEntity(typeId, {
    x: loc.x + view.x * 0.8,
    y: loc.y - 0.4,
    z: loc.z + view.z * 0.8
  });
  player.onScreenDisplay.setActionBar("Bomb away!");
}

// Sneak while riding = drop HE bomb. Give players selectable bomb styles:
// hold a bomb item in offhand? Use held item mapping.
const ITEM_TO_BOMB = {
  "minecraft:tnt": BOMBS.bhel_he,
  "minecraft:magma_cream": BOMBS.bhel_napalm,
  "minecraft:fire_charge": BOMBS.bhel_cluster
};

world.afterEvents.playerButtonInput.subscribe((ev) => {
  if (ev.newButton !== "Jump" || !ev.isPressed) return;
  system.run(() => {
    const player = ev.player;
    const helo = getSeatHelo(player);
    if (!helo) return;
    let typeId;
    try {
      const item = player.getComponent("minecraft:equippable")?.getEquipment(
        "Mainhand"
      );
      if (item) typeId = ITEM_TO_BOMB[item.typeId];
    } catch {}
    if (!typeId) typeId = BOMBS.bhel_he; // default style
    dropBomb(player, helo, typeId);
  });
});

// Cluster bomb splits into shards when it hits something
function splitCluster(projectile) {
  if (!projectile || projectile.typeId !== BOMBS.bhel_cluster) return;
  const dim = projectile.dimension;
  const loc = projectile.location;
  for (let i = 0; i < 6; i++) {
    try {
      const shard = dim.spawnEntity("bhel:cluster_shard", loc);
      const proj = shard.getComponent("minecraft:projectile");
      if (proj) {
        proj.shoot({
          x: (Math.random() - 0.5) * 1.6,
          y: Math.random() * 0.2,
          z: (Math.random() - 0.5) * 1.6
        });
      }
    } catch {}
  }
}

world.afterEvents.projectileHitBlock.subscribe((ev) => {
  system.run(() => splitCluster(ev.projectile));
});
world.afterEvents.projectileHitEntity.subscribe((ev) => {
  system.run(() => splitCluster(ev.projectile));
});

// Message when a helicopter spawns so players know how to use it
world.afterEvents.entitySpawn.subscribe((ev) => {
  const e = ev.entity;
  if (!e || e.typeId !== HELO_ID) return;
  system.run(() => {
    try {
      e.nameTag = "Helicopter";
    } catch {}
  });
});
