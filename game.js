window.G_WEB = true;
(function () {
'use strict';
const G = (window.G = window.G || {});
G.data = G.data || {};
class EventBus {
constructor() { this.map = new Map(); }
on(type, fn, ctx) {
if (!this.map.has(type)) this.map.set(type, []);
this.map.get(type).push({ fn, ctx });
return () => this.off(type, fn);
}
once(type, fn, ctx) {
const off = this.on(type, (...a) => { off(); fn.apply(ctx, a); });
return off;
}
off(type, fn) {
const l = this.map.get(type); if (!l) return;
const i = l.findIndex((h) => h.fn === fn); if (i >= 0) l.splice(i, 1);
}
emit(type, payload) {
const l = this.map.get(type); if (!l) return;
for (const h of l.slice()) h.fn.call(h.ctx, payload);
}
}
G.EventBus = EventBus;
G.events = new EventBus();
const services = new Map();
G.services = {
register(name, svc) { services.set(name, svc); return svc; },
get(name) { return services.get(name); },
has(name) { return services.has(name); },
all() { return [...services.values()]; },
};
G.svc = (n) => services.get(n);
const M = (G.math = {});
M.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
M.lerp = (a, b, t) => a + (b - a) * t;
M.smooth = (a, b, x) => { const t = M.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
M.wrapAngle = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
M.dist2 = (ax, az, bx, bz) => (ax - bx) * (ax - bx) + (az - bz) * (az - bz);
M.hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
M.rand = (() => { let s = 1234567; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
M.perspective = (fovy, aspect, near, far) => {
const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
};
M.lookAt = (e, c, u) => {
let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2];
let l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
let xx = u[1] * zz - u[2] * zy, xy = u[2] * zx - u[0] * zz, xz = u[0] * zy - u[1] * zx;
l = Math.hypot(xx, xy, xz); xx /= l; xy /= l; xz /= l;
const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
return new Float32Array([xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
-(xx * e[0] + xy * e[1] + xz * e[2]), -(yx * e[0] + yy * e[1] + yz * e[2]), -(zx * e[0] + zy * e[1] + zz * e[2]), 1]);
};
M.mul4 = (a, b) => {
const o = new Float32Array(16);
for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k];
o[i * 4 + j] = s;
}
return o;
};
M.identity = () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
M.modelYRot = (angle, px, pz, tx = 0, ty = 0, tz = 0) => {
const c = Math.cos(angle), s = Math.sin(angle);
return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0,
px - (c * px + s * pz) + tx, ty, pz - (-s * px + c * pz) + tz, 1]);
};
M.rayAABB = (o, d, mn, mx) => {
let t0 = 0, t1 = 1e9;
for (let i = 0; i < 3; i++) {
if (Math.abs(d[i]) < 1e-9) { if (o[i] < mn[i] || o[i] > mx[i]) return -1; continue; }
let a = (mn[i] - o[i]) / d[i], b = (mx[i] - o[i]) / d[i];
if (a > b) { const t = a; a = b; b = t; }
t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 > t1) return -1;
}
return t0;
};
})();
;
window.G_CONTENT_INDEX = {"files":["assets/music/theme.wav","assets/sounds/door_open.wav","assets/sounds/door_close.wav","assets/sounds/door_locked.wav","assets/sounds/heather_dead.wav","assets/sounds/garage_open.wav","assets/sounds/garage_close.wav","assets/sounds/glass.wav","assets/sounds/footsteps/step_01.wav","assets/sounds/footsteps/step_02.wav","assets/sounds/footsteps/step_03.wav","assets/sounds/footsteps/step_04.wav","assets/sounds/footsteps/step_05.wav","assets/sounds/footsteps/step_06.wav","assets/sounds/footsteps/step_07.wav","assets/sounds/footsteps/step_08.wav","assets/sounds/footsteps/step_09.wav","assets/sounds/footsteps/step_10.wav","assets/sounds/footsteps/step_11.wav","assets/sounds/footsteps/step_12.wav","assets/sounds/footsteps/step_13.wav","assets/sounds/footsteps/step_14.wav","assets/sounds/footsteps/step_15.wav","assets/sounds/footsteps/step_16.wav","assets/sounds/footsteps/step_17.wav","assets/sounds/footsteps/step_18.wav","assets/sounds/footsteps/step_19.wav","assets/sounds/footsteps/step_20.wav","assets/textures/ac_unit.png","assets/textures/agility_blue.png","assets/textures/arcade_base_a.png","assets/textures/arcade_base_b.png","assets/textures/arcade_base_c.png","assets/textures/arcade_base_d.png","assets/textures/arcade_controls.png","assets/textures/arcade_marquee_a.png","assets/textures/arcade_marquee_b.png","assets/textures/arcade_marquee_c.png","assets/textures/arcade_marquee_d.png","assets/textures/arcade_screen.png","assets/textures/arcade_side_a.png","assets/textures/arcade_side_b.png","assets/textures/arcade_side_c.png","assets/textures/arcade_side_d.png","assets/textures/asphalt.png","assets/textures/barnwood.png","assets/textures/bin_red.png","assets/textures/bookcase.png","assets/textures/butcher_block.png","assets/textures/cabinet_espresso.png","assets/textures/cabinet_garage.png","assets/textures/cabinet_white.png","assets/textures/car_front.png","assets/textures/car_rear.png","assets/textures/car_side.png","assets/textures/car_stripe.png","assets/textures/car_wheel.png","assets/textures/carpet_grey.png","assets/textures/carpet_light.png","assets/textures/ceiling.png","assets/textures/claw_machine.png","assets/textures/coffee_bag.png","assets/textures/coffee_carton.png","assets/textures/coffee_shelf.png","assets/textures/concrete.png","assets/textures/cooktop.png","assets/textures/countertop.png","assets/textures/crab_cholla.png","assets/textures/crab_driftwood.png","assets/textures/crab_glass.png","assets/textures/crab_leaf.png","assets/textures/crab_legs.png","assets/textures/crab_moss.png","assets/textures/crab_nest.png","assets/textures/crab_net.png","assets/textures/crab_shell_a.png","assets/textures/crab_shell_b.png","assets/textures/crab_shell_c.png","assets/textures/crab_stone.png","assets/textures/crab_substrate.png","assets/textures/crab_vine.png","assets/textures/crab_weave.png","assets/textures/deck.png","assets/textures/dirt.png","assets/textures/display_glass.png","assets/textures/door_dark.png","assets/textures/door_french.png","assets/textures/door_front.png","assets/textures/door_panel.png","assets/textures/drawers_garage.png","assets/textures/fabric_beige.png","assets/textures/fabric_blue.png","assets/textures/fabric_grey.png","assets/textures/fabric_leather.png","assets/textures/fabric_white.png","assets/textures/fence_iron.png","assets/textures/field_grass.png","assets/textures/firebox.png","assets/textures/flag.png","assets/textures/floor_epoxy.png","assets/textures/foundation.png","assets/textures/garage_door.png","assets/textures/garage_orange.png","assets/textures/garage_pegboard.png","assets/textures/garage_toolchest.png","assets/textures/gate_white.png","assets/textures/glass_shard.png","assets/textures/glass_tint.png","assets/textures/gravel_black.png","assets/textures/gravel_grey.png","assets/textures/home_art_barn.png","assets/textures/home_art_geese.png","assets/textures/home_art_lake.png","assets/textures/home_art_map.png","assets/textures/home_art_wedding.png","assets/textures/home_books.png","assets/textures/home_cardboard.png","assets/textures/home_cardtable.png","assets/textures/home_curtain.png","assets/textures/home_dartboard.png","assets/textures/home_drawer.png","assets/textures/home_games.png","assets/textures/home_oak.png","assets/textures/home_quilt_a.png","assets/textures/home_quilt_b.png","assets/textures/home_rubber.png","assets/textures/home_tote_blue.png","assets/textures/home_tote_green.png","assets/textures/home_tote_grey.png","assets/textures/lamp_glass.png","assets/textures/lamp_glow.png","assets/textures/laundry_board.png","assets/textures/laundry_clothes.png","assets/textures/laundry_dryer.png","assets/textures/laundry_enamel.png","assets/textures/laundry_label.png","assets/textures/laundry_powder.png","assets/textures/laundry_towels.png","assets/textures/laundry_washer.png","assets/textures/laundry_wicker.png","assets/textures/lawn_a.png","assets/textures/lawn_b.png","assets/textures/mattress.png","assets/textures/metal.png","assets/textures/mirror.png","assets/textures/mown_path.png","assets/textures/mulch.png","assets/textures/painting.png","assets/textures/pavers.png","assets/textures/plush_pile.png","assets/textures/pod_machine.png","assets/textures/pool_coping.png","assets/textures/pool_tile.png","assets/textures/popcorn_glass.png","assets/textures/purifier.png","assets/textures/rail_white.png","assets/textures/rc_box_a.png","assets/textures/rc_box_b.png","assets/textures/rc_box_c.png","assets/textures/reef_a.png","assets/textures/reef_b.png","assets/textures/retaining_wall.png","assets/textures/road_line.png","assets/textures/rug_floral.png","assets/textures/rug_hex.png","assets/textures/screen_mesh.png","assets/textures/shingles.png","assets/textures/siding_blue.png","assets/textures/siding_blue_light.png","assets/textures/sink_basin.png","assets/textures/sky.png","assets/textures/soffit.png","assets/textures/splat_blood.png","assets/textures/splat_orange.png","assets/textures/splat_white.png","assets/textures/split_ac.png","assets/textures/stainless.png","assets/textures/steel_brushed.png","assets/textures/stone_slab.png","assets/textures/stone_veneer.png","assets/textures/stone_white.png","assets/textures/stool_seat_a.png","assets/textures/stool_seat_b.png","assets/textures/stool_seat_c.png","assets/textures/stool_seat_d.png","assets/textures/tile.png","assets/textures/trim_black.png","assets/textures/trim_white.png","assets/textures/tv.png","assets/textures/utility_green.png","assets/textures/vanity.png","assets/textures/wall_dark.png","assets/textures/wall_garage.png","assets/textures/wall_greige.png","assets/textures/wall_grey.png","assets/textures/washer.png","assets/textures/water.png","assets/textures/window_6lite.png","assets/textures/window_dark.png","assets/textures/window_grid.png","assets/textures/window_plain.png","assets/textures/window_shade.png","assets/textures/wood_bench.png","assets/textures/wood_espresso.png","assets/textures/wood_floor_dark.png","assets/textures/wood_joists.png","assets/textures/wood_light.png","assets/ui/health.png","assets/videos/4.mp4","assets/videos/5.mp4","assets/videos/6.mp4","assets/videos/bulloo.mp4","assets/videos/griftshop.mp4","assets/videos/putmycoffee.mp4","content/npcs/bull/sounds/attack/roar_01.wav","content/npcs/bull/sounds/attack/roar_02.wav","content/npcs/bull/sounds/attack/roar_03.wav","content/npcs/bull/sounds/attack/roar_04.wav","content/npcs/bull/sounds/attack/roar_05.wav","content/npcs/bull/sounds/attack/roar_06.wav","content/npcs/bull/sounds/attack/roar_07.wav","content/npcs/bull/sounds/attack/roar_08.wav","content/npcs/bull/sounds/attack/roar_09.wav","content/npcs/bull/sounds/attack/roar_10.wav","content/npcs/bull/sounds/attack/roar_11.wav","content/npcs/bull/sounds/attack/roar_12.wav","content/npcs/bull/sounds/attack/roar_13.wav","content/npcs/bull/sounds/attack/roar_14.wav","content/npcs/bull/sounds/attack/roar_15.wav","content/npcs/bull/sounds/attack/roar_16.wav","content/npcs/bull/sounds/idle/moo_01.wav","content/npcs/bull/sounds/idle/moo_02.wav","content/npcs/bull/sounds/idle/moo_03.wav","content/npcs/bull/sounds/idle/moo_04.wav","content/npcs/bull/sounds/idle/moo_05.wav","content/npcs/bull/sprite/attack/east/frame_000.png","content/npcs/bull/sprite/attack/east/frame_001.png","content/npcs/bull/sprite/attack/east/frame_002.png","content/npcs/bull/sprite/attack/east/frame_003.png","content/npcs/bull/sprite/attack/east/frame_004.png","content/npcs/bull/sprite/attack/east/frame_005.png","content/npcs/bull/sprite/attack/east/frame_006.png","content/npcs/bull/sprite/attack/east/frame_007.png","content/npcs/bull/sprite/attack/east/frame_008.png","content/npcs/bull/sprite/attack/east/frame_009.png","content/npcs/bull/sprite/attack/east/frame_010.png","content/npcs/bull/sprite/attack/east/frame_011.png","content/npcs/bull/sprite/attack/east/frame_012.png","content/npcs/bull/sprite/attack/east/frame_013.png","content/npcs/bull/sprite/attack/east/frame_014.png","content/npcs/bull/sprite/attack/east/frame_015.png","content/npcs/bull/sprite/attack/north-east/frame_000.png","content/npcs/bull/sprite/attack/north-east/frame_001.png","content/npcs/bull/sprite/attack/north-east/frame_002.png","content/npcs/bull/sprite/attack/north-east/frame_003.png","content/npcs/bull/sprite/attack/north-east/frame_004.png","content/npcs/bull/sprite/attack/north-east/frame_005.png","content/npcs/bull/sprite/attack/north-east/frame_006.png","content/npcs/bull/sprite/attack/north-east/frame_007.png","content/npcs/bull/sprite/attack/north-east/frame_008.png","content/npcs/bull/sprite/attack/north-east/frame_009.png","content/npcs/bull/sprite/attack/north-east/frame_010.png","content/npcs/bull/sprite/attack/north-east/frame_011.png","content/npcs/bull/sprite/attack/north-east/frame_012.png","content/npcs/bull/sprite/attack/north-east/frame_013.png","content/npcs/bull/sprite/attack/north-east/frame_014.png","content/npcs/bull/sprite/attack/north-east/frame_015.png","content/npcs/bull/sprite/attack/north-west/frame_000.png","content/npcs/bull/sprite/attack/north-west/frame_001.png","content/npcs/bull/sprite/attack/north-west/frame_002.png","content/npcs/bull/sprite/attack/north-west/frame_003.png","content/npcs/bull/sprite/attack/north-west/frame_004.png","content/npcs/bull/sprite/attack/north-west/frame_005.png","content/npcs/bull/sprite/attack/north-west/frame_006.png","content/npcs/bull/sprite/attack/north-west/frame_007.png","content/npcs/bull/sprite/attack/north-west/frame_008.png","content/npcs/bull/sprite/attack/north-west/frame_009.png","content/npcs/bull/sprite/attack/north-west/frame_010.png","content/npcs/bull/sprite/attack/north-west/frame_011.png","content/npcs/bull/sprite/attack/north-west/frame_012.png","content/npcs/bull/sprite/attack/north-west/frame_013.png","content/npcs/bull/sprite/attack/north-west/frame_014.png","content/npcs/bull/sprite/attack/north-west/frame_015.png","content/npcs/bull/sprite/attack/north/frame_000.png","content/npcs/bull/sprite/attack/north/frame_001.png","content/npcs/bull/sprite/attack/north/frame_002.png","content/npcs/bull/sprite/attack/north/frame_003.png","content/npcs/bull/sprite/attack/north/frame_004.png","content/npcs/bull/sprite/attack/north/frame_005.png","content/npcs/bull/sprite/attack/north/frame_006.png","content/npcs/bull/sprite/attack/north/frame_007.png","content/npcs/bull/sprite/attack/north/frame_008.png","content/npcs/bull/sprite/attack/north/frame_009.png","content/npcs/bull/sprite/attack/north/frame_010.png","content/npcs/bull/sprite/attack/north/frame_011.png","content/npcs/bull/sprite/attack/north/frame_012.png","content/npcs/bull/sprite/attack/north/frame_013.png","content/npcs/bull/sprite/attack/north/frame_014.png","content/npcs/bull/sprite/attack/north/frame_015.png","content/npcs/bull/sprite/attack/south-east/frame_000.png","content/npcs/bull/sprite/attack/south-east/frame_001.png","content/npcs/bull/sprite/attack/south-east/frame_002.png","content/npcs/bull/sprite/attack/south-east/frame_003.png","content/npcs/bull/sprite/attack/south-east/frame_004.png","content/npcs/bull/sprite/attack/south-east/frame_005.png","content/npcs/bull/sprite/attack/south-east/frame_006.png","content/npcs/bull/sprite/attack/south-east/frame_007.png","content/npcs/bull/sprite/attack/south-east/frame_008.png","content/npcs/bull/sprite/attack/south-east/frame_009.png","content/npcs/bull/sprite/attack/south-east/frame_010.png","content/npcs/bull/sprite/attack/south-east/frame_011.png","content/npcs/bull/sprite/attack/south-east/frame_012.png","content/npcs/bull/sprite/attack/south-east/frame_013.png","content/npcs/bull/sprite/attack/south-east/frame_014.png","content/npcs/bull/sprite/attack/south-east/frame_015.png","content/npcs/bull/sprite/attack/south-west/frame_000.png","content/npcs/bull/sprite/attack/south-west/frame_001.png","content/npcs/bull/sprite/attack/south-west/frame_002.png","content/npcs/bull/sprite/attack/south-west/frame_003.png","content/npcs/bull/sprite/attack/south-west/frame_004.png","content/npcs/bull/sprite/attack/south-west/frame_005.png","content/npcs/bull/sprite/attack/south-west/frame_006.png","content/npcs/bull/sprite/attack/south-west/frame_007.png","content/npcs/bull/sprite/attack/south-west/frame_008.png","content/npcs/bull/sprite/attack/south-west/frame_009.png","content/npcs/bull/sprite/attack/south-west/frame_010.png","content/npcs/bull/sprite/attack/south-west/frame_011.png","content/npcs/bull/sprite/attack/south-west/frame_012.png","content/npcs/bull/sprite/attack/south-west/frame_013.png","content/npcs/bull/sprite/attack/south-west/frame_014.png","content/npcs/bull/sprite/attack/south-west/frame_015.png","content/npcs/bull/sprite/attack/south/frame_000.png","content/npcs/bull/sprite/attack/south/frame_001.png","content/npcs/bull/sprite/attack/south/frame_002.png","content/npcs/bull/sprite/attack/south/frame_003.png","content/npcs/bull/sprite/attack/south/frame_004.png","content/npcs/bull/sprite/attack/south/frame_005.png","content/npcs/bull/sprite/attack/south/frame_006.png","content/npcs/bull/sprite/attack/south/frame_007.png","content/npcs/bull/sprite/attack/south/frame_008.png","content/npcs/bull/sprite/attack/south/frame_009.png","content/npcs/bull/sprite/attack/south/frame_010.png","content/npcs/bull/sprite/attack/south/frame_011.png","content/npcs/bull/sprite/attack/south/frame_012.png","content/npcs/bull/sprite/attack/south/frame_013.png","content/npcs/bull/sprite/attack/south/frame_014.png","content/npcs/bull/sprite/attack/south/frame_015.png","content/npcs/bull/sprite/attack/west/frame_000.png","content/npcs/bull/sprite/attack/west/frame_001.png","content/npcs/bull/sprite/attack/west/frame_002.png","content/npcs/bull/sprite/attack/west/frame_003.png","content/npcs/bull/sprite/attack/west/frame_004.png","content/npcs/bull/sprite/attack/west/frame_005.png","content/npcs/bull/sprite/attack/west/frame_006.png","content/npcs/bull/sprite/attack/west/frame_007.png","content/npcs/bull/sprite/attack/west/frame_008.png","content/npcs/bull/sprite/attack/west/frame_009.png","content/npcs/bull/sprite/attack/west/frame_010.png","content/npcs/bull/sprite/attack/west/frame_011.png","content/npcs/bull/sprite/attack/west/frame_012.png","content/npcs/bull/sprite/attack/west/frame_013.png","content/npcs/bull/sprite/attack/west/frame_014.png","content/npcs/bull/sprite/attack/west/frame_015.png","content/npcs/bull/sprite/idle/east/frame_000.png","content/npcs/bull/sprite/idle/east/frame_001.png","content/npcs/bull/sprite/idle/east/frame_002.png","content/npcs/bull/sprite/idle/east/frame_003.png","content/npcs/bull/sprite/idle/east/frame_004.png","content/npcs/bull/sprite/idle/east/frame_005.png","content/npcs/bull/sprite/idle/east/frame_006.png","content/npcs/bull/sprite/idle/east/frame_007.png","content/npcs/bull/sprite/idle/north-east/frame_000.png","content/npcs/bull/sprite/idle/north-east/frame_001.png","content/npcs/bull/sprite/idle/north-east/frame_002.png","content/npcs/bull/sprite/idle/north-east/frame_003.png","content/npcs/bull/sprite/idle/north-east/frame_004.png","content/npcs/bull/sprite/idle/north-east/frame_005.png","content/npcs/bull/sprite/idle/north-east/frame_006.png","content/npcs/bull/sprite/idle/north-east/frame_007.png","content/npcs/bull/sprite/idle/north-west/frame_000.png","content/npcs/bull/sprite/idle/north-west/frame_001.png","content/npcs/bull/sprite/idle/north-west/frame_002.png","content/npcs/bull/sprite/idle/north-west/frame_003.png","content/npcs/bull/sprite/idle/north-west/frame_004.png","content/npcs/bull/sprite/idle/north-west/frame_005.png","content/npcs/bull/sprite/idle/north-west/frame_006.png","content/npcs/bull/sprite/idle/north-west/frame_007.png","content/npcs/bull/sprite/idle/north/frame_000.png","content/npcs/bull/sprite/idle/north/frame_001.png","content/npcs/bull/sprite/idle/north/frame_002.png","content/npcs/bull/sprite/idle/north/frame_003.png","content/npcs/bull/sprite/idle/north/frame_004.png","content/npcs/bull/sprite/idle/north/frame_005.png","content/npcs/bull/sprite/idle/north/frame_006.png","content/npcs/bull/sprite/idle/north/frame_007.png","content/npcs/bull/sprite/idle/south-east/frame_000.png","content/npcs/bull/sprite/idle/south-east/frame_001.png","content/npcs/bull/sprite/idle/south-east/frame_002.png","content/npcs/bull/sprite/idle/south-east/frame_003.png","content/npcs/bull/sprite/idle/south-east/frame_004.png","content/npcs/bull/sprite/idle/south-east/frame_005.png","content/npcs/bull/sprite/idle/south-east/frame_006.png","content/npcs/bull/sprite/idle/south-east/frame_007.png","content/npcs/bull/sprite/idle/south-west/frame_000.png","content/npcs/bull/sprite/idle/south-west/frame_001.png","content/npcs/bull/sprite/idle/south-west/frame_002.png","content/npcs/bull/sprite/idle/south-west/frame_003.png","content/npcs/bull/sprite/idle/south-west/frame_004.png","content/npcs/bull/sprite/idle/south-west/frame_005.png","content/npcs/bull/sprite/idle/south-west/frame_006.png","content/npcs/bull/sprite/idle/south-west/frame_007.png","content/npcs/bull/sprite/idle/south/frame_000.png","content/npcs/bull/sprite/idle/south/frame_001.png","content/npcs/bull/sprite/idle/south/frame_002.png","content/npcs/bull/sprite/idle/south/frame_003.png","content/npcs/bull/sprite/idle/south/frame_004.png","content/npcs/bull/sprite/idle/south/frame_005.png","content/npcs/bull/sprite/idle/south/frame_006.png","content/npcs/bull/sprite/idle/south/frame_007.png","content/npcs/bull/sprite/idle/west/frame_000.png","content/npcs/bull/sprite/idle/west/frame_001.png","content/npcs/bull/sprite/idle/west/frame_002.png","content/npcs/bull/sprite/idle/west/frame_003.png","content/npcs/bull/sprite/idle/west/frame_004.png","content/npcs/bull/sprite/idle/west/frame_005.png","content/npcs/bull/sprite/idle/west/frame_006.png","content/npcs/bull/sprite/idle/west/frame_007.png","content/npcs/bull/sprite/sprite.json","content/npcs/bull/sprite/walk/east/frame_000.png","content/npcs/bull/sprite/walk/east/frame_001.png","content/npcs/bull/sprite/walk/east/frame_002.png","content/npcs/bull/sprite/walk/east/frame_003.png","content/npcs/bull/sprite/walk/east/frame_004.png","content/npcs/bull/sprite/walk/east/frame_005.png","content/npcs/bull/sprite/walk/east/frame_006.png","content/npcs/bull/sprite/walk/east/frame_007.png","content/npcs/bull/sprite/walk/north-east/frame_000.png","content/npcs/bull/sprite/walk/north-east/frame_001.png","content/npcs/bull/sprite/walk/north-east/frame_002.png","content/npcs/bull/sprite/walk/north-east/frame_003.png","content/npcs/bull/sprite/walk/north-east/frame_004.png","content/npcs/bull/sprite/walk/north-east/frame_005.png","content/npcs/bull/sprite/walk/north-east/frame_006.png","content/npcs/bull/sprite/walk/north-east/frame_007.png","content/npcs/bull/sprite/walk/north-west/frame_000.png","content/npcs/bull/sprite/walk/north-west/frame_001.png","content/npcs/bull/sprite/walk/north-west/frame_002.png","content/npcs/bull/sprite/walk/north-west/frame_003.png","content/npcs/bull/sprite/walk/north-west/frame_004.png","content/npcs/bull/sprite/walk/north-west/frame_005.png","content/npcs/bull/sprite/walk/north-west/frame_006.png","content/npcs/bull/sprite/walk/north-west/frame_007.png","content/npcs/bull/sprite/walk/north/frame_000.png","content/npcs/bull/sprite/walk/north/frame_001.png","content/npcs/bull/sprite/walk/north/frame_002.png","content/npcs/bull/sprite/walk/north/frame_003.png","content/npcs/bull/sprite/walk/north/frame_004.png","content/npcs/bull/sprite/walk/north/frame_005.png","content/npcs/bull/sprite/walk/north/frame_006.png","content/npcs/bull/sprite/walk/north/frame_007.png","content/npcs/bull/sprite/walk/south-east/frame_000.png","content/npcs/bull/sprite/walk/south-east/frame_001.png","content/npcs/bull/sprite/walk/south-east/frame_002.png","content/npcs/bull/sprite/walk/south-east/frame_003.png","content/npcs/bull/sprite/walk/south-east/frame_004.png","content/npcs/bull/sprite/walk/south-east/frame_005.png","content/npcs/bull/sprite/walk/south-east/frame_006.png","content/npcs/bull/sprite/walk/south-east/frame_007.png","content/npcs/bull/sprite/walk/south-west/frame_000.png","content/npcs/bull/sprite/walk/south-west/frame_001.png","content/npcs/bull/sprite/walk/south-west/frame_002.png","content/npcs/bull/sprite/walk/south-west/frame_003.png","content/npcs/bull/sprite/walk/south-west/frame_004.png","content/npcs/bull/sprite/walk/south-west/frame_005.png","content/npcs/bull/sprite/walk/south-west/frame_006.png","content/npcs/bull/sprite/walk/south-west/frame_007.png","content/npcs/bull/sprite/walk/south/frame_000.png","content/npcs/bull/sprite/walk/south/frame_001.png","content/npcs/bull/sprite/walk/south/frame_002.png","content/npcs/bull/sprite/walk/south/frame_003.png","content/npcs/bull/sprite/walk/south/frame_004.png","content/npcs/bull/sprite/walk/south/frame_005.png","content/npcs/bull/sprite/walk/south/frame_006.png","content/npcs/bull/sprite/walk/south/frame_007.png","content/npcs/bull/sprite/walk/west/frame_000.png","content/npcs/bull/sprite/walk/west/frame_001.png","content/npcs/bull/sprite/walk/west/frame_002.png","content/npcs/bull/sprite/walk/west/frame_003.png","content/npcs/bull/sprite/walk/west/frame_004.png","content/npcs/bull/sprite/walk/west/frame_005.png","content/npcs/bull/sprite/walk/west/frame_006.png","content/npcs/bull/sprite/walk/west/frame_007.png","content/npcs/cat/sprite/idle/east/frame_000.png","content/npcs/cat/sprite/idle/east/frame_001.png","content/npcs/cat/sprite/idle/east/frame_002.png","content/npcs/cat/sprite/idle/east/frame_003.png","content/npcs/cat/sprite/idle/east/frame_004.png","content/npcs/cat/sprite/idle/east/frame_005.png","content/npcs/cat/sprite/idle/east/frame_006.png","content/npcs/cat/sprite/idle/east/frame_007.png","content/npcs/cat/sprite/idle/north-east/frame_000.png","content/npcs/cat/sprite/idle/north-east/frame_001.png","content/npcs/cat/sprite/idle/north-east/frame_002.png","content/npcs/cat/sprite/idle/north-east/frame_003.png","content/npcs/cat/sprite/idle/north-east/frame_004.png","content/npcs/cat/sprite/idle/north-east/frame_005.png","content/npcs/cat/sprite/idle/north-east/frame_006.png","content/npcs/cat/sprite/idle/north-east/frame_007.png","content/npcs/cat/sprite/idle/north-west/frame_000.png","content/npcs/cat/sprite/idle/north-west/frame_001.png","content/npcs/cat/sprite/idle/north-west/frame_002.png","content/npcs/cat/sprite/idle/north-west/frame_003.png","content/npcs/cat/sprite/idle/north-west/frame_004.png","content/npcs/cat/sprite/idle/north-west/frame_005.png","content/npcs/cat/sprite/idle/north-west/frame_006.png","content/npcs/cat/sprite/idle/north-west/frame_007.png","content/npcs/cat/sprite/idle/north/frame_000.png","content/npcs/cat/sprite/idle/north/frame_001.png","content/npcs/cat/sprite/idle/north/frame_002.png","content/npcs/cat/sprite/idle/north/frame_003.png","content/npcs/cat/sprite/idle/north/frame_004.png","content/npcs/cat/sprite/idle/north/frame_005.png","content/npcs/cat/sprite/idle/north/frame_006.png","content/npcs/cat/sprite/idle/north/frame_007.png","content/npcs/cat/sprite/idle/south-east/frame_000.png","content/npcs/cat/sprite/idle/south-east/frame_001.png","content/npcs/cat/sprite/idle/south-east/frame_002.png","content/npcs/cat/sprite/idle/south-east/frame_003.png","content/npcs/cat/sprite/idle/south-east/frame_004.png","content/npcs/cat/sprite/idle/south-east/frame_005.png","content/npcs/cat/sprite/idle/south-east/frame_006.png","content/npcs/cat/sprite/idle/south-east/frame_007.png","content/npcs/cat/sprite/idle/south-west/frame_000.png","content/npcs/cat/sprite/idle/south-west/frame_001.png","content/npcs/cat/sprite/idle/south-west/frame_002.png","content/npcs/cat/sprite/idle/south-west/frame_003.png","content/npcs/cat/sprite/idle/south-west/frame_004.png","content/npcs/cat/sprite/idle/south-west/frame_005.png","content/npcs/cat/sprite/idle/south-west/frame_006.png","content/npcs/cat/sprite/idle/south-west/frame_007.png","content/npcs/cat/sprite/idle/south/frame_000.png","content/npcs/cat/sprite/idle/south/frame_001.png","content/npcs/cat/sprite/idle/south/frame_002.png","content/npcs/cat/sprite/idle/south/frame_003.png","content/npcs/cat/sprite/idle/south/frame_004.png","content/npcs/cat/sprite/idle/south/frame_005.png","content/npcs/cat/sprite/idle/south/frame_006.png","content/npcs/cat/sprite/idle/south/frame_007.png","content/npcs/cat/sprite/idle/west/frame_000.png","content/npcs/cat/sprite/idle/west/frame_001.png","content/npcs/cat/sprite/idle/west/frame_002.png","content/npcs/cat/sprite/idle/west/frame_003.png","content/npcs/cat/sprite/idle/west/frame_004.png","content/npcs/cat/sprite/idle/west/frame_005.png","content/npcs/cat/sprite/idle/west/frame_006.png","content/npcs/cat/sprite/idle/west/frame_007.png","content/npcs/cat/sprite/sprite.json","content/npcs/cat/sprite/walk/east/frame_000.png","content/npcs/cat/sprite/walk/east/frame_001.png","content/npcs/cat/sprite/walk/east/frame_002.png","content/npcs/cat/sprite/walk/east/frame_003.png","content/npcs/cat/sprite/walk/east/frame_004.png","content/npcs/cat/sprite/walk/east/frame_005.png","content/npcs/cat/sprite/walk/north-east/frame_000.png","content/npcs/cat/sprite/walk/north-east/frame_001.png","content/npcs/cat/sprite/walk/north-east/frame_002.png","content/npcs/cat/sprite/walk/north-east/frame_003.png","content/npcs/cat/sprite/walk/north-east/frame_004.png","content/npcs/cat/sprite/walk/north-east/frame_005.png","content/npcs/cat/sprite/walk/north-west/frame_000.png","content/npcs/cat/sprite/walk/north-west/frame_001.png","content/npcs/cat/sprite/walk/north-west/frame_002.png","content/npcs/cat/sprite/walk/north-west/frame_003.png","content/npcs/cat/sprite/walk/north-west/frame_004.png","content/npcs/cat/sprite/walk/north-west/frame_005.png","content/npcs/cat/sprite/walk/north/frame_000.png","content/npcs/cat/sprite/walk/north/frame_001.png","content/npcs/cat/sprite/walk/north/frame_002.png","content/npcs/cat/sprite/walk/north/frame_003.png","content/npcs/cat/sprite/walk/north/frame_004.png","content/npcs/cat/sprite/walk/north/frame_005.png","content/npcs/cat/sprite/walk/south-east/frame_000.png","content/npcs/cat/sprite/walk/south-east/frame_001.png","content/npcs/cat/sprite/walk/south-east/frame_002.png","content/npcs/cat/sprite/walk/south-east/frame_003.png","content/npcs/cat/sprite/walk/south-east/frame_004.png","content/npcs/cat/sprite/walk/south-east/frame_005.png","content/npcs/cat/sprite/walk/south-west/frame_000.png","content/npcs/cat/sprite/walk/south-west/frame_001.png","content/npcs/cat/sprite/walk/south-west/frame_002.png","content/npcs/cat/sprite/walk/south-west/frame_003.png","content/npcs/cat/sprite/walk/south-west/frame_004.png","content/npcs/cat/sprite/walk/south-west/frame_005.png","content/npcs/cat/sprite/walk/south/frame_000.png","content/npcs/cat/sprite/walk/south/frame_001.png","content/npcs/cat/sprite/walk/south/frame_002.png","content/npcs/cat/sprite/walk/south/frame_003.png","content/npcs/cat/sprite/walk/south/frame_004.png","content/npcs/cat/sprite/walk/south/frame_005.png","content/npcs/cat/sprite/walk/west/frame_000.png","content/npcs/cat/sprite/walk/west/frame_001.png","content/npcs/cat/sprite/walk/west/frame_002.png","content/npcs/cat/sprite/walk/west/frame_003.png","content/npcs/cat/sprite/walk/west/frame_004.png","content/npcs/cat/sprite/walk/west/frame_005.png","content/npcs/heather/sprite/attack/east/frame_000.png","content/npcs/heather/sprite/attack/east/frame_001.png","content/npcs/heather/sprite/attack/east/frame_002.png","content/npcs/heather/sprite/attack/east/frame_003.png","content/npcs/heather/sprite/attack/east/frame_004.png","content/npcs/heather/sprite/attack/east/frame_005.png","content/npcs/heather/sprite/attack/east/frame_006.png","content/npcs/heather/sprite/attack/east/frame_007.png","content/npcs/heather/sprite/attack/east/frame_008.png","content/npcs/heather/sprite/attack/north-east/frame_000.png","content/npcs/heather/sprite/attack/north-east/frame_001.png","content/npcs/heather/sprite/attack/north-east/frame_002.png","content/npcs/heather/sprite/attack/north-east/frame_003.png","content/npcs/heather/sprite/attack/north-east/frame_004.png","content/npcs/heather/sprite/attack/north-east/frame_005.png","content/npcs/heather/sprite/attack/north-east/frame_006.png","content/npcs/heather/sprite/attack/north-east/frame_007.png","content/npcs/heather/sprite/attack/north-east/frame_008.png","content/npcs/heather/sprite/attack/north-west/frame_000.png","content/npcs/heather/sprite/attack/north-west/frame_001.png","content/npcs/heather/sprite/attack/north-west/frame_002.png","content/npcs/heather/sprite/attack/north-west/frame_003.png","content/npcs/heather/sprite/attack/north-west/frame_004.png","content/npcs/heather/sprite/attack/north-west/frame_005.png","content/npcs/heather/sprite/attack/north-west/frame_006.png","content/npcs/heather/sprite/attack/north-west/frame_007.png","content/npcs/heather/sprite/attack/north-west/frame_008.png","content/npcs/heather/sprite/attack/north/frame_000.png","content/npcs/heather/sprite/attack/north/frame_001.png","content/npcs/heather/sprite/attack/north/frame_002.png","content/npcs/heather/sprite/attack/north/frame_003.png","content/npcs/heather/sprite/attack/north/frame_004.png","content/npcs/heather/sprite/attack/north/frame_005.png","content/npcs/heather/sprite/attack/north/frame_006.png","content/npcs/heather/sprite/attack/north/frame_007.png","content/npcs/heather/sprite/attack/north/frame_008.png","content/npcs/heather/sprite/attack/south-east/frame_000.png","content/npcs/heather/sprite/attack/south-east/frame_001.png","content/npcs/heather/sprite/attack/south-east/frame_002.png","content/npcs/heather/sprite/attack/south-east/frame_003.png","content/npcs/heather/sprite/attack/south-east/frame_004.png","content/npcs/heather/sprite/attack/south-east/frame_005.png","content/npcs/heather/sprite/attack/south-east/frame_006.png","content/npcs/heather/sprite/attack/south-east/frame_007.png","content/npcs/heather/sprite/attack/south-east/frame_008.png","content/npcs/heather/sprite/attack/south-west/frame_000.png","content/npcs/heather/sprite/attack/south-west/frame_001.png","content/npcs/heather/sprite/attack/south-west/frame_002.png","content/npcs/heather/sprite/attack/south-west/frame_003.png","content/npcs/heather/sprite/attack/south-west/frame_004.png","content/npcs/heather/sprite/attack/south-west/frame_005.png","content/npcs/heather/sprite/attack/south-west/frame_006.png","content/npcs/heather/sprite/attack/south-west/frame_007.png","content/npcs/heather/sprite/attack/south-west/frame_008.png","content/npcs/heather/sprite/attack/south/frame_000.png","content/npcs/heather/sprite/attack/south/frame_001.png","content/npcs/heather/sprite/attack/south/frame_002.png","content/npcs/heather/sprite/attack/south/frame_003.png","content/npcs/heather/sprite/attack/south/frame_004.png","content/npcs/heather/sprite/attack/south/frame_005.png","content/npcs/heather/sprite/attack/south/frame_006.png","content/npcs/heather/sprite/attack/south/frame_007.png","content/npcs/heather/sprite/attack/south/frame_008.png","content/npcs/heather/sprite/attack/west/frame_000.png","content/npcs/heather/sprite/attack/west/frame_001.png","content/npcs/heather/sprite/attack/west/frame_002.png","content/npcs/heather/sprite/attack/west/frame_003.png","content/npcs/heather/sprite/attack/west/frame_004.png","content/npcs/heather/sprite/attack/west/frame_005.png","content/npcs/heather/sprite/attack/west/frame_006.png","content/npcs/heather/sprite/attack/west/frame_007.png","content/npcs/heather/sprite/attack/west/frame_008.png","content/npcs/heather/sprite/idle/east/frame_000.png","content/npcs/heather/sprite/idle/east/frame_001.png","content/npcs/heather/sprite/idle/east/frame_002.png","content/npcs/heather/sprite/idle/east/frame_003.png","content/npcs/heather/sprite/idle/north-east/frame_000.png","content/npcs/heather/sprite/idle/north-east/frame_001.png","content/npcs/heather/sprite/idle/north-east/frame_002.png","content/npcs/heather/sprite/idle/north-east/frame_003.png","content/npcs/heather/sprite/idle/north-west/frame_000.png","content/npcs/heather/sprite/idle/north-west/frame_001.png","content/npcs/heather/sprite/idle/north-west/frame_002.png","content/npcs/heather/sprite/idle/north-west/frame_003.png","content/npcs/heather/sprite/idle/north/frame_000.png","content/npcs/heather/sprite/idle/north/frame_001.png","content/npcs/heather/sprite/idle/north/frame_002.png","content/npcs/heather/sprite/idle/north/frame_003.png","content/npcs/heather/sprite/idle/south-east/frame_000.png","content/npcs/heather/sprite/idle/south-east/frame_001.png","content/npcs/heather/sprite/idle/south-east/frame_002.png","content/npcs/heather/sprite/idle/south-east/frame_003.png","content/npcs/heather/sprite/idle/south-west/frame_000.png","content/npcs/heather/sprite/idle/south-west/frame_001.png","content/npcs/heather/sprite/idle/south-west/frame_002.png","content/npcs/heather/sprite/idle/south-west/frame_003.png","content/npcs/heather/sprite/idle/south/frame_000.png","content/npcs/heather/sprite/idle/south/frame_001.png","content/npcs/heather/sprite/idle/south/frame_002.png","content/npcs/heather/sprite/idle/south/frame_003.png","content/npcs/heather/sprite/idle/west/frame_000.png","content/npcs/heather/sprite/idle/west/frame_001.png","content/npcs/heather/sprite/idle/west/frame_002.png","content/npcs/heather/sprite/idle/west/frame_003.png","content/npcs/heather/sprite/sprite.json","content/npcs/heather/sprite/walk/east/frame_000.png","content/npcs/heather/sprite/walk/east/frame_001.png","content/npcs/heather/sprite/walk/east/frame_002.png","content/npcs/heather/sprite/walk/east/frame_003.png","content/npcs/heather/sprite/walk/east/frame_004.png","content/npcs/heather/sprite/walk/east/frame_005.png","content/npcs/heather/sprite/walk/east/frame_006.png","content/npcs/heather/sprite/walk/east/frame_007.png","content/npcs/heather/sprite/walk/north-east/frame_000.png","content/npcs/heather/sprite/walk/north-east/frame_001.png","content/npcs/heather/sprite/walk/north-east/frame_002.png","content/npcs/heather/sprite/walk/north-east/frame_003.png","content/npcs/heather/sprite/walk/north-east/frame_004.png","content/npcs/heather/sprite/walk/north-east/frame_005.png","content/npcs/heather/sprite/walk/north-east/frame_006.png","content/npcs/heather/sprite/walk/north-east/frame_007.png","content/npcs/heather/sprite/walk/north-west/frame_000.png","content/npcs/heather/sprite/walk/north-west/frame_001.png","content/npcs/heather/sprite/walk/north-west/frame_002.png","content/npcs/heather/sprite/walk/north-west/frame_003.png","content/npcs/heather/sprite/walk/north-west/frame_004.png","content/npcs/heather/sprite/walk/north-west/frame_005.png","content/npcs/heather/sprite/walk/north-west/frame_006.png","content/npcs/heather/sprite/walk/north-west/frame_007.png","content/npcs/heather/sprite/walk/north/frame_000.png","content/npcs/heather/sprite/walk/north/frame_001.png","content/npcs/heather/sprite/walk/north/frame_002.png","content/npcs/heather/sprite/walk/north/frame_003.png","content/npcs/heather/sprite/walk/north/frame_004.png","content/npcs/heather/sprite/walk/north/frame_005.png","content/npcs/heather/sprite/walk/north/frame_006.png","content/npcs/heather/sprite/walk/north/frame_007.png","content/npcs/heather/sprite/walk/south-east/frame_000.png","content/npcs/heather/sprite/walk/south-east/frame_001.png","content/npcs/heather/sprite/walk/south-east/frame_002.png","content/npcs/heather/sprite/walk/south-east/frame_003.png","content/npcs/heather/sprite/walk/south-east/frame_004.png","content/npcs/heather/sprite/walk/south-east/frame_005.png","content/npcs/heather/sprite/walk/south-east/frame_006.png","content/npcs/heather/sprite/walk/south-east/frame_007.png","content/npcs/heather/sprite/walk/south-west/frame_000.png","content/npcs/heather/sprite/walk/south-west/frame_001.png","content/npcs/heather/sprite/walk/south-west/frame_002.png","content/npcs/heather/sprite/walk/south-west/frame_003.png","content/npcs/heather/sprite/walk/south-west/frame_004.png","content/npcs/heather/sprite/walk/south-west/frame_005.png","content/npcs/heather/sprite/walk/south-west/frame_006.png","content/npcs/heather/sprite/walk/south-west/frame_007.png","content/npcs/heather/sprite/walk/south/frame_000.png","content/npcs/heather/sprite/walk/south/frame_001.png","content/npcs/heather/sprite/walk/south/frame_002.png","content/npcs/heather/sprite/walk/south/frame_003.png","content/npcs/heather/sprite/walk/south/frame_004.png","content/npcs/heather/sprite/walk/south/frame_005.png","content/npcs/heather/sprite/walk/south/frame_006.png","content/npcs/heather/sprite/walk/south/frame_007.png","content/npcs/heather/sprite/walk/west/frame_000.png","content/npcs/heather/sprite/walk/west/frame_001.png","content/npcs/heather/sprite/walk/west/frame_002.png","content/npcs/heather/sprite/walk/west/frame_003.png","content/npcs/heather/sprite/walk/west/frame_004.png","content/npcs/heather/sprite/walk/west/frame_005.png","content/npcs/heather/sprite/walk/west/frame_006.png","content/npcs/heather/sprite/walk/west/frame_007.png","content/npcs/shepherd/sprite/sprite.json","content/npcs/shepherd/sprite/sprite.png","content/player/sounds/splat/splat.wav","content/player/sounds/throw/throw.wav","content/sprites/ball_blue/sprite.json","content/sprites/ball_blue/sprite.png","content/sprites/ball_orange/sprite.json","content/sprites/ball_orange/sprite.png","content/sprites/ball_red/sprite.json","content/sprites/ball_red/sprite.png","content/sprites/barstool/sprite.json","content/sprites/barstool/sprite.png","content/sprites/cat_grey/sprite.json","content/sprites/cat_grey/sprite.png","content/sprites/chair_dining/sprite.json","content/sprites/chair_dining/sprite.png","content/sprites/chair_lounge/sprite.json","content/sprites/chair_lounge/sprite.png","content/sprites/chair_office/sprite.json","content/sprites/chair_office/sprite.png","content/sprites/chair_patio/sprite.json","content/sprites/chair_patio/sprite.png","content/sprites/dog_bowls/sprite.json","content/sprites/dog_bowls/sprite.png","content/sprites/dumbbells/sprite.json","content/sprites/dumbbells/sprite.png","content/sprites/elliptical/sprite.json","content/sprites/elliptical/sprite.png","content/sprites/exercise_ball/sprite.json","content/sprites/exercise_ball/sprite.png","content/sprites/fan_tower/sprite.json","content/sprites/fan_tower/sprite.png","content/sprites/fire/sprite.json","content/sprites/fire/sprite.png","content/sprites/grass_field/sprite.json","content/sprites/grass_field/sprite.png","content/sprites/grass_ornamental/sprite.json","content/sprites/grass_ornamental/sprite.png","content/sprites/kayak/sprite.json","content/sprites/kayak/sprite.png","content/sprites/kiddie_pool/sprite.json","content/sprites/kiddie_pool/sprite.png","content/sprites/lamp_post/sprite.json","content/sprites/lamp_post/sprite.png","content/sprites/orange/sprite.json","content/sprites/orange/sprite.png","content/sprites/orb/idle/frame_000.png","content/sprites/orb/idle/frame_001.png","content/sprites/orb/idle/frame_002.png","content/sprites/orb/idle/frame_003.png","content/sprites/orb/sprite.json","content/sprites/person/sprite.json","content/sprites/person/sprite.png","content/sprites/plant_floor/sprite.json","content/sprites/plant_floor/sprite.png","content/sprites/plant_prayer/sprite.json","content/sprites/plant_prayer/sprite.png","content/sprites/plant_spider/sprite.json","content/sprites/plant_spider/sprite.png","content/sprites/plant_tree_pot/sprite.json","content/sprites/plant_tree_pot/sprite.png","content/sprites/pool_rail/sprite.json","content/sprites/pool_rail/sprite.png","content/sprites/punching_bag/sprite.json","content/sprites/punching_bag/sprite.png","content/sprites/sconce/sprite.json","content/sprites/sconce/sprite.png","content/sprites/shrub/sprite.json","content/sprites/shrub/sprite.png","content/sprites/shrub_flower/sprite.json","content/sprites/shrub_flower/sprite.png","content/sprites/studio_light/sprite.json","content/sprites/studio_light/sprite.png","content/sprites/toy_ring/sprite.json","content/sprites/toy_ring/sprite.png","content/sprites/tree_column/sprite.json","content/sprites/tree_column/sprite.png","content/sprites/tree_maple/sprite.json","content/sprites/tree_maple/sprite.png","content/sprites/tree_oak/sprite.json","content/sprites/tree_oak/sprite.png","content/sprites/truck_red/sprite.json","content/sprites/truck_red/sprite.png","content/sprites/weeds/sprite.json","content/sprites/weeds/sprite.png","content/sprites/wind_chimes/sprite.json","content/sprites/wind_chimes/sprite.png","content/npcs/heather/sounds/attack/shout_01.wav","content/furniture/reef_tank/textures/reef_acro.png","content/furniture/reef_tank/textures/reef_brain.png","content/furniture/reef_tank/textures/reef_fan.png","content/furniture/reef_tank/textures/reef_fish_chromis.png","content/furniture/reef_tank/textures/reef_fish_clown.png","content/furniture/reef_tank/textures/reef_fish_gramma.png","content/furniture/reef_tank/textures/reef_fish_tang.png","content/furniture/reef_tank/textures/reef_fish_yellow.png","content/furniture/reef_tank/textures/reef_rock.png","content/furniture/reef_tank/textures/reef_sand.png","content/furniture/reef_tank/textures/reef_staghorn.png","content/furniture/reef_tank/textures/reef_surface.png","content/furniture/reef_tank/textures/reef_tentacle.png","content/furniture/reef_tank/textures/reef_water.png","assets/textures/espresso_dark.png","assets/textures/espresso_edge.png","assets/textures/espresso_frame.png","content/npcs/cat/sounds/idle/meow_01.wav","content/npcs/cat/sounds/idle/meow_02.wav","content/npcs/cat/sounds/idle/meow_03.wav","content/npcs/cat/sounds/idle/purr_01.wav","content/npcs/heather/sounds/active/alert_01.wav","content/player/sounds/whistle/whistle.wav","content/npcs/heather/sounds/active/alert_02.wav","content/furniture/fridge/textures/beer_can.png","content/furniture/fridge/textures/beer_can_blue.png","content/furniture/fridge/textures/can_top.png","content/furniture/fridge/textures/fire_whisky.png","content/furniture/fridge/textures/fridge_liner.png","assets/textures/door_slab_grey.png","content/furniture/cross_trainer/textures/gym_trainer_rail.png","content/furniture/cross_trainer/textures/gym_trainer_screen.png","content/furniture/exercise_mats/textures/gym_blue_sheet.png","content/furniture/floor_fan/textures/gym_fan.png","content/furniture/gym_duffel/textures/gym_yellow.png","content/furniture/gym_shelves/textures/gym_lime.png","content/furniture/gym_shelves/textures/gym_teal.png","content/furniture/heavy_bag/textures/gym_bag_skin.png","content/furniture/rowing_machine/textures/gym_flywheel.png","content/furniture/rowing_machine/textures/gym_monitor.png","content/furniture/wheeled_bag/textures/gym_bag_panel.png","content/furniture/wrapped_box/textures/gym_plastic.png","content/npcs/red_f150/sprite/sprite.json","content/npcs/red_f150/sounds/idle/engine.wav","content/npcs/red_f150/sprite/idle/east/frame_000.png","content/npcs/red_f150/sprite/idle/north-east/frame_000.png","content/npcs/red_f150/sprite/idle/north-west/frame_000.png","content/npcs/red_f150/sprite/idle/north/frame_000.png","content/npcs/red_f150/sprite/idle/south-east/frame_000.png","content/npcs/red_f150/sprite/idle/south-west/frame_000.png","content/npcs/red_f150/sprite/idle/south/frame_000.png","content/npcs/red_f150/sprite/idle/west/frame_000.png","content/npcs/red_f150/sounds/active/horn_01.wav","content/npcs/red_f150/sounds/death/explosion_01.wav","content/npcs/shepherd/sounds/idle/bark_single_01.wav","content/npcs/shepherd/sounds/idle/bark_single_02.wav","content/npcs/shepherd/sounds/idle/bark_single_03.wav","content/npcs/shepherd/sounds/idle/bark_single_04.wav","content/npcs/shepherd/sounds/idle/bark_single_05.wav","content/npcs/shepherd/sounds/idle/bark_single_06.wav","content/npcs/shepherd/sounds/idle/bark_single_07.wav","content/npcs/shepherd/sounds/idle/bark_single_08.wav","content/npcs/shepherd/sounds/idle/bark_double_01.wav","content/npcs/shepherd/sounds/idle/bark_double_02.wav","content/npcs/shepherd/sounds/idle/bark_double_03.wav","content/npcs/shepherd/sounds/idle/bark_triple_01.wav","content/npcs/shepherd/sounds/idle/bark_triple_02.wav","content/npcs/shepherd/sounds/idle/bark_triple_03.wav","content/npcs/shepherd/sounds/idle/bark_run_01.wav","content/npcs/shepherd/sounds/idle/bark_run_02.wav","content/npcs/shepherd/sounds/called/woof_woof_01.wav","content/npcs/shepherd/sounds/called/woof_woof_02.wav","content/npcs/shepherd/sounds/called/woof_woof_03.wav","content/npcs/heather/sounds/attack/alert_01.wav","content/npcs/heather/sounds/attack/alert_02.wav","content/player/sounds/dismiss/dismiss.wav","content/npcs/german_shepherd/sprite/idle/east/frame_000.png","content/npcs/german_shepherd/sprite/idle/east/frame_001.png","content/npcs/german_shepherd/sprite/idle/east/frame_002.png","content/npcs/german_shepherd/sprite/idle/east/frame_003.png","content/npcs/german_shepherd/sprite/idle/east/frame_004.png","content/npcs/german_shepherd/sprite/idle/east/frame_005.png","content/npcs/german_shepherd/sprite/idle/east/frame_006.png","content/npcs/german_shepherd/sprite/idle/east/frame_007.png","content/npcs/german_shepherd/sprite/idle/east/frame_008.png","content/npcs/german_shepherd/sprite/idle/north-east/frame_000.png","content/npcs/german_shepherd/sprite/idle/north-east/frame_001.png","content/npcs/german_shepherd/sprite/idle/north-east/frame_002.png","content/npcs/german_shepherd/sprite/idle/north-east/frame_003.png","content/npcs/german_shepherd/sprite/idle/north-east/frame_004.png","content/npcs/german_shepherd/sprite/idle/north-east/frame_005.png","content/npcs/german_shepherd/sprite/idle/north-east/frame_006.png","content/npcs/german_shepherd/sprite/idle/north-east/frame_007.png","content/npcs/german_shepherd/sprite/idle/north-east/frame_008.png","content/npcs/german_shepherd/sprite/idle/north-west/frame_000.png","content/npcs/german_shepherd/sprite/idle/north-west/frame_001.png","content/npcs/german_shepherd/sprite/idle/north-west/frame_002.png","content/npcs/german_shepherd/sprite/idle/north-west/frame_003.png","content/npcs/german_shepherd/sprite/idle/north-west/frame_004.png","content/npcs/german_shepherd/sprite/idle/north-west/frame_005.png","content/npcs/german_shepherd/sprite/idle/north-west/frame_006.png","content/npcs/german_shepherd/sprite/idle/north-west/frame_007.png","content/npcs/german_shepherd/sprite/idle/north-west/frame_008.png","content/npcs/german_shepherd/sprite/idle/north/frame_000.png","content/npcs/german_shepherd/sprite/idle/north/frame_001.png","content/npcs/german_shepherd/sprite/idle/north/frame_002.png","content/npcs/german_shepherd/sprite/idle/north/frame_003.png","content/npcs/german_shepherd/sprite/idle/north/frame_004.png","content/npcs/german_shepherd/sprite/idle/north/frame_005.png","content/npcs/german_shepherd/sprite/idle/north/frame_006.png","content/npcs/german_shepherd/sprite/idle/north/frame_007.png","content/npcs/german_shepherd/sprite/idle/north/frame_008.png","content/npcs/german_shepherd/sprite/idle/south-east/frame_000.png","content/npcs/german_shepherd/sprite/idle/south-east/frame_001.png","content/npcs/german_shepherd/sprite/idle/south-east/frame_002.png","content/npcs/german_shepherd/sprite/idle/south-east/frame_003.png","content/npcs/german_shepherd/sprite/idle/south-east/frame_004.png","content/npcs/german_shepherd/sprite/idle/south-east/frame_005.png","content/npcs/german_shepherd/sprite/idle/south-east/frame_006.png","content/npcs/german_shepherd/sprite/idle/south-east/frame_007.png","content/npcs/german_shepherd/sprite/idle/south-east/frame_008.png","content/npcs/german_shepherd/sprite/idle/south-west/frame_000.png","content/npcs/german_shepherd/sprite/idle/south-west/frame_001.png","content/npcs/german_shepherd/sprite/idle/south-west/frame_002.png","content/npcs/german_shepherd/sprite/idle/south-west/frame_003.png","content/npcs/german_shepherd/sprite/idle/south-west/frame_004.png","content/npcs/german_shepherd/sprite/idle/south-west/frame_005.png","content/npcs/german_shepherd/sprite/idle/south-west/frame_006.png","content/npcs/german_shepherd/sprite/idle/south-west/frame_007.png","content/npcs/german_shepherd/sprite/idle/south-west/frame_008.png","content/npcs/german_shepherd/sprite/idle/south/frame_000.png","content/npcs/german_shepherd/sprite/idle/south/frame_001.png","content/npcs/german_shepherd/sprite/idle/south/frame_002.png","content/npcs/german_shepherd/sprite/idle/south/frame_003.png","content/npcs/german_shepherd/sprite/idle/south/frame_004.png","content/npcs/german_shepherd/sprite/idle/south/frame_005.png","content/npcs/german_shepherd/sprite/idle/south/frame_006.png","content/npcs/german_shepherd/sprite/idle/south/frame_007.png","content/npcs/german_shepherd/sprite/idle/south/frame_008.png","content/npcs/german_shepherd/sprite/idle/west/frame_000.png","content/npcs/german_shepherd/sprite/idle/west/frame_001.png","content/npcs/german_shepherd/sprite/idle/west/frame_002.png","content/npcs/german_shepherd/sprite/idle/west/frame_003.png","content/npcs/german_shepherd/sprite/idle/west/frame_004.png","content/npcs/german_shepherd/sprite/idle/west/frame_005.png","content/npcs/german_shepherd/sprite/idle/west/frame_006.png","content/npcs/german_shepherd/sprite/idle/west/frame_007.png","content/npcs/german_shepherd/sprite/idle/west/frame_008.png","content/npcs/german_shepherd/sprite/walk/east/frame_000.png","content/npcs/german_shepherd/sprite/walk/east/frame_001.png","content/npcs/german_shepherd/sprite/walk/east/frame_002.png","content/npcs/german_shepherd/sprite/walk/east/frame_003.png","content/npcs/german_shepherd/sprite/walk/east/frame_004.png","content/npcs/german_shepherd/sprite/walk/east/frame_005.png","content/npcs/german_shepherd/sprite/walk/north-east/frame_000.png","content/npcs/german_shepherd/sprite/walk/north-east/frame_001.png","content/npcs/german_shepherd/sprite/walk/north-east/frame_002.png","content/npcs/german_shepherd/sprite/walk/north-east/frame_003.png","content/npcs/german_shepherd/sprite/walk/north-east/frame_004.png","content/npcs/german_shepherd/sprite/walk/north-east/frame_005.png","content/npcs/german_shepherd/sprite/walk/north-west/frame_000.png","content/npcs/german_shepherd/sprite/walk/north-west/frame_001.png","content/npcs/german_shepherd/sprite/walk/north-west/frame_002.png","content/npcs/german_shepherd/sprite/walk/north-west/frame_003.png","content/npcs/german_shepherd/sprite/walk/north-west/frame_004.png","content/npcs/german_shepherd/sprite/walk/north-west/frame_005.png","content/npcs/german_shepherd/sprite/walk/north/frame_000.png","content/npcs/german_shepherd/sprite/walk/north/frame_001.png","content/npcs/german_shepherd/sprite/walk/north/frame_002.png","content/npcs/german_shepherd/sprite/walk/north/frame_003.png","content/npcs/german_shepherd/sprite/walk/north/frame_004.png","content/npcs/german_shepherd/sprite/walk/north/frame_005.png","content/npcs/german_shepherd/sprite/walk/south-east/frame_000.png","content/npcs/german_shepherd/sprite/walk/south-east/frame_001.png","content/npcs/german_shepherd/sprite/walk/south-east/frame_002.png","content/npcs/german_shepherd/sprite/walk/south-east/frame_003.png","content/npcs/german_shepherd/sprite/walk/south-east/frame_004.png","content/npcs/german_shepherd/sprite/walk/south-east/frame_005.png","content/npcs/german_shepherd/sprite/walk/south-west/frame_000.png","content/npcs/german_shepherd/sprite/walk/south-west/frame_001.png","content/npcs/german_shepherd/sprite/walk/south-west/frame_002.png","content/npcs/german_shepherd/sprite/walk/south-west/frame_003.png","content/npcs/german_shepherd/sprite/walk/south-west/frame_004.png","content/npcs/german_shepherd/sprite/walk/south-west/frame_005.png","content/npcs/german_shepherd/sprite/walk/south/frame_000.png","content/npcs/german_shepherd/sprite/walk/south/frame_001.png","content/npcs/german_shepherd/sprite/walk/south/frame_002.png","content/npcs/german_shepherd/sprite/walk/south/frame_003.png","content/npcs/german_shepherd/sprite/walk/south/frame_004.png","content/npcs/german_shepherd/sprite/walk/south/frame_005.png","content/npcs/german_shepherd/sprite/walk/west/frame_000.png","content/npcs/german_shepherd/sprite/walk/west/frame_001.png","content/npcs/german_shepherd/sprite/walk/west/frame_002.png","content/npcs/german_shepherd/sprite/walk/west/frame_003.png","content/npcs/german_shepherd/sprite/walk/west/frame_004.png","content/npcs/german_shepherd/sprite/walk/west/frame_005.png","content/npcs/german_shepherd/sprite/sprite.json","content/npcs/german_shepherd/sounds/idle/bark_double_01.wav","content/npcs/german_shepherd/sounds/idle/bark_double_02.wav","content/npcs/german_shepherd/sounds/idle/bark_double_03.wav","content/npcs/german_shepherd/sounds/idle/bark_run_01.wav","content/npcs/german_shepherd/sounds/idle/bark_run_02.wav","content/npcs/german_shepherd/sounds/idle/bark_single_01.wav","content/npcs/german_shepherd/sounds/idle/bark_single_02.wav","content/npcs/german_shepherd/sounds/idle/bark_single_03.wav","content/npcs/german_shepherd/sounds/idle/bark_single_04.wav","content/npcs/german_shepherd/sounds/idle/bark_single_05.wav","content/npcs/german_shepherd/sounds/idle/bark_single_06.wav","content/npcs/german_shepherd/sounds/idle/bark_single_07.wav","content/npcs/german_shepherd/sounds/idle/bark_single_08.wav","content/npcs/german_shepherd/sounds/idle/bark_triple_01.wav","content/npcs/german_shepherd/sounds/idle/bark_triple_02.wav","content/npcs/german_shepherd/sounds/idle/bark_triple_03.wav","content/furniture/clock_tv/textures/clock_date.png","content/furniture/clock_tv/textures/clock_time.png","content/furniture/pc_desk/textures/leather_tan.png","content/furniture/pc_desk/textures/pc_screen.png","content/furniture/pc_desk/textures/rug_honeycomb.png","content/furniture/plank_wall/textures/plank_wall.png","content/furniture/printer_bench/textures/printer_front.png","content/furniture/sea_claw/textures/sea_prizes.png","content/furniture/sea_claw/textures/sea_reef.png","content/furniture/sea_claw/textures/sea_title.png","content/furniture/sea_claw/textures/sea_water.png","content/furniture/stream_desk/textures/gift_bag.png","content/furniture/throw_loveseat/textures/throw_cherry.png","content/furniture/throw_loveseat/textures/throw_patch.png","content/furniture/stone_steps/textures/rock_edge.png","content/furniture/boulder/textures/rock_tan.png","content/furniture/path_light/textures/path_glow.png","content/furniture/paddling_pool/textures/pool_blue.png","content/furniture/garden_hose/textures/hose_lime.png","content/furniture/drain_pipe/textures/pipe_pale.png","content/furniture/post_trim/textures/trim_taupe.png","content/npcs/tim_pool/sprite/idle/east/frame_000.png","content/npcs/tim_pool/sprite/idle/east/frame_001.png","content/npcs/tim_pool/sprite/idle/east/frame_002.png","content/npcs/tim_pool/sprite/idle/east/frame_003.png","content/npcs/tim_pool/sprite/idle/east/frame_004.png","content/npcs/tim_pool/sprite/idle/east/frame_005.png","content/npcs/tim_pool/sprite/idle/east/frame_006.png","content/npcs/tim_pool/sprite/idle/east/frame_007.png","content/npcs/tim_pool/sprite/idle/north-east/frame_000.png","content/npcs/tim_pool/sprite/idle/north-east/frame_001.png","content/npcs/tim_pool/sprite/idle/north-east/frame_002.png","content/npcs/tim_pool/sprite/idle/north-east/frame_003.png","content/npcs/tim_pool/sprite/idle/north-east/frame_004.png","content/npcs/tim_pool/sprite/idle/north-east/frame_005.png","content/npcs/tim_pool/sprite/idle/north-east/frame_006.png","content/npcs/tim_pool/sprite/idle/north-east/frame_007.png","content/npcs/tim_pool/sprite/idle/north-west/frame_000.png","content/npcs/tim_pool/sprite/idle/north-west/frame_001.png","content/npcs/tim_pool/sprite/idle/north-west/frame_002.png","content/npcs/tim_pool/sprite/idle/north-west/frame_003.png","content/npcs/tim_pool/sprite/idle/north-west/frame_004.png","content/npcs/tim_pool/sprite/idle/north-west/frame_005.png","content/npcs/tim_pool/sprite/idle/north-west/frame_006.png","content/npcs/tim_pool/sprite/idle/north-west/frame_007.png","content/npcs/tim_pool/sprite/idle/north/frame_000.png","content/npcs/tim_pool/sprite/idle/north/frame_001.png","content/npcs/tim_pool/sprite/idle/north/frame_002.png","content/npcs/tim_pool/sprite/idle/north/frame_003.png","content/npcs/tim_pool/sprite/idle/north/frame_004.png","content/npcs/tim_pool/sprite/idle/north/frame_005.png","content/npcs/tim_pool/sprite/idle/north/frame_006.png","content/npcs/tim_pool/sprite/idle/north/frame_007.png","content/npcs/tim_pool/sprite/idle/south-east/frame_000.png","content/npcs/tim_pool/sprite/idle/south-east/frame_001.png","content/npcs/tim_pool/sprite/idle/south-east/frame_002.png","content/npcs/tim_pool/sprite/idle/south-east/frame_003.png","content/npcs/tim_pool/sprite/idle/south-east/frame_004.png","content/npcs/tim_pool/sprite/idle/south-east/frame_005.png","content/npcs/tim_pool/sprite/idle/south-east/frame_006.png","content/npcs/tim_pool/sprite/idle/south-east/frame_007.png","content/npcs/tim_pool/sprite/idle/south-west/frame_000.png","content/npcs/tim_pool/sprite/idle/south-west/frame_001.png","content/npcs/tim_pool/sprite/idle/south-west/frame_002.png","content/npcs/tim_pool/sprite/idle/south-west/frame_003.png","content/npcs/tim_pool/sprite/idle/south-west/frame_004.png","content/npcs/tim_pool/sprite/idle/south-west/frame_005.png","content/npcs/tim_pool/sprite/idle/south-west/frame_006.png","content/npcs/tim_pool/sprite/idle/south-west/frame_007.png","content/npcs/tim_pool/sprite/idle/south/frame_000.png","content/npcs/tim_pool/sprite/idle/south/frame_001.png","content/npcs/tim_pool/sprite/idle/south/frame_002.png","content/npcs/tim_pool/sprite/idle/south/frame_003.png","content/npcs/tim_pool/sprite/idle/south/frame_004.png","content/npcs/tim_pool/sprite/idle/south/frame_005.png","content/npcs/tim_pool/sprite/idle/south/frame_006.png","content/npcs/tim_pool/sprite/idle/south/frame_007.png","content/npcs/tim_pool/sprite/idle/west/frame_000.png","content/npcs/tim_pool/sprite/idle/west/frame_001.png","content/npcs/tim_pool/sprite/idle/west/frame_002.png","content/npcs/tim_pool/sprite/idle/west/frame_003.png","content/npcs/tim_pool/sprite/idle/west/frame_004.png","content/npcs/tim_pool/sprite/idle/west/frame_005.png","content/npcs/tim_pool/sprite/idle/west/frame_006.png","content/npcs/tim_pool/sprite/idle/west/frame_007.png","content/npcs/tim_pool/sprite/sprite.json","content/furniture/stone_edging/textures/flagstone.png","content/furniture/arcade_upright/textures/upright_dunk_low.png","content/furniture/arcade_upright/textures/upright_dunk_marquee.png","content/furniture/arcade_upright/textures/upright_dunk_top.png","content/furniture/arcade_upright/textures/upright_golf_low.png","content/furniture/arcade_upright/textures/upright_golf_marquee.png","content/furniture/arcade_upright/textures/upright_golf_top.png","content/furniture/arcade_upright/textures/upright_hawk_low.png","content/furniture/arcade_upright/textures/upright_hawk_marquee.png","content/furniture/arcade_upright/textures/upright_hawk_top.png","content/furniture/arcade_upright/textures/upright_ninja_low.png","content/furniture/arcade_upright/textures/upright_ninja_marquee.png","content/furniture/arcade_upright/textures/upright_ninja_top.png","content/furniture/arcade_upright/textures/upright_raid_low.png","content/furniture/arcade_upright/textures/upright_raid_marquee.png","content/furniture/arcade_upright/textures/upright_raid_top.png","content/furniture/tractor/textures/tractor_grille.png","content/furniture/tractor/textures/tractor_red.png","content/furniture/tractor/textures/tractor_tread.png","content/furniture/arcade_upright/textures/upright_coin.png","content/furniture/arcade_upright/textures/upright_diner_low.png","content/furniture/arcade_upright/textures/upright_diner_marquee.png","content/furniture/arcade_upright/textures/upright_diner_top.png","content/npcs/tim_pool/sounds/idle/paddle_01.wav","content/npcs/tim_pool/sounds/idle/paddle_02.wav","content/npcs/tim_pool/sounds/idle/paddle_03.wav","content/npcs/tim_pool/sounds/idle/paddle_04.wav","content/npcs/tim_pool/sounds/idle/splash_01.wav","content/npcs/tim_pool/sounds/idle/splash_02.wav","content/npcs/tim_pool/sounds/idle/splash_03.wav","content/npcs/tim_pool/sounds/idle/splash_04.wav","content/npcs/tim_pool/sounds/idle/splash_05.wav","content/npcs/tim_pool/sounds/idle/splash_06.wav","content/npcs/tim_pool/sounds/idle/splash_07.wav","content/npcs/tim_pool/sounds/idle/splash_08.wav","content/npcs/tim_pool/sounds/idle/splash_09.wav","content/npcs/tim_pool/sounds/idle/splash_10.wav","content/npcs/tim_pool/sounds/idle/splash_11.wav","content/furniture/bass_guitar/textures/bass_black.png","content/furniture/bass_guitar/textures/bass_blue.png","content/furniture/bass_guitar/textures/bass_cream.png","content/furniture/bass_guitar/textures/bass_neck.png","content/furniture/bass_guitar/textures/bass_red.png","content/furniture/bass_guitar/textures/bass_sunburst.png","content/furniture/pool_table/textures/pool_cloth.png","content/furniture/pool_table/textures/pool_wood.png","content/furniture/club_chair/textures/leather_greige.png","content/furniture/round_table/textures/table_mosaic.png","content/furniture/club_stool/textures/leather_brown.png","content/furniture/bar_run/textures/bar_cabinet.png","content/furniture/bar_run/textures/bar_tile.png","content/furniture/bar_island/textures/bar_top.png","content/furniture/candy_machine/textures/candy_balls.png","content/furniture/slider_shades/textures/shade_weave.png","content/furniture/big_canvas/textures/art_abstract.png","content/furniture/big_canvas/textures/art_knot.png","content/furniture/big_canvas/textures/art_poster.png","content/furniture/round_clock/textures/clock_round.png","content/furniture/radio/textures/radio_dial.png","content/furniture/radio/textures/radio_speaker.png","content/furniture/movie_poster/textures/poster_hooves_1.png","content/furniture/movie_poster/textures/poster_hooves_2.png","content/furniture/movie_poster/textures/poster_hooves_3.png","content/furniture/movie_poster/textures/poster_hooves_4.png","content/furniture/movie_poster/textures/poster_mile_1.png","content/furniture/movie_poster/textures/poster_mile_2.png","content/furniture/movie_poster/textures/poster_mile_3.png","content/furniture/movie_poster/textures/poster_mile_4.png","content/furniture/movie_poster/textures/poster_pool_1.png","content/furniture/movie_poster/textures/poster_pool_2.png","content/furniture/movie_poster/textures/poster_pool_3.png","content/furniture/movie_poster/textures/poster_pool_4.png","content/furniture/movie_poster/textures/poster_pulp_1.png","content/furniture/movie_poster/textures/poster_pulp_2.png","content/furniture/movie_poster/textures/poster_pulp_3.png","content/furniture/movie_poster/textures/poster_pulp_4.png","content/furniture/small_art/textures/mini_blocks.png","content/furniture/small_art/textures/mini_bull.png","content/furniture/small_art/textures/mini_hills.png","content/furniture/small_art/textures/mini_leaf.png","content/furniture/small_art/textures/mini_moon.png","content/furniture/small_art/textures/mini_sun.png","content/furniture/small_art/textures/mini_vase.png","content/furniture/small_art/textures/mini_waves.png","content/furniture/projector/textures/projector_beam.png","content/furniture/projector/textures/projector_lens.png","content/furniture/shower/textures/shower_glass.png","content/furniture/shower/textures/shower_tile.png","content/furniture/cat_tree/textures/cat_sisal.png","content/sprites/headlight/sprite.json","content/sprites/headlight/sprite.png","content/furniture/table_setting/textures/dining_bowl.png","content/furniture/table_setting/textures/dining_glaze.png","content/furniture/table_setting/textures/dining_marble.png","content/furniture/big_canvas/textures/art_leaves.png","assets/textures/splat_ketchup.png","assets/textures/splat_mustard.png","assets/textures/splat_sauce.png","assets/textures/splat_sauce2.png","assets/textures/splat_sauce3.png","content/sprites/burger/idle/frame_000.png","content/sprites/burger/idle/frame_001.png","content/sprites/burger/idle/frame_002.png","content/sprites/burger/idle/frame_003.png","content/sprites/burger/idle/frame_004.png","content/sprites/burger/idle/frame_005.png","content/sprites/burger/idle/frame_006.png","content/sprites/burger/idle/frame_007.png","content/sprites/burger/sprite.json","assets/sounds/bullet_hit.wav","assets/sounds/gunshot.wav","assets/textures/bullet_hole.png","content/npcs/andy/sprite/attack/east/frame_000.png","content/npcs/andy/sprite/attack/east/frame_001.png","content/npcs/andy/sprite/attack/east/frame_002.png","content/npcs/andy/sprite/attack/east/frame_003.png","content/npcs/andy/sprite/attack/east/frame_004.png","content/npcs/andy/sprite/attack/east/frame_005.png","content/npcs/andy/sprite/attack/east/frame_006.png","content/npcs/andy/sprite/attack/east/frame_007.png","content/npcs/andy/sprite/attack/east/frame_008.png","content/npcs/andy/sprite/attack/north-east/frame_000.png","content/npcs/andy/sprite/attack/north-east/frame_001.png","content/npcs/andy/sprite/attack/north-east/frame_002.png","content/npcs/andy/sprite/attack/north-east/frame_003.png","content/npcs/andy/sprite/attack/north-east/frame_004.png","content/npcs/andy/sprite/attack/north-east/frame_005.png","content/npcs/andy/sprite/attack/north-east/frame_006.png","content/npcs/andy/sprite/attack/north-east/frame_007.png","content/npcs/andy/sprite/attack/north-east/frame_008.png","content/npcs/andy/sprite/attack/north/frame_000.png","content/npcs/andy/sprite/attack/north/frame_001.png","content/npcs/andy/sprite/attack/north/frame_002.png","content/npcs/andy/sprite/attack/north/frame_003.png","content/npcs/andy/sprite/attack/north/frame_004.png","content/npcs/andy/sprite/attack/north/frame_005.png","content/npcs/andy/sprite/attack/north/frame_006.png","content/npcs/andy/sprite/attack/north/frame_007.png","content/npcs/andy/sprite/attack/north/frame_008.png","content/npcs/andy/sprite/attack/south-east/frame_000.png","content/npcs/andy/sprite/attack/south-east/frame_001.png","content/npcs/andy/sprite/attack/south-east/frame_002.png","content/npcs/andy/sprite/attack/south-east/frame_003.png","content/npcs/andy/sprite/attack/south-east/frame_004.png","content/npcs/andy/sprite/attack/south-east/frame_005.png","content/npcs/andy/sprite/attack/south-east/frame_006.png","content/npcs/andy/sprite/attack/south-east/frame_007.png","content/npcs/andy/sprite/attack/south-east/frame_008.png","content/npcs/andy/sprite/attack/south/frame_000.png","content/npcs/andy/sprite/attack/south/frame_001.png","content/npcs/andy/sprite/attack/south/frame_002.png","content/npcs/andy/sprite/attack/south/frame_003.png","content/npcs/andy/sprite/attack/south/frame_004.png","content/npcs/andy/sprite/attack/south/frame_005.png","content/npcs/andy/sprite/attack/south/frame_006.png","content/npcs/andy/sprite/attack/south/frame_007.png","content/npcs/andy/sprite/attack/south/frame_008.png","content/npcs/andy/sprite/idle/east/frame_000.png","content/npcs/andy/sprite/idle/east/frame_001.png","content/npcs/andy/sprite/idle/east/frame_002.png","content/npcs/andy/sprite/idle/east/frame_003.png","content/npcs/andy/sprite/idle/north-east/frame_000.png","content/npcs/andy/sprite/idle/north-east/frame_001.png","content/npcs/andy/sprite/idle/north-east/frame_002.png","content/npcs/andy/sprite/idle/north-east/frame_003.png","content/npcs/andy/sprite/idle/north/frame_000.png","content/npcs/andy/sprite/idle/north/frame_001.png","content/npcs/andy/sprite/idle/north/frame_002.png","content/npcs/andy/sprite/idle/north/frame_003.png","content/npcs/andy/sprite/idle/south-east/frame_000.png","content/npcs/andy/sprite/idle/south-east/frame_001.png","content/npcs/andy/sprite/idle/south-east/frame_002.png","content/npcs/andy/sprite/idle/south-east/frame_003.png","content/npcs/andy/sprite/idle/south/frame_000.png","content/npcs/andy/sprite/idle/south/frame_001.png","content/npcs/andy/sprite/idle/south/frame_002.png","content/npcs/andy/sprite/idle/south/frame_003.png","content/npcs/andy/sprite/sprite.json","content/npcs/andy/sprite/walk/east/frame_000.png","content/npcs/andy/sprite/walk/east/frame_001.png","content/npcs/andy/sprite/walk/east/frame_002.png","content/npcs/andy/sprite/walk/east/frame_003.png","content/npcs/andy/sprite/walk/east/frame_004.png","content/npcs/andy/sprite/walk/east/frame_005.png","content/npcs/andy/sprite/walk/north-east/frame_000.png","content/npcs/andy/sprite/walk/north-east/frame_001.png","content/npcs/andy/sprite/walk/north-east/frame_002.png","content/npcs/andy/sprite/walk/north-east/frame_003.png","content/npcs/andy/sprite/walk/north-east/frame_004.png","content/npcs/andy/sprite/walk/north-east/frame_005.png","content/npcs/andy/sprite/walk/north/frame_000.png","content/npcs/andy/sprite/walk/north/frame_001.png","content/npcs/andy/sprite/walk/north/frame_002.png","content/npcs/andy/sprite/walk/north/frame_003.png","content/npcs/andy/sprite/walk/north/frame_004.png","content/npcs/andy/sprite/walk/north/frame_005.png","content/npcs/andy/sprite/walk/south-east/frame_000.png","content/npcs/andy/sprite/walk/south-east/frame_001.png","content/npcs/andy/sprite/walk/south-east/frame_002.png","content/npcs/andy/sprite/walk/south-east/frame_003.png","content/npcs/andy/sprite/walk/south-east/frame_004.png","content/npcs/andy/sprite/walk/south-east/frame_005.png","content/npcs/andy/sprite/walk/south/frame_000.png","content/npcs/andy/sprite/walk/south/frame_001.png","content/npcs/andy/sprite/walk/south/frame_002.png","content/npcs/andy/sprite/walk/south/frame_003.png","content/npcs/andy/sprite/walk/south/frame_004.png","content/npcs/andy/sprite/walk/south/frame_005.png","content/npcs/ppp/sounds/active/alert_01.wav","content/npcs/ppp/sounds/active/alert_02.wav","content/npcs/ppp/sounds/active/alert_03.wav","content/npcs/ppp/sounds/active/alert_04.wav","content/npcs/ppp/sounds/active/alert_05.wav","content/npcs/ppp/sounds/active/alert_06.wav","content/npcs/ppp/sounds/active/alert_07.wav","content/npcs/ppp/sprite/attack/east/frame_000.png","content/npcs/ppp/sprite/attack/east/frame_001.png","content/npcs/ppp/sprite/attack/east/frame_002.png","content/npcs/ppp/sprite/attack/east/frame_003.png","content/npcs/ppp/sprite/attack/east/frame_004.png","content/npcs/ppp/sprite/attack/east/frame_005.png","content/npcs/ppp/sprite/attack/east/frame_006.png","content/npcs/ppp/sprite/attack/east/frame_007.png","content/npcs/ppp/sprite/attack/east/frame_008.png","content/npcs/ppp/sprite/attack/north-east/frame_000.png","content/npcs/ppp/sprite/attack/north-east/frame_001.png","content/npcs/ppp/sprite/attack/north-east/frame_002.png","content/npcs/ppp/sprite/attack/north-east/frame_003.png","content/npcs/ppp/sprite/attack/north-east/frame_004.png","content/npcs/ppp/sprite/attack/north-east/frame_005.png","content/npcs/ppp/sprite/attack/north-east/frame_006.png","content/npcs/ppp/sprite/attack/north-east/frame_007.png","content/npcs/ppp/sprite/attack/north-east/frame_008.png","content/npcs/ppp/sprite/attack/north/frame_000.png","content/npcs/ppp/sprite/attack/north/frame_001.png","content/npcs/ppp/sprite/attack/north/frame_002.png","content/npcs/ppp/sprite/attack/north/frame_003.png","content/npcs/ppp/sprite/attack/north/frame_004.png","content/npcs/ppp/sprite/attack/north/frame_005.png","content/npcs/ppp/sprite/attack/north/frame_006.png","content/npcs/ppp/sprite/attack/north/frame_007.png","content/npcs/ppp/sprite/attack/north/frame_008.png","content/npcs/ppp/sprite/attack/south-east/frame_000.png","content/npcs/ppp/sprite/attack/south-east/frame_001.png","content/npcs/ppp/sprite/attack/south-east/frame_002.png","content/npcs/ppp/sprite/attack/south-east/frame_003.png","content/npcs/ppp/sprite/attack/south-east/frame_004.png","content/npcs/ppp/sprite/attack/south-east/frame_005.png","content/npcs/ppp/sprite/attack/south-east/frame_006.png","content/npcs/ppp/sprite/attack/south-east/frame_007.png","content/npcs/ppp/sprite/attack/south-east/frame_008.png","content/npcs/ppp/sprite/attack/south/frame_000.png","content/npcs/ppp/sprite/attack/south/frame_001.png","content/npcs/ppp/sprite/attack/south/frame_002.png","content/npcs/ppp/sprite/attack/south/frame_003.png","content/npcs/ppp/sprite/attack/south/frame_004.png","content/npcs/ppp/sprite/attack/south/frame_005.png","content/npcs/ppp/sprite/attack/south/frame_006.png","content/npcs/ppp/sprite/attack/south/frame_007.png","content/npcs/ppp/sprite/attack/south/frame_008.png","content/npcs/ppp/sprite/idle/east/frame_000.png","content/npcs/ppp/sprite/idle/east/frame_001.png","content/npcs/ppp/sprite/idle/east/frame_002.png","content/npcs/ppp/sprite/idle/east/frame_003.png","content/npcs/ppp/sprite/idle/north-east/frame_000.png","content/npcs/ppp/sprite/idle/north-east/frame_001.png","content/npcs/ppp/sprite/idle/north-east/frame_002.png","content/npcs/ppp/sprite/idle/north-east/frame_003.png","content/npcs/ppp/sprite/idle/north/frame_000.png","content/npcs/ppp/sprite/idle/north/frame_001.png","content/npcs/ppp/sprite/idle/north/frame_002.png","content/npcs/ppp/sprite/idle/north/frame_003.png","content/npcs/ppp/sprite/idle/south-east/frame_000.png","content/npcs/ppp/sprite/idle/south-east/frame_001.png","content/npcs/ppp/sprite/idle/south-east/frame_002.png","content/npcs/ppp/sprite/idle/south-east/frame_003.png","content/npcs/ppp/sprite/idle/south/frame_000.png","content/npcs/ppp/sprite/idle/south/frame_001.png","content/npcs/ppp/sprite/idle/south/frame_002.png","content/npcs/ppp/sprite/idle/south/frame_003.png","content/npcs/ppp/sprite/sprite.json","content/npcs/ppp/sprite/walk/east/frame_000.png","content/npcs/ppp/sprite/walk/east/frame_001.png","content/npcs/ppp/sprite/walk/east/frame_002.png","content/npcs/ppp/sprite/walk/east/frame_003.png","content/npcs/ppp/sprite/walk/east/frame_004.png","content/npcs/ppp/sprite/walk/east/frame_005.png","content/npcs/ppp/sprite/walk/north-east/frame_000.png","content/npcs/ppp/sprite/walk/north-east/frame_001.png","content/npcs/ppp/sprite/walk/north-east/frame_002.png","content/npcs/ppp/sprite/walk/north-east/frame_003.png","content/npcs/ppp/sprite/walk/north-east/frame_004.png","content/npcs/ppp/sprite/walk/north-east/frame_005.png","content/npcs/ppp/sprite/walk/north/frame_000.png","content/npcs/ppp/sprite/walk/north/frame_001.png","content/npcs/ppp/sprite/walk/north/frame_002.png","content/npcs/ppp/sprite/walk/north/frame_003.png","content/npcs/ppp/sprite/walk/north/frame_004.png","content/npcs/ppp/sprite/walk/north/frame_005.png","content/npcs/ppp/sprite/walk/south-east/frame_000.png","content/npcs/ppp/sprite/walk/south-east/frame_001.png","content/npcs/ppp/sprite/walk/south-east/frame_002.png","content/npcs/ppp/sprite/walk/south-east/frame_003.png","content/npcs/ppp/sprite/walk/south-east/frame_004.png","content/npcs/ppp/sprite/walk/south-east/frame_005.png","content/npcs/ppp/sprite/walk/south/frame_000.png","content/npcs/ppp/sprite/walk/south/frame_001.png","content/npcs/ppp/sprite/walk/south/frame_002.png","content/npcs/ppp/sprite/walk/south/frame_003.png","content/npcs/ppp/sprite/walk/south/frame_004.png","content/npcs/ppp/sprite/walk/south/frame_005.png","content/sprites/bullet/idle/frame_000.png","content/sprites/bullet/sprite.json","content/sprites/muzzle_flash/idle/frame_000.png","content/sprites/muzzle_flash/idle/frame_001.png","content/sprites/muzzle_flash/idle/frame_002.png","content/sprites/muzzle_flash/sprite.json","content/npcs/andy/sounds/attack/line_01.wav","content/npcs/andy/sounds/attack/line_02.wav","content/npcs/andy/sounds/attack/line_03.wav","content/npcs/andy/sounds/attack/line_04.wav","content/npcs/andy/sounds/attack/line_05.wav","content/npcs/andy/sounds/attack/line_06.wav","content/player/sounds/eat/eat_01.wav","content/player/sounds/eat/eat_02.wav","content/player/sounds/eat/eat_03.wav","content/player/sounds/eat/eat_04.wav","content/player/sounds/eat/eat_05.wav","content/furniture/claw_machine/textures/claw_back.png","content/furniture/claw_machine/textures/claw_hatch.png","content/furniture/claw_machine/textures/claw_sign.png","content/furniture/neon_sign/textures/neon_arcade_1.png","content/furniture/neon_sign/textures/neon_arcade_2.png","assets/textures/arcade_screen_b.png","assets/textures/arcade_screen_c.png","assets/textures/arcade_screen_d.png"],"json":{"content/npcs/bull/sprite/sprite.json":{"size":2.27,"fps":9,"anims":{"idle":{"fps":6},"walk":{"fps":9},"attack":{"fps":16,"loop":false}}},"content/npcs/heather/sprite/sprite.json":{"size":1.75,"fps":8,"anims":{"idle":{"fps":4},"walk":{"fps":8},"attack":{"fps":12,"loop":false}}},"content/npcs/shepherd/sprite/sprite.json":{"file":"sprite.png","dirs":8,"frames":8,"size":0.9,"anims":{"idle":[0],"walk":[0,1,2,3,4,5,6,7]},"fps":10},"content/sprites/ball_blue/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.5,"view":30},"content/sprites/ball_orange/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.5,"view":30},"content/sprites/ball_red/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.5,"view":30},"content/sprites/barstool/sprite.json":{"file":"sprite.png","dirs":8,"frames":1,"size":1.3,"view":30},"content/sprites/cat_grey/sprite.json":{"file":"sprite.png","dirs":8,"frames":6,"size":0.8,"anims":{"idle":[0],"walk":[1,2,3,4],"sit":[5]},"fps":8},"content/sprites/chair_dining/sprite.json":{"file":"sprite.png","dirs":8,"frames":1,"size":1.3,"view":30},"content/sprites/chair_lounge/sprite.json":{"file":"sprite.png","dirs":8,"frames":1,"size":1.4,"view":30},"content/sprites/chair_office/sprite.json":{"file":"sprite.png","dirs":8,"frames":1,"size":1.4,"view":30},"content/sprites/chair_patio/sprite.json":{"file":"sprite.png","dirs":8,"frames":1,"size":1.3,"view":30},"content/sprites/dog_bowls/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.7,"view":0},"content/sprites/dumbbells/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1.1,"view":0},"content/sprites/elliptical/sprite.json":{"file":"sprite.png","dirs":8,"frames":1,"size":2.2,"view":30},"content/sprites/exercise_ball/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.9,"view":30},"content/sprites/fan_tower/sprite.json":{"file":"sprite.png","dirs":8,"frames":1,"size":1.3,"view":30},"content/sprites/fire/sprite.json":{"file":"sprite.png","dirs":1,"frames":12,"size":0.62,"view":0,"anims":{"idle":[0,1,2,3,4,5,6,7,8,9,10,11]},"fps":12},"content/sprites/grass_field/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1.1,"view":30,"looks":4},"content/sprites/grass_ornamental/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1.3,"view":30,"looks":4},"content/sprites/kayak/sprite.json":{"file":"sprite.png","dirs":8,"frames":1,"size":2.6,"view":30},"content/sprites/kiddie_pool/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1.8,"view":0},"content/sprites/lamp_post/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":3,"view":0},"content/sprites/orange/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.3,"view":20},"content/sprites/orb/sprite.json":{"size":0.55,"fps":10,"trim":false,"anims":{"idle":{"fps":10}}},"content/sprites/person/sprite.json":{"file":"sprite.png","dirs":8,"frames":6,"size":2,"anims":{"idle":[0,1],"walk":[2,3,4,5]},"fps":7},"content/sprites/plant_floor/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1.3,"view":30,"looks":2},"content/sprites/plant_prayer/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.9,"view":30,"looks":1},"content/sprites/plant_spider/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.8,"view":30,"looks":1},"content/sprites/plant_tree_pot/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1.8,"view":30,"looks":2},"content/sprites/pool_rail/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1.8,"view":90},"content/sprites/punching_bag/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":2.6,"view":0},"content/sprites/sconce/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.6,"view":0},"content/sprites/shrub/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1.4,"view":30,"looks":4},"content/sprites/shrub_flower/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1.2,"view":30,"looks":4},"content/sprites/studio_light/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":2.4,"view":20},"content/sprites/toy_ring/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.7,"view":0},"content/sprites/tree_column/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":5.2,"view":0,"looks":3,"tiles":4},"content/sprites/tree_maple/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":9.2,"view":0,"looks":4,"tiles":4},"content/sprites/tree_oak/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":11,"view":0,"looks":4,"tiles":4},"content/sprites/truck_red/sprite.json":{"file":"sprite.png","dirs":8,"frames":1,"size":6.6,"view":30},"content/sprites/weeds/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":0.8,"view":30,"looks":4},"content/sprites/wind_chimes/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1.3,"view":0},"content/npcs/cat/sprite/sprite.json":{"size":0.6,"fps":10,"anims":{"idle":{"fps":6}}},"content/npcs/red_f150/sprite/sprite.json":{"size":5.6,"dirScale":{"front":0.72,"back":0.72,"front_right":0.84,"front_left":0.84,"back_right":0.84,"back_left":0.84}},"content/npcs/german_shepherd/sprite/sprite.json":{"size":1,"fps":10,"anims":{"idle":{"fps":5}}},"content/npcs/tim_pool/sprite/sprite.json":{"size":1.9,"anims":{"idle":{"fps":7}}},"content/sprites/headlight/sprite.json":{"file":"sprite.png","dirs":1,"frames":1,"size":1,"view":0},"content/npcs/ppp/sprite/sprite.json":{"size":2.35,"fps":10,"anims":{"idle":{"fps":4},"walk":{"fps":7},"attack":{"fps":12,"loop":false}}},"content/sprites/burger/sprite.json":{"size":0.66,"fps":18,"trim":false,"anims":{"idle":{"fps":18}}},"content/npcs/andy/sprite/sprite.json":{"size":1.97,"fps":10,"anims":{"idle":{"fps":4},"walk":{"fps":10},"attack":{"fps":12,"loop":false}}},"content/sprites/bullet/sprite.json":{"size":0.14,"anims":{"idle":{"fps":1}}},"content/sprites/muzzle_flash/sprite.json":{"size":0.7,"anims":{"idle":{"fps":1}}}}};
(function () {
'use strict';
const D = G.data;
D.npcTypes = D.npcTypes || {};
const C = G.content = {
files: null,
json: {},
from: null,
npcs: {}, furniture: {}, pendingFurniture: [],
npc(type, def) { def.folder = 'content/npcs/' + type; D.npcTypes[type] = def; C.npcs[type] = def; },
furniture(type, meta, build) {
C.furniture[type] = Object.assign({ folder: 'content/furniture/' + type }, meta || {});
if (G.props) { G.props.register(type, build); G.props.meta[type] = C.furniture[type]; } else C.pendingFurniture.push([type, build]);
},
attachFurniture(P) { for (const [type, build] of C.pendingFurniture) { P.register(type, build); P.meta[type] = C.furniture[type]; } C.pendingFurniture = []; },
};
const getSync = (url) => { try { const x = new XMLHttpRequest(); x.open('GET', url, false); x.send(); return x.status === 200 ? x.responseText : null; } catch (e) { return null; } };
function fromServer() {
if (location.protocol === 'file:' || window.G_WEB) return null;
const a = getSync('api/list?dir=content'), b = getSync('api/list?dir=assets');
if (!a || !b) return null;
try { return JSON.parse(a).concat(JSON.parse(b)); } catch (e) { return null; }
}
const under = (dir) => C.files.filter((f) => f.startsWith(dir + '/'));
const folders = (dir) => [...new Set(under(dir).map((f) => f.slice(dir.length + 1).split('/')[0]).filter((n) => under(dir + '/' + n).some((f) => f.split('/').length > dir.split('/').length + 1)))].sort();
function readJSON(path) {
if (C.json[path] !== undefined) return C.json[path];
const t = getSync(path); let v = null; try { v = t ? JSON.parse(t) : null; } catch (e) { console.warn('content: bad JSON in', path, e); }
C.json[path] = v; return v;
}
C.begin = function (files, from) {
C.files = files; C.from = from; if (window.G_WEB) return;
for (const t of folders('content/npcs')) if (C.files.includes(`content/npcs/${t}/npc.js`)) document.write(`<script src="content/npcs/${t}/npc.js"></script>`);
};
C.loadFurniture = function () {
if (!C.files || window.G_WEB) return;
for (const t of folders('content/furniture')) if (C.files.includes(`content/furniture/${t}/furniture.js`)) document.write(`<script src="content/furniture/${t}/furniture.js"></script>`);
};
const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
const DIRS = { front: 0, front_right: 1, right: 2, back_right: 3, back: 4, back_left: 5, left: 6, front_left: 7, south: 0, south_east: 1, east: 2, north_east: 3, north: 4, north_west: 5, west: 6, south_west: 7 };
for (let i = 0; i < 8; i++) DIRS[String(i)] = i;
const isPng = (f) => /\.png$/i.test(f), isSound = (f) => /\.(wav|ogg|mp3|m4a)$/i.test(f);
const base = (f) => f.split('/').pop().replace(/\.[^.]+$/, '');
function spriteFrom(dir) {
const files = under(dir); if (!files.length) return null;
const cfg = readJSON(dir + '/sprite.json') || {};
if (cfg.file) return Object.assign({}, cfg, { path: dir + '/' + cfg.file });
const fps = cfg.fps || 8, clips = {}; let nDirs = 1;
const anims = [...new Set(files.map((f) => f.slice(dir.length + 1).split('/')).filter((p) => p.length >= 2).map((p) => p[0]))].sort(natural);
for (const anim of anims) {
const ad = dir + '/' + anim, over = (cfg.anims || {})[anim] || {};
const clip = { fps: over.fps ?? (anim === 'idle' ? 2 : fps), loop: over.loop ?? anim !== 'death' };
const inside = under(ad).map((f) => f.slice(ad.length + 1));
const subs = [...new Set(inside.filter((p) => p.includes('/')).map((p) => p.split('/')[0]))];
let dirs;
if (subs.length) {
dirs = [[], [], [], [], [], [], [], []]; nDirs = 8;
for (const s of subs) {
const k = s.toLowerCase().replace(/[- ]/g, '_');
if (!(k in DIRS)) { console.warn(`sprite ${dir}/${anim}: unknown direction folder '${s}'`); continue; }
dirs[DIRS[k]] = inside.filter((p) => p.startsWith(s + '/') && isPng(p) && p.split('/').length === 2).sort(natural).map((p) => anim + '/' + p);
}
} else dirs = [inside.filter((p) => isPng(p) && !p.includes('/')).sort(natural).map((p) => anim + '/' + p)];
if (!dirs.some((d) => d.length)) continue;
clip.dirs = dirs; clips[anim] = clip;
}
if (!Object.keys(clips).length) return null;
let dirScale; if (cfg.dirScale) { dirScale = [1, 1, 1, 1, 1, 1, 1, 1]; for (const [k, v] of Object.entries(cfg.dirScale)) if (k in DIRS) dirScale[DIRS[k]] = v; }
return { folder: dir, base: dir, dirs: nDirs, dirScale, size: cfg.size || 2.0, fps, trim: cfg.trim !== false, clips };
}
C.finish = function () {
if (!C.files) { console.warn('content: no list of content folders - the game has nothing to load'); return; }
const tex = {};
for (const f of under('assets/textures')) if (isPng(f) && f.split('/').length === 3) tex[base(f)] = f;
for (const t of folders('content/furniture')) for (const f of under(`content/furniture/${t}/textures`)) if (isPng(f)) { const n = base(f); if (tex[n]) console.warn(`texture ${f}: there's already a texture called "${n}"`); else tex[n] = f; }
D.texturePaths = tex;
D.textureNames = Object.keys(tex).sort();
const man = {};
for (const n of folders('content/sprites')) { const s = spriteFrom('content/sprites/' + n); if (s) man[n] = s; }
for (const t of folders('content/npcs')) { const s = spriteFrom(`content/npcs/${t}/sprite`); if (s) man[(D.npcTypes[t] && D.npcTypes[t].sprite) || t] = s; }
D.spriteManifest = man;
C.findSounds();
};
C.findSounds = function () {
const snd = { global: {}, npcs: {}, furniture: {} };
snd.footsteps = under('assets/sounds/footsteps').filter(isSound);
for (const f of under('assets/sounds')) if (isSound(f) && !snd.footsteps.includes(f)) snd.global[base(f)] = f;
for (const t of folders('content/furniture')) for (const f of under(`content/furniture/${t}/sounds`)) if (isSound(f)) (snd.furniture[t] = snd.furniture[t] || {})[base(f)] = f;
for (const t of folders('content/npcs')) for (const f of under(`content/npcs/${t}/sounds`)) {
if (!isSound(f)) continue; const p = f.split('/');
if (p.length < 6) { console.warn(`sound ${f} won't play: put it in a folder for when it plays (content/npcs/${t}/sounds/idle/...)`); continue; }
const a = p[4].toLowerCase(); if (a === 'walk') continue;
const m = snd.npcs[t] = snd.npcs[t] || {}; (m[a] = m[a] || []).push(f);
}
snd.player = {}; for (const f of under('content/player/sounds')) if (isSound(f)) { const p = f.split('/'); if (p.length < 5) { console.warn(`sound ${f} won't play: put it in a folder for what you do (content/player/sounds/throw/...)`); continue; } const k = p[3].toLowerCase(); (snd.player[k] = snd.player[k] || []).push(f); }
D.soundFiles = snd;
D.musicFiles = under('assets/music').filter(isSound);
};
C.SOUND_EVERY = { idle: 15, active: 5 };
C.SOUND_CHANCE = { walk: 100, attack: 70, death: 100, hurt: 60, called: 100 };
C.soundEvery = (type, mood) => { const t = D.npcTypes[type], v = t && t.soundEvery && t.soundEvery[mood]; return v ?? C.SOUND_EVERY[mood]; };
C.soundChance = (type, what) => { const t = D.npcTypes[type], v = t && t.soundChance && t.soundChance[what]; return v ?? C.SOUND_CHANCE[what] ?? 50; };
C.STEPS = { size: 1.3, volume: 0.185 };
C.footstep = (size) => { const k = Math.max(0.15, size) / C.STEPS.size, c = (v, a, b) => Math.max(a, Math.min(b, v)); return { pitch: c(Math.pow(k, -0.5), 0.5, 2.2), volume: C.STEPS.volume * c(Math.pow(k, 0.5), 0.5, 1.4) }; };
C.npcSounds = function (type) {
const t = D.npcTypes[type] || {}, b = t.brain || {};
return [...new Set(['idle', ...(b.hunt || b.comesWhenCalled ? ['active'] : []), ...(b.comesWhenCalled ? ['called'] : []), ...(b.drives ? [] : ['walk']), ...(b.hunt ? ['attack'] : []), ...(t.hp ? ['hurt', 'death'] : []), ...Object.keys((D.soundFiles.npcs || {})[type] || {})])];
};
const list = fromServer();
if (list) C.begin(list, 'server');
else if (!window.G_WEB) document.write('<script src="content/index.js"></script><script>G.content.indexLoaded()</script>');
C.indexLoaded = function () {
const ix = window.G_CONTENT_INDEX;
if (!ix) { console.warn('content: no server list and no content/index.js'); C.begin([], null); return; }
Object.assign(C.json, ix.json || {});
C.begin(ix.files, 'index');
};
if (window.G_WEB) C.indexLoaded();
})();
;
(function () {
'use strict';
G.content.npc('andy', {
name: 'Andy', sprite: 'andy', radius: 0.18, height: 1.8, hp: 4, hitRadius: 0.4, damage: 1,
deathMessage: 'Andy shot you',
voiceVolume: 1.7,
talker: true, soundChance: { attack: 100 },
soundEvery: { active: 0 },
speed: [1.0, 1.2],
brain: {
weights: { wander: 4, rest: 3 }, roam: true, restAnims: ['idle'],
hunt: {
relentless: true, detectRange: 200, fov: 360, needsSight: true, loseRange: 60, loseTime: 1e9, forgetOnRespawn: false,
chaseSpeed: 3.0,
ranged: {
throws: 'bullet', range: 15, speed: 42, life: 2, spread: 4,
charge: 0.6, shoutAt: 0, releaseAt: 0.6, castTime: 0.75,
shots: 3, shotGap: 0.22, cooldown: 2.2,
gather: { fps: 12, hand: [[0.84, 1.29, 0.03]] },
},
},
},
});
})();
;
(function () {
'use strict';
const HUNT = {
detectRange: 5,
fov: 140,
closeRange: 1.5,
alertBoost: 1.5,
spotTime: [0.4, 2.2],
needsSight: true,
loseRange: 16,
loseTime: 5,
chaseSpeed: 3.4,
attackRange: 1.3,
hitAt: 0.45,
swingTime: 1.0,
cooldown: 1.6,
forgetOnRespawn: true,
};
G.content.npc('bull', {
name: 'Bull', sprite: 'bull', radius: 0.18, height: 2.0, hp: 3, hitRadius: 0.4, damage: 1,
deathMessage: 'You were trampled by a bull',
speed: [1.1, 1.4],
brain: { weights: { wander: 6, rest: 1 }, roam: true, roamArea: [-6, -12, 46, 46], staysInside: true, restAnims: ['idle'], hunt: HUNT },
});
})();
;
(function () {
'use strict';
G.content.npc('cat', {
name: 'Cat', sprite: 'cat', radius: 0.15, height: 0.45, speed: 1.5,
brain: { weights: { wander: 3, poi: 5, rest: 2 }, poiTags: ['cat', 'nap', 'window'], restAnims: ['idle'], wanderRadius: 12 },
});
})();
;
(function () {
'use strict';
G.content.npc('german_shepherd', {
name: 'German Shepherd', sprite: 'german_shepherd', radius: 0.18, height: 0.9, speed: 2.2,
voiceVolume: 2.2, voiceRange: 45,
brain: { weights: { wander: 3, poi: 5, rest: 2 }, poiTags: ['dog', 'water', 'outside'], restAnims: ['idle'], wanderRadius: 12 },
});
})();
;
(function () {
'use strict';
G.content.npc('heather', {
name: 'Heather', sprite: 'heather', radius: 0.18, height: 1.7, hp: 3, hitRadius: 0.35, damage: 1, speed: 1.0,
deathMessage: 'Heather got you',
soundChance: { attack: 100 },
soundEvery: { active: 20 },
aftermath: { sound: 'heather_dead', delay: 3 },
brain: {
weights: { wander: 5, rest: 2 },
homeRadius: 4,
restAnims: ['idle'], hearing: 1.2,
hunt: {
detectRange: 20,
fov: 200,
closeRange: 2,
alertBoost: 1.2,
spotTime: [0.5, 3.0],
needsSight: true,
leash: 5,
calmTime: 3,
loseRange: 24, loseTime: 5,
chaseSpeed: 2.4,
ranged: {
range: 11,
charge: 1.2,
shots: 3,
shotGap: 0.3,
spread: 7,
castTime: 0.75,
releaseAt: 0.5,
shoutAt: 0.167,
cooldown: 2.4,
speed: 7,
life: 3,
light: 5.5,
},
forgetOnRespawn: true,
},
},
});
})();
;
(function () {
'use strict';
G.content.npc('ppp', {
name: 'PPP', sprite: 'ppp', radius: 0.18, height: 2.0, hp: 5, hitRadius: 0.5, damage: 1,
deathMessage: 'PPP got you',
voiceVolume: 1.4,
talker: true,
soundChance: { attack: 100 },
soundEvery: { active: 14 },
speed: [1.3, 1.4],
brain: {
weights: { wander: 4, rest: 3 }, roam: true, restAnims: ['idle'],
hunt: {
relentless: true, detectRange: 200, fov: 360, needsSight: true, loseRange: 60, loseTime: 1e9, forgetOnRespawn: false,
chaseSpeed: 1.4,
ranged: {
throws: 'burger', range: 13, speed: 22, life: 3, spread: 2.5, shots: 1,
charge: 0.5, shoutAt: 0, releaseAt: 0.5, castTime: 0.75, cooldown: 1.4,
gather: { fps: 12, hand: [[0.1, 0.8, 0.45], [-0.2, 0.8, 0.45], [-0.55, 0.85, 0.4], [-1.02, 0.86, 0.3], [-1.05, 0.92, 0.3], [-0.45, 1.0, 0.3], [0.95, 1.25, 0.1]] },
},
},
},
});
})();
;
(function () {
'use strict';
G.content.npc('red_f150', {
name: 'Red F150', sprite: 'red_f150', hp: 5, damage: 2,
radius: 1.25, height: 1.95,
box: [2.65, 1.05],
deathMessage: 'You were run over by a red F150',
corpse: false,
engine: true, engineVolume: 0.45,
soundEvery: { active: 16 },
headlights: { forward: 2.6, side: 0.75, up: 0.95, reach: 16, color: [1.05, 0.94, 0.72],
views: { 0: [[16, 45.5], [45.5, 45.5]], 1: [[37, 45.5], [59, 45.5]], 2: [[58.5, 49.5]], 6: [[3.5, 49.5]], 7: [[3, 45.5], [25, 45.5]] } },
speed: [2.5, 3.5],
brain: {
drives: true, weights: { wander: 5, rest: 3 }, wanderRadius: 25, restAnims: ['idle'],
hunt: {
relentless: true,
detectRange: 200, fov: 360, closeRange: 4, needsSight: true, loseRange: 60, loseTime: 1e9, chaseSpeed: 6.5, forgetOnRespawn: false,
ram: { from: 10, speed: 13, time: 1.1, back: 0.8, backSpeed: 5, rest: 0.6 },
},
},
});
})();
;
(function () {
'use strict';
G.content.npc('shepherd', {
name: 'Huck', sprite: 'dog_shepherd', radius: 0.18, height: 0.9, speed: 2.2,
voiceVolume: 2.2, voiceRange: 45,
brain: { weights: { wander: 3, poi: 5, rest: 2 }, poiTags: ['dog', 'water', 'outside'], restAnims: ['idle'], wanderRadius: 12, comesWhenCalled: true, runSpeed: 4.6, followDist: 1.8 },
});
})();
;
(function () {
'use strict';
G.content.npc('tim_pool', {
name: 'Tim Pool', sprite: 'tim_pool', radius: 0.3, height: 1.75, speed: 0.9,
soundEvery: { idle: 2.5 },
voiceVolume: 0.7, voiceRange: 24,
brain: { swims: true, depth: 0.96 },
});
})();
;
(function () {
'use strict';
class Input {
constructor(canvas, bindings) {
this.canvas = canvas;
this.bindings = bindings;
this.down = new Set();
this.pressed = new Set();
this.mouseDX = 0; this.mouseDY = 0;
this.locked = false;
this.mouseButtons = new Set();
window.addEventListener('keydown', (e) => {
if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'F3'].includes(e.code)) e.preventDefault();
if (!this.down.has(e.code)) this.pressed.add(e.code);
this.down.add(e.code);
});
window.addEventListener('keyup', (e) => this.down.delete(e.code));
window.addEventListener('blur', () => this.down.clear());
window.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('mousedown', (e) => {
if (!this.locked && this.lock()) return;
this.mouseButtons.add('Mouse' + e.button); this.pressed.add('Mouse' + e.button);
});
window.addEventListener('mouseup', (e) => this.mouseButtons.delete('Mouse' + e.button));
document.addEventListener('pointerlockchange', () => {
this.locked = document.pointerLockElement === canvas; this.lockedAt = performance.now();
G.events.emit('input:lock', this.locked);
});
window.addEventListener('mousemove', (e) => {
if (!this.locked) return;
if (Math.abs(e.movementX) > 300 || Math.abs(e.movementY) > 300 || performance.now() < this.lockedAt + 120) { this.spikes = (this.spikes || 0) + 1; G.events && G.events.emit('input:spike', { dx: e.movementX, dy: e.movementY }); return; }
this.mouseDX += e.movementX; this.mouseDY += e.movementY;
});
}
lock() {
const c = this.canvas; if (!c.requestPointerLock || this.noLock) return false;
const q = c.requestPointerLock(); if (q && q.catch) q.catch((e) => { if (e && e.name === 'NotSupportedError') this.noLock = true; });
return true;
}
isDown(action) {
const codes = this.bindings[action] || [];
for (const c of codes) if (this.down.has(c) || this.mouseButtons.has(c)) return true;
return false;
}
wasPressed(action) {
const codes = this.bindings[action] || [];
for (const c of codes) if (this.pressed.has(c)) return true;
return false;
}
axis(neg, pos) { return (this.isDown(pos) ? 1 : 0) - (this.isDown(neg) ? 1 : 0); }
consumeMouse() { const d = [this.mouseDX, this.mouseDY]; this.mouseDX = this.mouseDY = 0; return d; }
endFrame() { this.pressed.clear(); }
}
G.Input = Input;
})();
;
(function () {
'use strict';
function loadImage(src) {
return new Promise((res, rej) => {
const im = new Image();
im.onload = () => res(im);
im.onerror = () => rej(new Error('failed to load ' + src));
im.src = src;
});
}
const MIRROR = { 5: 3, 6: 2, 7: 1 };
function sheetClips(info, image) {
const fw = 64, cells = [];
if (info.looks) {
const T = info.tiles || 1, big = T * fw, step = T > 1 ? big * 1.5 : fw;
for (let k = 0; k < info.looks; k++) {
const x = k * step; if (T === 1) { cells.push({ image, sx: x, sy: 0 }); continue; }
cells.push({ image, sx: x + big, sy: big / 2 }); for (const [t, X] of [[T / 2, x + big], [T, x]]) for (let j = 0; j < t; j++) for (let i = 0; i < t; i++) cells.push({ image, sx: X + i * fw, sy: j * fw });
}
return { cells, clips: { idle: { fps: 2, loop: true, dirs: [[0]], flip: [false] } } };
}
for (let d = 0; d < info.dirs; d++) for (let f = 0; f < info.frames; f++) cells.push({ image, sx: f * fw, sy: d * fw });
const anims = Object.assign({ idle: [0] }, info.anims || {}), clips = {};
for (const [name, seq] of Object.entries(anims)) {
const dirs = []; for (let d = 0; d < info.dirs; d++) dirs.push(seq.map((f) => d * info.frames + f));
clips[name] = { fps: name === 'walk' ? (info.fps || 8) : 2, loop: true, dirs, flip: dirs.map(() => false) };
}
return { cells, clips };
}
function trimCells(cells) {
try { trimCells0(cells); } catch (e) { if (e && e.name === 'SecurityError') console.warn('[assets] could not read a sprite to trim it (opened from disk?)', e.message); else throw e; }
}
function trimCells0(cells) {
if (!cells.length) return;
const W = cells[0].sw, H = cells[0].sh;
if (cells.some((c) => c.sw !== W || c.sh !== H)) return trimMixed(cells);
const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
const cx = cv.getContext('2d', { willReadFrequently: true });
let x0 = W, y0 = H, x1 = 0, y1 = 0;
for (const c of cells) {
cx.clearRect(0, 0, W, H); cx.drawImage(c.image, 0, 0);
const d = cx.getImageData(0, 0, W, H).data;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 8) {
if (x < x0) x0 = x; if (x >= x1) x1 = x + 1; if (y < y0) y0 = y; if (y >= y1) y1 = y + 1;
}
}
if (x1 <= x0 || y1 <= y0) return;
const side = Math.min(W, H, Math.max(x1 - x0, y1 - y0));
const sx = Math.max(0, Math.min(W - side, Math.round((x0 + x1) / 2 - side / 2)));
const sy = Math.max(0, Math.min(H - side, y1 - side));
for (const c of cells) { c.sx = sx; c.sy = sy; c.sw = side; c.sh = side; }
}
function trimMixed(cells) {
const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
const groups = new Map();
for (const c of cells) {
const k = c.sw + 'x' + c.sh; let g = groups.get(k);
if (!g) groups.set(k, (g = { W: c.sw, H: c.sh, x0: c.sw, y0: c.sh, x1: 0, y1: 0, cells: [] }));
g.cells.push(c);
cv.width = c.sw; cv.height = c.sh; cx.clearRect(0, 0, c.sw, c.sh); cx.drawImage(c.image, 0, 0);
const d = cx.getImageData(0, 0, c.sw, c.sh).data;
for (let y = 0; y < c.sh; y++) for (let x = 0; x < c.sw; x++) if (d[(y * c.sw + x) * 4 + 3] > 8) {
if (x < g.x0) g.x0 = x; if (x >= g.x1) g.x1 = x + 1; if (y < g.y0) g.y0 = y; if (y >= g.y1) g.y1 = y + 1;
}
}
let side = 0, lim = Infinity;
for (const g of groups.values()) {
if (g.x1 <= g.x0) continue;
const half = Math.max(g.W / 2 - g.x0, g.x1 - g.W / 2);
side = Math.max(side, Math.ceil(half * 2), g.y1 - g.y0); lim = Math.min(lim, g.W, g.H);
}
if (!side) return;
side = Math.min(side, lim);
for (const g of groups.values()) {
const sx = Math.max(0, Math.min(g.W - side, Math.round(g.W / 2 - side / 2)));
const sy = Math.max(0, Math.min(g.H - side, (g.x1 > g.x0 ? g.y1 : g.H) - side));
for (const c of g.cells) { c.sx = sx; c.sy = sy; c.sw = side; c.sh = side; }
}
}
async function folderClips(name, info, url) {
const cells = [], index = new Map(), clips = {};
const cellOf = async (file) => {
if (index.has(file)) return index.get(file);
const im = await loadImage(url((info.base || 'assets/animated/' + name) + '/' + file));
index.set(file, cells.length); cells.push({ image: im, sw: im.width, sh: im.height }); return index.get(file);
};
for (const [anim, c] of Object.entries(info.clips)) {
const n = c.dirs.length === 1 ? 1 : 8, dirs = [], flip = [];
for (let d = 0; d < n; d++) {
let files = c.dirs[d], fl = false;
if (!files || !files.length) { const m = MIRROR[d]; if (m !== undefined && c.dirs[m] && c.dirs[m].length) { files = c.dirs[m]; fl = true; } else files = c.dirs.find((f) => f && f.length) || []; }
const seq = []; for (const f of files) seq.push(await cellOf(f));
dirs.push(seq); flip.push(fl);
}
clips[anim] = { fps: c.fps, loop: c.loop !== false, dirs, flip };
}
if (info.trim !== false) trimCells(cells);
if (!clips.idle) { const first = clips.walk || Object.values(clips)[0]; if (first) clips.idle = { fps: first.fps, loop: true, dirs: first.dirs.map((s) => s.slice(0, 1)), flip: first.flip }; }
return { cells, clips };
}
G.spriteFrame = function (L, anim, dir, t) {
const clips = L.clips, c = clips[anim] || clips.idle || Object.values(clips)[0];
if (!c) return [0, false];
const k = c.dirs.length > 1 ? ((dir | 0) % c.dirs.length) : 0, seq = c.dirs[k];
if (!seq || !seq.length) return [0, false];
let i = Math.floor(Math.max(0, t) * c.fps);
i = c.loop ? i % seq.length : Math.min(i, seq.length - 1);
return [seq[i], !!c.flip[k]];
};
G.spriteClipLength = function (L, anim) { const c = L.clips[anim]; return c ? (c.dirs[0] || []).length / c.fps : 0; };
class Assets {
constructor() { this.textures = new Map(); this.sprites = new Map(); }
url(path) {
const emb = window.G_EMBEDDED_ASSETS;
if ((location.protocol === 'file:' || window.G_WEB) && emb && emb[path]) return emb[path];
return path;
}
async load(texNames, spriteManifest, onProgress) {
const jobs = [];
let done = 0; const total = texNames.length + Object.keys(spriteManifest).length;
const tick = () => onProgress && onProgress(++done / total);
for (const n of texNames) {
const p = (G.data.texturePaths && G.data.texturePaths[n]) || 'assets/textures/' + n + '.png';
jobs.push(loadImage(this.url(p)).then((im) => { this.textures.set(n, im); tick(); }));
}
for (const [n, info] of Object.entries(spriteManifest)) {
if (info.clips) jobs.push(folderClips(n, info, (p) => this.url(p)).then((r) => { this.sprites.set(n, Object.assign({ image: null, info }, r)); tick(); }));
else jobs.push(loadImage(this.url(info.path || 'assets/sprites/' + info.file)).then((im) => { this.sprites.set(n, Object.assign({ image: im, info }, sheetClips(info, im))); tick(); }));
}
await Promise.all(jobs);
if (G.corpse) for (const def of Object.values(G.data.npcTypes || {})) if (def.hp) try { G.corpse.add(this.sprites.get(def.sprite), def.sprite, def); } catch (e) { console.warn('corpse', def.sprite, e); }
}
}
G.Assets = Assets;
})();
;
(function () {
'use strict';
const DEFAULTS = { blood: 0.5, pale: 0.35, thick: 1 }, N = 64, ROOM = 1.2, LIFTS = [20, 40, 62], RAD = Math.PI / 180;
const cv0 = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c; };
function pixels(L, cell, flip) {
const c = L.cells[cell], im = c.image || L.image, x = cv0().getContext('2d', { willReadFrequently: true }); x.imageSmoothingEnabled = false;
if (flip) { x.translate(N, 0); x.scale(-1, 1); }
x.drawImage(im, c.sx || 0, c.sy || 0, c.sw || N, c.sh || N, 0, 0, N, N); return x.getImageData(0, 0, N, N).data;
}
function rng(seed) { let s = seed || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function body(src, o, seed, wet) {
const W2 = wet && new Uint8Array(N * N * 4);
const out = new Float32Array(N * N * 5), at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 0 : src[(y * N + x) * 4 + 3]);
const bend = (v) => (v > 0.6 ? 0.1 * Math.pow((v - 0.6) / 0.4, 1.5) : v < 0.35 ? -0.07 * Math.pow((0.35 - v) / 0.35, 1.4) : 0) * (seed % 2 ? 1 : -1);
let y0 = N, y1 = 0; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (at(x, y) > 127) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
if (y1 <= y0) return null;
for (let y = 0; y < N; y++) { const d = Math.round(bend((y1 - y) / (y1 - y0)) * N); for (let x = 0; x < N; x++) if (at(x - d, y) > 127) { const i = (y * N + x - d) * 4, k = (y * N + x) * 5; out[k] = src[i]; out[k + 1] = src[i + 1]; out[k + 2] = src[i + 2]; out[k + 3] = 1; if (wet && wet[i + 3]) for (let e = 0; e < 4; e++) W2[(y * N + x) * 4 + e] = wet[i + e]; } }
const D = new Float32Array(N * N); for (let i = 0; i < N * N; i++) D[i] = out[i * 5 + 3] ? 99 : 0;
const g = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 0 : D[y * N + x]);
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (D[y * N + x]) D[y * N + x] = Math.min(D[y * N + x], g(x - 1, y) + 1, g(x, y - 1) + 1, g(x - 1, y - 1) + 1.4, g(x + 1, y - 1) + 1.4);
for (let y = N - 1; y >= 0; y--) for (let x = N - 1; x >= 0; x--) if (D[y * N + x]) D[y * N + x] = Math.min(D[y * N + x], g(x + 1, y) + 1, g(x, y + 1) + 1, g(x + 1, y + 1) + 1.4, g(x - 1, y + 1) + 1.4);
const T = 9.5 * Math.max(0.1, o.thick), W = 9;
const r = rng(seed * 7919 + 13), spots = []; const n = Math.round(2 + o.blood * 7); if (o.blood > 0.01) for (let i = 0; i < n * 8 && spots.length < n; i++) { const x = 8 + r() * 48, y = y0 + (y1 - y0) * (0.12 + r() * 0.62); if (out[((y | 0) * N + (x | 0)) * 5 + 3]) spots.push([x, y, (1.2 + r() * 3.4) * (0.6 + o.blood * 0.8)]); }
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
const i = y * N + x, k = i * 5; if (!out[k + 3]) continue;
const q = 1 - Math.min(1, D[i] / W); out[k + 4] = 1 + T * (1 - q * q) * (0.75 + 0.25 * (1 - q));
let R = out[k], G0 = out[k + 1], B = out[k + 2]; const l = R * 0.3 + G0 * 0.59 + B * 0.11, p = Math.min(1, o.pale); R += (l * 0.96 - R) * p; G0 += (l * 1.0 - G0) * p; B += (l * 1.02 - B) * p;
let w = 0; for (const [a, b, s] of spots) { const e = Math.hypot(x - a, (y - b) * 0.8) / (s * (1 + 0.35 * Math.sin(Math.atan2(y - b, x - a) * 3 + a))); if (e < 1) w = Math.max(w, e < 0.6 ? 0.8 : 0.5); }
if (w) { const m = 0.45 + 0.55 * l / 255; R += (120 * m - R) * w; G0 += (12 * m - G0) * w; B += (14 * m - B) * w; }
if (W2 && W2[i * 4 + 3]) { R = W2[i * 4]; G0 = W2[i * 4 + 1]; B = W2[i * 4 + 2]; }
out[k] = R * 0.92; out[k + 1] = G0 * 0.92; out[k + 2] = B * 0.92;
}
return { px: out, y0, y1 };
}
function draw(B, turn, lift) {
const c = cv0(), x = c.getContext('2d'), im = x.createImageData(N, N), z = new Float32Array(N * N).fill(-1e9), a = turn * 45 * RAD, sn = Math.sin(lift * RAD), cs = Math.cos(lift * RAD), k = 1 / ROOM;
const mid = N - (B.y0 + B.y1) / 2, ca = Math.cos(a), sa = Math.sin(a), P = B.px, px = im.data; let low = 1e9;
const H = (X, Y) => (X < 0 || Y < 0 || X >= N || Y >= N ? 0 : P[(Y * N + X) * 5 + 4]);
for (let Y = 0; Y < N; Y++) for (let X = 0; X < N; X++) if (P[(Y * N + X) * 5 + 3]) low = Math.min(low, ((N - Y - 0.5 - mid) * ca - (X + 0.5 - N / 2) * sa) * k * sn);
low -= 0.5;
for (let Y = 0; Y < N; Y++) for (let X = 0; X < N; X++) {
const i = (Y * N + X) * 5; if (!P[i + 3]) continue; const h = P[i + 4];
const nx = H(X - 1, Y) - H(X + 1, Y), ny = H(X, Y - 1) - H(X, Y + 1), nl = Math.hypot(nx, ny, 2.4), lit = 0.7 + 0.36 * Math.max(0, (2.4 - nx * 0.4 * ca - ny * 0.25) / nl);
for (let sub = 0; sub < 4; sub++) {
const r = X + (sub & 1) * 0.5 + 0.25 - N / 2, u = N - (Y + (sub >> 1) * 0.5 + 0.25) - mid;
const right = Math.floor((r * ca + u * sa) * k + N / 2), away = (u * ca - r * sa) * k; if (right < 0 || right >= N) continue;
for (let q = 0; ; q += 0.9) {
const top = q >= h, qq = top ? h : q, Yp = N - 1 - Math.floor(away * sn + qq * k * cs - low), near = qq * k * sn - away * cs;
if (Yp >= 0 && Yp < N) { const o = Yp * N + right; if (near > z[o]) { z[o] = near; const l = top ? lit : 0.5 + 0.25 * qq / h, d = o * 4; px[d] = P[i] * l; px[d + 1] = P[i + 1] * l; px[d + 2] = P[i + 2] * l; px[d + 3] = 255; } }
if (top) break;
}
}
}
x.putImageData(im, 0, 0); return { image: c, near: -low / sn * ROOM / N, mid: mid / N };
}
const optsOf = (def) => Object.assign({}, DEFAULTS, (def && def.corpse) || {});
const seedOf = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 9973; return h + 1; };
function add(L, name, def) {
if (!L || !L.clips || !L.clips.idle || L.clips.corpse || L.clips.death || (def && def.corpse === false)) return false;
const o = optsOf(def), first = L.cells.length, near = [], mids = [], four = L.clips.idle.dirs.length > 1;
for (let s = 0; s < 4; s++) {
const [cell, flip] = G.spriteFrame(L, 'idle', four ? s * 2 : 0, 0), B = body(pixels(L, cell, flip), o, seedOf(name) + s); if (!B) { L.cells.length = first; return false; }
for (const l of LIFTS) for (let t = 0; t < 8; t++) { const p = draw(B, t, l); L.cells.push({ image: p.image, sx: 0, sy: 0, sw: N, sh: N }); near.push(p.near); mids[s] = p.mid; }
}
L.corpse = { first, near, mids };
return true;
}
function look(L, at, F, face, size, cam) {
const C = L.corpse, own = !C && L.clips.corpse, s = C ? (Math.round(face / 2) % 4 + 4) % 4 : 0, m = C ? C.mids[s] : 0.45;
const cx = at.x + F[0] * m * size, cz = at.z + F[1] * m * size, dx = cx - cam[0], dz = cz - cam[2], d = Math.hypot(dx, dz) || 1e-3; let f = [dx / d, dz / d];
const lift = Math.max(8, Math.min(80, Math.atan2(cam[1] - at.y - 0.1 * size, d) / RAD)), ang = Math.atan2(F[1], F[0]) - Math.atan2(f[1], f[0]), turn = Math.round(ang / (45 * RAD)), t = (turn % 8 + 8) % 8;
const k = Math.max(0, Math.min(1, (lift - 24) / 18)), flat = k * k * (3 - 2 * k), e = lift * RAD;
const lay = (shot) => {
const off = (ang - turn * 45 * RAD) * flat, c = Math.cos(off), n = Math.sin(off);
f = [f[0] * c - f[1] * n, f[0] * n + f[1] * c];
return [Math.sin(e) * (1 - flat) + flat / Math.sin(shot * RAD), Math.cos(e) * (1 - flat) + 0.02 * flat];
}, y = at.y + 0.02 + 0.03 * Math.abs((cx * 7.3 + cz * 3.1) % 1);
let cell, near, wide = ROOM;
if (own) { const [c, flip] = G.spriteFrame(L, 'corpse', (t + 4) % 8, 0), up = lay(45); return { cell: c, flip, x: cx - f[0] * size * 0.3, y, z: cz - f[1] * size * 0.3, f, up, wide: 1 }; }
let li = 0; for (let i = 1; i < LIFTS.length; i++) if (Math.abs(LIFTS[i] - lift) < Math.abs(LIFTS[li] - lift)) li = i;
const i = (s * LIFTS.length + li) * 8 + t; cell = C.first + i; near = C.near[i]; const up = lay(LIFTS[li]);
return { cell, flip: false, x: cx - f[0] * near * size, y, z: cz - f[1] * near * size, f, up, wide };
}
G.corpse = { DEFAULTS, N, LIFTS, add, look, optsOf, draw,
solid(L, name, def, side, wet) { const [c, flip] = G.spriteFrame(L, 'idle', L.clips.idle.dirs.length > 1 ? side * 2 : 0, 0); return body(pixels(L, c, flip), optsOf(def), seedOf(name) + side, wet); },
picture(L, name, o, side, turn, lift) { const [c, flip] = G.spriteFrame(L, 'idle', L.clips.idle.dirs.length > 1 ? side * 2 : 0, 0), key = [name, side, o.blood, o.pale, o.thick].join(); if (this._k !== key) { this._k = key; this._b = body(pixels(L, c, flip), o, seedOf(name) + side); } return this._b && draw(this._b, turn, lift).image; } };
})();
;
(function () {
'use strict';
G.data.config = {
title: 'Bull Run',
credit: 'Vibecoded by thebigdream',
renderHeight: 360,
fov: 75,
atmosphere: {
fog: [0.030, 0.034, 0.042],
top: [0.010, 0.011, 0.016],
fogRange: [1.0, 12.5],
vignette: 0.75,
grain: 0.07,
bright: 0.6,
},
psx: { tessellate: 1.0, snap: true, affine: true, affineNear: [0.8, 2.2], nearest: true, vertexLight: true, fog: true, res: 240, aspect43: true, startOn: true,
dither: { on: true, pattern: 14, palette: 1, levels: 4, scale: 1 } },
intro: { on: true, pages: [{ text: '{title}', sub: '' }], delay: 0.8, fadeIn: 1.5, hold: 3, fadeOut: 2, gap: 0.4, size: 'large', color: [0.93, 0.93, 0.93], inPlaytest: true },
noise: { step: 3, run: 8, splash: 6, jump: 3, land: 4, landPerSpeed: 0.5, throw: 3, splat: 8, glass: 14, door: 9, doorClose: 10, garage: 14, whistle: 18,
splatCome: 1, glassCome: 2, doorLoss: 6, wallLoss: 10, stepWalk: 0.75, stepRun: 1.1 },
audio: { volume: 0.8, psx: { on: true, rate: 11025, bits: 7, drive: 0.7, highpass: 150, lowpass: 6500, reverb: 0.3, reverbTime: 1.6, output: 0.75 },
music: { on: true, volume: 0.6, shuffle: true, fade: 2, chase: true, areas: true },
acoustics: { on: true, muffle: 1, echoes: 1 } },
tv: { on: true, fps: 8, width: 96, volume: 0.25 },
player: {
maxHealth: 5,
walkSpeed: 3.0,
runSpeed: 5.8,
jumpSpeed: 5.2,
swimFactor: 0.5,
hitCooldown: 1.0,
},
powerups: [
{ id: 'miller_time', name: 'Miller Time', text: "It's Miller Time!", time: 15, effects: [{ k: 'speed', v: 2 }, { k: 'throwRate', v: 2 }, { k: 'drunk', v: 1 }] },
],
ending: { kill: 'bull', title: 'Congratulations,', text: 'you cleansed the McMansion of the evil presence.', hint: 'Click to play again', color: [1, 1, 1], dawn: 13, round: [13.5, 7.6, 2], radius: 34, height: 8, swing: 38, turn: 2.6 },
mouseSensitivity: 0.0024,
spawn: { pos: [17.0, -0.3, -8.0], yaw: Math.PI, pitch: 0.05 },
bindings: {
forward: ['KeyW', 'ArrowUp'], back: ['KeyS', 'ArrowDown'], left: ['KeyA'], right: ['KeyD'],
turnLeft: ['ArrowLeft'], turnRight: ['ArrowRight'], lookUp: ['PageUp'], lookDown: ['PageDown'],
run: ['ShiftLeft', 'ShiftRight'], jump: ['Space'],
interact: ['KeyE'], throw: ['Mouse0'], eat: ['Mouse2'], whistle: ['KeyQ'],
},
};
})();
;
G.data.house = {"extT":0.25,"intT":0.12,"extTex":"siding_blue","levels":{"lower":{"y":-3,"top":0,"ceil":-0.3,"wall":"wall_greige","name":"Lower floor"},"main":{"y":0,"top":3,"ceil":2.7,"wall":"wall_grey","name":"Main floor"},"upper":{"y":3,"top":5.7,"ceil":5.3,"wall":"wall_grey","name":"Upper floor"}},"outline":{"lower":[[3.2,0],[27,0],[27,16.5],[21,16.5],[21,14],[8,14],[8,11],[0,11],[0,4.5],[3.2,4.5]],"main":[[3.2,-2],[11.8,-2],[11.8,0],[27,0],[27,16.5],[21,16.5],[21,14],[8,14],[8,11],[-3,11],[-3,4.5],[3.2,4.5]],"upper":[[3.2,-2],[11.8,-2],[11.8,0],[27,0],[27,14],[8,14],[8,4.5],[3.2,4.5]]},"rooms":[],"ceilings":[],"walls":{"lower":[],"main":[],"upper":[],"all":[]},"openings":[],"gates":[],"stairs":[],"stairRails":[],"landings":[],"fascia":[],"railings":[],"roofs":[],"sheds":[],"gableWindows":[],"dormerWalls":[]};
;
(function () {
'use strict';
const M = G.math;
const inR = (x, z, r) => x >= r[0] && x < r[2] && z >= r[1] && z < r[3];
const segD = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz || 1e-9, t = M.clamp(((x - a[0]) * dx + (z - a[1]) * dz) / L2, 0, 1); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
function dist(A, x, z) {
switch (A.shape) {
case 'rect': { const r = A.rect, dx = Math.max(r[0] - x, x - r[2]), dz = Math.max(r[1] - z, z - r[3]); return dx <= 0 && dz <= 0 ? Math.max(dx, dz) : Math.hypot(Math.max(0, dx), Math.max(0, dz)); }
case 'circle': return Math.hypot(x - A.c[0], z - A.c[1]) - A.r;
case 'ring': { const d = Math.hypot(x - A.c[0], z - A.c[1]); return Math.max(A.r0 - d, d - A.r1); }
case 'path': { let best = Infinity; const p = A.pts || []; for (let i = 0; i + 1 < p.length; i++) best = Math.min(best, segD(x, z, p[i], p[i + 1])); return best - (A.w || 1) / 2; }
}
return Infinity;
}
function inside(A, x, z) {
if (A.clip && !inR(x, z, A.clip)) return false;
if (A.cut && A.cut.some((r) => inR(x, z, r))) return false;
if (A.shape === 'rect') return inR(x, z, A.rect);
if (A.shape === 'ring') { const d = Math.hypot(x - A.c[0], z - A.c[1]); return d > A.r0 && d < A.r1; }
return dist(A, x, z) < 0;
}
function texOf(A, x, z) {
if (!A.tex2 || !A.every) return A.tex;
const u = (A.along === 'z' ? z + x * (A.skew || 0) : x + z * (A.skew || 0)) / A.every;
return Math.floor(u) % 2 === 0 ? A.tex : A.tex2;
}
function along(A, x, z) {
const p = A.pts || []; let total = 0, best = Infinity, at = 0;
const lens = []; for (let i = 0; i + 1 < p.length; i++) { const L = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); lens.push(L); total += L; }
let run = 0;
for (let i = 0; i + 1 < p.length; i++) {
const a = p[i], b = p[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz || 1e-9, t = M.clamp(((x - a[0]) * dx + (z - a[1]) * dz) / L2, 0, 1);
const d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); if (d < best) { best = d; at = run + t * lens[i]; }
run += lens[i];
}
return total ? at / total : 0;
}
const list = (S) => S.ground || [];
G.ground = {
dist, inside, along,
tex(S, x, z) { for (const A of list(S)) if (A.tex && inside(A, x, z)) return texOf(A, x, z); return S.groundDefault || 'field_grass'; },
at(S, x, z) { const L = list(S); for (let i = 0; i < L.length; i++) if (L[i].tex && inside(L[i], x, z)) return i; return -1; },
walls(S) {
const out = [];
for (const A of list(S)) {
if (!A.bound && !A.noEntry) continue;
if (A.shape === 'rect') { const [x0, z0, x1, z1] = A.rect; out.push([[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]], [[x0, z1], [x0, z0]]); }
else if (A.shape === 'circle' || A.shape === 'ring') {
const r = A.shape === 'ring' ? A.r1 : A.r, n = Math.max(16, Math.round(r * 2));
for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2; out.push([[A.c[0] + Math.cos(a) * r, A.c[1] + Math.sin(a) * r], [A.c[0] + Math.cos(b) * r, A.c[1] + Math.sin(b) * r]]); }
}
}
return out;
},
allowed(S, x, z) {
let bounded = false, inn = false;
for (const A of list(S)) { if (A.noEntry && inside(A, x, z)) return false; if (A.bound && !inn) { bounded = true; inn = inside(A, x, z); } }
return !bounded || inn;
},
label(S, x, z) { for (const A of list(S)) if (A.label && inside(A, x, z)) return A.label; return S.placeDefault || 'Outside'; },
shade(S, x, y, z) { for (const A of list(S)) if (A.shade !== undefined && (A.shadeBelow === undefined || y < A.shadeBelow) && inside(A, x, z)) return A.shade; return null; },
calm(S, x, z) { let k = 1; for (const A of list(S)) if (A.calm) k *= M.smooth(A.calm[0], A.calm[1], Math.max(0, dist(A, x, z))); return k; },
height(S, x, z, h, stage) {
for (const A of list(S)) {
if ((A.stage === 'base') !== (stage === 'base')) continue;
if (A.level === undefined && A.cap === undefined && !A.grade) continue;
if (A.grade && A.shape === 'path') {
const d = dist(A, x, z), b = A.blend ?? 1.2; if (d >= b) continue;
const t = along(A, x, z), hg = A.grade[0] + (A.grade[1] - A.grade[0]) * t, k = M.smooth(b, 0, d);
h = h * (1 - k) + hg * k; continue;
}
if (!inside(A, x, z)) continue;
if (A.level !== undefined) h = A.level;
if (A.cap !== undefined) h = Math.min(h, A.cap);
}
return h;
},
mown(S, x, z) { for (const A of list(S)) if (A.tex === 'mown_path' && inside(A, x, z)) return true; return false; },
woods(S) {
const out = [];
for (const A of list(S)) {
if (!A.woods || A.shape !== 'rect') continue;
const r = A.rect, st = A.woods.step || 4.4, kinds = A.woods.kinds || ['tree_oak', 'tree_maple'];
for (let z = r[1]; z <= r[3]; z += st) for (let x = r[0]; x <= r[2]; x += st) {
const jx = x + (M.hash(x, z) - 0.5) * st * 0.9, jz = z + (M.hash(z, x) - 0.5) * st * 0.9;
if (G.ground.mown(S, jx, jz) || M.hash(jx, jz) < 0.18) continue;
out.push({ x: jx, z: jz, name: M.hash(jz, jx) < 0.6 ? kinds[0] : kinds[kinds.length - 1], scale: 0.9 + M.hash(jx, 3.1) * 0.5 });
}
}
return out;
},
bounds(A) {
switch (A.shape) {
case 'rect': return A.rect.slice();
case 'circle': return [A.c[0] - A.r, A.c[1] - A.r, A.c[0] + A.r, A.c[1] + A.r];
case 'ring': return [A.c[0] - A.r1, A.c[1] - A.r1, A.c[0] + A.r1, A.c[1] + A.r1];
case 'path': { const p = A.pts || [[0, 0]], h = (A.w || 1) / 2; return [Math.min(...p.map((q) => q[0])) - h, Math.min(...p.map((q) => q[1])) - h, Math.max(...p.map((q) => q[0])) + h, Math.max(...p.map((q) => q[1])) + h]; }
}
return [0, 0, 0, 0];
},
};
})();
;
(function () {
'use strict';
const S = (G.data.site = {});
const M = G.math;
const FRONT = -0.3, REAR = -3.0;
S.terrainBounds = { x0: -45, z0: -80, x1: 95, z1: 85 };
S.holes = [
{ x0: 3.2, z0: 0, x1: 8, z1: 4.5 }, { x0: 0, z0: 4.5, x1: 8, z1: 11 },
{ x0: 8, z0: 0, x1: 27, z1: 14 },
{ x0: 16.5, z0: 19.5, x1: 21.5, z1: 28.5 },
{ x0: 31, z0: 36, x1: 39, z1: 44 },
];
S.rearY = REAR; S.frontY = FRONT; S.horizonY = -2.2;
function slopeT(x, z) {
if (x < 0.01) return M.clamp((z - 11) / 9, 0, 1);
if (x < 27) { if (z < 0) return 0; if (x < 8) return z >= 11 ? 1 : 0; return z >= 14 ? 1 : 0; }
const near = M.smooth(36, 28, x);
return M.smooth(3, 14, z) * (1 - near) + M.smooth(0.5, 6.0, z) * near;
}
S.height = function (x, z) {
let h = FRONT + slopeT(x, z) * (REAR - FRONT);
h = G.ground.height(S, x, z, h, 'base');
const dx = Math.max(0, -12 - x, x - 52), dz = Math.max(0, -20 - z, z - 46);
const far = Math.min(1, Math.hypot(dx, dz) / 12);
if (far > 0) h += far * G.ground.calm(S, x, z) * (Math.sin(x * 0.07) * 1.2 + Math.cos(z * 0.06 + x * 0.02) * 0.9 + 0.6);
h = G.ground.height(S, x, z, h);
const b = S.terrainBounds;
const edge = Math.min(x - b.x0, b.x1 - x, z - b.z0, b.z1 - z);
const k = M.smooth(14, 0, edge);
h = h * (1 - k) + S.horizonY * k;
return h;
};
const LAWN = [-14, -22, 44, 46];
const drive = [
{ pts: [[-3.6, -3.0], [-3.6, -40.0], [-5.5, -47.5], [-11.0, -53.0], [-19.0, -56.8], [-27.0, -58.2]], w: 4.2, grade: [-0.1, -0.6] },
{ pts: [[-3.6, -8.5], [-15.5, -8.5]], w: 3.4, grade: [-0.15, -0.15] },
{ pts: [[-4.0, -3.0], [-4.4, -6.0]], w: 6.5, grade: [-0.1, -0.13] },
];
const trails = [
[[29, -78], [30, -22], [36, -2], [43, 22], [46, 46], [47, 84]],
[[66, -78], [69, -40], [66, -5], [70, 30], [67, 84]],
[[-8, -52], [-19, -40], [-22, -10], [-20, 20], [-23, 50], [-21, 84]],
];
S.groundDefault = 'field_grass';
S.placeDefault = 'Field';
S.ground = [
{ name: 'Road centre line', shape: 'rect', rect: [-60, -61.75, 110, -61.25], tex: 'road_line', tex2: 'asphalt', every: 3, along: 'x' },
{ name: 'Road', shape: 'rect', rect: [-60, -65, 110, -58], tex: 'asphalt', level: -0.6, calm: [2, 10], label: 'Road' },
{ name: 'Beyond the road', shape: 'rect', rect: [-60, -90, 110, -58], cap: -0.6, stage: 'base' },
...drive.map((d, i) => ({ name: ['Driveway', 'Driveway spur', 'Driveway flare'][i], shape: 'path', pts: d.pts, w: d.w, tex: 'asphalt', grade: d.grade, blend: 1.2, calm: [1.5, 9], label: 'Driveway' })),
...drive.map((d, i) => ({ name: ['Driveway', 'Driveway spur', 'Driveway flare'][i] + ' verge', shape: 'path', pts: d.pts, w: d.w + 3.2, tex: 'lawn_a', cut: [LAWN] })),
{ name: 'Dirt track', shape: 'rect', rect: [29, 46.6, 53, 48.6], cut: [[30, 46.6, 40, 47.2]], tex: 'dirt' },
{ name: 'Garage apron', shape: 'rect', rect: [-6.5, -3, 0, 11], tex: 'concrete', label: 'Driveway' },
{ name: 'Garage apron', shape: 'rect', rect: [-6.5, -3, 3.5, 4.5], tex: 'concrete' },
{ name: 'Garage apron', shape: 'rect', rect: [0, 4.5, 3.5, 10], tex: 'concrete' },
{ name: 'Garage apron (level)', shape: 'rect', rect: [-6.5, -3, 3.51, 4.5], level: -0.1, stage: 'base' },
{ name: 'Garage apron (level)', shape: 'rect', rect: [-6.5, -3, 0.01, 11], level: -0.1, stage: 'base' },
{ name: 'Front walk', shape: 'rect', rect: [15, -6.5, 19, 0], tex: 'concrete' },
{ name: 'Front walk', shape: 'rect', rect: [-0.5, -6.5, 18.8, -5.3], tex: 'concrete' },
{ name: 'Round bed', shape: 'circle', c: [20.8, -9.5], r: 1.5, tex: 'gravel_grey' },
{ name: 'Front bed', shape: 'rect', rect: [3.2, -4.6, 11.8, -2], tex: 'gravel_grey', tex2: 'mulch', every: 3, along: 'x' },
{ name: 'Front bed', shape: 'rect', rect: [11.8, -2.6, 27, 0], cut: [[15, -2.6, 19, 0]], tex: 'gravel_grey', tex2: 'mulch', every: 3, along: 'x' },
{ name: 'Paver path to the outbuilding', shape: 'path', pts: [[23.4, 29.0], [26.5, 31.5], [28.6, 35.5], [29.4, 40]], w: 1.2, tex: 'pavers' },
{ name: 'Side path', shape: 'path', pts: [[-4.9, 20.3], [-4.6, 21.6], [-3.2, 22.3], [-1.2, 22.0], [0.8, 20.6], [2.4, 18.4], [3.4, 16.4], [4.4, 15.6], [5.6, 16.4], [6.6, 18.0], [7.2, 19.6]], w: 1.3, tex: 'pavers' },
{ name: 'Landscape steps', shape: 'rect', rect: [-6.3, 11, -3.5, 20.5], tex: 'stone_slab' },
{ name: 'Rock beds', shape: 'rect', rect: [-6.5, 11, 0, 20.5], tex: 'gravel_black' },
{ name: 'Side path', shape: 'rect', rect: [0, 11, 8, 14], tex: 'concrete', label: 'Side Path' },
{ name: 'Lower patio', shape: 'rect', rect: [8, 14, 27, 18.5], tex: 'pavers' },
{ name: 'Pool deck edging', shape: 'rect', rect: [14.8, 17.7, 23.4, 30.3], cut: [[15.1, 17.7, 23.1, 30.3]], tex: 'stone_slab' },
{ name: 'Pool deck edging', shape: 'ring', c: [19, 30.3], r0: 2.05, r1: 2.2, clip: [10, 30.6, 30, 40], tex: 'stone_slab' },
{ name: 'Pool deck coping', shape: 'ring', c: [19, 30.3], r0: 1.95, r1: 2.2, tex: 'pool_coping' },
{ name: 'Pool deck', shape: 'rect', rect: [14.8, 17.7, 23.4, 30.3], tex: 'pavers' },
{ name: 'Pool deck', shape: 'circle', c: [19, 30.3], r: 2.2, tex: 'pavers' },
{ name: 'Pergola pad', shape: 'rect', rect: [4.5, 19.5, 12.5, 26], tex: 'pavers' },
{ name: 'East pergola pad', shape: 'rect', rect: [24.2, 21.4, 30.6, 27.0], tex: 'pavers' },
{ name: 'Curved bed edge', shape: 'ring', c: [9.0, 20.5], r0: 5.0, r1: 5.25, clip: [4.1, 18.6, 9.5, 40], tex: 'gravel_grey' },
{ name: 'Curved bed', shape: 'ring', c: [9.0, 20.5], r0: 5.25, r1: 6.6, clip: [4.1, 18.6, 9.5, 40], tex: 'gravel_black' },
{ name: 'Rock bed', shape: 'rect', rect: [4, 14, 8, 19.5], tex: 'gravel_black' },
{ name: 'Rock bed', shape: 'rect', rect: [4, 26, 12.5, 28], tex: 'gravel_black' },
{ name: 'Outbuilding apron', shape: 'rect', rect: [29.4, 38.6, 31, 41.4], tex: 'concrete' },
...trails.map((pts, i) => ({ name: 'Mown trail ' + (i + 1), shape: 'path', pts, w: 2.4, tex: 'mown_path', cut: [LAWN] })),
{ name: 'Lawn', shape: 'rect', rect: LAWN, tex: 'lawn_a', tex2: 'lawn_b', every: 2.2, along: 'x', skew: 0.15, bound: true },
{ name: 'Pool (name)', shape: 'rect', rect: [14, 17.5, 24, 33], label: 'Pool' },
{ name: 'Pergola (name)', shape: 'rect', rect: [4.5, 19.5, 12.5, 26], label: 'Pergola' },
{ name: 'Covered patio', shape: 'rect', rect: [8, 14, 27, 19], label: 'Covered Patio' },
{ name: 'Patio shade', shape: 'rect', rect: [8, 14, 27, 18.5], shade: 0.86, shadeBelow: -0.3 },
{ name: 'Landscape steps (name)', shape: 'rect', rect: [-60, 11, 0, 21], label: 'Landscape Steps' },
{ name: 'Shed', shape: 'rect', rect: [-21.5, -11.5, -15.5, -5.5], label: 'Shed' },
{ name: 'Front yard', shape: 'rect', rect: [-60, -90, 110, 0], label: 'Front Yard' },
{ name: 'Back yard', shape: 'rect', rect: [4, 14, 31, 44], label: 'Back Yard' },
{ name: 'Woods (west)', shape: 'rect', rect: [-44, -78, -29, 82], woods: { step: 4.2 } },
{ name: 'Woods (back)', shape: 'rect', rect: [-26, 53, 74, 66], woods: { step: 4.6 } },
{ name: 'Woods (beyond the west fence)', shape: 'rect', rect: [-30, 22, -12, 52], woods: { step: 4.4 } },
{ name: 'Woods (east)', shape: 'rect', rect: [76, -78, 93, 82], woods: { step: 4.2 } },
];
S.groundTex = (x, z) => G.ground.tex(S, x, z);
S.fence = { h: 1.2, segments: [
[[0.2, 14], [5.0, 14]], [[6.2, 14], [8, 14]],
[[27, 14], [31, 14]],
[[0.2, 14], [0.2, 20.4]], [[0.2, 21.6], [0.2, 23.4]], [[0.2, 23.4], [-2.5, 23.4]], [[-2.5, 23.4], [-2.5, 46]],
[[-2.5, 46], [31, 46]], [[31, 46], [31, 44]],
[[31, 14], [31, 20.0]], [[31, 21.2], [31, 36]],
] };
S.gates = [
{ kind: 'fence_gate', axis: 'x', c: 14, o0: 5.0, o1: 6.2, y0: -3.0, name: 'Pool gate', tex: 'fence_iron', gateH: 1.2 },
{ kind: 'fence_gate', axis: 'z', c: 0.2, o0: 20.4, o1: 21.6, y0: -3.0, name: 'Side gate', tex: 'fence_iron', gateH: 1.2 },
{ kind: 'fence_gate', axis: 'z', c: 31, o0: 20.0, o1: 21.2, y0: -3.0, name: 'Field gate', tex: 'fence_iron', gateH: 1.2 },
];
S.pools = [{ rect: [16.5, 19.5, 21.5, 28.5], top: -3.0, water: 0.25, floor: 1.5, coping: 0.35, steps: { corner: 'nw', along: 'z', n: 3, w: 1.8, d: 0.8 } }];
S.decks = [
{ rect: [8, 14, 12.5, 18.5], top: 0, thick: 0.3, tex: 'deck', under: 'wood_joists', name: 'Screened Porch', skipSides: 'n' },
{ rect: [12.5, 14, 14.9, 18.5], top: 0, thick: 0.3, tex: 'deck', under: 'wood_joists', name: 'Deck', skipSides: 'nw' },
{ rect: [6.9, 14, 8, 15.0], top: 0, thick: 0.3, tex: 'deck', under: 'wood_joists', skipSides: 'e' },
{ rect: [25.6, 16.5, 28.2, 17.6], top: 0, thick: 0.3, tex: 'deck', under: 'wood_joists', skipSides: 'n' },
{ rect: [15.2, -2.4, 18.8, 0], top: -0.15, thick: 0.4, tex: 'concrete', under: 'concrete', sides: 'concrete', skipSides: 'n' },
{ rect: [39, 38.6, 42, 41.1], top: -2.82, thick: 0.25, tex: 'wood_light', under: 'wood_light', sides: 'wood_joists' },
];
S.posts = [
[8.12, 18.38], [10.25, 18.38], [12.5, 18.38], [14.78, 18.38], [6.95, 14.95],
[22.55, 16.72], [26.85, 16.72], [25.72, 17.48], [28.08, 17.48],
].map(([x, z]) => ({ x, z, y0: -3.0, y1: -0.3, s: 0.22 }));
S.porch = { rect: [8, 14, 12.5, 18.5], y: 0, h: 2.75, knee: 0.45,
doors: [{ side: 'w', at: 14.55, w: 0.85, name: 'Porch screen door' }, { side: 'e', at: 15.3, w: 0.85, name: 'Porch screen door' }] };
S.railings = [
{ a: [12.5, 18.5], b: [14.9, 18.5], y: 0 },
{ a: [14.9, 14.22], b: [14.9, 18.5], y: 0 },
{ a: [6.9, 14], b: [6.9, 15.0], y: 0 },
{ a: [25.6, 16.5], b: [25.6, 17.6], y: 0 }, { a: [25.6, 17.6], b: [27.2, 17.6], y: 0 }, { a: [28.2, 16.5], b: [28.2, 17.6], y: 0 },
];
S.stairs = [
{ axis: 'z', a0: 27.2, a1: 28.15, s0: 17.6, s1: 21.6, y0: 0, y1: -3.0, steps: 18, tread: 'deck', riser: 'trim_white', under: 'wood_joists', rails: true, light: 1, blockUnder: -3.0 },
{ axis: 'z', a0: 6.95, a1: 7.95, s0: 15.0, s1: 18.7, y0: 0, y1: -3.0, steps: 18, tread: 'deck', riser: 'trim_white', under: 'wood_joists', rails: true, light: 1, blockUnder: -3.0 },
{ axis: 'z', a0: -6.2, a1: -3.6, s0: 20.5, s1: 11.0, y0: -3.0, y1: -0.3, steps: 19, tread: 'stone_slab', riser: 'retaining_wall', solidToGround: true, ground: -3.3, light: 1 },
{ axis: 'z', a0: 15.2, a1: 18.8, s0: -2.9, s1: -2.4, y0: -0.3, y1: -0.15, steps: 1, tread: 'concrete', riser: 'concrete', solidToGround: true, ground: -0.6, light: 1 },
];
S.porticos = [{ a: [15.7, -1.75], b: [18.3, -1.75], y0: -0.15, y1: 2.6, depth: 1.75, facing: 'n' }];
S.foundation = [
{ min: [3.18, -0.45, -2.02], max: [11.82, 0.02, -2.0] },
{ min: [3.18, -0.45, -2.0], max: [3.2, 0.02, 4.5] }, { min: [11.8, -0.45, -2.0], max: [11.82, 0.02, 0.0] },
{ min: [11.8, -0.45, -0.02], max: [27.02, 0.02, 0.0] },
{ min: [-3.02, -0.25, 4.48], max: [3.2, 0.02, 4.5] },
{ min: [-3.02, -0.45, 4.5], max: [-3.0, 0.02, 11.02] },
{ min: [27.0, -3.05, -0.02], max: [27.02, 0.02, 4.6] },
{ min: [27.0, -3.05, 4.6], max: [27.02, -2.05, 7.2] }, { min: [27.0, -0.85, 4.6], max: [27.02, 0.02, 7.2] },
{ min: [27.0, -3.05, 7.2], max: [27.02, 0.02, 11.8] },
{ min: [27.0, -3.05, 11.8], max: [27.02, -2.05, 13.4] }, { min: [27.0, -0.85, 11.8], max: [27.02, 0.02, 13.4] },
{ min: [27.0, -3.05, 13.4], max: [27.02, 0.02, 16.5] },
];
S.stoneColumns = [{ min: [14.92, -3.0, 14.0], max: [15.6, 5.7, 14.22] }];
S.outbuilding = {
outline: [[31, 36], [39, 36], [39, 44], [31, 44]], y: -2.85, h: 3.0, floor: 'floor_epoxy', wall: 'wall_garage', name: 'Outbuilding',
openings: [
{ at: [31, 40], w: 1.9, kind: 'outbuilding', sill: 0, head: 2.4, name: 'Outbuilding doors' },
{ at: [31, 37.5], w: 0.8, kind: 'window', sill: 0.85, head: 2.1, tex: 'window_6lite', trimW: 0.15 },
{ at: [31, 42.5], w: 0.8, kind: 'window', sill: 0.85, head: 2.1, tex: 'window_6lite', trimW: 0.15 },
{ at: [35, 36], w: 0.8, kind: 'window', sill: 0.85, head: 2.1, tex: 'window_6lite', trimW: 0.15 },
{ at: [39, 40], w: 0.8, kind: 'window', sill: 0.85, head: 2.1, tex: 'window_6lite', trimW: 0.15 },
{ at: [35, 44], w: 0.8, kind: 'window', sill: 0.85, head: 2.1, tex: 'window_6lite', trimW: 0.15 },
],
roofs: [
{ rect: [31, 36, 39, 44], eave: 0.15, pitch: 0.75, axis: 'x', start: 'hip', end: 'hip' },
{ rect: [31, 37.9, 35, 42.1], eave: 0.15, pitch: 1.05, axis: 'x', start: 'gable', end: 'hip', over: 0.35 },
],
gableWindow: { axis: 'x', c: 30.95, a0: 39.55, a1: 40.45, y0: 0.55, y1: 1.5 },
};
})();
;
G.data.props = [];
G.data.sprites = [];
G.data.scatter = {"trees":[[-24,-18,"tree_oak"],[-28,4,"tree_oak"],[-18,30,"tree_maple"],[-30,48,"tree_oak"],[-8,52,"tree_oak"],[12,58,"tree_oak"],[30,62,"tree_maple"],[52,58,"tree_oak"],[70,40,"tree_oak"],[74,14,"tree_maple"],[66,-8,"tree_oak"],[48,-30,"tree_maple"],[-10,-38,"tree_maple"],[60,30,"tree_oak"],[-16,12,"tree_maple"],[36,52,"tree_oak"],[80,60,"tree_oak"],[-34,22,"tree_oak"]],"belts":[{"x0":-44,"x1":-29,"z0":-78,"z1":82,"step":4.2},{"x0":-26,"x1":74,"z0":53,"z1":66,"step":4.6},{"x0":-30,"x1":-12,"z0":22,"z1":52,"step":4.4},{"x0":76,"x1":93,"z0":-78,"z1":82,"step":4.2}],"fieldGrass":{"count":520,"sprite":"grass_field","weeds":"weeds"}};
G.data.pois = [{"id":"bowls","pos":[11.2,3,6.3],"tags":["water","dog"],"time":5},{"id":"kiddie_pool","pos":[14.6,-3,17.4],"tags":["water","dog","outside"],"anim":"lie","time":14},{"id":"ottoman","pos":[17.9,0,8.6],"tags":["nap","dog","cat"],"anim":"lie","time":16},{"id":"rug","pos":[18.6,0,11.2],"tags":["nap","dog"],"anim":"lie","time":18},{"id":"front_door","pos":[17,0,1.3],"tags":["watch","dog","person"],"anim":"sit","time":8,"face":-1.5707963267948966},{"id":"kitchen","pos":[12.9,0,8],"tags":["dog","person","kitchen"],"anim":"sit","time":8},{"id":"cooktop","pos":[9.4,0,7.6],"tags":["person","kitchen"],"time":10,"face":3.141592653589793},{"id":"reef","pos":[15.4,0,6.1],"tags":["person","cat"],"anim":"sit","time":9,"face":3.141592653589793},{"id":"pool_deck","pos":[23.6,-3,22],"tags":["dog","outside"],"anim":"sit","time":10},{"id":"yard_s","pos":[28,-3,34],"tags":["dog","outside"],"time":6},{"id":"yard_w","pos":[9,-3,34],"tags":["dog","outside"],"time":6},{"id":"yard_e","pos":[40,-3,22],"tags":["dog","outside"],"time":6},{"id":"pergola","pos":[8.5,-3,23.6],"tags":["person","outside"],"time":14},{"id":"garage","pos":[5.5,0,9.2],"tags":["person"],"time":8},{"id":"outbuilding","pos":[35.5,-2.85,41.6],"tags":["person","dog"],"time":10},{"id":"rec_desk","pos":[24.65,-3,13.45],"tags":["person"],"time":16,"face":0},{"id":"gym","pos":[24.6,0,3.2],"tags":["person"],"time":10},{"id":"dining_cat_tree","pos":[14.05,0,12.95],"tags":["cat"],"anim":"sit","time":14},{"id":"loft_window","pos":[12.4,3,13.4],"tags":["cat","window"],"anim":"sit","time":14,"face":1.5707963267948966},{"id":"guest_bed","pos":[23.8,0,11.6],"tags":["cat","nap"],"anim":"sit","time":12},{"id":"master_bed","pos":[24.2,3,10.5],"tags":["cat","nap","dog"],"anim":"lie","time":18},{"id":"front_yard","pos":[6,-0.3,-9],"tags":["dog","outside"],"time":8},{"id":"field","pos":[55,null,22],"tags":["dog"],"time":8},{"id":"deck","pos":[13.7,0,17],"tags":["dog","person","outside"],"anim":"lie","time":10},{"id":"coffee","pos":[11,3,4],"tags":["person"],"time":10,"face":0},{"id":"porch","pos":[10.2,0,16.6],"tags":["person","cat"],"anim":"sit","time":12},{"id":"rec_couch","pos":[18.2,-3,9.6],"tags":["dog","nap"],"anim":"lie","time":12}];
;
(function () {
'use strict';
const T = G.data.npcTypes || (G.data.npcTypes = {});
G.data.npcSpawns = [
{ npc: 'shepherd', at: [14.2, -3, 16.6], chance: 100 },
{ npc: 'bull', at: [25.0, -3, 21.5], chance: 100 }, { npc: 'bull', at: [30.0, -3, 30.0], chance: 100 },
{ npc: 'bull', at: [12.0, -3, 26.0], chance: 100 }, { npc: 'bull', at: [24.0, -3, 40.0], chance: 100 },
{ npc: 'bull', at: [34.0, -3, 20.0], chance: 100 },
{ npc: 'bull', at: [17.0, 0, 10.5], chance: 100 }, { npc: 'bull', at: [11.0, 0, 7.5], chance: 100 },
{ npc: 'bull', at: [18.0, -3, 10.0], chance: 100 }, { npc: 'bull', at: [24.0, 3, 10.0], chance: 100 },
{ npc: 'bull', at: [10.0, -0.3, -6.0], chance: 100 },
{ npc: 'heather', at: [12.8, 0, 7.8], chance: 100 },
];
G.npcsForGame = function (rnd = Math.random) {
const out = [], count = {};
for (const sp of G.data.npcSpawns || []) {
const t = T[sp.npc]; if (!t) { console.warn('spawn: unknown NPC type', sp.npc); continue; }
const ch = sp.chance === undefined ? 100 : sp.chance;
if (rnd() * 100 >= ch) continue;
const n = (count[sp.npc] = (count[sp.npc] || 0) + 1);
const speed = Array.isArray(t.speed) ? t.speed[0] + rnd() * (t.speed[1] - t.speed[0]) : t.speed;
out.push(Object.assign({}, t, { id: sp.npc + n, type: sp.npc, pos: sp.at.slice(), speed, yaw: sp.yaw, brain: t.brain }));
}
return out;
};
})();
;
(function () {
'use strict';
G.data.traffic = {
sprite: 'truck_red',
lanes: [
{ z: -60.25, dir: 1 },
{ z: -62.75, dir: -1 },
],
x0: -43, x1: 93,
interval: [4, 11],
speed: [20, 31],
halfLength: 2.95, halfWidth: 1.0,
respawnDelay: 3,
};
})();
;
(function () {
'use strict';
G.data.scenes = [{
id: 'ppp_arrives', after: 'heather', delay: 12, fog: [4, 50], bright: 0.4,
cast: {
truck: { npc: 'red_f150', drives: [[-36, -60.2], [-27, -59.8], [-18.5, -57], [-11.5, -52.8], [-6.6, -46.6], [-4.1, -39.8], [-3.7, -31], [-3.7, -20], [-3.7, -10], [-3.7, -5]], speed: 9.5, brake: 2.4 },
ppp: { npc: 'ppp', exits: 'truck', after: 0.7, side: 'left' },
andy: { npc: 'andy', exits: 'truck', after: 1.0, side: 'right' },
},
end: { after: 'andy', delay: 1 },
shots: [
{ at: [-9.6, 0.5, -46.2], look: 'truck', up: 1.0, fov: 52, until: { who: 'truck', gone: 34 } },
{ behind: 'truck', off: [-7.5, 2.9, 1.6], look: 'truck', up: 1.5, ahead: 5, fov: 60, until: { who: 'truck', gone: 62 } },
{ at: [-2.0, 1.05, 1.6], look: 'truck', up: 1.0, drift: [0.02, 0, -0.12], fov: 50 },
],
}];
})();
;
(function () {
'use strict';
G.data.lighting = {
enabled: true,
volume: { min: [-10, -4.9, -16], max: [50, 8.85, 46], cell: 0.5, cellY: 0.25 },
roomLights: { color: [1.0, 0.82, 0.58], intensity: 0.85, radiusScale: 0.75, minRadius: 3.5, maxRadius: 8,
off: ['Basement', 'Mech / Store', 'Under stairs', 'Closet', 'Linen', 'Walk-in Robe', 'Guest WIR', 'Garage', 'Room over Gable', 'Bedroom 2'] },
spriteLights: {
sconce: { color: [1.0, 0.78, 0.45], intensity: 1.0, radius: 4.5, offset: [0, 0.3, 0] },
lamp_post: { color: [1.0, 0.8, 0.5], intensity: 1.1, radius: 7, offset: [0, 2.5, 0] },
},
propLights: {
fireplace: { color: [1.0, 0.5, 0.15], intensity: 1.2, radius: 5.5, offset: [0, 0.7, -0.7] },
reef_tank: { color: [0.25, 0.45, 1.0], intensity: 0.9, radius: 4, offset: [0, 1.2, 0] },
wall_lantern: { color: [1.0, 0.76, 0.42], intensity: 0.8, radius: 5.5, offset: [0, 1.7, -0.4] },
path_light: { color: [1.0, 0.8, 0.48], intensity: 0.95, radius: 3.2, offset: [0, 0.55, 0] },
crab_shelf: { color: [1.0, 0.86, 0.62], intensity: 0.35, radius: 2.2, offset: [0, 1.0, -0.4] },
tv: { color: [0.45, 0.6, 1.0], intensity: 0.5, radius: 3, offset: [0, 1.4, -0.3] },
projector_screen: { color: [0.5, 0.62, 1.0], intensity: 0.7, radius: 5, offset: [0, 1.5, -0.7] },
table_lamp: { color: [1.0, 0.78, 0.48], intensity: 0.75, radius: 4, offset: [0, 0.45, 0] },
floor_lamp: { color: [1.0, 0.78, 0.48], intensity: 0.85, radius: 4.8, offset: [0, 1.5, 0] },
shop_light: { color: [0.9, 0.97, 1.0], intensity: 0.8, radius: 6, offset: [0, 2.35, 0] },
desk: { color: [0.5, 0.65, 1.0], intensity: 0.45, radius: 2.5, offset: [0, 1.1, -0.2] },
claw_machine: { color: [0.4, 0.7, 1.0], intensity: 0.8, radius: 3.5, offset: [0, 1.3, -0.5] },
arcade_cabinet: { color: [0.55, 0.6, 1.0], intensity: 0.45, radius: 2.4, offset: [0, 1.5, -0.5] },
downlight: { color: [1.0, 0.86, 0.66], intensity: 0.7, radius: 3.8, offset: [0, -0.3, 0], hang: 2.7 },
ceiling_light: { color: [1.0, 0.93, 0.82], intensity: 0.5, radius: 4.5, offset: [0, -0.3, 0], hang: 2.7 },
glass_pendant: { color: [1.0, 0.76, 0.44], intensity: 0.65, radius: 3.8, offset: [0, 0, 0], hang: 2.7, drop: 0.6 },
arcade_upright: { color: [0.55, 0.6, 1.0], intensity: 0.45, radius: 2.4, offset: [0, 1.45, -0.6] },
neon_sign: { color: [1.0, 0.32, 0.72], intensity: 0.85, radius: 4.2, offset: [0, 2.3, -0.6] },
popcorn_machine: { color: [1.0, 0.75, 0.3], intensity: 0.7, radius: 3, offset: [0, 1.1, -0.35] },
},
fixtures: [
{ pos: [19.0, -3.7, 24.0], color: [0.3, 0.8, 1.0], intensity: 1.2, radius: 6 },
{ pos: [35, -0.5, 40], color: [1.0, 0.85, 0.6], intensity: 0.9, radius: 6 },
{ pos: [10.2, 2.4, 16.2], color: [1.0, 0.8, 0.55], intensity: 0.7, radius: 4.5 },
{ pos: [24.0, -0.6, 15.3], color: [1.0, 0.8, 0.55], intensity: 0.7, radius: 5 },
{ pos: [17.0, 2.6, -1.0], color: [1.0, 0.8, 0.55], intensity: 0.8, radius: 4.5 },
],
};
})();
;
G.data.gameSettings = {
"version": 1,
"savedAt": "2026-12-24T08:42:12.779Z",
"npcs": {
"heather": {
"hp": 5,
"brain.hunt.leash": 10,
"brain.hunt.ranged.speed": 15,
"brain.homeRadius": 15,
"deathMessage": "You were raped by Heather",
"brain.hunt.loseTime": 7,
"brain.hunt.ranged.cooldown": 2.1,
"brain.hunt.ranged.shotGap": 0.15
},
"bull": {
"deathMessage": "You were raped by a bull",
"brain.hearing": 0.75,
"brain.hunt.detectRange": 10,
"brain.hunt.fov": 210,
"hp": 2
},
"red_f150": {
"brain.wanderRadius": 5,
"hp": 7
},
"ppp": {
"deathMessage": "You were raped by PPP"
},
"andy": {
"deathMessage": "You were raped by Andy"
}
},
"config": {
"atmosphere.fogRange": [3.5, 20],
"atmosphere.fog": [0.322, 0.322, 0.322],
"atmosphere.top": [0.031, 0.031, 0.031],
"atmosphere.vignette": 0,
"atmosphere.bright": 0.1,
"intro.size": "small",
"intro.pages": [
{
"text": "Embarrassed by the disaster at AmFest, you return home after just 2 days.",
"sub": ""
},
{
"text": "After texting your wife but getting no response, you begin worrying that something terrible has happened at the house.",
"sub": ""
}
],
"title": "Night of the Living Bulls",
"audio.psx.reverb": 0.5,
"player.jumpSpeed": 7,
"audio.psx.bits": 8,
"audio.psx.drive": 0.2,
"audio.music.volume": 0.2,
"psx.res": 328
}
};
;
(function () {
'use strict';
const D = G.data, clone = (o) => (o === undefined ? undefined : JSON.parse(JSON.stringify(o)));
const getPath = (o, p) => p.split('.').reduce((a, k) => (a === null || a === undefined ? undefined : a[k]), o);
const setPath = (o, p, v) => {
const ks = p.split('.'); let a = o;
for (let i = 0; i < ks.length - 1; i++) { if (a[ks[i]] === null || typeof a[ks[i]] !== 'object') a[ks[i]] = {}; a = a[ks[i]]; }
a[ks[ks.length - 1]] = v;
};
const pristine = { npcTypes: clone(D.npcTypes || {}) };
const TABLES = { traffic: () => D.traffic, config: () => D.config, lighting: () => D.lighting };
for (const k of Object.keys(TABLES)) pristine[k] = clone(TABLES[k]() || {});
G.gameSettings = {
getPath, setPath, clone,
defaults: pristine,
current: null,
apply(S) {
S = S || {};
if (S.config && S.config['psx.fogRange'] !== undefined) { if (S.config['atmosphere.fogRange'] === undefined) S.config['atmosphere.fogRange'] = S.config['psx.fogRange']; delete S.config['psx.fogRange']; }
if (S.config && (S.config['intro.text'] !== undefined || S.config['intro.sub'] !== undefined)) {
if (S.config['intro.pages'] === undefined) {
const text = S.config['intro.text'] !== undefined ? String(S.config['intro.text']) : '{title}', sub = String(S.config['intro.sub'] || '');
const parts = text.split(/\s*\|\s*|\n\s*\n/).map((x) => x.trim()).filter(Boolean);
S.config['intro.pages'] = (parts.length ? parts : ['']).map((t, i, a) => ({ text: t, sub: i === a.length - 1 ? sub : '' }));
}
delete S.config['intro.text']; delete S.config['intro.sub'];
}
const T = D.npcTypes || (D.npcTypes = {});
for (const k of Object.keys(T)) delete T[k];
Object.assign(T, clone(pristine.npcTypes));
for (const [type, ov] of Object.entries(S.npcs || {})) {
const t = T[type]; if (!t) continue;
for (const [p, v] of Object.entries(ov || {})) setPath(t, p, clone(v));
}
for (const [sec, get] of Object.entries(TABLES)) {
const T2 = get(); if (!T2) continue;
for (const p of Object.keys((this.current && this.current[sec]) || {})) {
const d = getPath(pristine[sec], p);
if (d !== undefined) setPath(T2, p, clone(d));
else { const ks = p.split('.'), o = ks.length > 1 ? getPath(T2, ks.slice(0, -1).join('.')) : T2; if (o && typeof o === 'object') delete o[ks[ks.length - 1]]; }
}
for (const [p, v] of Object.entries(S[sec] || {})) setPath(T2, p, clone(v));
}
this.current = S;
this.showTitle();
},
showTitle() {
if (typeof document === 'undefined') return;
const name = String((D.config && D.config.title) || 'Bull Run').trim() || 'Bull Run';
const ed = false;
document.title = name;
for (const e of document.querySelectorAll('[data-title]')) e.textContent = e.dataset.title === 'upper' ? name.toUpperCase() : name;
},
};
G.gameSettings.apply( D.gameSettings || null);
})();
;
(function () {
'use strict';
G.data.messages = [
];
})();
;
G.data.layoutEdits = {"version":3,"savedAt":"2026-12-24T03:52:55.000Z","house":{"lines":[{"kind":"wall","lv":"lower","a":[10.7,10.4],"b":[10.7,10.1]},{"kind":"wall","lv":"lower","a":[22,4],"b":[27.8,4],"texR":"wall_grey"},{"kind":"wall","lv":"lower","a":[22,7.5],"b":[27.8,7.5],"texL":"wall_grey"},{"kind":"wall","lv":"lower","a":[22,7.5],"b":[22,6],"texR":"wall_grey"},{"kind":"wall","lv":"lower","a":[22,6],"b":[22,4],"texR":"wall_grey"},{"kind":"wall","lv":"lower","a":[22,13.8],"b":[22,11.9]},{"kind":"wall","lv":"lower","a":[22,11.9],"b":[27.8,11.9]},{"kind":"wall","lv":"lower","a":[22,11.9],"b":[22,7.5]},{"kind":"wall","lv":"lower","a":[16.4,6],"b":[22,6]},{"kind":"wall","lv":"lower","a":[22,4],"b":[19,4]},{"kind":"wall","lv":"lower","a":[19,0.2],"b":[19,4]},{"kind":"wall","lv":"lower","a":[16.4,7.2],"b":[16.4,0.2],"texL":"wall_dark"},{"kind":"wall","lv":"lower","a":[3.1,10.1],"b":[10.7,10.1]},{"kind":"wall","lv":"lower","a":[10.7,10.1],"b":[10.7,7.2]},{"kind":"wall","lv":"lower","a":[16.4,7.2],"b":[15.8,7.2]},{"kind":"wall","lv":"lower","a":[10.7,0.2],"b":[10.7,7.2],"texL":"wall_dark"},{"kind":"wall","lv":"lower","a":[10.7,7.2],"b":[12.7,7.2]},{"kind":"wall","lv":"lower","a":[10.7,13.8],"b":[10.7,11.9]},{"kind":"wall","lv":"lower","a":[10.7,11.9],"b":[8.5,11.9]},{"kind":"wall","lv":"lower","a":[8.5,11.9],"b":[8.5,13.8]},{"kind":"wall","lv":"lower","a":[10.7,11.9],"b":[10.7,11.5]},{"kind":"wall","lv":"lower","a":[27.875,16.375],"b":[22.125,16.375],"t":0.25},{"kind":"wall","lv":"lower","a":[22.125,16.375],"b":[22.125,13.875],"t":0.25},{"kind":"wall","lv":"lower","a":[22.125,13.875],"b":[6.175,13.875],"t":0.25},{"kind":"wall","lv":"lower","a":[6.175,13.875],"b":[6.175,14.875],"t":0.25},{"kind":"wall","lv":"lower","a":[6.175,14.875],"b":[0.125,14.875],"t":0.25},{"kind":"wall","lv":"lower","a":[0.125,14.875],"b":[0.125,10.125],"t":0.25},{"kind":"wall","lv":"lower","a":[0.125,10.125],"b":[3.125,10.125],"t":0.25,"texR":"plank_wall"},{"kind":"wall","lv":"lower","a":[3.125,10.125],"b":[3.125,-2.775],"t":0.25},{"kind":"wall","lv":"lower","a":[3.125,-2.775],"b":[10.775,-2.775],"t":0.25},{"kind":"wall","lv":"lower","a":[10.775,-2.775],"b":[10.775,0.125],"t":0.25},{"kind":"wall","lv":"lower","a":[10.775,0.125],"b":[16.42,0.125],"t":0.25,"texR":"wall_dark"},{"kind":"wall","lv":"lower","a":[16.42,0.125],"b":[23.3,0.125],"t":0.25},{"kind":"wall","lv":"lower","a":[23.099,1.142],"b":[24.5,1.142],"t":0.25},{"kind":"wall","lv":"lower","a":[24.5,1.142],"b":[27.875,1.142],"t":0.25},{"kind":"wall","lv":"lower","a":[27.875,1.142],"b":[27.875,16.375],"t":0.25},{"kind":"wall","lv":"lower","a":[23.2,0.125],"b":[23.2,1.142],"t":0.2},{"kind":"wall","lv":"lower","a":[31.1,36.1],"b":[38.9,36.1],"t":0.2,"texR":"wall_garage","y1":0.15},{"kind":"wall","lv":"lower","a":[38.9,36.1],"b":[38.9,43.9],"t":0.2,"texR":"wall_garage","y1":0.15},{"kind":"wall","lv":"lower","a":[38.9,43.9],"b":[31.1,43.9],"t":0.2,"texR":"wall_garage","y1":0.15},{"kind":"wall","lv":"lower","a":[31.1,43.9],"b":[31.1,36.1],"t":0.2,"texR":"wall_garage","y1":0.15},{"kind":"wall","lv":"main","a":[19,0.2],"b":[19,4]},{"kind":"wall","lv":"main","a":[19,4],"b":[23.1,4]},{"kind":"wall","lv":"main","a":[23.1,0.2],"b":[23.1,4]},{"kind":"wall","lv":"main","a":[15,6],"b":[15,0.2]},{"kind":"wall","lv":"main","a":[15,2.7],"b":[10.7,2.7]},{"kind":"wall","lv":"main","a":[10.7,0.2],"b":[10.7,2.7]},{"kind":"wall","lv":"main","a":[15,5.6],"b":[12.6,5.6]},{"kind":"wall","lv":"main","a":[10.7,4.4],"b":[10.7,10]},{"kind":"wall","lv":"main","a":[10.7,10],"b":[3.2,10]},{"kind":"wall","lv":"main","a":[6.1,14.8],"b":[6.1,11.1]},{"kind":"wall","lv":"main","a":[15,13.8],"b":[15,12.8]},{"kind":"wall","lv":"main","a":[23.1,7.2],"b":[23.1,8.1]},{"kind":"wall","lv":"main","a":[22.1,8.1],"b":[23.1,8.1]},{"kind":"wall","lv":"main","a":[22.1,8.1],"b":[22.1,13.8]},{"kind":"wall","lv":"main","a":[23.1,7.2],"b":[27.875,7.2]},{"kind":"wall","lv":"main","a":[23.1,4],"b":[23.1,6]},{"kind":"wall","lv":"main","a":[3.2,2.7],"b":[8.2,2.7]},{"kind":"wall","lv":"main","a":[12.6,5.6],"b":[12.6,4.5]},{"kind":"wall","lv":"main","a":[15,4.5],"b":[12.6,4.5]},{"kind":"wall","lv":"main","a":[23.1,6],"b":[22,6]},{"kind":"wall","lv":"main","a":[22,4],"b":[22,6]},{"kind":"wall","lv":"main","a":[23.175,0.125],"b":[23.175,1.125],"t":0.25},{"kind":"wall","lv":"main","a":[23.175,1.125],"b":[27.875,1.125],"t":0.25},{"kind":"wall","lv":"main","a":[27.875,1.125],"b":[27.875,16.375],"t":0.25},{"kind":"wall","lv":"main","a":[27.875,16.375],"b":[22.125,16.375],"t":0.25},{"kind":"wall","lv":"main","a":[22.125,16.375],"b":[22.125,13.875],"t":0.25},{"kind":"wall","lv":"main","a":[22.125,13.875],"b":[6.175,13.875],"t":0.25},{"kind":"wall","lv":"main","a":[6.175,13.875],"b":[6.175,14.875],"t":0.25},{"kind":"wall","lv":"main","a":[6.175,14.875],"b":[0.125,14.875],"t":0.25},{"kind":"wall","lv":"main","a":[0.125,14.875],"b":[0.125,10.125],"t":0.25},{"kind":"wall","lv":"main","a":[0.125,10.125],"b":[3.125,10.125],"t":0.25},{"kind":"wall","lv":"main","a":[3.125,10.125],"b":[3.125,-2.775],"t":0.25},{"kind":"wall","lv":"main","a":[3.125,-2.775],"b":[10.775,-2.775],"t":0.25},{"kind":"wall","lv":"main","a":[10.775,-2.775],"b":[10.775,0.125],"t":0.25},{"kind":"wall","lv":"main","a":[10.775,0.125],"b":[23.175,0.125],"t":0.25},{"kind":"wall","lv":"main","a":[23.1,6],"b":[23.1,7.2]},{"kind":"wall","lv":"upper","a":[10,6],"b":[13.7,6]},{"kind":"wall","lv":"upper","a":[13.7,6],"b":[13.7,5]},{"kind":"wall","lv":"upper","a":[13.7,5],"b":[10,5]},{"kind":"wall","lv":"upper","a":[10,5],"b":[10,6]},{"kind":"wall","lv":"upper","a":[11.8,5],"b":[11.8,6]},{"kind":"wall","lv":"upper","a":[15,9],"b":[8.7,9]},{"kind":"wall","lv":"upper","a":[11.5,12.975],"b":[11.5,9]},{"kind":"wall","lv":"upper","a":[10,5],"b":[10,0.925]},{"kind":"wall","lv":"upper","a":[10,6],"b":[10,9]},{"kind":"wall","lv":"upper","a":[13.7,5],"b":[15,5]},{"kind":"wall","lv":"upper","a":[22.1,13.875],"b":[6.3,13.875],"t":0.25},{"kind":"wall","lv":"upper","a":[22.1,13.875],"b":[22.1,4]},{"kind":"wall","lv":"upper","a":[19,4],"b":[22.1,4]},{"kind":"wall","lv":"upper","a":[4.925,9.075],"b":[4.925,0.925],"t":0.25},{"kind":"wall","lv":"upper","a":[4.925,0.925],"b":[12.19,0.925],"t":0.25},{"kind":"wall","lv":"upper","a":[12.19,0.925],"b":[12.19,0.18],"texL":"trim_white"},{"kind":"wall","lv":"upper","a":[12.19,0.18],"b":[13.61,0.18],"texL":"trim_white"},{"kind":"wall","lv":"upper","a":[13.61,0.18],"b":[13.61,0.925],"texL":"trim_white"},{"kind":"wall","lv":"upper","a":[13.61,0.925],"b":[15,0.925],"t":0.25},{"kind":"wall","lv":"upper","a":[15,0.925],"b":[15,4]},{"kind":"wall","lv":"upper","a":[15,4],"b":[15,5],"texL":"wall_grey","texR":"wall_grey"},{"kind":"wall","lv":"upper","a":[15,0.925],"b":[15,0.125]},{"kind":"wall","lv":"upper","a":[15,0.125],"b":[19,0.125],"t":0.25},{"kind":"wall","lv":"upper","a":[19,0.125],"b":[19,4]},{"kind":"wall","lv":"upper","a":[15.075,12.975],"b":[15.075,13.875]},{"kind":"wall","lv":"upper","a":[6.3,13.875],"b":[6.3,9.075]},{"kind":"wall","lv":"upper","a":[15.075,6.2],"b":[15.075,12.975],"t":0.25,"texL":"wall_grey","texR":"wall_grey"},{"kind":"wall","lv":"upper","a":[15.075,12.975],"b":[8.625,12.975],"t":0.25},{"kind":"wall","lv":"upper","a":[8.625,12.975],"b":[8.625,9.075],"t":0.25},{"kind":"wall","lv":"upper","a":[8.625,9.075],"b":[4.925,9.075],"t":0.25},{"kind":"railing","a":[20.9,5.96],"b":[21.9,5.96],"y":1.5,"tex":"spindle"},{"kind":"railing","a":[19,6],"b":[15.2,6],"y":3,"tex":"spindle"},{"kind":"railing","a":[19,5.1],"b":[15.2,5.1],"y":3,"tex":"spindle"},{"kind":"railing","site":true,"a":[29.87,17.36],"b":[30.86,17.36],"y":-2.25},{"kind":"railing","site":true,"a":[30.86,17.36],"b":[30.86,18.4],"y":-2.25},{"kind":"railing","site":true,"a":[14.9,14],"b":[14.9,18],"y":0},{"kind":"railing","site":true,"a":[10.3,18],"b":[14.9,18],"y":0},{"kind":"stairRail","a":[19,4.96],"b":[20.9,4.96],"y0":0,"y1":1.5,"steps":10},{"kind":"stairRail","a":[19,4.96],"b":[21,4.96],"y0":-3,"y1":-1.5,"steps":10},{"kind":"stairRail","a":[21,5.04],"b":[19,5.04],"y0":-1.5,"y1":0,"steps":10},{"kind":"stairRail","a":[20.9,5.96],"b":[19,5.96],"y0":1.5,"y1":3,"steps":10},{"kind":"stairRail","a":[20.9,5.04],"b":[19,5.04],"y0":1.5,"y1":3,"steps":10},{"kind":"fence","a":[-2.5,21.4],"b":[-2.5,46]},{"kind":"fence","a":[-1.2,21.4],"b":[-2.5,21.4]},{"kind":"fence","a":[-1.2,19.4],"b":[-1.2,21.4]},{"kind":"fence","a":[-1.2,14.6],"b":[-1.2,18]},{"kind":"fence","a":[0,14.6],"b":[-1.2,14.6]},{"kind":"fence","a":[-2.5,46],"b":[31,46]},{"kind":"fence","a":[31,46],"b":[31,44]},{"kind":"fence","a":[31,14],"b":[31,20]},{"kind":"fence","a":[31,21.2],"b":[31,36]},{"kind":"fence","gate":true,"name":"Side gate","a":[-1.2,18],"b":[-1.2,19.4]},{"kind":"fence","gate":true,"name":"Field gate","a":[31,20],"b":[31,21.2]},{"kind":"fence","a":[31,14],"b":[28,14]}],"rooms":[{"lv":"main","name":"Entry","rect":[15,0.2,19,6],"floor":"wood_floor_dark"},{"lv":"main","name":"Office (hermit crab room)","rect":[19,0.2,23.1,4],"floor":"wood_floor_dark"},{"lv":"main","name":"Small office","rect":[10.7,0.2,15,2.7],"floor":"fabric_white"},{"lv":"main","name":"Garage 2","rect":[3,2.7,10.7,10],"floor":"concrete"},{"lv":"main","name":"Kitchen","rect":[10.7,5.6,15,10],"floor":"wood_floor_dark"},{"lv":"main","name":"Garage","rect":[3,-2.7,10.7,2.7],"floor":"concrete"},{"lv":"main","name":"Living room","rect":[15,6,23.1,8.1],"floor":"wood_floor_dark"},{"lv":"main","name":"Living room","rect":[15,8.1,22.1,13.8],"floor":"wood_floor_dark"},{"lv":"main","name":"Dining room","rect":[6.1,10,15,13.8],"floor":"wood_floor_dark"},{"lv":"main","name":"Bedroom 1","rect":[23.1,1.2,27.8,7],"floor":"carpet_grey"},{"lv":"main","name":"Laundry","rect":[0.2,10,6.1,13.8],"floor":"tile"},{"lv":"main","name":"Bedroom 2","rect":[23.1,7,27.8,8.1],"floor":"fabric_beige"},{"lv":"main","name":"Bedroom 2","rect":[22.1,8.1,27.8,16.3],"floor":"fabric_beige"},{"lv":"main","name":"Cupboard","rect":[12.6,4.5,15,5.6],"floor":"carpet_grey"},{"lv":"main","name":"Hallway","rect":[10.7,2.7,15,4.5],"floor":"carpet_grey"},{"lv":"main","name":"Hallway","rect":[10.7,4.5,12.6,5.6],"floor":"carpet_grey"},{"lv":"lower","name":"Recreation room","rect":[16.4,6,22,14],"floor":"wood_floor_dark"},{"lv":"lower","name":"Recreation room","rect":[10.7,7.2,16.4,14],"floor":"wood_floor_dark"},{"lv":"lower","name":"Gym","rect":[22,4,27.8,7.5],"floor":"carpet_light"},{"lv":"lower","name":"Study","rect":[22,11.9,27.9,16.5],"floor":"carpet_grey"},{"lv":"lower","name":"Bedroom 6","rect":[22,7.5,27.8,11.9],"floor":"carpet_grey"},{"lv":"lower","name":"Stairwell bottom","rect":[16.4,0.2,19,6],"floor":"carpet_grey"},{"lv":"lower","name":"Storage room","rect":[19,1.142,27.8,4],"floor":"carpet_grey"},{"lv":"lower","name":"Cinema","rect":[10.7,0.2,16.4,7.2],"floor":"carpet_grey"},{"lv":"lower","name":"Streaming room","rect":[0,10.1,8.5,14],"floor":"wood_floor_dark"},{"lv":"lower","name":"Arcade/claw machine room","rect":[3.2,-2.7,10.7,10.1],"floor":"carpet_grey"},{"lv":"lower","name":"Streaming room","rect":[0.2,14,6.1,14.8],"floor":"wood_floor_dark"},{"lv":"main","name":"Laundry","rect":[0.2,13.8,6.1,14.8],"floor":"tile"},{"lv":"lower","name":"Stairwell bottom","rect":[19,4,22,6],"floor":"carpet_grey"},{"lv":"lower","name":"Streaming room","rect":[8.5,10.1,10.7,11.9],"floor":"wood_floor_dark"},{"lv":"lower","name":"Pantry","rect":[8.5,11.9,10.7,13.8],"floor":"carpet_grey"},{"lv":"upper","name":"Overhead walkway","rect":[15,4.9,19,6.2],"floor":"carpet_grey"},{"lv":"upper","name":"Bedroom 3","rect":[10,1,15,5],"floor":"carpet_grey"},{"lv":"upper","name":"Bedroom 3","rect":[12.25,0.24,13.55,1],"floor":"carpet_grey"},{"lv":"upper","name":"Hallway","rect":[13.7,5,15,9],"floor":"carpet_grey"},{"lv":"upper","name":"Hallway","rect":[10,6,13.7,9],"floor":"carpet_grey"},{"lv":"upper","name":"Bathroom","rect":[8.7,9,11.5,13],"floor":"tile"},{"lv":"upper","name":"Bedroom 5 (storage)","rect":[5,1,10,9],"floor":"carpet_grey"},{"lv":"upper","name":"Bedroom 4","rect":[11.5,9,15,13],"floor":"carpet_grey"},{"lv":"upper","name":"Storage closet","rect":[10,5,13.7,6],"floor":"carpet_grey"},{"lv":"lower","name":"Storage room","rect":[19,0.125,23.2,1.142],"floor":"carpet_grey"},{"lv":"lower","name":"Outbuilding","rect":[31.2,36.2,38.8,43.8],"floor":"floor_epoxy","light":false},{"type":"deck","lv":"main","top":0,"thick":0.3,"under":"wood_joists","rect":[10.2,14,14.9,18],"name":"Deck","skipSides":"nw","floor":"deck","edge":"trim_taupe"},{"type":"deck","lv":"main","top":-0.15,"thick":0.4,"under":"concrete","rect":[15.2,-2.4,18.8,0],"floor":"concrete","edge":"concrete"},{"type":"deck","lv":"main","top":0,"thick":0.3,"under":"wood_joists","rect":[6.3,14,10.3,18],"skipSides":"ne","walls":"esw","roof":{"kind":"gable"},"name":"Porch","floor":"deck","edge":"trim_taupe"},{"type":"deck","lv":"lower","top":-2.25,"thick":0.2,"under":"wood_joists","rect":[29.85,17.35,30.9,18.4],"name":"Stair landing","floor":"deck","edge":"trim_taupe"},{"type":"deck","lv":"main","top":0,"thick":0.3,"under":"wood_joists","rect":[22.5,16.5,27.3,18.5],"name":"Screened porch","skipSides":"n","walls":"esw","innerRail":"rail_white","roof":{"kind":"gable"},"floor":"deck","edge":"trim_taupe"},{"type":"deck","lv":"main","top":0,"thick":0.3,"under":"wood_joists","rect":[5,16.7,6.3,17.7],"skipSides":"ne","name":"Porch","floor":"deck","edge":"trim_taupe"}],"openings":[{"lv":"main","at":[7,18],"w":1.18,"kind":"window","sill":0.12,"head":2.6,"style":"screen"},{"lv":"main","at":[8.3,18],"w":1.18,"kind":"window","sill":0.12,"head":2.6,"style":"screen"},{"lv":"main","at":[9.6,18],"w":1.18,"kind":"window","sill":0.12,"head":2.6,"style":"screen"},{"lv":"main","at":[17,0.125],"w":2,"kind":"front","sill":0,"head":2.1,"name":"Front door","swing":"+","locked":true,"msg":{"radius":1,"text":"It's locked. Maybe the oranges are for smashing windows?"}},{"lv":"main","at":[19,3.275],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Office door","swing":"+","openDeg":175},{"lv":"main","at":[21,0.125],"w":2,"kind":"window","sill":0.5,"head":2.3,"tex":"window_plain"},{"lv":"main","at":[15,3.3],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Hallway door","swing":"-"},{"lv":"main","at":[13.3,2.7],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Small office door","swing":"-"},{"lv":"main","at":[12.9,0.125],"w":1.2,"kind":"window","sill":0.6,"head":2.1,"tex":"window_plain","style":"plain"},{"lv":"main","at":[23.8,7.2],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Bedroom 1 door","swing":"+"},{"lv":"main","at":[8.3,13.875],"w":2,"kind":"slide","sill":0,"head":2.1,"name":"Dining room sliding door","swing":"+"},{"lv":"main","at":[3.125,0],"w":4.8,"kind":"garage","sill":0,"head":2.75,"name":"Garage door","swing":"+"},{"lv":"main","at":[14.3,13.875],"w":1,"kind":"window","sill":0.75,"head":2.5,"tex":"window_plain"},{"lv":"main","at":[13.2,13.875],"w":1,"kind":"window","sill":0.75,"head":2.5,"tex":"window_plain"},{"lv":"main","at":[12.1,13.875],"w":1,"kind":"window","sill":0.75,"head":2.5,"tex":"window_plain"},{"lv":"main","at":[11,13.875],"w":1,"kind":"window","sill":0.75,"head":2.5,"tex":"window_plain"},{"lv":"main","at":[16.65,13.875],"w":1.1,"kind":"window","sill":0.75,"head":2.5,"tex":"window_grid"},{"lv":"main","at":[18.5,13.875],"w":2.2,"kind":"window","sill":0.75,"head":2.5,"tex":"window_grid"},{"lv":"main","at":[20.35,13.875],"w":1.1,"kind":"window","sill":0.75,"head":2.5,"tex":"window_grid"},{"lv":"main","at":[25,16.375],"w":2,"kind":"slide","sill":0,"head":2.1,"name":"Porch door"},{"lv":"main","at":[27.3,16.98],"w":0.62,"kind":"window","sill":0,"head":2.55,"style":"panel"},{"lv":"main","at":[27.3,17.85],"w":0.92,"kind":"door","sill":0,"head":2.1,"tex":"screen_mesh","name":"Porch screen door","swing":"-"},{"lv":"main","at":[23.7,18.5],"w":2.16,"kind":"window","sill":0,"head":2.55,"style":"panel"},{"lv":"main","at":[26.1,18.5],"w":2.16,"kind":"window","sill":0,"head":2.55,"tex":"window_plain","style":"panel"},{"lv":"main","at":[22.5,17.5],"w":1.8,"kind":"window","sill":0,"head":2.55,"style":"panel"},{"lv":"main","at":[7,-2.775],"w":1.5,"kind":"window","sill":0.9,"head":2.1,"tex":"window_plain","style":"plain"},{"lv":"main","at":[4,10],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Laundry door","swing":"-"},{"lv":"main","at":[10.3,16],"w":1,"kind":"door","sill":0,"head":2.1,"tex":"screen_mesh","name":"Porch screen door","swing":"+"},{"lv":"main","at":[6.3,15.35],"w":2.3,"kind":"window","sill":0.12,"head":2.6,"style":"screen"},{"lv":"main","at":[10.3,17.302],"w":1.205,"kind":"window","sill":0.12,"head":2.6,"style":"screen"},{"lv":"lower","at":[24.6,16.375],"w":2,"kind":"slide","sill":0,"head":2.1,"name":"Study sliding door","swing":"+","locked":true,"msg":{"radius":1,"text":"It's locked."}},{"lv":"lower","at":[18.9,13.875],"w":3,"kind":"slide","sill":0,"head":2.1,"name":"Recreation room sliding door","swing":"+"},{"lv":"lower","at":[13.4,13.875],"w":1.2,"kind":"window","sill":0.9,"head":2.1,"tex":"window_plain"},{"lv":"lower","at":[12.1,13.875],"w":1.2,"kind":"window","sill":0.9,"head":2.1,"tex":"window_plain"},{"lv":"lower","at":[22,6.55],"w":0.9,"kind":"door","sill":0,"head":2.1,"name":"Gym door","swing":"+","tex":"door_slab_grey","jambTex":"wall_dark"},{"lv":"lower","at":[22,9.7],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Bedroom 6 door","swing":"+","startOpen":true},{"lv":"lower","at":[17.7,6],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Recreation room door","swing":"-"},{"lv":"lower","at":[19,3.175],"w":1.15,"kind":"door","sill":0,"head":2.1,"name":"Storage room door","swing":"+","locked":true},{"lv":"lower","at":[27.875,5.9],"w":2,"kind":"window","sill":1.1,"head":2.55,"tex":"window_shade"},{"lv":"main","at":[27.875,5.9],"w":1.8,"kind":"window","sill":0.7,"head":2.1,"tex":"window_plain","style":"plain"},{"lv":"lower","at":[1.8,14.875],"w":1.6,"kind":"window","sill":0.9,"head":2.1,"style":"plain"},{"lv":"lower","at":[22.125,15.275],"w":1.35,"kind":"window","sill":0.6,"head":2.2,"tex":"window_dark"},{"lv":"main","at":[14.1,4.5],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Cupboard door","locked":true},{"lv":"lower","at":[10.7,9],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Recreation room door","swing":"+","hinge":"b"},{"lv":"lower","at":[10.7,12.7],"w":1,"kind":"open","sill":0,"head":2.1,"name":"New door"},{"lv":"upper","at":[14.4,5],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Bedroom 3 door","swing":"-"},{"lv":"upper","at":[10.8,9],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Bathroom door","swing":"+","hinge":"b"},{"lv":"upper","at":[12.425,9],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Bedroom 4 door","swing":"+"},{"lv":"upper","at":[13,6],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Storage closet door","swing":"+","locked":true},{"lv":"upper","at":[10,7.1],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Bedroom 5 door","swing":"-","openDeg":175},{"lv":"main","at":[3.125,6.3],"w":4.8,"kind":"garage","sill":0,"head":2.75,"name":"Garage 2 door","swing":"+"},{"lv":"upper","at":[12.9,0.18],"w":1,"kind":"window","sill":0.75,"head":2,"tex":"window_plain","style":"plain","trimW":0.14,"name":"Dormer window"},{"lv":"upper","at":[20.375,13.875],"w":1.15,"kind":"window","sill":0.35,"head":2,"tex":"window_grid"},{"lv":"upper","at":[18.5,13.875],"w":2.2,"kind":"window","sill":0.35,"head":2,"tex":"window_grid"},{"lv":"upper","at":[16.675,13.875],"w":1.05,"kind":"window","sill":0.35,"head":2,"tex":"window_grid"},{"lv":"lower","at":[31.1,40],"w":1.9,"kind":"outbuilding","sill":0,"head":2.55,"name":"Outbuilding doors"},{"lv":"lower","at":[31.1,37.5],"w":0.8,"kind":"window","sill":1,"head":2.25,"tex":"window_6lite","trimW":0.15},{"lv":"lower","at":[31.1,42.5],"w":0.8,"kind":"window","sill":1,"head":2.25,"tex":"window_6lite","trimW":0.15},{"lv":"lower","at":[36.3,36.1],"w":0.8,"kind":"window","sill":1.3,"head":2.35,"tex":"window_6lite","trimW":0.15},{"lv":"lower","at":[33.6,36.1],"w":0.8,"kind":"window","sill":1.3,"head":2.35,"tex":"window_6lite","trimW":0.15},{"lv":"lower","at":[38.9,39.9],"w":3.7,"kind":"garage","sill":0,"head":2.5,"name":"Outbuilding garage door","swing":"+"},{"lv":"lower","at":[35,43.9],"w":0.8,"kind":"window","sill":1,"head":2.25,"tex":"window_6lite","trimW":0.15},{"lv":"lower","at":[22,12.8],"w":1,"kind":"door","sill":0,"head":2.1,"name":"Study door","swing":"+","startOpen":true},{"lv":"main","at":[23.1,6.6],"w":0.9,"kind":"open","sill":0,"head":2.1,"name":"New door"},{"lv":"main","at":[10.3,14.7],"w":1.205,"kind":"window","sill":0.12,"head":2.6,"style":"screen"},{"lv":"main","at":[6.3,17.2],"w":0.9,"kind":"door","sill":0,"head":2.1,"tex":"screen_mesh","name":"Porch screen door","swing":"+"},{"lv":"main","at":[1.2,14.875],"w":1.1,"kind":"window","sill":0.9,"head":2,"tex":"window_grid"}],"stairs":[{"axis":"x","a0":4,"a1":5,"s0":19,"s1":20.9,"y0":0,"y1":1.5,"steps":10,"tread":"carpet_grey"},{"axis":"x","a0":5,"a1":6,"s0":21,"s1":19,"y0":-1.5,"y1":0,"steps":10,"tread":"carpet_grey"},{"axis":"x","a0":5,"a1":6,"s0":20.9,"s1":19,"y0":1.5,"y1":3,"steps":10,"tread":"carpet_grey"},{"axis":"x","a0":4,"a1":5,"s0":19,"s1":21,"y0":-3,"y1":-1.5,"steps":10,"tread":"carpet_grey"}],"siteStairs":[{"axis":"x","a0":17.35,"a1":18.35,"s0":29.85,"s1":27.3,"y0":-2.25,"y1":0,"steps":12,"tread":"deck","riser":"trim_taupe","under":"wood_joists","rails":true,"light":1,"blockUnder":-3},{"axis":"z","a0":29.9,"a1":30.85,"s0":19.5,"s1":18.4,"y0":-3,"y1":-2.25,"steps":4,"tread":"deck","riser":"trim_taupe","under":"wood_joists","rails":true,"light":1,"blockUnder":-3},{"axis":"x","a0":16.7,"a1":17.7,"s0":2.6,"s1":5,"y0":-1.6,"y1":0,"steps":9,"tread":"deck","riser":"trim_white","under":"wood_joists","rails":true,"light":1,"blockUnder":-3}],"siteDecks":[],"sitePosts":[{"x":29.87,"z":17.36,"y0":-3,"y1":-1.18,"s":0.13},{"x":30.86,"z":17.36,"y0":-3,"y1":-1.18,"s":0.13},{"x":30.86,"z":18.4,"y0":-3,"y1":-1.18,"s":0.13},{"x":29.87,"z":18.4,"y0":-3,"y1":-1.18,"s":0.13},{"x":29.87,"z":19.5,"y0":-3,"y1":-1.92,"s":0.13},{"x":30.86,"z":19.5,"y0":-3,"y1":-1.92,"s":0.13},{"x":28.58,"z":17.35,"y0":-1.6,"y1":-0.05,"s":0.13},{"x":28.58,"z":18.35,"y0":-1.6,"y1":-0.05,"s":0.13},{"x":22.6,"z":18.4,"y0":-3,"y1":-0.3,"s":0.22},{"x":27.2,"z":18.4,"y0":-3,"y1":-0.3,"s":0.22},{"x":6.42,"z":17.88,"y0":-3,"y1":-0.3,"s":0.22},{"x":4.82,"z":16.82,"y0":-3,"y1":-0.3,"s":0.22},{"x":14.88,"z":14.12,"y0":-3,"y1":-0.3,"s":0.22},{"x":14.88,"z":17.88,"y0":-3,"y1":-0.3,"s":0.22},{"x":10.32,"z":17.88,"y0":-3,"y1":-0.3,"s":0.22},{"x":19,"z":5,"y0":-0.25,"y1":2.95,"s":0.22},{"x":20.9,"z":5.9,"y0":-1.5,"y1":1.45,"s":0.22},{"x":4.82,"z":17.58,"y0":-3,"y1":-0.3,"s":0.22},{"x":6.42,"z":16.72,"y0":-3,"y1":-0.3,"s":0.22}],"siteColumns":[{"min":[15.12,-3,14],"max":[15.9,5.7,14.1]},{"min":[21.1,-3,14],"max":[21.9,5.7,14.1]}],"dormerWalls":[],"gableWindows":[{"axis":"x","x":30.95,"z0":39.55,"z1":40.45,"y0":0.55,"y1":1.5,"tex":"window_dark"},{"z":-3.24,"x0":6.5,"x1":7.4,"y0":3.15,"y1":3.95,"tex":"window_dark"}],"landings":[{"rect":[20.9,4,22,6],"y0":1.2,"y1":1.5,"top":"carpet_grey"},{"rect":[21,4,22,6],"y0":-1.8,"y1":-1.5,"top":"carpet_grey"}],"fascia":[{"min":[21.95,2.7,5.94],"max":[22.1,3.01,8.16],"tex":"wall_grey"}],"roofs":[{"rect":[31,36,39,44],"eave":0.15,"pitch":0.75,"axis":"x","start":"hip","end":"hip"},{"rect":[31,38.1,35,41.9],"eave":0.42,"pitch":1.05,"axis":"x","start":"gable","end":"hip","over":0.35},{"name":"main hip (bedrooms)","rect":[4.8,0.8,15.2,9.2],"eave":5.7,"pitch":0.95,"axis":"x","start":"hip","end":"hip","over":0.3},{"name":"main hip, back","rect":[6.2,1.2,15.2,14.1],"eave":5.7,"pitch":0.95,"axis":"z","start":"hip","end":"hip","over":0.3},{"name":"great room hip","rect":[11.5,3.9,22.2,11.1],"eave":5.7,"pitch":0.95,"axis":"x","start":"open","end":"hip","over":0.3},{"name":"great room hip, back","rect":[15.2,7.5,22.2,14.1],"eave":5.73,"pitch":0.95,"axis":"z","start":"open","end":"hip","over":0.3},{"name":"front corner hip","rect":[11,0.5,15.2,6],"eave":5.66,"pitch":0.95,"axis":"z","start":"hip","end":"open","over":0.3},{"name":"window dormer","rect":[12.07,0.12,13.73,3],"eave":5.4,"pitch":0.95,"axis":"z","start":"gable","end":"open","over":0.16,"gableTex":"trim_white","bay":"upper"},{"name":"garage bay hip","rect":[3,-2.9,10.9,10.1],"eave":3,"pitch":0.95,"axis":"z","start":"hip","end":"hip","over":0.3},{"name":"garage bay gable","rect":[5,-3.2,8.9,0],"eave":3,"pitch":0.95,"axis":"z","start":"gable","end":"open","over":0.25},{"name":"front skirt roof","rect":[10.9,0,15,8],"eave":3,"pitch":0.55,"axis":"x","start":"open","end":"open","over":0.3},{"name":"foyer hip","rect":[14.85,0,19.2,6.2],"eave":5.7,"pitch":0.95,"axis":"z","start":"hip","end":"open","over":0.3},{"name":"entry & office hip","rect":[15,0,23.3,7],"eave":3,"pitch":0.95,"axis":"z","start":"hip","end":"open","over":0.3},{"name":"office gable","rect":[19.25,-0.3,22.75,3],"eave":3,"pitch":0.95,"axis":"z","start":"gable","end":"open","over":0.25},{"name":"entry gable","rect":[15.4,-1.95,18.6,3.5],"eave":3.05,"pitch":0.95,"axis":"z","start":"gable","end":"open","over":0.35},{"name":"bedroom wing hip","rect":[19.5,1,28,11],"eave":3,"pitch":0.95,"axis":"x","start":"open","end":"hip","over":0.3},{"name":"bedroom wing, back","rect":[22,5,28,16.5],"eave":3.03,"pitch":0.95,"axis":"z","start":"hip","end":"gable","over":0.3},{"name":"east bay gable","rect":[25,4.6,28.35,7.2],"eave":3,"pitch":0.95,"axis":"x","start":"open","end":"gable","over":0.22},{"name":"laundry wing hip","rect":[0,10,8,15],"eave":3,"pitch":0.95,"axis":"x","start":"hip","end":"open","over":0.3}],"sheds":[],"ceilings":[{"rect":[22,4,23.1,6],"y":-0.3,"top":0},{"rect":[31,36,39,44],"y":-0.15,"top":0},{"rect":[3.1,-2.8,10.8,1],"y":2.7,"top":3},{"rect":[3.1,1,5,10.1],"y":2.7,"top":3},{"rect":[5,9,8.7,10.1],"y":2.7,"top":3},{"rect":[0.1,10.1,6.2,14.9],"y":2.7,"top":3},{"rect":[6.2,10.1,8.7,13.9],"y":2.7,"top":3},{"rect":[8.7,13,15.05,13.9],"y":2.7,"top":3},{"rect":[10.8,0.1,15.05,1],"y":2.7,"top":2.95},{"rect":[19,0.1,23.15,4],"y":2.7,"top":3},{"rect":[22.05,4,23.15,8.1],"y":2.7,"top":3},{"rect":[23.15,1.1,27.9,8.1],"y":2.7,"top":3},{"rect":[22.1,8.1,27.9,16.4],"y":2.7,"top":3},{"rect":[4.9,0.9,15.1,9.1],"y":5.3,"top":5.36},{"rect":[8.6,9.1,15.1,13],"y":5.3,"top":5.36},{"rect":[15.1,4,22.05,13.95],"y":5.3,"top":5.36},{"rect":[15.1,0.1,18.98,4],"y":5.3,"top":5.36}]},"props":[{"type":"coffee_sideboard","at":[6.39,0,12.42],"face":"e","w":2.36},{"type":"round_clock","at":[6.165,0,12.3],"face":"e","r":0.52,"y":1.8},{"type":"mug_shelf","at":[6.165,0,13.32],"face":"e","y":1.45},{"type":"small_sofa","at":[7.5,0,12.86],"face":"e","tex":"fabric_white"},{"type":"small_sofa","at":[7.5,0,11.86],"face":"e","tex":"fabric_white"},{"type":"dark_sideboard","at":[8.75,0,10.285],"face":"s","w":1.6},{"type":"big_canvas","at":[9,0,10.065],"face":"s","w":1.3,"h":1.3,"y":1.3,"art":"leaves"},{"type":"big_canvas","at":[7.35,0,10.065],"face":"s","w":0.75,"h":0.95,"y":1.3},{"type":"table_setting","at":[11.7,0.762,12.2],"face":"n"},{"type":"rug","at":[24.6,-3,15.55],"face":"n","w":1.7,"d":0.9,"tex":"rug_hex"},{"type":"writing_desk","at":[24.75,-3,12.34],"face":"s","w":1.2,"d":0.6,"pc":false},{"type":"table_lamp","at":[24.32,-2.25,12.24],"face":"s"},{"type":"dining_chair","at":[24.85,-3,12.78],"face":"n"},{"type":"oak_bookcase","at":[26.4,-3,12.18],"face":"s","w":1.2,"h":1.3,"n":3,"fill":45},{"type":"board_games","at":[26.55,-1.7,12.2],"face":"s"},{"type":"wall_art","at":[27.72,-3,13.5],"face":"w","w":0.85,"h":0.7,"y":1.4,"tex":"home_art_lake"},{"type":"game_table","at":[26.45,-3,14.75],"face":"n"},{"type":"mini_fridge","at":[27.42,-3,15.98],"face":"n"},{"type":"linen_shelf","at":[26.5,-3,16.02],"face":"n","w":0.85,"h":1.15,"n":3},{"type":"armchair","at":[22.8,-3,14.95],"face":"e","tex":"fabric_beige"},{"type":"floor_lamp","at":[22.5,-3,14.2],"face":"e"},{"type":"pool_gear","at":[22.6,-3,16],"face":"n"},{"type":"coffee_boxes","at":[27.48,-3,2.6],"face":"w","cols":5,"n":5},{"type":"coffee_shelf","at":[25.55,-3,1.52],"face":"s","w":2.4,"d":0.45,"h":2},{"type":"coffee_stack","at":[23.85,-3,1.66],"face":"s","w":0.9,"d":0.6,"h":0.9},{"type":"coffee_boxes","at":[21.95,-3,0.5],"face":"s","cols":4,"n":4},{"type":"coffee_boxes","at":[19.75,-3,0.5],"face":"s","cols":2,"n":3},{"type":"table","at":[24.9,-3,3.6],"face":"n","w":1.4,"d":0.55,"top":"wood_light"},{"type":"coffee_boxes","at":[25.2,-2.24,3.6],"face":"n","cols":1,"n":1},{"type":"hand_truck","at":[23.3,-3,3.6],"face":"n"},{"type":"shop_light","at":[21.2,-3,2.1],"face":"n"},{"type":"shop_light","at":[25.4,-3,2.6],"face":"n"},{"type":"quilt_bed","at":[26.6,-3,9.7],"face":"w","w":1.35,"l":2,"tex":"home_quilt_b","blanket":"fabric_grey"},{"type":"bedside_table","at":[27.48,-3,8.62],"face":"w","book":false,"clock":true},{"type":"table_lamp","at":[27.52,-2.38,8.52],"face":"w","base":"trim_black"},{"type":"wall_art","at":[27.72,-3,9.7],"face":"w","w":0.8,"h":0.55,"y":1.45,"tex":"home_art_geese"},{"type":"oak_dresser","at":[24.7,-3,7.86],"face":"s","w":1.2,"rows":3,"cols":2,"decor":false},{"type":"rug","at":[24.75,-3,9.7],"face":"n","w":1.1,"d":1.9,"tex":"carpet_light"},{"type":"cabinet","at":[25.4,-3,11.5],"face":"n","w":1.8,"d":0.6,"h":2.1,"tex":"cabinet_white","unit":0.45},{"type":"armchair","at":[22.8,-3,11.1],"face":"ne","tex":"fabric_blue"},{"type":"wall_art","at":[22.1,-3,8.4],"face":"e","w":0.5,"h":1.3,"y":0.5,"tex":"mirror"},{"type":"rug","at":[25.55,0,11.4],"face":"n","w":2.7,"d":3.3,"tex":"rug_floral","tile":true},{"type":"quilt_bed","at":[26.6,0,11.4],"face":"w","w":1.95,"tex":"home_quilt_a","blanket":"fabric_blue"},{"type":"bedside_table","at":[27.5,0,10.05],"face":"w","clock":true},{"type":"table_lamp","at":[27.55,0.62,9.93],"face":"w"},{"type":"bedside_table","at":[27.5,0,12.75],"face":"w"},{"type":"table_lamp","at":[27.55,0.62,12.87],"face":"w"},{"type":"blanket_chest","at":[25.25,0,11.4],"face":"w","w":1.3},{"type":"wall_art","at":[27.72,0,11.4],"face":"w","w":1.2,"h":0.75,"y":1.5,"tex":"home_art_barn"},{"type":"oak_dresser","at":[22.45,0,11.4],"face":"e","w":1.6},{"type":"tv","at":[22.24,0,11.4],"face":"e","w":1.15,"h":0.66,"y":1.2,"off":true},{"type":"cabinet","at":[26.6,0,7.6],"face":"s","w":2,"d":0.6,"h":2.2,"tex":"cabinet_white","unit":0.5},{"type":"armchair","at":[27.05,0,15.45],"face":"nw","tex":"fabric_beige"},{"type":"floor_lamp","at":[27.4,0,14.55],"face":"w"},{"type":"curtains","at":[25,0,16.17],"face":"n","w":2.7,"h":2.3},{"type":"laundry_basket","at":[22.55,0,13.1],"face":"e"},{"type":"quilt_bed","at":[25.9,0,2.42],"face":"s","w":1.55,"l":2.05,"tex":"home_quilt_b","blanket":"utility_green"},{"type":"bedside_table","at":[27.05,0,1.52],"face":"s","book":false,"clock":true},{"type":"table_lamp","at":[27.13,0.62,1.52],"face":"s","base":"siding_blue"},{"type":"wall_art","at":[25.9,0,1.28],"face":"s","w":0.95,"h":0.6,"y":1.5,"tex":"home_art_geese"},{"type":"oak_dresser","at":[27.45,0,3.9],"face":"w","w":1.2,"h":0.95,"rows":4,"cols":1,"mirror":true,"decor":false},{"type":"rocking_chair","at":[26.95,0,6.35],"face":"nw"},{"type":"quilt_rack","at":[23.4,0,2.3],"face":"e","q2":"fabric_grey"},{"type":"rug","at":[25.9,0,3.95],"face":"n","w":2.1,"d":1.3,"tex":"carpet_light"},{"type":"writing_desk","at":[12.9,0,0.62],"face":"s","w":1.4},{"type":"office_chair","at":[12.75,0,1.3],"face":"n"},{"type":"file_cabinet","at":[14.62,0,0.58],"face":"s"},{"type":"oak_bookcase","at":[10.98,0,1.35],"face":"e","w":1.1,"h":1.7,"fill":60},{"type":"wall_art","at":[14.9,0,1.75],"face":"w","w":0.9,"h":0.65,"y":1.4,"tex":"home_art_map"},{"type":"table_lamp","at":[13.47,0.75,0.45],"face":"s","base":"trim_black"},{"type":"workbench","at":[7,0,-2.3],"face":"s","w":2.2},{"type":"tool_chest","at":[8.6,0,-2.38],"face":"s"},{"type":"pegboard","at":[8.75,0,-2.62],"face":"s","w":1.3},{"type":"shop_vac","at":[5.5,0,-2.3],"face":"s"},{"type":"garage_cabinets","at":[10.32,0,-1.35],"face":"w","w":1.8},{"type":"sawhorse_table","at":[7,0,0.25],"face":"n"},{"type":"step_ladder","at":[7.55,0,2.4],"face":"n"},{"type":"snow_blower","at":[9.8,0,1.35],"face":"w"},{"type":"wheelie_bin","at":[3.75,0,2.22],"face":"n"},{"type":"wheelie_bin","at":[4.42,0,2.22],"face":"n","tex":"siding_blue"},{"type":"shop_light","at":[5.2,0,0.1],"face":"n"},{"type":"shop_light","at":[8.8,0,0.1],"face":"n"},{"type":"yard_tools","at":[5.75,0,2.82],"face":"s"},{"type":"push_mower","at":[4.15,0,3.8],"face":"s"},{"type":"kettle_grill","at":[7.45,0,3.2],"face":"s"},{"type":"boot_bench","at":[10.36,0,5.35],"face":"w"},{"type":"chest_freezer","at":[9.65,0,9.55],"face":"n"},{"type":"steel_shelves","at":[7.75,0,9.62],"face":"n","fill":60},{"type":"camp_chairs","at":[6.2,0,9.68],"face":"n"},{"type":"shop_light","at":[5.4,0,6.4],"face":"e"},{"type":"shop_light","at":[8.4,0,6.4],"face":"e"},{"type":"sewing_table","at":[12.9,3,0.56],"face":"s"},{"type":"dining_chair","at":[12.9,3,1.25],"face":"n"},{"type":"oak_bookcase","at":[10.27,3,2.3],"face":"e","w":1.3,"h":1.5},{"type":"armchair","at":[14.35,3,1.65],"face":"sw","tex":"fabric_blue"},{"type":"floor_lamp","at":[14.65,3,2.5],"face":"w"},{"type":"quilt_rack","at":[12.1,3,4.7],"face":"n","tex":"home_quilt_b","q2":"home_quilt_a"},{"type":"rug","at":[12.9,3,2.75],"face":"n","w":2.4,"d":1.7,"tex":"rug_floral","tile":true},{"type":"wall_art","at":[14.89,3,3.6],"face":"w","w":0.6,"h":0.6,"y":1.45,"tex":"home_art_wedding"},{"type":"quilt_bed","at":[14.32,3,11.78],"face":"n","w":1,"l":2,"tex":"home_quilt_a","blanket":"fabric_grey"},{"type":"bedside_table","at":[13.42,3,12.6],"face":"n"},{"type":"table_lamp","at":[13.52,3.62,12.68],"face":"n","base":"siding_blue"},{"type":"oak_dresser","at":[11.84,3,11.4],"face":"e","w":0.95,"h":0.95,"rows":4,"cols":1},{"type":"wall_art","at":[14.32,3,12.83],"face":"n","w":0.7,"h":0.5,"y":1.5,"tex":"home_art_barn"},{"type":"rug","at":[13,3,11.2],"face":"n","w":1.1,"d":1.7,"tex":"carpet_light"},{"type":"steel_shelves","at":[5.35,3,3.1],"face":"e","w":1.8},{"type":"steel_shelves","at":[5.35,3,5.2],"face":"e","w":1.8,"fill":45},{"type":"storage_totes","at":[5.85,3,8.68],"face":"n","n":3,"cols":2},{"type":"cardboard_boxes","at":[9.3,3,1.55],"face":"s","n":5},{"type":"clothes_rail","at":[7.5,3,1.33],"face":"s","w":1.8,"n":7},{"type":"armchair","at":[9.35,3,4.2],"face":"w","tex":"fabric_beige"},{"type":"floor_lamp","at":[9.6,3,3.35],"face":"w","off":true},{"type":"cabinet","at":[0.66,0,14.44],"face":"n","w":0.8,"d":0.6,"h":2.3,"tex":"cabinet_white","unit":0.4},{"type":"washer","at":[1.47,0,14.41],"face":"n"},{"type":"dryer","at":[2.21,0,14.41],"face":"n"},{"type":"laundry_counter","at":[1.84,0,14.41],"face":"n","w":1.54},{"type":"laundry_sink","at":[3.07,0,14.43],"face":"n","w":0.9},{"type":"kitchen_run","at":[4.42,0,14.43],"face":"n","w":1.8},{"type":"laundry_shelf","at":[2.29,0,14.6],"face":"n","w":2.44},{"type":"laundry_hamper","at":[5.68,0,14.5],"face":"n"},{"type":"laundry_island","at":[3.35,0,12.45],"face":"n"},{"type":"laundry_basket","at":[3.85,0.93,12.4],"face":"ne"},{"type":"linen_shelf","at":[5.82,0,12.6],"face":"w"},{"type":"clothes_rail","at":[0.52,0,13.3],"face":"e","w":1.4},{"type":"laundry_basket","at":[0.6,0,13],"face":"e"},{"type":"ironing_board","at":[0.6,0,11.6],"face":"e"},{"type":"drying_rack","at":[1.75,0,10.65],"face":"s"},{"type":"cleaning_set","at":[2.75,0,10.47],"face":"s"},{"type":"rug","at":[2.3,0,13.6],"face":"n","w":2.2,"d":0.75,"tex":"rug_hex"},{"type":"ceiling_light","at":[2,0,12.4],"face":"n"},{"type":"ceiling_light","at":[4.6,0,12.4],"face":"n"},{"type":"table","at":[20.9,0,1.4],"face":"w"},{"type":"office_chair","at":[21.9,0,1.1],"face":"w"},{"type":"arched_bookcase","at":[22.8,0,0.8],"face":"w"},{"type":"arched_bookcase","at":[22.8,0,2.8],"face":"w"},{"type":"arched_bookcase","at":[22.8,0,1.8],"face":"w"},{"type":"crab_shelf","at":[20.7,0,3.7],"face":"n"},{"type":"crab_shelf","at":[22.3,0,3.7],"face":"n"},{"type":"reef_tank","at":[15.55,0,4.75],"face":"e","w":1.8,"d":0.7,"uppersTo":2.4},{"type":"fireplace","at":[21.7,0,9.7],"face":"w"},{"type":"fridge","at":[13.2,0,6],"face":"s"},{"type":"wall_lantern","at":[21.509,-3,14.1],"face":"s"},{"type":"wall_lantern","at":[15.514,-3,14.1],"face":"s"},{"type":"wall_lantern","at":[22.524,-3,16.5],"face":"s"},{"type":"arcade_cabinet","at":[3.7,-3,-1.8],"face":"e","theme":"a"},{"type":"arcade_cabinet","at":[3.7,-3,0.6],"face":"e","theme":"b"},{"type":"arcade_cabinet","at":[3.7,-3,-0.6],"face":"e","theme":"c"},{"type":"arcade_cabinet","at":[3.7,-3,1.8],"face":"e","theme":"d"},{"type":"arcade_cabinet","at":[3.7,-3,4.2],"face":"e","theme":"c"},{"type":"arcade_cabinet","at":[3.7,-3,3],"face":"e","theme":"a"},{"type":"arcade_cabinet","at":[3.7,-3,6.7],"face":"e","theme":"d"},{"type":"arcade_cabinet","at":[3.7,-3,5.4],"face":"e","theme":"b"},{"type":"arcade_cabinet","at":[10.2,-3,-0.6],"face":"w","theme":"d"},{"type":"arcade_cabinet","at":[10.2,-3,-1.8],"face":"w","theme":"b"},{"type":"arcade_cabinet","at":[10.2,-3,1.8],"face":"w","theme":"c"},{"type":"arcade_cabinet","at":[10.2,-3,3],"face":"w","theme":"b"},{"type":"arcade_cabinet","at":[10.2,-3,4.2],"face":"w","theme":"d"},{"type":"arcade_cabinet","at":[10.2,-3,0.6],"face":"w","theme":"a"},{"type":"pool_table","at":[17.6,-3,11.5],"face":"w"},{"type":"block","at":[13.08,-3,10.505],"face":"n","size":[4.64,0.35,6.49],"y":2.35,"tex":"ceiling"},{"type":"block","at":[19.2,-3,6.88],"face":"n","size":[5.48,0.35,1.64],"y":2.35,"tex":"ceiling"},{"type":"block","at":[15.93,-3,7.48],"face":"n","size":[1.06,0.35,0.44],"y":2.35,"tex":"ceiling"},{"type":"block","at":[14.25,-3,7.2],"face":"n","size":[3.1,0.35,0.12],"y":2.35,"tex":"wall_greige"},{"type":"ceiling_fan","at":[18.4,-3,10.7],"face":"n"},{"type":"downlight","at":[16.9,-3,12.7],"face":"n"},{"type":"downlight","at":[19.8,-3,12.7],"face":"n"},{"type":"downlight","at":[16.6,-3,9.6],"face":"n"},{"type":"downlight","at":[20.6,-3,10.9],"face":"n"},{"type":"downlight","at":[19.4,-3,8.5],"face":"n"},{"type":"downlight","at":[14.5,-3,9],"face":"n","y":2.35},{"type":"downlight","at":[12,-3,9],"face":"n","y":2.35},{"type":"downlight","at":[14.6,-3,12.2],"face":"n","y":2.35},{"type":"slider_shades","at":[18.9,-3,13.75],"face":"n","w":3},{"type":"club_chair","at":[18.25,-3,9.1],"face":"e"},{"type":"club_chair","at":[18.25,-3,7.98],"face":"e"},{"type":"club_chair","at":[20.85,-3,8.6],"face":"w"},{"type":"round_table","at":[19.5,-3,8.5],"face":"n"},{"type":"bar_run","at":[12.75,-3,13.45],"face":"n","w":3.8,"gap":2.6},{"type":"window_blind","at":[12.75,-3,13.745],"face":"n","w":2.6},{"type":"bar_island","at":[12.9,-3,11.45],"face":"n","w":2.1},{"type":"club_stool","at":[12.2,-3,10.78],"face":"s"},{"type":"club_stool","at":[12.9,-3,10.78],"face":"s"},{"type":"club_stool","at":[13.6,-3,10.78],"face":"s"},{"type":"club_stool","at":[14.28,-3,11.5],"face":"w"},{"type":"glass_pendant","at":[12.35,-3,11.4],"face":"n","y":2.35,"drop":0.6},{"type":"glass_pendant","at":[13.45,-3,11.4],"face":"n","y":2.35,"drop":0.6},{"type":"big_canvas","at":[15.95,-3,13.745],"face":"n","w":0.5,"h":0.68,"y":1.15,"art":"knot"},{"type":"big_canvas","at":[10.765,-3,11.85],"face":"e","w":0.46,"h":0.72,"y":1.1,"art":"poster"},{"type":"big_canvas","at":[20.4,-3,6.065],"face":"s","w":1.7,"h":1.25,"y":0.85},{"type":"round_clock","at":[21.94,-3,11.2],"face":"w"},{"type":"drinks_table","at":[21.25,-3,13.48],"face":"n"},{"type":"wall_plate","at":[16.46,-3,6.75],"face":"e"},{"type":"door_casing","at":[21.94,-3,12.8],"face":"w","w":1},{"type":"door_casing","at":[21.94,-3,9.7],"face":"w","w":1},{"type":"door_casing","at":[21.94,-3,6.55],"face":"w","w":0.9},{"type":"door_casing","at":[17.7,-3,6.06],"face":"s","w":1},{"type":"door_casing","at":[10.76,-3,9],"face":"e","w":1},{"type":"door_casing","at":[10.76,-3,12.7],"face":"e","w":1},{"type":"door_casing","at":[10.76,-3,10.95],"face":"e","w":1.1,"h":2.25},{"type":"baseboard","at":[16.785,-3,6.06],"face":"s","w":0.65},{"type":"baseboard","at":[20.115,-3,6.06],"face":"s","w":3.65},{"type":"baseboard","at":[21.94,-3,8.1],"face":"w","w":2.02},{"type":"baseboard","at":[21.94,-3,11.25],"face":"w","w":1.92},{"type":"baseboard","at":[21.94,-3,13.57],"face":"w","w":0.36},{"type":"baseboard","at":[16.46,-3,6.66],"face":"e","w":1.2},{"type":"baseboard","at":[16.1,-3,7.26],"face":"s","w":0.72},{"type":"baseboard","at":[15.975,-3,13.75],"face":"n","w":2.63},{"type":"baseboard","at":[21.225,-3,13.75],"face":"n","w":1.43},{"type":"baseboard","at":[10.76,-3,7.835],"face":"e","w":1.15},{"type":"baseboard","at":[10.76,-3,9.95],"face":"e","w":0.72},{"type":"claw_machine","at":[10,-3,7.4],"face":"w"},{"type":"claw_machine","at":[10,-3,5.7],"face":"w"},{"type":"arcade_cabinet","at":[3.7,-3,8],"face":"e","theme":"a"},{"type":"arcade_cabinet","at":[6.8,-3,9.6],"face":"n","theme":"b"},{"type":"arcade_cabinet","at":[5.4,-3,9.6],"face":"n","theme":"c"},{"type":"table","at":[7,-3,5.6],"face":"n","w":3},{"type":"table","at":[21.7,1.5,5],"face":"e","w":1,"d":0.4,"h":0.4},{"type":"vanity","at":[9.2,3,10],"face":"e"},{"type":"toilet","at":[9.07,3,11.4],"face":"e"},{"type":"shower","at":[10.79,3,12.3],"face":"n","w":1.3,"d":1.1},{"type":"boulder","at":[9.75,-2.962,15.8],"face":"w","s":0.35,"seed":19},{"type":"ac_unit","at":[4,-1.819,15.85],"face":"s"},{"type":"paddling_pool","at":[10.9,-3,18.75],"face":"n","r":0.7},{"type":"paddling_pool","at":[15.45,-3,18.85],"face":"n","r":0.95},{"type":"garden_hose","at":[12.6,-3,18.95],"face":"n","w":3.6},{"type":"dog_toys","at":[12,-3,20],"face":"n","w":3.2,"n":6,"seed":2},{"type":"dog_toys","at":[17.6,-3,17.3],"face":"n","w":2.6,"n":4,"seed":5},{"type":"patio_table","at":[17.3,-3,16.7],"face":"n","r":0.62},{"type":"patio_chair","at":[17.3,-3,15.7],"face":"s"},{"type":"patio_chair","at":[17.3,-3,17.7],"face":"n"},{"type":"patio_chair","at":[16.3,-3,16.7],"face":"e"},{"type":"patio_chair","at":[18.3,-3,16.7],"face":"w"},{"type":"outdoor_sofa","at":[12.9,-3,14.75],"face":"s","w":1.7},{"type":"outdoor_sofa","at":[14.3,-3,15.9],"face":"w","w":0.95},{"type":"pool_rail","at":[22.05,-3,25.2],"face":"e"},{"type":"post_trim","at":[22.6,-3,18.4],"face":"n"},{"type":"post_trim","at":[27.2,-3,18.4],"face":"n"},{"type":"post_trim","at":[14.88,-3,14.12],"face":"n"},{"type":"post_trim","at":[14.88,-3,17.88],"face":"n"},{"type":"post_trim","at":[10.32,-3,17.88],"face":"n"},{"type":"stone_steps","at":[7.1,-3,19.15],"face":"e","w":1.75,"n":8,"rise":0.1875,"run":0.46},{"type":"boulder","at":[7.35,-2.693,18.02],"face":"n","s":0.75,"seed":0},{"type":"boulder","at":[6.5,-2.867,17.98],"face":"e","s":0.6,"seed":1},{"type":"boulder","at":[5.7,-2.588,18],"face":"s","s":0.7,"seed":2},{"type":"boulder","at":[4.9,-2.278,18.02],"face":"w","s":0.55,"seed":3},{"type":"boulder","at":[4.1,-1.968,18.02],"face":"n","s":0.6,"seed":4},{"type":"boulder","at":[8.2,-2.742,18.2],"face":"e","s":0.55,"seed":5},{"type":"boulder","at":[8.9,-2.836,18.1],"face":"s","s":0.4,"seed":6},{"type":"boulder","at":[7.35,-2.984,20.4],"face":"w","s":0.7,"seed":7},{"type":"boulder","at":[6.6,-2.805,20.42],"face":"n","s":0.6,"seed":8},{"type":"boulder","at":[5.8,-2.43,20.45],"face":"e","s":0.7,"seed":9},{"type":"boulder","at":[5,-2.053,20.4],"face":"s","s":0.55,"seed":10},{"type":"boulder","at":[4.2,-1.687,20.45],"face":"w","s":0.6,"seed":11},{"type":"boulder","at":[7.65,-2.998,21.3],"face":"n","s":0.45,"seed":12},{"type":"boulder","at":[7.7,-2.999,22.6],"face":"e","s":0.55,"seed":13},{"type":"boulder","at":[7.7,-2.999,24.1],"face":"s","s":0.45,"seed":14},{"type":"boulder","at":[9.4,-2.9,17.3],"face":"w","s":0.4,"seed":15},{"type":"path_light","at":[7.75,-2.999,20.75],"face":"n"},{"type":"path_light","at":[6.1,-2.559,20.95],"face":"n"},{"type":"path_light","at":[3.9,-1.833,17.75],"face":"n"},{"type":"path_light","at":[8.7,-2.9,18.5],"face":"n"},{"type":"path_light","at":[5.2,-2.158,23.3],"face":"n"},{"type":"stone_edging","at":[-3.62,-0.306,11.04],"face":"n","pts":[[0,0,0],[0,-0.045,0.3],[0,-0.091,0.61],[0,-0.136,0.91],[0,-0.182,1.21],[0,-0.227,1.51],[0,-0.272,1.82],[0,-0.318,2.12],[0,-0.363,2.42],[0,-0.409,2.72],[0,-0.454,3.03],[0,-0.5,3.33],[0,-0.545,3.63],[0,-0.59,3.94],[0.02,-0.636,4.24],[0.06,-0.681,4.54],[0.09,-0.726,4.84],[0.13,-0.771,5.14],[0.17,-0.816,5.44],[0.27,-0.859,5.72],[0.37,-0.901,6.01],[0.48,-0.944,6.29],[0.58,-0.987,6.58],[0.73,-1.025,6.84],[0.92,-1.062,7.08],[1.1,-1.098,7.32],[1.29,-1.134,7.56],[1.5,-1.166,7.77],[1.75,-1.191,7.94],[2.01,-1.194,8.1],[2.26,-1.194,8.27],[2.53,-1.194,8.41],[2.82,-1.194,8.48],[3.11,-1.194,8.55],[3.41,-1.263,8.63],[3.7,-1.314,8.68],[4.01,-1.314,8.69],[4.31,-1.314,8.7],[4.6,-1.314,8.74],[4.84,-1.314,8.91],[5.12,-1.295,9.04],[5.41,-1.28,9.1],[5.72,-1.28,9.1],[6.01,-1.295,9.04],[6.31,-1.295,9.04],[6.62,-1.295,9.04],[6.92,-1.346,9.04]]},{"type":"stone_edging","at":[2.3,-1.572,16.54],"face":"n","pts":[[0,0,0],[-0.3,0.01,-0.04],[-0.61,0.019,-0.02],[-0.9,0.028,0.07],[-1.17,0.037,0.21],[-1.4,0.044,0.41],[-1.59,0.05,0.66],[-1.72,0.054,0.93],[-1.79,0,1.23],[-1.8,-0.048,1.54],[-1.8,-0.048,1.84],[-2.11,-0.048,1.84],[-2.4,0.008,1.76],[-2.7,0.149,1.69],[-2.99,0.202,1.59],[-3.25,0.227,1.43],[-3.5,0.252,1.26],[-3.71,0.285,1.04],[-3.9,0.321,0.8],[-4.08,0.358,0.55],[-4.2,0.4,0.27],[-4.3,0.444,-0.02],[-4.41,0.487,-0.31],[-4.46,0.532,-0.6],[-4.5,0.577,-0.91],[-4.53,0.623,-1.21],[-4.57,0.669,-1.52],[-4.58,0.715,-1.82],[-4.58,0.76,-2.13],[-4.58,0.806,-2.44],[-4.58,0.852,-2.74],[-4.58,0.898,-3.05],[-4.58,0.944,-3.36],[-4.58,0.99,-3.66],[-4.58,1.036,-3.97],[-4.58,1.082,-4.27],[-4.58,1.128,-4.58],[-4.58,1.174,-4.89],[-4.58,1.22,-5.19],[-4.58,1.266,-5.5]]},{"type":"stone_edging","at":[-7.56,-0.303,11.02],"face":"n","pts":[[0,0,0],[-0.24,-0.029,0.2],[-0.46,-0.062,0.41],[-0.66,-0.096,0.64],[-0.84,-0.134,0.89],[-1,-0.173,1.16],[-1.13,-0.215,1.43],[-1.25,-0.258,1.72],[-1.33,-0.302,2.01],[-1.39,-0.347,2.31],[-1.43,-0.393,2.62],[-1.44,-0.439,2.93],[-1.42,-0.485,3.24],[-1.38,-0.531,3.54],[-1.31,-0.576,3.84],[-1.21,-0.62,4.13],[-1.1,-0.663,4.42],[-0.95,-0.703,4.69],[-0.79,-0.742,4.95],[-0.6,-0.779,5.19],[-0.39,-0.813,5.42],[-0.16,-0.844,5.63],[0.08,-0.872,5.82],[0.34,-0.898,5.98],[0.61,-0.919,6.13],[0.89,-0.937,6.25],[1.18,-0.952,6.34],[1.48,-0.962,6.42],[1.79,-0.969,6.46],[2.1,-0.972,6.48],[2.4,-0.971,6.47],[2.71,-0.966,6.44],[3.01,-0.957,6.38],[3.31,-0.944,6.29],[3.59,-0.927,6.18],[3.87,-0.907,6.05],[4.14,-0.883,5.89]]},{"type":"stone_edging","at":[-3.18,-1.5,19.88],"face":"n","pts":[[0,0,0],[-0.11,0,0.17],[-0.16,0,0.37],[-0.14,0,0.58],[-0.05,0,0.76],[0.09,0,0.91],[0.27,0,1.01],[0.47,0,1.04],[0.67,0,1],[0.85,0,0.9],[1,0,0.75],[1.14,0,0.6],[1.28,0,0.45],[1.42,0,0.3],[1.55,0,0.14],[1.63,0,-0.05],[1.65,0,-0.26],[1.59,0,-0.45],[1.48,0,-0.63],[1.32,0,-0.75],[1.12,0,-0.81],[0.92,0,-0.81],[0.72,0,-0.74],[0.56,0,-0.61],[0.42,0,-0.46],[0.28,0,-0.3],[0.14,0,-0.15],[0,0,0]]},{"type":"stone_edging","at":[2.82,-1.572,20.2],"face":"n","pts":[[0,0,0],[0.05,0.072,0.3],[0.11,0.072,0.6],[0.18,0.072,0.89],[0.27,0.072,1.18],[0.37,0.071,1.47],[0.48,0.07,1.75],[0.6,0.062,2.02],[0.74,0.044,2.3],[0.88,-0.003,2.56],[1.04,-0.053,2.82],[1.21,-0.118,3.07],[1.38,-0.208,3.32],[1.57,-0.304,3.56],[1.77,-0.41,3.78],[1.98,-0.525,4.01],[2.19,-0.642,4.22],[2.42,-0.761,4.42],[2.65,-0.88,4.61],[2.89,-0.991,4.79],[3.14,-1.096,4.97],[3.4,-1.184,5.13],[3.66,-1.27,5.28],[3.93,-1.33,5.42],[4.2,-1.384,5.54],[4.48,-1.409,5.66],[4.77,-1.427,5.76],[5.06,-1.428,5.86],[5.35,-1.428,5.94],[5.64,-1.428,6],[5.94,-1.428,6.06],[6.24,-1.428,6.1],[6.54,-1.428,6.13],[6.85,-1.428,6.15],[7.15,-1.428,6.15],[7.45,-1.428,6.14],[7.75,-1.428,6.12],[8.05,-1.428,6.08],[8.35,-1.428,6.03],[8.65,-1.428,5.97],[8.94,-1.428,5.9],[9.23,-1.428,5.82],[9.52,-1.428,5.72],[9.8,-1.428,5.61],[10.08,-1.428,5.49]]},{"type":"path_light","at":[-1.95,-0.51,12.4],"face":"n"},{"type":"path_light","at":[-3.95,-0.69,13.6],"face":"n"},{"type":"path_light","at":[-1.9,-0.945,15.3],"face":"n"},{"type":"path_light","at":[-3.75,-1.133,16.55],"face":"n"},{"type":"path_light","at":[-0.75,-1.297,17.65],"face":"n"},{"type":"path_light","at":[0.2,-1.62,20],"face":"n"},{"type":"path_light","at":[1.75,-1.555,16.2],"face":"n"},{"type":"boulder","at":[-4.15,-0.39,11.6],"face":"n","s":0.5,"seed":3},{"type":"boulder","at":[-8,-0.45,12],"face":"e","s":0.55,"seed":4},{"type":"boulder","at":[-6.9,-1.125,16.5],"face":"s","s":0.5,"seed":5},{"type":"boulder","at":[0.45,-1.477,16.75],"face":"w","s":0.4,"seed":6},{"type":"boulder","at":[-0.2,-1.26,17.4],"face":"n","s":0.38,"seed":7},{"type":"boulder","at":[1,-1.531,16.35],"face":"e","s":0.35,"seed":8},{"type":"tractor","at":[35.25,-3,39.9],"face":"w"},{"type":"brush_mower","at":[37.75,-3,39.9],"face":"w"},{"type":"arcade_upright","at":[33,-3,36.63],"face":"s","theme":"dunk","off":true},{"type":"arcade_upright","at":[33.88,-3,36.8],"face":"s","theme":"hawk"},{"type":"arcade_upright","at":[34.8,-3,36.63],"face":"s","theme":"ninja"},{"type":"arcade_upright","at":[35.72,-3,36.95],"face":"s","theme":"raid","gun":true},{"type":"arcade_upright","at":[36.62,-3,36.66],"face":"s","theme":"golf","off":true},{"type":"rc_shelf","at":[31.47,-3,37.35],"face":"e","w":1.5},{"type":"kit_shelf","at":[31.44,-3,38.55],"face":"e"},{"type":"rc_stack","at":[32.2,-3,36.5],"face":"s"},{"type":"garage_cabinets","at":[38,-3,36.52],"face":"s","w":1.5},{"type":"cardboard_boxes","at":[37.95,-0.9,36.55],"face":"s","n":2},{"type":"garage_cabinets","at":[33.15,-3,43.48],"face":"n","w":2.3},{"type":"cardboard_boxes","at":[32.7,-0.9,43.5],"face":"n","n":4},{"type":"storage_totes","at":[33.75,-0.9,43.5],"face":"n","n":1,"cols":1},{"type":"workbench","at":[35.55,-3,43.46],"face":"n","w":2.2},{"type":"leaning_ladder","at":[34.05,-3,43],"face":"n"},{"type":"fuel_cans","at":[37.05,-3,43.35],"face":"n"},{"type":"storage_totes","at":[38.1,-3,43.52],"face":"n","n":3,"cols":2},{"type":"flag_board","at":[31.44,-3,41.55],"face":"e"},{"type":"hand_truck","at":[31.52,-3,43.35],"face":"e","load":2},{"type":"cardboard_boxes","at":[31.62,-3,42.55],"face":"e","n":4},{"type":"pool_floats","at":[32.75,-3,42.35],"face":"n"},{"type":"garden_hose","at":[33.4,-3,41.6],"face":"n","w":1.8},{"type":"arcade_upright","at":[38.4,-3,42.35],"face":"w","theme":"diner","off":true},{"type":"step_ladder","at":[38.5,-3,37.35],"face":"w"},{"type":"shop_light","at":[35,-3,38.2],"face":"n","w":3.4,"y":2.6},{"type":"shop_light","at":[35,-3,41.7],"face":"n","w":3.4,"y":2.6},{"type":"block","at":[38.9,-3.04,39.9],"face":"e","size":[3.7,0.045,0.34],"tex":"concrete","collide":false},{"type":"block","at":[31.1,-3.04,40],"face":"e","size":[1.9,0.045,0.34],"tex":"concrete","collide":false},{"type":"stone_edging","at":[18.2,-0.3,-2],"face":"n","pts":[[0,0,0],[0,0,-0.3],[0,0,-0.6],[0,0,-0.9],[0,0,-1.2],[0,0,-1.5],[0,0,-1.8],[0.19,0,-2.03],[0.35,0,-2.29],[0.46,0,-2.56],[0.53,0,-2.86],[0.55,0,-3.16],[0.51,0,-3.45],[0.43,0,-3.74],[0.29,0,-4.01],[0.12,0,-4.25],[-0.1,0,-4.46],[-0.35,0,-4.63],[-0.62,0,-4.75],[-0.92,0,-4.83],[-1.22,0,-4.85],[-1.51,0,-4.82],[-1.8,0,-4.74],[-2.08,0,-4.61],[-2.32,0,-4.44],[-2.54,0,-4.23],[-2.77,0,-4.11],[-3.06,0,-4.16],[-3.36,0,-4.21],[-3.66,0,-4.26],[-3.95,0,-4.31],[-4.25,0,-4.36],[-4.54,0,-4.41],[-4.84,0,-4.46],[-5.14,0,-4.51],[-5.43,0,-4.56],[-5.73,0,-4.61],[-6.03,0,-4.65],[-6.33,0,-4.68],[-6.63,0,-4.71],[-6.93,0,-4.74],[-7.23,0,-4.77],[-7.53,0,-4.79],[-7.83,0,-4.81],[-8.13,0,-4.83],[-8.43,0,-4.84],[-8.73,0,-4.86],[-9.03,0,-4.87],[-9.33,0,-4.89],[-9.63,0,-4.89],[-9.93,0,-4.9],[-10.23,0,-4.9],[-10.53,0,-4.9],[-10.83,0,-4.91],[-11.13,0,-4.91],[-11.43,0,-4.91],[-11.74,0,-4.91],[-12.04,0,-4.91],[-12.34,0,-4.91],[-12.64,0,-4.91],[-12.94,0,-4.9],[-13.24,0,-4.9],[-13.54,0,-4.9],[-13.84,0,-4.89],[-14.14,0,-4.88],[-14.44,0,-4.87],[-14.74,0,-4.86],[-15.04,0,-4.85],[-15.34,0,-4.84],[-15.65,0,-4.83],[-15.95,0,-4.81],[-16.25,0,-4.8],[-16.55,0,-4.78],[-16.85,0,-4.77],[-17.15,0,-4.75],[-17.45,0,-4.74],[-17.75,0,-4.73],[-18.05,0,-4.71],[-18.35,0.017,-4.7],[-18.65,0.062,-4.68],[-18.95,0.119,-4.66]]},{"type":"stone_edging","at":[-0.75,-0.148,-5.16],"face":"n","pts":[[0,0,0],[0.3,-0.046,-0.02],[0.61,-0.111,-0.03],[0.91,-0.144,-0.05],[1.22,-0.151,-0.06],[1.52,-0.152,-0.08],[1.83,-0.152,-0.09],[2.13,-0.152,-0.11],[2.43,-0.152,-0.12],[2.74,-0.152,-0.14],[3.04,-0.152,-0.15],[3.35,-0.152,-0.17],[3.65,-0.152,-0.18],[3.96,-0.152,-0.19],[4.26,-0.152,-0.2],[4.56,-0.152,-0.22],[4.87,-0.152,-0.23],[5.17,-0.152,-0.23],[5.48,-0.152,-0.24],[5.78,-0.152,-0.24],[6.09,-0.152,-0.24],[6.39,-0.152,-0.25],[6.7,-0.152,-0.25],[7,-0.152,-0.25],[7.31,-0.152,-0.25],[7.61,-0.152,-0.25],[7.91,-0.152,-0.25],[8.22,-0.152,-0.25],[8.52,-0.152,-0.24],[8.83,-0.152,-0.24],[9.13,-0.152,-0.23],[9.44,-0.152,-0.23],[9.74,-0.152,-0.22],[10.05,-0.152,-0.2],[10.35,-0.152,-0.19],[10.66,-0.152,-0.18],[10.96,-0.152,-0.16],[11.26,-0.152,-0.14],[11.57,-0.152,-0.11],[11.87,-0.152,-0.09],[12.17,-0.152,-0.06],[12.48,-0.152,-0.03],[12.78,-0.152,0],[13.08,-0.152,0.04],[13.38,-0.152,0.1],[13.68,-0.152,0.15],[13.98,-0.152,0.2],[14.28,-0.152,0.25],[14.58,-0.152,0.3],[14.88,-0.152,0.35],[15.18,-0.152,0.41],[15.48,-0.152,0.46],[15.78,-0.152,0.5],[16.08,-0.152,0.56],[16.19,-0.152,0.85],[16.35,-0.152,1.11],[16.55,-0.152,1.33],[16.55,-0.152,1.64],[16.55,-0.152,1.94],[16.55,-0.152,2.25],[16.55,-0.152,2.55],[16.55,-0.152,2.86],[16.55,-0.152,3.16]]},{"type":"stone_edging","at":[28.05,-1.308,2.78],"face":"n","pts":[[0,0,0],[0.19,-0.161,0.23],[0.41,-0.299,0.43],[0.67,-0.39,0.59],[0.95,-0.444,0.7],[1.24,-0.441,0.76],[1.54,-0.396,0.77],[1.84,-0.313,0.73],[2.13,-0.194,0.63],[2.39,-0.055,0.49],[2.63,0.1,0.31],[2.83,0.257,0.09],[3,0.405,-0.16],[3.11,0.545,-0.44],[3.18,0.672,-0.73],[3.21,0.781,-1.03],[3.22,0.87,-1.33],[3.23,0.937,-1.63],[3.24,0.981,-1.93],[3.25,1.004,-2.23],[3.25,1.008,-2.53],[3.26,1.008,-2.83],[3.23,1.008,-3.13],[3.21,1.008,-3.43],[3.17,1.008,-3.73],[3.09,1.008,-4.02],[3.02,1.008,-4.31],[2.92,1.008,-4.59],[2.79,1.008,-4.86],[2.66,1.008,-5.13],[2.5,1.008,-5.39],[2.32,1.008,-5.62],[2.13,1.008,-5.86],[1.91,1.008,-6.07],[1.67,1.008,-6.24],[1.41,1.008,-6.39],[1.14,1.008,-6.53],[0.86,1.008,-6.62],[0.56,1.008,-6.67],[0.26,1.008,-6.7],[-0.04,1.008,-6.71],[-0.34,1.008,-6.67],[-0.63,1.008,-6.59],[-0.91,1.008,-6.5],[-1.19,1.008,-6.39],[-1.45,1.008,-6.24],[-1.71,1.008,-6.09],[-1.98,1.008,-5.95],[-2.24,1.008,-5.81],[-2.52,1.008,-5.69],[-2.79,1.008,-5.57],[-3.08,1.008,-5.48],[-3.38,1.008,-5.48],[-3.68,1.008,-5.48],[-3.98,1.008,-5.48],[-4.28,1.008,-5.48],[-4.58,1.008,-5.48],[-4.88,1.008,-5.48],[-5.17,1.008,-5.53],[-5.45,1.008,-5.65],[-5.72,1.008,-5.77],[-5.99,1.008,-5.9],[-6.25,1.008,-6.05],[-6.51,1.008,-6.21],[-6.75,1.008,-6.39],[-6.99,1.008,-6.57],[-7.23,1.008,-6.75],[-7.47,1.008,-6.93],[-7.73,1.008,-7.08],[-8.02,1.008,-7.17],[-8.31,1.008,-7.22],[-8.61,1.008,-7.22],[-8.91,1.008,-7.17],[-9.19,1.008,-7.07],[-9.45,1.008,-6.92]]},{"type":"stone_edging","at":[3.62,-0.3,-5.25],"face":"n","pts":[[0,0,0],[-0.23,0,0.21],[-0.41,0,0.46],[-0.52,0,0.74],[-0.57,0,1.04],[-0.55,0,1.35],[-0.46,0,1.64],[-0.3,0.063,1.91],[-0.09,0.141,2.13],[0.16,0.087,2.3]]},{"type":"stone_edging","at":[25.6,-0.3,-10.6],"face":"n","pts":[[0,0,0],[-0.02,0,-0.31],[-0.09,0,-0.6],[-0.21,0,-0.89],[-0.36,0,-1.15],[-0.56,0,-1.39],[-0.79,0,-1.59],[-1.05,0,-1.76],[-1.32,0,-1.88],[-1.62,0,-1.96],[-1.92,0,-2],[-2.23,0,-1.99],[-2.53,0,-1.93],[-2.82,0,-1.82],[-3.09,0,-1.68],[-3.33,0,-1.49],[-3.54,0,-1.27],[-3.72,0,-1.02],[-3.85,0,-0.75],[-3.95,0,-0.46],[-3.99,0,-0.15],[-3.99,0,0.15],[-3.95,0,0.46],[-3.85,0,0.75],[-3.72,0,1.02],[-3.54,0,1.27],[-3.33,0,1.49],[-3.09,0,1.68],[-2.82,0,1.82],[-2.53,0,1.93],[-2.23,0,1.99],[-1.92,0,2],[-1.62,0,1.96],[-1.32,0,1.88],[-1.05,0,1.76],[-0.79,0,1.59],[-0.56,0,1.39],[-0.36,0,1.15],[-0.21,0,0.89],[-0.09,0,0.6],[-0.02,0,0.31],[0,0,0]]},{"type":"path_light","at":[5,-0.3,-5],"face":"n"},{"type":"path_light","at":[8,-0.3,-5],"face":"n"},{"type":"path_light","at":[11.2,-0.3,-4.9],"face":"n"},{"type":"path_light","at":[14.3,-0.3,-4.35],"face":"n"},{"type":"path_light","at":[15.35,-0.3,-2.6],"face":"n"},{"type":"path_light","at":[18.65,-0.3,-2.7],"face":"n"},{"type":"path_light","at":[19.6,-0.3,-4],"face":"n"},{"type":"path_light","at":[22,-0.3,-2.55],"face":"n"},{"type":"path_light","at":[25,-0.3,-2],"face":"n"},{"type":"path_light","at":[28,-0.3,-3.8],"face":"n"},{"type":"path_light","at":[30.7,-0.3,-0.6],"face":"n"},{"type":"flagpole","at":[23.6,-0.3,-10.6],"face":"n","h":8.5},{"type":"boulder","at":[12.6,-0.3,-3.9],"face":"n","s":0.5,"seed":11},{"type":"boulder","at":[4,-0.3,-4.3],"face":"e","s":0.45,"seed":12},{"type":"boulder","at":[20.6,-0.3,-2.9],"face":"s","s":0.45,"seed":13},{"type":"boulder","at":[27,-0.3,-3],"face":"w","s":0.55,"seed":14},{"type":"boulder","at":[29.9,-0.342,0.9],"face":"n","s":0.5,"seed":15},{"type":"boulder","at":[24.4,-0.3,-10.1],"face":"e","s":0.45,"seed":16},{"type":"pergola","at":[10.6,-3,23.2],"w":4.8,"d":5,"h":2.6},{"type":"pergola","at":[27.3,-3,24.3],"w":6,"d":5,"h":2.6},{"type":"coffee_table","at":[10.6,-3,23.2],"w":1.2,"d":0.7},{"type":"outdoor_sofa","at":[9.15,-3,22.8],"face":"e","w":0.95},{"type":"outdoor_sofa","at":[10.6,-3,24.75],"face":"n","w":2.4},{"type":"outdoor_sofa","at":[12.05,-3,22.8],"face":"w","w":0.95},{"type":"outdoor_sofa","at":[29.4,-3,24.1],"face":"w","w":0.95},{"type":"outdoor_sofa","at":[25.2,-3,24.1],"face":"e","w":0.95},{"type":"coffee_table","at":[27.3,-3,24.5],"w":1.2,"d":0.7},{"type":"outdoor_sofa","at":[27.3,-3,26],"face":"n","w":2.4},{"type":"armchair","at":[20,0,12.25],"face":"se","tex":"fabric_grey"},{"type":"armchair","at":[18.4,0,12.15],"face":"n","tex":"fabric_grey"},{"type":"coffee_table","at":[17.2,0,11.9],"w":0.6,"d":0.6},{"type":"kitchen_run","at":[11.12,0,7.7],"face":"e","w":4.4,"cooktop":true},{"type":"fridge","at":[14.3,0,13.1],"face":"n"},{"type":"pantry","at":[14.25,0,6],"face":"s","w":1},{"type":"island","at":[13.3,0,8.45],"face":"w","w":3,"d":1},{"type":"solid","at":[14.2,0,8.45],"size":[0.8,1,3]},{"type":"barstool","at":[14.45,0,9.55],"face":"w"},{"type":"barstool","at":[14.45,0,8.8],"face":"w"},{"type":"barstool","at":[14.45,0,8.05],"face":"w"},{"type":"barstool","at":[14.45,0,7.3],"face":"w"},{"type":"sofa","at":[17.2,0,10.4],"face":"e"},{"type":"ottoman","at":[18.3,0,10.8],"face":"e"},{"type":"tv","at":[21.4,0.5,13.2],"face":"nw"},{"type":"dining_chair","at":[12.6,0,11.3],"face":"s"},{"type":"dining_chair","at":[11.7,0,11.3],"face":"s"},{"type":"dining_chair","at":[10.8,0,11.3],"face":"s"},{"type":"dining_chair","at":[10.05,0,12.2],"face":"e"},{"type":"table","at":[11.7,0,12.2],"face":"n","w":2.4,"d":1.1,"top":"wall_dark","leg":"wall_dark"},{"type":"dining_chair","at":[13.35,0,12.2],"face":"w"},{"type":"dining_chair","at":[12.6,0,13.1],"face":"n"},{"type":"dining_chair","at":[11.7,0,13.1],"face":"n"},{"type":"dining_chair","at":[10.8,0,13.1],"face":"n"},{"type":"rug","at":[18.4,0,10.7],"face":"n","w":4.5,"d":4.5,"tex":"rug_floral","tile":true},{"type":"armchair","at":[15.4,-3,6.5],"face":"n"},{"type":"armchair","at":[11.7,-3,6.5],"face":"n"},{"type":"projector_screen","at":[13.55,-3,0.255],"face":"s","w":3.4,"y":0.55},{"type":"projector","at":[13.55,-3,4.3],"face":"n","y":2.15,"ceil":2.7},{"type":"movie_poster","at":[10.765,-3,5.85],"face":"e","film":"hooves","y":0.95},{"type":"movie_poster","at":[10.765,-3,4.4],"face":"e","film":"pulp","y":0.95},{"type":"movie_poster","at":[10.765,-3,2.95],"face":"e","film":"mile","y":0.95},{"type":"movie_poster","at":[10.765,-3,1.5],"face":"e","film":"pool","y":0.95},{"type":"small_art","at":[16.335,-3,1.05],"face":"w","w":0.34,"h":0.34,"y":1.3,"art":"moon"},{"type":"small_art","at":[16.335,-3,1.6],"face":"w","w":0.3,"h":0.4,"y":1.62,"art":"leaf","frame":"wood_light"},{"type":"small_art","at":[16.335,-3,2.25],"face":"w","w":0.46,"h":0.36,"y":1.35,"art":"hills","frame":"wood_espresso"},{"type":"small_art","at":[16.335,-3,2.95],"face":"w","w":0.32,"h":0.32,"y":1.65,"art":"waves","frame":"trim_white"},{"type":"small_art","at":[16.335,-3,2.9],"face":"w","w":0.36,"h":0.42,"y":1.13,"art":"vase","frame":"wood_light"},{"type":"small_art","at":[16.335,-3,3.6],"face":"w","w":0.36,"h":0.36,"y":1.4,"art":"sun"},{"type":"small_art","at":[16.335,-3,4.2],"face":"w","w":0.3,"h":0.3,"y":1.68,"art":"blocks","frame":"wood_espresso"},{"type":"small_art","at":[16.335,-3,4.25],"face":"w","w":0.32,"h":0.42,"y":1.15,"art":"bull"},{"type":"small_art","at":[16.335,-3,4.9],"face":"w","w":0.44,"h":0.34,"y":1.38,"art":"waves","frame":"wood_light"},{"type":"small_art","at":[16.335,-3,5.55],"face":"w","w":0.3,"h":0.38,"y":1.62,"art":"moon","frame":"wood_espresso"},{"type":"small_art","at":[16.335,-3,5.5],"face":"w","w":0.32,"h":0.32,"y":1.14,"art":"leaf","frame":"trim_white"},{"type":"block","at":[23.4,-3,5.9],"face":"n","size":[0.13,0.035,0.13],"y":2.665,"tex":"trim_white","collide":false},{"type":"heavy_bag","at":[22.52,-3,7.2],"face":"e"},{"type":"barbell_post","at":[23.08,-3,7.06],"face":"w"},{"type":"floor_fan","at":[22.24,-3,7.2],"face":"e"},{"type":"gym_duffel","at":[22.72,-3,7.27],"face":"n"},{"type":"wheeled_bag","at":[23.85,-3,7.12],"face":"n"},{"type":"leaning_cardboard","at":[24.5,-3,7.43],"face":"n"},{"type":"cross_trainer","at":[26.65,-3,6.85],"face":"w"},{"type":"dial_dumbbells","at":[22.34,-3,5.76],"face":"e"},{"type":"wrapped_box","at":[22.42,-3,5.27],"face":"e"},{"type":"gym_shelves","at":[22.22,-3,4.56],"face":"e"},{"type":"rowing_machine","at":[24.05,-3,4.5],"face":"w"},{"type":"exercise_mats","at":[23.5,-3,5.45],"face":"s"},{"type":"door_casing","at":[22.06,-3,6.55],"face":"e"},{"type":"wall_plate","at":[22.06,-3,5.86],"face":"e"},{"type":"wall_plate","at":[23.35,-3,7.44],"face":"n","kind":"sockets","y":0.35},{"type":"wall_plate","at":[23.55,-3,7.44],"face":"n","kind":"sockets","y":0.35,"gang":1},{"type":"baseboard","at":[22.06,-3,5.035],"face":"e","w":1.95},{"type":"baseboard","at":[22.06,-3,7.27],"face":"e","w":0.34},{"type":"baseboard","at":[24.9,-3,7.44],"face":"n","w":5.68},{"type":"baseboard","at":[24.9,-3,4.06],"face":"s","w":5.68},{"type":"baseboard","at":[27.74,-3,5.75],"face":"w","w":3.34},{"type":"steel_shelves","at":[9.6,-3,13.5],"face":"n","w":1.8},{"type":"rug","at":[5,-3,11.75],"face":"n","w":4.6,"d":2.5,"tex":"rug_honeycomb","tile":true},{"type":"plank_wall","at":[0.25,-3,11.2],"face":"e","w":2,"h":2.7},{"type":"clock_tv","at":[0.25,-3,13.6],"face":"e","w":1.05,"h":0.62,"y":1.52},{"type":"office_printer","at":[0.5,-3,13.45],"face":"e"},{"type":"window_casing","at":[1.8,-3,14.75],"face":"n","w":1.6,"h":1.2,"y":0.9},{"type":"printer_bench","at":[1.65,-3,14.46],"face":"n","w":2.1,"n":3},{"type":"small_sofa","at":[5.3,-3,14.05],"face":"nw"},{"type":"small_sofa","at":[3.72,-3,14.08],"face":"ne"},{"type":"bass_guitar","at":[4.44,-3,14.35],"face":"ne"},{"type":"bass_guitar","at":[4.76,-3,14.37],"face":"nw","color":"cream"},{"type":"bass_guitar","at":[6.3,-3,13.47],"face":"n","color":"black"},{"type":"bass_guitar","at":[6.8,-3,13.47],"face":"n","color":"red"},{"type":"block","at":[2.86,-3,14.7],"face":"n","size":[0.28,1.5,0.04],"tex":"fabric_white","collide":false},{"type":"stream_desk","at":[4.7,-3,12.35],"face":"n","w":1.5,"d":0.85},{"type":"office_chair","at":[5,-3,11.35],"face":"sw"},{"type":"light_rig","at":[3.75,-3,12.75],"face":"n"},{"type":"softbox","at":[2.95,-3,12.35],"face":"nw","h":1.55},{"type":"frame_shelf","at":[1.6,-3,10.44],"face":"s"},{"type":"pc_desk","at":[1.35,-3,12.35],"face":"n","w":1.4,"monitors":2},{"type":"office_chair","at":[1.4,-3,11.45],"face":"s","tex":"leather_tan"},{"type":"sea_claw","at":[7.4,-3,10.58],"face":"e"},{"type":"block","at":[7.55,-3,11.25],"face":"e","size":[0.36,0.3,0.34],"tex":"trim_white"},{"type":"block","at":[3.15,-3,13.475],"face":"n","size":[5.8,0.3,2.55],"y":2.4,"tex":"ceiling"},{"type":"block","at":[7.25,-3,12.975],"face":"n","size":[2.4,0.3,1.55],"y":2.4,"tex":"ceiling"},{"type":"downlight","at":[6.3,-3,11.2],"face":"n"},{"type":"downlight","at":[3.8,-3,11.2],"face":"n"},{"type":"downlight","at":[1.3,-3,11.2],"face":"n"},{"type":"downlight","at":[3,-3,13.5],"face":"n","y":2.4},{"type":"block","at":[1,-3,10.7],"face":"n","size":[0.3,0.02,0.14],"y":2.68,"tex":"trim_white","collide":false},{"type":"radio","at":[11.769,2.99,11.407],"face":"e"},{"type":"rug","at":[17,0,1.8],"face":"n"},{"type":"cat_tree","at":[15.6,0,13.3],"face":"n"},{"type":"cat_tree","at":[14.4,3,8.5],"face":"n"},{"type":"rc_shelf","at":[5.5,-3,-2.39],"face":"s","w":1.5},{"type":"rc_stack","at":[6.95,-3,-2.4],"face":"s"},{"type":"rc_stack","at":[7.78,-3,-2.36],"face":"s","boxes":[[0.72,0.46,0.5],[0.6,0.36,0.42]]},{"type":"cardboard_boxes","at":[8.85,-3,-2.42],"face":"s","n":3},{"type":"neon_sign","at":[7,-3,-2.68],"face":"s","y":1.8,"w":1.7},{"type":"movie_poster","at":[8.75,-3,-2.62],"face":"s","film":"mile","y":1.15},{"type":"rc_parts","at":[6.25,-3,5.55],"face":"n"},{"type":"rc_truck","at":[7.35,-3,5.75],"face":"ne","paint":3,"y":0.76,"s":1.3},{"type":"rc_stack","at":[8.12,-2.24,5.6],"face":"n","boxes":[[0.42,0.26,0.3]]},{"type":"arcade_stool","at":[6.3,-3,4.75],"face":"n","theme":"b"},{"type":"arcade_stool","at":[7.75,-3,6.5],"face":"ne","theme":"d"},{"type":"arcade_stool","at":[4.5,-3,0.7],"face":"ne","theme":"b"},{"type":"arcade_stool","at":[4.45,-3,3.1],"face":"n","theme":"a"},{"type":"arcade_stool","at":[4.75,-3,6.55],"face":"nw","theme":"d"},{"type":"arcade_stool","at":[9.35,-3,1.7],"face":"n","theme":"c"},{"type":"arcade_stool","at":[9.2,-3,-1.6],"face":"ne","theme":"b"},{"type":"plush_bin","at":[10.32,-3,6.55],"face":"w"},{"type":"popcorn_machine","at":[8,-3,9.62],"face":"n"},{"type":"bins","at":[3.62,-3,9.55],"face":"e","n":2},{"type":"rc_ramp","at":[7.35,-3,1.6],"face":"n"},{"type":"rc_truck","at":[7,-3,0.15],"face":"s","paint":0},{"type":"rc_truck","at":[5.9,-3,2.35],"face":"ne","paint":1}],"sprites":[{"name":"shrub","at":[3.7,-0.3,-3.49],"scale":0.787},{"name":"shrub","at":[4.56,-0.3,-3.46],"scale":0.819},{"name":"shrub","at":[5.42,-0.3,-3.47],"scale":0.816},{"name":"shrub","at":[6.28,-0.3,-3.56],"scale":0.601},{"name":"shrub","at":[7.14,-0.3,-3.45],"scale":0.626},{"name":"shrub","at":[8,-0.3,-3.45],"scale":0.555},{"name":"shrub","at":[8.86,-0.3,-3.5],"scale":0.706},{"name":"shrub","at":[9.72,-0.3,-3.49],"scale":0.759},{"name":"shrub","at":[10.58,-0.3,-3.56],"scale":0.701},{"name":"shrub","at":[11.6,-0.3,-0.65],"scale":0.683},{"name":"shrub","at":[12.5,-0.3,-0.59],"scale":0.58},{"name":"shrub","at":[13.4,-0.3,-0.58],"scale":0.577},{"name":"shrub","at":[14.3,-0.3,-0.61],"scale":0.575},{"name":"shrub","at":[19.4,-0.3,-0.71],"scale":0.655},{"name":"shrub","at":[20.2,-0.3,-0.68],"scale":0.568},{"name":"shrub","at":[21,-0.3,-0.59],"scale":0.655},{"name":"shrub","at":[21.8,-0.3,-0.68],"scale":0.667},{"name":"shrub","at":[22.6,-0.3,-0.65],"scale":0.629},{"name":"shrub","at":[23.9,-0.3,0.31],"scale":0.863},{"name":"shrub","at":[24.8,-0.3,0.37],"scale":0.868},{"name":"shrub","at":[25.7,-0.3,0.4],"scale":0.753},{"name":"shrub","at":[26.6,-0.3,0.33],"scale":0.73},{"name":"shrub","at":[27.4,-0.3,0.31],"scale":0.713},{"name":"shrub","at":[11.55,-0.3,-2.5],"scale":0.676},{"name":"shrub","at":[11.55,-0.3,-1.6],"scale":0.723},{"name":"shrub_flower","at":[4.3,-0.3,-4.57],"scale":0.609},{"name":"grass_ornamental","at":[5.7,-0.3,-4.49],"scale":0.562},{"name":"shrub_flower","at":[7.1,-0.3,-4.37],"scale":0.583},{"name":"grass_ornamental","at":[8.6,-0.3,-4.49],"scale":0.583},{"name":"shrub_flower","at":[9.9,-0.3,-4.4],"scale":0.529},{"name":"grass_ornamental","at":[11.6,-0.3,-4.34],"scale":0.525},{"name":"grass_ornamental","at":[12.6,-0.3,-1.7],"scale":0.618},{"name":"shrub_flower","at":[13.7,-0.3,-1.9],"scale":0.63},{"name":"shrub","at":[14.7,-0.3,-1.4],"scale":0.524},{"name":"grass_ornamental","at":[12.4,-0.3,-2.9],"scale":0.623},{"name":"shrub_flower","at":[13.6,-0.3,-3.2],"scale":0.569},{"name":"shrub","at":[14.7,-0.3,-3.1],"scale":0.596},{"name":"shrub_flower","at":[19.5,-0.3,-1.7],"scale":0.541},{"name":"grass_ornamental","at":[20.6,-0.3,-1.8],"scale":0.546},{"name":"shrub","at":[21.8,-0.3,-1.5],"scale":0.564},{"name":"shrub_flower","at":[23.2,-0.3,-1.1],"scale":0.666},{"name":"grass_ornamental","at":[24.4,-0.3,-0.9],"scale":0.566},{"name":"shrub","at":[25.6,-0.3,-1],"scale":0.64},{"name":"shrub_flower","at":[26.6,-0.3,-1.9],"scale":0.663},{"name":"grass_ornamental","at":[27.4,-0.3,-0.9],"scale":0.664},{"name":"grass_ornamental","at":[18.95,-0.3,-3.4],"scale":0.829},{"name":"grass_ornamental","at":[19.8,-0.3,-3.3],"scale":0.636},{"name":"grass_ornamental","at":[15.1,-0.3,-3.75],"scale":0.812},{"name":"grass_ornamental","at":[14.4,-0.3,-3.75],"scale":0.642},{"name":"tree_maple","at":[28.7,-0.3,-2],"solid":0.2,"scale":0.406},{"name":"shrub","at":[27.5,-0.3,-2.6],"scale":0.703},{"name":"grass_ornamental","at":[28.9,-0.3,-3.5],"scale":0.71},{"name":"shrub","at":[29.9,-0.3,-2.7],"scale":0.719},{"name":"shrub_flower","at":[30.4,-0.3,-1.5],"scale":0.599},{"name":"shrub","at":[29.3,-0.3,-0.5],"scale":0.731},{"name":"grass_ornamental","at":[30.5,-0.3,0.4],"scale":0.607},{"name":"shrub","at":[29,-0.492,1.4],"scale":0.643},{"name":"shrub_flower","at":[29.9,-0.83,2.2],"scale":0.683},{"name":"grass_ornamental","at":[22.7,-0.3,-10.9],"scale":0.463},{"name":"grass_ornamental","at":[23.4,-0.3,-11.6],"scale":0.409},{"name":"grass_ornamental","at":[24.6,-0.3,-11.3],"scale":0.463},{"name":"shrub","at":[-2.45,-1.5,19.95],"scale":0.62},{"name":"shrub_flower","at":[-2.85,-1.5,20.45],"scale":0.5},{"name":"grass_ornamental","at":[-2,-1.5,19.5],"scale":0.45},{"name":"shrub","at":[-0.52,-0.383,11.55],"scale":0.684},{"name":"shrub","at":[-0.52,-0.491,12.27],"scale":0.752},{"name":"shrub","at":[-0.52,-0.599,12.99],"scale":0.745},{"name":"shrub","at":[-0.52,-0.707,13.71],"scale":0.724},{"name":"shrub","at":[-0.52,-0.814,14.43],"scale":0.69},{"name":"shrub","at":[-0.52,-0.922,15.15],"scale":0.765},{"name":"shrub","at":[-0.52,-1.031,15.87],"scale":0.767},{"name":"shrub","at":[-0.52,-1.139,16.59],"scale":0.729},{"name":"shrub_flower","at":[-1.3,-0.39,11.6],"scale":0.627},{"name":"grass_ornamental","at":[-1.3,-0.562,12.75],"scale":0.597},{"name":"shrub_flower","at":[-1.3,-0.735,13.9],"scale":0.571},{"name":"grass_ornamental","at":[-1.3,-0.907,15.05],"scale":0.612},{"name":"shrub_flower","at":[-1.3,-1.072,16.15],"scale":0.636},{"name":"weeds","at":[-1.85,-0.45,12],"scale":0.578},{"name":"weeds","at":[-1.85,-0.615,13.1],"scale":0.659},{"name":"weeds","at":[-1.85,-0.795,14.3],"scale":0.596},{"name":"weeds","at":[-1.85,-0.99,15.6],"scale":0.596},{"name":"grass_ornamental","at":[-1.5,-1.185,16.9],"scale":0.51},{"name":"grass_ornamental","at":[-0.85,-1.23,17.2],"scale":0.605},{"name":"shrub","at":[-5.91,-1.171,16.81],"scale":0.863},{"name":"shrub","at":[-7.01,-1.106,16.37],"scale":0.884},{"name":"shrub","at":[-7.85,-0.982,15.55],"scale":0.845},{"name":"shrub","at":[-8.3,-0.819,14.46],"scale":0.759},{"name":"shrub","at":[-8.29,-0.643,13.29],"scale":0.803},{"name":"shrub","at":[-7.82,-0.481,12.21],"scale":0.828},{"name":"shrub","at":[-6.96,-0.36,11.4],"scale":0.771},{"name":"shrub","at":[-5.86,-0.375,11.5],"scale":0.895},{"name":"shrub","at":[-4.69,-0.375,11.5],"scale":0.809},{"name":"grass_ornamental","at":[-5.02,-1.003,15.69],"scale":0.607},{"name":"shrub_flower","at":[-6.04,-1,15.67],"scale":0.683},{"name":"grass_ornamental","at":[-6.9,-0.917,15.11],"scale":0.603},{"name":"shrub_flower","at":[-7.33,-0.778,14.19],"scale":0.696},{"name":"grass_ornamental","at":[-7.2,-0.627,13.18],"scale":0.641},{"name":"shrub_flower","at":[-6.56,-0.508,12.38],"scale":0.652},{"name":"grass_ornamental","at":[-5.6,-0.458,12.05],"scale":0.628},{"name":"shrub_flower","at":[-4.6,-0.492,12.28],"scale":0.645},{"name":"tree_maple","at":[-5.6,-0.69,13.6],"solid":0.2,"scale":0.42},{"name":"grass_ornamental","at":[-4.4,-0.6,13],"scale":0.537},{"name":"grass_ornamental","at":[-4.35,-0.84,14.6],"scale":0.624},{"name":"grass_ornamental","at":[-4.7,-1.005,15.7],"scale":0.558},{"name":"weeds","at":[-4.95,-0.495,12.3],"scale":0.636},{"name":"weeds","at":[-4.6,-1.14,16.6],"scale":0.575},{"name":"weeds","at":[-5,-0.885,14.9],"scale":0.657},{"name":"shrub_flower","at":[0.6,-1.861,15.75],"scale":0.615},{"name":"shrub","at":[2.65,-1.894,15.75],"scale":0.652},{"name":"grass_ornamental","at":[1.6,-1.615,15.95],"scale":0.471},{"name":"shrub","at":[0.1,-1.203,16.5],"scale":0.503},{"name":"shrub","at":[28.5,-3,16.75],"scale":0.85},{"name":"shrub_flower","at":[29.6,-3,16.7],"scale":0.8},{"name":"grass_ornamental","at":[30.45,-3,16.6],"scale":0.7},{"name":"shrub","at":[30.4,-3,15.4],"scale":0.8},{"name":"shrub","at":[7.2,-2.32,17.5],"scale":0.854},{"name":"shrub","at":[8,-2.54,17.35],"scale":0.698},{"name":"shrub_flower","at":[6,-2.067,17.45],"scale":0.736},{"name":"shrub","at":[5.6,-2.033,16.3],"scale":0.673},{"name":"weeds","at":[8.8,-2.759,17.6],"scale":0.711},{"name":"shrub","at":[4.2,-1.652,21.4],"scale":0.923},{"name":"shrub_flower","at":[5.4,-2.197,21.5],"scale":0.804},{"name":"shrub_flower","at":[6.7,-2.814,21.4],"scale":0.883},{"name":"shrub","at":[4.9,-1.98,22.9],"scale":0.882},{"name":"shrub","at":[6.2,-2.667,24],"scale":0.776},{"name":"shrub_flower","at":[7,-2.922,23.2],"scale":0.74},{"name":"shrub","at":[7.3,-2.976,25],"scale":0.709},{"name":"grass_ornamental","at":[3.6,-1.519,21],"scale":0.652},{"name":"grass_ornamental","at":[3.7,-1.545,22.3],"scale":0.748},{"name":"grass_ornamental","at":[4.5,-1.917,23.8],"scale":0.831},{"name":"grass_ornamental","at":[5.6,-2.5,24.8],"scale":0.694},{"name":"grass_ornamental","at":[6,-2.518,22.5],"scale":0.726},{"name":"grass_ornamental","at":[7,-2.917,22.2],"scale":0.575},{"name":"grass_ornamental","at":[3.2,-1.501,20.6],"scale":0.62},{"name":"grass_ornamental","at":[6.8,-2.904,25.3],"scale":0.664},{"name":"weeds","at":[5,-1.987,21.9],"scale":0.71},{"name":"weeds","at":[6.9,-2.906,24.3],"scale":0.631},{"name":"plant_tree_pot","at":[20.95,-3,14.6],"solid":0.2,"scale":0.9},{"name":"plant_floor","at":[16.75,-3,14.55],"solid":0.2,"scale":0.95},{"name":"tree_oak","at":[-24,null,-18],"solid":0.35,"scale":1.11},{"name":"tree_oak","at":[-28,null,4],"solid":0.35,"scale":1.144},{"name":"tree_maple","at":[-18,null,30],"solid":0.35,"scale":1.044},{"name":"tree_oak","at":[-30,null,48],"solid":0.35,"scale":1.231},{"name":"tree_oak","at":[-8,null,52],"solid":0.35,"scale":1.142},{"name":"tree_oak","at":[12,null,58],"solid":0.35,"scale":0.982},{"name":"tree_maple","at":[30,null,62],"solid":0.35,"scale":1.078},{"name":"tree_oak","at":[52,null,58],"solid":0.35,"scale":1.09},{"name":"tree_oak","at":[70,null,40],"solid":0.35,"scale":0.948},{"name":"tree_maple","at":[74,null,14],"solid":0.35,"scale":1.085},{"name":"tree_oak","at":[66,null,-8],"solid":0.35,"scale":0.967},{"name":"tree_maple","at":[48,null,-30],"solid":0.35,"scale":0.925},{"name":"tree_maple","at":[-10,null,-38],"solid":0.35,"scale":0.856},{"name":"tree_oak","at":[60,null,30],"solid":0.35,"scale":0.925},{"name":"tree_maple","at":[-16,null,12],"solid":0.35,"scale":1.078},{"name":"tree_oak","at":[36,null,52],"solid":0.35,"scale":0.89},{"name":"tree_oak","at":[80,null,60],"solid":0.35,"scale":0.874},{"name":"tree_oak","at":[-34,null,22],"solid":0.35,"scale":1.208},{"name":"plant_floor","at":[24.5,-3,17.2]},{"name":"plant_prayer","at":[25.5,-3,17.1]},{"name":"plant_tree_pot","at":[23.200000000000003,-3,17.6]},{"name":"plant_prayer","at":[24.8,-3,17.900000000000002]}],"spawns":[{"npc":"tim_pool","at":[19,-3,28],"chance":100},{"npc":"shepherd","at":[14.2,-3,16.6],"chance":100},{"npc":"bull","at":[25,-3,21.5],"chance":100},{"npc":"bull","at":[1.9,-1.6,18.7],"chance":100},{"npc":"bull","at":[21.4,0,11.7],"chance":100},{"npc":"bull","at":[8.9,0,0.1],"chance":100},{"npc":"bull","at":[17,-3,9.9],"chance":100},{"npc":"heather","at":[26.4,0,8.8],"chance":100,"yaw":3.142},{"npc":"bull","at":[6.9,-3,-1],"chance":100},{"npc":"bull","at":[6.4,3.2,2.4],"chance":100},{"npc":"cat","at":[13.5,3,8.4],"chance":100,"yaw":2.094},{"npc":"cat","at":[10.9,3,7],"chance":100},{"npc":"cat","at":[14.3,0,12],"chance":100},{"npc":"german_shepherd","at":[12.4,-3,9.3],"chance":100},{"npc":"german_shepherd","at":[20.1,0,7.2],"chance":100},{"npc":"bull","at":[24.8,0,17.3],"chance":100},{"npc":"bull","at":[35.2,-3,42],"chance":100},{"npc":"bull","at":[2.3000000000000003,-3,11.5],"chance":100},{"npc":"bull","at":[14,0,17.2],"chance":100},{"npc":"bull","at":[13.200000000000001,-3,27.1],"chance":100}],"site":{"ground":[{"name":"Road centre line","shape":"rect","rect":[-60,-61.75,110,-61.25],"tex":"road_line","tex2":"asphalt","every":3,"along":"x"},{"name":"Road","shape":"rect","rect":[-60,-65,110,-58],"tex":"asphalt","level":-0.6,"calm":[2,10],"label":"Road"},{"name":"Beyond the road","shape":"rect","rect":[-60,-90,110,-58],"cap":-0.6,"stage":"base"},{"name":"Driveway","shape":"path","pts":[[-3.6,-3],[-3.6,-40],[-5.5,-47.5],[-11,-53],[-19,-56.8],[-27,-58.2]],"w":4.2,"tex":"asphalt","grade":[-0.1,-0.6],"blend":1.2,"calm":[1.5,9],"label":"Driveway"},{"name":"Driveway spur","shape":"path","pts":[[-3.6,-8.5],[-15.5,-8.5]],"w":3.4,"tex":"asphalt","grade":[-0.15,-0.15],"blend":1.2,"calm":[1.5,9],"label":"Driveway"},{"name":"Driveway flare","shape":"path","pts":[[-4,-3],[-4.4,-6]],"w":6.5,"tex":"asphalt","grade":[-0.1,-0.13],"blend":1.2,"calm":[1.5,9],"label":"Driveway"},{"name":"Driveway verge","shape":"path","pts":[[-3.6,-3],[-3.6,-40],[-5.5,-47.5],[-11,-53],[-19,-56.8],[-27,-58.2]],"w":7.4,"tex":"lawn_a","cut":[[-14,-22,44,46]]},{"name":"Driveway spur verge","shape":"path","pts":[[-3.6,-8.5],[-15.5,-8.5]],"w":6.6,"tex":"lawn_a","cut":[[-14,-22,44,46]]},{"name":"Driveway flare verge","shape":"path","pts":[[-4,-3],[-4.4,-6]],"w":9.7,"tex":"lawn_a","cut":[[-14,-22,44,46]]},{"name":"Dirt track","shape":"rect","rect":[29,46.6,53,48.6],"cut":[[30,46.6,40,47.2]],"tex":"dirt"},{"name":"Garage apron","shape":"rect","rect":[-6.5,-3,0,11],"tex":"concrete","label":"Driveway"},{"name":"Garage apron","shape":"rect","rect":[-6.5,-3,3.5,4.5],"tex":"concrete"},{"name":"Garage apron","shape":"rect","rect":[0,4.5,3.5,10],"tex":"concrete"},{"name":"Garage apron (level)","shape":"rect","rect":[-6.5,-3,3.51,4.5],"level":-0.1,"stage":"base"},{"name":"Garage apron (level)","shape":"rect","rect":[-6.5,-3,0.01,11],"level":-0.1,"stage":"base"},{"name":"Garage apron (level)","shape":"rect","rect":[-0.01,4.4,3.51,10.2],"level":-0.1,"stage":"base"},{"name":"Front walk","shape":"path","pts":[[17,-1.6],[17,-4.9]],"w":2.4,"tex":"concrete","label":"Front Walk"},{"name":"Front walk","shape":"circle","c":[17,-5.1],"r":1.75,"tex":"concrete"},{"name":"Front walk","shape":"path","pts":[[17,-5.1],[16.84,-5.12],[16.53,-5.17],[16.06,-5.25],[15.44,-5.35],[14.75,-5.46],[14,-5.59],[13.19,-5.73],[12.31,-5.88],[11.28,-5.99],[10.09,-6.08],[8.75,-6.14],[7.25,-6.16],[5.75,-6.16],[4.25,-6.14],[2.75,-6.09],[1.25,-6.01],[0.12,-5.96],[-0.62,-5.92],[-1,-5.9]],"w":1.5,"tex":"concrete","label":"Front Walk"},{"name":"Front bed (east)","shape":"path","pts":[[19.6,-2.7],[19.7,-2.63],[19.9,-2.48],[20.2,-2.25],[20.6,-1.95],[21.07,-1.66],[21.62,-1.39],[22.25,-1.12],[22.95,-0.88],[23.62,-0.74],[24.28,-0.71],[24.9,-0.8],[25.5,-1],[26.07,-1.23],[26.62,-1.48],[27.15,-1.75],[27.65,-2.05],[28.1,-2.18],[28.5,-2.14],[28.85,-1.94],[29.15,-1.56],[29.37,-1.11],[29.51,-0.57],[29.56,0.05],[29.54,0.75],[29.52,1.28],[29.51,1.62],[29.5,1.8]],"w":3.5,"tex":"gravel_grey"},{"name":"Front bed (east)","shape":"rect","rect":[17.5,-2.7,28.2,1.1],"tex":"gravel_grey"},{"name":"Front bed (west)","shape":"rect","rect":[4.4,-5.5,16.2,0.2],"tex":"gravel_grey"},{"name":"Front bed (west)","shape":"circle","c":[4.4,-4.15],"r":1.35,"tex":"gravel_grey"},{"name":"Round bed","shape":"circle","c":[23.6,-10.6],"r":2,"tex":"gravel_grey"},{"name":"Pavers by the east stairs","shape":"rect","rect":[23.05,18.5,30.95,21.4],"tex":"pavers"},{"name":"Pavers by the east pergola","shape":"rect","rect":[23.05,21.4,24.25,27],"tex":"pavers"},{"name":"Pavers to the pergola","shape":"rect","rect":[7,18.2,14.8,20.4],"tex":"pavers"},{"name":"Pergola pad","shape":"rect","rect":[8,20.4,14.8,26],"tex":"pavers"},{"name":"Tractor apron","shape":"rect","rect":[39,37.8,43,42],"tex":"concrete","label":"Outbuilding"},{"name":"Garden walk","shape":"path","pts":[[-2.95,10.9],[-2.95,15],[-2.8,16.3],[-2.4,17.4],[-1.75,18.25],[-0.9,18.8],[0.1,19.05],[2.4,19.1]],"w":1.35,"tex":"flagstone","label":"Garden Walk"},{"name":"Step landing","shape":"path","pts":[[1.95,17.95],[1.95,18.7]],"w":2.9,"tex":"flagstone"},{"name":"Step landing","shape":"rect","rect":[2.2,17.9,3.6,20.08],"tex":"flagstone"},{"name":"Round bed (west)","shape":"circle","c":[-5.4,13.9],"r":3.6,"clip":[-10,11,-2.9,18],"tex":"mulch"},{"name":"House bed","shape":"rect","rect":[-2.4,11,0.2,18.4],"tex":"mulch"},{"name":"Fence bed","shape":"path","pts":[[-2.15,19.68],[-2.72,20.3]],"w":1.24,"tex":"mulch"},{"name":"Curved bed","shape":"circle","c":[9.9,19.2],"r":7.15,"clip":[2,20,12.6,27],"tex":"gravel_black"},{"name":"Rock bed (under the porch)","shape":"rect","rect":[0.2,14,9.8,18.2],"tex":"gravel_black"},{"name":"Side path","shape":"rect","rect":[0,11,8,14],"tex":"concrete","label":"Side Path"},{"name":"Lower patio","shape":"rect","rect":[8,14,27,18.5],"tex":"pavers"},{"name":"Pool deck edging","shape":"rect","rect":[14.8,17.7,23.4,33.8],"cut":[[15.1,17.7,23.1,33.5]],"tex":"stone_slab"},{"name":"Pool deck","shape":"rect","rect":[14.8,17.7,23.4,33.8],"tex":"pavers"},{"name":"East pergola pad","shape":"rect","rect":[24.2,21.4,30.6,27],"tex":"pavers"},{"name":"Outbuilding apron","shape":"rect","rect":[29.4,38.6,31,41.4],"tex":"concrete"},{"name":"Mown trail 1","shape":"path","pts":[[29,-78],[30,-22],[36,-2],[43,22],[46,46],[47,84]],"w":2.4,"tex":"mown_path","cut":[[-14,-22,44,46]]},{"name":"Mown trail 2","shape":"path","pts":[[66,-78],[69,-40],[66,-5],[70,30],[67,84]],"w":2.4,"tex":"mown_path","cut":[[-14,-22,44,46]]},{"name":"Mown trail 3","shape":"path","pts":[[-8,-52],[-19,-40],[-22,-10],[-20,20],[-23,50],[-21,84]],"w":2.4,"tex":"mown_path","cut":[[-14,-22,44,46]]},{"name":"Keep out: west field","shape":"rect","rect":[-44,22,-2.5,84],"noEntry":true},{"name":"Keep out: east field (by the house)","shape":"rect","rect":[34,0,94,23],"noEntry":true},{"name":"Keep out: east field (by the pool)","shape":"rect","rect":[31,23,94,35.8],"noEntry":true},{"name":"Keep out: beside the outbuilding","shape":"rect","rect":[39.2,35.8,94,37.6],"noEntry":true},{"name":"Keep out: past the tractor apron","shape":"rect","rect":[43.2,37.6,94,42.2],"noEntry":true},{"name":"Keep out: beside the outbuilding (back)","shape":"rect","rect":[39.2,42.2,94,44.2],"noEntry":true},{"name":"Keep out: behind the outbuilding","shape":"rect","rect":[31,44.2,94,84],"noEntry":true},{"name":"Lawn","shape":"rect","rect":[-14,-22,44,46],"tex":"lawn_a","tex2":"lawn_b","every":2.2,"along":"x","skew":0.15,"bound":true},{"name":"Pool (name)","shape":"rect","rect":[14,21,24,36.5],"label":"Pool"},{"name":"Pergola (name)","shape":"rect","rect":[8,20.4,13.2,26],"label":"Pergola"},{"name":"Covered patio","shape":"rect","rect":[8,14,27,19],"label":"Covered Patio"},{"name":"Patio shade","shape":"rect","rect":[8,14,27,18.5],"shade":0.86,"shadeBelow":-0.3},{"name":"Landscape steps (name)","shape":"rect","rect":[-60,11,0,21],"label":"Landscape Steps"},{"name":"Shed","shape":"rect","rect":[-21.5,-11.5,-15.5,-5.5],"label":"Shed"},{"name":"Front yard","shape":"rect","rect":[-60,-90,110,0],"label":"Front Yard"},{"name":"Back yard","shape":"rect","rect":[4,14,31,44],"label":"Back Yard"},{"name":"Woods (west)","shape":"rect","rect":[-44,-78,-29,82],"woods":{"step":4.2}},{"name":"Woods (back)","shape":"rect","rect":[-26,53,74,66],"woods":{"step":4.6}},{"name":"Woods (beyond the west fence)","shape":"rect","rect":[-30,22,-12,52],"woods":{"step":4.4}},{"name":"Woods (east)","shape":"rect","rect":[76,-78,93,82],"woods":{"step":4.2}}],"pools":[{"rect":[16.5,23,21.5,32],"top":-3,"water":0.25,"floor":1.5,"coping":0.35,"steps":{"corner":"nw","along":"z","n":3,"w":1.8,"d":0.8}}],"porticos":[{"a":[15.7,-1.75],"b":[18.3,-1.75],"y0":-0.15,"y1":2.6,"depth":1.75,"facing":"n"}],"sounds":[],"lights":[{"pos":[19,-3.7,27.5],"color":[0.3,0.8,1],"intensity":1.2,"radius":6},{"pos":[35,-0.5,40],"color":[1,0.85,0.6],"intensity":0.9,"radius":6},{"pos":[10.2,2.4,16.2],"color":[1,0.8,0.55],"intensity":0.7,"radius":4.5},{"pos":[24,-0.6,15.3],"color":[1,0.8,0.55],"intensity":0.7,"radius":5},{"pos":[17,2.6,-1],"color":[1,0.8,0.55],"intensity":0.8,"radius":4.5},{"pos":[2.2,-0.8,12],"color":[1,0.16,0.12],"intensity":0.55,"radius":3.2},{"pos":[2.8,-1.4,12.2],"color":[1,0.92,0.78],"intensity":0.55,"radius":3},{"pos":[1.6,-1.9,14],"color":[0.3,0.9,1],"intensity":0.35,"radius":1.8},{"pos":[8.2,-1.8,10.7],"color":[0.4,0.8,1],"intensity":0.4,"radius":2}],"pois":[{"id":"bowls","pos":[11.2,3,6.3],"tags":["water","dog"],"time":5},{"id":"kiddie_pool","pos":[14.6,-3,17.4],"tags":["water","dog","outside"],"anim":"lie","time":14},{"id":"ottoman","pos":[17.9,0,8.6],"tags":["nap","dog","cat"],"anim":"lie","time":16},{"id":"rug","pos":[18.6,0,11.2],"tags":["nap","dog"],"anim":"lie","time":18},{"id":"front_door","pos":[17,0,1.3],"tags":["watch","dog","person"],"anim":"sit","time":8,"face":-1.5707963267948966},{"id":"kitchen","pos":[12.9,0,8],"tags":["dog","person","kitchen"],"anim":"sit","time":8},{"id":"cooktop","pos":[9.4,0,7.6],"tags":["person","kitchen"],"time":10,"face":3.141592653589793},{"id":"reef","pos":[15.4,0,6.1],"tags":["person","cat"],"anim":"sit","time":9,"face":3.141592653589793},{"id":"pool_deck","pos":[23.6,-3,22],"tags":["dog","outside"],"anim":"sit","time":10},{"id":"yard_s","pos":[28,-3,34],"tags":["dog","outside"],"time":6},{"id":"yard_w","pos":[9,-3,34],"tags":["dog","outside"],"time":6},{"id":"yard_e","pos":[40,-3,22],"tags":["dog","outside"],"time":6},{"id":"pergola","pos":[10.6,-3,22],"tags":["person","outside"],"time":14},{"id":"garage","pos":[5.5,0,9.2],"tags":["person"],"time":8},{"id":"outbuilding","pos":[36,-3,41.95],"tags":["person","dog"],"time":10},{"id":"rec_desk","pos":[24.65,-3,13.45],"tags":["person"],"time":16,"face":0},{"id":"gym","pos":[24.6,0,3.2],"tags":["person"],"time":10},{"id":"dining_cat_tree","pos":[14.05,0,12.95],"tags":["cat"],"anim":"sit","time":14},{"id":"loft_window","pos":[12.4,3,13.4],"tags":["cat","window"],"anim":"sit","time":14,"face":1.5707963267948966},{"id":"guest_bed","pos":[23.8,0,11.6],"tags":["cat","nap"],"anim":"sit","time":12},{"id":"master_bed","pos":[24.2,0,10.5],"tags":["cat","nap","dog"],"anim":"lie","time":18},{"id":"front_yard","pos":[6,-0.3,-9],"tags":["dog","outside"],"time":8},{"id":"field","pos":[55,null,22],"tags":["dog"],"time":8},{"id":"deck","pos":[13.7,0,17],"tags":["dog","person","outside"],"anim":"lie","time":10},{"id":"coffee","pos":[11,3,4],"tags":["person"],"time":10,"face":0},{"id":"porch","pos":[10.2,0,16.6],"tags":["person","cat"],"anim":"sit","time":12},{"id":"rec_couch","pos":[18.2,-3,9.6],"tags":["dog","nap"],"anim":"lie","time":12}],"start":{"pos":[18.2,-0.3,-13.1],"yaw":3.141592653589793,"pitch":0.05}},"terrain":{"x0":-45,"z0":-80,"cell":0.5,"dh":{"57,188":0.005,"57,189":0.006,"57,190":0.007,"57,191":0.008,"57,192":0.008,"57,193":0.009,"57,194":0.01,"57,195":0.011,"57,196":0.012,"57,197":0.013,"57,198":0.013,"57,200":0.017,"57,201":0.017,"57,202":0.017,"57,203":0.017,"57,204":0.017,"57,205":0.017,"57,206":0.016,"57,207":0.015,"57,208":0.014,"57,209":0.013,"57,210":0.012,"57,211":0.01,"57,212":0.008,"57,213":0.007,"57,214":0.005,"58,184":0.006,"58,185":0.01,"58,186":0.013,"58,187":0.016,"58,188":0.019,"58,189":0.023,"58,190":0.026,"58,191":0.029,"58,192":0.032,"58,193":0.035,"58,194":0.039,"58,195":0.042,"58,196":0.045,"58,197":0.048,"58,198":0.052,"58,200":0.064,"58,201":0.064,"58,202":0.064,"58,203":0.064,"58,204":0.064,"58,205":0.064,"58,206":0.062,"58,207":0.059,"58,208":0.054,"58,209":0.05,"58,210":0.044,"58,211":0.038,"58,212":0.032,"58,213":0.026,"58,214":0.02,"58,215":0.015,"58,216":0.01,"58,217":0.006,"59,183":0.007,"59,184":0.014,"59,185":0.021,"59,186":0.028,"59,187":0.035,"59,188":0.042,"59,189":0.048,"59,190":0.055,"59,191":0.062,"59,192":0.069,"59,193":0.076,"59,194":0.083,"59,195":0.09,"59,196":0.097,"59,197":0.104,"59,198":0.111,"59,200":0.138,"59,201":0.138,"59,202":0.138,"59,203":0.138,"59,204":0.138,"59,205":0.137,"59,206":0.132,"59,207":0.126,"59,208":0.117,"59,209":0.106,"59,210":0.095,"59,211":0.082,"59,212":0.069,"59,213":0.056,"59,214":0.044,"59,215":0.032,"59,216":0.022,"59,217":0.013,"59,218":0.006,"60,183":0.012,"60,184":0.023,"60,185":0.035,"60,186":0.047,"60,187":0.059,"60,188":0.07,"60,189":0.082,"60,190":0.094,"60,191":0.105,"60,192":0.117,"60,193":0.129,"60,194":0.141,"60,195":0.152,"60,196":0.164,"60,197":0.176,"60,198":0.188,"60,199":0.084,"60,200":0.234,"60,201":0.234,"60,202":0.234,"60,203":0.234,"60,204":0.234,"60,205":0.232,"60,206":0.224,"60,207":0.213,"60,208":0.198,"60,209":0.18,"60,210":0.16,"60,211":0.139,"60,212":0.117,"60,213":0.095,"60,214":0.074,"60,215":0.054,"60,216":0.037,"60,217":0.022,"60,218":0.01,"61,183":0.017,"61,184":0.035,"61,185":0.052,"61,186":0.07,"61,187":0.087,"61,188":0.104,"61,189":0.122,"61,190":0.139,"61,191":0.157,"61,192":0.174,"61,193":0.191,"61,194":0.209,"61,195":0.226,"61,196":0.244,"61,197":0.261,"61,198":0.278,"61,199":0.198,"61,200":0.348,"61,201":0.348,"61,202":0.348,"61,203":0.348,"61,204":0.348,"61,205":0.344,"61,206":0.333,"61,207":0.316,"61,208":0.294,"61,209":0.267,"61,210":0.238,"61,211":0.206,"61,212":0.174,"61,213":0.142,"61,214":0.11,"61,215":0.081,"61,216":0.054,"61,217":0.032,"61,218":0.015,"62,183":0.024,"62,184":0.047,"62,185":0.071,"62,186":0.095,"62,187":0.119,"62,188":0.142,"62,189":0.166,"62,190":0.19,"62,191":0.214,"62,192":0.237,"62,193":0.261,"62,194":0.285,"62,195":0.308,"62,196":0.332,"62,197":0.356,"62,198":0.38,"62,199":0.325,"62,200":0.475,"62,201":0.475,"62,202":0.475,"62,203":0.475,"62,204":0.475,"62,205":0.469,"62,206":0.454,"62,207":0.431,"62,208":0.4,"62,209":0.365,"62,210":0.324,"62,211":0.282,"62,212":0.237,"62,213":0.193,"62,214":0.15,"62,215":0.11,"62,216":0.074,"62,217":0.044,"62,218":0.02,"62,219":0.005,"63,183":0.031,"63,184":0.061,"63,185":0.092,"63,186":0.122,"63,187":0.153,"63,188":0.183,"63,189":0.214,"63,190":0.244,"63,191":0.275,"63,192":0.305,"63,193":0.336,"63,194":0.366,"63,195":0.397,"63,196":0.427,"63,197":0.458,"63,198":0.488,"63,199":0.46,"63,200":0.61,"63,201":0.61,"63,202":0.61,"63,203":0.61,"63,204":0.61,"63,205":0.603,"63,206":0.584,"63,207":0.554,"63,208":0.515,"63,209":0.469,"63,210":0.417,"63,211":0.362,"63,212":0.305,"63,213":0.248,"63,214":0.193,"63,215":0.142,"63,216":0.095,"63,217":0.056,"63,218":0.026,"63,219":0.007,"64,183":0.038,"64,184":0.075,"64,185":0.113,"64,186":0.15,"64,187":0.188,"64,188":0.225,"64,189":0.263,"64,190":0.3,"64,191":0.337,"64,192":0.375,"64,193":0.412,"64,194":0.45,"64,195":0.488,"64,196":0.525,"64,197":0.562,"64,198":0.6,"64,199":0.6,"64,200":0.75,"64,201":0.75,"64,202":0.75,"64,203":0.75,"64,204":0.75,"64,205":0.742,"64,206":0.718,"64,207":0.681,"64,208":0.633,"64,209":0.576,"64,210":0.513,"64,211":0.445,"64,212":0.375,"64,213":0.305,"64,214":0.237,"64,215":0.174,"64,216":0.117,"64,217":0.069,"64,218":0.032,"64,219":0.008,"65,183":0.044,"65,184":0.089,"65,185":0.133,"65,186":0.178,"65,187":0.222,"65,188":0.267,"65,189":0.311,"65,190":0.356,"65,191":0.4,"65,192":0.445,"65,193":0.489,"65,194":0.534,"65,195":0.578,"65,196":0.623,"65,197":0.667,"65,198":0.712,"65,199":0.74,"65,200":0.89,"65,201":0.89,"65,202":0.89,"65,203":0.89,"65,204":0.89,"65,205":0.88,"65,206":0.852,"65,207":0.808,"65,208":0.751,"65,209":0.683,"65,210":0.608,"65,211":0.528,"65,212":0.445,"65,213":0.362,"65,214":0.282,"65,215":0.206,"65,216":0.139,"65,217":0.082,"65,218":0.038,"65,219":0.01,"66,183":0.051,"66,184":0.103,"66,185":0.154,"66,186":0.205,"66,187":0.256,"66,188":0.308,"66,189":0.359,"66,190":0.41,"66,191":0.461,"66,192":0.513,"66,193":0.564,"66,194":0.615,"66,195":0.667,"66,196":0.718,"66,197":0.769,"66,198":0.82,"66,199":0.875,"66,200":1.025,"66,201":1.025,"66,202":1.025,"66,203":1.025,"66,204":1.025,"66,205":1.014,"66,206":0.981,"66,207":0.931,"66,208":0.865,"66,209":0.788,"66,210":0.701,"66,211":0.608,"66,212":0.513,"66,213":0.417,"66,214":0.324,"66,215":0.238,"66,216":0.16,"66,217":0.095,"66,218":0.044,"66,219":0.012,"67,183":0.058,"67,184":0.115,"67,185":0.173,"67,186":0.23,"67,187":0.288,"67,188":0.346,"67,189":0.403,"67,190":0.461,"67,191":0.518,"67,192":0.576,"67,193":0.634,"67,194":0.691,"67,195":0.749,"67,196":0.806,"67,197":0.864,"67,198":0.922,"67,199":1.002,"67,200":1.152,"67,201":1.152,"67,202":1.152,"67,203":1.152,"67,204":1.152,"67,205":1.139,"67,206":1.103,"67,207":1.046,"67,208":0.972,"67,209":0.885,"67,210":0.788,"67,211":0.683,"67,212":0.576,"67,213":0.469,"67,214":0.365,"67,215":0.267,"67,216":0.18,"67,217":0.106,"67,218":0.05,"67,219":0.013,"68,183":0.063,"68,184":0.127,"68,185":0.19,"68,186":0.253,"68,187":0.316,"68,188":0.38,"68,189":0.443,"68,190":0.506,"68,191":0.57,"68,192":0.633,"68,193":0.696,"68,194":0.759,"68,195":0.823,"68,196":0.886,"68,197":0.949,"68,198":1.013,"68,199":1.116,"68,200":1.266,"68,201":1.266,"68,202":1.266,"68,203":1.266,"68,204":1.266,"68,205":1.251,"68,206":1.211,"68,207":1.149,"68,208":1.068,"68,209":0.972,"68,210":0.865,"68,211":0.751,"68,212":0.633,"68,213":0.515,"68,214":0.4,"68,215":0.294,"68,216":0.198,"68,217":0.117,"68,218":0.054,"68,219":0.014,"69,183":0.068,"69,184":0.136,"69,185":0.204,"69,186":0.272,"69,187":0.34,"69,188":0.408,"69,189":0.477,"69,190":0.545,"69,191":0.613,"69,192":0.681,"69,193":0.749,"69,194":0.817,"69,195":0.885,"69,196":0.953,"69,197":1.021,"69,198":1.089,"69,199":1.212,"69,200":1.362,"69,201":1.362,"69,202":1.362,"69,203":1.362,"69,204":1.362,"69,205":1.346,"69,206":1.303,"69,207":1.236,"69,208":1.149,"69,209":1.046,"69,210":0.931,"69,211":0.808,"69,212":0.681,"69,213":0.554,"69,214":0.431,"69,215":0.316,"69,216":0.213,"69,217":0.126,"69,218":0.059,"69,219":0.015,"70,183":0.072,"70,184":0.144,"70,185":0.215,"70,186":0.287,"70,187":0.359,"70,188":0.431,"70,189":0.502,"70,190":0.574,"70,191":0.646,"70,192":0.718,"70,193":0.79,"70,194":0.861,"70,195":0.933,"70,196":1.005,"70,197":1.077,"70,198":1.148,"70,199":1.286,"70,200":1.436,"70,201":1.436,"70,202":1.436,"70,203":1.436,"70,204":1.436,"70,205":1.419,"70,206":1.374,"70,207":1.303,"70,208":1.211,"70,209":1.103,"70,210":0.981,"70,211":0.852,"70,212":0.718,"70,213":0.584,"70,214":0.454,"70,215":0.333,"70,216":0.224,"70,217":0.132,"70,218":0.062,"70,219":0.016,"71,183":0.074,"71,184":0.148,"71,185":0.222,"71,186":0.297,"71,187":0.371,"71,188":0.445,"71,189":0.519,"71,190":0.593,"71,191":0.667,"71,192":0.742,"71,193":0.816,"71,194":0.89,"71,195":0.964,"71,196":1.038,"71,197":1.112,"71,198":1.187,"71,199":1.333,"71,200":1.483,"71,201":1.483,"71,202":1.483,"71,203":1.483,"71,204":1.483,"71,205":1.466,"71,206":1.419,"71,207":1.346,"71,208":1.251,"71,209":1.139,"71,210":1.014,"71,211":0.88,"71,212":0.742,"71,213":0.603,"71,214":0.469,"71,215":0.344,"71,216":0.232,"71,217":0.137,"71,218":0.064,"71,219":0.017,"72,183":0.075,"72,184":0.15,"72,185":0.225,"72,186":0.3,"72,187":0.375,"72,188":0.45,"72,189":0.525,"72,190":0.6,"72,191":0.675,"72,192":0.75,"72,193":0.825,"72,194":0.9,"72,195":0.975,"72,196":1.05,"72,197":1.125,"72,198":1.2,"72,199":1.35,"72,200":1.5,"72,201":1.5,"72,202":1.5,"72,203":1.5,"72,204":1.5,"72,205":1.483,"72,206":1.436,"72,207":1.362,"72,208":1.266,"72,209":1.152,"72,210":1.025,"72,211":0.89,"72,212":0.75,"72,213":0.61,"72,214":0.475,"72,215":0.348,"72,216":0.234,"72,217":0.138,"72,218":0.064,"72,219":0.017,"73,183":0.075,"73,184":0.15,"73,185":0.225,"73,186":0.3,"73,187":0.375,"73,188":0.45,"73,189":0.525,"73,190":0.6,"73,191":0.675,"73,192":0.75,"73,193":0.825,"73,194":0.9,"73,195":0.975,"73,196":1.05,"73,197":1.125,"73,198":1.2,"73,199":1.35,"73,200":1.5,"73,201":1.5,"73,202":1.5,"73,203":1.5,"73,204":1.5,"73,205":1.483,"73,206":1.436,"73,207":1.362,"73,208":1.266,"73,209":1.152,"73,210":1.025,"73,211":0.89,"73,212":0.75,"73,213":0.61,"73,214":0.475,"73,215":0.348,"73,216":0.234,"73,217":0.138,"73,218":0.064,"73,219":0.017,"74,183":0.075,"74,184":0.15,"74,185":0.225,"74,186":0.3,"74,187":0.375,"74,188":0.45,"74,189":0.525,"74,190":0.6,"74,191":0.675,"74,192":0.75,"74,193":0.825,"74,194":0.9,"74,195":0.975,"74,196":1.05,"74,197":1.125,"74,198":1.2,"74,199":1.35,"74,200":1.5,"74,201":1.5,"74,202":1.5,"74,203":1.5,"74,204":1.5,"74,205":1.483,"74,206":1.436,"74,207":1.362,"74,208":1.266,"74,209":1.152,"74,210":1.025,"74,211":0.89,"74,212":0.75,"74,213":0.61,"74,214":0.475,"74,215":0.348,"74,216":0.234,"74,217":0.138,"74,218":0.064,"74,219":0.017,"75,183":0.075,"75,184":0.15,"75,185":0.225,"75,186":0.3,"75,187":0.375,"75,188":0.45,"75,189":0.525,"75,190":0.6,"75,191":0.675,"75,192":0.75,"75,193":0.825,"75,194":0.9,"75,195":0.975,"75,196":1.05,"75,197":1.125,"75,198":1.2,"75,199":1.35,"75,200":1.5,"75,201":1.5,"75,202":1.5,"75,203":1.5,"75,204":1.5,"75,205":1.483,"75,206":1.436,"75,207":1.362,"75,208":1.266,"75,209":1.152,"75,210":1.025,"75,211":0.89,"75,212":0.75,"75,213":0.61,"75,214":0.475,"75,215":0.348,"75,216":0.234,"75,217":0.138,"75,218":0.064,"75,219":0.017,"76,183":0.075,"76,184":0.15,"76,185":0.225,"76,186":0.3,"76,187":0.375,"76,188":0.45,"76,189":0.525,"76,190":0.6,"76,191":0.675,"76,192":0.75,"76,193":0.825,"76,194":0.9,"76,195":0.975,"76,196":1.05,"76,197":1.125,"76,198":1.2,"76,199":1.35,"76,200":1.5,"76,201":1.5,"76,202":1.5,"76,203":1.5,"76,204":1.5,"76,205":1.483,"76,206":1.436,"76,207":1.362,"76,208":1.266,"76,209":1.152,"76,210":1.025,"76,211":0.89,"76,212":0.75,"76,213":0.61,"76,214":0.475,"76,215":0.348,"76,216":0.234,"76,217":0.138,"76,218":0.064,"76,219":0.017,"77,183":0.075,"77,184":0.15,"77,185":0.225,"77,186":0.3,"77,187":0.375,"77,188":0.45,"77,189":0.525,"77,190":0.6,"77,191":0.675,"77,192":0.75,"77,193":0.825,"77,194":0.9,"77,195":0.975,"77,196":1.05,"77,197":1.125,"77,198":1.2,"77,199":1.35,"77,200":1.5,"77,201":1.5,"77,202":1.5,"77,203":1.5,"77,204":1.5,"77,205":1.483,"77,206":1.436,"77,207":1.362,"77,208":1.266,"77,209":1.152,"77,210":1.025,"77,211":0.89,"77,212":0.75,"77,213":0.61,"77,214":0.475,"77,215":0.348,"77,216":0.234,"77,217":0.138,"77,218":0.064,"77,219":0.017,"78,183":0.075,"78,184":0.15,"78,185":0.225,"78,186":0.3,"78,187":0.375,"78,188":0.45,"78,189":0.525,"78,190":0.6,"78,191":0.675,"78,192":0.75,"78,193":0.825,"78,194":0.9,"78,195":0.975,"78,196":1.05,"78,197":1.125,"78,198":1.2,"78,199":1.35,"78,200":1.5,"78,201":1.5,"78,202":1.5,"78,203":1.5,"78,204":1.5,"78,205":1.483,"78,206":1.436,"78,207":1.362,"78,208":1.266,"78,209":1.152,"78,210":1.025,"78,211":0.89,"78,212":0.75,"78,213":0.61,"78,214":0.475,"78,215":0.348,"78,216":0.234,"78,217":0.138,"78,218":0.064,"78,219":0.017,"79,183":0.075,"79,184":0.15,"79,185":0.225,"79,186":0.3,"79,187":0.375,"79,188":0.45,"79,189":0.525,"79,190":0.6,"79,191":0.675,"79,192":0.75,"79,193":0.825,"79,194":0.9,"79,195":0.975,"79,196":1.05,"79,197":1.125,"79,198":1.2,"79,199":1.35,"79,200":1.5,"79,201":1.5,"79,202":1.5,"79,203":1.5,"79,204":1.5,"79,205":1.483,"79,206":1.436,"79,207":1.362,"79,208":1.266,"79,209":1.152,"79,210":1.025,"79,211":0.89,"79,212":0.75,"79,213":0.61,"79,214":0.475,"79,215":0.348,"79,216":0.234,"79,217":0.138,"79,218":0.064,"79,219":0.017,"80,183":0.075,"80,184":0.15,"80,185":0.225,"80,186":0.3,"80,187":0.375,"80,188":0.45,"80,189":0.525,"80,190":0.6,"80,191":0.675,"80,192":0.75,"80,193":0.825,"80,194":0.9,"80,195":0.975,"80,196":1.05,"80,197":1.125,"80,198":1.2,"80,199":1.35,"80,200":1.5,"80,201":1.5,"80,202":1.5,"80,203":1.5,"80,204":1.5,"80,205":1.483,"80,206":1.436,"80,207":1.362,"80,208":1.266,"80,209":1.152,"80,210":1.025,"80,211":0.89,"80,212":0.75,"80,213":0.61,"80,214":0.475,"80,215":0.348,"80,216":0.234,"80,217":0.138,"80,218":0.064,"80,219":0.017,"81,183":0.075,"81,184":0.15,"81,185":0.225,"81,186":0.3,"81,187":0.375,"81,188":0.45,"81,189":0.525,"81,190":0.6,"81,191":0.675,"81,192":0.75,"81,193":0.825,"81,194":0.9,"81,195":0.975,"81,196":1.05,"81,197":1.125,"81,198":1.2,"81,199":1.35,"81,200":1.5,"81,201":1.5,"81,202":1.5,"81,203":1.5,"81,204":1.5,"81,205":1.483,"81,206":1.436,"81,207":1.362,"81,208":1.266,"81,209":1.152,"81,210":1.025,"81,211":0.89,"81,212":0.75,"81,213":0.61,"81,214":0.475,"81,215":0.348,"81,216":0.234,"81,217":0.138,"81,218":0.064,"81,219":0.017,"82,183":0.075,"82,184":0.15,"82,185":0.225,"82,186":0.3,"82,187":0.375,"82,188":0.45,"82,189":0.525,"82,190":0.6,"82,191":0.675,"82,192":0.75,"82,193":0.825,"82,194":0.9,"82,195":0.975,"82,196":1.05,"82,197":1.125,"82,198":1.2,"82,199":1.35,"82,200":1.5,"82,201":1.5,"82,202":1.5,"82,203":1.5,"82,204":1.5,"82,205":1.483,"82,206":1.436,"82,207":1.362,"82,208":1.266,"82,209":1.152,"82,210":1.025,"82,211":0.89,"82,212":0.75,"82,213":0.61,"82,214":0.475,"82,215":0.348,"82,216":0.234,"82,217":0.138,"82,218":0.064,"82,219":0.017,"83,183":0.075,"83,184":0.15,"83,185":0.225,"83,186":0.3,"83,187":0.375,"83,188":0.45,"83,189":0.525,"83,190":0.6,"83,191":0.675,"83,192":0.75,"83,193":0.825,"83,194":0.9,"83,195":0.975,"83,196":1.05,"83,197":1.125,"83,198":1.2,"83,199":1.35,"83,200":1.5,"83,201":1.5,"83,202":1.5,"83,203":1.5,"83,204":1.5,"83,205":1.483,"83,206":1.436,"83,207":1.362,"83,208":1.266,"83,209":1.152,"83,210":1.025,"83,211":0.89,"83,212":0.75,"83,213":0.61,"83,214":0.475,"83,215":0.348,"83,216":0.234,"83,217":0.138,"83,218":0.064,"83,219":0.017,"84,183":0.075,"84,184":0.15,"84,185":0.225,"84,186":0.3,"84,187":0.375,"84,188":0.45,"84,189":0.525,"84,190":0.6,"84,191":0.675,"84,192":0.75,"84,193":0.825,"84,194":0.9,"84,195":0.975,"84,196":1.05,"84,197":1.125,"84,198":1.2,"84,199":1.35,"84,200":1.5,"84,201":1.5,"84,202":1.5,"84,203":1.5,"84,204":1.5,"84,205":1.483,"84,206":1.436,"84,207":1.362,"84,208":1.266,"84,209":1.152,"84,210":1.025,"84,211":0.89,"84,212":0.75,"84,213":0.61,"84,214":0.475,"84,215":0.348,"84,216":0.234,"84,217":0.138,"84,218":0.064,"84,219":0.017,"85,183":0.075,"85,184":0.15,"85,185":0.225,"85,186":0.3,"85,187":0.375,"85,188":0.45,"85,189":0.525,"85,190":0.6,"85,191":0.675,"85,192":0.75,"85,193":0.825,"85,194":0.9,"85,195":0.975,"85,196":1.05,"85,197":1.125,"85,198":1.2,"85,199":1.35,"85,200":1.5,"85,201":1.5,"85,202":1.5,"85,203":1.5,"85,204":1.5,"85,205":1.483,"85,206":1.436,"85,207":1.362,"85,208":1.266,"85,209":1.152,"85,210":1.025,"85,211":0.89,"85,212":0.75,"85,213":0.61,"85,214":0.475,"85,215":0.348,"85,216":0.234,"85,217":0.138,"85,218":0.064,"85,219":0.017,"86,183":0.075,"86,184":0.15,"86,185":0.225,"86,186":0.3,"86,187":0.375,"86,188":0.45,"86,189":0.525,"86,190":0.6,"86,191":0.675,"86,192":0.75,"86,193":0.825,"86,194":0.9,"86,195":0.975,"86,196":1.05,"86,197":1.125,"86,198":1.2,"86,199":1.35,"86,200":1.5,"86,201":1.5,"86,202":1.5,"86,203":1.5,"86,204":1.5,"86,205":1.483,"86,206":1.436,"86,207":1.362,"86,208":1.266,"86,209":1.152,"86,210":1.025,"86,211":0.89,"86,212":0.75,"86,213":0.61,"86,214":0.475,"86,215":0.348,"86,216":0.234,"86,217":0.138,"86,218":0.064,"86,219":0.017,"87,183":0.075,"87,184":0.15,"87,185":0.225,"87,186":0.3,"87,187":0.375,"87,188":0.45,"87,189":0.525,"87,190":0.6,"87,191":0.675,"87,192":0.75,"87,193":0.825,"87,194":0.9,"87,195":0.975,"87,196":1.05,"87,197":1.125,"87,198":1.2,"87,199":1.35,"87,200":1.5,"87,201":1.5,"87,202":1.5,"87,203":1.5,"87,204":1.5,"87,205":1.483,"87,206":1.436,"87,207":1.362,"87,208":1.266,"87,209":1.152,"87,210":1.025,"87,211":0.89,"87,212":0.75,"87,213":0.61,"87,214":0.475,"87,215":0.348,"87,216":0.234,"87,217":0.138,"87,218":0.064,"87,219":0.017,"88,183":0.075,"88,184":0.15,"88,185":0.225,"88,186":0.3,"88,187":0.375,"88,188":0.45,"88,189":0.525,"88,190":0.6,"88,191":0.675,"88,192":0.75,"88,193":0.825,"88,194":0.9,"88,195":0.975,"88,196":1.05,"88,197":1.125,"88,198":1.2,"88,199":1.35,"88,200":1.5,"88,201":1.5,"88,202":1.5,"88,203":1.5,"88,204":1.5,"88,205":1.483,"88,206":1.436,"88,207":1.362,"88,208":1.266,"88,209":1.152,"88,210":1.025,"88,211":0.89,"88,212":0.75,"88,213":0.61,"88,214":0.475,"88,215":0.348,"88,216":0.234,"88,217":0.138,"88,218":0.064,"88,219":0.017,"89,183":0.075,"89,184":0.15,"89,185":0.225,"89,186":0.3,"89,187":0.375,"89,188":0.45,"89,189":0.525,"89,190":0.6,"89,191":0.675,"89,192":0.75,"89,193":0.825,"89,194":0.9,"89,195":0.975,"89,196":1.05,"89,197":1.125,"89,198":1.2,"89,199":1.35,"89,200":1.5,"89,201":1.5,"89,202":1.5,"89,203":1.5,"89,204":1.5,"89,205":1.483,"89,206":1.436,"89,207":1.362,"89,208":1.266,"89,209":1.152,"89,210":1.025,"89,211":0.89,"89,212":0.75,"89,213":0.61,"89,214":0.475,"89,215":0.348,"89,216":0.234,"89,217":0.138,"89,218":0.064,"89,219":0.017,"90,188":0.45,"90,189":0.525,"90,190":0.6,"90,191":0.675,"90,192":0.75,"90,193":0.825,"90,194":0.9,"90,195":0.975,"90,196":0.78,"90,197":0.93,"90,198":1.08,"90,199":1.23,"90,200":1.38,"90,201":1.5,"90,202":1.5,"90,203":1.5,"90,204":1.5,"90,205":1.483,"90,206":1.436,"90,207":1.362,"90,208":1.266,"90,209":1.152,"90,210":1.025,"90,211":0.89,"90,212":0.75,"90,213":0.61,"90,214":0.475,"90,215":0.348,"90,216":0.234,"90,217":0.138,"90,218":0.064,"90,219":0.017,"91,188":0.8,"91,189":0.8,"91,190":0.8,"91,191":0.8,"91,192":1.484,"91,193":1.484,"91,194":1.484,"91,195":1.484,"91,196":1.38,"91,197":1.38,"91,198":1.38,"91,199":1.38,"91,200":1.38,"91,201":1.5,"91,202":1.5,"91,203":1.5,"91,204":1.5,"91,205":1.483,"91,206":1.436,"91,207":1.362,"91,208":1.266,"91,209":1.152,"91,210":1.025,"91,211":0.89,"91,212":0.75,"91,213":0.61,"91,214":0.475,"91,215":0.348,"91,216":0.234,"91,217":0.138,"91,218":0.064,"91,219":0.017,"92,188":0.8,"92,189":0.8,"92,190":0.8,"92,191":0.8,"92,192":1.469,"92,193":1.469,"92,194":1.469,"92,195":1.469,"92,196":1.38,"92,197":1.38,"92,198":1.38,"92,199":1.38,"92,200":1.38,"92,201":1.5,"92,202":1.5,"92,203":1.5,"92,204":1.5,"92,205":1.483,"92,206":1.436,"92,207":1.362,"92,208":1.266,"92,209":1.152,"92,210":1.025,"92,211":0.89,"92,212":0.75,"92,213":0.61,"92,214":0.475,"92,215":0.348,"92,216":0.234,"92,217":0.138,"92,218":0.064,"92,219":0.017,"93,188":0.8,"93,189":0.8,"93,190":0.8,"93,191":0.8,"93,192":1.453,"93,193":1.453,"93,194":1.453,"93,195":1.453,"93,196":1.38,"93,197":1.38,"93,198":1.38,"93,199":1.38,"93,200":1.38,"93,201":1.5,"93,202":1.5,"93,203":1.5,"93,204":1.5,"93,205":1.483,"93,206":1.436,"93,207":1.362,"93,208":1.266,"93,209":1.152,"93,210":1.025,"93,211":0.89,"93,212":0.75,"93,213":0.61,"93,214":0.475,"93,215":0.348,"93,216":0.234,"93,217":0.138,"93,218":0.064,"93,219":0.017,"94,188":0.8,"94,189":0.8,"94,190":0.8,"94,191":0.8,"94,192":1.438,"94,193":1.438,"94,194":1.438,"94,195":1.438,"94,196":1.38,"94,197":1.38,"94,198":1.38,"94,199":1.38,"94,200":1.38,"94,201":1.5,"94,202":1.5,"94,203":1.5,"94,204":1.5,"94,205":1.483,"94,206":1.436,"94,207":1.362,"94,208":1.266,"94,209":1.152,"94,210":1.025,"94,211":0.89,"94,212":0.75,"94,213":0.61,"94,214":0.475,"94,215":0.348,"94,216":0.234,"94,217":0.138,"94,218":0.064,"94,219":0.017,"95,188":0.8,"95,189":0.8,"95,190":0.8,"95,191":0.8,"95,192":1.422,"95,193":1.422,"95,194":1.422,"95,195":1.422,"95,196":1.38,"95,197":1.38,"95,198":1.38,"95,199":1.38,"95,200":1.38,"95,201":1.5,"95,202":1.5,"95,203":1.5,"95,204":1.5,"95,205":1.483,"95,206":1.436,"95,207":1.362,"95,208":1.266,"95,209":1.152,"95,210":1.025,"95,211":0.89,"95,212":0.75,"95,213":0.61,"95,214":0.475,"95,215":0.348,"95,216":0.234,"95,217":0.138,"95,218":0.064,"95,219":0.017,"96,188":0.8,"96,189":0.8,"96,190":0.8,"96,191":0.8,"96,192":1.406,"96,193":1.406,"96,194":1.406,"96,195":1.406,"96,196":1.38,"96,197":1.38,"96,198":1.38,"96,199":1.38,"96,200":1.38,"96,201":1.5,"96,202":1.5,"96,203":1.5,"96,204":1.5,"96,205":1.483,"96,206":1.436,"96,207":1.362,"96,208":1.266,"96,209":1.152,"96,210":1.025,"96,211":0.89,"96,212":0.75,"96,213":0.61,"96,214":0.475,"96,215":0.348,"96,216":0.234,"96,217":0.138,"96,218":0.064,"96,219":0.017,"97,188":1.325,"97,189":1.325,"97,190":1.325,"97,191":1.325,"97,192":1.325,"97,193":1.325,"97,194":1.325,"97,195":1.325,"97,196":1.264,"97,197":1.264,"97,198":1.264,"97,199":1.264,"97,200":1.264,"97,201":1.497,"97,202":1.497,"97,203":1.497,"97,204":1.497,"97,205":1.481,"97,206":1.433,"97,207":1.359,"97,208":1.264,"97,209":1.15,"97,210":1.024,"97,211":0.888,"97,212":0.749,"97,213":0.609,"97,214":0.474,"97,215":0.347,"97,216":0.234,"97,217":0.138,"97,218":0.064,"97,219":0.017,"98,188":1.2,"98,189":1.2,"98,190":1.2,"98,191":1.2,"98,192":1.2,"98,193":1.2,"98,194":1.2,"98,195":1.2,"98,196":1.07,"98,197":1.07,"98,198":1.07,"98,199":1.07,"98,200":1.07,"98,201":1.417,"98,202":1.417,"98,203":1.417,"98,204":1.417,"98,205":1.401,"98,206":1.356,"98,207":1.286,"98,208":1.196,"98,209":1.088,"98,210":0.969,"98,211":0.841,"98,212":0.708,"98,213":0.576,"98,214":0.448,"98,215":0.329,"98,216":0.221,"98,217":0.131,"98,218":0.061,"98,219":0.016,"99,188":1.075,"99,189":1.075,"99,190":1.075,"99,191":1.075,"99,192":1.075,"99,193":1.075,"99,194":1.075,"99,195":1.075,"99,196":0.877,"99,197":0.877,"99,198":0.877,"99,199":0.877,"99,200":0.877,"99,201":1.245,"99,202":1.245,"99,203":1.245,"99,204":1.245,"99,205":1.231,"99,206":1.192,"99,207":1.13,"99,208":1.051,"99,209":0.956,"99,210":0.851,"99,211":0.739,"99,212":0.623,"99,213":0.506,"99,214":0.394,"99,215":0.289,"99,216":0.195,"99,217":0.115,"99,218":0.054,"99,219":0.014,"100,188":1.017,"100,189":1.017,"100,190":1.017,"100,191":1.017,"100,192":1.017,"100,193":1.017,"100,194":1.017,"100,195":1.017,"100,196":0.683,"100,197":0.683,"100,198":0.683,"100,199":0.683,"100,200":0.683,"100,201":1.013,"100,202":1.013,"100,203":1.013,"100,204":1.013,"100,205":1.001,"100,206":0.969,"100,207":0.919,"100,208":0.855,"100,209":0.778,"100,210":0.692,"100,211":0.601,"100,212":0.506,"100,213":0.412,"100,214":0.32,"100,215":0.235,"100,216":0.158,"100,217":0.093,"100,218":0.044,"100,219":0.011,"101,188":0.975,"101,189":0.975,"101,190":0.975,"101,191":0.975,"101,192":0.975,"101,193":0.975,"101,194":0.975,"101,195":0.975,"101,196":0.489,"101,197":0.489,"101,198":0.489,"101,199":0.489,"101,200":0.489,"101,201":0.75,"101,202":0.75,"101,203":0.75,"101,204":0.75,"101,205":0.742,"101,206":0.718,"101,207":0.681,"101,208":0.633,"101,209":0.576,"101,210":0.513,"101,211":0.445,"101,212":0.375,"101,213":0.305,"101,214":0.237,"101,215":0.174,"101,216":0.117,"101,217":0.069,"101,218":0.032,"101,219":0.008,"102,188":0.933,"102,189":0.933,"102,190":0.933,"102,191":0.933,"102,192":0.933,"102,193":0.933,"102,194":0.933,"102,195":0.933,"102,196":0.296,"102,197":0.296,"102,198":0.296,"102,199":0.296,"102,200":0.296,"102,201":0.487,"102,202":0.487,"102,203":0.487,"102,204":0.487,"102,205":0.482,"102,206":0.466,"102,207":0.442,"102,208":0.411,"102,209":0.374,"102,210":0.333,"102,211":0.289,"102,212":0.244,"102,213":0.198,"102,214":0.154,"102,215":0.113,"102,216":0.076,"102,217":0.045,"102,218":0.021,"102,219":0.005,"103,188":0.873,"103,189":0.873,"103,190":0.873,"103,191":0.873,"103,192":0.873,"103,193":0.873,"103,194":0.873,"103,195":0.873,"103,196":0.102,"103,197":0.102,"103,198":0.102,"103,199":0.102,"103,200":0.102,"103,201":0.255,"103,202":0.255,"103,203":0.255,"103,204":0.255,"103,205":0.252,"103,206":0.244,"103,207":0.231,"103,208":0.215,"103,209":0.196,"103,210":0.174,"103,211":0.151,"103,212":0.127,"103,213":0.104,"103,214":0.081,"103,215":0.059,"103,216":0.04,"103,217":0.024,"103,218":0.011,"104,188":0.735,"104,189":0.735,"104,190":0.735,"104,191":0.735,"104,192":0.735,"104,193":0.735,"104,194":0.735,"104,195":0.735,"104,196":-0.091,"104,197":-0.091,"104,198":-0.091,"104,199":-0.091,"104,200":-0.091,"104,201":0.083,"104,202":0.083,"104,203":0.083,"104,204":0.083,"104,205":0.082,"104,206":0.08,"104,207":0.075,"104,208":0.07,"104,209":0.064,"104,210":0.057,"104,211":0.049,"104,212":0.042,"104,213":0.034,"104,214":0.026,"104,215":0.019,"104,216":0.013,"104,217":0.008,"105,188":0.598,"105,189":0.598,"105,190":0.598,"105,191":0.598,"105,192":0.598,"105,193":0.598,"105,194":0.598,"105,195":0.598,"105,196":0.489,"105,197":0.217,"106,188":0.46,"106,189":0.46,"106,190":0.46,"106,191":0.46,"106,192":0.46,"106,193":0.46,"106,194":0.46,"106,195":0.46,"106,196":0.376,"106,197":0.167,"107,188":0.325,"107,189":0.325,"107,190":0.325,"107,191":0.325,"107,192":0.325,"107,193":0.325,"107,194":0.325,"107,195":0.325,"107,196":0.266,"107,197":0.118,"108,188":0.2,"108,189":0.2,"108,190":0.2,"108,191":0.2,"108,192":0.2,"108,193":0.2,"108,194":0.2,"108,195":0.2,"108,196":0.164,"108,197":0.073,"109,188":0.075,"109,189":0.075,"109,190":0.075,"109,191":0.075,"109,192":0.075,"109,193":0.075,"109,194":0.075,"109,195":0.075,"109,196":0.061,"109,197":0.027},"paint":{"136,217":"stone_slab","136,218":"stone_slab","124,225":"pavers","124,224":"retaining_wall","131,225":"retaining_wall","89,181":"lawn_a"}}};
;
(function () {
'use strict';
const r3 = (v) => Math.round(v * 1000) / 1000;
const key = (p) => Math.round(p[0] * 1000) + ',' + Math.round(p[1] * 1000);
const area = (pts) => { let s = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; s += p[0] * q[1] - q[0] * p[1]; } return s / 2; };
const lookOf = (l) => (l ? String(l) : '');
function derive(segs) {
const pieces = [];
segs.forEach((s, i) => {
const a = s.a, b = s.b, dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz; if (L2 < 1e-8) return;
const ts = [0, 1];
segs.forEach((o, j) => {
if (j === i) return;
for (const p of [o.a, o.b]) {
const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L2;
if (t > 1e-6 && t < 1 - 1e-6 && Math.hypot(a[0] + dx * t - p[0], a[1] + dz * t - p[1]) < 2e-3) ts.push(t);
}
const ex = o.b[0] - o.a[0], ez = o.b[1] - o.a[1], den = dx * ez - dz * ex;
if (Math.abs(den) > 1e-9) {
const t = ((o.a[0] - a[0]) * ez - (o.a[1] - a[1]) * ex) / den, u = ((o.a[0] - a[0]) * dz - (o.a[1] - a[1]) * dx) / den;
if (t > 1e-6 && t < 1 - 1e-6 && u > -1e-6 && u < 1 + 1e-6) ts.push(t);
}
});
ts.sort((p, q) => p - q);
let prev = a;
for (let k = 1; k < ts.length; k++) {
const t = ts[k], p = k === ts.length - 1 ? b : [r3(a[0] + dx * t), r3(a[1] + dz * t)];
if (key(p) !== key(prev)) pieces.push({ a: prev, b: p, src: i, t0: ts[k - 1], t1: t });
prev = p;
}
});
const V = new Map(), E = new Map();
const vert = (p) => { const k = key(p); if (!V.has(k)) V.set(k, { k, p: [r3(p[0]), r3(p[1])], nb: [] }); return V.get(k); };
for (const pc of pieces) {
const u = vert(pc.a), v = vert(pc.b), ek = u.k < v.k ? u.k + '|' + v.k : v.k + '|' + u.k;
const e = E.get(ek);
if (!e) { E.set(ek, { k: ek, u, v, pcs: [pc] }); u.nb.push(v); v.nb.push(u); }
else e.pcs.push(pc);
}
for (const e of E.values()) {
e.main = e.pcs.find((q) => segs[q.src].look) || e.pcs.find((q) => segs[q.src].ext) || e.pcs.reduce((m, q) => ((segs[q.src].tag || 0) > (segs[m.src].tag || 0) ? q : m), e.pcs[0]);
}
for (const v of V.values()) v.nb.sort((p, q) => Math.atan2(p.p[1] - v.p[1], p.p[0] - v.p[0]) - Math.atan2(q.p[1] - v.p[1], q.p[0] - v.p[0]));
const used = new Set(), faces = [];
for (const e of E.values()) for (const [s, t] of [[e.u, e.v], [e.v, e.u]]) {
if (used.has(s.k + '>' + t.k)) continue;
const f = []; let u = s, v = t, guard = 0;
while (!used.has(u.k + '>' + v.k) && guard++ < 100000) {
used.add(u.k + '>' + v.k); f.push([u, v]);
const i = v.nb.indexOf(u), w = v.nb[(i + 1) % v.nb.length];
u = v; v = w;
}
faces.push(f);
}
const cand = [];
for (const f of faces) {
const ek = (h) => (h[0].k < h[1].k ? h[0].k + '|' + h[1].k : h[1].k + '|' + h[0].k), cnt = new Map();
for (const h of f) cnt.set(ek(h), (cnt.get(ek(h)) || 0) + 1);
const hs = f.filter((h) => cnt.get(ek(h)) === 1);
if (hs.length < 3) continue;
const loops = [], stack = [];
for (const h of hs) {
stack.push(h);
const at = stack.findIndex((q) => q[0] === h[1]);
if (at >= 0) loops.push(stack.splice(at));
}
if (stack.length >= 3) loops.push(stack);
for (const lp of loops) {
if (lp.length < 3) continue;
const A = area(lp.map((h) => h[0].p));
if (A > 1e-6) cand.push({ A, lp });
}
}
const inPoly = (x, z, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[i], b = pts[j]; if ((a[1] > z) !== (b[1] > z) && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
cand.sort((p, q) => q.A - p.A);
const kept = [];
for (const c of cand) {
const pts = c.lp.map((h) => h[0].p), m = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2];
if (!kept.some((k) => k.lp.some((h) => pts.some((p) => p === h[0].p)) || inPoly(m[0], m[1], k.lp.map((h) => h[0].p)))) kept.push(c);
}
const onLoop = new Set();
const straight = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0])) < 1e-6 && ((q[0] - p[0]) * (r[0] - q[0]) + (q[1] - p[1]) * (r[1] - q[1])) > 0;
const loops = kept.map(({ lp, A }) => {
const edges = lp.map(([u, v]) => { const ek = u.k < v.k ? u.k + '|' + v.k : v.k + '|' + u.k, e = E.get(ek); onLoop.add(ek); return { u, v, look: lookOf(segs[e.main.src].look), tag: segs[e.main.src].tag }; });
const n = edges.length, keep = edges.map((e, i) => { const pv = edges[(i + n - 1) % n]; return !(straight(pv.u.p, e.u.p, e.v.p) && pv.look === e.look && pv.tag === e.tag); });
if (!keep.some(Boolean)) keep[0] = true;
return { area: A, outline: edges.filter((_, i) => keep[i]).map((e) => (e.look ? [e.u.p[0], e.u.p[1], e.look] : [e.u.p[0], e.u.p[1]])), tags: edges.filter((_, i) => keep[i]).map((e) => e.tag) };
});
const best = loops[0] || null, outline = best ? best.outline : [], outlineTags = best ? best.tags : [];
const walls = [], railings = [], bySrc = new Map();
for (const e of E.values()) {
if (onLoop.has(e.k)) continue;
const pc = e.main; if (!bySrc.has(pc.src)) bySrc.set(pc.src, []); bySrc.get(pc.src).push(pc);
}
for (const [src, pcs] of [...bySrc.entries()].sort((p, q) => p[0] - q[0])) {
const s = segs[src], look = lookOf(s.look); pcs.sort((p, q) => p.t0 - q.t0);
const runs = []; for (const pc of pcs) { const last = runs[runs.length - 1]; if (last && Math.abs(last.t1 - pc.t0) < 1e-6) { last.b = pc.b; last.t1 = pc.t1; } else runs.push({ a: pc.a, b: pc.b, t0: pc.t0, t1: pc.t1 }); }
for (const r of runs) {
const whole = r.t0 < 1e-9 && r.t1 > 1 - 1e-9, a = whole ? s.a : r.a, b = whole ? s.b : r.b;
if (look.startsWith('open')) continue;
if (look.startsWith('railing')) { railings.push({ a: a.slice(), b: b.slice(), tex: look.split(':')[1] || 'spindle' }); continue; }
walls.push({ a: a.slice(), b: b.slice(), opts: s.opts, src, whole });
}
}
return { outline, outlineTags, loops, walls, railings, area: best ? best.area : 0 };
}
G.wallGraph = { derive, area };
})();
;
(function () {
'use strict';
const r3 = (v) => Math.round(v * 1000) / 1000;
const inPoly = (x, z, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[i], b = pts[j]; if ((a[1] > z) !== (b[1] > z) && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const thick = (w, defT) => (w[4] && w[4].t) || defT;
const r6 = (v) => Math.round(v * 1e6) / 1e6;
function offsetLoop(pts, d) {
const n = pts.length, lines = [];
for (let i = 0; i < n; i++) {
const a = pts[i], b = pts[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
lines.push({ p: [a[0] + uz * d[i], a[1] - ux * d[i]], u: [ux, uz] });
}
const out = [], outI = [];
for (let i = 0; i < n; i++) {
const A = lines[(i + n - 1) % n], B = lines[i], den = A.u[0] * B.u[1] - A.u[1] * B.u[0];
if (Math.abs(den) < 1e-9) {
const q = pts[i], hA = d[(i + n - 1) % n], hB = d[i];
if (Math.abs(hA - hB) > 1e-6) { out.push([q[0] + A.u[1] * hA, q[1] - A.u[0] * hA]); outI.push((i + n - 1) % n); }
out.push([q[0] + B.u[1] * hB, q[1] - B.u[0] * hB]); outI.push(i);
continue;
}
const t = ((B.p[0] - A.p[0]) * B.u[1] - (B.p[1] - A.p[1]) * B.u[0]) / den;
out.push([A.p[0] + A.u[0] * t, A.p[1] + A.u[1] * t]); outI.push(i);
}
return { pts: out.map((p) => [r3(p[0]), r3(p[1])]), edge: outI };
}
function footprint(walls, defT) {
const empty = { centre: [], face: [], faceT: [], loops: [] };
if (!walls || walls.length < 3 || !G.wallGraph) return empty;
const segs = walls.map((w) => ({ a: [w[0], w[1]], b: [w[2], w[3]], tag: thick(w, defT) }));
const near = (p, q) => { const dx = q.b[0] - q.a[0], dz = q.b[1] - q.a[1], L2 = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((p[0] - q.a[0]) * dx + (p[1] - q.a[1]) * dz) / L2)); return Math.hypot(q.a[0] + dx * t - p[0], q.a[1] + dz * t - p[1]) < 2e-3; };
const free = [];
segs.forEach((q, i) => { for (const e of ['a', 'b']) if (!segs.some((o, j) => j !== i && near(q[e], o))) free.push({ i, p: q[e], o: q[e === 'a' ? 'b' : 'a'] }); });
const used = new Set();
for (let m = 0; m < free.length; m++) for (let k = m + 1; k < free.length; k++) {
const A = free[m], B = free[k]; if (A.i === B.i || used.has(m) || used.has(k)) continue;
const gx = B.p[0] - A.p[0], gz = B.p[1] - A.p[1], g = Math.hypot(gx, gz); if (g < 1e-3 || g > 4) continue;
const ax = A.p[0] - A.o[0], az = A.p[1] - A.o[1], al = Math.hypot(ax, az) || 1, bx = B.p[0] - B.o[0], bz = B.p[1] - B.o[1], bl = Math.hypot(bx, bz) || 1;
if ((ax * gx + az * gz) / (al * g) < 0.999 || (bx * -gx + bz * -gz) / (bl * g) < 0.999) continue;
segs.push({ a: A.p.slice(), b: B.p.slice(), tag: Math.max(segs[A.i].tag, segs[B.i].tag) }); used.add(m); used.add(k);
}
const d = G.wallGraph.derive(segs);
const one = (L) => {
const centre = L.outline.map((p) => [p[0], p[1]]), T = L.tags.map((t) => t || defT);
const off = offsetLoop(centre, T.map((t) => t / 2));
return { centre, face: off.pts, faceT: off.edge.map((i) => T[i]) };
};
const loops = (d.loops || []).filter((L) => L.outline.length >= 3).map(one);
if (!loops.length) return empty;
return Object.assign({ loops }, loops[0]);
}
function sides(w, fp, defT) {
const no = { L: false, R: false }, loops = fp ? (fp.loops || (fp.centre && fp.centre.length >= 3 ? [fp] : [])) : []; if (!loops.length) return no;
const a = [w[0], w[1]], b = [w[2], w[3]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-6) return no;
const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, res = { L: false, R: false };
for (const f of [0.1, 0.5, 0.9]) {
const p = [a[0] + ux * L * f, a[1] + uz * L * f];
for (const { centre: C } of loops) for (let i = 0; i < C.length; i++) {
const q = C[i], r = C[(i + 1) % C.length], ex = r[0] - q[0], ez = r[1] - q[1], el = Math.hypot(ex, ez); if (el < 1e-6) continue;
if (Math.abs(ex / el * uz - ez / el * ux) > 1e-3) continue;
const t = ((p[0] - q[0]) * ex + (p[1] - q[1]) * ez) / (el * el); if (t < -1e-6 || t > 1 + 1e-6) continue;
if (Math.abs((p[0] - q[0]) * ez / el - (p[1] - q[1]) * ex / el) > 0.01) continue;
if (ex * ux + ez * uz > 0) res.L = true; else res.R = true;
break;
}
}
return res;
}
function refresh(H) {
H.outline = H.outline || {}; H.footprints = {};
for (const lv of Object.keys(H.levels || {})) {
const fp = footprint(H.walls[lv] || [], H.intT);
H.footprints[lv] = fp; H.outline[lv] = fp.face;
}
return H;
}
function upgrade(H) {
const T = H.extT || 0.25, ol0 = H.outline || {};
H.walls = H.walls || {};
for (const lv of Object.keys(ol0)) {
const ol = ol0[lv] || []; if (ol.length < 3) continue;
const L = H.levels[lv] || {}, n = ol.length;
const inset = offsetLoop(ol, ol.map(() => -T / 2));
const cp = inset.pts, ws = (H.walls[lv] = (H.walls[lv] || []).slice());
const onEdge = (p, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz || 1, t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L2; return t > -1e-6 && t < 1 + 1e-6 && Math.hypot(a[0] + dx * t - p[0], a[1] + dz * t - p[1]) < 2e-3; };
for (const w of ws) for (const e of [0, 1]) {
const p = [w[e * 2], w[e * 2 + 1]], o = [w[2 - e * 2], w[3 - e * 2]];
if (!ol.some((q, i) => onEdge(p, q, ol[(i + 1) % n]))) continue;
const D = Math.hypot(o[0] - p[0], o[1] - p[1]); if (D < T) continue;
w[e * 2] = r3(p[0] + (o[0] - p[0]) / D * T / 2); w[e * 2 + 1] = r3(p[1] + (o[1] - p[1]) / D * T / 2);
}
for (let i = 0; i < n; i++) {
const a = ol[i], b = ol[(i + 1) % n], look = String(a[2] || ''), kind = look.split(':')[0];
const ca = cp[i], cb = cp[(i + 1) % n];
if (kind === 'open') continue;
if (kind === 'railing') {
const Lr = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / Lr, nz = -(b[0] - a[0]) / Lr;
(H.railings = H.railings || []).push({ a: [r3(a[0] - nx * 0.06), r3(a[1] - nz * 0.06)], b: [r3(b[0] - nx * 0.06), r3(b[1] - nz * 0.06)], y: L.y || 0, tex: look.split(':')[1] || 'spindle' });
continue;
}
const o = { t: T }; if (kind === 'indoor') { o.texL = L.wall; o.texR = L.wall; }
ws.push([ca[0], ca[1], cb[0], cb[1], o]);
}
for (const op of H.openings || []) {
if (op.lv !== lv) continue;
for (let i = 0; i < n; i++) {
const a = ol[i], b = ol[(i + 1) % n], horiz = Math.abs(a[1] - b[1]) < 1e-6, vert = Math.abs(a[0] - b[0]) < 1e-6; if (!horiz && !vert) continue;
const k = horiz ? 1 : 0, s = horiz ? 0 : 1, line = a[k];
if (Math.abs(op.at[k] - line) < 0.3 && op.at[s] > Math.min(a[s], b[s]) && op.at[s] < Math.max(a[s], b[s])) { op.at = op.at.slice(); op.at[k] = cp[i][k]; break; }
}
}
}
H.outline = {};
return H;
}
G.walls = { footprint, sides, refresh, upgrade, offsetLoop, inPoly, thick };
})();
;
(function () {
'use strict';
const r3 = (v) => Math.round(v * 1000) / 1000;
function poolSteps(P) {
const S = P.steps; if (!S || !S.n) return [];
const [x0, z0, x1, z1] = P.rect, top = P.top, floor = top - (P.floor ?? 1.5), rise = (top - floor) / (S.n + 1), out = [];
const c = S.corner || 'nw', east = c.includes('e'), south = c.includes('s'), alongX = S.along === 'x';
for (let k = 0; k < S.n; k++) {
const a0 = k * S.d, a1 = (k + 1) * S.d;
let xa, xb, za, zb;
if (alongX) { xa = east ? x1 - a1 : x0 + a0; xb = east ? x1 - a0 : x0 + a1; za = south ? z1 - S.w : z0; zb = south ? z1 : z0 + S.w; }
else { za = south ? z1 - a1 : z0 + a0; zb = south ? z1 - a0 : z0 + a1; xa = east ? x1 - S.w : x0; xb = east ? x1 : x0 + S.w; }
out.push({ rect: [r3(xa), r3(za), r3(xb), r3(zb)], top: r3(top - rise * (k + 1)) });
}
return out;
}
function outbuildingParts(B, H) {
const lv = 'lower', L = H.levels[lv], T = 0.2, ol = B.outline, top = B.y + B.h, dy = B.y - L.y;
const cp = G.walls.offsetLoop(ol, ol.map(() => -T / 2)).pts, n = ol.length, walls = [], openings = [];
for (let i = 0; i < n; i++) { const a = cp[i], b = cp[(i + 1) % n]; walls.push([a[0], a[1], b[0], b[1], { t: T, texR: B.wall, y1: r3(top) }]); }
for (const o0 of B.openings) {
const o = Object.assign({ lv }, JSON.parse(JSON.stringify(o0)));
for (let i = 0; i < n; i++) {
const a = ol[i], b = ol[(i + 1) % n], horiz = Math.abs(a[1] - b[1]) < 1e-6, k = horiz ? 1 : 0;
if (Math.abs(o.at[k] - a[k]) < 0.2) { o.at = o.at.slice(); o.at[k] = cp[i][k]; break; }
}
o.sill = o.kind === 'window' ? r3((o.sill || 0) + dy) : 0; o.head = r3((o.head ?? 2.1) + dy);
openings.push(o);
}
const x0 = Math.min(...ol.map((p) => p[0])), x1 = Math.max(...ol.map((p) => p[0])), z0 = Math.min(...ol.map((p) => p[1])), z1 = Math.max(...ol.map((p) => p[1]));
const g = B.gableWindow;
return {
walls, openings,
rooms: [{ lv, name: B.name || 'Outbuilding', rect: [r3(x0 + T), r3(z0 + T), r3(x1 - T), r3(z1 - T)], floor: B.floor, light: false }],
roofs: JSON.parse(JSON.stringify(B.roofs || [])),
ceilings: [{ rect: [x0, z0, x1, z1], y: r3(top - 0.3), top: r3(top - 0.15) }],
gableWindows: g ? [g.axis === 'x' ? { axis: 'x', x: g.c, z0: g.a0, z1: g.a1, y0: g.y0, y1: g.y1, tex: 'window_dark' } : { z: g.c, x0: g.a0, x1: g.a1, y0: g.y0, y1: g.y1, tex: 'window_dark' }] : [],
rect: [x0, z0, x1, z1], y: B.y, lowerY: L.y,
};
}
function addOutbuilding(H, parts, props, pois) {
(H.walls.lower = H.walls.lower || []).push(...JSON.parse(JSON.stringify(parts.walls)));
H.rooms.push(...JSON.parse(JSON.stringify(parts.rooms)));
H.openings.push(...JSON.parse(JSON.stringify(parts.openings)));
H.roofs = (H.roofs || []).concat(JSON.parse(JSON.stringify(parts.roofs)));
H.ceilings = (H.ceilings || []).concat(JSON.parse(JSON.stringify(parts.ceilings)));
H.gableWindows = (H.gableWindows || []).concat(JSON.parse(JSON.stringify(parts.gableWindows)));
const r = parts.rect, inB = (x, z) => x > r[0] && x < r[2] && z > r[1] && z < r[3];
for (const p of props || []) if (p.at[1] !== null && Math.abs(p.at[1] - parts.y) < 0.05 && inB(p.at[0], p.at[2])) p.at = [p.at[0], parts.lowerY, p.at[2]];
for (const p of pois || []) if (p.pos[1] !== null && Math.abs(p.pos[1] - parts.y) < 0.05 && inB(p.pos[0], p.pos[2])) p.pos = [p.pos[0], parts.lowerY, p.pos[2]];
}
const treeSprites = (list) => (list || []).map(([x, z, name]) => ({ name, at: [x, null, z], solid: 0.35, scale: r3(0.85 + G.math.hash(x, z) * 0.4) }));
function holes(H, S) {
const out = [];
const inPoly = G.walls.inPoly;
const fp = (H.footprints && H.footprints.lower) || G.walls.footprint(H.walls.lower || [], H.intT);
for (const L of fp.loops || []) {
const ol = L.face, xs = [...new Set(ol.map((p) => p[0]))].sort((a, b) => a - b), zs = [...new Set(ol.map((p) => p[1]))].sort((a, b) => a - b);
for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < xs.length - 1; i++)
if (inPoly((xs[i] + xs[i + 1]) / 2, (zs[j] + zs[j + 1]) / 2, ol)) out.push({ x0: xs[i], z0: zs[j], x1: xs[i + 1], z1: zs[j + 1] });
}
for (const P of S.pools || []) out.push({ x0: P.rect[0], z0: P.rect[1], x1: P.rect[2], z1: P.rect[3] });
return out;
}
G.siteParts = { poolSteps, outbuildingParts, addOutbuilding, treeSprites, holes };
})();
;
(function () {
'use strict';
const D = (G.deck = {});
const SIDES = ['n', 'e', 's', 'w'], OPP = { n: 's', s: 'n', e: 'w', w: 'e' };
const alongX = (k) => k === 'n' || k === 's';
D.edge = (r, k) => ({ n: [[r[0], r[1]], [r[2], r[1]]], s: [[r[0], r[3]], [r[2], r[3]]], w: [[r[0], r[1]], [r[0], r[3]]], e: [[r[2], r[1]], [r[2], r[3]]] })[k];
D.level = (d, levels) => { const y = d.top + 0.31; let out = null; for (const [k, lv] of Object.entries(levels)) if (y >= lv.y - 1e-3 && (!out || lv.y > levels[out].y)) out = k; return out || 'lower'; };
const segDist = (p, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L2)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dz); };
const inside = (p, ol) => { let c = false; for (let i = 0, j = ol.length - 1; i < ol.length; j = i++) { const a = ol[i], b = ol[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
D.contact = function (r, outline) {
const out = { n: 0, e: 0, s: 0, w: 0 }, N = 20; if (!outline || outline.length < 3) return out;
for (const k of SIDES) {
const [a, b] = D.edge(r, k), L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = { w: -1, e: 1 }[k] || 0, nz = { n: -1, s: 1 }[k] || 0; let hit = 0;
for (let i = 0; i < N; i++) {
const t = (i + 0.5) / N, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
if (inside([p[0] + nx * 0.06, p[1] + nz * 0.06], outline) || outline.some((q, j) => segDist(p, q, outline[(j + 1) % outline.length]) < 0.08 && inside([p[0] + nx * 0.3, p[1] + nz * 0.3], outline))) hit++;
}
out[k] = L * hit / N;
}
return out;
};
D.houseSides = (d, outline) => { const c = D.contact(d.rect, outline), r = d.rect; return SIDES.filter((k) => c[k] > 0.5 * (alongX(k) ? r[2] - r[0] : r[3] - r[1])).join(''); };
D.front = (d, outline) => { const c = D.contact(d.rect, outline); let best = null; for (const k of SIDES) if (c[k] > 0.1 && (!best || c[k] > c[best])) best = k; return best ? OPP[best] : 's'; };
D.height = (d) => d.h || (d.roof && d.roof.h) || 2.75;
D.WALL_T = 0.2;
D.toRoom = (d, levels) => { const q = Object.assign({ type: 'deck', lv: D.level(d, levels) }, d, { floor: d.tex || 'deck' }); delete q.tex; delete q.sides; if (d.sides) q.edge = d.sides; return q; };
D.fromRoom = (r, levels) => { const d = Object.assign({ top: levels[r.lv].y, thick: 0.3, under: 'wood_joists' }, r, { tex: r.floor || 'deck' }); for (const k of ['type', 'lv', 'floor', 'edge']) delete d[k]; if (r.edge) d.sides = r.edge; return d; };
D.opsOn = (d, k, openings, levels) => { const lv = D.level(d, levels), X = alongX(k), [a, b] = D.edge(d.rect, k), c = X ? a[1] : a[0], lo = X ? a[0] : a[1], hi = X ? b[0] : b[1];
return openings.filter((o) => o.lv === lv && Math.abs((X ? o.at[1] : o.at[0]) - c) < 0.05 && (X ? o.at[0] : o.at[1]) > lo && (X ? o.at[0] : o.at[1]) < hi); };
D.layWindows = function (d, k, n, avoid, lv, opt) {
const X = alongX(k), [a, b] = D.edge(d.rect, k), c = X ? a[1] : a[0], m = D.WALL_T / 2, end = X ? b[0] : b[1], gap = D.WALL_T, free = [], out = []; let cur = (X ? a[0] : a[1]) + m;
for (const o of [...avoid].sort((p, q) => (X ? p.at[0] - q.at[0] : p.at[1] - q.at[1]))) { const s = X ? o.at[0] : o.at[1]; free.push([cur, s - o.w / 2 - m / 2]); cur = s + o.w / 2 + m / 2; }
free.push([cur, end - m]);
const runs = free.filter(([p, q]) => q - p > 0.35).map(([p, q]) => ({ p, L: q - p, n: 0 }));
for (let i = 0; i < n && runs.length; i++) runs.reduce((u, v) => (v.L / (v.n + 1) > u.L / (u.n + 1) + 1e-6 ? v : u)).n++;
const r3 = (v) => Math.round(v * 1000) / 1000, h = D.height(d);
for (const q of runs) { const w = (q.L - gap * (q.n - 1)) / q.n; if (w < 0.25) continue; for (let i = 0; i < q.n; i++) { const s = r3(q.p + w / 2 + i * (w + gap)); out.push(Object.assign({ lv, at: X ? [s, c] : [c, s], w: r3(w), kind: 'window', sill: 0, head: r3(h - 0.2), style: 'panel' }, opt)); } }
return out;
};
D.autoCount = (d, k) => { const [a, b] = D.edge(d.rect, k); return Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.4)); };
D.modernize = function (decks, openings, levels, porch) {
if (porch) { const d = decks.find((q) => q.rect.every((v, i) => Math.abs(v - porch.rect[i]) < 1e-6)); if (d && !d.porch && !d.walls) d.porch = porch; }
for (const d of decks) {
const pr = d.porch; if (!pr) continue; delete d.porch;
const lv = D.level(d, levels), st = pr.style || 'screen', bottom = pr.bottom || (st === 'panels' ? 'railing_white' : 'wall'), sill = bottom === 'wall' ? pr.knee ?? 0.45 : 0;
d.walls = pr.sides || 'wse'; if (pr.h && pr.h !== 2.75) d.h = pr.h;
if (bottom === 'railing' || bottom === 'railing_white') d.innerRail = bottom === 'railing' ? 'fence_iron' : 'rail_white';
for (const k of d.walls) {
const X = alongX(k), [a] = D.edge(d.rect, k), doors = [];
for (const q of pr.doors || []) { if (q.side !== k || doors.some((o) => Math.abs((X ? o.at[0] : o.at[1]) - q.at) < o.w)) continue;
const o = { lv, at: X ? [q.at, a[1]] : [a[0], q.at], w: q.w || 0.85, kind: 'door', sill: 0, head: 2.1, tex: 'screen_mesh', name: q.name || 'Screen door', swing: k === 'n' || k === 'w' ? '-' : '+' };
if (st === 'panels') o.frameTex = 'trim_black'; for (const f of ['openDeg', 'startOpen', 'hinge', 'msg']) if (q[f] !== undefined) o[f] = q[f]; doors.push(o); }
const opt = { sill }; if (st === 'screen') opt.style = 'screen';
const wins = D.layWindows(d, k, pr.bays || D.autoCount(d, k), doors, lv, opt), pn = pr.panes || [2, 4];
for (const o of wins) { if (st === 'windows') { delete o.style; Object.assign(o, { tex: 'window_dark', pane: o.w / pn[0], paneH: (o.head - o.sill) / pn[1] }); } else if (st === 'panels' && pr.split) o.leaves = pr.split; }
openings.push(...doors, ...wins);
}
}
};
D.roofPlan = function (d, outline, wallTop) {
const R = d.roof; if (!R) return null;
const r = d.rect, face = R.face || D.front(d, outline), X = alongX(face), kind = R.kind || 'gable', over = R.over ?? 0.35, into = kind === 'gable' ? Math.max(0, R.into || 0) : 0;
const pitch = R.pitch ?? (kind === 'lean' ? 0.3 : 0.8), A0 = X ? r[0] : r[1], A1 = X ? r[2] : r[3], depth = X ? r[3] - r[1] : r[2] - r[0];
const P = { s: (a, b) => [a, r[1] + b], n: (a, b) => [a, r[3] - b], e: (a, b) => [r[0] + b, a], w: (a, b) => [r[2] - b, a] }[face];
const beam = d.top + D.height(d);
const base = into > 0 && wallTop !== undefined ? Math.max(beam, wallTop) : beam;
const ridge = kind === 'gable' ? base + (over + (A1 - A0) / 2) * pitch : kind === 'lean' ? base + (over + depth) * pitch : base + 0.22;
return { kind, face, X, over, into, pitch, A0, A1, depth, P, beam, base, ridge, Am: (A0 + A1) / 2 };
};
D.label = (d) => d.name || (d.walls ? 'Porch' : d.tex === 'deck' ? 'Deck' : null);
const sorted = (p, q) => [[Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.min(p[2], q[2])], [Math.max(p[0], q[0]), Math.max(p[1], q[1]), Math.max(p[2], q[2])]];
D.build = function (mb, ph, d, ctx) {
const K = G.arch, OUT = K.OUT;
K.slab(mb, ph, { rect: d.rect, y0: d.top - (d.thick ?? 0.3), y1: d.top, top: d.tex || 'deck', bottom: d.under, sides: true, skipSides: d.skipSides, side: d.sides || 'trim_white', light: OUT, lightBottom: 0.72, tag: 'deck' });
for (const g of d.gates || []) {
const r = d.rect, X = alongX(g.side), c = { n: r[1], s: r[3], w: r[0], e: r[2] }[g.side], w2 = (g.w || 1.0) / 2;
ctx.doorDefs.push({ kind: 'gate', axis: X ? 'x' : 'z', c, o0: g.at - w2, o1: g.at + w2, y0: d.top, gateH: g.h || 0.95, name: g.name || 'Deck gate', tex: g.tex || 'gate_white', openDeg: g.openDeg, startOpen: g.startOpen, hinge: g.hinge, swing: g.side === 'n' || g.side === 'w' ? '-' : '+' });
}
if (d.walls) D.buildWalls(mb, ph, d, ctx);
if (d.roof) { D.buildFrame(mb, ph, d, ctx); D.buildRoof(mb, ph, d, ctx); }
};
D.buildWalls = function (mb, ph, d, ctx) {
const K = G.arch, OUT = K.OUT, r = d.rect, y = d.top, h = D.height(d), has = (k) => d.walls.includes(k), house = D.houseSides(d, ctx.outline), T = D.WALL_T;
const tex = d.wallTex || 'trim_white';
for (const k of SIDES) {
if (!has(k)) continue;
const X = alongX(k), [a, b] = D.edge(r, k), cw = k === 'n' || k === 'e' ? [a, b] : [b, a], c = X ? a[1] : a[0], lo = X ? a[0] : a[1], hi = X ? b[0] : b[1];
const ops = []; let last = -Infinity;
for (const o of D.opsOn(d, k, ctx.openings, ctx.levels).map((q) => Object.assign({}, q, { s: X ? q.at[0] : q.at[1], sill: y + (q.sill || 0), head: Math.min(y + h - 0.05, y + (q.head || 2.1)) })).sort((p, q) => p.s - q.s)) {
if (o.s - o.w / 2 < last - 1e-3) continue;
ops.push(o); last = o.s + o.w / 2;
}
K.wall(mb, ph, { a: cw[0], b: cw[1], t: T, y0: y, y1: y + h, texL: tex, texR: 'trim_white', endTex: 'trim_white', lightL: OUT, lightR: 0.95, extSide: 'L', noTrim: tex === 'trim_white', ops, capEnds: true, drawTop: !d.roof }, ctx.doorDefs);
if (d.innerRail) {
const inset = 0.16, cc = c + { n: 1, s: -1, w: 1, e: -1 }[k] * inset, kLo = X ? 'w' : 'n', kHi = X ? 'e' : 's';
let cur = lo + (has(kLo) ? inset : 0.02); const end = hi - (has(kHi) ? inset : 0.02);
const run = (s0, s1) => { if (s1 - s0 > 0.1) K.railing(mb, ph, X ? [s0, cc] : [cc, s0], X ? [s1, cc] : [cc, s1], y, 0.92, d.innerRail, OUT, false); };
for (const o of ops) if (o.kind !== 'window') { run(cur, o.s - o.w / 2); cur = o.s + o.w / 2; }
run(cur, end);
}
}
const C = { nw: [r[0], r[1]], ne: [r[2], r[1]], sw: [r[0], r[3]], se: [r[2], r[3]] };
for (const [q, [x, z]] of Object.entries(C)) if ((has(q[0]) || has(q[1])) && !house.includes(q[0]) && !house.includes(q[1])) K.post(mb, ph, x, z, y, y + h, T + 0.02);
};
D.beam = function (mb, horiz, c, lo, hi, y) {
const mn = horiz ? [lo, y - 0.2, c - 0.09] : [c - 0.09, y - 0.2, lo], mx = horiz ? [hi, y, c + 0.09] : [c + 0.09, y, hi];
mb.box(mn, mx, 'trim_white', { light: G.arch.OUT });
};
D.buildFrame = function (mb, ph, d, ctx) {
const r = d.rect, y = d.top, h = D.height(d), scr = d.walls || '', house = D.houseSides(d, ctx.outline), open = SIDES.filter((k) => !scr.includes(k) && !house.includes(k));
const off = (k) => (house.includes(k) ? 0.1 : 0), pts = [];
const C = { nw: [r[0] + off('w'), r[1] + off('n')], ne: [r[2] - off('e'), r[1] + off('n')], sw: [r[0] + off('w'), r[3] - off('s')], se: [r[2] - off('e'), r[3] - off('s')] };
for (const [q, p] of Object.entries(C)) if ((open.includes(q[0]) || open.includes(q[1])) && !scr.includes(q[0]) && !scr.includes(q[1])) pts.push(p);
for (const k of open) {
const X = alongX(k), [a, b] = D.edge(r, k), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 3.2));
D.beam(mb, X, X ? a[1] : a[0], X ? a[0] : a[1], X ? b[0] : b[1], y + h);
for (let i = 1; i < n; i++) {
const p = [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n], s = X ? p[0] : p[1];
if ((d.gates || []).some((g) => g.side === k && Math.abs(g.at - s) < (g.w || 1) / 2 + 0.12)) continue;
if ((ctx.stairs || []).some((q) => { const t = q.y0 >= q.y1 ? q.s0 : q.s1, qx = q.axis === 'x'; return Math.abs(Math.max(q.y0, q.y1) - y) < 0.1 && Math.abs((qx ? p[0] : p[1]) - t) < 0.4 && (qx ? p[1] : p[0]) > q.a0 - 0.12 && (qx ? p[1] : p[0]) < q.a1 + 0.12; })) continue;
pts.push(p);
}
}
for (const [x, z] of pts) G.arch.post(mb, ph, x, z, y, y + h, 0.2);
};
D.buildRoof = function (mb, ph, d, ctx) {
const K = G.arch, OUT = K.OUT, R = d.roof, g = D.roofPlan(d, ctx.outline, ctx.wallTop), { A0, A1, Am, depth: De, over: o, pitch: p, base: T, beam: B } = g;
const V = (a, y, b) => { const q = g.P(a, b); return [q[0], y, q[1]]; };
const box = (a0, a1, y0, y1, b0, b1, tex = 'trim_white') => { const [mn, mx] = sorted(V(a0, y0, b0), V(a1, y1, b1)); mb.box(mn, mx, tex, { light: OUT }); };
const up = { nx: 0, ny: 1, nz: 0 }, siding = R.infill || 'siding_blue', clear = /screen|window/.test(siding), house = D.houseSides(d, ctx.outline);
K.slab(mb, ph, { rect: d.rect, y0: B, y1: B + 0.06, top: 'dirt', bottom: R.ceiling || 'soffit', light: OUT, lightBottom: 1.2, walkable: false, tag: 'ceiling' });
if (T > B + 0.01) for (const k of SIDES) if (!house.includes(k)) {
const X = alongX(k), [a, b] = D.edge(d.rect, k), c = X ? a[1] : a[0]; mb.box(X ? [a[0], B, c - 0.07] : [c - 0.07, B, a[1]], X ? [b[0], T, c + 0.07] : [c + 0.07, T, b[1]], 'trim_white', { light: OUT });
}
if (g.kind === 'flat') {
const lo = -(house.includes({ s: 'n', n: 's', e: 'w', w: 'e' }[g.face]) ? 0 : o), sideK = g.X ? ['w', 'e'] : ['n', 's'];
const a0 = A0 - (house.includes(sideK[0]) ? 0 : o), a1 = A1 + (house.includes(sideK[1]) ? 0 : o), [mn, mx] = sorted(V(a0, T + 0.005, lo), V(a1, T + 0.22, De + o));
mb.box(mn, mx, { top: 'shingles', bottom: 'soffit', side: 'trim_white' }, { light: OUT }); ph.add({ min: mn, max: mx, walkable: false, tag: 'ceiling' });
return;
}
const slope = (pts, tex, opt) => mb.poly(pts, pts.map((q) => { const s = g.X ? q[0] : q[2], t = g.X ? q[2] : q[0]; return g.kind === 'lean' ? [s, t * Math.sqrt(1 + p * p)] : [t, s * Math.sqrt(1 + p * p)]; }), tex, Object.assign({ light: OUT }, opt));
if (g.kind === 'lean') {
const y = (b) => T + (De + o - b) * p, L = A0 - o, Rr = A1 + o;
slope([V(L, y(0), 0), V(Rr, y(0), 0), V(Rr, T, De + o), V(L, T, De + o)], 'shingles', { light: 0.95, flat: true });
slope([V(L, y(0) - 0.07, 0), V(Rr, y(0) - 0.07, 0), V(Rr, T - 0.07, De + o), V(L, T - 0.07, De + o)], 'soffit', { light: 0.8, flat: true });
for (const a of [A0, A1]) { const e = [V(a, B, 0.01), V(a, y(0) - 0.08, 0.01), V(a, y(De) - 0.08, De), V(a, B, De)]; mb.poly(e, e.map((q) => [g.X ? q[2] : q[0], -q[1]]), R.infill || 'siding_blue', { light: 0.92, flat: true, trans: clear }); }
const bk = [V(A0, B, 0.01), V(A1, B, 0.01), V(A1, y(0), 0.01), V(A0, y(0), 0.01)]; mb.poly(bk, bk.map((q) => [g.X ? q[0] : q[2], -q[1]]), 'siding_blue', { light: 0.8, flat: true });
if (y(De) - 0.08 > B) box(A0, A1, B, y(De) - 0.07, De - 0.07, De + 0.07);
for (const a of [L, Rr]) { const e = [V(a, y(0) + 0.02, 0), V(a, T + 0.02, De + o), V(a, T - 0.16, De + o), V(a, y(0) - 0.16, 0)]; mb.poly(e, [[0, 0], [1, 0], [1, 1], [0, 1]], 'trim_white', { light: 0.92, flat: true }); }
box(L, Rr, T - 0.13, T + 0.01, De + o - 0.02, De + o + 0.08);
} else {
const E = T + o * p, rl = g.P(A0, -g.into), rh = g.P(A1, De), rect = [Math.min(rl[0], rh[0]), Math.min(rl[1], rh[1]), Math.max(rl[0], rh[0]), Math.max(rl[1], rh[1])], front1 = g.face === 's' || g.face === 'e';
K.roofOwner = { k: 'deck', i: d._i ?? ((G.data.site || {}).decks || []).indexOf(d) };
K.roof(mb, ph, { rect, eave: E, pitch: p, over: o, axis: g.X ? 'z' : 'x', start: front1 ? 'open' : 'gable', end: front1 ? 'gable' : 'open', gableTex: siding, gableTrans: clear });
K.roofOwner = null;
const sk = [V(A0 - o, T, De + o), V(A1 + o, T, De + o), V(A1, E, De), V(A0, E, De)];
mb.poly(sk, sk.map((q) => [g.X ? q[0] : q[2], (g.X ? q[2] : q[0]) * Math.sqrt(1 + p * p)]), 'shingles', { light: 0.95, flat: true });
const so = [V(A0, T, De), V(A1, T, De), V(A1, T, De + o), V(A0, T, De + o)]; mb.poly(so, so.map((q) => [q[0], q[2]]), 'soffit', { light: 0.78, flat: true });
const bb = 0.16, inset = bb / p + 0.02, W = (A1 - A0) / 2;
if (W > inset + 0.2) { box(A0 + inset, A1 - inset, E, E + bb, De, De + 0.05); box(Am - 0.07, Am + 0.07, E + bb, E + W * p - 0.1, De, De + 0.05); }
box(A0 - o - 0.07, A1 + o + 0.07, T - 0.12, T + 0.02, De + o, De + o + 0.08);
for (const a of [A0 - o - 0.07, A1 + o]) box(a, a + 0.07, T - 0.12, T + 0.02, -g.into, De + o);
const b0 = -g.into + 0.02, tri = [V(A0, E, b0), V(A1, E, b0), V(Am, g.ridge, b0)], low = [V(A0, B, b0), V(A1, B, b0), V(A1, E, b0), V(A0, E, b0)], uv = (q) => [g.X ? q[0] : q[2], -q[1]];
mb.poly(tri, tri.map(uv), 'siding_blue', { light: 0.8, flat: true }); if (g.into === 0) mb.poly(low, low.map(uv), 'siding_blue', { light: 0.8, flat: true });
}
};
})();
;
(function () {
'use strict';
const D = G.data, H = D.house;
const clone = (o) => JSON.parse(JSON.stringify(o));
G.walls.upgrade(H); G.walls.refresh(H);
const OUTB = D.site && D.site.outbuilding ? G.siteParts.outbuildingParts(D.site.outbuilding, H) : null;
const TREES = G.siteParts.treeSprites(D.scatter && D.scatter.trees);
if (D.site) delete D.site.outbuilding;
if (D.scatter) D.scatter.trees = [];
if (OUTB) { G.siteParts.addOutbuilding(H, OUTB, D.props, D.pois); G.walls.refresh(H); }
D.sprites = D.sprites.concat(TREES);
const PRISTINE_LEVEL = { lights: clone((D.lighting && D.lighting.fixtures) || []), pois: clone(D.pois || []), start: clone((D.config && D.config.spawn) || null) };
const HOUSE_KEYS = ['outline', 'rooms', 'walls', 'openings', 'stairs', 'landings', 'stairRails', 'railings', 'fascia', 'dormerWalls', 'gableWindows', 'roofs', 'sheds', 'ceilings'];
const fencesOf = (S) => [...((S.fence && S.fence.segments) || []).map(([a, b]) => ({ a: a.slice(), b: b.slice() })),
...(S.gates || []).map((g) => ({ gate: true, name: g.name, a: g.axis === 'x' ? [g.o0, g.c] : [g.c, g.o0], b: g.axis === 'x' ? [g.o1, g.c] : [g.c, g.o1] }))];
D.layoutOriginal = { house: {}, props: clone(D.props), sprites: clone(D.sprites) };
for (const k of HOUSE_KEYS) D.layoutOriginal.house[k] = clone(H[k]);
D.layoutOriginal.siteRailings = clone((D.site && D.site.railings) || []);
D.layoutOriginal.siteParts = { ground: clone((D.site && D.site.ground) || []), pools: clone((D.site && D.site.pools) || []), porticos: clone((D.site && D.site.porticos) || []),
lights: clone(PRISTINE_LEVEL.lights), pois: clone(PRISTINE_LEVEL.pois), start: clone(PRISTINE_LEVEL.start) };
if (D.site) {
D.layoutOriginal.siteDecks = clone(D.site.decks || []); D.layoutOriginal.sitePosts = clone(D.site.posts || []);
D.layoutOriginal.siteStairs = clone(D.site.stairs || []); D.layoutOriginal.sitePorch = clone(D.site.porch || null);
D.layoutOriginal.siteColumns = clone(D.site.stoneColumns || []);
D.layoutOriginal.siteFences = fencesOf(D.site); D.site.fences = fencesOf(D.site);
}
const PRISTINE = { house: {}, props: clone(D.props), sprites: clone(D.sprites), spawns: clone(D.npcSpawns || []), site: D.site ? JSON.parse(JSON.stringify(D.site, (k, v) => (typeof v === 'function' ? undefined : v))) : null };
for (const k of HOUSE_KEYS) PRISTINE.house[k] = clone(H[k]);
function decksFromRooms() {
const S = D.site; if (!S) return;
const isDeck = (r) => r.type === 'deck';
if (H.rooms.some(isDeck)) { S.decks = S.decks.concat(H.rooms.filter(isDeck).map((r) => G.deck.fromRoom(r, H.levels))); H.rooms = H.rooms.filter((r) => !isDeck(r)); }
G.deck.modernize(S.decks, H.openings, H.levels, S.porch); S.porch = null;
}
const LINE_LEVELS = ['lower', 'main', 'upper'];
G.layoutLines = {
pack(h) {
const L = [];
for (const lv of Object.keys(h.walls || {})) for (const w of h.walls[lv] || []) {
const o = w[4], line = { kind: 'wall', lv, a: [w[0], w[1]], b: [w[2], w[3]] };
if (o && (!Object.keys(o).length || Object.keys(o).some((k) => k in line || k === 'opts'))) line.opts = clone(o); else if (o) Object.assign(line, clone(o));
L.push(line);
}
for (const r of h.railings || []) L.push(Object.assign({ kind: 'railing' }, clone(r)));
for (const r of h.siteRailings || []) L.push(Object.assign({ kind: 'railing', site: true }, clone(r)));
for (const r0 of h.stairRails || []) {
const r = clone(r0), X = r.axis === 'x';
const a = X ? [r.x0, r.z] : [r.x, r.z0], b = X ? [r.x1, r.z] : [r.x, r.z1];
for (const k of ['x', 'z', 'x0', 'x1', 'z0', 'z1']) delete r[k];
const inferred = a[1] === b[1] && a[0] !== b[0] ? 'x' : undefined;
if (r.axis === inferred) delete r.axis;
L.push(Object.assign({ kind: 'stairRail', a, b }, r));
}
for (const f of h.siteFences || []) L.push(Object.assign({ kind: 'fence' }, clone(f)));
return L;
},
unpack(L) {
const h = { walls: {}, railings: [], siteRailings: [], stairRails: [], siteFences: [] };
for (const lv of LINE_LEVELS) h.walls[lv] = [];
h.walls.all = [];
for (const l0 of L || []) {
const l = clone(l0), kind = l.kind; delete l.kind;
if (kind === 'outside') (h.outline || (h.outline = {}))[l.lv] = l.pts;
else if (kind === 'wall') {
const lv = l.lv, w = [l.a[0], l.a[1], l.b[0], l.b[1]], whole = l.opts; delete l.lv; delete l.a; delete l.b; delete l.opts;
if (whole) w.push(whole); else if (Object.keys(l).length) w.push(l);
(h.walls[lv] || (h.walls[lv] = [])).push(w);
} else if (kind === 'railing') { const site = l.site; delete l.site; (site ? h.siteRailings : h.railings).push(l); }
else if (kind === 'stairRail') {
const { a, b } = l; delete l.a; delete l.b;
const axis = l.axis || (a[1] === b[1] && a[0] !== b[0] ? 'x' : undefined);
if (axis === 'x') h.stairRails.push(Object.assign({ axis: 'x' }, l, { z: a[1], x0: a[0], x1: b[0] }));
else h.stairRails.push(Object.assign(l, { x: a[0], z0: a[1], z1: b[1] }));
} else if (kind === 'fence') h.siteFences.push(l);
}
return h;
},
};
function withSeparateLines(E) {
if (!E || !E.house || !Array.isArray(E.house.lines)) return E;
const house = Object.assign({}, E.house, G.layoutLines.unpack(E.house.lines)); delete house.lines;
return Object.assign({}, E, { house });
}
const S0 = D.site;
if (S0) { S0._baseHeight = S0.height; S0._baseGroundTex = S0.groundTex; }
G.terrainEdits = {
install(S, T, live) {
S.height = S._baseHeight; S.groundTex = S._baseGroundTex; S.terrainEdits = null; S.painted = null;
if (!T || (!live && !(T.dh && Object.keys(T.dh).length) && !(T.paint && Object.keys(T.paint).length))) return;
S.terrainEdits = T;
const b = S.terrainBounds, cell = T.cell || 0.5, x0 = T.x0 ?? b.x0, z0 = T.z0 ?? b.z0;
S.height = function (x, z) {
const E = S.terrainEdits, base = S._baseHeight(x, z); if (!E || !E.dh) return base;
const fx = (x - x0) / cell, fz = (z - z0) / cell, i = Math.floor(fx), j = Math.floor(fz), tx = fx - i, tz = fz - j;
const g = (a, c) => E.dh[a + ',' + c] || 0;
if (tx < 1e-9 && tz < 1e-9) return base + g(i, j);
return base + g(i, j) * (1 - tx) * (1 - tz) + g(i + 1, j) * tx * (1 - tz) + g(i, j + 1) * (1 - tx) * tz + g(i + 1, j + 1) * tx * tz;
};
S.groundTex = function (x, z) {
const E = S.terrainEdits, t = E && E.paint && E.paint[Math.floor((x - x0) / cell) + ',' + Math.floor((z - z0) / cell)];
return t || S._baseGroundTex(x, z);
};
S.painted = (x, z) => { const E = S.terrainEdits; return !!(E && E.paint && E.paint[Math.floor((x - x0) / cell) + ',' + Math.floor((z - z0) / cell)]); };
},
};
G.applyLayout = function (E) {
E = withSeparateLines(E);
if (D.lighting) D.lighting.fixtures = clone(PRISTINE_LEVEL.lights);
D.pois = clone(PRISTINE_LEVEL.pois); if (D.config && PRISTINE_LEVEL.start) D.config.spawn = clone(PRISTINE_LEVEL.start);
for (const k of HOUSE_KEYS) H[k] = clone(PRISTINE.house[k]);
D.props = clone(PRISTINE.props); D.sprites = clone(PRISTINE.sprites); D.npcSpawns = clone(PRISTINE.spawns);
if (PRISTINE.site) for (const k of Object.keys(PRISTINE.site)) D.site[k] = clone(PRISTINE.site[k]);
D.layoutNotes = (E && E.notes) || [];
if (D.site) G.terrainEdits.install(D.site, E && E.terrain);
if (!E) { G.walls.refresh(H); decksFromRooms(); if (D.site) D.site.holes = G.siteParts.holes(H, D.site); return; }
apply(E);
};
const SITE_KEYS = ['ground', 'pools', 'porticos', 'sounds'];
function apply(E) {
if (E.house) for (const k of HOUSE_KEYS) if (E.house[k]) H[k] = k === 'outline' ? clone(E.house[k]) : E.house[k];
if (E.house && E.house.outline) { H.walls = clone(H.walls); H.openings = clone(H.openings); H.railings = clone(H.railings || []); G.walls.upgrade(H); }
G.walls.refresh(H);
if (E.house && Array.isArray(E.house.siteRailings) && D.site) D.site.railings = E.house.siteRailings;
if (E.house && D.site) {
if (Array.isArray(E.house.siteDecks)) { D.site.decks = E.house.siteDecks; D.site.porch = null; }
if (Array.isArray(E.house.sitePosts)) D.site.posts = E.house.sitePosts;
if (Array.isArray(E.house.siteStairs)) D.site.stairs = E.house.siteStairs;
if (Array.isArray(E.house.siteFences)) D.site.fences = E.house.siteFences;
if (Array.isArray(E.house.siteColumns)) D.site.stoneColumns = E.house.siteColumns;
}
decksFromRooms();
if (Array.isArray(E.props)) D.props = E.props;
if (Array.isArray(E.sprites)) D.sprites = E.sprites;
if (Array.isArray(E.spawns)) D.npcSpawns = E.spawns;
if (!(E.version >= 3)) {
if (OUTB && E.house) { G.siteParts.addOutbuilding(H, OUTB, D.props, D.pois); G.walls.refresh(H); }
if (Array.isArray(E.sprites)) D.sprites = D.sprites.concat(clone(TREES));
}
const S = D.site, ES = E.site || {};
if (S) for (const k of SITE_KEYS) if (Array.isArray(ES[k])) S[k] = ES[k];
if (Array.isArray(ES.lights) && D.lighting) D.lighting.fixtures = ES.lights;
if (Array.isArray(ES.pois)) D.pois = ES.pois;
if (ES.start && D.config) D.config.spawn = ES.start;
if (S) S.holes = G.siteParts.holes(H, S);
console.log('[level] saved ' + (E.savedAt || '(unknown time)'));
}
G.applyLayout( D.layoutEdits || null);
})();
;
(function () {
'use strict';
const FLOATS = 8;
function faceLight(nx, ny, nz) {
const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
if (ny > 0.7) return 1.0;
if (ny < -0.7) return 0.62;
const side = 0.80 + 0.10 * (-nz) + 0.06 * (-nx);
if (Math.abs(ny) > 0.2) return ny > 0 ? 0.7 * side + 0.3 * 1.0 : side * 0.8;
return side;
}
class MeshBuilder {
constructor(layerOf) {
this.layerOf = layerOf;
this.buf = { opaque: [], trans: [] };
this.light = 1.0;
}
layer(tex) {
const l = this.layerOf(tex);
if (l === undefined) { console.warn('missing texture', tex); return 0; }
return l;
}
_push(target, x, y, z, u, v, layer, light, flags) {
target.push(x, y, z, u, v, layer, light, flags);
}
poly(verts, uvs, tex, opts = {}) {
const layer = this.layer(tex);
const target = opts.trans ? this.buf.trans : this.buf.opaque;
const a = verts[0], b = verts[1], c = verts[2];
const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
const lt = (opts.light !== undefined ? opts.light : this.light) * (opts.flat ? 1 : faceLight(opts.nx ?? nx, opts.ny ?? ny, opts.nz ?? nz));
const flags = opts.flags || 0;
const tri = (i, j, k) => {
for (const n of [i, j, k]) this._push(target, verts[n][0], verts[n][1], verts[n][2], uvs[n][0], uvs[n][1], layer, lt, flags);
};
const T = MeshBuilder.TESS;
if (verts.length === 4 && T > 0 && !opts.noTess && opts.cuts) {
const d = verts[3], us = [0, ...opts.cuts[0], 1], vs = [0, ...opts.cuts[1], 1];
const P = (u, v) => { const r = []; for (let k = 0; k < 3; k++) r.push((1 - u) * (1 - v) * a[k] + u * (1 - v) * b[k] + u * v * c[k] + (1 - u) * v * d[k]); return r; };
const UV = (u, v) => [0, 1].map((k) => (1 - u) * (1 - v) * uvs[0][k] + u * (1 - v) * uvs[1][k] + u * v * uvs[2][k] + (1 - u) * v * uvs[3][k]);
for (let j = 0; j < vs.length - 1; j++) for (let i = 0; i < us.length - 1; i++) {
const q = [[us[i], vs[j]], [us[i + 1], vs[j]], [us[i + 1], vs[j + 1]], [us[i], vs[j + 1]]];
const pv = q.map(([u, v]) => P(u, v)), tv = q.map(([u, v]) => UV(u, v));
for (const n of [0, 1, 2, 0, 2, 3]) this._push(target, pv[n][0], pv[n][1], pv[n][2], tv[n][0], tv[n][1], layer, lt, flags);
}
return;
}
if (verts.length === 4 && T > 0 && !opts.noTess) {
const d = verts[3];
const nu = Math.min(24, Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / T)));
const nv = Math.min(24, Math.max(1, Math.ceil(Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) / T)));
if (nu > 1 || nv > 1) {
const P = (u, v) => { const r = []; for (let k = 0; k < 3; k++) r.push((1 - u) * (1 - v) * a[k] + u * (1 - v) * b[k] + u * v * c[k] + (1 - u) * v * d[k]); return r; };
const UV = (u, v) => [0, 1].map((k) => (1 - u) * (1 - v) * uvs[0][k] + u * (1 - v) * uvs[1][k] + u * v * uvs[2][k] + (1 - u) * v * uvs[3][k]);
for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
const q = [[i / nu, j / nv], [(i + 1) / nu, j / nv], [(i + 1) / nu, (j + 1) / nv], [i / nu, (j + 1) / nv]];
const pv = q.map(([u, v]) => P(u, v)), tv = q.map(([u, v]) => UV(u, v));
for (const n of [0, 1, 2, 0, 2, 3]) this._push(target, pv[n][0], pv[n][1], pv[n][2], tv[n][0], tv[n][1], layer, lt, flags);
}
return;
}
}
tri(0, 1, 2);
if (verts.length === 4) tri(0, 2, 3);
}
rect(axis, c, a0, a1, b0, b1, tex, opts = {}) {
let v;
if (axis === 'y') v = [[a0, c, b0], [a1, c, b0], [a1, c, b1], [a0, c, b1]];
else if (axis === 'x') v = [[c, b0, a0], [c, b0, a1], [c, b1, a1], [c, b1, a0]];
else v = [[a0, b0, c], [a1, b0, c], [a1, b1, c], [a0, b1, c]];
let uv;
const fit = opts.fit;
if (fit) {
const ru = fit === true ? 1 : fit[0], rv = fit === true ? 1 : fit[1];
const flipU = opts.flipU ? -1 : 1;
uv = [[0, rv], [ru * flipU, rv], [ru * flipU, 0], [0, 0]];
if (axis === 'y') uv = [[0, 0], [ru, 0], [ru, rv], [0, rv]];
} else {
const s = opts.uvScale || 1, ou = opts.uvOff ? opts.uvOff[0] : 0, ov = opts.uvOff ? opts.uvOff[1] : 0;
if (axis === 'y') uv = [[a0 * s + ou, b0 * s + ov], [a1 * s + ou, b0 * s + ov], [a1 * s + ou, b1 * s + ov], [a0 * s + ou, b1 * s + ov]];
else uv = [[a0 * s + ou, -b0 * s + ov], [a1 * s + ou, -b0 * s + ov], [a1 * s + ou, -b1 * s + ov], [a0 * s + ou, -b1 * s + ov]];
}
const n = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }[axis];
const sgn = opts.normalSign || 1;
const T = MeshBuilder.TESS;
let cuts = null;
if (T > 0 && !opts.noTess) {
const cut = (lo, hi) => {
const mn = Math.min(lo, hi), mx = Math.max(lo, hi), out = [];
if (mx - mn < 1e-6) return [];
for (let k = Math.floor(mn / T) + 1; k * T < mx - 0.02; k++) if (k * T > mn + 0.02) out.push((k * T - lo) / (hi - lo));
return out.length > 23 ? null : out.sort((p, q) => p - q);
};
const cu = cut(a0, a1), cv = cut(b0, b1);
if (cu && cv) cuts = [cu, cv];
}
const from = this.buf.opaque.length;
this.poly(v, uv, tex, Object.assign({}, opts, { nx: n[0] * sgn, ny: n[1] * sgn, nz: n[2] * sgn, cuts }));
if (this.faces && opts.solid && !opts.trans) this.faces.push({ axis, c, a0, a1, b0, b1, tex, opts, sgn, from, to: this.buf.opaque.length, of: this.buf });
}
box(mn, mx, tex, opts = {}) {
const T = typeof tex === 'string' ? { all: tex } : tex;
const pick = (f) => T[f] || (['n', 's', 'e', 'w'].includes(f) ? T.side : null) || T.all || T.side || T.top;
const skip = opts.skip || '';
const fitFor = (f) => (opts.fit && typeof opts.fit === 'object' && !Array.isArray(opts.fit) ? opts.fit[f] : opts.fit);
const o = (f) => Object.assign({}, opts, { fit: fitFor(f), solid: opts.solid || !skip });
const [x0, y0, z0] = mn, [x1, y1, z1] = mx;
if (!skip.includes('t')) this.rect('y', y1, x0, x1, z0, z1, pick('top'), Object.assign(o('top'), { normalSign: 1 }));
if (!skip.includes('b')) this.rect('y', y0, x0, x1, z0, z1, pick('bottom'), Object.assign(o('bottom'), { normalSign: -1 }));
if (!skip.includes('n')) this.rect('z', z0, x1, x0, y0, y1, pick('n'), Object.assign(o('n'), { normalSign: -1 }));
if (!skip.includes('s')) this.rect('z', z1, x0, x1, y0, y1, pick('s'), Object.assign(o('s'), { normalSign: 1 }));
if (!skip.includes('e')) this.rect('x', x1, z1, z0, y0, y1, pick('e'), Object.assign(o('e'), { normalSign: 1 }));
if (!skip.includes('w')) this.rect('x', x0, z0, z1, y0, y1, pick('w'), Object.assign(o('w'), { normalSign: -1 }));
}
dropHidden(see) {
const buf = this.buf.opaque, on = (f) => { const k = { x: 0, y: 1, z: 2 }[f.axis]; for (let i = f.from; i < f.to; i += FLOATS) if (Math.abs(buf[i + k] - f.c) > 0.002) return false; return true; };
const E = 0.0015, by = new Map(), F = (this.faces || []).filter((f) => f.of === this.buf && on(f)), gone = new Map(); this.faces = null;
let n = 0;
for (const f of F) { if (see && see(this.layerOf(f.tex))) continue; f.p = Math.min(f.a0, f.a1); f.q = Math.max(f.a0, f.a1); f.r = Math.min(f.b0, f.b1); f.s = Math.max(f.b0, f.b1); f.area = (f.q - f.p) * (f.s - f.r); if (!(f.area > 1e-6)) continue; const k = f.axis + Math.round(f.c * 500); let l = by.get(k); if (!l) by.set(k, l = []); l.push(f); }
for (const l of by.values()) {
const A = l.filter((f) => f.sgn > 0), B = l.filter((f) => f.sgn < 0); if (!A.length || !B.length) continue;
for (const a of A) for (const b of B) {
const p = Math.max(a.p, b.p), q = Math.min(a.q, b.q), r = Math.max(a.r, b.r), s = Math.min(a.s, b.s); if (q - p < E || s - r < E || Math.abs(a.c - b.c) > E) continue; const both = a.opts.solid === 'slab' && b.opts.solid === 'slab';
for (const f of [a, b]) { const all = (q - p) * (s - r) > f.area * 0.999; if (!all && !(both && !f.opts.fit)) continue; let g = gone.get(f); if (!g) gone.set(f, g = []); g.push([p, r, q, s]); }
}
}
if (!gone.size) return 0; const out = [], src = this.buf.opaque; let at = 0; const cut = [...gone.keys()].sort((x, y) => x.from - y.from), copy = (i, j) => { for (let k = i; k < j; k++) out.push(src[k]); };
for (const f of cut) {
copy(at, f.from); at = f.to; n++; this.buf.opaque = out; let parts = [[f.p, f.r, f.q, f.s]];
for (const h of gone.get(f)) parts = parts.flatMap((p) => (h[0] >= p[2] - E || h[2] <= p[0] + E || h[1] >= p[3] - E || h[3] <= p[1] + E ? [p] : [[p[0], p[1], p[2], h[1]], [p[0], h[3], p[2], p[3]], [p[0], Math.max(p[1], h[1]), h[0], Math.min(p[3], h[3])], [h[2], Math.max(p[1], h[1]), p[2], Math.min(p[3], h[3])]].filter((q) => q[2] - q[0] > E && q[3] - q[1] > E)));
const u = f.a0 > f.a1, v = f.b0 > f.b1; for (const [p, r, q, s] of parts) this.rect(f.axis, f.c, u ? q : p, u ? p : q, v ? s : r, v ? r : s, f.tex, f.opts);
}
copy(at, src.length); this.buf.opaque = out; return n;
}
toArrays() {
return { opaque: new Float32Array(this.buf.opaque), trans: new Float32Array(this.buf.trans) };
}
get vertexCount() { return (this.buf.opaque.length + this.buf.trans.length) / FLOATS; }
}
MeshBuilder.FLOATS = FLOATS;
MeshBuilder.TESS = 0;
MeshBuilder.faceLight = faceLight;
G.MeshBuilder = MeshBuilder;
G.sealSeams = function (a) {
const F = FLOATS, S = 1024, n = a.length / F, q = new Int32Array(n * 3), t0 = performance.now();
for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const v = Math.round(a[i * F + k] * S); q[i * 3 + k] = v; a[i * F + k] = v / S; }
const lines = [new Map(), new Map(), new Map()], id = (u, v) => (u + 4194304) * 8388608 + (v + 4194304), A = [1, 0, 0], B = [2, 2, 1];
for (let i = 0; i < n; i += 3) for (let e = 0; e < 3; e++) { const p = (i + e) * 3, r = (i + (e + 1) % 3) * 3; for (let k = 0; k < 3; k++) if (q[p + k] !== q[r + k] && q[p + A[k]] === q[r + A[k]] && q[p + B[k]] === q[r + B[k]]) { const m = id(q[p + A[k]], q[p + B[k]]); if (!lines[k].has(m)) lines[k].set(m, []); } }
for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const l = lines[k].get(id(q[i * 3 + A[k]], q[i * 3 + B[k]])); if (l) l.push(q[i * 3 + k]); }
for (const L of lines) for (const [m, l] of L) { l.sort((x, y) => x - y); let w = 0; for (let i = 0; i < l.length; i++) if (!i || l[i] !== l[i - 1]) l[w++] = l[i]; l.length = w; }
const out = [], mix = (i, j, t) => { const v = new Float32Array(F); for (let k = 0; k < F; k++) v[k] = a[i * F + k] + (a[j * F + k] - a[i * F + k]) * t; return v; }, at = (i) => a.subarray(i * F, i * F + F), put = (x, y, z) => { for (const v of [x, y, z]) for (let k = 0; k < F; k++) out.push(v[k]); }; let cut = 0;
const keep = new Uint8Array(n / 3);
for (let i = 0; i < n; i += 3) {
const ring = [], sides = []; for (let e = 0; e < 3; e++) {
const x = i + e, y = i + (e + 1) % 3, p = x * 3, r = y * 3; ring.push(at(x)); let had = 0;
for (let k = 0; k < 3; k++) if (q[p + k] !== q[r + k] && q[p + A[k]] === q[r + A[k]] && q[p + B[k]] === q[r + B[k]]) {
const l = lines[k].get(id(q[p + A[k]], q[p + B[k]])), u = q[p + k], w = q[r + k], lo = Math.min(u, w), hi = Math.max(u, w); let s = 0, f = l.length; while (s < f) { const m = (s + f) >> 1; if (l[m] <= lo) s = m + 1; else f = m; }
const mid = []; for (; s < l.length && l[s] < hi; s++) mid.push(l[s]); if (u > w) mid.reverse(); for (const m of mid) { const v = mix(x, y, (m - u) / (w - u)); v[k] = m / S; ring.push(v); had++; }
}
if (had) sides.push(e);
}
if (ring.length === 3) { keep[i / 3] = 1; continue; } cut++;
if (sides.length === 1) { const top = at(i + (sides[0] + 2) % 3), R = ring.filter((v) => !(v[0] === top[0] && v[1] === top[1] && v[2] === top[2])), s = sides[0] === 2 ? R.length - (ring.length - 3) - 1 : 0, C = R.slice(s).concat(R.slice(0, s)); for (let k = 0; k + 1 < C.length; k++) put(top, C[k], C[k + 1]); }
else { const c = new Float32Array(F); for (let k = 0; k < F; k++) c[k] = (at(i)[k] + at(i + 1)[k] + at(i + 2)[k]) / 3; for (let k = 0; k < ring.length; k++) put(c, ring[k], ring[(k + 1) % ring.length]); }
}
let m = 0; for (const k of keep) m += k; const r = new Float32Array(m * 3 * F + out.length); let o = 0; for (let i = 0; i < n; i += 3) if (keep[i / 3]) { r.set(a.subarray(i * F, (i + 3) * F), o); o += 3 * F; } r.set(out, o);
G.sealed = { cut, before: n / 3, after: r.length / F / 3, ms: performance.now() - t0 }; return r;
};
})();
;
(function () {
'use strict';
const M = G.math;
const VS = `#version 300 es
  precision highp float; precision highp sampler3D;
  layout(location=0) in vec3 aPos;
  layout(location=1) in vec3 aUVL;
  layout(location=2) in float aLight;
  layout(location=3) in float aFlags;
  uniform mat4 uVP; uniform mat4 uModel; uniform vec3 uEye;
  uniform float uFlagLayer; uniform float uFlagT;   // cloth with the 'flag' texture waves in the wind (its u: 0 at the pole, 1 at the free end)
  uniform vec2 uSnapRes;            // PSX: snap vertices to this pixel grid (0 = off)
  uniform float uAffine;            // PSX: affine (non perspective-correct) texture mapping
  uniform float uVertLight;         // PSX: sample the baked light per vertex (Gouraud)
  uniform sampler3D uLightVol; uniform vec3 uVolMin; uniform vec3 uVolInvSize; uniform float uVolOn;
  out vec3 vUV; out float vLight; out float vDist; out float vFlags; out vec3 vWorld;
  out vec3 vAff; out vec4 vBaked;
  void main(){
    vec4 wp = uModel * vec4(aPos,1.0);
    if (abs(aUVL.z - uFlagLayer) < 0.5) {
      float k = aUVL.x, a = k * 7.5 - uFlagT * 5.0 + aUVL.y * 0.8, g = 0.75 + 0.25 * sin(uFlagT * 0.7);
      wp.xyz += vec3(0.05 * cos(a), -0.16 * k * k + 0.04 * sin(a * 0.8 + 1.0), 0.17 * sin(a)) * k * g;
    }
    vec4 cp = uVP * wp;
    if (uSnapRes.x > 0.0 && cp.w > 0.0) {      // wobbly PS1 vertices: whole-pixel screen positions
      vec2 h = uSnapRes * 0.5;
      cp.xy = floor(cp.xy / cp.w * h + 0.5) / h * cp.w;
    }
    gl_Position = cp;
    vUV = aUVL; vLight = aLight; vFlags = aFlags;
    vAff = vec3(aUVL.xy * cp.w, cp.w);        // uv*w and w: their ratio interpolates linearly in screen space
    vDist = length(wp.xyz - uEye); vWorld = wp.xyz;
    vBaked = vec4(0.0, 0.0, 0.0, 1.0);   // a: 1 outdoors, 0 indoors (headlights don't shine in)
    if (uVertLight > 0.5 && uVolOn > 0.5) {
      // a wall's top corners are hidden inside the floor above (0.3 m thick, one every 3 m): seen from below, they take the light
      // from under it, not from the room upstairs
      vec3 lp = wp.xyz; float fy = floor((lp.y + 0.3) / 3.0) * 3.0; if (lp.y < fy + 0.02 && uEye.y < fy - 0.3) lp.y = fy - 0.32;
      vec3 sp = lp + normalize(uEye - lp + vec3(1e-4)) * 0.4;
      vec3 q = (sp - uVolMin) * uVolInvSize;
      if (all(greaterThan(q, vec3(0.0))) && all(lessThan(q, vec3(1.0)))) vBaked = textureLod(uLightVol, q, 0.0) * vec4(2.0, 2.0, 2.0, 1.0);
    }
  }`;
const FS = `#version 300 es
  precision highp float; precision highp sampler2DArray; precision highp sampler3D;
  in vec3 vUV; in float vLight; in float vDist; in float vFlags; in vec3 vWorld; in vec3 vAff; in vec4 vBaked;
  uniform float uAffine; uniform vec2 uAffineNear; uniform float uVertLight; uniform float uFogLinear;
  uniform sampler3D uLightVol; uniform vec3 uVolMin; uniform vec3 uVolInvSize; uniform float uVolOn;
  uniform sampler2DArray uTex; uniform sampler2DArray uVid; uniform vec3 uFog; uniform vec2 uFogRange;
  uniform float uAlphaTest; uniform float uTime; uniform float uWaterLayer; uniform float uBright;
  uniform float uOpacity;
  uniform int uDynN; uniform vec4 uDynP[8]; uniform vec3 uDynC[8]; uniform vec4 uDynD[8]; uniform vec2 uDynY[8];   // moving point lights (orbs, fires, headlights): xyz + radius, colour, facing (w 1 = only lights what's in front, like a fire in a fireplace; w 2 = a beam, and nothing indoors), the floor and ceiling it's between (nothing past them gets any)
  uniform float uCutY;   // nothing above this height is drawn (huge in the game)
  out vec4 o;
  void main(){
    if (vWorld.y > uCutY) discard;
    vec2 uv = vUV.xy;
    // PS1 affine warp, eased off close to the camera (like the games that subdivided near polygons)
    if (uAffine > 0.5) uv = mix(vUV.xy, vAff.xy / vAff.z, smoothstep(uAffineNear.x, uAffineNear.y, vDist));
    if (abs(vUV.z - uWaterLayer) < 0.5) uv += vec2(uTime*0.04, sin(uTime*0.8 + uv.x*2.0)*0.04);
    vec4 c = texture(uTex, vec3(uv, vUV.z));
    if (vUV.z > 99999.5) { c = textureLod(uVid, vec3(clamp(uv, 0.002, 0.998), vUV.z - 100000.0), 0.0); c.rgb = floor(c.rgb * 23.0 + 0.5) / 23.0; }   // a TV's video (src/systems/tvs.js), in few colours
    if (c.a < uAlphaTest) discard;
    float lit = vLight * uBright;
    if (vFlags > 0.5 && vFlags < 1.5) lit = max(lit, vFlags);   // emissive (reef tank, TV, lamps)
    vec3 baked = vec3(0.0); float outs = 1.0;
    if (uVolOn > 0.5 && uVertLight > 0.5) { baked = vBaked.rgb; outs = vBaked.a; }
    else if (uVolOn > 0.5) {                     // baked light volume (trilinear)
      // sample a little off the surface on the viewer's side, so light from the far side of a wall can't bleed through
      vec3 sn = cross(dFdx(vWorld), dFdy(vWorld)); float sl = length(sn);
      vec3 sp = sl > 1e-8 ? vWorld + sn / sl * 0.4 : vWorld;
      vec3 q = (sp - uVolMin) * uVolInvSize;
      if (all(greaterThan(q, vec3(0.0))) && all(lessThan(q, vec3(1.0)))) { vec4 bk = texture(uLightVol, q); baked = bk.rgb * 2.0; outs = bk.a; }
    }
    if (vFlags < -0.01) baked *= -vFlags;   // held back from the lamps' light, like the real ceilings (a lowered one: content/furniture/block)
    vec3 dyn = vec3(0.0);
    for (int i = 0; i < 8; i++) { if (i >= uDynN) break; if (vWorld.y < uDynY[i].x || vWorld.y > uDynY[i].y) continue; vec3 dv = vWorld - uDynP[i].xyz; float k = clamp(1.0 - length(dv) / uDynP[i].w, 0.0, 1.0); if (uDynD[i].w > 0.5) { float fc = dot(normalize(dv + vec3(1e-4)), uDynD[i].xyz); k *= uDynD[i].w > 1.5 ? smoothstep(0.7, 0.95, fc) * outs : smoothstep(-0.05, 0.4, fc); } dyn += uDynC[i] * k * k; }
    vec3 col = c.rgb * (lit + baked + dyn);
    float f = clamp((vDist - uFogRange.x)/max(0.001, uFogRange.y-uFogRange.x), 0.0, 1.0);
    if (vFlags > 1.47 && vFlags < 1.5) f *= 0.45;   // headlights show through the fog
    if (uFogLinear < 0.5) f = f * f * (3.0 - 2.0 * f);   // smooth wall of fog (PSX: plain linear ramp)
    col = mix(col, uFog, f);
    if (vFlags > 1.5) col = mix(col, vec3(1.0, 0.08, 0.06), 0.7);   // hit flash (enemies hit by an orange)
    o = vec4(col, c.a * uOpacity);
  }`;
const SKY_VS = `#version 300 es
  layout(location=0) in vec2 aP; out vec2 vP;
  void main(){ vP=aP; gl_Position=vec4(aP,0.999,1.0); }`;
const SKY_FS = `#version 300 es
  precision highp float; in vec2 vP; uniform vec3 uTop; uniform vec3 uHor; uniform float uPitch; out vec4 o;
  void main(){ float t = clamp(vP.y*0.5+0.5 + uPitch, 0.0, 1.0); o = vec4(mix(uHor,uTop,pow(t,0.8)),1.0); }`;
function compile(gl, vs, fs) {
const p = gl.createProgram();
for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
gl.attachShader(p, s);
}
gl.linkProgram(p);
if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
return { p, u };
}
const SKINS = 48;
class Renderer {
constructor(canvas, cfg) {
this.canvas = canvas; this.cfg = cfg;
const gl = (this.gl = canvas.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true }));
if (!gl) throw new Error('WebGL2 is not available in this browser.');
this.prog = compile(gl, VS, FS);
this.sky = compile(gl, SKY_VS, SKY_FS);
this.texLayers = new Map(); this.spriteLayers = new Map();
this.static = []; this.dynamic = new Set();
this.spriteData = new Float32Array(8 * 6 * 4096);
this.spriteVBO = gl.createBuffer(); this.spriteVAO = this._vao(this.spriteVBO);
gl.bindBuffer(gl.ARRAY_BUFFER, this.spriteVBO);
gl.bufferData(gl.ARRAY_BUFFER, this.spriteData.byteLength, gl.DYNAMIC_DRAW);
this.skyVAO = gl.createVertexArray(); gl.bindVertexArray(this.skyVAO);
const sb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sb);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
gl.bindVertexArray(null);
this.fbo = null; this.time = 0;
this.env = Object.assign({ fog: [0.72, 0.8, 0.88], top: [0.36, 0.56, 0.86], fogRange: [40, 160], bright: 1.0 }, cfg.atmosphere || {});
this.resize();
window.addEventListener('resize', () => this.resize());
}
_vao(vbo) {
const gl = this.gl; const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
const st = 8 * 4;
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, st, 0);
gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, st, 12);
gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 1, gl.FLOAT, false, st, 24);
gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, st, 28);
gl.bindVertexArray(null); return vao;
}
resize() {
const gl = this.gl, c = this.canvas;
const dpr = 1; c.width = Math.floor(c.clientWidth * dpr) || 960; c.height = Math.floor(c.clientHeight * dpr) || 540;
const rh = this.cfg.renderHeight || 360;
this.rw = Math.max(1, Math.round(rh * c.width / c.height)); this.rh = rh;
if (this.fbo) { gl.deleteFramebuffer(this.fbo); gl.deleteRenderbuffer(this.cb); gl.deleteRenderbuffer(this.db); }
this.fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
this.cb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, this.cb);
gl.renderbufferStorage(gl.RENDERBUFFER, gl.RGBA8, this.rw, this.rh);
gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, this.cb);
this.db = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, this.db);
gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, this.rw, this.rh);
gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.db);
gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
setRenderHeight(h) { this.cfg.renderHeight = h; this.resize(); }
_texArray(images, size) {
const gl = this.gl; const t = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D_ARRAY, t);
gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA8, size, size, images.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
const cv = document.createElement('canvas'); cv.width = size; cv.height = size;
const cx = cv.getContext('2d', { willReadFrequently: true });
images.forEach((src, i) => {
cx.clearRect(0, 0, size, size);
cx.imageSmoothingEnabled = false;
cx.drawImage(src.image, src.sx || 0, src.sy || 0, src.sw || size, src.sh || size, 0, 0, size, size);
let data;
try { data = cx.getImageData(0, 0, size, size); }
catch (e) {
if (e && e.name === 'SecurityError') throw new Error('The browser would not let the game read a picture (' + e.message + ').');
throw e;
}
if (this._holes) { let n = 0; for (let k = 3; k < data.data.length; k += 4) if (data.data[k] < 128) n++; if (n > size * size * 0.05) this._holes.add(i); }
gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, size, size, 1, gl.RGBA, gl.UNSIGNED_BYTE, data.data);
});
gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.NEAREST_MIPMAP_LINEAR);
gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.REPEAT);
gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.REPEAT);
gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
return t;
}
loadWorldTextures(map) {
const list = [];
for (const [name, im] of map) { this.texLayers.set(name, list.length); list.push({ image: im }); }
this._holes = this.cutoutLayers = new Set();
this.worldTex = this._texArray(list, 32); this._holes = null;
this.waterLayer = this.texLayers.has('water') ? this.texLayers.get('water') : -9; this.flagLayer = this.texLayers.has('flag') ? this.texLayers.get('flag') : -9;
}
loadSprites(map) {
const list = [];
for (const [name, S] of map) {
const base = list.length;
for (const c of S.cells) list.push(c);
this.spriteLayers.set(name, { base, info: S.info, S });
}
const blank = document.createElement('canvas'); blank.width = blank.height = 64; this.skins = [];
for (let i = 0; i < SKINS; i++) { this.skins.push({ layer: list.length, owner: null }); list.push({ image: blank }); }
this.spriteTex = this._texArray(list, 64);
gl_fix_sprite_wrap(this.gl, this.spriteTex);
}
layerOf(name) { return this.texLayers.get(name); }
paintWorld(name, canvas) { const i = this.texLayers.get(name); if (i === undefined) return; const gl = this.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.worldTex); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, canvas.width, canvas.height, 1, gl.RGBA, gl.UNSIGNED_BYTE, canvas); }
initVideo(w, h, n) {
const gl = this.gl, t = this.vidTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA8, w, h, n);
for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, v);
for (let i = 0; i < n; i++) this.texLayers.set('tv_screen_' + i, 100000 + i);
}
paintVideo(i, canvas) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.vidTex); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, canvas.width, canvas.height, 1, gl.RGBA, gl.UNSIGNED_BYTE, canvas); }
skin(owner) { const s = this.skins && this.skins.shift(); if (!s) return null; s.owner = owner; this.skins.push(s); return s; }
paintSkin(s, data) { const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.spriteTex); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, s.layer, 64, 64, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(data.buffer, data.byteOffset, data.length)); }
setNearestTextures(on) {
const gl = this.gl;
for (const t of [this.worldTex]) { if (!t) continue; gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, on ? gl.NEAREST : gl.NEAREST_MIPMAP_LINEAR); }
}
_upload(arr) {
const gl = this.gl; const vbo = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
for (let i = 0; i < arr.length; i += 8) for (let k = 0; k < 3; k++) { const v = arr[i + k]; if (v < mn[k]) mn[k] = v; if (v > mx[k]) mx[k] = v; }
return { vbo, vao: this._vao(vbo), count: arr.length / 8, bmin: mn, bmax: mx };
}
_frustum(m) {
const r = (i) => [m[i], m[4 + i], m[8 + i], m[12 + i]], w = r(3), P = [];
for (const i of [0, 1, 2]) { const a = r(i); P.push(w.map((v, k) => v + a[k]), w.map((v, k) => v - a[k])); }
return P;
}
inView(mn, mx) {
const P = this._planes; if (!P || !mn || !isFinite(mn[0])) return true;
for (const p of P) { const x = p[0] >= 0 ? mx[0] : mn[0], y = p[1] >= 0 ? mx[1] : mn[1], z = p[2] >= 0 ? mx[2] : mn[2]; if (p[0] * x + p[1] * y + p[2] * z + p[3] < 0) return false; }
return true;
}
addStatic(arrays) {
const added = [];
if (arrays.opaque.length) { const m = Object.assign(this._upload(arrays.opaque), { trans: false, cpu: arrays.opaque }); this.static.push(m); added.push(m); }
if (arrays.trans.length) { const m = Object.assign(this._upload(arrays.trans), { trans: true, tcpu: arrays.trans }); this.static.push(m); added.push(m); }
if (arrays.opaque.length) { (this.staticCPU || (this.staticCPU = [])).push(arrays.opaque); this.staticVersion = (this.staticVersion || 0) + 1; }
return added;
}
removeStatic(added) {
const gl = this.gl;
for (const m of added || []) {
const i = this.static.indexOf(m); if (i >= 0) this.static.splice(i, 1);
if (m.cpu && this.staticCPU) { const k = this.staticCPU.indexOf(m.cpu); if (k >= 0) this.staticCPU.splice(k, 1); this.staticVersion++; }
gl.deleteBuffer(m.vbo); gl.deleteVertexArray(m.vao);
}
}
createDynamic(arrays) {
const d = { parts: [], model: M.identity(), visible: true };
if (arrays.opaque.length) d.parts.push(Object.assign(this._upload(arrays.opaque), { trans: false, cpu: arrays.opaque }));
if (arrays.trans.length) d.parts.push(Object.assign(this._upload(arrays.trans), { trans: true, cpu: arrays.trans }));
this.dynamic.add(d); return d;
}
setLightVolume(v) {
const gl = this.gl; if (this.lightTex) gl.deleteTexture(this.lightTex); const t = (this.lightTex = gl.createTexture());
gl.bindTexture(gl.TEXTURE_3D, t);
gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, v.dims[0], v.dims[1], v.dims[2], 0, gl.RGBA, gl.UNSIGNED_BYTE, v.data);
for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, p, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
this.vol = { min: v.min, inv: v.size.map((s) => 1 / s) };
}
removeDynamic(d) {
const gl = this.gl; this.dynamic.delete(d);
for (const m of d.parts) { gl.deleteBuffer(m.vbo); gl.deleteVertexArray(m.vao); }
}
render(cam, sprites, dt) {
const gl = this.gl; this.time += dt;
gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
gl.viewport(0, 0, this.rw, this.rh);
const E = this.env;
gl.clearColor(E.fog[0], E.fog[1], E.fog[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
gl.disable(gl.CULL_FACE);
gl.disable(gl.DEPTH_TEST); gl.useProgram(this.sky.p);
gl.uniform3fv(this.sky.u.uTop, E.top); gl.uniform3fv(this.sky.u.uHor, E.fog); gl.uniform1f(this.sky.u.uPitch, cam.pitch * 0.6 - 0.35);
gl.bindVertexArray(this.skyVAO); gl.drawArrays(gl.TRIANGLES, 0, 6);
gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
const aspect = this.rw / this.rh;
const proj = M.perspective(cam.fov, aspect, 0.08, 300);
const view = M.lookAt(cam.pos, [cam.pos[0] + cam.fwd[0], cam.pos[1] + cam.fwd[1], cam.pos[2] + cam.fwd[2]], [0, 1, 0]);
const vp = M.mul4(proj, view); this.lastVP = vp; this._planes = this._frustum(vp); this.drawn = 0;
const P = this.prog; gl.useProgram(P.p);
gl.uniformMatrix4fv(P.u.uVP, false, vp); gl.uniform3fv(P.u.uEye, cam.pos);
gl.uniform3fv(P.u.uFog, E.fog); gl.uniform2fv(P.u.uFogRange, E.fogRange);
gl.uniform1f(P.u.uFlagT, this.time); gl.uniform1f(P.u.uFlagLayer, this.flagLayer); gl.uniform1i(P.u.uVid, 2); if (this.vidTex) { gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.vidTex); gl.activeTexture(gl.TEXTURE0); }
gl.uniform1f(P.u.uTime, this.time); gl.uniform1f(P.u.uWaterLayer, this.waterLayer);
gl.uniform1f(P.u.uBright, E.bright); gl.uniform1i(P.u.uTex, 0); gl.uniform1f(P.u.uOpacity, 1);
gl.uniform1f(P.u.uCutY, this.cutY === undefined ? 1e9 : this.cutY);
{ const L = (this.dynLights || []).concat(...Object.values(this.lightSources || {})).slice(0, 8), dp = new Float32Array(32), dc = new Float32Array(24), dd = new Float32Array(32), dy = new Float32Array(16);
L.forEach((l, i) => { dp.set([l.pos[0], l.pos[1], l.pos[2], l.radius || 4], i * 4); dc.set(l.color || [1, 1, 1], i * 3); dy.set(l.span || [-1e6, 1e6], i * 2); if (l.dir) dd.set([l.dir[0], l.dir[1], l.dir[2], l.beam ? 2 : 1], i * 4); });
gl.uniform1i(P.u.uDynN, L.length); if (P.u['uDynP[0]']) gl.uniform4fv(P.u['uDynP[0]'], dp); if (P.u['uDynC[0]']) gl.uniform3fv(P.u['uDynC[0]'], dc); if (P.u['uDynD[0]']) gl.uniform4fv(P.u['uDynD[0]'], dd); if (P.u['uDynY[0]']) gl.uniform2fv(P.u['uDynY[0]'], dy); }
gl.uniform1f(P.u.uVolOn, this.vol && this.lightsOn !== false ? 1 : 0);
const X = this.psx && this.psx.on ? this.psx : null;
const snapOn = X && X.opts.snap ? [this.rw, this.rh] : [0, 0];
gl.uniform2fv(P.u.uSnapRes, snapOn); gl.uniform1f(P.u.uAffine, X && X.opts.affine ? 1 : 0);
gl.uniform2fv(P.u.uAffineNear, (X && X.opts.affineNear) || [0, 0]);
gl.uniform1f(P.u.uVertLight, X && X.opts.vertexLight ? 1 : 0); gl.uniform1f(P.u.uFogLinear, X && X.opts.fog ? 1 : 0);
if (this.vol) {
gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_3D, this.lightTex);
gl.uniform1i(P.u.uLightVol, 1); gl.uniform3fv(P.u.uVolMin, this.vol.min); gl.uniform3fv(P.u.uVolInvSize, this.vol.inv);
}
gl.activeTexture(gl.TEXTURE0);
const ident = M.identity();
const drawList = (trans) => {
gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.worldTex);
gl.uniformMatrix4fv(P.u.uModel, false, ident);
for (const m of this.static) if (m.trans === trans && this.inView(m.bmin, m.bmax)) { gl.bindVertexArray(m.vao); gl.drawArrays(gl.TRIANGLES, 0, m.count); this.drawn += m.count; }
for (const d of this.dynamic) {
if (!d.visible) continue;
gl.uniformMatrix4fv(P.u.uModel, false, d.model);
for (const m of d.parts) if (m.trans === trans) { gl.bindVertexArray(m.vao); gl.drawArrays(gl.TRIANGLES, 0, m.count); }
}
};
gl.disable(gl.BLEND); gl.depthMask(true); gl.uniform1f(P.u.uAlphaTest, 0.5);
drawList(false);
const n = this._buildSprites(cam, sprites);
if (n) {
gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.spriteTex);
gl.uniformMatrix4fv(P.u.uModel, false, ident);
gl.uniform2fv(P.u.uSnapRes, [0, 0]); gl.uniform1f(P.u.uAffine, 0); gl.uniform1f(P.u.uVertLight, 0);
gl.uniform1f(P.u.uFlagLayer, -1000); gl.uniform1f(P.u.uWaterLayer, -1000);
gl.bindVertexArray(this.spriteVAO);
gl.bindBuffer(gl.ARRAY_BUFFER, this.spriteVBO);
gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.spriteData, 0, n * 48);
gl.drawArrays(gl.TRIANGLES, 0, n * 6);
}
gl.uniform1f(P.u.uWaterLayer, this.waterLayer); gl.uniform1f(P.u.uFlagLayer, this.flagLayer);
gl.uniform2fv(P.u.uSnapRes, snapOn); gl.uniform1f(P.u.uAffine, X && X.opts.affine ? 1 : 0); gl.uniform1f(P.u.uVertLight, X && X.opts.vertexLight ? 1 : 0);
gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
gl.depthMask(false); gl.uniform1f(P.u.uAlphaTest, 0.02);
drawList(true);
gl.depthMask(true); gl.disable(gl.BLEND);
if (this.overlay && this.overlay.length) {
gl.clear(gl.DEPTH_BUFFER_BIT); gl.uniform1f(P.u.uAlphaTest, 0.5); gl.uniform1f(P.u.uWaterLayer, -1000); gl.uniform1f(P.u.uFlagLayer, -1000);
gl.uniform2fv(P.u.uSnapRes, snapOn); gl.uniform1f(P.u.uAffine, 0); gl.uniform1f(P.u.uVertLight, 0);
const m = this._buildSprites(cam, this.overlay);
if (m) {
gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.spriteTex); gl.uniformMatrix4fv(P.u.uModel, false, ident);
gl.bindVertexArray(this.spriteVAO); gl.bindBuffer(gl.ARRAY_BUFFER, this.spriteVBO);
gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.spriteData, 0, m * 48); gl.drawArrays(gl.TRIANGLES, 0, m * 6);
}
}
this.lastVP = vp;
if (this.onOverlay) this.onOverlay(gl, vp, cam);
if (this.drunk > 0.005 && G.DrunkPass) (this.drunkPass || (this.drunkPass = new G.DrunkPass())).draw(gl, this.fbo, this.rw, this.rh, this.drunk, this.time);
if (this.uiLayer) this.uiLayer.drawInto(gl, this.fbo, this.rw, this.rh);
if (this.dither && this.dither.settings.on) {
this.dither.draw(this.fbo, this.rw, this.rh, this.canvas.width, this.canvas.height, this.time);
} else {
gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.fbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
gl.blitFramebuffer(0, 0, this.rw, this.rh, 0, 0, this.canvas.width, this.canvas.height, gl.COLOR_BUFFER_BIT, gl.NEAREST);
}
gl.bindFramebuffer(gl.FRAMEBUFFER, null);
this.lastVP = vp;
}
_spriteLayer(L, s) {
if (s.layer !== undefined) return s.layer;
if (s.cell !== undefined) return L.base + s.cell;
const [cell, flip] = G.spriteFrame(L.S, 'idle', s.dir || 0, (s.frame || 0) / (L.S.clips.idle ? L.S.clips.idle.fps : 1) + (L.info.clips ? performance.now() / 1000 : 0));
if (flip) s.flip = !s.flip;
return L.base + cell;
}
_buildSprites(cam, sprites) {
const D = this.spriteData; let n = 0; const max = D.length / 48;
const cx = cam.pos[0], cz = cam.pos[2];
for (const s of sprites) {
if (n >= max) break;
const dx = s.x - cx, dz = s.z - cz;
const d2 = dx * dx + dz * dz;
if (d2 > 160 * 160) continue;
const dl = Math.sqrt(d2) || 1, rx = -dz / dl, rz = dx / dl;
const L = this.spriteLayers.get(s.name); if (!L) continue;
const size = L.info.size * (s.scale || 1) * (L.info.dirScale ? L.info.dirScale[s.dir | 0] ?? 1 : 1), hw = size / 2;
if (!s.view && !this.inView([s.x - hw, s.y - 0.1, s.z - hw], [s.x + hw, s.y + size, s.z + hw])) continue;
if (s.fall) {
const F = s.fall.F, R = s.fall.R, sn = Math.sin(s.fall.tilt), cs = Math.cos(s.fall.tilt);
const U = [F[0] * sn * size, cs * size, F[1] * sn * size], by = s.y + 0.03 * Math.min(1, sn * 2);
const layer = this._spriteLayer(L, s), lt = s.light === undefined ? 1 : s.light, o = n * 48;
const bl = [s.x - R[0] * hw, by, s.z - R[1] * hw], br = [s.x + R[0] * hw, by, s.z + R[1] * hw];
const tl = [bl[0] + U[0], bl[1] + U[1], bl[2] + U[2]], tr = [br[0] + U[0], br[1] + U[1], br[2] + U[2]];
const put = (i, p, u, v) => { const k = o + i * 8; D[k] = p[0]; D[k + 1] = p[1]; D[k + 2] = p[2]; D[k + 3] = u; D[k + 4] = v; D[k + 5] = layer; D[k + 6] = lt; D[k + 7] = s.flash ? 2 : 0; };
put(0, bl, 0, 1); put(1, br, 1, 1); put(2, tr, 1, 0); put(3, bl, 0, 1); put(4, tr, 1, 0); put(5, tl, 0, 0);
n++; continue;
}
if (s.lie) {
const f = s.lie.f, sn = s.lie.up[0] * size, cs = s.lie.up[1] * size, layer = this._spriteLayer(L, s), lt = s.light === undefined ? 1 : s.light, o = n * 48, a = s.flip ? 1 : 0;
const put = (i, w, up, u, v) => { const k = o + i * 8; D[k] = s.x - f[1] * w * hw + f[0] * sn * up; D[k + 1] = s.y + cs * up; D[k + 2] = s.z + f[0] * w * hw + f[1] * sn * up; D[k + 3] = u; D[k + 4] = v; D[k + 5] = layer; D[k + 6] = lt; D[k + 7] = s.flash ? 2 : 0; };
put(0, -1, 0, a, 1); put(1, 1, 0, 1 - a, 1); put(2, 1, 1, 1 - a, 0); put(3, -1, 0, a, 1); put(4, 1, 1, 1 - a, 0); put(5, -1, 1, a, 0);
n++; continue;
}
if (s.view) {
const f = cam.fwd, rl = Math.hypot(f[2], f[0]) || 1, R = [-f[2] / rl, 0, f[0] / rl];
const Up = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]];
const layer = this._spriteLayer(L, s), lt = s.light === undefined ? 1 : s.light, o = n * 48;
const C = (a, b) => [s.x + R[0] * a * hw + Up[0] * b * hw, s.y + R[1] * a * hw + Up[1] * b * hw, s.z + R[2] * a * hw + Up[2] * b * hw];
const put = (i, p, u, v) => { const k = o + i * 8; D[k] = p[0]; D[k + 1] = p[1]; D[k + 2] = p[2]; D[k + 3] = u; D[k + 4] = v; D[k + 5] = layer; D[k + 6] = lt; D[k + 7] = 0; };
const a = C(-1, -1), b = C(1, -1), c = C(1, 1), d = C(-1, 1);
put(0, a, 0, 1); put(1, b, 1, 1); put(2, c, 1, 0); put(3, a, 0, 1); put(4, c, 1, 0); put(5, d, 0, 0);
n++; continue;
}
const look = L.info.looks ? (s.look || 0) % L.info.looks : -1; let T = 1, first = 0;
if (look >= 0 && L.info.tiles) { const px = size / dl * this.rh / (2 * Math.tan(cam.fov / 2)); T = px > 170 ? 4 : px > 80 ? 2 : 1; first = look * 21 + (T === 4 ? 5 : T === 2 ? 1 : 0); }
if (T > 1) {
const lt = s.light === undefined ? 1 : s.light, yb = s.y - size * (1.5 / 64), q = size / T;
for (let j = 0; j < T && n < max; j++) for (let i = 0; i < T && n < max; i++) {
const a = -hw + i * q, b = a + q, y1 = yb + size - j * q, y0 = y1 - q, layer = L.base + first + j * T + i, o = n * 48;
const put = (k, w, y, u, v) => { k = o + k * 8; D[k] = s.x + rx * w; D[k + 1] = y; D[k + 2] = s.z + rz * w; D[k + 3] = u; D[k + 4] = v; D[k + 5] = layer; D[k + 6] = lt; D[k + 7] = s.flash ? 2 : 0; };
put(0, a, y0, 0, 1); put(1, b, y0, 1, 1); put(2, b, y1, 1, 0); put(3, a, y0, 0, 1); put(4, b, y1, 1, 0); put(5, a, y1, 0, 0); n++;
}
continue;
}
const layer = look >= 0 ? L.base + (L.info.tiles ? first : look) : this._spriteLayer(L, s);
const x0 = s.x - rx * hw, z0 = s.z - rz * hw, x1 = s.x + rx * hw, z1 = s.z + rz * hw;
const y0 = s.y - size * (1.5 / 64), y1 = y0 + size;
const lt = s.light === undefined ? 1 : s.light, fl = s.emissive ? +s.emissive : s.flash ? 2 : 0;
const u0 = s.flip ? 1 : 0, u1 = s.flip ? 0 : 1;
const o = n * 48;
const put = (i, x, y, z, u, v) => { const k = o + i * 8; D[k] = x; D[k + 1] = y; D[k + 2] = z; D[k + 3] = u; D[k + 4] = v; D[k + 5] = layer; D[k + 6] = lt; D[k + 7] = fl; };
put(0, x0, y0, z0, u0, 1); put(1, x1, y0, z1, u1, 1); put(2, x1, y1, z1, u1, 0);
put(3, x0, y0, z0, u0, 1); put(4, x1, y1, z1, u1, 0); put(5, x0, y1, z0, u0, 0);
n++;
}
return n;
}
project(p) {
const m = this.lastVP; if (!m) return null;
const x = m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12];
const y = m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13];
const w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15];
if (w <= 0.01) return null;
return [(x / w * 0.5 + 0.5) * this.canvas.clientWidth, (1 - (y / w * 0.5 + 0.5)) * this.canvas.clientHeight];
}
}
function gl_fix_sprite_wrap(gl, t) {
gl.bindTexture(gl.TEXTURE_2D_ARRAY, t);
gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
}
G.Renderer = Renderer;
})();
;
(function () {
'use strict';
const OCC = 0.25, UNDER = 0.12;
class LightBaker {
constructor(physics, world) { this.ph = physics; this.world = world; }
gatherLights() {
const L = G.data.lighting, out = [];
const H = G.data.house;
for (const r of H.rooms) {
if (r.light === false || (r.light !== true && L.roomLights.off.includes(r.name))) continue;
const lv = H.levels[r.lv];
const w = r.rect[2] - r.rect[0], d = r.rect[3] - r.rect[1];
const ceil = r.name === 'Great Room' ? 5.0 : (r.lv === 'upper' ? 5.05 : lv.y + 2.45);
const rad = Math.min(L.roomLights.maxRadius, Math.max(L.roomLights.minRadius, Math.hypot(w, d) * L.roomLights.radiusScale));
out.push({ pos: [(r.rect[0] + r.rect[2]) / 2, ceil, (r.rect[1] + r.rect[3]) / 2], color: L.roomLights.color, intensity: L.roomLights.intensity, radius: rad });
}
for (const d of (G.data.site && G.data.site.decks) || []) {
if (!d.roof || d.roof.light === false) continue;
const r = d.rect, rad = Math.min(L.roomLights.maxRadius, Math.max(L.roomLights.minRadius, Math.hypot(r[2] - r[0], r[3] - r[1]) * L.roomLights.radiusScale));
out.push({ pos: [(r[0] + r[2]) / 2, d.top + G.deck.height(d) - 0.35, (r[1] + r[3]) / 2], color: L.roomLights.color, intensity: L.roomLights.intensity, radius: rad });
}
const rot = (face, o) => { switch (face || 'n') { case 'n': return o; case 'e': return [-o[2], o[1], o[0]]; case 's': return [-o[0], o[1], -o[2]]; case 'w': return [o[2], o[1], -o[0]]; default: return G.props.turn(face, o); } };
for (const s of this.world.staticSprites) {
const def = L.spriteLights[s.name]; if (!def) continue;
out.push({ pos: [s.x + def.offset[0], s.y + def.offset[1], s.z + def.offset[2]], color: def.color, intensity: def.intensity, radius: def.radius });
}
for (const p of G.data.props) {
const def = L.propLights[p.type]; if (!def) continue;
if (p.off === true) continue;
const o = rot(p.face || 'n', p.type === 'wall_lantern' && p.y !== undefined ? [def.offset[0], p.y - 0.05, def.offset[2]] : def.hang !== undefined ? [def.offset[0], (p.y || def.hang) - (def.drop ? p.drop || def.drop : 0) + def.offset[1], def.offset[2]] : def.offset);
out.push({ pos: [p.at[0] + o[0], p.at[1] + o[1], p.at[2] + o[2]], color: def.color, intensity: def.intensity, radius: def.radius });
}
for (const f of L.fixtures) out.push(f);
return out;
}
buildOccupancy(V) {
const nx = Math.ceil((V.max[0] - V.min[0]) / OCC), ny = Math.ceil((V.max[1] - V.min[1]) / OCC), nz = Math.ceil((V.max[2] - V.min[2]) / OCC);
const occ = new Uint8Array(nx * ny * nz);
const blockers = new Set(['wall', 'floor', 'ceiling', 'stair', 'deck', 'pool', 'stone', 'post', 'glass']);
const boxes = this.ph.colliders.filter((c) => c.solid && blockers.has(c.tag));
for (const d of this.world.doorDefs || []) {
if (d.startOpen || d.extLow === null || d.extLow === undefined || d.wallLow === undefined) continue;
const n0 = Math.min(d.wallLow, d.wallHigh), n1 = Math.max(d.wallLow, d.wallHigh);
boxes.push(d.axis === 'x' ? { min: [d.o0, d.y0, n0], max: [d.o1, d.y1, n1] } : { min: [n0, d.y0, d.o0], max: [n1, d.y1, d.o1] });
}
for (const c of boxes) {
const i0 = Math.max(0, Math.floor((c.min[0] - V.min[0]) / OCC)), i1 = Math.min(nx - 1, Math.floor((c.max[0] - V.min[0] - 1e-4) / OCC));
const j0 = Math.max(0, Math.floor((c.min[1] - V.min[1]) / OCC)), j1 = Math.min(ny - 1, Math.floor((c.max[1] - V.min[1] - 1e-4) / OCC));
const k0 = Math.max(0, Math.floor((c.min[2] - V.min[2]) / OCC)), k1 = Math.min(nz - 1, Math.floor((c.max[2] - V.min[2] - 1e-4) / OCC));
for (let k = k0; k <= k1; k++) for (let j = j0; j <= j1; j++) { const row = (k * ny + j) * nx; for (let i = i0; i <= i1; i++) occ[row + i] = 1; }
}
for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) {
const x = V.min[0] + (i + 0.5) * OCC, z = V.min[2] + (k + 0.5) * OCC; const th = this.ph.terrainAt(x, z); if (th === null) continue;
const jt = Math.min(ny, Math.floor((th - V.min[1]) / OCC)); for (let j = 0; j < jt; j++) occ[(k * ny + j) * nx + i] = 1;
}
return { occ, nx, ny, nz };
}
bake() {
const t0 = performance.now();
const V = G.data.lighting.volume, cs = V.cell, cy = V.cellY || cs;
const nx = Math.round((V.max[0] - V.min[0]) / cs), ny = Math.round((V.max[1] - V.min[1]) / cy), nz = Math.round((V.max[2] - V.min[2]) / cs);
const acc = new Float32Array(nx * ny * nz * 3);
const O = this.buildOccupancy(V);
const blocked = (x, y, z) => {
const i = Math.floor((x - V.min[0]) / OCC), j = Math.floor((y - V.min[1]) / OCC), k = Math.floor((z - V.min[2]) / OCC);
if (i < 0 || j < 0 || k < 0 || i >= O.nx || j >= O.ny || k >= O.nz) return false;
return O.occ[(k * O.ny + j) * O.nx + i] === 1;
};
const lights = this.gatherLights();
for (const L of lights) {
if (!blocked(L.pos[0], L.pos[1], L.pos[2])) continue;
let best = null;
for (const [ax, sg] of [[0, 1], [0, -1], [2, 1], [2, -1], [1, -1], [1, 1]]) {
for (let s = 0.05; s <= 0.6; s += 0.05) { const q = L.pos.slice(); q[ax] += sg * s; if (!blocked(q[0], q[1], q[2])) { if (!best || s < best.s) best = { s, ax, sg }; break; } }
}
if (best) L.pos[best.ax] += best.sg * (best.s + 0.15);
}
for (const L of lights) {
const [lx, ly, lz] = L.pos, R = L.radius;
const i0 = Math.max(0, Math.floor((lx - R - V.min[0]) / cs)), i1 = Math.min(nx - 1, Math.floor((lx + R - V.min[0]) / cs));
const j0 = Math.max(0, Math.floor((ly - R - V.min[1]) / cy)), j1 = Math.min(ny - 1, Math.floor((ly + R - V.min[1]) / cy));
const k0 = Math.max(0, Math.floor((lz - R - V.min[2]) / cs)), k1 = Math.min(nz - 1, Math.floor((lz + R - V.min[2]) / cs));
for (let k = k0; k <= k1; k++) for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
const x = V.min[0] + (i + 0.5) * cs, y = V.min[1] + (j + 0.5) * cy, z = V.min[2] + (k + 0.5) * cs;
const dx = x - lx, dy = y - ly, dz = z - lz, d = Math.hypot(dx, dy, dz);
if (d >= R) continue;
if (blocked(x, y, z)) continue;
let lit = true; const steps = Math.floor((d - 0.02) / 0.1);
for (let s = 1; s <= steps; s++) { const t = (s * 0.1) / d; if (blocked(lx + dx * t, ly + dy * t, lz + dz * t)) { lit = false; break; } }
if (!lit) continue;
const f = (1 - d / R); const e = L.intensity * f * f;
const o = ((k * ny + j) * nx + i) * 3;
acc[o] += L.color[0] * e; acc[o + 1] += L.color[1] * e; acc[o + 2] += L.color[2] * e;
}
}
for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) {
const x = V.min[0] + (i + 0.5) * cs, z = V.min[2] + (k + 0.5) * cs; let me = blocked(x, V.min[1] + 0.5 * cy, z);
for (let j = 0; j + 1 < ny; j++) {
const hi = blocked(x, V.min[1] + (j + 1.5) * cy, z), o = ((k * ny + j) * nx + i) * 3;
if (me && !hi) for (let c = 0; c < 3; c++) acc[o + c] = acc[o + nx * 3 + c]; else if (!me && hi) for (let c = 0; c < 3; c++) acc[o + c] *= UNDER;
me = hi;
}
}
const data = new Uint8Array(nx * ny * nz * 4);
for (let n = 0, m = nx * ny * nz; n < m; n++) {
data[n * 4] = Math.min(255, acc[n * 3] * 127.5); data[n * 4 + 1] = Math.min(255, acc[n * 3 + 1] * 127.5); data[n * 4 + 2] = Math.min(255, acc[n * 3 + 2] * 127.5); data[n * 4 + 3] = 255;
}
{ const W = this.world, S = [[-3.2, -0.15, -2], [-0.15, 2.9, 1], [2.9, 5.7, 4]];
for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) for (const [a, b, y] of S) if (W.isIndoors(V.min[0] + (i + 0.5) * cs, y, V.min[2] + (k + 0.5) * cs)) for (let j = Math.max(0, Math.ceil((a - V.min[1]) / cy - 0.5)); j < ny && V.min[1] + (j + 0.5) * cy < b; j++) data[((k * ny + j) * nx + i) * 4 + 3] = 0; }
this.stats = { lights: lights.length, cells: nx * ny * nz, ms: Math.round(performance.now() - t0) };
return { data, dims: [nx, ny, nz], min: V.min, size: [nx * cs, ny * cy, nz * cs] };
}
}
G.LightBaker = LightBaker;
})();
;
(function () {
'use strict';
const hex = (h) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
const patterns = [
{ id: 0, name: 'Bayer 2x2', note: 'chunky ordered' },
{ id: 1, name: 'Bayer 4x4', note: 'classic ordered' },
{ id: 2, name: 'Bayer 8x8', note: 'fine ordered' },
{ id: 3, name: 'Cluster dot', note: 'newsprint 4x4' },
{ id: 4, name: 'Halftone', note: 'rotated dots' },
{ id: 5, name: 'Blue noise', note: 'interleaved gradient' },
{ id: 6, name: 'White noise', note: 'static, animated' },
{ id: 7, name: 'Scanlines', note: 'horizontal lines' },
{ id: 8, name: 'Vertical lines', note: 'columns' },
{ id: 9, name: 'Crosshatch', note: 'pen and ink' },
{ id: 10, name: 'Diamond', note: 'rhombus grid' },
{ id: 11, name: 'Checker', note: '2-step' },
{ id: 12, name: 'Waves', note: 'wobbly lines' },
{ id: 13, name: 'Posterise', note: 'no dither, just bands' },
{ id: 14, name: 'PSX 4x4', note: 'the console\'s own matrix' },
];
const palettes = [
{ name: 'Full colour', kind: 'levels' },
{ name: 'PSX 15-bit', kind: 'levels', levels: 32, note: '32 per channel' },
{ name: 'Greyscale', kind: 'grey' },
{ name: '1-bit bone', kind: 'ramp', colors: ['#0b0b0f', '#d8d2c4'] },
{ name: 'Mac classic', kind: 'ramp', colors: ['#000000', '#ffffff'] },
{ name: 'Game Boy', kind: 'ramp', colors: ['#0f380f', '#306230', '#8bac0f', '#9bbc0f'] },
{ name: 'Amber CRT', kind: 'ramp', colors: ['#0a0500', '#4a2500', '#b06000', '#ffb000'] },
{ name: 'Green phosphor', kind: 'ramp', colors: ['#000a02', '#0b3d12', '#1f8a2e', '#7dff8a'] },
{ name: 'Sepia', kind: 'ramp', colors: ['#120c08', '#3d2a1c', '#7a5a3c', '#b89870', '#efe0c4'] },
{ name: 'Bone & blood', kind: 'ramp', colors: ['#08060a', '#3a0d12', '#7a1d1f', '#b79e86', '#e8dcc8'] },
{ name: 'Midnight', kind: 'ramp', colors: ['#03040a', '#101a33', '#2d4a73', '#7d9cc0', '#dfe8f2'] },
{ name: 'CGA', kind: 'free', colors: ['#000000', '#55ffff', '#ff55ff', '#ffffff'] },
{ name: 'PICO-8', kind: 'free', colors: ['#000000', '#1d2b53', '#7e2553', '#008751', '#ab5236', '#5f574f', '#c2c3c7', '#fff1e8', '#ff004d', '#ffa300', '#ffec27', '#00e436', '#29adff', '#83769c', '#ff77a8', '#ffccaa'] },
{ name: 'EGA 16', kind: 'free', colors: ['#000000', '#0000aa', '#00aa00', '#00aaaa', '#aa0000', '#aa00aa', '#aa5500', '#aaaaaa', '#555555', '#5555ff', '#55ff55', '#55ffff', '#ff5555', '#ff55ff', '#ffff55', '#ffffff'] },
];
const VS = `#version 300 es
  const vec2 P[3] = vec2[3](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
  void main(){ gl_Position = vec4(P[gl_VertexID], 0.0, 1.0); }`;
const FS = `#version 300 es
  precision highp float;
  uniform sampler2D uSrc; uniform vec2 uSrcSize; uniform vec2 uDstSize;
  uniform int uPattern; uniform float uScale; uniform float uLevels; uniform float uTime;
  uniform int uKind; uniform int uPalN; uniform vec3 uPal[16];
  out vec4 o;
  float bayer2(vec2 a){ a = floor(a); return fract(a.x * 0.5 + a.y * a.y * 0.75); }
  float bayer4(vec2 a){ return bayer2(0.5 * a) * 0.25 + bayer2(a); }
  float bayer8(vec2 a){ return bayer4(0.5 * a) * 0.25 + bayer2(a); }
  float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  const float PSX[16] = float[16](-4.,0.,-3.,1., 2.,-2.,3.,-1., -3.,1.,-4.,0., 3.,-1.,2.,-2.);
  const float CL[16] = float[16](12.,5.,6.,13., 4.,0.,1.,7., 11.,3.,2.,8., 15.,10.,9.,14.);
  float threshold(vec2 p){
    if (uPattern == 0) return bayer2(p);
    if (uPattern == 1) return bayer4(p);
    if (uPattern == 2) return bayer8(p);
    if (uPattern == 3) { ivec2 q = ivec2(mod(p, 4.0)); return (CL[q.y * 4 + q.x] + 0.5) / 16.0; }
    if (uPattern == 4) { vec2 r = mat2(0.7071, -0.7071, 0.7071, 0.7071) * p / 4.0; vec2 c = fract(r) - 0.5; return clamp(length(c) * 1.41, 0.0, 1.0); }
    if (uPattern == 5) return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    if (uPattern == 6) return hash(p + floor(uTime * 24.0) * vec2(17.0, 31.0));
    if (uPattern == 7) return (mod(p.y, 3.0) + 0.5) / 3.0;
    if (uPattern == 8) return (mod(p.x, 3.0) + 0.5) / 3.0;
    if (uPattern == 9) { float a = fract((p.x + p.y) / 4.0), b = fract((p.x - p.y) / 4.0); return min(a, b) * 1.6; }
    if (uPattern == 10) return abs(fract(p.x / 4.0) - 0.5) + abs(fract(p.y / 4.0) - 0.5);
    if (uPattern == 11) return mod(p.x + p.y, 2.0) * 0.5 + 0.25;
    if (uPattern == 12) return fract(p.y / 4.0 + sin(p.x * 0.35) * 0.45);
    if (uPattern == 14) { ivec2 q = ivec2(mod(p, 4.0)); return 0.5 + PSX[q.y * 4 + q.x] / 8.0; }   // GPU offsets (-4..+3)/255 before 5-bit truncation
    return 0.5;
  }
  void main(){
    vec2 sp = floor(gl_FragCoord.xy * uSrcSize / uDstSize);
    vec3 c = texelFetch(uSrc, ivec2(sp), 0).rgb;
    // the pattern's grid: uScale game pixels a cell (below 1 it's finer than the game's pixels: a 0.5 cell is half a
    // game pixel, drawn in screen pixels - the colour still comes from the game pixel)
    float t = threshold(floor(gl_FragCoord.xy * uSrcSize / uDstSize / max(0.05, uScale)));
    float L = max(2.0, uLevels);
    vec3 outc;
    if (uKind == 0) {                       // per-channel levels
      outc = floor(c * (L - 1.0) + t) / (L - 1.0);
    } else if (uKind == 1) {                // grey levels
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      outc = vec3(floor(l * (L - 1.0) + t) / (L - 1.0));
    } else if (uKind == 2) {                // ramp palette by brightness
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      l = pow(clamp(l, 0.0, 1.0), 0.8);     // lift the dark end a touch so the scene isn't solid black
      int i = int(clamp(floor(l * float(uPalN - 1) + t), 0.0, float(uPalN - 1)));
      outc = uPal[i];
    } else {                                // free palette: dithered nearest colour
      vec3 d = c + (t - 0.5) * 0.28;
      float best = 1e9; outc = uPal[0];
      for (int i = 0; i < 16; i++) { if (i >= uPalN) break; vec3 e = d - uPal[i]; float k = dot(e, e * vec3(0.30, 0.59, 0.11)); if (k < best) { best = k; outc = uPal[i]; } }
    }
    o = vec4(outc, 1.0);
  }`;
class DitherPass {
constructor(gl) {
this.gl = gl;
const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('dither shader: ' + gl.getShaderInfoLog(s)); return s; };
const p = (this.prog = gl.createProgram());
gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('dither link: ' + gl.getProgramInfoLog(p));
this.u = {}; for (const n of ['uSrc', 'uSrcSize', 'uDstSize', 'uPattern', 'uScale', 'uLevels', 'uTime', 'uKind', 'uPalN', 'uPal']) this.u[n] = gl.getUniformLocation(p, n);
this.vao = gl.createVertexArray();
this.tex = null; this.fbo = null; this.w = 0; this.h = 0;
this.settings = { on: true, pattern: 14, palette: 1, levels: 4, scale: 1 };
}
_target(w, h) {
const gl = this.gl; if (this.tex && this.w === w && this.h === h) return;
if (this.tex) { gl.deleteTexture(this.tex); gl.deleteFramebuffer(this.fbo); }
this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
this.fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex, 0);
this.w = w; this.h = h;
}
draw(srcFbo, w, h, dw, dh, time) {
const gl = this.gl, s = this.settings, pal = palettes[s.palette] || palettes[0];
this._target(w, h);
gl.bindFramebuffer(gl.READ_FRAMEBUFFER, srcFbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.fbo);
gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, dw, dh);
gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
gl.useProgram(this.prog); gl.bindVertexArray(this.vao);
gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex);
const U = this.u;
gl.uniform1i(U.uSrc, 0); gl.uniform2f(U.uSrcSize, w, h); gl.uniform2f(U.uDstSize, dw, dh);
gl.uniform1i(U.uPattern, s.pattern); gl.uniform1f(U.uScale, s.scale); gl.uniform1f(U.uLevels, pal.levels || s.levels); gl.uniform1f(U.uTime, time);
const kind = { levels: 0, grey: 1, ramp: 2, free: 3 }[pal.kind];
const cols = (pal.colors || []).map(hex), flat = new Float32Array(48);
cols.forEach((c, i) => flat.set(c, i * 3));
gl.uniform1i(U.uKind, kind); gl.uniform1i(U.uPalN, cols.length); gl.uniform3fv(U.uPal, flat);
gl.drawArrays(gl.TRIANGLES, 0, 3);
gl.bindVertexArray(null); gl.enable(gl.DEPTH_TEST);
}
}
G.dither = { patterns, palettes, DitherPass };
})();
;
(function () {
'use strict';
class PSXMode {
constructor(renderer, canvas, opts) {
this.r = renderer; this.canvas = canvas; this.opts = opts; this.on = false;
this.prevHeight = renderer.cfg.renderHeight;
renderer.psx = this;
if (opts.startOn !== false) this.set(true, true);
}
set(on, quiet) {
const o = this.opts, r = this.r;
if (on === this.on) return; this.on = on;
if (o.nearest) r.setNearestTextures(on);
if (on) this.prevHeight = r.cfg.renderHeight;
this.canvas.classList.toggle('psx43', on && !!o.aspect43);
document.body.classList.toggle('psx', on);
r.setRenderHeight(on && o.res ? o.res : this.prevHeight);
if (!quiet) G.events.emit('hud:toast', on ? 'PSX mode ON  (P: try PSX 4x4 + PSX 15-bit)' : 'PSX mode OFF');
}
toggle() { this.set(!this.on); }
}
G.PSXMode = PSXMode;
})();
;
(function () {
'use strict';
const VS = `#version 300 es
  out vec2 uv; void main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); uv = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
const FS = `#version 300 es
  precision highp float; in vec2 uv; out vec4 o; uniform sampler2D uNow, uWas; uniform float uK, uT, uAsp, uTrail;
  void main(){
    float k = uK, a = 0.075 * k * sin(uT * 0.73) + 0.03 * k * sin(uT * 1.31 + 2.0);          // leaning one way, then the other
    vec2 q = (uv - 0.5) * vec2(uAsp, 1.0); q = mat2(cos(a), sin(a), -sin(a), cos(a)) * q;
    q *= 1.0 - 0.13 * min(k, 2.0) - 0.035 * k * sin(uT * 1.1);                                 // in and out (and close enough that no edge shows)
    vec2 p = q / vec2(uAsp, 1.0) + 0.5;
    p += 0.007 * k * vec2(sin(p.y * 9.0 + uT * 1.9), cos(p.x * 8.0 + uT * 1.5));              // swimming
    vec2 d = vec2(0.020 + 0.016 * sin(uT * 0.9), 0.007 * sin(uT * 1.3)) * k;                   // seeing double
    vec3 c = texture(uNow, clamp(p - d * 0.4, 0.002, 0.998)).rgb * 0.62 + texture(uNow, clamp(p + d, 0.002, 0.998)).rgb * 0.38;
    c = mix(c, c * vec3(1.10, 1.02, 0.84), min(1.0, k * 0.6));                                  // a warm glow
    o = vec4(mix(c, texture(uWas, uv).rgb, uTrail), 1.0);
  }`;
class DrunkPass {
init(gl) {
const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
const p = this.p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
this.u = {}; for (const n of ['uNow', 'uWas', 'uK', 'uT', 'uAsp', 'uTrail']) this.u[n] = gl.getUniformLocation(p, n); this.vao = gl.createVertexArray(); this.tex = [gl.createTexture(), gl.createTexture()];
}
copy(gl, t, w, h) { gl.bindTexture(gl.TEXTURE_2D, t); gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, w, h); }
draw(gl, fbo, w, h, k, t) {
if (!this.p) this.init(gl); gl.activeTexture(gl.TEXTURE0);
if (this.w !== w || this.h !== h) { this.w = w; this.h = h; this.fresh = true; for (const x of this.tex) { gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v); } }
if (t - (this.last ?? -9) > 0.3) this.fresh = true;
gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, w, h); this.copy(gl, this.tex[0], w, h);
const cull = gl.isEnabled(gl.CULL_FACE), blend = gl.isEnabled(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.depthMask(false);
const dt = Math.max(0.001, Math.min(0.1, t - (this.last ?? t))); this.last = t; const U = this.u; gl.useProgram(this.p); gl.uniform1i(U.uNow, 0); gl.uniform1i(U.uWas, 1); gl.uniform1f(U.uK, Math.min(4, k)); gl.uniform1f(U.uT, t % 6000); gl.uniform1f(U.uAsp, w / h);
gl.uniform1f(U.uTrail, this.fresh ? 0 : Math.min(0.85, Math.pow(0.0004, dt) * Math.min(1, k) * 0.9)); this.fresh = false;
gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex[0]); gl.activeTexture(gl.TEXTURE1); const was1 = gl.getParameter(gl.TEXTURE_BINDING_2D); gl.bindTexture(gl.TEXTURE_2D, this.tex[1]);
gl.bindVertexArray(this.vao); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindTexture(gl.TEXTURE_2D, was1); gl.activeTexture(gl.TEXTURE0); this.copy(gl, this.tex[1], w, h);
if (blend) gl.enable(gl.BLEND); if (cull) gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
}
}
G.DrunkPass = DrunkPass;
})();
;
(function () {
'use strict';
const DUCK_MIN = 1.0;
const CELL = 2;
const NOT_STANDABLE = new Set(['glass', 'door', 'rail', 'bound', 'pool-lip']);
const standable = (c) => c.solid && !c.door && !c.npcOnly && !c.playerOnly && !NOT_STANDABLE.has(c.tag);
class Physics {
constructor() {
this.colliders = []; this.hash = new Map(); this.terrain = null; this.water = [];
this.gravity = 18;
}
key(i, j) { return i * 73856093 ^ j * 19349663; }
add(c) {
c.enabled = c.enabled !== false; c.solid = c.solid !== false; c.walkable = c.walkable !== false;
c.id = this.nextId = (this.nextId || 0) + 1; if (this.grp) c.grp = this.grp; this.colliders.push(c);
const i0 = Math.floor(c.min[0] / CELL), i1 = Math.floor(c.max[0] / CELL);
const j0 = Math.floor(c.min[2] / CELL), j1 = Math.floor(c.max[2] / CELL);
for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
const k = this.key(i, j); if (!this.hash.has(k)) this.hash.set(k, []); this.hash.get(k).push(c);
}
return c;
}
removeGroup(g) {
this.colliders = this.colliders.filter((c) => c.grp !== g);
for (const [k, l] of this.hash) if (l.some((c) => c.grp === g)) this.hash.set(k, l.filter((c) => c.grp !== g));
}
query(x0, z0, x1, z1, out = []) {
out.length = 0; const seen = this._seen || (this._seen = new Set()); seen.clear();
for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++)
for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) {
const l = this.hash.get(this.key(i, j)); if (!l) continue;
for (const c of l) {
if (seen.has(c.id) || !c.enabled) continue; seen.add(c.id);
if (c.max[0] <= x0 || c.min[0] >= x1 || c.max[2] <= z0 || c.min[2] >= z1) continue;
out.push(c);
}
}
return out;
}
terrainAt(x, z) { return this.terrain ? this.terrain.heightAt(x, z) : null; }
addWater(rect) { this.water.push(rect); }
waterAt(x, z) {
for (const w of this.water) if (x > w.x0 && x < w.x1 && z > w.z0 && z < w.z1) return w;
return null;
}
groundAt(x, z, yRef, step = 0.45, r = 0.12, ignoreDoors = false, climb = false) {
let best = -Infinity;
const th = this.terrainAt(x, z);
if (th !== null && th <= yRef + step) best = th;
const l = this.query(x - r, z - r, x + r, z + r, this._q || (this._q = []));
for (const c of l) {
if (!c.walkable && !(climb && standable(c))) continue;
if (ignoreDoors && c.door) continue;
const top = c.max[1];
if (top <= yRef + step && top > best) best = top;
}
return best;
}
surfacesAt(x, z, r = 0.05) {
const hs = [];
const th = this.terrainAt(x, z); if (th !== null) hs.push(th);
for (const c of this.query(x - r, z - r, x + r, z + r, [])) if (c.walkable && !c.door) hs.push(c.max[1]);
hs.sort((a, b) => a - b);
const out = [];
for (const h of hs) if (!out.length || h - out[out.length - 1] > 0.12) out.push(h); else out[out.length - 1] = Math.max(out[out.length - 1], h);
return out;
}
blocked(x, z, r, y, h, step = 0.45, opts = {}) {
const l = this.query(x - r, z - r, x + r, z + r, this._q2 || (this._q2 = []));
for (const c of l) {
if (!c.solid) continue;
if (opts.ignoreDoors && c.door) continue;
if (c.npcOnly && (opts.player || opts.nav)) continue;
if (c.playerOnly && !opts.player) continue;
if (c.max[1] <= y + step + 0.001) continue;
if (c.min[1] >= y + h) continue;
return c;
}
if (this.terrain && !opts.noTerrain) {
for (const [ox, oz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) {
const th = this.terrainAt(x + ox, z + oz);
if (th !== null && th > y + step && th < y + h + 3) return { terrain: true };
}
}
return null;
}
duckFit(b, y, o) {
if (!b.hFull) b.hFull = b.h;
for (let h = Math.min(b.h, b.hFull) - 0.05; h >= DUCK_MIN; h -= 0.05) if (!this.blocked(b.x, b.z, b.r, y, h, b.step, o)) return h;
return 0;
}
tuck(b, x, z, o) {
if (!b.isPlayer || b.grounded) return false; if (!b.hFull) b.hFull = b.h;
for (let h = Math.min(b.h, b.hFull) - 0.05; h >= DUCK_MIN; h -= 0.05) if (!this.blocked(x, z, b.r, b.y, h, b.step, o)) { b.h = h; return true; }
return false;
}
move(b, dx, dz, dt) {
if (b.noclip) { b.x += dx; b.z += dz; return; }
const o0 = b.isPlayer ? { player: true, noTerrain: true } : { noTerrain: true };
for (let k = 0; k < 4; k++) {
const c = this.blocked(b.x, b.z, b.r, b.y, b.h, b.step, o0); if (!c || c.terrain) break;
const pen = [[(b.x + b.r) - c.min[0], -1, 0], [c.max[0] - (b.x - b.r), 1, 0], [(b.z + b.r) - c.min[2], -1, 2], [c.max[2] - (b.z - b.r), 1, 2]].sort((p, q) => p[0] - q[0])[0];
const up = c.max[1] - b.y, down = (b.y + b.h) - c.min[1];
const x0 = b.x, y0 = b.y, z0 = b.z;
if (pen[0] <= 0.35) { if (pen[2] === 0) b.x += pen[1] * (pen[0] + 0.01); else b.z += pen[1] * (pen[0] + 0.01); }
else if (down < up && down <= 1.2 && b.y - down - 0.01 >= this.groundAt(b.x, b.z, b.y, 0.02, b.r * 0.6, false, b.isPlayer) - 0.001) { b.y -= down + 0.01; b.vy = Math.min(b.vy, 0); }
else if (up <= 0.6) { b.y = c.max[1]; b.vy = Math.max(b.vy, 0); }
else if (b._safe && Math.hypot(b._safe[0] - b.x, b._safe[2] - b.z) < 1 && Math.abs(b._safe[1] - b.y) < 0.6) { b.x = b._safe[0]; b.y = b._safe[1]; b.z = b._safe[2]; b.vy = 0; }
else break;
if (b.isPlayer && G.events) G.events.emit('physics:nudge', { d: Math.hypot(b.x - x0, b.y - y0, b.z - z0), what: c.tag || (c.door ? 'door' : 'something'), from: [x0, y0, z0], to: [b.x, b.y, b.z] });
}
const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.15));
const sx = dx / steps, sz = dz / steps;
let hit = false;
for (let i = 0; i < steps; i++) {
const o = b.isPlayer ? this._po || (this._po = { player: true }) : b.climbs ? o0 : undefined;
const px = b.x, pz = b.z, py = b.y;
if (sx && !this.blocked(b.x + sx, b.z, b.r, b.y, b.h, b.step, o)) b.x += sx; else if (sx && this.tuck(b, b.x + sx, b.z, o0)) b.x += sx; else if (sx) hit = true;
if (sz && !this.blocked(b.x, b.z + sz, b.r, b.y, b.h, b.step, o)) b.z += sz; else if (sz && this.tuck(b, b.x, b.z + sz, o0)) b.z += sz; else if (sz) hit = true;
const g = this.groundAt(b.x, b.z, b.y, b.step, b.r * 0.6, false, b.isPlayer);
if (g > b.y + 0.02 && this.blocked(b.x, b.z, b.r, g, b.h, b.step, o0)) {
const hc = b.isPlayer ? this.duckFit(b, g, o0) : 0;
if (hc) b.h = hc; else { b.x = px; b.z = pz; b.y = py; hit = true; continue; }
}
if (g > b.y - 0.001) { b.y = g; b.vy = Math.max(0, b.vy); b.grounded = true; }
else if (b.grounded && b.vy <= 0 && b.y - g < 0.5) { b.y = g; }
}
const g = this.groundAt(b.x, b.z, b.y, 0.02, b.r * 0.6, false, b.isPlayer);
if (b.y > g + 0.001 || b.vy > 0) {
b.vy -= this.gravity * dt; b.y += b.vy * dt;
const head = this.blocked(b.x, b.z, b.r * 0.8, b.y, b.h, 0.0, { noTerrain: true });
if (head && b.vy > 0) {
b.vy = 0;
if (head.min && head.min[1] > b.y + b.step) b.y = Math.max(g, head.min[1] - b.h - 0.005);
}
if (b.y <= g) { b.y = g; b.vy = 0; b.grounded = true; } else b.grounded = false;
} else { b.grounded = true; b.vy = 0; }
if (b.y < -60) { b.y = 5; b.vy = 0; }
if (b.hFull && b.h < b.hFull) { const nh = Math.min(b.hFull, b.h + dt * 3); if (!this.blocked(b.x, b.z, b.r, b.y, nh, b.step, o0)) b.h = nh; }
if (b.grounded && !this.blocked(b.x, b.z, b.r, b.y, b.h, b.step, o0)) b._safe = [b.x, b.y, b.z];
b.hitWall = hit;
const w = this.waterAt(b.x, b.z); b.inWater = !!(w && b.y < w.level - 0.2);
}
lightSpan(p, reach = 8) {
const slab = (c) => c.solid !== false && (c.tag === 'floor' || c.tag === 'ceiling' || c.tag === 'deck');
const dn = this.raycast(p, [0, -1, 0], reach, slab), up = this.raycast(p, [0, 1, 0], reach, slab);
return [dn && dn.t > 0 ? dn.c.max[1] - 0.05 : -1e6, up && up.t > 0 ? up.c.min[1] + 0.05 : 1e6];
}
raycast(o, d, maxT, filter) {
let best = null;
const x0 = Math.min(o[0], o[0] + d[0] * maxT), x1 = Math.max(o[0], o[0] + d[0] * maxT);
const z0 = Math.min(o[2], o[2] + d[2] * maxT), z1 = Math.max(o[2], o[2] + d[2] * maxT);
for (const c of this.query(x0 - 0.1, z0 - 0.1, x1 + 0.1, z1 + 0.1, [])) {
if (filter && !filter(c)) continue;
const t = G.math.rayAABB(o, d, c.min, c.max);
if (t >= 0 && t <= maxT && (!best || t < best.t)) best = { c, t };
}
return best;
}
}
G.Physics = Physics;
})();
;
(function () {
'use strict';
class Heap {
constructor() { this.a = []; this.p = []; }
push(v, pr) {
const a = this.a, p = this.p; a.push(v); p.push(pr); let i = a.length - 1;
while (i > 0) { const j = (i - 1) >> 1; if (p[j] <= p[i]) break; [a[i], a[j]] = [a[j], a[i]]; [p[i], p[j]] = [p[j], p[i]]; i = j; }
}
pop() {
const a = this.a, p = this.p; const top = a[0]; const lv = a.pop(), lp = p.pop();
if (a.length) {
a[0] = lv; p[0] = lp; let i = 0;
for (;;) {
const l = 2 * i + 1, r = l + 1; let m = i;
if (l < a.length && p[l] < p[m]) m = l; if (r < a.length && p[r] < p[m]) m = r;
if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; [p[i], p[m]] = [p[m], p[i]]; i = m;
}
}
return top;
}
get size() { return this.a.length; }
}
const NUDGE = [[0, 0.18], [0, -0.18], [0.18, 0], [-0.18, 0], [0, 0.3], [0, -0.3], [0.3, 0], [-0.3, 0], [0.18, 0.18], [-0.18, 0.18], [0.18, -0.18], [-0.18, -0.18]];
class NavGrid {
constructor(physics, bounds, opts = {}) {
this.ph = physics; this.cs = opts.cell || 0.5;
this.x0 = bounds.x0; this.z0 = bounds.z0;
this.nx = Math.ceil((bounds.x1 - bounds.x0) / this.cs); this.nz = Math.ceil((bounds.z1 - bounds.z0) / this.cs);
this.radius = opts.radius || 0.2; this.height = opts.height || 1.5; this.maxRise = opts.maxRise || 0.4;
this.cellNodes = new Array(this.nx * this.nz);
this.nodes = { x: [], y: [], z: [], cell: [], door: [], water: [], edges: [] };
}
build() { for (const s of this.steps()) void s; return this; }
* steps() {
const t0 = performance.now();
const N = this.nodes, cs = this.cs, ph = this.ph, r = this.radius;
const doors = ph.colliders.filter((c) => c.door);
for (let j = 0; j < this.nz; j++) { yield; for (let i = 0; i < this.nx; i++) {
const cx = this.x0 + (i + 0.5) * cs, cz = this.z0 + (j + 0.5) * cs;
if (G.data.site && !G.ground.allowed(G.data.site, cx, cz)) continue;
const hs = ph.surfacesAt(cx, cz, 0.05);
const ids = [];
for (const h of hs) {
let x = cx, z = cz, ok = !ph.blocked(x, z, r, h, this.height, 0.25, { ignoreDoors: true, nav: true });
for (let k = 0; !ok && k < NUDGE.length; k++) {
const tx = cx + NUDGE[k][0] * cs, tz = cz + NUDGE[k][1] * cs;
if (Math.abs(ph.groundAt(tx, tz, h, 0.01, 0.05) - h) > 0.06) continue;
if (!ph.blocked(tx, tz, r, h, this.height, 0.25, { ignoreDoors: true, nav: true })) { x = tx; z = tz; ok = true; }
}
if (!ok) continue;
const g = ph.groundAt(x, z, h, 0.01, 0.05);
if (g < h - 0.05) continue;
const w = ph.waterAt(x, z);
let door = -1;
for (const d of doors) {
if (x + r > d.min[0] && x - r < d.max[0] && z + r > d.min[2] && z - r < d.max[2] && h < d.max[1] && h + 1.2 > d.min[1]) { door = d.door.id; break; }
}
if (door >= 0 && doors.find((d) => d.door.id === door).door.locked) continue;
const id = N.x.length;
N.x.push(x); N.y.push(h); N.z.push(z); N.cell.push(j * this.nx + i); N.door.push(door);
N.water.push(w && h < w.level + 0.05 ? 1 : 0); N.edges.push([]);
ids.push(id);
}
if (ids.length) this.cellNodes[j * this.nx + i] = ids;
} }
const dirs = [[1, 0], [0, 1], [1, 1], [1, -1]];
for (let id = 0; id < N.x.length; id++) {
if (id % 400 === 399) yield; const c = N.cell[id], ci = c % this.nx, cj = (c / this.nx) | 0;
for (const [di, dj] of dirs) {
const ni = ci + di, nj = cj + dj; if (ni < 0 || nj < 0 || ni >= this.nx || nj >= this.nz) continue;
const list = this.cellNodes[nj * this.nx + ni]; if (!list) continue;
for (const o of list) {
const dy = Math.abs(N.y[o] - N.y[id]);
if (dy > this.maxRise * (di && dj ? 1.4 : 1)) continue;
if (di && dj) {
if (!this.nodeNear(ci + di, cj, N.y[id], 0.5) || !this.nodeNear(ci, cj + dj, N.y[id], 0.5)) continue;
}
const mx = (N.x[id] + N.x[o]) / 2, mz = (N.z[id] + N.z[o]) / 2, my = Math.max(N.y[id], N.y[o]);
if (ph.blocked(mx, mz, 0.12, my, this.height, 0.3, { ignoreDoors: true, noTerrain: true, nav: true })) continue;
let g = ph.groundAt(mx, mz, my, 0.2, 0.05); if (g === -Infinity) {
const q = (k) => ph.groundAt(N.x[id] + (N.x[o] - N.x[id]) * k, N.z[id] + (N.z[o] - N.z[id]) * k, my, 0.2, 0.1); g = Math.min(q(0.25), q(0.75));
}
if (g < Math.min(N.y[id], N.y[o]) - 0.35) continue;
const cost = Math.hypot(N.x[o] - N.x[id], N.z[o] - N.z[id], dy * 2);
N.edges[id].push(o, cost); N.edges[o].push(id, cost);
}
}
}
const part = N.part = new Int32Array(N.x.length); let parts = 0;
for (let s = 0; s < part.length; s++) {
if (part[s] || N.water[s]) continue;
const q = [s]; part[s] = ++parts;
while (q.length) { const e = N.edges[q.pop()]; for (let k = 0; k < e.length; k += 2) if (!part[e[k]] && !N.water[e[k]]) { part[e[k]] = parts; q.push(e[k]); } }
}
this.buildMs = performance.now() - t0;
G.events.emit('nav:built', { nodes: N.x.length, ms: this.buildMs });
return this;
}
nodeNear(i, j, y, tol) {
if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) return -1;
const l = this.cellNodes[j * this.nx + i]; if (!l) return -1;
let best = -1, bd = tol;
for (const id of l) { const d = Math.abs(this.nodes.y[id] - y); if (d <= bd) { bd = d; best = id; } }
return best;
}
nearest(x, y, z, maxR = 3) {
const ci = Math.floor((x - this.x0) / this.cs), cj = Math.floor((z - this.z0) / this.cs);
const R = Math.ceil(maxR / this.cs); let best = -1, bd = Infinity; const N = this.nodes;
for (let rr = 0; rr <= R; rr++) {
for (let j = cj - rr; j <= cj + rr; j++) for (let i = ci - rr; i <= ci + rr; i++) {
if (Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== rr) continue;
if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) continue;
const l = this.cellNodes[j * this.nx + i]; if (!l) continue;
for (const id of l) {
const dy = N.y[id] - y; if (dy > 0.6 || dy < -1.6) continue;
const d = (N.x[id] - x) ** 2 + (N.z[id] - z) ** 2 + dy * dy * 4;
if (d < bd) { bd = d; best = id; }
}
}
if (best >= 0 && rr >= 1) break;
}
return best;
}
nearestDry(from, x, y, z, maxR = 9) {
const N = this.nodes, want = N.part[from]; if (!want) return -1;
const ci = Math.floor((x - this.x0) / this.cs), cj = Math.floor((z - this.z0) / this.cs), R = Math.ceil(maxR / this.cs); let best = -1, bd = Infinity;
for (let rr = 0; rr <= R && (rr - 1) * this.cs < Math.sqrt(bd); rr++) for (let j = cj - rr; j <= cj + rr; j++) for (let i = ci - rr; i <= ci + rr; i += j === cj - rr || j === cj + rr ? 1 : Math.max(1, 2 * rr)) {
if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) continue;
const l = this.cellNodes[j * this.nx + i]; if (!l) continue;
for (const id of l) if (N.part[id] === want) { const d = (N.x[id] - x) ** 2 + (N.z[id] - z) ** 2 + 6 * (N.y[id] - y) ** 2; if (d < bd) { bd = d; best = id; } }
}
return best;
}
fits(r, h, skip) {
const key = r + '/' + h; this._fits = this._fits || new Map(); if (this._fits.has(key)) return this._fits.get(key);
const N = this.nodes, n = N.x.length, ok = new Uint8Array(n), part = new Int32Array(n), ph = this.ph;
for (let i = 0; i < n; i++) {
const x = N.x[i], y = N.y[i], z = N.z[i]; if (N.water[i] || N.door[i] >= 0 || (skip && skip(x, y, z)) || ph.blocked(x, z, r, y, h, 0.5, { nav: true, noTerrain: true })) continue;
let flat = true; for (const q of [r * 0.5, r]) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const g = ph.groundAt(x + a * q, z + b * q, y, 3, 0.05); if (!(Math.abs(g - y) <= 0.85 * q)) flat = false; } if (flat) ok[i] = 1;
}
let parts = 0; for (let s = 0; s < n; s++) { if (!ok[s] || part[s]) continue; const q = [s]; part[s] = ++parts; while (q.length) { const e = N.edges[q.pop()]; for (let k = 0; k < e.length; k += 2) if (ok[e[k]] && !part[e[k]]) { part[e[k]] = parts; q.push(e[k]); } } }
const edge = new Uint8Array(n); for (let i = 0; i < n; i++) if (ok[i]) { const e = N.edges[i]; let k = 0; for (let q = 0; q < e.length; q += 2) if (ok[e[q]]) k++; if (k < 8) edge[i] = 1; }
const F = { ok, part, edge }; this._fits.set(key, F); return F;
}
nearestFit(F, x, y, z, maxR = 6, want = 0) {
const N = this.nodes, ci = Math.floor((x - this.x0) / this.cs), cj = Math.floor((z - this.z0) / this.cs), R = Math.ceil(maxR / this.cs); let best = -1, bd = maxR * maxR * 1.5;
for (let rr = 0; rr <= R && (rr - 1) * this.cs < Math.sqrt(bd); rr++) for (let j = cj - rr; j <= cj + rr; j++) for (let i = ci - rr; i <= ci + rr; i += j === cj - rr || j === cj + rr ? 1 : Math.max(1, 2 * rr)) {
if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) continue; const l = this.cellNodes[j * this.nx + i]; if (!l) continue;
for (const id of l) if (F.ok[id] && (!want || F.part[id] === want)) { const d = (N.x[id] - x) ** 2 + (N.z[id] - z) ** 2 + 2 * (N.y[id] - y) ** 2; if (d < bd) { bd = d; best = id; } }
}
return best;
}
findPath(a, b, opts = {}) {
if (a < 0 || b < 0) return null;
if (opts.avoidWater && this.nodes.part[a] && this.nodes.part[a] !== this.nodes.part[b]) return null;
const N = this.nodes, n = N.x.length;
const g = this._g || (this._g = new Float32Array(n)); const came = this._c || (this._c = new Int32Array(n));
const stamp = this._s || (this._s = new Uint32Array(n)); this._st = (this._st || 0) + 1; const S = this._st;
const open = new Heap(); const bx = N.x[b], by = N.y[b], bz = N.z[b];
const h = (i) => Math.hypot(N.x[i] - bx, N.z[i] - bz) + Math.abs(N.y[i] - by);
stamp[a] = S; g[a] = 0; came[a] = -1; open.push(a, h(a));
const closed = this._cl || (this._cl = new Uint32Array(n)); let expanded = 0; const maxN = opts.maxNodes || 60000;
while (open.size) {
const cur = open.pop();
if (cur === b) break;
if (closed[cur] === S) continue; closed[cur] = S;
if (++expanded > maxN) return null;
const e = N.edges[cur];
for (let k = 0; k < e.length; k += 2) {
const o = e[k]; if (closed[o] === S) continue;
if (opts.avoidWater && N.water[o]) continue; if (opts.fit && !opts.fit.ok[o]) continue;
let cost = e[k + 1]; if (N.door[o] >= 0) cost += 0.6; if (opts.fit && opts.fit.edge[o]) cost += 1.2;
const ng = g[cur] + cost;
if (stamp[o] !== S || ng < g[o]) { stamp[o] = S; g[o] = ng; came[o] = cur; open.push(o, ng + h(o)); }
}
}
if (stamp[b] !== S) return null;
const path = []; for (let c = b; c !== -1; c = came[c]) path.push(c);
return path.reverse();
}
canSee(a, b, fit) {
const N = this.nodes; const ax = N.x[a], az = N.z[a], bx = N.x[b], bz = N.z[b];
const L = Math.hypot(bx - ax, bz - az); const steps = Math.ceil(L / (this.cs * 0.5));
let y = N.y[a];
for (let s = 1; s <= steps; s++) {
const t = s / steps; const x = ax + (bx - ax) * t, z = az + (bz - az) * t;
const i = Math.floor((x - this.x0) / this.cs), j = Math.floor((z - this.z0) / this.cs);
const id = this.nodeNear(i, j, y, this.maxRise);
if (id < 0 || N.door[id] >= 0 || N.water[id] || (fit && (!fit.ok[id] || (fit.edge[id] && s < steps)))) return false;
y = N.y[id];
if (this.ph.blocked(x, z, this.radius + 0.04, y, this.height, 0.45, { ignoreDoors: true, noTerrain: true, nav: true })) return false;
}
return Math.abs(y - N.y[b]) < 0.3;
}
smooth(path, fit) {
if (!path || path.length < 3) return path;
const out = [path[0]]; let i = 0;
while (i < path.length - 1) {
let j = path.length - 1;
while (j > i + 1 && !this.canSee(path[i], path[j], fit)) j--;
for (let k = i + 1; k < j; k++) if (this.nodes.door[path[k]] >= 0) { j = k; break; }
out.push(path[j]); i = j;
}
return out;
}
randomAnywhere(start, rnd = Math.random, filter) {
if (start < 0) return -1;
const N = this.nodes; this._comp = this._comp || new Map();
let comp = null; for (const [, c] of this._comp) if (c.set.has(start)) { comp = c; break; }
if (!comp) {
const set = new Set([start]), q = [start];
for (let qi = 0; qi < q.length; qi++) { const e = N.edges[q[qi]]; for (let k = 0; k < e.length; k += 2) { const o = e[k]; if (!set.has(o)) { set.add(o); q.push(o); } } }
comp = { set, list: q }; this._comp.set(start, comp);
}
for (let tries = 0; tries < 200; tries++) {
const c = comp.list[Math.floor(rnd() * comp.list.length)];
if (!N.water[c] && (!filter || filter(c))) return c;
}
return -1;
}
randomReachable(start, radius, rnd = Math.random, filter) {
if (start < 0) return -1;
const N = this.nodes; const seen = new Set([start]); const q = [start]; const cand = [];
const sx = N.x[start], sz = N.z[start];
while (q.length && seen.size < 4000) {
const c = q.shift();
if (!N.water[c] && (!filter || filter(c))) cand.push(c);
const e = N.edges[c];
for (let k = 0; k < e.length; k += 2) {
const o = e[k]; if (seen.has(o)) continue;
if ((N.x[o] - sx) ** 2 + (N.z[o] - sz) ** 2 > radius * radius) continue;
seen.add(o); q.push(o);
}
}
return cand.length ? cand[Math.floor(rnd() * cand.length)] : -1;
}
pos(id) { return [this.nodes.x[id], this.nodes.y[id], this.nodes.z[id]]; }
get count() { return this.nodes.x.length; }
}
NavGrid.grounds = () => { const b = (G.data.site && G.data.site.terrainBounds) || { x0: -14, z0: -14, x1: 62, z1: 46 }; return { x0: b.x0 + 1, z0: b.z0 + 1, x1: b.x1 - 1, z1: b.z1 - 1 }; };
G.NavGrid = NavGrid;
})();
;
(function () {
'use strict';
const K = (G.arch = {});
const IN = 0.84, OUT = 1.0;
K.wall = function (mb, ph, w, doorsOut) {
if (Math.abs(w.a[0] - w.b[0]) > 1e-6 && Math.abs(w.a[1] - w.b[1]) > 1e-6) return K.wallAngled(mb, ph, w);
const horiz = Math.abs(w.a[1] - w.b[1]) < 1e-6;
const s0 = horiz ? Math.min(w.a[0], w.b[0]) : Math.min(w.a[1], w.b[1]);
const s1 = horiz ? Math.max(w.a[0], w.b[0]) : Math.max(w.a[1], w.b[1]);
const c = horiz ? w.a[1] : w.a[0], t = w.t, h0 = c - t / 2, h1 = c + t / 2;
const dir = horiz ? Math.sign(w.b[0] - w.a[0]) : Math.sign(w.b[1] - w.a[1]);
let leftIsLow;
if (horiz) leftIsLow = dir > 0; else leftIsLow = dir < 0;
const lowTex = leftIsLow ? w.texL : w.texR, highTex = leftIsLow ? w.texR : w.texL;
const lowLt = leftIsLow ? w.lightL : w.lightR, highLt = leftIsLow ? w.lightR : w.lightL;
const endTex = w.endTex || w.texR;
const ops = (w.ops || []).slice().sort((p, q) => p.s - q.s);
const piece = (a0, a1, y0, y1, opts = {}) => {
if (a1 - a0 < 1e-4 || y1 - y0 < 1e-4) return;
const mn = horiz ? [a0, y0, h0] : [h0, y0, a0], mx = horiz ? [a1, y1, h1] : [h1, y1, a1];
const axisN = horiz ? 'z' : 'x';
if (horiz) {
mb.rect('z', h0, a1, a0, y0, y1, lowTex, { light: lowLt, normalSign: -1 });
mb.rect('z', h1, a0, a1, y0, y1, highTex, { light: highLt, normalSign: 1 });
} else {
mb.rect('x', h0, a0, a1, y0, y1, lowTex, { light: lowLt, normalSign: -1 });
mb.rect('x', h1, a1, a0, y0, y1, highTex, { light: highLt, normalSign: 1 });
}
const jt = opts.jambTex || endTex, jl = opts.jambLight || Math.min(lowLt, highLt);
if (opts.topTex || w.drawTop) mb.rect('y', y1, mn[0], mx[0], mn[2], mx[2], opts.topTex || jt, { light: jl, normalSign: 1 });
if (opts.bottom) mb.rect('y', y0, mn[0], mx[0], mn[2], mx[2], jt, { light: jl * 0.9, normalSign: -1 });
if (opts.capA) { if (horiz) mb.rect('x', a0, h0, h1, y0, y1, jt, { light: jl, normalSign: -1 }); else mb.rect('z', a0, h1, h0, y0, y1, jt, { light: jl, normalSign: -1 }); }
if (opts.capB) { if (horiz) mb.rect('x', a1, h1, h0, y0, y1, jt, { light: jl, normalSign: 1 }); else mb.rect('z', a1, h0, h1, y0, y1, jt, { light: jl, normalSign: 1 }); }
if (w.collide !== false) ph.add({ min: mn, max: mx, walkable: false, tag: 'wall' });
};
let cur = s0;
for (const op of ops) {
const o0 = op.s - op.w / 2, o1 = op.s + op.w / 2;
piece(cur, o0, w.y0, w.y1, { capA: cur === s0 && !!w.capEnds });
const sill = op.sill !== undefined ? op.sill : w.y0, head = op.head !== undefined ? op.head : w.y0 + 2.1;
const jamb = op.jambTex || (op.kind === 'window' ? (w.trimTex || 'trim_white') : endTex);
if (sill > w.y0 + 1e-3) piece(o0, o1, w.y0, sill, { topTex: jamb, jambTex: jamb });
if (head < w.y1 - 1e-3) piece(o0, o1, head, w.y1, { bottom: true, jambTex: jamb });
const jl = Math.min(lowLt, highLt);
if (horiz) { mb.rect('x', o0, h0, h1, sill, head, jamb, { light: jl, normalSign: 1 }); mb.rect('x', o1, h1, h0, sill, head, jamb, { light: jl, normalSign: -1 }); }
else { mb.rect('z', o0, h1, h0, sill, head, jamb, { light: jl, normalSign: 1 }); mb.rect('z', o1, h0, h1, sill, head, jamb, { light: jl, normalSign: -1 }); }
K.opening(mb, ph, w, op, { horiz, c, h0, h1, o0, o1, sill, head, leftIsLow }, doorsOut);
cur = o1;
}
piece(cur, s1, w.y0, w.y1, { capA: cur === s0 && !!w.capEnds, capB: !!w.capEnds });
};
K.wallJoints = function (list, defT) {
const key = (x, z) => Math.round(x * 1000) + ',' + Math.round(z * 1000), ends = new Map();
list.forEach((w, i) => { for (const e of [0, 1]) { const k = key(w[e * 2], w[e * 2 + 1]); if (!ends.has(k)) ends.set(k, []); ends.get(k).push({ i, e }); } });
const ext = list.map(() => [0, 0]), th = (i) => (list[i][4] && list[i][4].t) || defT;
const dir = (q) => { const w = list[q.i], o = 1 - q.e, dx = w[q.e * 2] - w[o * 2], dz = w[q.e * 2 + 1] - w[o * 2 + 1], L = Math.hypot(dx, dz) || 1; return [dx / L, dz / L]; };
for (const g of ends.values()) {
if (g.length < 2) continue;
let best = null;
for (let p = 0; p < g.length; p++) for (let q = p + 1; q < g.length; q++) {
if (g[p].i === g[q].i) continue;
const d0 = dir(g[p]), d1 = dir(g[q]), sin = Math.abs(d0[0] * d1[1] - d0[1] * d1[0]);
if (sin < 0.1) continue;
const score = sin + 0.01 * (th(g[p].i) + th(g[q].i));
if (!best || score > best.score) best = { score, sin, A: th(g[p].i) >= th(g[q].i) ? g[p] : g[q], B: th(g[p].i) >= th(g[q].i) ? g[q] : g[p] };
}
if (!best) continue;
ext[best.A.i][best.A.e] = th(best.B.i) / 2 / best.sin;
ext[best.B.i][best.B.e] = -Math.max(0, th(best.A.i) / 2 / best.sin - 0.005);
}
return ext;
};
K.wallAngled = function (mb, ph, w) {
const dx = w.b[0] - w.a[0], dz = w.b[1] - w.a[1], L = Math.hypot(dx, dz);
if (L < 1e-4) return;
const ux = dx / L, uz = dz / L, nx = uz, nz = -ux, h = w.t / 2;
const P = (p, s) => [p[0] + nx * h * s, p[1] + nz * h * s];
const aL = P(w.a, 1), bL = P(w.b, 1), aR = P(w.a, -1), bR = P(w.b, -1);
const y0 = w.y0, y1 = w.y1, uv = [[0, -y0], [L, -y0], [L, -y1], [0, -y1]];
mb.poly([[aL[0], y0, aL[1]], [bL[0], y0, bL[1]], [bL[0], y1, bL[1]], [aL[0], y1, aL[1]]], uv, w.texL, { light: w.lightL, nx, ny: 0, nz });
mb.poly([[bR[0], y0, bR[1]], [aR[0], y0, aR[1]], [aR[0], y1, aR[1]], [bR[0], y1, bR[1]]], uv, w.texR, { light: w.lightR, nx: -nx, ny: 0, nz: -nz });
const cap = w.endTex || w.texR, cl = Math.min(w.lightL, w.lightR);
mb.poly([[aL[0], y1, aL[1]], [bL[0], y1, bL[1]], [bR[0], y1, bR[1]], [aR[0], y1, aR[1]]], [[0, 0], [L, 0], [L, w.t], [0, w.t]], cap, { light: cl, nx: 0, ny: 1, nz: 0 });
if (w.capEnds) {
const eu = [[0, -y0], [w.t, -y0], [w.t, -y1], [0, -y1]];
mb.poly([[aR[0], y0, aR[1]], [aL[0], y0, aL[1]], [aL[0], y1, aL[1]], [aR[0], y1, aR[1]]], eu, cap, { light: cl, nx: -ux, ny: 0, nz: -uz });
mb.poly([[bL[0], y0, bL[1]], [bR[0], y0, bR[1]], [bR[0], y1, bR[1]], [bL[0], y1, bL[1]]], eu, cap, { light: cl, nx: ux, ny: 0, nz: uz });
}
if (w.collide === false) return;
const n = Math.max(1, Math.ceil(L / 0.2));
for (let i = 0; i < n; i++) {
const t0 = (i / n) * L, t1 = ((i + 1) / n) * L;
const p0 = [w.a[0] + ux * t0, w.a[1] + uz * t0], p1 = [w.a[0] + ux * t1, w.a[1] + uz * t1];
const ex = Math.abs(nx) * h, ez = Math.abs(nz) * h;
ph.add({ min: [Math.min(p0[0], p1[0]) - ex, y0, Math.min(p0[1], p1[1]) - ez], max: [Math.max(p0[0], p1[0]) + ex, y1, Math.max(p0[1], p1[1]) + ez], walkable: false, tag: 'wall' });
}
};
K.opening = function (mb, ph, w, op, g, doorsOut) {
const { horiz, c, h0, h1, o0, o1, sill, head, leftIsLow } = g;
const outLow = leftIsLow === (w.extSide === 'L');
const ext = !!w.extSide;
if (op.kind === 'window' && (op.style === 'panel' || op.style === 'plain' || op.style === 'screen')) {
const plain = op.style === 'plain';
if (op.style !== 'screen') K.glassPanel(mb, horiz, c, o0, o1, sill, head, plain ? { leaves: 1, rows: 1, frameless: true, glassTex: op.glassTex } : op, ph);
else {
if (horiz) mb.rect('z', c, o0, o1, sill, head, op.glassTex || 'screen_mesh', { trans: true, light: 1, flat: true }); else mb.rect('x', c, o1, o0, sill, head, op.glassTex || 'screen_mesh', { trans: true, light: 1, flat: true });
ph.add({ min: horiz ? [o0, sill, c - 0.04] : [c - 0.04, sill, o0], max: horiz ? [o1, head, c + 0.04] : [c + 0.04, head, o1], walkable: false, tag: 'screen' });
}
if (ext && !w.noTrim && op.trim !== false) { const e = plain ? 0.015 : 0; K.windowTrim(mb, horiz, outLow ? h0 : h1, outLow ? -1 : 1, o0 + e, o1 - e, sill + e, head - e, op.trimTex || 'trim_white', op.trimW || (plain ? 0.22 : 0.1)); }
if (plain && !w.noTrim && op.intTrim !== false) K.windowTrim(mb, horiz, outLow ? h1 : h0, outLow ? 1 : -1, o0, o1, sill, head, 'trim_white', 0.06, IN);
} else if (op.kind === 'window' || op.kind === 'fixed') {
const tex = op.tex || 'window_grid';
const W = o1 - o0, H = head - sill;
const fit = [Math.max(1, Math.round(W / (op.pane || 0.9))), Math.max(1, Math.round(H / (op.paneH || 1.1)))];
const gmb = K.glassOut ? new G.MeshBuilder(mb.layerOf) : mb;
if (horiz) gmb.rect('z', c, o0, o1, sill, head, tex, { trans: true, fit, light: 1, flat: true, noTess: true });
else gmb.rect('x', c, o1, o0, sill, head, tex, { trans: true, fit, light: 1, flat: true, noTess: true });
const col = ph.add({ min: horiz ? [o0, sill, h0] : [h0, sill, o0], max: horiz ? [o1, head, h1] : [h1, head, o1], walkable: false, tag: 'glass' });
if (K.glassOut) { const pane = { mb: gmb, col, horiz, c, o0, o1, sill, head }; col.pane = pane; K.glassOut.push(pane); }
if (ext && op.trim !== false) K.windowTrim(mb, horiz, outLow ? h0 : h1, outLow ? -1 : 1, o0, o1, sill, head, op.trimTex || w.trimTex || 'trim_white', op.trimW || 0.1);
if (op.intTrim !== false) K.windowTrim(mb, horiz, outLow ? h1 : h0, outLow ? 1 : -1, o0, o1, sill, head, 'trim_white', 0.06, IN);
} else if (op.kind !== 'open') {
const d = Object.assign({}, op, {
axis: horiz ? 'x' : 'z', cx: (o0 + o1) / 2, c, o0, o1, y0: sill, y1: head, thick: Math.min(0.06, w.t),
wallLow: h0, wallHigh: h1, extLow: ext ? outLow : null,
});
if (horiz) { d.x = d.cx; d.z = c; } else { d.x = c; d.z = d.cx; }
doorsOut.push(d);
if (ext && op.trim !== false && op.kind !== 'garage') K.windowTrim(mb, horiz, outLow ? h0 : h1, outLow ? -1 : 1, o0, o1, sill, head, op.trimTex || 'trim_white', 0.12, OUT, true);
} else if (ext && !w.noTrim && op.trim !== false) K.windowTrim(mb, horiz, outLow ? h0 : h1, outLow ? -1 : 1, o0, o1, sill, head, op.trimTex || 'trim_white', 0.12, OUT, true);
};
K.glassPanel = function (mb, horiz, c, s0, s1, y0, y1, op, ph) {
const gmb = K.glassOut ? new G.MeshBuilder(mb.layerOf) : mb, n = op.leaves || Math.max(1, Math.min(4, Math.round(s1 - s0))), rows = op.rows || (y1 - y0 > 1.5 ? 4 : y1 - y0 > 0.8 ? 2 : 1);
for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) {
const p = s0 + (s1 - s0) * i / n, q = s0 + (s1 - s0) * (i + 1) / n, b = y0 + (y1 - y0) * j / rows, t = y0 + (y1 - y0) * (j + 1) / rows, o = { trans: true, light: 1, flat: true, fit: [1, 1], noTess: true };
if (op.frameless) {
const P = (u, y) => (horiz ? [u, y, c] : [c, y, u]); gmb.poly([P(p, b), P(q, b), P(q, t), P(p, t)], [[0.06, 0.94], [0.94, 0.94], [0.94, 0.06], [0.06, 0.06]], op.glassTex || 'glass_tint', o); continue;
}
if (horiz) gmb.rect('z', c, p, q, b, t, op.glassTex || 'glass_tint', o); else gmb.rect('x', c, q, p, b, t, op.glassTex || 'glass_tint', o);
}
const col = ph.add({ min: horiz ? [s0, y0, c - 0.04] : [c - 0.04, y0, s0], max: horiz ? [s1, y1, c + 0.04] : [c + 0.04, y1, s1], walkable: false, tag: 'glass' });
if (K.glassOut) { const pane = { mb: gmb, col, horiz, c, o0: s0, o1: s1, sill: y0, head: y1 }; col.pane = pane; K.glassOut.push(pane); }
if (op.frameless) return;
const fw = 0.055, ft = 0.035, bar = (p0, p1, q0, q1, t = ft) => mb.box(horiz ? [p0, q0, c - t] : [c - t, q0, p0], horiz ? [p1, q1, c + t] : [c + t, q1, p1], 'trim_black', { light: 0.5 });
bar(s0, s0 + fw, y0, y1); bar(s1 - fw, s1, y0, y1); bar(s0 + fw, s1 - fw, y1 - fw, y1); bar(s0 + fw, s1 - fw, y0, y0 + fw);
for (let i = 1; i < n; i++) { const m = s0 + (s1 - s0) * i / n; bar(m - 0.05, m + 0.05, y0 + fw, y1 - fw); }
for (let j = 1; j < rows; j++) { const h = y0 + (y1 - y0) * j / rows; bar(s0 + fw, s1 - fw, h - 0.02, h + 0.02, ft * 0.8); }
};
K.windowTrim = function (mb, horiz, face, sgn, o0, o1, sill, head, tex, bw = 0.1, light = OUT, noSill = false) {
const d = 0.05 * sgn, f0 = Math.min(face, face + d), f1 = Math.max(face, face + d);
const box = (a0, a1, y0, y1, ext = 0) => {
const e0 = Math.min(face, face + d * (1 + ext)), e1 = Math.max(face, face + d * (1 + ext));
if (horiz) mb.box([a0, y0, e0], [a1, y1, e1], tex, { light });
else mb.box([e0, y0, a0], [e1, y1, a1], tex, { light });
};
box(o0 - bw, o0, sill, head); box(o1, o1 + bw, sill, head);
box(o0 - bw, o1 + bw, head, head + bw * 1.3);
if (!noSill) box(o0 - bw * 1.2, o1 + bw * 1.2, sill - bw * 0.8, sill, 0.8);
};
K.subtract = function (r, holes) {
let parts = [r];
for (const h of holes) {
const next = [];
for (const p of parts) {
if (h[0] >= p[2] || h[2] <= p[0] || h[1] >= p[3] || h[3] <= p[1]) { next.push(p); continue; }
if (h[1] > p[1]) next.push([p[0], p[1], p[2], h[1]]);
if (h[3] < p[3]) next.push([p[0], h[3], p[2], p[3]]);
const z0 = Math.max(p[1], h[1]), z1 = Math.min(p[3], h[3]);
if (h[0] > p[0]) next.push([p[0], z0, h[0], z1]);
if (h[2] < p[2]) next.push([h[2], z0, p[2], z1]);
}
parts = next;
}
return parts;
};
K.slab = function (mb, ph, s) {
for (const r of K.subtract(s.rect, s.holes || [])) {
const mn = [r[0], s.y0, r[1]], mx = [r[2], s.y1, r[3]];
mb.rect('y', s.y1, r[0], r[2], r[1], r[3], s.top, { light: s.light ?? IN, normalSign: 1 });
if (s.bottom) mb.rect('y', s.y0, r[0], r[2], r[1], r[3], s.bottom, { light: s.lightBottom ?? s.light ?? IN, normalSign: -1 });
if (s.sides) mb.box(mn, mx, s.side || 'trim_white', { skip: 'tb' + (s.skipSides || ''), light: s.light ?? IN, solid: 'slab' });
if (s.collide !== false) ph.add({ min: mn, max: mx, walkable: s.walkable !== false, tag: s.tag || 'floor' });
}
};
K.stairs = function (mb, ph, f) {
const n = f.steps || Math.max(2, Math.round(Math.abs(f.y1 - f.y0) / 0.17));
const rise = (f.y1 - f.y0) / n, run = (f.s1 - f.s0) / n;
const thick = f.thick ?? 0.25;
for (let i = 0; i < n; i++) {
const top = f.y0 + rise * (i + 1);
if (rise < 0 && i === n - 1) continue;
const sA = f.s0 + run * i, sB = f.s0 + run * (i + 1);
const lo = Math.min(sA, sB), hi = Math.max(sA, sB);
const bot = f.solidToGround ? f.ground : top - thick - Math.abs(rise);
const mn = f.axis === 'z' ? [f.a0, bot, lo] : [lo, bot, f.a0];
const mx = f.axis === 'z' ? [f.a1, top, hi] : [hi, top, f.a1];
mb.box(mn, mx, { top: f.tread || 'carpet_grey', bottom: f.under || 'ceiling', side: f.riser || 'trim_white' }, { light: f.light ?? IN });
ph.add({ min: mn, max: mx, walkable: true, tag: 'stair' });
if (f.blockUnder !== undefined && bot > f.blockUnder) ph.add({ min: [mn[0], f.blockUnder, mn[2]], max: [mx[0], bot, mx[2]], walkable: false, tag: 'under-stair' });
}
};
K.railing = function (mb, ph, a, b, y, h = 0.95, tex = 'rail_white', light = OUT, posts = true) {
if (tex === 'spindle') {
if (Math.abs(a[0] - b[0]) > 1e-6 && Math.abs(a[1] - b[1]) > 1e-6) return K.railingAngled(mb, ph, a, b, y, h, 'fence_iron', light, posts);
const X = Math.abs(a[1] - b[1]) < 1e-6;
if (Math.abs(X ? b[0] - a[0] : b[1] - a[1]) < 0.05) return;
return K.stairRail(mb, ph, X ? { axis: 'x', z: a[1], x0: a[0], x1: b[0], y0: y, y1: y, h } : { x: a[0], z0: a[1], z1: b[1], y0: y, y1: y, h }, light);
}
if (Math.abs(a[0] - b[0]) > 1e-6 && Math.abs(a[1] - b[1]) > 1e-6) return K.railingAngled(mb, ph, a, b, y, h, tex, light, posts);
const horiz = Math.abs(a[1] - b[1]) < 1e-6;
const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), z0 = Math.min(a[1], b[1]), z1 = Math.max(a[1], b[1]);
const L = horiz ? x1 - x0 : z1 - z0;
if (horiz) mb.rect('z', a[1], x0, x1, y, y + h, tex, { fit: [Math.max(1, Math.round(L / 1.0)), 1], light, flat: true });
else mb.rect('x', a[0], z0, z1, y, y + h, tex, { fit: [Math.max(1, Math.round(L / 1.0)), 1], light, flat: true });
const tr = tex === 'rail_white' || tex === 'gate_white' ? 'trim_white' : 'trim_black';
if (horiz) mb.box([x0, y + h - 0.02, a[1] - 0.04], [x1, y + h + 0.04, a[1] + 0.04], tr, { light });
else mb.box([a[0] - 0.04, y + h - 0.02, z0], [a[0] + 0.04, y + h + 0.04, z1], tr, { light });
if (posts) {
const np = Math.max(1, Math.round(L / 2.0));
for (let i = 0; i <= np; i++) {
const t = i / np; const px = horiz ? x0 + (x1 - x0) * t : a[0], pz = horiz ? a[1] : z0 + (z1 - z0) * t;
mb.box([px - 0.05, y, pz - 0.05], [px + 0.05, y + h + 0.08, pz + 0.05], tr, { light });
}
}
ph.add({ min: horiz ? [x0, y, a[1] - 0.05] : [a[0] - 0.05, y, z0], max: horiz ? [x1, y + Math.max(h, 1.0), a[1] + 0.05] : [a[0] + 0.05, y + Math.max(h, 1.0), z1], walkable: false, tag: 'rail' });
};
K.railingAngled = function (mb, ph, a, b, y, h = 0.95, tex = 'rail_white', light = OUT, posts = true) {
const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); if (L < 1e-4) return;
const ux = dx / L, uz = dz / L;
mb.poly([[a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + h, b[1]], [a[0], y + h, a[1]]], [[0, 1], [Math.max(1, Math.round(L)), 1], [Math.max(1, Math.round(L)), 0], [0, 0]], tex, { light, flat: true });
const tr = tex === 'rail_white' || tex === 'gate_white' ? 'trim_white' : 'trim_black';
const np = Math.max(1, Math.round(L / 2.0));
for (let i = 0; i <= np; i++) { const t = (i / np) * L, px = a[0] + ux * t, pz = a[1] + uz * t; if (posts) mb.box([px - 0.05, y, pz - 0.05], [px + 0.05, y + h + 0.08, pz + 0.05], tr, { light }); }
const m = Math.max(1, Math.ceil(L / 0.15));
for (let i = 0; i < m; i++) {
const p = [a[0] + ux * (i + 0.5) * L / m, a[1] + uz * (i + 0.5) * L / m], hw = Math.max(0.04, L / m / 2 + 0.01);
mb.box([p[0] - hw * Math.abs(ux) - 0.03, y + h - 0.02, p[1] - hw * Math.abs(uz) - 0.03], [p[0] + hw * Math.abs(ux) + 0.03, y + h + 0.04, p[1] + hw * Math.abs(uz) + 0.03], tr, { light });
}
const n = Math.max(1, Math.ceil(L / 0.2));
for (let i = 0; i < n; i++) {
const p0 = [a[0] + ux * i * L / n, a[1] + uz * i * L / n], p1 = [a[0] + ux * (i + 1) * L / n, a[1] + uz * (i + 1) * L / n];
ph.add({ min: [Math.min(p0[0], p1[0]) - 0.05, y, Math.min(p0[1], p1[1]) - 0.05], max: [Math.max(p0[0], p1[0]) + 0.05, y + Math.max(h, 1.0), Math.max(p0[1], p1[1]) + 0.05], walkable: false, tag: 'rail' });
}
};
K.stairRail = function (mb, ph, r, light = IN) {
const X = r.axis === 'x';
const h = r.h || 0.92, f = X ? r.z : r.x, s0 = X ? r.x0 : r.z0, s1 = X ? r.x1 : r.z1, L = s1 - s0;
const yAt = (t) => r.y0 + (r.y1 - r.y0) * (t - s0) / L;
const P = (d, t, y) => X ? [t, y, f + d] : [f + d, y, t];
const BX = (d0, ya, ta, d1, yb, tb) => X ? [[ta, ya, f + d0], [tb, yb, f + d1]] : [[f + d0, ya, ta], [f + d1, yb, tb]];
const hw = 0.035, A = [s0, yAt(s0) + h], B = [s1, yAt(s1) + h];
const q = (a, b, c, d) => mb.poly([a, b, c, d], [[0, 0], [0.2, 0], [0.2, Math.abs(L)], [0, Math.abs(L)]], r.tex || 'wood_espresso', { light });
q(P(-hw, A[0], A[1] + 0.03), P(hw, A[0], A[1] + 0.03), P(hw, B[0], B[1] + 0.03), P(-hw, B[0], B[1] + 0.03));
q(P(-hw, A[0], A[1] - 0.03), P(hw, A[0], A[1] - 0.03), P(hw, B[0], B[1] - 0.03), P(-hw, B[0], B[1] - 0.03));
q(P(-hw, A[0], A[1] - 0.03), P(-hw, A[0], A[1] + 0.03), P(-hw, B[0], B[1] + 0.03), P(-hw, B[0], B[1] - 0.03));
q(P(hw, A[0], A[1] - 0.03), P(hw, A[0], A[1] + 0.03), P(hw, B[0], B[1] + 0.03), P(hw, B[0], B[1] - 0.03));
const n = Math.max(2, Math.round(Math.abs(L) / 0.15));
for (let i = 0; i <= n; i++) {
const t = s0 + (L * (i + 0.5)) / (n + 1);
const step = r.steps ? Math.min(r.steps - 1, Math.floor((t - s0) / L * r.steps)) : 0;
const base = r.steps ? r.y0 + (r.y1 - r.y0) * (step + 1) / r.steps : yAt(t);
const [mn, mx] = BX(-0.012, base, t - 0.012, 0.012, yAt(t) + h - 0.03, t + 0.012);
mb.box(mn, mx, 'trim_black', { light });
}
for (const [t, y] of [[s0, yAt(s0)], [s1, yAt(s1)]]) if (!r.noNewel) { const [mn, mx] = BX(-0.05, y, t - 0.05, 0.05, y + h + 0.08, t + 0.05); mb.box(mn, mx, 'wood_espresso', { light }); }
const seg = 0.3, m = Math.ceil(Math.abs(L) / seg);
for (let i = 0; i < m; i++) {
const ta = s0 + (L * i) / m, tb = s0 + (L * (i + 1)) / m;
const ylo = Math.min(yAt(ta), yAt(tb)), yhi = Math.max(yAt(ta), yAt(tb));
const [mn, mx] = BX(-0.05, ylo - 0.05, Math.min(ta, tb), 0.05, yhi + 1.0, Math.max(ta, tb));
ph.add({ min: mn, max: mx, walkable: false, tag: 'rail' });
}
};
K.post = function (mb, ph, x, z, y0, y1, s = 0.2, tex = 'trim_white', light = OUT) {
mb.box([x - s / 2, y0, z - s / 2], [x + s / 2, y1, z + s / 2], tex, { light });
ph.add({ min: [x - s / 2, y0, z - s / 2], max: [x + s / 2, y1, z + s / 2], walkable: false, tag: 'post' });
};
K.cornerBoards = function (mb, outline, y0, y1, tex = 'trim_white', s = 0.16) {
const n = outline.length;
for (let i = 0; i < n; i++) {
const p = outline[(i + n - 1) % n], q = outline[i], r = outline[(i + 1) % n];
const d1 = [q[0] - p[0], q[1] - p[1]], d2 = [r[0] - q[0], r[1] - q[1]];
const cross = d1[0] * d2[1] - d1[1] * d2[0];
if (cross <= 0) continue;
if ((d1[0] && d1[1]) || (d2[0] && d2[1])) continue;
if (p[2] || q[2]) continue;
const o1 = [Math.sign(d1[1]), -Math.sign(d1[0])], o2 = [Math.sign(d2[1]), -Math.sign(d2[0])];
const ox = o1[0] + o2[0], oz = o1[1] + o2[1];
const cx = q[0] + ox * 0.03, cz = q[1] + oz * 0.03;
const xs = ox > 0 ? [cx - s, cx] : [cx, cx + s], zs = oz > 0 ? [cz - s, cz] : [cz, cz + s];
mb.box([xs[0], y0, zs[0]], [xs[1], typeof y1 === 'function' ? y1(q) : y1, zs[1]], tex, { light: OUT });
}
};
const splitPoly = (pts, k, c) => {
const lo = [], hi = [];
for (let i = 0; i < pts.length; i++) {
const a = pts[i], b = pts[(i + 1) % pts.length], da = a[k] - c, db = b[k] - c;
if (da <= 1e-6) lo.push(a); if (da >= -1e-6) hi.push(a);
if ((da < -1e-6 && db > 1e-6) || (da > 1e-6 && db < -1e-6)) { const t = da / (da - db), m = a.map((v, j) => v + (b[j] - v) * t); lo.push(m); hi.push(m); }
}
return [lo, hi];
};
const polyArea = (p) => { let x = 0, y = 0, z = 0; for (let i = 1; i < p.length - 1; i++) { const a = p[0], b = p[i], c = p[i + 1], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; x += u[1] * v[2] - u[2] * v[1]; y += u[2] * v[0] - u[0] * v[2]; z += u[0] * v[1] - u[1] * v[0]; } return Math.hypot(x, y, z) / 2; };
const solid = (p) => p.length > 2 && polyArea(p) > 1e-4;
const outsideBox = (pts, [mn, mx]) => {
for (let k = 0; k < 3; k++) { const v = pts.map((p) => p[k]); if (Math.max(...v) <= mn[k] + 1e-6 || Math.min(...v) >= mx[k] - 1e-6) return [pts]; }
const out = []; let rest = pts;
for (let k = 0; k < 3; k++) for (const [c, keepLow] of [[mn[k], true], [mx[k], false]]) {
const [lo, hi] = splitPoly(rest, k, c), off = keepLow ? lo : hi; rest = keepLow ? hi : lo;
if (solid(off)) out.push(off); if (!solid(rest)) return out;
}
return out;
};
K.bays = function (H) {
return (H.roofs || []).filter((r) => r.bay && H.levels[r.bay]).map((r) => {
const [x0, z0, x1, z1] = r.rect, e = 0.02, inR = (x, z) => x > x0 - e && x < x1 + e && z > z0 - e && z < z1 + e;
const walls = (H.walls[r.bay] || []).filter((w) => inR(w[0], w[1]) && inR(w[2], w[3])), xs = walls.flatMap((w) => [w[0], w[2]]), zs = walls.flatMap((w) => [w[1], w[3]]);
return { roof: r, lv: r.bay, walls, box: [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)], y1: Math.max(H.levels[r.bay].y + 1, r.eave) };
}).filter((b) => b.walls.length);
};
K.roofCuts = function (H) {
const out = [], inside = (x, z, ol) => { let c = false; for (let i = 0, j = ol.length - 1; i < ol.length; j = i++) { const a = ol[i], b = ol[j]; if ((a[1] > z) !== (b[1] > z) && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
for (const lv of ['main', 'upper']) for (const L of ((H.footprints || {})[lv] || {}).loops || []) {
const ol = L.centre, y0 = H.levels[lv].y, y1 = H.levels[lv].top, uniq = (k) => [...new Set(ol.map((p) => +p[k].toFixed(3)))].sort((p, q) => p - q), xs = uniq(0), zs = uniq(1);
for (let j = 0; j < zs.length - 1; j++) {
let run = null; const zm = (zs[j] + zs[j + 1]) / 2;
for (let i = 0; i < xs.length - 1; i++) {
if (inside((xs[i] + xs[i + 1]) / 2, zm, ol)) { if (run) run[1][0] = xs[i + 1]; else out.push(run = [[xs[i], y0, zs[j]], [xs[i + 1], y1, zs[j + 1]]]); } else run = null;
}
}
}
for (const b of K.bays(H)) for (const q of out) {
if (Math.abs(q[0][1] - H.levels[b.lv].y) < 1e-6 && q[0][0] > b.box[0] - 0.01 && q[1][0] < b.box[2] + 0.01 && q[0][2] > b.box[1] - 0.01 && q[1][2] < b.box[3] + 0.01) q[1][1] = b.y1;
}
return out;
};
const SLOPE_LIGHT = { e: 1.05, s: 0.9, w: 0.84, n: 0.68 };
K.roofOut = null; K.roofOwner = null;
K.roof = function (mb, ph, r, cuts) {
const rec = K.roofOut && K.roofOwner ? { owner: K.roofOwner, polys: [] } : null; if (rec) K.roofOut.push(rec);
const emit = (pts, uvs, tex, opts, grid) => {
let parts = [pts.map((p, i) => [p[0], p[1], p[2], uvs[i][0], uvs[i][1]])];
for (const b of cuts || []) { const nx = []; for (const p of parts) nx.push(...outsideBox(p, b)); parts = nx; }
const T = G.MeshBuilder.TESS;
if (grid && T > 0) for (const k of [0, 2]) {
const nx = [];
for (let p of parts) {
const v = p.map((q) => q[k]), lo = Math.min(...v), hi = Math.max(...v);
for (let c = Math.floor(lo / T) + 1; c * T < hi - 0.02; c++) { if (c * T < lo + 0.02) continue; const [a, b] = splitPoly(p, k, c * T); if (solid(a)) nx.push(a); p = b; }
if (solid(p)) nx.push(p);
}
parts = nx;
}
if (rec) for (const p of parts) rec.polys.push({ p: p.map((q) => q.slice(0, 3)), slope: !!grid });
const o = Object.assign({}, opts, grid ? { noTess: true, flat: true } : null);
for (const p of parts) for (let i = 1; i < p.length - 1; i += 2) {
const q = i + 2 < p.length ? [p[0], p[i], p[i + 1], p[i + 2]] : [p[0], p[i], p[i + 1]];
mb.poly(q.map((v) => v.slice(0, 3)), q.map((v) => v.slice(3)), tex, o);
}
};
const [X0, Z0, X1, Z1] = r.rect;
const axis = r.axis || (X1 - X0 >= Z1 - Z0 ? 'x' : 'z');
const A0 = axis === 'z' ? X0 : Z0, A1 = axis === 'z' ? X1 : Z1, B0 = axis === 'z' ? Z0 : X0, B1 = axis === 'z' ? Z1 : X1;
const W = (A1 - A0) / 2, Am = (A0 + A1) / 2, p = r.pitch, o = r.over ?? 0.45;
const E = r.eave, top = E + W * p, eo = E - o * p;
const P = (a, y, b) => (axis === 'z' ? [a, y, b] : [b, y, a]);
const tex = r.tex || 'shingles', gt = r.gableTex || 'siding_blue', trim = r.trimTex || 'trim_white';
const sH = r.start === 'hip', eH = r.end === 'hip';
const out = (kind) => (kind === 'open' ? 0 : kind === 'hip' ? o : r.rake ?? o);
const eS = B0 - out(r.start), eE = B1 + out(r.end), cw = W * Math.min(0.95, Math.max(0.05, r.clip ?? 0.4));
const bS = sH ? B0 + W : r.start === 'clip' ? eS + cw : eS, bE = eH ? B1 - W : r.end === 'clip' ? eE - cw : eE;
const lit = (f) => ({ light: OUT * SLOPE_LIGHT[f] });
const slopeLen = Math.hypot(W + o, (W + o) * p);
const uvPlane = (pts, side) => pts.map((q) => {
const a = axis === 'z' ? q[0] : q[2], b = axis === 'z' ? q[2] : q[0];
const d = Math.abs(a - Am); const up = (W + o - d) * Math.sqrt(1 + p * p);
return [b * (side ? -1 : 1), -up];
});
for (const side of [-1, 1]) {
const ae = side < 0 ? A0 - o : A1 + o;
const pts = [P(ae, eo, eS), P(ae, eo, eE)];
if (r.end === 'clip') pts.push(P(Am + side * cw, top - cw * p, eE));
pts.push(P(Am, top, bE), P(Am, top, bS));
if (r.start === 'clip') pts.push(P(Am + side * cw, top - cw * p, eS));
emit(pts, uvPlane(pts, side > 0), tex, lit(axis === 'z' ? (side < 0 ? 'w' : 'e') : side < 0 ? 'n' : 's'), true);
}
const endFace = (isStart) => {
const kind = isStart ? r.start : r.end; const bEdge = isStart ? eS : eE, bR = isStart ? bS : bE, faces = axis === 'z' ? (isStart ? 'n' : 's') : isStart ? 'w' : 'e';
if (kind === 'hip') {
const pts = [P(A0 - o, eo, bEdge), P(A1 + o, eo, bEdge), P(Am, top, bR)];
const uv = pts.map((q) => { const a = axis === 'z' ? q[0] : q[2], b = axis === 'z' ? q[2] : q[0]; return [a, -Math.abs(b - bEdge) * Math.sqrt(1 + p * p)]; });
emit(pts, uv, tex, lit(faces), true);
} else if (kind === 'gable' || kind === 'clip') {
const bw = isStart ? B0 : B1, rk = Math.abs(bEdge - bw), yc = kind === 'clip' ? top - cw * p : top + 0.02;
if (kind === 'clip') {
const pts = [P(Am - cw, yc, bEdge), P(Am + cw, yc, bEdge), P(Am, top, bR)];
emit(pts, pts.map((q) => { const a = axis === 'z' ? q[0] : q[2], b = axis === 'z' ? q[2] : q[0]; return [a, -Math.abs(b - bEdge) * Math.sqrt(1 + p * p)]; }), tex, lit(faces), true);
const f = [P(Am - cw, yc, bEdge), P(Am + cw, yc, bEdge), P(Am + cw, yc - 0.14, bEdge), P(Am - cw, yc - 0.14, bEdge)];
emit(f, f.map((v) => [axis === 'z' ? v[0] : v[2], -v[1]]), trim, { light: OUT, flat: true });
}
const ch = kind === 'clip' ? Math.max(0, cw - rk) : 0;
const tri = kind === 'clip' ? [P(A0, E, bw), P(A1, E, bw), P(Am + ch, top - ch * p, bw), P(Am - ch, top - ch * p, bw)] : [P(A0, E, bw), P(A1, E, bw), P(Am, top, bw)];
const uv = tri.map((q) => [axis === 'z' ? q[0] : q[2], -q[1]]);
emit(tri, uv, gt, { light: OUT * 0.92, trans: !!r.gableTrans, flat: !!r.gableTrans });
const rb = bEdge + (isStart ? 0.02 : -0.02);
const rake = (aE) => {
const ax = kind === 'clip' ? Am + Math.sign(aE - Am) * cw : Am, q0 = P(aE, eo - 0.02, rb), q1 = P(ax, yc, rb), q2 = P(ax, yc - 0.24, rb), q3 = P(aE, eo - 0.14, rb);
emit([q0, q1, q2, q3], [[0, 0], [1, 0], [1, 1], [0, 1]], trim, { light: OUT, flat: true });
};
rake(A0 - o); rake(A1 + o);
if (r.start !== 'open' || !isStart) {
const sb = isStart ? [B0 - rk, B0] : [B1, B1 + rk];
for (const side of [-1, 1]) {
const ae = side < 0 ? A0 - o : A1 + o;
const cx = kind === 'clip' ? Am + side * cw : Am, cy = kind === 'clip' ? yc : top, q = [P(ae, eo - 0.07, sb[0]), P(cx, cy - 0.07, sb[0]), P(cx, cy - 0.07, sb[1]), P(ae, eo - 0.07, sb[1])];
emit(q, [[0, 0], [1, 0], [1, 1], [0, 1]], 'soffit', { light: 0.8, flat: true });
}
if (kind === 'clip') { const q = [P(Am - cw, yc - 0.07, sb[0]), P(Am + cw, yc - 0.07, sb[0]), P(Am + cw, yc - 0.07, sb[1]), P(Am - cw, yc - 0.07, sb[1])]; emit(q, q.map((v) => [v[0], v[2]]), 'soffit', { light: 0.78, flat: true }); }
}
}
};
endFace(true); endFace(false);
if (r.soffit !== false) {
for (const side of [-1, 1]) {
const ae = side < 0 ? A0 - o : A1 + o, aw = side < 0 ? A0 : A1;
const q = [P(Math.min(ae, aw), eo, eS), P(Math.max(ae, aw), eo, eS), P(Math.max(ae, aw), eo, eE), P(Math.min(ae, aw), eo, eE)];
emit(q, q.map((v) => [v[0], v[2]]), 'soffit', { light: 0.78, flat: true });
const f = [P(ae, eo, eS), P(ae, eo, eE), P(ae, eo - 0.1, eE), P(ae, eo - 0.1, eS)];
emit(f, f.map((v) => [axis === 'z' ? v[2] : v[0], -v[1]]), trim, { light: OUT, flat: true });
}
for (const isStart of [true, false]) {
if ((isStart ? r.start : r.end) !== 'hip') continue;
const bEdge = isStart ? eS : eE, bw = isStart ? B0 : B1;
const q = [P(A0 - o, eo, Math.min(bEdge, bw)), P(A1 + o, eo, Math.min(bEdge, bw)), P(A1 + o, eo, Math.max(bEdge, bw)), P(A0 - o, eo, Math.max(bEdge, bw))];
emit(q, q.map((v) => [v[0], v[2]]), 'soffit', { light: 0.78, flat: true });
const f = [P(A0 - o, eo, bEdge), P(A1 + o, eo, bEdge), P(A1 + o, eo - 0.1, bEdge), P(A0 - o, eo - 0.1, bEdge)];
emit(f, f.map((v) => [axis === 'z' ? v[0] : v[2], -v[1]]), trim, { light: OUT, flat: true });
}
}
if (r.collide !== false) {
ph.add({ min: axis === 'z' ? [X0 - o, E, Z0 - o] : [X0 - o, E, Z0 - o], max: [X1 + o, E + 0.05, Z1 + o], walkable: false, solid: false, tag: 'roof' });
}
};
K.shedRoof = function (mb, ph, r) {
const [x0, z0, x1, z1] = r.rect, o = r.over ?? 0.4, tex = r.tex || 'shingles';
const hi = r.high, lo = r.low;
let pts;
if (r.wallSide === 'n') pts = [[x0 - o, hi, z0], [x1 + o, hi, z0], [x1 + o, lo, z1 + o], [x0 - o, lo, z1 + o]];
else if (r.wallSide === 's') pts = [[x0 - o, lo, z0 - o], [x1 + o, lo, z0 - o], [x1 + o, hi, z1], [x0 - o, hi, z1]];
else if (r.wallSide === 'w') pts = [[x0, hi, z0 - o], [x1 + o, lo, z0 - o], [x1 + o, lo, z1 + o], [x0, hi, z1 + o]];
else pts = [[x0 - o, lo, z0 - o], [x1, hi, z0 - o], [x1, hi, z1 + o], [x0 - o, lo, z1 + o]];
const uv = pts.map((q) => [q[0] + q[2], -q[1] * 2.5]);
if (K.roofOut && K.roofOwner) K.roofOut.push({ owner: K.roofOwner, polys: [{ p: pts.map((q) => q.slice()), slope: true }] });
mb.poly(pts, uv, tex, { light: OUT });
const f = r.wallSide === 'n' ? [[x0 - o, lo, z1 + o], [x1 + o, lo, z1 + o], [x1 + o, lo - 0.2, z1 + o], [x0 - o, lo - 0.2, z1 + o]] : null;
if (f) mb.poly(f, f.map((v) => [v[0], -v[1]]), 'trim_white', { light: OUT, flat: true });
if (r.wallSide === 'n') {
const slope = (hi - lo) / (z1 + o - z0), atZ = (z) => hi - (z - z0) * slope;
const wallTop = r.wallTop ?? lo;
for (const x of [x0, x1]) {
const tri = [[x, wallTop, z0], [x, atZ(z0), z0], [x, atZ(z1), z1], [x, wallTop, z1]];
mb.poly(tri, tri.map((v) => [v[2], -v[1]]), r.endTex || 'siding_blue', { light: OUT * 0.92, flat: true });
}
for (const x of [x0 - o, x1 + o]) {
const rk = [[x, atZ(z0) + 0.02, z0], [x, atZ(z1 + o) + 0.02, z1 + o], [x, atZ(z1 + o) - 0.16, z1 + o], [x, atZ(z0) - 0.16, z0]];
mb.poly(rk, [[0, 0], [1, 0], [1, 1], [0, 1]], 'trim_white', { light: OUT, flat: true });
}
const u = pts.map((q) => [q[0], q[1] - 0.06, q[2]]);
mb.poly(u, u.map((q) => [q[0], q[2]]), 'soffit', { light: 0.78, flat: true });
}
};
K.IN = IN; K.OUT = OUT;
})();
;
(function () {
'use strict';
const P = (G.props = { builders: {} });
const IN = 0.84;
const FACE_ROT = { n: 0, e: 1, s: 2, w: 3 };
const ROT_FACES = [
{ front: 'n', back: 's', left: 'w', right: 'e' },
{ front: 'e', back: 'w', left: 'n', right: 's' },
{ front: 's', back: 'n', left: 'e', right: 'w' },
{ front: 'w', back: 'e', left: 's', right: 'n' },
];
function xf(rot, lx, lz) {
switch (rot) { case 0: return [lx, lz]; case 1: return [-lz, lx]; case 2: return [-lx, -lz]; default: return [lz, -lx]; }
}
class PropCtx {
constructor(mb, ph, p) { this.mb = mb; this.ph = ph; this.p = p; this.rot = FACE_ROT[p.face || 'n']; this.o = p.at; this.light = p.light ?? IN; }
box(l0, l1, tex, o = {}) {
const [ax, az] = xf(this.rot, l0[0], l0[2]), [bx, bz] = xf(this.rot, l1[0], l1[2]);
const mn = [this.o[0] + Math.min(ax, bx), this.o[1] + l0[1], this.o[2] + Math.min(az, bz)];
const mx = [this.o[0] + Math.max(ax, bx), this.o[1] + l1[1], this.o[2] + Math.max(az, bz)];
const map = ROT_FACES[this.rot];
let T = tex, F = o.fit;
if (typeof tex === 'object') {
T = { top: tex.top || tex.side || tex.all, bottom: tex.bottom || tex.side || tex.all };
for (const k of ['front', 'back', 'left', 'right']) T[map[k]] = tex[k] || tex.side || tex.all;
}
if (F && typeof F === 'object' && !Array.isArray(F)) {
const nf = {}; for (const k of Object.keys(F)) nf[map[k] || k] = F[k]; F = nf;
}
this.mb.box(mn, mx, T, { light: o.light ?? this.light, fit: F, flags: +o.emissive || 0, trans: o.trans, skip: o.omit ? o.omit.map((k) => map[k] || k[0]).join('') : o.skip });
if (o.collide !== false) this.ph.add({ min: mn, max: mx, walkable: o.walkable === true, tag: this.p.type });
return [mn, mx];
}
solid(l0, l1) {
const [ax, az] = xf(this.rot, l0[0], l0[2]), [bx, bz] = xf(this.rot, l1[0], l1[2]);
this.ph.add({ min: [this.o[0] + Math.min(ax, bx), this.o[1] + l0[1], this.o[2] + Math.min(az, bz)], max: [this.o[0] + Math.max(ax, bx), this.o[1] + l1[1], this.o[2] + Math.max(az, bz)], walkable: false, tag: this.p.type });
}
quad(pts, tex, o = {}) {
const W = pts.map((q) => { const [x, z] = xf(this.rot, q[0], q[2]); return [this.o[0] + x, this.o[1] + q[1], this.o[2] + z]; });
this.mb.poly(W, o.uv || [[0, 1], [1, 1], [1, 0], [0, 0]], tex, { light: o.light ?? 1, noTess: true, flags: +o.emissive || 0, trans: o.trans });
}
tube(pts, r, tex, o = {}) {
const W = pts.map((q) => { const [x, z] = xf(this.rot, q[0], q[2]); return [this.o[0] + x, this.o[1] + q[1], this.o[2] + z]; });
const N = 6, light = o.light ?? this.light;
for (let i = 0; i + 1 < W.length; i++) {
const a = W[i], b = W[i + 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]);
const t = [d[0] / L, d[1] / L, d[2] / L], ref = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
let u = [t[1] * ref[2] - t[2] * ref[1], t[2] * ref[0] - t[0] * ref[2], t[0] * ref[1] - t[1] * ref[0]]; const ul = Math.hypot(...u); u = u.map((v) => v / ul);
const v = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]];
const ring = (c, k, ext) => { const an = (k / N) * Math.PI * 2, cs = Math.cos(an) * r, sn = Math.sin(an) * r; return [c[0] + u[0] * cs + v[0] * sn + t[0] * ext, c[1] + u[1] * cs + v[1] * sn + t[1] * ext, c[2] + u[2] * cs + v[2] * sn + t[2] * ext]; };
for (let k = 0; k < N; k++) {
const nm = [(u[0] * Math.cos((k + 0.5) / N * 6.283) + v[0] * Math.sin((k + 0.5) / N * 6.283)), (u[1] * Math.cos((k + 0.5) / N * 6.283) + v[1] * Math.sin((k + 0.5) / N * 6.283)), (u[2] * Math.cos((k + 0.5) / N * 6.283) + v[2] * Math.sin((k + 0.5) / N * 6.283))];
this.mb.poly([ring(a, k, -r * 0.6), ring(a, k + 1, -r * 0.6), ring(b, k + 1, r * 0.6), ring(b, k, r * 0.6)], o.wrap ? [[k / N, 0], [(k + 1) / N, 0], [(k + 1) / N, L * o.wrap], [k / N, L * o.wrap]] : [[0, 0], [0.2, 0], [0.2, L], [0, L]], tex, { light, flags: +o.emissive || 0, nx: nm[0], ny: nm[1], nz: nm[2] });
}
}
}
fire(l, o = {}) {
if (!P.firesOut) return;
const [x, z] = xf(this.rot, l[0], l[2]), [fx, fz] = xf(this.rot, 0, -1), [rx, rz] = xf(this.rot, 1, 0);
P.firesOut.push({ pos: [this.o[0] + x, this.o[1] + l[1], this.o[2] + z], front: [fx, 0, fz], right: [rx, 0, rz], w: o.w ?? 0.9, reach: o.light ?? 4.5, color: o.color || [1.0, 0.5, 0.16], size: o.size ?? 1 });
}
hinge(at, deg, fn) {
if (!P.hingesOut) { fn(this); return; }
let root = this.mb; while (!Object.prototype.hasOwnProperty.call(root, 'buf')) root = Object.getPrototypeOf(root);
const ph = this.ph, boxes = [], was = root.buf; this.ph = Object.create(ph); this.ph.add = (b) => { const q = ph.add(b); boxes.push(q); return q; }; root.buf = { opaque: [], trans: [] }; const [x, z] = xf(this.rot, at[0], at[1]); let p = [this.o[0] + x, 0, this.o[2] + z]; if (this.mb.turned) p = this.mb.turned(p);
try { fn(this); P.hingesOut.push({ arrays: root.toArrays(), px: p[0], pz: p[2], ang: deg * Math.PI / 180, boxes }); } finally { root.buf = was; this.ph = ph; }
}
can(at, r, h, tex, o = {}) {
const N = o.sides || 6, t0 = o.turn || 0, W = (k, y) => { const a = (k / N) * Math.PI * 2 + t0; return [at[0] + Math.cos(a) * r, y, at[2] + Math.sin(a) * r]; };
for (let k = 0; k < N; k++) { const q = Math.sin(((k + 0.5) / N) * Math.PI * 2 + t0); if (o.half && q > 0.6) continue; this.quad([W(k, at[1]), W(k + 1, at[1]), W(k + 1, at[1] + h), W(k, at[1] + h)], tex, { uv: [[1 - k / N, 1], [1 - (k + 1) / N, 1], [1 - (k + 1) / N, 0], [1 - k / N, 0]], light: o.light, emissive: o.emissive }); }
if (o.top) this.quad([[at[0] - r, at[1] + h, at[2] - r], [at[0] + r, at[1] + h, at[2] - r], [at[0] + r, at[1] + h, at[2] + r], [at[0] - r, at[1] + h, at[2] + r]].map((v, i) => { const a = Math.PI * (0.25 + i * 0.5); return [at[0] + Math.cos(a) * r, v[1], at[2] + Math.sin(a) * r]; }), o.top, { light: o.light, emissive: o.emissive });
}
panel(l0, l1, tex, o = {}) { return this.box(l0, l1, tex, Object.assign({ collide: false }, o)); }
}
P.FACES8 = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'];
P.faceAngle = (f) => (Math.max(0, P.FACES8.indexOf(f || 'n')) * Math.PI) / 4;
P.turn = (f, o) => { const a = P.faceAngle(f), c = Math.cos(a), sn = Math.sin(a); return [o[0] * c - o[2] * sn, o[1], o[0] * sn + o[2] * c]; };
const DIAG = { ne: 'n', se: 'e', sw: 's', nw: 'w' }, C45 = Math.SQRT1_2;
P.build = function (mb, ph, p) {
const b = P.builders[p.type];
if (!b) { console.warn('unknown prop', p.type); return; }
if (!DIAG[p.face]) { b(new PropCtx(mb, ph, p), p); return; }
const q = Object.assign({}, p, { face: DIAG[p.face] }), o = p.at;
const T = (v) => { const dx = v[0] - o[0], dz = v[2] - o[2]; return [o[0] + (dx - dz) * C45, v[1], o[2] + (dx + dz) * C45]; };
const Tn = (x, z) => [(x - z) * C45, (x + z) * C45];
const wm = Object.create(mb); wm.turned = T;
wm.poly = (verts, uvs, tex, opts = {}) => {
const o2 = Object.assign({}, opts);
if (opts.nx !== undefined || opts.nz !== undefined) { const [nx, nz] = Tn(opts.nx || 0, opts.nz || 0); o2.nx = nx; o2.nz = nz; }
return mb.poly(verts.map(T), uvs, tex, o2);
};
wm.box = (mn, mx, tex, opts) => {
if (typeof mb.rect === 'function') return G.MeshBuilder.prototype.box.call(wm, mn, mx, tex, opts);
for (const y of [mn[1], mx[1]]) mb.poly([[mn[0], y, mn[2]], [mx[0], y, mn[2]], [mx[0], y, mx[2]], [mn[0], y, mx[2]]].map(T), null, tex, opts);
};
const wp = Object.create(ph);
wp.add = (c) => {
const P4 = [[c.min[0], 0, c.min[2]], [c.max[0], 0, c.min[2]], [c.max[0], 0, c.max[2]], [c.min[0], 0, c.max[2]]].map(T);
return ph.add(Object.assign({}, c, { min: [Math.min(...P4.map((v) => v[0])), c.min[1], Math.min(...P4.map((v) => v[2]))], max: [Math.max(...P4.map((v) => v[0])), c.max[1], Math.max(...P4.map((v) => v[2]))] }));
};
const tanks0 = P.tanksOut ? P.tanksOut.length : 0, crabs0 = P.crabsOut ? P.crabsOut.length : 0, fires0 = P.firesOut ? P.firesOut.length : 0;
b(new PropCtx(wm, wp, q), q);
if (P.crabsOut) for (let i = crabs0; i < P.crabsOut.length; i++) {
const k = P.crabsOut[i]; k.path = k.path.map(T); k.lane = T(k.lane); const [fx, fz] = Tn(k.front[0], k.front[2]); k.front = [fx, 0, fz];
}
if (P.tanksOut) for (let i = tanks0; i < P.tanksOut.length; i++) { const k = P.tanksOut[i]; k.o = T(k.o); k.X = Tn(...k.X); k.Z = Tn(...k.Z); }
if (P.firesOut) for (let i = fires0; i < P.firesOut.length; i++) {
const f = P.firesOut[i]; f.pos = T(f.pos); const [fx, fz] = Tn(f.front[0], f.front[2]), [rx, rz] = Tn(f.right[0], f.right[2]); f.front = [fx, 0, fz]; f.right = [rx, 0, rz];
}
};
P.useOf = (p) => {
const m = (p.type && P.meta && P.meta[p.type]) || {}; if (p.use === false || (!p.use && !m.use)) return null;
const u = Object.assign({ how: 'press', after: m.opens ? 'open' : 'stay' }, m.use || {}, p.use || {}); if (!u.give) return null;
if (u.after === 'open' && !m.opens) u.after = 'stay'; if (!u.prompt) u.prompt = 'Use ' + String(p.type || p.name || 'it').replace(/_/g, ' '); return u;
};
P.register = (name, fn) => (P.builders[name] = fn);
P.plain = (t) => ({ cabinet_espresso: 'wood_espresso', cabinet_white: 'trim_white', cabinet_garage: 'wall_dark' }[t] || t);
const R = P.register;
const NC = { collide: false };
const legs = (c, r, h, s, tex) => { for (const x of [-r, r]) for (const z of [-r, r]) c.box([x - s, 0, z - s], [x + s, h, z + s], tex, NC); };
P.shades = (t) => ({ wood_espresso: ['espresso_dark', 'espresso_frame', 'espresso_edge'], wall_dark: ['trim_black', 'wall_dark', 'steel_brushed'], home_oak: ['wood_espresso', 'home_oak', 'wood_light'], trim_white: ['wall_grey', 'trim_white', 'trim_white'] }[t] || [t, t, t]);
const doors = (c, o) => {
const W = (o.x1 - o.x0) / o.n, s = o.s ?? -1, t = o.tex, f = Math.min(0.055, W * 0.2);
const B = (x0, y0, x1, y1, a, b, tex, light) => c.box([x0, y0, Math.min(o.z + s * a, o.z + s * b)], [x1, y1, Math.max(o.z + s * a, o.z + s * b)], tex, { collide: false, light });
const [dark, frame, edge] = P.shades(t);
for (let i = 0; i < o.n; i++) {
const a = o.x0 + i * W + 0.005, b = a + W - 0.01, lo = o.y0 + 0.005, hi = o.y1 - 0.005, e = 0.009;
B(a, lo, b, hi, 0, 0.012, dark, IN * 0.55);
B(a, lo, a + f, hi, 0.012, 0.026, frame, IN); B(b - f, lo, b, hi, 0.012, 0.026, frame, IN); B(a + f, lo, b - f, lo + f, 0.012, 0.026, frame, IN); B(a + f, hi - f, b - f, hi, 0.012, 0.026, frame, IN);
B(a + f, lo + f - e, b - f, lo + f, 0.012, 0.028, edge, IN); B(a, hi - e, b, hi, 0.012, 0.028, edge, IN);
const m = 0.02; B(a + f + m, lo + f + m, b - f - m, hi - f - m, 0.012, 0.022, t, IN); B(a + f + m, hi - f - m - e, b - f - m, hi - f - m, 0.012, 0.024, edge, IN);
const hx = (i % 2 === 0 && o.n > 1) ? b - f / 2 : a + f / 2, hl = Math.min(0.13, (hi - lo) * 0.3), hy = o.pull === 'top' ? hi - f - hl : o.pull === 'bottom' ? lo + f : (lo + hi - hl) / 2;
B(hx - 0.007, hy, hx + 0.007, hy + hl, 0.036, 0.05, 'steel_brushed', IN * 1.25);
for (const y of [hy + 0.008, hy + hl - 0.02]) B(hx - 0.005, y, hx + 0.005, y + 0.012, 0.026, 0.037, 'steel_brushed', IN * 0.8);
}
};
const books = (c, x0, x1, y, h, zf, zb, seed, full = 0.8) => {
const rnd = (k) => G.math.hash(seed * 1.7 + k * 2.31, k * 0.73 + seed), o = (light) => ({ collide: false, light });
for (let x = x0, k = 1; x < x1 - 0.06; k += 5) {
const left = x1 - x, q = rnd(k);
if (q < full || left < 0.12) {
const w = Math.min(left, 0.12 + rnd(k + 1) * 0.2), bh = Math.min(h - 0.03, 0.19 + rnd(k + 2) * 0.09), z = zf + 0.02 + rnd(k + 3) * 0.035, u = Math.floor(rnd(k + 4) * 3) / 3;
const [X, Z] = [w / 0.36, 1]; c.box([x, y, z + 0.004], [x + w, y + bh * 0.68, zb], { all: 'home_books', top: 'fabric_white' }, Object.assign({ fit: { front: [X, Z] } }, o(IN * 0.7)));
c.quad([[x, y, z], [x + w, y, z], [x + w, y + bh, z], [x, y + bh, z]], 'home_books', { light: IN * 1.05, uv: [[u, 1], [u + X, 1], [u + X, 0.02], [u, 0.02]] }); x += w + 0.003;
} else {
const w = Math.min(left, 0.17 + rnd(k + 1) * 0.08), m = x + w / 2, d = (zf + zb) / 2, kind = Math.floor(rnd(k + 2) * 4);
if (kind === 0) c.box([m - 0.07, y, d - 0.03], [m + 0.07, y + Math.min(h - 0.03, 0.18), d - 0.012], { all: 'wood_light', front: ['home_art_lake', 'home_art_barn', 'home_art_geese'][Math.floor(rnd(k + 3) * 3)] }, Object.assign({ fit: { front: true } }, o(IN)));
else if (kind === 1) { const v = ['fabric_blue', 'pool_tile', 'home_quilt_b'][Math.floor(rnd(k + 3) * 3)]; c.box([m - 0.045, y, d - 0.045], [m + 0.045, y + 0.09, d + 0.045], v, o(IN)); c.box([m - 0.028, y + 0.09, d - 0.028], [m + 0.028, y + 0.13, d + 0.028], v, o(IN * 0.85)); }
else if (kind === 2) for (let i = 0; i < 3; i++) { const e = 0.085 - i * 0.008, sh = (rnd(k + 3 + i) - 0.5) * 0.02; c.box([m - e + sh, y + i * 0.032, d - 0.07], [m + e + sh, y + i * 0.032 + 0.03, d + 0.06], { all: ['fabric_leather', 'fabric_blue', 'bin_red', 'home_tote_green'][Math.floor(rnd(k + 6 + i) * 4)], left: 'fabric_white', right: 'fabric_white' }, o(IN)); }
else c.box([m - 0.08, y, d - 0.07], [m + 0.08, y + Math.min(h - 0.04, 0.12), d + 0.07], 'laundry_wicker', o(IN));
x += w + 0.01;
}
}
};
P.lib = { IN, NC, legs, xf, doors, books };
P.IN = IN;
P.meta = {};
if (G.content) G.content.attachFurniture(P);
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('ac_unit', { category: 'outdoor' }, (c, p) => {
c.box([-0.45, 0, -0.45], [0.45, 0.85, 0.45], { side: 'ac_unit', top: 'metal' }, { fit: { front: true, back: true, left: true, right: true }, light: 1 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('agility_ramp', { category: 'outdoor', settings: [
{ key: 'l', label: 'Length', unit: 'm', min: 0.8, max: 6, step: 0.05, default: 2.6 },
] }, (c, p) => {
const l = p.l || 2.6, w = p.w || 0.4;
const mb = c.mb; const [x, y, z] = c.o; const rot = c.rot;
const pts = [[-l / 2, 0.02, -w / 2], [0, 0.9, -w / 2], [0, 0.9, w / 2], [-l / 2, 0.02, w / 2]];
const pts2 = [[0, 0.9, -w / 2], [l / 2, 0.02, -w / 2], [l / 2, 0.02, w / 2], [0, 0.9, w / 2]];
for (const q of [pts, pts2]) {
const wv = q.map((v) => { const [a, b] = xf(rot, v[0], v[2]); return [x + a, y + v[1], z + b]; });
mb.poly(wv, [[0, 0], [1, 0], [1, 1], [0, 1]], 'agility_blue', { light: IN });
}
const [a0, b0] = xf(rot, -l / 2, -w / 2), [a1, b1] = xf(rot, l / 2, w / 2);
c.ph.add({ min: [x + Math.min(a0, a1), y, z + Math.min(b0, b1)], max: [x + Math.max(a0, a1), y + 0.6, z + Math.max(b0, b1)], walkable: false, tag: 'ramp' });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('air_purifier', { category: 'living' }, (c, p) => {
c.box([-0.16, 0, -0.16], [0.16, 0.62, 0.16], { front: 'purifier', back: 'purifier', left: 'purifier', right: 'purifier', top: 'metal' }, { fit: { front: true, back: true, left: true, right: true } });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('arcade_cabinet', { category: 'arcade', settings: [
{ key: 'theme', label: 'Art', kind: 'select', options: [['a', 'A'], ['b', 'B'], ['c', 'C'], ['d', 'D']], default: 'a' },
] }, (c, p) => {
const k = p.theme || 'a', w = p.w || 0.62, d = 0.55, side = 'arcade_side_' + k;
c.box([-w / 2, 0, -d / 2], [w / 2, 0.95, d / 2], { front: 'arcade_base_' + k, side, back: 'trim_black', top: 'trim_black' }, { fit: { front: true, left: [1, 1], right: [1, 1] }, collide: false });
c.box([-w / 2 - 0.02, 0.95, -d / 2 - 0.18], [w / 2 + 0.02, 1.03, -d / 2 + 0.14], { top: 'arcade_controls', side: 'trim_black' }, { fit: { top: [Math.max(1, Math.round(w / 0.6)), 1] }, collide: false });
c.box([-w / 2, 1.03, -d / 2 + 0.12], [w / 2, 1.62, d / 2], { front: 'trim_black', side, back: 'trim_black' }, { fit: { left: [1, 1], right: [1, 1] }, collide: false });
c.box([-w / 2 + 0.05, 1.08, -d / 2 + 0.1], [w / 2 - 0.05, 1.57, -d / 2 + 0.12], k === 'a' ? 'arcade_screen' : 'arcade_screen_' + k, { fit: { front: [Math.max(1, Math.round(w / 0.6)), 1] }, emissive: true, collide: false });
c.box([-w / 2, 1.62, -d / 2 + 0.06], [w / 2, 1.84, d / 2], { front: 'arcade_marquee_' + k, side, top: 'trim_black', back: 'trim_black' }, { fit: { front: [Math.max(1, Math.round(w / 0.6)), 1] }, emissive: true, collide: false });
if (G.arcade) G.arcade.at.push(c.o);
c.solid([-w / 2, 0, -d / 2 - 0.18], [w / 2, 1.84, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('arcade_stool', { category: 'arcade', settings: [
{ key: 'theme', label: 'Art', kind: 'select', options: [['a', 'A'], ['b', 'B'], ['c', 'C'], ['d', 'D']], default: 'a' },
] }, (c, p) => {
const k = p.theme || 'a';
for (const x of [-0.15, 0.15]) for (const z of [-0.15, 0.15]) c.box([x - 0.012, 0, z - 0.012], [x + 0.012, 0.72, z + 0.012], 'stainless', { collide: false });
c.box([-0.17, 0.26, -0.17], [0.17, 0.285, 0.17], 'stainless', { collide: false, skip: 'tb' });
c.box([-0.2, 0.72, -0.2], [0.2, 0.8, 0.2], { top: 'stool_seat_' + k, side: 'trim_black', bottom: 'trim_black' }, { fit: { top: true }, collide: false });
c.solid([-0.13, 0, -0.13], [0.13, 0.8, 0.13]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('arcade_upright', { category: 'arcade', settings: [
{ key: 'theme', label: 'Game', kind: 'select', options: [['raid', 'Rapid Raid'], ['dunk', 'Dunk'], ['ninja', 'Ninja'], ['hawk', 'Star Hawk'], ['golf', 'Big Tee'], ['diner', 'Yum']], default: 'raid' },
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
{ key: 'gun', label: 'Light gun', kind: 'bool', default: false },
] }, (c, p) => {
const k = p.theme || 'raid', w = (p.w || 0.68) / 2, lo = 'upright_' + k + '_low', up = 'upright_' + k + '_top', K = 'trim_black', on = p.off !== true, u = (z) => (z + 0.42) / 0.82;
const S = [[lo, [[-0.32, 0], [0.4, 0], [0.4, 0.78], [-0.42, 0.78]]], [lo, [[-0.42, 0.78], [0.4, 0.78], [0.4, 1.0], [-0.42, 0.92]]], [up, [[0.02, 1.0], [0.4, 1.0], [0.4, 1.5], [-0.12, 1.5]]], [up, [[-0.36, 1.5], [0.4, 1.5], [0.4, 1.84], [-0.32, 1.84]]]];
for (const [t, q] of S) for (const s of [-1, 1]) { const P = q.map(([z, y]) => [s * w, y, z]), U = q.map(([z, y]) => [s > 0 ? 1 - u(z) : u(z), t === lo ? 1 - Math.min(y, 1) : 1 - (y - 1) / 0.84]); c.quad(s > 0 ? P.slice().reverse() : P, t, { light: 0.92, uv: s > 0 ? U.slice().reverse() : U }); }
const f = (a, b, t, o) => c.quad([[w, a[1], a[0]], [-w, a[1], a[0]], [-w, b[1], b[0]], [w, b[1], b[0]]], t, Object.assign({ light: 0.85, uv: [[0, 1], [1, 1], [1, 0], [0, 0]] }, o));
f([-0.32, 0], [-0.42, 0.78], 'upright_coin'); f([-0.42, 0.78], [-0.42, 0.92], K); f([-0.42, 0.92], [0.02, 1.0], 'arcade_controls', { light: 1.05 }); f([0.02, 1.0], [-0.12, 1.5], K, { light: 0.6 }); f([-0.12, 1.5], [-0.36, 1.5], K, { light: 0.5 }); f([-0.36, 1.5], [-0.32, 1.84], 'upright_' + k + '_marquee', on ? { emissive: 0.95 } : { light: 0.9 }); f([-0.32, 1.84], [0.4, 1.84], K, { light: 0.9 });
c.quad([[w - 0.07, 1.06, -0.006], [-w + 0.07, 1.06, -0.006], [-w + 0.07, 1.45, -0.116], [w - 0.07, 1.45, -0.116]], on ? { hawk: 'arcade_screen_c', raid: 'arcade_screen_c', diner: 'arcade_screen_b', golf: 'arcade_screen_d' }[k] || 'arcade_screen' : 'window_dark', { light: 0.8, emissive: on ? 0.9 : 0, uv: [[0, 1], [1, 1], [1, 0], [0, 0]] });
c.quad([[-w, 0, 0.4], [w, 0, 0.4], [w, 1.84, 0.4], [-w, 1.84, 0.4]], 'home_cardboard', { light: 0.45 });
if (p.gun) { c.box([-0.05, 0.94, -0.34], [0.05, 1.06, -0.24], K, NC); c.box([-0.03, 1.02, -0.5], [0.03, 1.09, -0.24], 'bin_red', NC); }
if (G.arcade && on) G.arcade.at.push(c.o);
c.solid([-w, 0, -0.42], [w, 1.84, 0.4]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, doors, books } = P.lib;
G.content.furniture('arched_bookcase', { category: 'living', settings: [
{ key: 'n', label: 'Shelves', min: 1, max: 5, step: 1, default: 3 },
{ key: 'fill', label: 'How full', unit: '%', min: 0, max: 100, step: 5, default: 80 },
] }, (c, p) => {
const w = p.w || 0.95, d = p.d || 0.4, h = p.h || 2.0, n = p.n || 3, t = p.tex || 'wood_espresso', x = w / 2, z = d / 2, low = Math.min(0.66, h * 0.36), seed = Math.floor(p.at[0] * 13 + p.at[2] * 29);
const [dark, frame, edge] = P.shades(t), B = (a, b, light = IN, tex = t) => c.box(a, b, tex, { collide: false, light });
B([-x + 0.02, 0, -z + 0.05], [x - 0.02, 0.07, z], IN * 0.6); B([-x, 0.07, -z + 0.03], [x, low - 0.03, z], IN * 0.9, dark); for (const s of [-1, 1]) B([s < 0 ? -x - 0.003 : x, 0.07, -z + 0.03], [s < 0 ? -x : x + 0.003, low - 0.03, z]);
doors(c, { x0: -x, x1: x, y0: 0.07, y1: low - 0.03, z: -z + 0.03, n: Math.max(2, Math.round(w / 0.48)), tex: t, pull: 'top' });
B([-x - 0.015, low - 0.03, -z - 0.02], [x + 0.015, low - 0.01, z], IN, frame); B([-x - 0.018, low - 0.01, -z - 0.024], [x + 0.018, low, z], IN, edge);
const zf = -z + 0.07, top = h - 0.1, H = (top - low) / n;
B([-x, low, z - 0.02], [x, h, z], IN, dark); for (const s of [-x, x - 0.04]) B([s, low, zf], [s + 0.04, h, z], IN, frame);
for (let i = 1; i < n; i++) B([-x + 0.04, low + i * H - 0.022, zf + 0.012], [x - 0.04, low + i * H, z], IN, frame);
if (p.fill !== 0) for (let i = 0; i < n; i++) books(c, -x + 0.05, x - 0.05, low + i * H, H - 0.022 - (i === n - 1 ? 0.03 : 0), zf + 0.02, z - 0.03, seed + i * 17, (p.fill ?? 80) / 100);
B([-x + 0.04, top, zf], [x - 0.04, h, zf + 0.03], IN, frame);
const R = x - 0.04, S = 7; for (let i = 0; i < S; i++) { const a = R * (1 - i / S), b = R * (1 - (i + 1) / S), drop = 0.1 * (1 - Math.sqrt(Math.max(0, 1 - ((a + b) / 2 / R) ** 2))) * 1.4; if (drop > 0.004) for (const s of [-1, 1]) B([Math.min(s * a, s * b), top - drop, zf], [Math.max(s * a, s * b), top, zf + 0.03], IN, frame); }
B([-x - 0.01, h, zf - 0.015], [x + 0.01, h + 0.02, z], IN, edge);
const C = 9, rise = 0.13; for (let i = 0; i < C; i++) { const a = -x + w * i / C, m = Math.abs((i + 0.5) / C * 2 - 1), y = h + 0.02 + rise * Math.sqrt(Math.max(0, 1 - m * m)); B([a, h + 0.02, zf], [a + w / C, y, z - 0.04], IN * 0.92); B([a - 0.004, y, zf - 0.025], [a + w / C + 0.004, y + 0.022, z - 0.03], IN, edge); }
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('armchair', { category: 'living' }, (c, p) => {
const f = p.tex || 'fabric_grey';
c.box([-0.45, 0, -0.45], [0.45, 0.42, 0.45], f);
c.box([-0.45, 0.42, 0.25], [0.45, 0.95, 0.45], f);
c.box([-0.45, 0.42, -0.45], [-0.3, 0.65, 0.25], f); c.box([0.3, 0.42, -0.45], [0.45, 0.65, 0.25], f);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('bar_counter', { category: 'kitchen' }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const w = (p.w || 1.5) / 2, d = (p.d || 0.45) / 2, h = p.h || 1.05, n = Math.max(1, Math.round(w * 2 / 0.6));
c.box([-w, 0, -d + 0.05], [w, h - 0.05, d - 0.02], { all: 'bar_cabinet' }, Object.assign(O(0.95), { fit: { front: [n, 1], back: [n, 1], left: true, right: true } })); S([-w - 0.02, h - 0.05, -d], [w + 0.02, h, d], 'pool_wood', 1.5);
c.solid([-w, 0, -d], [w, h, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('bar_island', { category: 'kitchen' }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const w = (p.w || 2) / 2, d = (p.d || 0.85) / 2, h = p.h || 1.05, n = Math.max(1, Math.round(w * 2 / 0.6));
c.box([-w + 0.08, 0.06, -d + 0.26], [w - 0.08, h - 0.06, d - 0.04], { all: 'bar_cabinet' }, Object.assign(O(1), { fit: { front: [n, 1], back: [n, 1], left: true, right: true } })); S([-w + 0.12, 0, -d + 0.32], [w - 0.12, 0.06, d - 0.08], 'trim_black', 0.6);
for (const s of [-1, 1]) S([s * (w - 0.08) - 0.06, 0, -d + 0.04], [s * (w - 0.08) + 0.06, h - 0.06, -d + 0.16], 'pool_wood', 1.05);
S([-w, h - 0.06, -d], [w, h, d], 'bar_top', 1.15);
c.solid([-w, 0, -d], [w, h, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('bar_run', { category: 'kitchen', settings: [
{ key: 'gap', label: 'Gap for the window', unit: 'm', min: 0, max: 5, step: 0.1, default: 2.6 },
{ key: 'off', label: 'Window to the side', unit: 'm', min: -3, max: 3, step: 0.05, default: 0 },
] }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const w = (p.w || 3.6) / 2, d = 0.3, H = 0.9, K = 'bar_cabinet', D = 'espresso_dark', n = Math.max(1, Math.round(w * 2 / 0.6)), g = (p.gap ?? 2.6) / 2, o = p.off || 0, T = 'countertop';
c.box([-w, 0.08, -d + 0.02], [w, H, d], { front: K, side: D, top: D }, Object.assign(O(1), { fit: { front: [n, 1] } })); S([-w + 0.02, 0, -d + 0.08], [w - 0.02, 0.08, d], 'trim_black', 0.6);
S([-w - 0.01, H, -d - 0.02], [w + 0.01, H + 0.04, d], D, 1.5); S([-w, H + 0.04, d - 0.02], [w, H + 0.1, d], D, 1.4);
S([o - 0.28, H + 0.041, -0.2], [o + 0.28, H + 0.05, 0.16], 'stainless', 1.1); S([o - 0.25, H + 0.05, -0.17], [o + 0.25, H + 0.052, 0.13], 'trim_black', 0.7); c.tube([[o, H + 0.04, 0.2], [o, H + 0.32, 0.2], [o, H + 0.36, 0.14], [o, H + 0.34, 0.06], [o, H + 0.28, 0.04]], 0.013, 'stainless'); S([o + 0.06, H + 0.04, 0.19], [o + 0.075, H + 0.14, 0.21], 'stainless'); S([o + 0.42, H + 0.04, 0.05], [o + 0.52, H + 0.28, 0.15], 'fabric_white', 1.05);
const rnd = (k) => { const q = Math.sin(k * 91.7 + 3.1) * 43758.5; return q - Math.floor(q); }, B = ['trim_black', 'utility_green', 'home_oak', 'bin_red', 'leather_brown', 'glass_tint'];
for (const [a, b] of [[-w, o - g], [o + g, w]]) { if (b - a < 0.25) continue;
S([a, H + 0.04, d - 0.015], [b, 2.3, d], 'bar_tile', 0.9); S([a, 2.0, -0.02], [b, 2.32, d], K, 1.05);
for (const y of [1.4, 1.7]) { S([a + 0.01, y, 0.06], [b - 0.01, y + 0.03, d], D, 1.4); for (let x = a + 0.07, k = 0; x < b - 0.05; x += 0.095 + rnd(k + y) * 0.05, k++) { const e = rnd(k * 3 + y * 7 + a), h = 0.13 + e * 0.09, t = B[Math.floor(rnd(k * 5 + y + b) * 5)]; S([x - 0.028, y + 0.03, 0.14], [x + 0.028, y + 0.03 + h * 0.7, 0.2], t, 1.15); S([x - 0.011, y + 0.03 + h * 0.7, 0.158], [x + 0.011, y + 0.03 + h, 0.182], t, 1.3); } }
for (const x of [a, b - 0.02]) S([x, 1.36, 0.04], [x + 0.02, 2.0, d], D, 1.2); }
c.solid([-w, 0, -d], [w, H + 0.04, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('bar_taps', { category: 'kitchen', settings: [
{ key: 'n', label: 'Taps', min: 1, max: 8, step: 1, default: 3 },
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 1.05 },
] }, (c, p) => {
const y = p.y || 1.05, n = p.n || 3, w = n * 0.12 + 0.08;
c.box([-0.03, y, -0.03], [0.03, y + 0.32, 0.03], 'stainless', NC);
c.box([-w / 2, y + 0.3, -0.04], [w / 2, y + 0.38, 0.04], 'stainless', NC);
for (let i = 0; i < n; i++) { const x = -w / 2 + 0.1 + i * 0.12; c.box([x - 0.012, y + 0.38, -0.012], [x + 0.012, y + 0.52, 0.012], 'trim_black', NC); }
c.box([-w / 2, y, -0.1], [w / 2, y + 0.015, 0.1], 'metal', NC);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('barbell_post', { category: 'gym' }, (c, p) => {
c.box([-0.36, 0, -0.52], [0.36, 0.014, 0.2], 'home_rubber', NC); c.box([-0.3, 0.014, -0.06], [0.3, 0.05, 0.06], 'trim_black', NC);
c.tube([[-0.34, 0.075, -0.02], [0.34, 0.075, -0.02]], 0.028, 'trim_black'); c.box([-0.07, 0.014, -0.08], [0.07, 0.13, 0.08], 'wall_dark', NC);
c.tube([[0, 0.1, 0], [0, 0.5, 0]], 0.026, 'trim_black'); c.tube([[0, 0.5, 0], [0, 1.78, 0]], 0.016, 'trim_black'); c.tube([[0, 1.78, 0], [0, 2.14, 0]], 0.026, 'trim_black'); c.tube([[0, 1.76, 0], [0, 1.79, 0]], 0.036, 'wall_dark'); c.tube([[0, 0.49, 0], [0, 0.52, 0]], 0.036, 'metal');
c.solid([-0.06, 0, -0.06], [0.06, 2.1, 0.06]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('barstool', { category: 'seating' }, (c, p) => {
legs(c, 0.17, 0.66, 0.024, 'wood_espresso');
c.box([-0.18, 0.28, -0.18], [0.18, 0.31, 0.18], 'wood_espresso', NC);
c.box([-0.21, 0.64, -0.21], [0.21, 0.76, 0.21], 'fabric_leather', NC);
c.box([-0.2, 0.76, 0.15], [0.2, 1.18, 0.21], { front: 'fabric_leather', back: 'wood_espresso', side: 'wood_espresso', top: 'wood_espresso' }, NC);
for (const x of [-0.2, 0.17]) c.box([x, 0.76, 0.12], [x + 0.03, 1.15, 0.21], 'wood_espresso', NC);
c.solid([-0.14, 0, -0.14], [0.14, 1.0, 0.16]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('baseboard', { category: 'living' }, (c, p) => {
const w = (p.w || 2) / 2, h = p.h || 0.12; c.box([-w, 0, -0.016], [w, h, 0], p.tex || 'wall_dark', { collide: false, omit: ['back', 'bottom'] });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('bass_guitar', { category: 'living', settings: [
{ key: 'color', label: 'Colour', kind: 'select', options: [['sunburst', 'Sunburst'], ['black', 'Black'], ['cream', 'Cream'], ['red', 'Red'], ['blue', 'Blue']], default: 'sunburst' },
{ key: 'lean', label: 'Lean', unit: 'degrees', min: 0, max: 30, step: 1, default: 13 },
] }, (c, p) => {
const Q = (v, uv, t, n, l) => { const a = v[0], e = [0, 1, 2].map((i) => v[1][i] - a[i]), f = [0, 1, 2].map((i) => v[2][i] - a[i]), k = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2]; if (k > 0) { v = v.slice().reverse(); uv = uv.slice().reverse(); } c.quad(v, t, { uv, light: IN * l }); };
const col = p.color || 'sunburst', B = 'bass_' + col, A = (p.lean ?? 13) * Math.PI / 180, C = Math.cos(A), S = Math.sin(A), T = 0.022;
const W = (u, v, t) => [u, 0.006 + T * S + v * C - t * S, v * S + t * C], nf = [0, S, -C], nb = [0, -S, C];
const slab = (R, t0, t1, face, edge, uv, l = 1) => { for (let i = 0; i + 1 < R.length; i++) { const [v, a, b] = R[i], [w, d, e] = R[i + 1], M = [[a, v], [b, v], [e, w], [d, w]];
Q(M.map(([x, y]) => W(x, y, t0)), M.map(([x, y]) => uv(x, y)), face, nf, l); Q(M.map(([x, y]) => W(x, y, t1)), M.map(([x, y]) => uv(x, y)), edge, nb, l * 0.7);
for (const [x, y, s] of [[a, d, -1], [b, e, 1]]) Q([W(x, v, t0), W(x, v, t1), W(y, w, t1), W(y, w, t0)], [[0.1, 0.9], [0.2, 0.9], [0.2, 0.7], [0.1, 0.7]], edge, [s, 0, 0], l * 0.85); }
const [v0, a0, b0] = R[0], [v1, a1, b1] = R[R.length - 1]; Q([W(a0, v0, t0), W(b0, v0, t0), W(b0, v0, t1), W(a0, v0, t1)], [[0, 1], [1, 1], [1, 0.9], [0, 0.9]], edge, [0, -1, 0], l * 0.6); Q([W(a1, v1, t0), W(b1, v1, t0), W(b1, v1, t1), W(a1, v1, t1)], [[0, 0.1], [1, 0.1], [1, 0], [0, 0]], edge, [0, 1, 0], l * 1.1); };
const bu = (x, y) => [(x + 0.17) / 0.34, 1 - y / 0.54], flat = (x, y) => [x * 4, 1 - y * 4];
slab([[0, -0.07, 0.06], [0.035, -0.135, 0.125], [0.1, -0.165, 0.155], [0.17, -0.155, 0.145], [0.25, -0.118, 0.115], [0.32, -0.125, 0.128], [0.385, -0.142, 0.138]], -T, T, B, B, bu);
slab([[0.385, -0.142, -0.03], [0.45, -0.138, -0.062], [0.53, -0.118, -0.09]], -T, T, B, B, bu); slab([[0.385, 0.03, 0.138], [0.43, 0.058, 0.13], [0.475, 0.085, 0.112]], -T, T, B, B, bu);
slab([[0.12, 0.02, 0.1], [0.2, -0.06, 0.115], [0.3, -0.075, 0.09], [0.37, -0.06, 0.1]], -T - 0.004, -T, col === 'cream' || col === 'sunburst' ? 'trim_black' : 'trim_white', 'trim_black', flat);
slab([[0.2, -0.04, 0.04], [0.225, -0.04, 0.04]], -T - 0.014, -T, 'espresso_dark', 'espresso_dark', flat, 0.8); slab([[0.28, -0.04, 0.04], [0.305, -0.04, 0.04]], -T - 0.014, -T, 'espresso_dark', 'espresso_dark', flat, 0.8);
slab([[0.075, -0.04, 0.04], [0.115, -0.04, 0.04]], -T - 0.014, -T, 'steel_brushed', 'steel_brushed', flat, 1.1); for (const [x, y] of [[0.09, 0.16], [0.105, 0.125]]) slab([[y, x - 0.01, x + 0.01], [y + 0.02, x - 0.01, x + 0.01]], -T - 0.016, -T, 'steel_brushed', 'steel_brushed', flat);
for (let i = 0; i < 4; i++) { const x = -0.021 + i * 0.014; Q([W(x - 0.002, 0.1, -T - 0.019), W(x + 0.002, 0.1, -T - 0.019), W(x + 0.002, 0.42, -T - 0.019), W(x - 0.002, 0.42, -T - 0.019)], [[0, 1], [0.1, 1], [0.1, 0], [0, 0]], 'steel_brushed', nf, 1.2); }
slab([[0.36, -0.029, 0.029], [0.97, -0.022, 0.022]], -T - 0.012, 0.004, 'bass_neck', 'wood_light', (x, y) => [0.5 + x / 0.058, (0.97 - y) / 0.61]);
slab([[0.97, -0.024, 0.024], [1.0, -0.045, 0.034], [1.1, -0.052, 0.03], [1.15, -0.024, 0.034]], -T, -T + 0.022, col === 'black' ? 'trim_black' : 'wood_light', 'wood_light', flat);
for (let i = 0; i < 4; i++) { const y = 1.0 + i * 0.033; slab([[y, -0.085, -0.045], [y + 0.016, -0.085, -0.045]], -T + 0.004, -T + 0.016, 'steel_brushed', 'steel_brushed', flat); }
const z = 1.15 * S; c.solid([-0.17, 0, -0.04], [0.17, 1.1, Math.min(z, 0.2) + 0.04]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('bed', { category: 'bedroom', settings: [
{ key: 'l', label: 'Length', unit: 'm', min: 1.5, max: 3, step: 0.05, default: 2.1 },
] }, (c, p) => {
const w = p.w || 1.6, l = p.l || 2.1, f = p.tex || 'fabric_blue';
c.box([-w / 2, 0, -l / 2], [w / 2, 0.35, l / 2], 'wall_dark');
c.box([-w / 2 + 0.03, 0.35, -l / 2 + 0.03], [w / 2 - 0.03, 0.58, l / 2 - 0.03], { top: f, side: 'mattress' });
c.box([-w / 2 + 0.1, 0.58, l / 2 - 0.5], [-0.05, 0.72, l / 2 - 0.15], 'fabric_white', { collide: false });
c.box([0.05, 0.58, l / 2 - 0.5], [w / 2 - 0.1, 0.72, l / 2 - 0.15], 'fabric_white', { collide: false });
c.box([-w / 2 - 0.05, 0, l / 2], [w / 2 + 0.05, 1.2, l / 2 + 0.08], 'fabric_grey');
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('bedside_table', { category: 'bedroom', settings: [
{ key: 'book', label: 'Book and glasses', kind: 'bool', default: true },
{ key: 'clock', label: 'Alarm clock', kind: 'bool', default: false },
] }, (c, p) => {
const F1 = { fit: { front: true }, collide: false };
const w = p.w || 0.5, d = p.d || 0.42, h = p.h || 0.62, t = p.tex || 'home_oak', x = w / 2, z = d / 2;
for (const a of [-x + 0.02, x - 0.06]) for (const b of [-z + 0.02, z - 0.06]) c.box([a, 0, b], [a + 0.04, h - 0.03, b + 0.04], t, NC);
c.box([-x, h - 0.03, -z], [x, h, z], t, NC);
c.box([-x + 0.03, h - 0.2, -z + 0.03], [x - 0.03, h - 0.03, z - 0.02], { all: t, front: 'home_drawer' }, F1);
c.box([-x + 0.03, 0.15, -z + 0.03], [x - 0.03, 0.17, z - 0.03], t, NC);
c.box([-x + 0.08, 0.17, -0.1], [x - 0.14, 0.22, 0.1], { all: 'fabric_white', left: 'home_books', front: 'bin_red', top: 'bin_red' }, NC);
if (p.book !== false) { c.box([-0.2, h, -z + 0.04], [-0.04, h + 0.03, -z + 0.25], { all: 'fabric_white', top: 'fabric_blue' }, NC); c.box([-0.17, h + 0.03, -z + 0.09], [-0.07, h + 0.04, -z + 0.12], 'trim_black', NC); }
if (p.clock) { c.box([0.02, h, -z + 0.06], [0.2, h + 0.08, -z + 0.14], 'trim_black', NC); c.box([0.04, h + 0.025, -z + 0.054], [0.18, h + 0.06, -z + 0.06], 'bin_red', { collide: false, emissive: true }); }
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('bicycle', { category: 'garage', settings: [
{ key: 'basket', label: 'Basket', kind: 'bool', default: false },
] }, (c, p) => {
const wheel = (x, y, r, z, t = 0.022, tex = 'home_rubber') => { const g = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2; g.push([x + Math.cos(a) * r, y + Math.sin(a) * r, z]); } c.tube(g, t, tex); };
const t = p.tex || 'bin_red', r = 0.33, A = [0.53, r, 0], B = [-0.53, r, 0], K = [0.08, 0.3, 0], ST = [0.2, 0.82, 0], HD = [-0.36, 0.86, 0], HL = [-0.4, 0.7, 0];
for (const h of [A, B]) { wheel(h[0], h[1], r, 0); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4 + 0.2; c.tube([[h[0] - Math.cos(a) * r, h[1] - Math.sin(a) * r, 0], [h[0] + Math.cos(a) * r, h[1] + Math.sin(a) * r, 0]], 0.0035, 'metal'); } c.box([h[0] - 0.025, h[1] - 0.025, -0.05], [h[0] + 0.025, h[1] + 0.025, 0.05], 'metal', NC); }
for (const [a, b] of [[K, ST], [K, HL], [ST, HD], [HD, HL]]) c.tube([a, b], 0.017, t); for (const s of [-0.045, 0.045]) { c.tube([[0.08, 0.3, s * 0.5], [0.53, r, s]], 0.01, t); c.tube([[0.2, 0.8, s * 0.4], [0.53, r, s]], 0.009, t); c.tube([[-0.4, 0.7, s * 0.7], [-0.45, 0.56, s], [-0.53, r, s]], 0.012, t); }
c.tube([[0.2, 0.82, 0], [0.24, 0.95, 0]], 0.012, 'metal'); c.box([0.14, 0.95, -0.07], [0.38, 1.0, 0.07], 'trim_black', NC); c.box([0.06, 0.95, -0.03], [0.14, 0.99, 0.03], 'trim_black', NC);
c.tube([[-0.36, 0.86, 0], [-0.34, 0.99, 0]], 0.012, 'metal'); c.tube([[-0.24, 1.03, -0.28], [-0.34, 1.0, -0.12], [-0.34, 1.0, 0.12], [-0.24, 1.03, 0.28]], 0.012, 'metal'); for (const s of [-1, 1]) c.tube([[-0.25, 1.025, s * 0.26], [-0.17, 1.03, s * 0.31]], 0.019, 'trim_black');
c.box([0.0, 0.22, -0.055], [0.16, 0.38, -0.045], 'metal', NC); for (const s of [-1, 1]) { c.tube([[0.08, 0.3, s * 0.07], [0.08 + s * 0.05, 0.3 - s * 0.16, s * 0.08]], 0.009, 'metal'); c.box([0.02 + s * 0.05, 0.29 - s * 0.16, s * 0.12 - 0.045], [0.13 + s * 0.05, 0.31 - s * 0.16, s * 0.12 + 0.045], 'trim_black', NC); }
c.tube([[0.12, 0.28, -0.03], [0.2, 0.01, -0.16]], 0.009, 'metal'); if (p.basket) c.box([-0.68, 0.78, -0.17], [-0.42, 0.98, 0.17], 'laundry_wicker', NC);
c.solid([-0.86, 0, -0.14], [0.86, 0.95, 0.14]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('big_canvas', { category: 'decor', settings: [
{ key: 'art', label: 'Picture', kind: 'select', options: [['abstract', 'Abstract, grey'], ['knot', 'Knot'], ['poster', 'Dark poster'], ['leaves', 'Pale leaves, grey']], default: 'abstract' },
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 0.95 },
] }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const w = (p.w || 1.6) / 2, h = p.h || 1.2, y = p.y ?? 0.95, A = 'art_' + (p.art || 'abstract');
S([-w, y, -0.035], [w, y + h, 0], 'espresso_dark', 1.2); c.box([-w + 0.025, y + 0.025, -0.042], [w - 0.025, y + h - 0.025, -0.034], { all: 'espresso_dark', front: A }, Object.assign(O(1), { fit: { front: true } }));
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('bins', { category: 'garage', settings: [
{ key: 'n', label: 'Bins', min: 1, max: 12, step: 1, default: 3 },
] }, (c, p) => {
const n = p.n || 3;
for (let i = 0; i < n; i++) c.box([-0.3, i * 0.32, -0.22], [0.3, i * 0.32 + 0.3, 0.22], { all: 'bin_red' }, { fit: { front: true } });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('blanket_chest', { category: 'bedroom' }, (c, p) => {
const w = p.w || 1.2, d = p.d || 0.46, h = p.h || 0.48, t = p.tex || 'home_oak', x = w / 2, z = d / 2;
c.box([-x, 0, -z], [x, 0.07, z], 'wood_espresso', NC); c.box([-x + 0.015, 0.07, -z + 0.015], [x - 0.015, h - 0.05, z - 0.015], t, NC); c.box([-x - 0.01, h - 0.05, -z - 0.01], [x + 0.01, h, z], t, NC);
const n = 3, B = (w - 0.12) / n; for (let k = 0; k < n; k++) c.box([-x + 0.08 + k * B, 0.12, -z + 0.003], [-x + 0.04 + k * B + B, h - 0.1, -z + 0.015], 'butcher_block', NC);
c.box([-0.03, h - 0.1, -z - 0.012], [0.03, h - 0.03, -z], 'metal', NC);
c.box([x - 0.5, h, -0.14], [x - 0.12, h + 0.09, 0.14], p.throw || 'home_quilt_b', NC);
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('block', { category: 'building' }, (c, p) => {
const [w, h, d] = p.size, y = p.y || 0; c.box([-w / 2, y, -d / 2], [w / 2, y + h, d / 2], p.tex,
{ fit: p.fit, light: p.light, collide: p.collide, emissive: p.emissive ?? (p.tex === 'ceiling' && y > 1.8 ? -0.35 : undefined) });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('board_games', { category: 'recreation' }, (c, p) => {
const w = p.w || 0.4, h = p.h || 0.3; c.box([-w / 2, 0, -0.14], [w / 2, h, 0.14], { all: 'home_games', top: 'fabric_white' }, { fit: { front: true, back: true, left: true, right: true }, collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, books } = P.lib;
G.content.furniture('bookcase', { category: 'storage', settings: [
{ key: 'n', label: 'Shelves', min: 2, max: 7, step: 1, default: 5 },
{ key: 'fill', label: 'How full', unit: '%', min: 0, max: 100, step: 5, default: 75 },
] }, (c, p) => {
const w = p.w || 1.0, d = p.d || 0.4, h = p.h || 2.0, n = p.n || Math.max(2, Math.round(h / 0.4)), t = p.tex || 'wall_dark', x = w / 2, z = d / 2, H = (h - 0.09) / n, seed = Math.floor(p.at[0] * 13 + p.at[2] * 29);
const dark = P.shades(t)[0], B = (a, b, light = IN, tex = t) => c.box(a, b, tex, { collide: false, light }), bays = Math.max(1, Math.round(w / 1.1)), W = (w - 0.03) / bays;
B([-x, 0, z - 0.015], [x, h, z], IN, dark); B([-x + 0.01, 0, -z + 0.03], [x - 0.01, 0.06, z], IN * 0.6);
for (let k = 0; k <= bays; k++) B([-x + k * W, 0, -z], [-x + k * W + 0.03, h, z], IN * 0.95);
for (let i = 0; i <= n; i++) B([-x + (i === n ? -0.01 : 0), 0.06 + i * H, -z + (i === n ? -0.01 : 0.008)], [x + (i === n ? 0.01 : 0), 0.085 + i * H + (i === n ? 0.005 : 0), z], IN * 1.1);
if (p.fill !== 0) for (let i = 0; i < n; i++) for (let k = 0; k < bays; k++) books(c, -x + k * W + 0.035, -x + (k + 1) * W - 0.005, 0.085 + i * H, H - 0.025, -z + 0.02, z - 0.025, seed + i * 17 + k * 41, (p.fill ?? 75) / 100);
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('boot_bench', { category: 'garage', settings: [
{ key: 'coats', label: 'Coats', min: 0, max: 5, step: 1, default: 2 },
{ key: 'boots', label: 'Pairs of boots', min: 0, max: 4, step: 1, default: 2 },
] }, (c, p) => {
const w = p.w || 1.4, x = w / 2, t = p.tex || 'home_oak';
c.box([-x, 0.42, -0.2], [x, 0.46, 0.2], t, NC); for (const s of [-x, x - 0.04]) c.box([s, 0, -0.18], [s + 0.04, 0.42, 0.2], t, NC); c.box([-x + 0.04, 0.1, -0.16], [x - 0.04, 0.12, 0.18], t, NC);
c.box([-x, 1.6, 0.17], [x, 1.74, 0.2], t, NC); for (let k = 0; k < 5; k++) { const a = -x + 0.14 + (w - 0.28) * k / 4; c.box([a - 0.012, 1.64, 0.1], [a + 0.012, 1.67, 0.17], 'trim_black', NC); }
const C = ['utility_green', 'fabric_blue', 'garage_orange', 'fabric_leather', 'bin_red'];
for (let k = 0; k < (p.coats ?? 2); k++) { const a = -x + 0.14 + (w - 0.28) * ((k * 2) % 5) / 4, l = 0.8 - 0.1 * (k % 2); c.box([a - 0.17, 1.64 - l, 0.03], [a + 0.17, 1.64, 0.16], C[k], NC); for (const s of [-1, 1]) c.box([a + s * 0.2 - 0.045, 1.64 - l * 0.85, 0.05], [a + s * 0.2 + 0.045, 1.58, 0.15], C[k], NC); c.box([a - 0.006, 1.66 - l, 0.024], [a + 0.006, 1.6, 0.032], 'metal', NC); c.box([a - 0.09, 1.62, 0.06], [a + 0.09, 1.7, 0.16], C[k], NC); }
for (let k = 0; k < (p.boots ?? 2); k++) for (const s of [0, 0.12]) { const a = -x + 0.12 + k * 0.36 + s, b = k % 2 ? 'home_rubber' : 'dirt'; c.box([a, 0.12, -0.02], [a + 0.09, 0.37, 0.09], b, NC); c.box([a, 0.12, -0.14], [a + 0.09, 0.2, -0.02], b, NC); }
c.solid([-x, 0, -0.2], [x, 0.46, 0.2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('bottle_shelf', { category: 'kitchen', settings: [
{ key: 'rows', label: 'Shelves', min: 1, max: 8, step: 1, default: 3 },
{ key: 'seed', label: 'Bottle mix', min: 0, max: 99, step: 1, default: 0 },
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 1.1 },
] }, (c, p) => {
const w = p.w || 1.0, y0 = p.y || 1.1, rows = p.rows || 3, gap = 0.36, d = 0.2;
const glass = ['utility_green', 'wood_light', 'display_glass', 'bin_red', 'utility_green', 'wood_light', 'trim_white'];
let k = (p.seed || 0) * 3;
for (let r = 0; r < rows; r++) {
const y = y0 + r * gap;
c.box([-w / 2, y, 0.08 - d], [w / 2, y + 0.03, 0.12], 'wood_espresso', NC);
for (let x = -w / 2 + 0.06; x < w / 2 - 0.05; x += 0.1 + ((k * 7) % 3) * 0.015) {
const h = 0.2 + ((k * 5) % 4) * 0.035, bw = 0.035 + ((k * 3) % 2) * 0.01;
c.box([x, y + 0.03, -0.02 - bw], [x + bw * 2, y + 0.03 + h, -0.02 + bw], glass[k % glass.length], NC);
c.box([x + bw * 0.6, y + 0.03 + h, -0.02 - bw * 0.4], [x + bw * 1.4, y + 0.1 + h, -0.02 + bw * 0.4], glass[k % glass.length], NC);
k++;
}
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('boulder', { category: 'outdoor', settings: [
{ key: 's', label: 'Size', unit: 'm', min: 0.15, max: 2.5, step: 0.05, default: 0.7 },
{ key: 'h', label: 'Height for its size', min: 0.3, max: 1.2, step: 0.02, default: 0.62 },
{ key: 'seed', label: 'Shape', min: 0, max: 30, step: 1, default: 1 },
] }, (c, p) => {
const s = p.s || 0.7, S = (p.seed ?? 1) + 1, h = s * (p.h || 0.62), N = 7, R = (i) => { const q = Math.sin(i * 12.99 + S * 37.7) * 43758.5; return q - Math.floor(q); };
const ring = (k, rr, y) => Array.from({ length: N }, (_, i) => { const a = (i + 0.5 * (k % 2) + R(i + k * 9) * 0.35) / N * Math.PI * 2, q = s / 2 * rr * (0.86 + 0.28 * R(i * 3 + k)); return [Math.cos(a) * q * 1.15, y + (k === 2 ? (R(i + 50) - 0.5) * h * 0.18 : 0), Math.sin(a) * q * 0.92]; });
const L = [ring(0, 0.95, -0.25), ring(1, 1.05, h * 0.45), ring(2, 0.66, h * 0.92)], T = [0, h * 1.02, 0], U = 1.2;
const lit = (a, b, q) => { const u = b.map((v, i) => v - a[i]), v = q.map((e, i) => e - a[i]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1, m = [(a[0] + b[0] + q[0]) / 3, 0.05, (a[2] + b[2] + q[2]) / 3]; n = n.map((e) => e / l); if (n[0] * m[0] + n[1] * 0.3 + n[2] * m[2] < 0) n = n.map((e) => -e); return 0.62 + 0.42 * Math.max(0, n[1]) + 0.12 * (0.5 - 0.5 * n[0]); };
for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) { const j = (i + 1) % N, q = [L[k][i], L[k][j], L[k + 1][j], L[k + 1][i]]; c.quad(q, 'rock_tan', { light: lit(q[0], q[1], q[2]), uv: [[i * 0.5 * U, k], [(i + 1) * 0.5 * U, k], [(i + 1) * 0.5 * U, k + 0.7], [i * 0.5 * U, k + 0.7]] }); }
for (let i = 0; i < N; i++) { const a = L[2][i], b = L[2][(i + 1) % N], uv = (e) => [e[0] * 1.6 + 0.5, e[2] * 1.6 + 0.5]; c.quad([a, b, T, T], 'rock_tan', { light: lit(a, b, T), uv: [uv(a), uv(b), uv(T), uv(T)] }); }
c.solid([-s * 0.45, 0, -s * 0.38], [s * 0.45, h, s * 0.38]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('brush_mower', { category: 'vehicles', settings: [
{ key: 'boxes', label: 'Little boxes left on it', kind: 'bool', default: true },
] }, (c, p) => {
const R = 'tractor_red', K = 'trim_black', o = [[-0.42, -0.72], [0.42, -0.72], [0.8, -0.35], [0.8, 0.62], [0.6, 0.78], [-0.6, 0.78], [-0.8, 0.62], [-0.8, -0.35]], y0 = 0.14, y1 = 0.34, n = o.length;
for (let i = 0; i < n; i++) { const a = o[i], b = o[(i + 1) % n], l = 0.72 + 0.12 * Math.sin(i * 1.7); c.quad([[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], R, { light: l }); c.quad([[a[0], 0.03, a[1]], [b[0], 0.03, b[1]], [b[0], y0, b[1]], [a[0], y0, a[1]]], K, { light: l }); const m = [0, 0.4, 0]; c.quad([[a[0], y1, a[1]], [b[0], y1, b[1]], m, m], R, { light: 1.02 - 0.05 * (i % 3) }); }
for (const s of [-1, 1]) { c.tube([[s * 0.36, 0.36, -0.62], [s * 0.1, 1.0, -0.5]], 0.034, R); c.tube([[s * 0.1, 1.0, -0.5], [s * 0.5, 0.38, 0.6]], 0.03, R); c.box([s * 0.4 - 0.03, 0.3, -0.86], [s * 0.4 + 0.03, 0.62, -0.6], R, NC); c.box([s * 0.4 - 0.08, 0.42, -0.84], [s * 0.4 + 0.08, 0.46, -0.8], 'metal', NC); }
c.box([-0.13, 0.94, -0.56], [0.13, 1.06, -0.44], R, NC); c.can([0, 0.38, 0], 0.17, 0.26, K, { sides: 9, top: K }); c.tube([[0, 0.55, -0.12], [0, 0.6, -0.95]], 0.065, K); c.tube([[0, 0.58, -0.6], [0, 0.6, -1.05]], 0.038, 'metal');
if (p.boxes !== false) for (const [x, z, h] of [[0.36, 0.34, 0], [0.37, 0.35, 0.1], [0.35, 0.34, 0.2]]) c.box([x - 0.12, 0.37 + h, z - 0.09], [x + 0.12, 0.465 + h, z + 0.09], { all: 'fabric_white', front: 'laundry_label' }, { fit: { front: true }, collide: false });
c.solid([-0.8, 0, -0.7], [0.8, 0.5, 0.78]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('cabinet', { category: 'storage', settings: [
{ key: 'unit', label: 'Door width', unit: 'm', min: 0.2, max: 2, step: 0.05, default: 0.8 },
{ key: 'side', label: 'Sides', kind: 'texture', default: undefined },
{ key: 'top', label: 'Top', kind: 'texture', default: undefined },
] }, (c, p) => {
const w = p.w || 1, d = p.d || 0.6, h = p.h || 0.9, t = p.tex || 'cabinet_white';
c.box([-w / 2, 0, -d / 2], [w / 2, h, d / 2], { front: t, side: p.side || P.plain(t), top: p.top || P.plain(t) }, { fit: { front: [Math.max(1, Math.round(w / (p.unit || 0.8))), 1] } });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('camp_chairs', { category: 'garage', settings: [
{ key: 'n', label: 'Chairs', min: 0, max: 4, step: 1, default: 2 },
] }, (c, p) => {
c.box([-0.45, 0, -0.18], [0.12, 0.3, 0.18], 'bin_red', NC); c.box([-0.46, 0.3, -0.19], [0.13, 0.37, 0.19], 'fabric_white', NC); c.tube([[-0.4, 0.3, -0.2], [-0.4, 0.42, -0.2], [0.07, 0.42, -0.2], [0.07, 0.3, -0.2]], 0.012, 'fabric_white'); c.solid([-0.46, 0, -0.19], [0.13, 0.38, 0.19]);
for (let k = 0; k < (p.n ?? 2); k++) { const x = 0.26 + k * 0.17, t = k % 2 ? 'utility_green' : 'fabric_blue'; c.tube([[x, 0.05, -0.04], [x + 0.01, 0.85, 0.14]], 0.062, t); for (const s of [-0.03, 0.03]) c.tube([[x + s, 0, -0.06], [x + s, 0.06, -0.04]], 0.01, 'metal'); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('candy_machine', { category: 'decor', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 3, step: 0.05, default: 1.05 },
] }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const y = p.y ?? 1.05, N = 8, at = (r, h, k) => [Math.cos(k / N * 6.2832) * r, y + h, Math.sin(k / N * 6.2832) * r], R = [[0.085, 0.17], [0.13, 0.22], [0.145, 0.29], [0.13, 0.36], [0.08, 0.41]];
c.can([0, y, 0], 0.115, 0.03, 'bin_red', { sides: N, top: 'bin_red', light: IN }); c.can([0, y + 0.03, 0], 0.085, 0.14, 'bin_red', { sides: N, light: IN * 1.05 }); S([-0.035, y + 0.06, -0.1], [0.035, y + 0.14, -0.07], 'stainless', 1.1); S([-0.02, y + 0.09, -0.115], [0.02, y + 0.105, -0.1], 'trim_black');
for (let i = 0; i < 4; i++) for (let k = 0; k < N; k++) { const [a, h] = R[i], [b, g] = R[i + 1]; c.quad([at(a, h, k), at(a, h, k + 1), at(b, g, k + 1), at(b, g, k)], 'candy_balls', { uv: [[k / 4, 1 - i / 4], [(k + 1) / 4, 1 - i / 4], [(k + 1) / 4, 0.75 - i / 4], [k / 4, 0.75 - i / 4]], light: IN * (0.95 + 0.25 * Math.abs(Math.cos(k * 0.8))) }); }
c.can([0, y + 0.41, 0], 0.085, 0.04, 'bin_red', { sides: N, top: 'bin_red', light: IN * 1.15 }); c.can([0, y + 0.45, 0], 0.02, 0.025, 'stainless', { sides: 6, top: 'stainless' });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('cardboard_boxes', { category: 'storage', settings: [
{ key: 'n', label: 'Boxes', min: 1, max: 6, step: 1, default: 4 },
] }, (c, p) => {
const B = [[-0.3, 0, 0, 0.52, 0.4, 0.44], [0.27, 0, 0.02, 0.46, 0.34, 0.4], [-0.27, 0.4, 0.01, 0.42, 0.32, 0.36], [0.26, 0.34, 0.03, 0.36, 0.26, 0.3], [0.1, 0, -0.42, 0.44, 0.28, 0.34], [-0.26, 0.72, 0, 0.3, 0.22, 0.28]].slice(0, p.n || 4);
for (const [x, y, z, w, h, d] of B) c.box([x - w / 2, y, z - d / 2], [x + w / 2, y + h, z + d / 2], { all: 'home_cardboard' }, { fit: { front: true, back: true, left: true, right: true, top: true }, collide: true });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
const PLUSH = { grey: ['carpet_grey', 'carpet_light'], cream: ['fabric_beige', 'fabric_white'], blue: ['fabric_blue', 'carpet_light'] };
G.content.furniture('cat_tree', { category: 'living', settings: [
{ key: 'color', label: 'Colour', kind: 'select', options: [['grey', 'Grey'], ['cream', 'Cream'], ['blue', 'Blue']], default: 'grey' },
{ key: 'h', label: 'Height', unit: 'm', min: 1, max: 2, step: 0.05, default: 1.35 },
] }, (c, p) => {
const [f, soft] = PLUSH[p.color] || PLUSH.grey, h = p.h || 1.35, A = (k, r, t = 0) => { const a = (k + t) * Math.PI / 4; return [Math.cos(a) * r, Math.sin(a) * r]; };
const post = (y0, y1) => c.can([0, y0, 0], 0.05, y1 - y0, 'cat_sisal', { sides: 8 });
const sq = (r, y0, y1, t, l = 1) => c.box([-r, y0, -r], [r, y1, r], t, { collide: false, light: IN * l });
const hs = 0.21, y1 = 0.07 + (h - 0.57) * 0.55, y2 = y1 + 0.05, y3 = y2 + 0.32, top = h - 0.13;
sq(0.32, 0, 0.07, f); post(0.07, y1); sq(0.27, y1, y2, f, 1.05);
c.box([-hs, y2, -hs], [hs, y3, hs], f, { collide: false, omit: ['front', 'bottom'] });
const m = (y2 + y3) / 2, r = 0.115, q = 0.16, uv = (x, y) => [0.5 + x / 0.64, 0.5 - (y - m) / 0.64], edge = (k) => { const a = (k + 0.5) * Math.PI / 4, X = Math.cos(a), Y = Math.sin(a), s = Math.max(Math.abs(X), Math.abs(Y)); return [X / s, Y / s]; };
const F = (pts, z, t, l) => c.quad(pts.map(([x, y]) => [x, y, z]), t, { light: IN * l, uv: pts.map(([x, y]) => uv(x, y)) });
const hole = (k) => { const a = (k + 0.5) * Math.PI / 4; return [Math.cos(a) * r, m + Math.sin(a) * r]; };
for (let k = 0; k < 8; k++) {
const e0 = edge(k), e1 = edge(k + 1), H = [hole(k + 1), hole(k)], o0 = [e0[0] * hs, m + e0[1] * q], o1 = [e1[0] * hs, m + e1[1] * q];
F([H[1], H[0], o1, o0], -hs, f, 1);
if (k % 2 === 0) { const cx = Math.sign(e0[0] + e1[0]) * hs, cy = m + Math.sign(e0[1] + e1[1]) * q; F([o0, o1, [cx, cy], [cx, cy]], -hs, f, 1); }
const a = H[1], b = H[0]; c.quad([[a[0], a[1], -hs], [b[0], b[1], -hs], [b[0], b[1], -hs + 0.05], [a[0], a[1], -hs + 0.05]], f, { light: IN * 0.7 });
}
c.box([-0.17, y2 + 0.005, 0.05], [0.17, y3 - 0.02, 0.06], 'trim_black', { collide: false, light: 0.3 });
c.box([-0.15, y2 + 0.005, -hs + 0.055], [0.15, y2 + 0.05, 0.05], soft, { collide: false, light: IN * 0.45 });
post(y3, top); const ring = [[0.15, top], [0.235, top + 0.045], [0.235, top + 0.09], [0.19, top + 0.13], [0.15, top + 0.075], [0, top + 0.07]], lit = [0.62, 0.92, 1.05, 0.95, 1];
for (let i = 0; i + 1 < ring.length; i++) for (let k = 0; k < 8; k++) {
const [ra, ya] = ring[i], [rb, yb] = ring[i + 1], [ax, az] = A(k, ra), [bx, bz] = A(k + 1, ra), [cx, cz] = A(k + 1, rb), [dx, dz] = A(k, rb), U = (x, z, y) => [0.5 + x * 1.6, 0.5 + z * 1.6 + y];
c.quad([[ax, ya, az], [bx, ya, bz], [cx, yb, cz], [dx, yb, dz]], i === 4 ? soft : f, { light: IN * lit[i], uv: [U(ax, az, 0), U(bx, bz, 0), U(cx, cz, 0.1), U(dx, dz, 0.1)] });
}
for (let k = 0; k < 4; k++) { const v = [0, 1, 2].map((j) => A(k * 2 + j, 0.15)); c.quad([[0, top, 0], ...v.map(([x, z]) => [x, top, z])], f, { light: IN * 0.55 }); }
c.box([-0.182, top - 0.16, -0.143], [-0.176, top + 0.04, -0.137], 'trim_white', NC); c.box([-0.2, top - 0.205, -0.161], [-0.158, top - 0.16, -0.119], 'bin_red', NC);
c.solid([-0.27, 0, -0.27], [0.27, h, 0.27]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('ceiling_fan', { category: 'lighting', settings: [
{ key: 'y', label: 'Ceiling height', unit: 'm above the floor', min: 1.8, max: 8, step: 0.05, default: 2.7 },
{ key: 'r', label: 'Blade length', unit: 'm', min: 0.4, max: 1.4, step: 0.05, default: 0.85 },
] }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const yc = p.y || 2.7, y = yc - 0.36, L = p.r || 0.85, W = 'pool_wood', N = 6;
c.can([0, yc - 0.09, 0], 0.075, 0.09, 'trim_black', { sides: 8, light: IN }); c.tube([[0, y + 0.08, 0], [0, yc - 0.05, 0]], 0.016, 'trim_black');
c.can([0, y + 0.02, 0], 0.07, 0.08, W, { sides: 8, top: W, light: IN }); c.can([0, y - 0.03, 0], 0.115, 0.055, W, { sides: 10, top: W, light: IN * 1.1 }); c.can([0, y - 0.055, 0], 0.085, 0.026, 'fabric_white', { sides: 10, light: IN }); S([-0.06, y - 0.056, -0.06], [0.06, y - 0.05, 0.06], 'fabric_white', 1.2);
for (let k = 0; k < 3; k++) {
const a = k * Math.PI * 2 / 3 + 0.35, ca = Math.cos(a), sa = Math.sin(a), at = (r, v, h) => [ca * r - sa * v, y + h, sa * r + ca * v], row = (i) => { const t = i / N, r = 0.07 + t * L, m = 0.05 * Math.sin(t * 2.6) - 0.12 * t * t, w = 0.045 + 0.055 * Math.sin(Math.PI * Math.min(1, t * 1.02 + 0.06)), h = -0.03 * Math.sin(t * 3.2) + 0.075 * t * t, q = 0.045 * (1 - t); return [at(r, m - w, h + q), at(r, m + w, h - q), at(r, m + w, h - q - 0.014), at(r, m - w, h + q - 0.014)]; };
for (let i = 0; i < N; i++) { const A = row(i), B = row(i + 1), l = IN * (0.95 + 0.12 * (i % 2)); c.quad([A[0], B[0], B[1], A[1]], W, { light: l }); c.quad([A[3], B[3], B[2], A[2]], W, { light: l * 0.8 }); c.quad([A[0], B[0], B[3], A[3]], W, { light: l * 0.9 }); c.quad([A[1], B[1], B[2], A[2]], W, { light: l * 0.9 }); }
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('ceiling_light', { category: 'lighting', settings: [
{ key: 'y', label: 'Ceiling height', unit: 'm above the floor', min: 1.8, max: 8, step: 0.05, default: 2.7 },
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
] }, (c, p) => {
const w = p.w || 1.0, d = p.d || 0.3, y = p.y || 2.7;
c.box([-w / 2, y - 0.05, -d / 2], [w / 2, y, d / 2], 'trim_white', NC);
c.box([-w / 2 + 0.03, y - 0.07, -d / 2 + 0.03], [w / 2 - 0.03, y - 0.05, d / 2 - 0.03], 'fabric_white', { collide: false, emissive: !p.off });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('chest_freezer', { category: 'garage' }, (c, p) => {
const w = p.w || 1.25, d = p.d || 0.62, h = p.h || 0.86, x = w / 2, z = d / 2, E = p.tex || 'laundry_enamel';
c.box([-x + 0.02, 0, -z + 0.03], [x - 0.02, 0.05, z], 'trim_black', NC); c.box([-x, 0.05, -z], [x, h - 0.08, z], E, NC); c.box([-x + 0.005, h - 0.08, -z + 0.005], [x - 0.005, h - 0.065, z - 0.005], 'trim_black', NC); c.box([-x - 0.01, h - 0.065, -z - 0.012], [x + 0.01, h, z], E, NC);
c.box([-0.09, h - 0.06, -z - 0.035], [0.09, h - 0.035, -z - 0.012], 'metal', NC); c.box([x - 0.2, 0.09, -z - 0.004], [x - 0.06, 0.15, -z], 'trim_black', NC); c.box([x - 0.1, 0.11, -z - 0.008], [x - 0.08, 0.13, -z - 0.004], 'utility_green', { collide: false, emissive: true });
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('claw_machine', { category: 'arcade', settings: [
{ key: 'color', label: 'Colour', kind: 'select', options: [['blue', 'Blue'], ['red', 'Red']], default: 'blue' },
] }, (c, p) => {
const x = 0.45, C = p.color === 'red' ? 'bin_red' : 'agility_blue', K = 'trim_black', O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l)), E = (l) => ({ collide: false, emissive: l });
S([-x, 0, -x], [x, 0.07, x], K); S([-x, 0.07, -x], [x, 0.7, x], C); S([-0.36, 0.14, -x - 0.012], [-0.02, 0.44, -x], K); S([-0.33, 0.17, -x - 0.016], [-0.05, 0.41, -x - 0.012], 'claw_hatch', 1.1); S([0.1, 0.16, -x - 0.014], [0.34, 0.5, -x], 'stainless', 0.85); S([0.15, 0.36, -x - 0.02], [0.18, 0.43, -x - 0.014], 'bin_red', 1.4); S([0.25, 0.36, -x - 0.02], [0.28, 0.43, -x - 0.014], 'bin_red', 1.4);
S([-x, 0.7, -x - 0.12], [x, 0.77, x], K); S([0.12, 0.77, -x - 0.075], [0.2, 0.785, -x + 0.005], 'stainless'); S([0.15, 0.785, -x - 0.045], [0.17, 0.86, -x - 0.025], 'stainless', 0.8); S([0.137, 0.86, -x - 0.058], [0.183, 0.9, -x - 0.012], 'bin_red', 1.2); S([-0.02, 0.77, -x - 0.065], [0.04, 0.785, -x - 0.005], 'gym_yellow', 1.3);
for (const a of [-x, x - 0.035]) for (const b of [-x, x - 0.035]) S([a, 0.77, b], [a + 0.035, 1.6, b + 0.035], 'stainless');
c.box([-x + 0.035, 0.77, x - 0.03], [x - 0.035, 1.6, x - 0.01], 'claw_back', Object.assign({ fit: { front: [1, 1] } }, E(0.85)));
const T = (a, b, l = 0.8) => c.box(a, b, 'plush_pile', E(l)); T([-0.41, 0.77, -0.41], [0.41, 0.86, 0.41], 0.7); T([-0.38, 0.86, -0.1], [0.12, 0.97, 0.39]); T([0.02, 0.86, 0.06], [0.39, 1.04, 0.4], 0.85); T([-0.3, 0.97, 0.14], [0.0, 1.07, 0.38], 0.9); T([0.12, 0.86, -0.36], [0.36, 0.93, -0.08], 0.75);
c.box([-0.4, 0.86, -0.4], [-0.12, 0.99, -0.15], K, NC); c.box([-0.375, 0.991, -0.375], [-0.145, 0.993, -0.175], 'window_dark', NC);
const bear = (X, y, z, t) => { S([X - 0.055, y, z - 0.04], [X + 0.055, y + 0.11, z + 0.04], t, 1.5); S([X - 0.045, y + 0.11, z - 0.045], [X + 0.045, y + 0.19, z + 0.035], t, 1.6); for (const a of [-1, 1]) { S([X + a * 0.04 - 0.017, y + 0.175, z - 0.02], [X + a * 0.04 + 0.017, y + 0.21, z + 0.012], t, 1.5); S([X + a * 0.02 - 0.007, y + 0.15, z - 0.05], [X + a * 0.02 + 0.007, y + 0.164, z - 0.045], K); } };
bear(0.24, 1.0, -0.02, 'home_cardboard'); bear(-0.2, 1.05, 0.2, 'fabric_white');
S([-x + 0.035, 1.52, -0.03], [x - 0.035, 1.55, 0.02], 'stainless'); S([-0.02, 1.47, -0.07], [0.14, 1.56, 0.06], K); S([0.053, 1.3, -0.012], [0.067, 1.47, 0.002], K); c.can([0.06, 1.24, -0.005], 0.05, 0.06, 'stainless', { sides: 6, top: 'stainless', light: IN * 1.2 });
for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, u = Math.cos(a), v = Math.sin(a); c.tube([[0.06 + u * 0.03, 1.25, -0.005 + v * 0.03], [0.06 + u * 0.1, 1.18, -0.005 + v * 0.1], [0.06 + u * 0.05, 1.09, -0.005 + v * 0.05]], 0.009, 'stainless'); }
c.box([-x, 1.6, -x], [x, 1.9, x], { front: 'claw_sign', side: C, top: K, back: K }, { fit: { front: [1, 1], left: [1, 1], right: [1, 1] }, emissive: 0.95, collide: false });
c.solid([-x, 0, -x], [x, 1.9, x]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('cleaning_set', { category: 'laundry', settings: [
] }, (c, p) => {
const W = 'wood_light';
c.box([-0.36, 0.02, -0.16], [-0.08, 0.26, 0.1], { all: 'agility_blue' }, NC); c.box([-0.34, 0.24, -0.14], [-0.1, 0.262, 0.08], 'water', NC);
c.tube([[-0.36, 0.26, -0.03], [-0.3, 0.36, -0.03], [-0.14, 0.36, -0.03], [-0.08, 0.26, -0.03]], 0.008, 'metal');
c.tube([[-0.22, 0.2, -0.05], [-0.16, 1.42, 0.2]], 0.014, W); c.box([-0.29, 0.14, -0.12], [-0.15, 0.32, 0.02], 'fabric_white', NC);
c.tube([[0.14, 0.2, 0.02], [0.1, 1.36, 0.21]], 0.014, W); c.box([-0.01, 0.17, -0.03], [0.29, 0.23, 0.05], 'bin_red', NC); c.box([0, 0, -0.04], [0.28, 0.17, 0.06], 'fabric_beige', NC);
c.box([0.32, 0.02, 0.1], [0.56, 0.3, 0.13], 'bin_red', NC); c.box([0.42, 0.3, 0.1], [0.46, 0.46, 0.125], 'bin_red', NC);
c.solid([-0.36, 0, -0.16], [0.3, 0.5, 0.2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('clock_tv', { category: 'living', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 1.55 },
] }, (c, p) => {
const w = p.w || 1.05, h = p.h || 0.62, y = p.y || 1.55, m = w / 2 - w * 0.64, f = -0.05;
c.box([-w / 2 - 0.02, y - 0.02, f], [w / 2 + 0.02, y + h + 0.02, 0], 'trim_black', NC);
c.box([m, y, f - 0.006], [w / 2, y + h, f - 0.002], { all: 'trim_black', front: 'clock_time' }, { fit: { front: true }, collide: false, emissive: true }); c.box([-w / 2, y, f - 0.006], [m, y + h, f - 0.002], { all: 'trim_black', front: 'clock_date' }, { fit: { front: true }, collide: false, emissive: true });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('clothes_rail', { category: 'laundry', settings: [
{ key: 'n', label: 'Hangers', min: 0, max: 16, step: 1, default: 8 },
{ key: 'y0', label: 'Rail height', unit: 'm', min: 1.2, max: 2.4, step: 0.05, default: 1.9 },
] }, (c, p) => {
const w = p.w || 1.4, y = p.y0 || 1.9, n = p.n ?? 8, back = 0.26, cols = ['fabric_white', 'fabric_blue', 'fabric_grey', 'bin_red', 'fabric_beige', 'agility_blue', 'fabric_leather', 'utility_green'];
c.tube([[-w / 2, y, 0], [w / 2, y, 0]], 0.015, 'metal');
for (const x of [-w / 2 + 0.03, w / 2 - 0.03]) { c.tube([[x, y, 0], [x, y, back]], 0.012, 'metal'); c.box([x - 0.035, y - 0.05, back - 0.012], [x + 0.035, y + 0.05, back], 'metal', NC); }
for (let i = 0; i < n; i++) {
const x = -w / 2 + 0.14 + (w - 0.28) * (n > 1 ? i / (n - 1) : 0.5), t = cols[(i * 5 + 1) % cols.length], l = 0.62 + 0.1 * ((i * 7) % 3), s = 0.02;
c.tube([[x, y - 0.1, 0], [x, y + 0.02, 0]], 0.005, 'metal');
c.box([x - s, y - 0.17, -0.1], [x + s, y - 0.1, 0.1], t, NC);
c.box([x - s, y - 0.17 - l, -0.18], [x + s, y - 0.17, 0.18], t, NC);
for (const k of [-1, 1]) c.box([x - s * 0.8, y - 0.17 - 0.3 - 0.12 * (i % 2), k < 0 ? -0.24 : 0.18], [x + s * 0.8, y - 0.18, k < 0 ? -0.18 : 0.24], t, NC);
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('club_chair', { category: 'living' }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const f = p.tex || 'leather_greige', x = (p.w || 0.94) / 2, d = 0.46, a = 0.19;
for (const s of [-1, 1]) for (const z of [-d + 0.05, d - 0.11]) S([s * (x - 0.09) - 0.03, 0, z], [s * (x - 0.09) + 0.03, 0.07, z + 0.06], 'wood_espresso', 0.8);
S([-x, 0.07, -d + 0.02], [x, 0.3, d], f, 0.9);
for (const s of [-1, 1]) { const q = Math.min(s * x, s * (x - a)), r = Math.max(s * x, s * (x - a)); S([q, 0.3, -d], [r, 0.56, d - 0.1], f, 0.95); S([q + 0.02, 0.56, -d + 0.02], [r - 0.02, 0.6, d - 0.14], f, 1.12); }
S([-x + a - 0.005, 0.3, -d - 0.03], [x - a + 0.005, 0.43, 0.2], f, 1.02); S([-x + a + 0.015, 0.43, -d], [x - a - 0.015, 0.465, 0.17], f, 1.14);
S([-x, 0.3, d - 0.16], [x, 0.76, d], f, 0.88);
const u = x - a + 0.05, B = (y0, z0, y1, z1, l) => c.quad([[-u, y0, z0], [u, y0, z0], [u, y1, z1], [-u, y1, z1]], f, { light: IN * l }); B(0.44, 0.1, 0.62, 0.11, 1); B(0.62, 0.11, 0.82, 0.17, 1.08); B(0.82, 0.17, 0.89, 0.24, 1.2); B(0.89, 0.24, 0.88, 0.36, 1.15); B(0.88, 0.36, 0.7, 0.44, 0.8);
for (const s of [-1, 1]) { c.quad([[s * u, 0.44, 0.1], [s * u, 0.62, 0.11], [s * u, 0.7, 0.44], [s * u, 0.44, 0.44]], f, { light: IN * 0.86 }); c.quad([[s * u, 0.62, 0.11], [s * u, 0.82, 0.17], [s * u, 0.88, 0.36], [s * u, 0.7, 0.44]], f, { light: IN * 0.86 }); c.quad([[s * u, 0.82, 0.17], [s * u, 0.89, 0.24], [s * u, 0.88, 0.36], [s * u, 0.82, 0.17]], f, { light: IN * 0.9 }); }
c.solid([-x, 0, -d], [x, 0.85, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('club_stool', { category: 'seating' }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const f = p.tex || 'leather_brown', W = 'pool_wood', h = p.h || 0.74;
for (const sx of [-1, 1]) for (const sz of [-1, 1]) c.tube([[sx * 0.21, 0, sz * 0.2], [sx * 0.17, h - 0.06, sz * 0.17]], 0.02, W);
for (const s of [-1, 1]) { S([-0.2, 0.24, s * 0.195 - 0.012], [0.2, 0.27, s * 0.195 + 0.012], W); S([s * 0.2 - 0.012, 0.3, -0.19], [s * 0.2 + 0.012, 0.33, 0.19], W); }
S([-0.23, h - 0.07, -0.23], [0.23, h - 0.02, 0.23], W); S([-0.22, h - 0.02, -0.23], [0.22, h + 0.06, 0.2], f, 1.1);
S([-0.25, h - 0.02, 0.17], [0.25, h + 0.4, 0.25], f, 0.95); S([-0.25, h + 0.4, 0.165], [0.25, h + 0.425, 0.255], f, 1.15);
for (const s of [-1, 1]) { const q = Math.min(s * 0.2, s * 0.27), r = Math.max(s * 0.2, s * 0.27); S([q, h, 0.02], [r, h + 0.32, 0.23], f, 0.9); S([q, h + 0.2, -0.2], [r, h + 0.25, 0.04], f, 1.1); S([s * 0.235 - 0.014, h - 0.02, -0.19], [s * 0.235 + 0.014, h + 0.2, -0.16], W); }
c.solid([-0.22, 0, -0.2], [0.22, h + 0.3, 0.24]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('coffee_boxes', { category: 'storage', settings: [
{ key: 'n', label: 'Boxes high', min: 1, max: 6, step: 1, default: 4 },
{ key: 'cols', label: 'Stacks', min: 1, max: 10, step: 1, default: 3 },
{ key: 'even', label: 'All the same height', kind: 'bool', default: false },
] }, (c, p) => {
const n = p.n || 4, C = p.cols || 3, W = 0.52, H = 0.36, D = 0.42;
for (let k = 0; k < C; k++) {
const x = (k - (C - 1) / 2) * W, m = p.even ? n : Math.max(1, n - [0, 1, 0, 0, 2][(k * 3 + C) % 5]);
for (let i = 0; i < m; i++) { const j = (((i * 7 + k * 5) % 5) - 2) * 0.008, q = (((i * 3 + k) % 3) - 1) * 0.012; c.box([x - 0.25 + j, i * H, -D / 2 + q], [x + 0.25 + j, i * H + H - 0.006, D / 2 + q], { all: 'coffee_carton', top: 'home_cardboard' }, { fit: { front: true, back: true, left: true, right: true, top: true }, collide: false }); }
c.solid([x - 0.26, 0, -D / 2], [x + 0.26, m * H, D / 2]);
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('coffee_shelf', { category: 'storage' }, (c, p) => {
const w = p.w || 1.6, d = p.d || 0.45, h = p.h || 2.0;
c.box([-w / 2, 0, -d / 2], [w / 2, h, d / 2], { front: 'coffee_shelf', side: 'wall_dark', top: 'wall_dark' }, { fit: { front: [Math.max(1, Math.round(w / 0.8)), Math.max(1, Math.round(h / 1.0))] } });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, doors } = P.lib;
G.content.furniture('coffee_sideboard', { category: 'kitchen', settings: [
{ key: 'bare', label: 'Things on top', kind: 'bool', default: false, invert: true },
{ key: 'cab', label: 'Cupboards', kind: 'texture', default: 'trim_white' },
{ key: 'top', label: 'Top', kind: 'texture', default: 'wood_bench' },
] }, (c, p) => {
const S = (a, b, t, l = 1) => c.box(a, b, t, { collide: false, light: IN * l }), x = (p.w || 2.3) / 2, d = 0.225, h = 0.88, t = p.cab || 'trim_white', W = p.top || 'wood_bench', n = Math.max(2, Math.round(x * 2 / 0.46));
S([-x + 0.04, 0, -d + 0.05], [x - 0.04, 0.08, d], 'trim_black', 0.7); S([-x, 0.08, -d], [x, h - 0.05, d], t, 0.95);
doors(c, { x0: -x + 0.03, x1: x - 0.03, y0: 0.1, y1: h - 0.07, z: -d, s: -1, n, tex: t, pull: 'top' });
c.box([-x - 0.03, h - 0.05, -d - 0.035], [x + 0.03, h, d], W, { collide: false, light: IN * 1.1 });
if (!p.bare) {
const y = h, K = 'trim_black';
let m = x - 0.38; S([m - 0.16, y, -0.02], [m + 0.16, y + 0.36, 0.19], K); S([m - 0.16, y + 0.24, -0.16], [m + 0.16, y + 0.38, -0.02], 'steel_brushed', 1.05); S([m - 0.16, y, -0.17], [m + 0.16, y + 0.035, -0.02], 'steel_brushed', 0.8);
S([m - 0.05, y + 0.2, -0.13], [m + 0.05, y + 0.24, -0.05], K, 1.2); S([m - 0.015, y + 0.205, -0.21], [m + 0.015, y + 0.23, -0.13], K, 1.4); c.can([m, y + 0.035, -0.09], 0.035, 0.07, 'fabric_white', { sides: 6, top: 'espresso_dark' }); S([m + 0.09, y + 0.29, -0.166], [m + 0.13, y + 0.33, -0.16], 'bin_red', 1.2);
m = x - 0.76; for (const [k, q] of [[0, 0.2], [0.12, 0.17], [0.23, 0.14]]) { c.can([m - k, y, 0.07], 0.05, q, 'fabric_white', { sides: 8 }); c.can([m - k, y + q, 0.07], 0.052, 0.02, W, { sides: 8, top: W }); }
m = 0; c.can([m, y, 0.02], 0.075, 0.17, 'steel_brushed', { sides: 8, top: K }); S([m - 0.012, y + 0.17, 0.008], [m + 0.012, y + 0.2, 0.032], K); c.tube([[m + 0.07, y + 0.15, 0.02], [m + 0.13, y + 0.13, 0.02], [m + 0.13, y + 0.05, 0.02], [m + 0.08, y + 0.04, 0.02]], 0.01, K); c.tube([[m - 0.06, y + 0.08, 0.02], [m - 0.13, y + 0.16, 0.02]], 0.012, 'steel_brushed');
m = -x * 0.4; S([m - 0.17, y + 0.015, -0.08], [m + 0.17, y + 0.2, 0.12], 'steel_brushed'); S([m - 0.13, y + 0.19, -0.03], [m + 0.13, y + 0.203, 0.0], K, 0.6); S([m - 0.13, y + 0.19, 0.04], [m + 0.13, y + 0.203, 0.07], K, 0.6); S([m + 0.17, y + 0.12, 0.0], [m + 0.195, y + 0.14, 0.04], K);
m = -x + 0.3; S([m - 0.15, y, 0.0], [m + 0.13, y + 0.26, 0.16], { all: 'laundry_wicker', top: 'fabric_white' }); c.can([m + 0.2, y, -0.08], 0.03, 0.17, 'fabric_white', { sides: 6, top: K });
}
c.solid([-x, 0, -d], [x, h, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('coffee_stack', { category: 'storage' }, (c, p) => {
const w = p.w || 0.9, d = p.d || 0.6, h = p.h || 0.9;
const f = (a, b) => [Math.max(1, Math.round(a / 0.3)), Math.max(1, Math.round(b / 0.3))];
c.box([-w / 2, 0.1, -d / 2], [w / 2, h, d / 2], { front: 'coffee_bag', back: 'coffee_bag', left: 'coffee_bag', right: 'coffee_bag', top: 'coffee_bag' }, { fit: { front: f(w, h), back: f(w, h), left: f(d, h), right: f(d, h), top: f(w, d) } });
c.box([-w / 2 - 0.03, 0, -d / 2 - 0.03], [w / 2 + 0.03, 0.1, d / 2 + 0.03], 'wood_light');
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('coffee_table', { category: 'living' }, (c, p) => {
const w = p.w || 1.2, d = p.d || 0.6;
c.box([-w / 2, 0.38, -d / 2], [w / 2, 0.44, d / 2], 'wall_dark');
c.box([-w / 2 + 0.05, 0, -d / 2 + 0.05], [w / 2 - 0.05, 0.38, d / 2 - 0.05], 'trim_black', { walkable: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('coffered_ceiling', { category: 'building', settings: [
{ key: 'beams', label: 'Beams', min: 1, max: 12, step: 1, default: 3 },
{ key: 'y', label: 'Ceiling height', unit: 'm above the floor', min: 1.8, max: 8, step: 0.05, default: 2.7 },
] }, (c, p) => {
const [w, d] = p.size, y = p.y || 2.7, n = p.beams || 3, bw = 0.2, bd = 0.18, NC3 = { collide: false };
c.box([-w / 2, y - 0.02, -d / 2], [w / 2, y - 0.005, d / 2], { bottom: 'wood_espresso', side: 'trim_white', top: 'trim_white' }, NC3);
c.box([-w / 2, y - 0.02 - bd, -d / 2], [w / 2, y - 0.02, -d / 2 + bw], 'trim_white', NC3);
c.box([-w / 2, y - 0.02 - bd, d / 2 - bw], [w / 2, y - 0.02, d / 2], 'trim_white', NC3);
c.box([-w / 2, y - 0.02 - bd, -d / 2], [-w / 2 + bw, y - 0.02, d / 2], 'trim_white', NC3);
c.box([w / 2 - bw, y - 0.02 - bd, -d / 2], [w / 2, y - 0.02, d / 2], 'trim_white', NC3);
for (let i = 1; i <= n; i++) { const x = -w / 2 + w * i / (n + 1); c.box([x - bw / 2, y - 0.02 - bd, -d / 2], [x + bw / 2, y - 0.02, d / 2], 'trim_white', NC3); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('console', { category: 'living' }, (c, p) => {
const w = p.w || 1.4;
c.box([-w / 2, 0, -0.2], [w / 2, 0.8, 0.2], { front: 'cabinet_espresso', side: 'wood_espresso', top: 'wood_espresso' }, { fit: { front: [2, 1] } });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('cornhole_boards', { category: 'garage' }, (c, p) => {
[['siding_blue', 0], ['bin_red', 0.1]].forEach(([t, o], i) => {
const f = (x, v, e = 0) => [x + i * 0.18, 0.02 + v * 1.17, -0.14 - o + v * 0.26 - e], q = (x0, v0, x1, v1, tex, e) => { const g = [f(x0, v0, e), f(x1, v0, e), f(x1, v1, e), f(x0, v1, e)]; c.quad(g, tex, { light: 0.84 }); };
q(-0.3, 0, 0.3, 1, 'home_oak', 0); q(-0.27, 0.025, 0.27, 0.975, t, 0.004); q(-0.03, 0.03, 0.03, 0.97, 'fabric_white', 0.007); q(-0.08, 0.74, 0.08, 0.87, 'trim_black', 0.011); for (const s of [-0.3, 0.3]) c.tube([f(s, 0, -0.03), f(s, 1, -0.03)], 0.028, 'home_oak');
});
for (let k = 0; k < 4; k++) c.box([-0.5 + (k % 2) * 0.03, k * 0.045, -0.3], [-0.36 + (k % 2) * 0.03, k * 0.045 + 0.045, -0.16], k % 2 ? 'fabric_blue' : 'bin_red', NC);
c.solid([-0.32, 0, -0.26], [0.5, 1.1, 0.14]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('crab_shelf', { category: 'living', settings: [
{ key: 'mirror', label: 'Which way round', kind: 'select', options: [[undefined, 'Automatic'], [false, 'Normal'], [true, 'Mirrored']], default: undefined },
] }, (c, p) => {
const w = p.w || 1.5, d = p.d || 0.45, H = p.h || 1.66, NC3 = { collide: false }, hash = G.math.hash;
const seed = Math.floor(p.at[0] * 10 + p.at[2] * 7), rnd = (k) => hash(seed + k * 1.37, k * 3.1 + 0.5);
const m = p.mirror !== undefined ? (p.mirror ? -1 : 1) : Math.round(p.at[0] / 1.6) % 2 ? -1 : 1, L = 0.78;
const x0 = -w / 2, x1 = w / 2, z0 = -d / 2, z1 = d / 2, f = 0.035, base = 0.1, band = 0.11, th = (H - base - band - 0.04) / 2;
const B = (a, b, t, o) => c.box([a[0] * m, a[1], a[2]], [b[0] * m, b[1], b[2]], t, Object.assign({ light: L }, NC3, o));
const T = (pts, r, t) => c.tube(pts.map((q) => [q[0] * m, q[1], q[2]]), r, t, { light: L, wrap: 3.5 });
const Q = (pts, t) => c.quad(pts.map((q) => [q[0] * m, q[1], q[2]]), t, { light: 0.9 });
const plant = (x, y, z, r, h, t) => { Q([[x - r, y, z - r * 0.35], [x + r, y, z + r * 0.35], [x + r, y + h, z + r * 0.35], [x - r, y + h, z - r * 0.35]], t); Q([[x - r * 0.6, y, z + r * 0.5], [x + r * 0.6, y, z - r * 0.5], [x + r * 0.6, y + h, z - r * 0.5], [x - r * 0.6, y + h, z + r * 0.5]], t); };
const world = (q) => { const [wx, wz] = xf(c.rot, q[0] * m, q[2]); return [c.o[0] + wx, c.o[1] + q[1], c.o[2] + wz]; };
const crab = (tier, size, k, path, o) => {
if (!P.crabsOut) return;
const [fx, fz] = xf(c.rot, 0, -1), sand = path[0][1];
P.crabsOut.push(Object.assign({ tank: p.at.join() + '/' + tier, s: size, k, path: path.map(world), front: [fx, 0, fz], lane: world([0, sand, -0.15]), sand: c.o[1] + sand }, o));
};
const tank = (y, fill) => {
const yt = y + th, sand = y + 0.12;
B([x0 + f, y, z0 + f], [x1 - f, sand, z1 - f], 'crab_substrate');
B([x0 + f, y, z1 - f - 0.008], [x1 - f, yt, z1 - f], 'wall_dark');
fill(sand, yt);
for (const x of [x0, x1 - f]) for (const z of [z0, z1 - f]) B([x, y, z], [x + f, yt, z + f], 'trim_black');
B([x0 + w * 0.36, y, z0 - 0.004], [x0 + w * 0.36 + 0.028, yt, z0 + 0.02], 'trim_black'); B([x0 + w * 0.36 + 0.028, y, z0 - 0.002], [x0 + w * 0.36 + 0.036, yt, z0 + 0.012], 'steel_brushed');
c.box([x0 + 0.06, yt - 0.012, -0.03], [x1 - 0.06, yt - 0.002, 0.012], 'fabric_beige', { collide: false, emissive: true });
c.box([x0 + f, y, z0 + 0.008], [x1 - f, yt, z0 + 0.012], 'crab_glass', { collide: false, trans: true, light: 1, skip: 'tb', fit: { front: [2, 1], back: [2, 1] } });
for (const x of [x0 + 0.008, x1 - 0.012]) c.box([x, y, z0 + f], [x + 0.004, yt, z1 - f], 'crab_glass', { collide: false, trans: true, light: 1, skip: 'tb', fit: [1, 1] });
};
const dish = (x, y, z, r, t) => { B([x - r, y - 0.005, z - r * 0.8], [x + r, y + 0.028, z + r * 0.8], 'crab_stone'); B([x - r + 0.014, y + 0.026, z - r * 0.8 + 0.014], [x + r - 0.014, y + 0.031, z + r * 0.8 - 0.014], t); };
const W = w / 2 - f, zb = z1 - f - 0.012, zf = z0 + f;
B([x0, 0, z0], [x1, base, z1], 'trim_black');
const y1 = base, y2 = base + th + band;
B([x0, y1 + th, z0], [x1, y2, z1], 'trim_black'); B([x0, y2 + th, z0], [x1, H, z1], 'trim_black');
tank(y1, (s, t) => {
const nz = zb - 0.012, net = (xa, xb, ya, yb, z) => { Q([[xa, ya, z], [xb, ya, z], [xb, yb, z], [xa, yb, z]], 'crab_net'); };
const n = Math.max(2, Math.round(w / 0.36)); for (let i = 0; i < n; i++) { const a = -W + 2 * W * i / n, b = -W + 2 * W * (i + 1) / n, dip = 0.1 + 0.07 * Math.sin(i * 1.9); net(a, b, t - 0.12 - 0.24 - dip * 0.4, t - 0.05 - dip * 0.3, nz); }
Q([[W - 0.015, s, zf + 0.04], [W - 0.015, s, zb], [W - 0.015, t - 0.08, zb], [W - 0.015, t - 0.14, zf + 0.04]], 'crab_net');
const hm = [[-W + 0.04, t - 0.06], [-W + 0.16, t - 0.17], [-W + 0.32, t - 0.21], [-W + 0.48, t - 0.13], [-W + 0.58, t - 0.03]];
for (let i = 0; i < 4; i++) { const a = hm[i], b = hm[i + 1]; for (const dy of [0, 0.018]) Q([[a[0], a[1] - dy, -0.09], [b[0], b[1] - dy, -0.09], [b[0], b[1] - dy, 0.09], [a[0], a[1] - dy, 0.09]], 'crab_weave'); Q([[a[0], a[1] - 0.018, -0.09], [b[0], b[1] - 0.018, -0.09], [b[0], b[1] + 0.025, -0.095], [a[0], a[1] + 0.025, -0.095]], 'crab_weave'); }
const dx = -W * 0.28;
T([[dx - 0.16, t - 0.2, 0.06], [dx - 0.06, s + 0.2, 0.0], [dx + 0.06, s - 0.02, -0.06]], 0.05, 'crab_driftwood');
T([[dx - 0.05, s + 0.2, 0.0], [dx + 0.07, s + 0.29, 0.05]], 0.028, 'crab_driftwood'); T([[dx - 0.02, s + 0.13, -0.02], [dx + 0.2, s + 0.07, -0.05], [dx + 0.34, s + 0.02, -0.03]], 0.03, 'crab_driftwood');
T([[-W * 0.68, s - 0.02, -0.08], [-W * 0.64, s + 0.2, -0.05]], 0.042, 'crab_cholla'); T([[-W * 0.95, s + 0.035, -0.02], [-W * 0.76, s + 0.04, 0.08]], 0.032, 'crab_cholla');
for (const [x, h, z] of [[W * 0.16, 0.34, 0.08], [W * 0.5, 0.28, 0.05]]) { T([[x, s - 0.02, z], [x, s + h, z]], 0.052, 'crab_moss'); B([x - 0.1, s + h - 0.02, z - 0.07], [x + 0.1, s + h + 0.05, z + 0.06], 'crab_moss'); plant(x, s + h, z - 0.02, 0.13, 0.13, 'crab_leaf'); }
plant(W * 0.82, t - 0.3, 0.08, 0.11, 0.26, 'crab_vine');
dish(W * 0.32, s, -0.055, 0.07, 'water'); dish(W * 0.62, s, -0.065, 0.06, 'crab_substrate');
for (let i = 0; i < 5; i++) { const x = W * 0.8 + (rnd(i) - 0.5) * 0.14, z = -0.05 + (rnd(i + 9) - 0.5) * 0.12, q = 0.022 + rnd(i + 20) * 0.014; B([x - q, s, z - q], [x + q, s + q * 1.7, z + q], 'crab_shell_' + 'abc'[i % 3], { fit: [1, 1] }); B([x + q, s + q * 0.5, z - q * 0.5], [x + q * 1.7, s + q * 1.4, z + q * 0.5], 'crab_shell_' + 'abc'[i % 3], { fit: [1, 1] }); }
crab(1, 0.074, seed, [[-W * 0.85, s, -0.15], [-W * 0.4, s, -0.14], [dx + 0.06, s, -0.155], [W * 0.3, s, -0.15], [W * 0.5, s, -0.155]]);
crab(1, 0.058, seed + 1, [[-W * 0.1, s, -0.15], [W * 0.3, s, -0.155], [W * 0.62, s, -0.15], [W * 0.8, s, -0.145]], { swap: true });
crab(1, 0.046, seed + 2, [[dx + 0.4, s, -0.145], [dx + 0.36, s + 0.02, -0.05], [dx + 0.2, s + 0.095, -0.05], [dx + 0.06, s + 0.135, -0.03], [dx - 0.03, s + 0.235, -0.01], [dx - 0.07, s + 0.3, 0.01]], { climbs: true });
});
tank(y2, (s, t) => {
const a = -W * 0.12, b = W * 0.86, ht = Math.min(0.36, th - 0.24), top = s + ht;
B([a, s - 0.01, 0.02], [b, top - 0.03, zb - 0.01], 'crab_stone');
B([a, top - 0.045, -0.1], [b + 0.02, top, zb - 0.01], 'crab_stone');
B([b - 0.07, s - 0.01, -0.08], [b, top - 0.03, 0.03], 'crab_stone');
for (const [i, g] of [[0, 0.02], [1, 0.0], [2, 0.045], [3, 0.015], [4, 0.055]]) { const h = ht / 5; B([a - 0.05 - g, s + h * i, -0.13 - g * 0.4], [a + 0.1, s + h * (i + 1) - 0.004, 0.05], 'crab_stone'); if (i % 2 === 0) B([a - 0.05 - g, s + h * (i + 1) - 0.006, -0.13 - g * 0.4], [a + 0.04, s + h * (i + 1) + 0.008, -0.03], 'crab_moss'); }
B([a + 0.1, s + ht * 0.46, -0.085], [b - 0.07, top - 0.045, 0.03], 'crab_nest');
B([a + 0.1, s + ht * 0.38, -0.095], [b - 0.07, s + ht * 0.48, 0.03], 'crab_stone');
const cv = (a + b) / 2 + 0.02; B([cv - 0.09, s - 0.004, 0.012], [cv + 0.09, s + ht * 0.36, 0.021], 'trim_black'); B([cv - 0.06, s + ht * 0.3, 0.005], [cv + 0.06, s + ht * 0.38, 0.021], 'trim_black');
for (const q of [a + 0.1, cv + 0.1]) B([q, s - 0.01, -0.08], [q + (q < cv ? cv - 0.1 - a - 0.1 : b - 0.07 - cv - 0.1), s + ht * 0.4, 0.02], 'crab_stone');
T([[a - 0.02, top + 0.1, -0.12], [a + 0.05, s + ht * 0.5, -0.13]], 0.007, 'crab_driftwood');
for (let i = 0; i < 6; i++) plant(a + 0.04 + (b - a) * i / 5.4, top - 0.015, 0.02 + (rnd(i + 40) - 0.5) * 0.1, 0.13, 0.13 + rnd(i + 50) * 0.07, 'crab_leaf');
for (let i = 0; i < 4; i++) plant(-W * 0.92 + i * W * 0.17, s + 0.03 + rnd(i + 60) * 0.08, 0.09 - (i % 2) * 0.12, 0.12, Math.min(0.44, th - 0.2), 'crab_vine');
plant(-W * 0.8, s, -0.08, 0.09, 0.12, 'crab_leaf');
dish(-W * 0.52, s, -0.05, 0.07, 'water'); dish(-W * 0.22 - 0.07, s, -0.07, 0.045, 'water');
for (const [x, y] of [[-W * 0.72, t - 0.1], [-W * 0.1, t - 0.07]]) { B([x - 0.016, y - 0.016, zf - 0.02], [x + 0.016, y + 0.016, zf - 0.008], 'steel_brushed'); B([x - 0.004, y - 0.05, zf - 0.012], [x + 0.004, y, zf], 'steel_brushed'); }
crab(2, 0.07, seed + 1, [[cv, s, -0.02], [cv, s, -0.15], [b - 0.06, s, -0.15]]);
crab(2, 0.056, seed + 2, [[-W * 0.86, s, -0.14], [-W * 0.5, s, -0.15], [a - 0.06, s, -0.165], [cv - 0.14, s, -0.165]]);
crab(2, 0.046, seed, [[a - 0.15, s, -0.14], [a - 0.135, top, -0.1], [a, top, -0.08], [cv, top, -0.085], [b - 0.05, top, -0.08]], { climbs: true });
});
c.solid([x0, 0, z0], [x1, H, z1]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('cross_trainer', { category: 'gym' }, (c, p) => {
const K = 'trim_black', S = 'metal', L = 'wall_dark';
c.box([-0.34, 0, -0.66], [0.34, 0.07, -0.58], K, NC); c.box([-0.34, 0, 0.6], [0.34, 0.07, 0.68], K, NC); c.box([-0.09, 0.03, -0.62], [0.09, 0.12, 0.64], K, NC);
for (const s of [-1, 1]) { const x = s * 0.17, w = 0.05, P4 = (a, z0, y0, z1, y1, h, T, l) => c.quad([[a, y0, z0], [a, y1, z1], [a, y1 + h, z1], [a, y0 + h, z0]], T, { light: l || 1 });
P4(x + s * w, 0.62, 0.08, -0.36, 0.62, 0.2, 'gym_trainer_rail', 1.05); P4(x - s * w, 0.62, 0.08, -0.36, 0.62, 0.2, L, 0.9); c.quad([[x - w, 0.28, 0.62], [x + w, 0.28, 0.62], [x + w, 0.82, -0.36], [x - w, 0.82, -0.36]], S, { light: 1.1 }); c.quad([[x - w, 0.08, 0.62], [x + w, 0.08, 0.62], [x + w, 0.28, 0.62], [x - w, 0.28, 0.62]], K, { light: 0.9 });
const y = s > 0 ? 0.36 : 0.52, z = s > 0 ? 0.3 : 0.02; c.box([s * 0.31 - 0.085, y, z - 0.2], [s * 0.31 + 0.085, y + 0.045, z + 0.2], K, NC); c.box([s * 0.31 - 0.07, y + 0.045, z - 0.18], [s * 0.31 + 0.07, y + 0.052, z + 0.18], 'home_rubber', NC); c.tube([[s * 0.24, y + 0.02, z - 0.1], [s * 0.24, 0.78, -0.4]], 0.026, S);
c.tube([[s * 0.27, 0.72, -0.44], [s * 0.3, 1.1, -0.36], [s * 0.3, 1.36, -0.24], [s * 0.27, 1.54, -0.3], [s * 0.22, 1.6, -0.4]], 0.024, L); }
c.box([-0.22, 0.34, -0.64], [0.22, 0.98, -0.34], K, NC); c.box([-0.18, 0.98, -0.6], [0.18, 1.12, -0.38], L, NC); c.box([-0.225, 0.5, -0.56], [-0.215, 0.78, -0.42], L, NC); c.box([0.215, 0.5, -0.56], [0.225, 0.78, -0.42], L, NC);
c.box([-0.06, 1.1, -0.58], [0.06, 1.34, -0.5], K, NC); c.box([-0.2, 1.16, -0.5], [0.2, 1.24, -0.4], K, NC); c.box([-0.33, 1.28, -0.54], [0.33, 1.68, -0.48], { all: K, back: 'gym_trainer_screen' }, { fit: { back: true }, collide: false });
c.solid([-0.36, 0, -0.66], [0.36, 1.1, 0.68]); c.solid([-0.34, 1.1, -0.6], [0.34, 1.68, -0.36]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('curtains', { category: 'decor', settings: [
{ key: 'y0', label: 'Bottom', unit: 'm above the floor', min: 0, max: 2, step: 0.05, default: 0.03 },
{ key: 'open', label: 'How far open', unit: '0 = shut, 1 = right back', min: 0, max: 1, step: 0.05, default: 0.8 },
] }, (c, p) => {
const w = p.w || 2.4, h = p.h || 2.3, y = p.y0 ?? 0.03, t = p.tex || 'home_curtain', pw = Math.max(0.16, w / 2 * (1 - 0.8 * (p.open ?? 0.8)));
c.tube([[-w / 2 - 0.08, h, 0], [w / 2 + 0.08, h, 0]], 0.016, 'trim_black'); for (const s of [-1, 1]) { c.box([s * (w / 2 + 0.1) - 0.025, h - 0.025, -0.025], [s * (w / 2 + 0.1) + 0.025, h + 0.025, 0.025], 'trim_black', NC); c.box([s * (w / 2) - 0.01, h - 0.01, 0], [s * (w / 2) + 0.01, h + 0.01, 0.08], 'trim_black', NC); }
const n = Math.max(2, Math.round(pw / 0.09));
for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const a = s * (w / 2) - s * (k * pw / n), b = a - s * pw / n, z = k % 2 ? 0.028 : 0; c.box([Math.min(a, b), y, z - 0.03], [Math.max(a, b), h + 0.02, z + 0.02], t, NC); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, doors } = P.lib;
G.content.furniture('dark_sideboard', { category: 'kitchen', settings: [
{ key: 'bare', label: 'Things on top', kind: 'bool', default: false, invert: true },
{ key: 'cab', label: 'Cupboards', kind: 'texture', default: 'wall_dark' },
] }, (c, p) => {
const S = (a, b, t, l = 1) => c.box(a, b, t, { collide: false, light: IN * l }), x = (p.w || 1.5) / 2, d = 0.22, h = 0.95, t = p.cab || 'wall_dark', n = Math.max(2, Math.round(x * 2 / 0.4));
S([-x + 0.04, 0, -d + 0.04], [x - 0.04, 0.08, d], 'trim_black', 0.7); S([-x, 0.08, -d], [x, h - 0.035, d], t, 0.95); doors(c, { x0: -x + 0.03, x1: x - 0.03, y0: 0.1, y1: h - 0.06, z: -d, s: -1, n, tex: t, pull: 'top' });
S([-x - 0.02, h - 0.035, -d - 0.03], [x + 0.02, h, d], 'trim_black', 1.2);
if (!p.bare) {
S([-0.2, h, -0.13], [0.26, h + 0.27, 0.15], 'fabric_blue', 0.85); S([-0.215, h + 0.24, -0.145], [0.275, h + 0.285, 0.165], 'fabric_blue', 1.05);
S([-0.235, h + 0.05, -0.155], [-0.08, h + 0.3, 0.17], 'crab_shell_b', 1.1); S([-0.52, h, -0.1], [-0.3, h + 0.19, 0.13], 'trim_black', 1.3); S([-0.49, h + 0.19, -0.07], [-0.33, h + 0.24, 0.1], 'trim_black', 1.6);
const m = 0.42; S([m - 0.055, h, -0.1], [m + 0.055, h + 0.2, 0.0], 'fabric_white', 1.1); S([m - 0.04, h + 0.06, -0.104], [m + 0.04, h + 0.13, -0.1], 'fabric_blue', 1.1); S([m - 0.012, h + 0.2, -0.062], [m + 0.012, h + 0.245, -0.038], 'fabric_white'); S([m - 0.018, h + 0.24, -0.11], [m + 0.018, h + 0.26, -0.035], 'fabric_white', 1.1);
}
c.solid([-x, 0, -d], [x, h, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('dartboard', { category: 'recreation', settings: [
{ key: 'y', label: 'Centre height', unit: 'm above the floor', min: 0.5, max: 5, step: 0.01, default: 1.73 },
] }, (c, p) => {
const y = p.y ?? 1.73, r = 0.25;
c.box([-r - 0.03, y - r - 0.03, -0.03], [r + 0.03, y + r + 0.03, 0.02], { all: 'wood_espresso', front: 'home_dartboard' }, { fit: { front: true }, collide: false });
for (const s of [-1, 1]) c.box([s < 0 ? -2 * r - 0.09 : r + 0.035, y - r - 0.03, -0.02], [s < 0 ? -r - 0.035 : 2 * r + 0.09, y + r + 0.03, 0.02], { all: 'wood_espresso', front: 'wall_dark' }, { fit: { front: true }, collide: false });
for (let k = 0; k < 4; k++) c.box([-0.44, y + 0.14 - k * 0.09, -0.024], [-0.44 + 0.1 + 0.03 * (k % 2), y + 0.155 - k * 0.09, -0.02], 'fabric_white', NC);
for (const [a, b, t] of [[0.05, 0.06, 'bin_red'], [-0.03, 0.09, 'bin_red'], [0.02, -0.02, 'agility_blue']]) { c.tube([[a, y + b, -0.03], [a, y + b + 0.01, -0.12]], 0.005, 'metal'); c.box([a - 0.018, y + b - 0.008, -0.16], [a + 0.018, y + b + 0.028, -0.12], t, NC); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('desk', { category: 'office', settings: [
{ key: 'monitors', label: 'Monitors', min: 0, max: 4, step: 1, default: 2 },
] }, (c, p) => {
const w = p.w || 1.8;
c.box([-w / 2, 0.72, -0.4], [w / 2, 0.76, 0.4], 'wall_dark');
c.box([-w / 2, 0, -0.38], [-w / 2 + 0.05, 0.72, 0.38], 'trim_black', { walkable: false });
c.box([w / 2 - 0.05, 0, -0.38], [w / 2, 0.72, 0.38], 'trim_black', { walkable: false });
const mons = p.monitors ?? 2;
for (let i = 0; i < mons; i++) {
const x = (i - (mons - 1) / 2) * 0.62;
c.box([x - 0.28, 0.95, 0.15], [x + 0.28, 1.28, 0.18], { front: 'tv', side: 'trim_black' }, { fit: { front: true }, emissive: true, collide: false });
c.box([x - 0.03, 0.76, 0.18], [x + 0.03, 0.95, 0.22], 'trim_black', { collide: false });
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
const disc = (c, x, y, z, r, tex, light) => { for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2, b = ((k + 1) / 8) * Math.PI * 2; c.quad([[x, y, z], [x, y, z], [x + Math.cos(a) * r, y + Math.sin(a) * r, z], [x + Math.cos(b) * r, y + Math.sin(b) * r, z]], tex, { light: IN * light, uv: [[0.5, 0.5], [0.5, 0.5], [0.5 + Math.cos(a) * 0.3, 0.5 + Math.sin(a) * 0.3], [0.5 + Math.cos(b) * 0.3, 0.5 + Math.sin(b) * 0.3]] }); } };
G.content.furniture('dial_dumbbells', { category: 'gym' }, (c, p) => {
const K = 'trim_black', S = 'metal';
c.box([-0.2, 0, -0.24], [-0.14, 0.05, 0.2], S, NC); c.box([0.14, 0, -0.24], [0.2, 0.05, 0.2], S, NC); c.box([-0.2, 0.03, 0.05], [0.2, 0.09, 0.12], S, NC); c.box([-0.05, 0.06, 0.04], [0.05, 0.62, 0.13], S, NC); c.box([-0.24, 0.6, -0.02], [0.24, 0.66, 0.14], S, NC);
for (const s of [-1, 1]) { const x = s * 0.15; c.box([x - 0.115, 0.66, -0.18], [x + 0.115, 0.71, 0.18], S, NC); c.tube([[x, 0.8, -0.18], [x, 0.8, 0.18]], 0.017, 'steel_brushed');
for (const e of [-1, 1]) { for (let k = 0; k < 5; k++) { const r = 0.092 - k * 0.006, z = e * (0.07 + k * 0.024); c.tube([[x, 0.805, z - 0.004], [x, 0.805, z + 0.004]], r, k % 2 ? 'home_rubber' : K, { light: IN * (k % 2 ? 1.2 : 0.9) }); disc(c, x, 0.805, z + e * 0.006, r, k === 4 ? 'home_rubber' : K, k === 4 ? 1.25 : 0.95); }
disc(c, x, 0.805, e * 0.185, 0.045, S, 1); } }
c.solid([-0.27, 0, -0.24], [0.27, 0.9, 0.2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('dining_chair', { category: 'seating' }, (c, p) => {
legs(c, 0.19, 0.44, 0.025, 'wall_dark');
c.box([-0.23, 0.43, -0.23], [0.23, 0.53, 0.23], 'fabric_white', NC);
c.box([-0.23, 0.53, 0.16], [0.23, 1.06, 0.24], 'fabric_white', NC);
c.solid([-0.16, 0, -0.16], [0.16, 1.0, 0.2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('display_case', { category: 'recreation' }, (c, p) => {
const w = p.w || 1.0, d = p.d || 0.45, h = p.h || 2.0;
c.box([-w / 2, 0, -d / 2], [w / 2, h, d / 2], { front: 'display_glass', side: 'wood_light', top: 'wood_light' }, { fit: { front: [1, 2] } });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('dog_toys', { category: 'outdoor', settings: [
{ key: 'n', label: 'Toys', min: 1, max: 12, step: 1, default: 5 },
{ key: 'w', label: 'Spread', unit: 'm', min: 0.3, max: 6, step: 0.1, default: 2 },
{ key: 'seed', label: 'Arrangement', min: 0, max: 30, step: 1, default: 1 },
] }, (c, p) => {
const S = (p.seed ?? 1) + 1, w = p.w || 2, R = (i) => { const q = Math.sin(i * 12.99 + S * 17.3) * 43758.5; return q - Math.floor(q); }, C = ['bin_red', 'utility_green', 'gym_yellow', 'gym_teal', 'garage_orange'];
for (let i = 0; i < (p.n ?? 5); i++) { const x = (R(i) - 0.5) * w, z = (R(i + 20) - 0.5) * w * 0.7, T = C[(i + S) % 5], r = 0.045 + R(i + 40) * 0.025; if (i % 4 === 3) { c.tube([[x - 0.09, 0.03, z], [x + 0.09, 0.03, z + 0.05]], 0.026, T, { light: 1 }); continue; } c.can([x, 0, z], r * 0.8, r * 0.5, T, { sides: 7 }); c.can([x, r * 0.5, z], r, r * 0.9, T, { sides: 7 }); c.can([x, r * 1.4, z], r * 0.75, r * 0.45, T, { sides: 7, top: T }); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('door_casing', { category: 'living' }, (c, p) => {
const w = (p.w || 0.9) / 2, h = p.h || 2.1, t = 0.09, d = 0.022, T = p.tex || 'wall_dark';
for (const s of [-1, 1]) c.box([Math.min(s * w, s * (w + t)), 0, -d], [Math.max(s * w, s * (w + t)), h + t, 0], T, NC); c.box([-w, h, -d], [w, h + t, 0], T, NC);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('downlight', { category: 'lighting', settings: [
{ key: 'y', label: 'Ceiling height', unit: 'm above the floor', min: 1.8, max: 8, step: 0.05, default: 2.7 },
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
] }, (c, p) => {
const y = p.y || 2.7;
c.can([0, y - 0.001, 0], 0.1, -0.016, 'trim_white', { sides: 8 }); c.can([0, y - 0.002, 0], 0.082, -0.02, 'fabric_white', { sides: 8, top: 'fabric_white', emissive: p.off ? 0 : 1.45 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('drain_pipe', { category: 'outdoor', settings: [
{ key: 'w', label: 'Length', unit: 'm', min: 0.5, max: 10, step: 0.1, default: 3 },
{ key: 'drop', label: 'Drop', unit: 'm', min: 0, max: 4, step: 0.05, default: 0.7 },
] }, (c, p) => {
const w = p.w || 3, dy = p.drop ?? 0.7; c.tube([[-w / 2, dy + 0.1, 0], [w / 2, 0.09, 0]], 0.075, 'pipe_pale', { light: 1 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('drinks_table', { category: 'recreation' }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const w = (p.w || 0.9) / 2, d = 0.2, h = p.h || 0.78, W = 'pool_wood';
for (const x of [-w + 0.03, w - 0.03]) for (const z of [-d + 0.03, d - 0.03]) c.tube([[x, 0, z], [x, h - 0.03, z]], 0.018, W); S([-w, h - 0.035, -d], [w, h, d], W, 1.3); S([-w + 0.03, 0.24, -d + 0.03], [w - 0.03, 0.265, d - 0.03], W, 1);
const B = [[-0.3, 0.3, 'utility_green'], [-0.2, 0.26, 'home_oak'], [-0.08, 0.32, 'trim_black'], [0.03, 0.24, 'bin_red'], [0.13, 0.29, 'utility_green']]; for (const [x, q, t] of B) { c.can([x, h, 0.05], 0.032, q * 0.66, t, { sides: 6, top: t, light: IN }); c.can([x, h + q * 0.66, 0.05], 0.012, q * 0.34, t, { sides: 5, top: 'fabric_white', light: IN * 1.1 }); } S([-0.18, h, -0.12], [0.02, h + 0.05, -0.02], 'home_games', 1);
for (let k = 0; k < 4; k++) { const x = w - 0.24 + k * 0.06; c.tube([[x, 0.27, 0.02], [x, 1.42 - (k % 2) * 0.1, d - 0.03]], 0.011, k % 2 ? 'wood_light' : 'home_oak'); }
c.solid([-w, 0, -d], [w, h, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('drum_pendant', { category: 'lighting', settings: [
{ key: 'drop', label: 'Hangs down', unit: 'm', min: 0.1, max: 3, step: 0.05, default: 0.75 },
{ key: 'r', label: 'Radius', unit: 'm', min: 0.1, max: 1, step: 0.05, default: 0.28 },
{ key: 'y', label: 'Ceiling height', unit: 'm above the floor', min: 1.8, max: 8, step: 0.05, default: 2.7 },
] }, (c, p) => {
const yc = p.y || 2.7, r = p.r || 0.28, y1 = yc - (p.drop || 0.75), NC3 = { collide: false };
c.box([-0.01, y1 + 0.2, -0.01], [0.01, yc, 0.01], 'trim_black', NC3);
c.box([-r, y1, -r], [r, y1 + 0.2, r], { side: 'fabric_beige', top: 'trim_black', bottom: 'fabric_beige' }, NC3);
c.box([-r * 0.8, y1 - 0.005, -r * 0.8], [r * 0.8, y1 + 0.01, r * 0.8], { bottom: 'fabric_white', side: 'trim_black' }, { collide: false, emissive: true });
for (const [x, z] of [[-r, 0], [r, 0], [0, -r], [0, r]]) c.box([x - 0.012, y1, z - 0.012], [x + 0.012, y1 + 0.2, z + 0.012], 'trim_black', NC3);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('dryer', { category: 'laundry', settings: [
{ key: 'pedestal', label: 'On a drawer base', kind: 'bool', default: false },
] }, (c, p) => {
const w = p.w || 0.68, d = 0.64, h = 0.87, b = p.pedestal ? 0.32 : 0, z = -d / 2, E = 'laundry_enamel';
if (b) {
c.box([-w / 2, 0.02, z + 0.01], [w / 2, b - 0.01, d / 2], E, NC);
c.box([-w / 2 + 0.05, b - 0.11, z - 0.015], [w / 2 - 0.05, b - 0.08, z + 0.01], 'stainless', NC);
}
c.box([-w / 2 + 0.03, 0, z + 0.05], [w / 2 - 0.03, 0.03, d / 2 - 0.03], 'trim_black', NC);
c.box([-w / 2, b + 0.02, z], [w / 2, b + h, d / 2], { front: 'laundry_dryer', side: E, top: E, bottom: E }, { fit: { front: true }, collide: false });
c.box([-w / 2 - 0.004, b + h - 0.03, z - 0.012], [w / 2 + 0.004, b + h, d / 2], E, NC);
const cy = b + 0.02 + (h - 0.02) * (1 - 19 / 32), r = w * 0.3, ring = [];
for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2; ring.push([Math.cos(a) * r, cy + Math.sin(a) * r, z - 0.02]); }
c.tube(ring, 0.024, 'trim_black');
c.box([-r - 0.05, cy - 0.06, z - 0.03], [-r + 0.01, cy + 0.06, z], 'stainless', NC);
c.box([r - 0.015, cy - 0.05, z - 0.055], [r + 0.02, cy + 0.05, z - 0.02], 'trim_black', NC);
c.tube([[0.02, b + h - 0.095, z - 0.035], [0.02, b + h - 0.095, z]], 0.034, 'metal');
for (let i = 0; i < 4; i++) c.box([-w / 2 + 0.07, b + 0.05 + i * 0.022, z - 0.004], [-w / 2 + 0.2, b + 0.06 + i * 0.022, z], 'trim_black', NC);
c.solid([-w / 2, 0, z - 0.03], [w / 2, b + h, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('drying_rack', { category: 'laundry', settings: [
{ key: 'full', label: 'Washing on it', kind: 'bool', default: true },
] }, (c, p) => {
const w = p.w || 1.2, d = p.d || 0.56, h = p.h || 1.02, r = 0.009, M = 'fabric_white';
for (const x of [-w / 2, w / 2]) { c.tube([[x, 0, -d / 2], [x, h, d / 2]], 0.013, M); c.tube([[x, 0, d / 2], [x, h, -d / 2]], 0.013, M); c.tube([[x, h, -d / 2], [x, h, d / 2]], 0.011, M); }
const bars = 6; for (let i = 0; i < bars; i++) { const z = -d / 2 + d * i / (bars - 1); c.tube([[-w / 2, h, z], [w / 2, h, z]], r, M); }
for (const z of [-d / 2, d / 2]) c.tube([[-w / 2, 0.02, z], [w / 2, 0.02, z]], r, M);
if (p.full !== false) {
for (const [b, a0, a1, l, t] of [[0, 0.05, 0.42, 0.5, 'fabric_blue'], [0, 0.5, 0.78, 0.36, 'fabric_white'], [1, 0.3, 0.7, 0.6, 'fabric_beige'], [2, 0.08, 0.36, 0.42, 'bin_red'], [3, 0.45, 0.92, 0.66, 'fabric_grey'], [5, 0.1, 0.5, 0.55, 'fabric_white'], [5, 0.58, 0.9, 0.4, 'agility_blue']]) {
const z = -d / 2 + d * b / (bars - 1), x0 = -w / 2 + w * a0, x1 = -w / 2 + w * a1;
c.box([x0, h - l, z - 0.022], [x1, h + 0.014, z - 0.012], t, NC); c.box([x0, h - l * 0.8, z + 0.012], [x1, h + 0.014, z + 0.022], t, NC); c.box([x0, h + 0.008, z - 0.022], [x1, h + 0.016, z + 0.022], t, NC);
}
}
c.solid([-w / 2, 0, -d / 2], [w / 2, h, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('dumbbell_rack', { category: 'gym', settings: [
{ key: 'n', label: 'Pairs per shelf', min: 1, max: 6, step: 1, default: 3 },
] }, (c, p) => {
const w = p.w || 0.95, x = w / 2, n = p.n || 3;
for (const s of [-x, x - 0.05]) { c.box([s, 0, -0.2], [s + 0.05, 0.05, 0.2], 'trim_black', NC); c.box([s, 0.05, 0.05], [s + 0.05, 0.78, 0.11], 'trim_black', NC); }
[[0.3, -0.08], [0.66, 0.02]].forEach(([y, z], r) => {
c.box([-x + 0.05, y - 0.03, z - 0.13], [x - 0.05, y, z + 0.13], 'trim_black', NC);
for (let k = 0; k < n * 2; k++) { const a = -x + 0.12 + (w - 0.24) * (k / Math.max(1, n * 2 - 1)), s = (r ? 0.038 : 0.052) + 0.004 * (k >> 1); c.tube([[a, y + s, z - 0.12], [a, y + s, z + 0.12]], 0.012, 'metal'); for (const e of [-1, 1]) c.box([a - s, y, z + e * 0.1 - 0.035], [a + s, y + s * 2, z + e * 0.1 + 0.035], r ? 'fabric_blue' : 'home_rubber', NC); }
});
c.solid([-x, 0, -0.22], [x, 0.75, 0.2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('exercise_mats', { category: 'gym', settings: [
{ key: 'sheet', label: 'Blue sheet', kind: 'bool', default: true },
] }, (c, p) => {
const q = (a, y, T, l) => c.quad(a.map(([x, z]) => [x, y, z]), T, { light: l || 1, uv: a.map(([x, z]) => [x * 1.5, z * 1.5]) }), M = (a, y, T) => { q(a, y, T); for (let i = 0; i < a.length; i++) { const u = a[i], v = a[(i + 1) % a.length]; c.quad([[u[0], y - 0.012, u[1]], [v[0], y - 0.012, v[1]], [v[0], y, v[1]], [u[0], y, u[1]]], 'trim_black', { light: 0.8 }); } };
M([[-0.62, 0.1], [-0.18, 0.28], [-0.34, 0.62], [-0.78, 0.42]], 0.013, 'home_rubber'); M([[-0.2, -0.05], [0.42, -0.02], [0.44, 0.55], [-0.16, 0.5]], 0.018, 'home_rubber'); c.box([-0.5, 0.013, 0.1], [-0.4, 0.05, 0.2], 'wall_dark', NC);
if (p.sheet !== false) { const G0 = [[-0.55, -0.62], [-0.1, -0.7], [0.4, -0.6], [0.62, -0.25], [0.2, -0.12], [-0.3, -0.16]], top = [[-0.3, -0.42, 0.045], [0.1, -0.45, 0.085], [0.32, -0.34, 0.04]];
const T = 'gym_blue_sheet', t3 = (a, b, d, l) => c.quad([a, a, b, d], T, { light: l, uv: [[0, 0], [0, 0], [0.5, 0], [0.3, 0.5]] }), g = G0.map(([x, z]) => [x, 0.02, z]), h = top.map(([x, z, y]) => [x, y, z]);
t3(g[0], g[1], h[0], 1.05); t3(g[1], h[1], h[0], 1.2); t3(g[1], g[2], h[1], 0.95); t3(g[2], h[2], h[1], 1.15); t3(g[2], g[3], h[2], 0.9); t3(g[3], g[4], h[2], 1.05); t3(g[4], h[1], h[2], 0.85); t3(g[4], g[5], h[1], 1); t3(g[5], h[0], h[1], 1.12); t3(g[5], g[0], h[0], 0.92); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('file_cabinet', { category: 'office', settings: [
{ key: 'n', label: 'Drawers', min: 1, max: 5, step: 1, default: 2 },
{ key: 'printer', label: 'Printer on top', kind: 'bool', default: true },
] }, (c, p) => {
const w = p.w || 0.44, d = p.d || 0.6, n = p.n || 2, h = 0.04 + n * 0.32, t = p.tex || 'home_curtain', x = w / 2, z = d / 2;
c.box([-x, 0, -z + 0.02], [x, h, z], t, NC);
for (let k = 0; k < n; k++) { const y = 0.03 + k * 0.32; c.box([-x + 0.012, y, -z], [x - 0.012, y + 0.305, -z + 0.02], t, NC); c.box([-0.07, y + 0.17, -z - 0.022], [0.07, y + 0.19, -z], 'metal', NC); c.box([-0.05, y + 0.22, -z - 0.005], [0.05, y + 0.26, -z], 'fabric_white', NC); }
if (p.printer !== false) { c.box([-0.22, h, -0.2], [0.22, h + 0.2, 0.2], 'fabric_leather', NC); c.box([-0.2, h + 0.2, -0.14], [0.2, h + 0.225, 0.18], 'trim_black', NC); c.box([-0.15, h + 0.05, -0.26], [0.15, h + 0.06, -0.2], 'fabric_white', NC); c.box([0.08, h + 0.12, -0.206], [0.18, h + 0.17, -0.2], 'tv', { collide: false, emissive: true }); }
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('fireplace', { category: 'living', settings: [
{ key: 'fire', label: 'Fire lit', kind: 'bool', default: true },
{ key: 'fireLight', label: 'Fire light reach', unit: 'm', min: 1, max: 12, step: 0.5, default: 5 },
] }, (c, p) => {
const w = p.w || 2.4, h = p.h || 5.4, d = p.d || 0.55;
const S = { front: 'stone_white', side: 'stone_white', top: 'stone_white' };
const fw = 0.6, f0 = 0.35, f1 = 1.05, fd = Math.min(0.35, d - 0.1);
c.box([-w / 2, 0, -d / 2], [-fw, h, d / 2], S);
c.box([fw, 0, -d / 2], [w / 2, h, d / 2], S);
c.box([-fw, 0, -d / 2], [fw, f0, d / 2], S);
c.box([-fw, f1, -d / 2], [fw, h, d / 2], S);
c.box([-fw, f0, -d / 2 + fd], [fw, f1, d / 2], { front: 'firebox', side: 'trim_black', top: 'trim_black' }, { fit: { front: true }, emissive: true });
c.box([-fw, f0, -d / 2], [-fw + 0.02, f1, -d / 2 + fd], 'trim_black', { collide: false, light: 0.5 });
c.box([fw - 0.02, f0, -d / 2], [fw, f1, -d / 2 + fd], 'trim_black', { collide: false, light: 0.5 });
c.box([-fw, f1 - 0.02, -d / 2], [fw, f1, -d / 2 + fd], 'trim_black', { collide: false, light: 0.4 });
c.box([-fw, f0, -d / 2], [fw, f0 + 0.02, -d / 2 + fd], 'trim_black', { collide: false, light: 0.5 });
c.solid([-fw, f0, -d / 2], [fw, f1, -d / 2 + fd]);
if (p.fire !== false) c.fire([0, f0 + 0.02, -d / 2 + fd * 0.55], { w: 2 * fw - 0.3, light: p.fireLight ?? 5, size: 1.15 });
c.box([-w / 2 - 0.1, 0, -d / 2 - 0.45], [w / 2 + 0.1, 0.3, d / 2], { all: 'stone_white', top: 'concrete' });
c.box([-w / 2 - 0.05, 1.4, -d / 2 - 0.2], [w / 2 + 0.05, 1.5, d / 2], 'wall_dark', { collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('flag_board', { category: 'garage' }, (c, p) => {
const L = (x0, x1, h, z, t, l, uv) => { c.quad([[x1, 0.01, z - 0.24], [x0, 0.01, z - 0.24], [x0, h, z], [x1, h, z]], t, { light: l, uv }); c.quad([[x0, 0.01, z - 0.24], [x0, 0.01, z - 0.21], [x0, h, z + 0.03], [x0, h, z]], 'trim_white', { light: 0.7 }); c.quad([[x1, 0.01, z - 0.21], [x1, 0.01, z - 0.24], [x1, h, z], [x1, h, z + 0.03]], 'trim_white', { light: 0.7 }); c.quad([[x1, h, z], [x0, h, z], [x0, h, z + 0.03], [x1, h, z + 0.03]], 'trim_white', { light: 1 }); };
L(-0.27, 0.3, 1.12, 0.2, 'flag', 0.95, [[1, 0], [1, 1], [0, 1], [0, 0]]); L(0.06, 0.18, 1.18, 0.13, 'fabric_white', 1); L(0.32, 0.42, 1.1, 0.16, 'fabric_white', 0.95); c.quad([[-0.32, 0.01, -0.06], [-0.4, 0.01, -0.06], [-0.4, 1.15, 0.2], [-0.32, 1.15, 0.2]], 'steel_brushed', { light: 1 });
c.tube([[-0.36, 0.02, -0.3], [0.2, 2.0, 0.2]], 0.017, 'laundry_enamel'); c.tube([[-0.1, 0.94, -0.07], [0.0, 1.29, 0.02]], 0.02, 'trim_black'); c.solid([-0.4, 0, -0.1], [0.42, 1.1, 0.22]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('flagpole', { category: 'outdoor', settings: [
{ key: 'h', label: 'Height', unit: 'm', min: 3, max: 14, step: 0.25, default: 8.5 },
] }, (c, p) => {
const h = p.h || 8.5, fh = Math.max(0.8, h * 0.17), fw = fh * 1.6, L = { light: 1 };
c.can([0, 0, 0], 0.2, 0.1, 'concrete', { sides: 8, top: 'concrete', light: 0.95 }); c.can([0, 0.1, 0], 0.095, 0.05, 'stainless', { sides: 8, top: 'stainless', light: 0.9 });
c.tube([[0, 0.1, 0], [0, h, 0]], 0.055, 'trim_white', L);
c.box([-0.05, h, -0.05], [0.05, h + 0.05, 0.05], 'stainless', { collide: false }); c.can([0, h + 0.05, 0], 0.06, 0.05, 'home_oak', { sides: 6, light: 1.5 }); c.can([0, h + 0.1, 0], 0.09, 0.08, 'home_oak', { sides: 6, top: 'home_oak', light: 1.75 }); c.can([0, h + 0.18, 0], 0.055, 0.04, 'home_oak', { sides: 6, top: 'home_oak', light: 1.9 });
c.tube([[0.07, 1.25, 0], [0.055, h - 0.1, 0]], 0.007, 'fabric_white', L); c.box([0.05, 1.2, -0.02], [0.1, 1.34, 0.02], 'stainless', { collide: false });
const y1 = h - 0.12, S = 10; for (let i = 0; i < S; i++) { const u = i / S, v = (i + 1) / S, x = (k) => 0.05 + fw * k; c.quad([[x(u), y1 - fh, 0], [x(v), y1 - fh, 0], [x(v), y1, 0], [x(u), y1, 0]], 'flag', { uv: [[u, 1], [v, 1], [v, 0], [u, 0]], light: 1 }); }
c.solid([-0.09, 0, -0.09], [0.09, h, 0.09]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('floor_fan', { category: 'gym' }, (c, p) => {
const r = 0.23, y = r + 0.03, t = 0.16, N = 10, W = (k, z) => { const a = (k / N) * Math.PI * 2, u = Math.cos(a) * r, v = Math.sin(a) * r; return [u, y + v * 0.97, z + v * t]; }, uv = (k) => { const a = (k / N) * Math.PI * 2; return [0.5 + Math.cos(a) * 0.5, 0.5 - Math.sin(a) * 0.5]; };
for (let k = 0; k < N; k++) { c.quad([[0, y, -0.07], [0, y, -0.07], W(k, -0.07), W(k + 1, -0.07)], 'gym_fan', { uv: [[0.5, 0.5], [0.5, 0.5], uv(k), uv(k + 1)], light: IN }); c.quad([W(k, -0.07), W(k + 1, -0.07), W(k + 1, 0.08), W(k, 0.08)], 'trim_black', { light: 0.9 }); c.quad([[0, y, 0.08], [0, y, 0.08], W(k, 0.08), W(k + 1, 0.08)], 'trim_black', { light: 0.7 }); }
c.tube([[-0.2, 0.02, -0.13], [-0.2, 0.02, 0.15], [0.2, 0.02, 0.15], [0.2, 0.02, -0.13]], 0.014, 'wall_dark'); for (const s of [-1, 1]) c.tube([[s * 0.2, 0.02, 0.02], [s * 0.235, y, 0]], 0.014, 'wall_dark');
c.tube([[-0.06, y + r - 0.01, 0.05], [-0.05, y + r + 0.05, 0.05], [0.05, y + r + 0.05, 0.05], [0.06, y + r - 0.01, 0.05]], 0.011, 'wall_dark'); c.solid([-0.23, 0, -0.1], [0.23, 0.45, 0.13]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('floor_lamp', { category: 'lighting', settings: [
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
] }, (c, p) => {
const g = p.off ? 'fabric_beige' : 'lamp_glow';
c.box([-0.14, 0, -0.14], [0.14, 0.03, 0.14], 'trim_black', NC); c.tube([[0, 0.03, 0], [0, 1.4, 0]], 0.014, 'trim_black');
for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, e = a + Math.PI / 4, q = [[Math.cos(a) * 0.21, 1.32, Math.sin(a) * 0.21], [Math.cos(e) * 0.21, 1.32, Math.sin(e) * 0.21], [Math.cos(e) * 0.12, 1.6, Math.sin(e) * 0.12], [Math.cos(a) * 0.12, 1.6, Math.sin(a) * 0.12]]; c.quad(q, g); }
c.solid([-0.1, 0, -0.1], [0.1, 1.55, 0.1]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('frame_shelf', { category: 'living' }, (c, p) => {
const w = p.w || 2, h = p.h || 1.9, d = (p.d || 0.34) / 2, F = 0.032, K = 'trim_black', O = (l) => ({ collide: false, light: IN * l });
const X = (k) => w / 2 - k * w, a = 0.23, m = 0.46, b = 0.77, L = [0.16, 0.37, 0.58, 0.79, 1].map((q) => q * h);
const post = (k, y0, y1) => { const x = Math.max(-w / 2, Math.min(w / 2 - F, X(k) - F / 2)); for (const z of [-d, d - F]) c.box([x, y0, z], [x + F, y1, z + F], K, O(1.05)); };
const shelf = (k0, k1, y) => { const x0 = X(k1), x1 = X(k0);
c.box([x0, y - 0.018, -d + 0.006], [x1, y, d - 0.006], 'espresso_dark', O(1)); for (const z of [-d, d - 0.02]) c.box([x0, y - F, z], [x1, y - 0.002, z + 0.02], K, O(z < 0 ? 1.1 : 0.8));
for (const x of [x0, x1 - 0.02]) c.box([x, y - F, -d + 0.02], [x + 0.02, y - 0.018, d - 0.02], K, O(0.85)); };
post(0, 0, h); post(1, 0, h); post(a, L[0], L[3]); post(m, L[2], h); post(b, L[0], L[2]);
shelf(0, 1, h); shelf(0, a, L[3]); shelf(m, 1, L[3]); shelf(a, b, L[2]); shelf(0, a, L[1]); shelf(b, 1, L[1]); shelf(0, 1, L[0]);
c.solid([-w / 2, 0, -d], [w / 2, h, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('fridge', { category: 'kitchen', opens: true, use: { give: 'miller_time', prompt: 'Open fridge', after: 'open' }, settings: [
{ key: 'upper', label: 'Cabinet above it', kind: 'bool', default: false },
] }, (c, p) => {
const w = p.w || 0.9, d = 0.72, h = p.h || 1.78, x0 = -w / 2, x1 = w / 2, fz = -d / 2, NC3 = { collide: false };
const ST = { front: 'steel_brushed', side: 'steel_brushed', top: 'steel_brushed', bottom: 'steel_brushed' }, y0 = 0.74, g = 0.008, ff = fz + 0.06, back = d / 2 - 0.04, t = 0.035;
const CS = { front: 'trim_black', side: 'steel_brushed', top: 'stainless', back: 'stainless' };
const om = (...k) => ({ omit: k });
c.box([x0, 0.06, ff], [x1, y0, d / 2], CS, om('top')); c.box([x0, y0, ff], [x0 + t, h, d / 2], CS, om('right', 'bottom')); c.box([x1 - t, y0, ff], [x1, h, d / 2], CS, om('left', 'bottom')); c.box([x0 + t, h - 0.05, ff], [x1 - t, h, d / 2], CS, om('bottom', 'left', 'right')); c.box([x0 + t, y0, back], [x1 - t, h - 0.05, d / 2], CS, om('front', 'left', 'right', 'top', 'bottom'));
c.box([x0 + 0.04, 0, fz + 0.04], [x1 - 0.04, 0.06, fz + 0.1], 'trim_black', NC3);
const a = x0 + t, b = x1 - t, L = (v) => ({ emissive: Math.max(0.51, v * 0.74), light: v * 0.74 }), Q = (pts, v, uv) => c.quad(pts, 'fridge_liner', Object.assign({ uv: uv || [[0, 2], [2, 2], [2, 0], [0, 0]] }, L(v))), e = 0, top = h - 0.05;
Q([[a, y0, back - e], [b, y0, back - e], [b, top, back - e], [a, top, back - e]], 0.86); Q([[a + e, y0, ff], [a + e, y0, back], [a + e, top, back], [a + e, top, ff]], 0.74); Q([[b - e, y0, ff], [b - e, y0, back], [b - e, top, back], [b - e, top, ff]], 0.74);
Q([[a, y0 + e, ff], [b, y0 + e, ff], [b, y0 + e, back], [a, y0 + e, back]], 0.7); Q([[a, top - e, ff], [b, top - e, ff], [b, top - e, back], [a, top - e, back]], 0.95);
const shelves = [y0 + 0.005, y0 + 0.31, y0 + 0.62], rnd = (k) => G.math.hash(k * 3.1 + 1, k * 0.7 + 2);
for (const y of shelves.slice(1)) { c.box([a, y - 0.014, ff + 0.09], [b, y, back], 'fridge_liner', { collide: false, emissive: 0.6, light: 0.6, omit: ['front', 'back', 'left', 'right'] }); c.box([a, y - 0.018, ff + 0.082], [b, y + 0.004, ff + 0.09], 'stainless', { collide: false, emissive: 0.75, light: 0.75, omit: ['left', 'right'] }); }
for (const y of [y0, ...shelves.slice(1)]) c.solid([a, y - 0.02, ff + 0.09], [b, y + 0.12, back]);
const r = 0.033, ch = 0.122, step = (b - a - 0.02) / Math.floor((b - a - 0.02) / 0.072); let k = 0;
shelves.forEach((y, s) => { for (let x = a + 0.01 + step / 2; x < b - 0.02; x += step) for (let z = 0; z < 4; z++) for (let up = 0; up < 2; up++) {
k++; const mid = Math.abs(x) < 0.17; if (s === 1 && mid) continue; if (z > 1 && up === 0) continue; if (up === 1 && rnd(k) < (z ? 0.05 : 0.16)) continue;
const v = (z === 0 ? 1.04 : 0.86 - z * 0.08) - (up ? 0 : 0.08); c.can([x, y + up * ch, ff + 0.14 + z * 0.075], r, ch, rnd(Math.round(x * 40) + s * 9) < 0.62 ? 'beer_can' : 'beer_can_blue', Object.assign({ half: true, turn: rnd(k + 5) * 6, top: up || rnd(k) > 0.8 ? 'can_top' : null }, L(v)));
} });
for (const [x, z, v] of [[-0.11, 0.15, 1.06], [0, 0.15, 1.1], [0.11, 0.15, 1.06], [-0.055, 0.25, 0.85], [0.055, 0.25, 0.85]]) {
c.can([x, shelves[1], ff + z], 0.042, 0.165, 'fire_whisky', Object.assign({ turn: Math.PI * 1.25, half: true }, L(v))); c.can([x, shelves[1] + 0.165, ff + z], 0.028, 0.02, 'wood_light', L(v * 0.8)); c.can([x, shelves[1] + 0.185, ff + z], 0.015, 0.045, 'wood_light', L(v * 0.8)); c.can([x, shelves[1] + 0.23, ff + z], 0.018, 0.028, 'bin_red', Object.assign({ top: 'bin_red' }, L(v)));
}
c.box([x0, 0.065, fz], [x1, y0 - g, ff], ST, NC3);
c.tube([[x0 + 0.12, y0 - 0.08, fz - 0.06], [x1 - 0.12, y0 - 0.08, fz - 0.06]], 0.016, 'metal');
for (const x of [x0 + 0.12, x1 - 0.12]) c.box([x - 0.01, y0 - 0.09, fz - 0.06], [x + 0.01, y0 - 0.07, fz], 'stainless', NC3);
for (const s of [-1, 1]) c.hinge([s * w / 2, fz + 0.03], s < 0 ? 108 : -108, () => {
const X = (u, v) => [Math.min(s * u, s * v), Math.max(s * u, s * v)], D = (u, v, ya, yb, za, zb, tex, o) => { const [p0, p1] = X(u, v); c.box([p0, ya, za], [p1, yb, zb], tex, Object.assign({ collide: false }, o)); };
D(g, w / 2, y0 + g, h - 0.01, fz, ff, Object.assign({}, ST, { back: 'fridge_liner' }));
{ const [p0, p1] = X(g, w / 2); c.solid([p0, y0, fz], [p1, h - 0.01, ff]); }
if (s < 0) c.box([-0.02, y0 + g, ff - 0.02], [0.02, h - 0.01, ff - 0.012], 'trim_black', NC3);
const hx = s * 0.07; c.tube([[hx, 1.0, fz - 0.06], [hx, 1.62, fz - 0.06]], 0.016, 'metal'); for (const y of [1.03, 1.59]) c.box([hx - 0.01, y - 0.01, fz - 0.06], [hx + 0.01, y + 0.01, fz], 'stainless', NC3);
for (const y of [y0 + 0.08, y0 + 0.38, y0 + 0.68]) { D(0.05, w / 2 - 0.06, y - 0.01, y + 0.045, ff + 0.068, ff + 0.076, 'fridge_liner', L(0.8)); D(0.05, w / 2 - 0.06, y - 0.012, y, ff, ff + 0.068, 'fridge_liner', Object.assign({ omit: ['front', 'back'] }, L(0.7))); for (let i = 0; i < 4; i++) c.can([s * (0.095 + i * 0.077), y, ff + 0.035], r * 0.95, ch, i % 2 ? 'beer_can_blue' : 'beer_can', Object.assign({ turn: i, top: 'can_top' }, L(0.92))); }
});
c.box([x0 + 0.08, h - 0.01, fz + 0.02], [x0 + 0.2, h + 0.015, fz + 0.12], 'trim_black', NC3);
c.box([x1 - 0.2, h - 0.01, fz + 0.02], [x1 - 0.08, h + 0.015, fz + 0.12], 'trim_black', NC3);
if (p.upper === true) c.box([x0 - 0.05, h + 0.17, fz + 0.03], [x1 + 0.05, 2.4, d / 2], { front: 'cabinet_white', side: 'trim_white', bottom: 'trim_white' }, { fit: { front: [1, 1] } });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('fuel_cans', { category: 'garage' }, (c, p) => {
const can = (x, z, w, h, t, s) => { c.box([x - w / 2, 0, z - 0.11], [x + w / 2, h, z + 0.11], t, { collide: false, light: IN }); c.box([x - w * 0.36, h, z - 0.08], [x + w * 0.36, h + 0.04, z + 0.08], t, { collide: false, light: IN * 1.1 }); c.tube([[x - w * 0.3, h + 0.04, z], [x - w * 0.2, h + 0.1, z], [x + w * 0.1, h + 0.1, z], [x + w * 0.2, h + 0.03, z]], 0.018, t); c.can([x + w * 0.32, h + 0.02, z], 0.03, s ? 0.18 : 0.06, s || 'gym_yellow', { sides: 6, top: s || 'gym_yellow' }); };
can(-0.24, 0.04, 0.34, 0.34, 'bin_red'); can(0.17, -0.04, 0.3, 0.28, 'gym_lime', 'gym_lime'); can(-0.05, 0.27, 0.36, 0.38, 'bin_red'); c.solid([-0.42, 0, -0.16], [0.34, 0.4, 0.38]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('game_table', { category: 'recreation', settings: [
{ key: 'n', label: 'Chairs', min: 0, max: 4, step: 1, default: 2 },
] }, (c, p) => {
const w = p.w || 0.86, h = 0.72, x = w / 2;
c.box([-x, h - 0.04, -x], [x, h, x], { all: 'wood_espresso', top: 'home_cardtable' }, { fit: { top: true }, collide: false });
for (const a of [-1, 1]) for (const b of [-1, 1]) c.tube([[a * (x - 0.06), h - 0.04, b * (x - 0.06)], [a * (x - 0.03), 0.01, b * (x - 0.03)]], 0.014, 'trim_black');
c.box([x - 0.2, h, -x + 0.06], [x - 0.12, h + 0.11, -x + 0.14], 'bin_red', NC); c.solid([-x, 0, -x], [x, h, x]);
for (let k = 0; k < (p.n ?? 2); k++) {
const T = (a, y, b) => (k === 0 ? [-a, y, b] : k === 1 ? [a, y, b] : k === 2 ? [b, y, -a] : [b, y, a]), B = (q, r, t) => c.box(q.map((v, i) => Math.min(v, r[i])), q.map((v, i) => Math.max(v, r[i])), t, NC), o = x + 0.06;
B(T(o, 0.42, -0.2), T(o + 0.4, 0.46, 0.2), 'fabric_beige'); B(T(o + 0.38, 0.62, -0.2), T(o + 0.41, 0.86, 0.2), 'metal');
for (const e of [-0.19, 0.19]) { c.tube([T(o + 0.03, 0.01, e), T(o + 0.4, 0.86, e)], 0.012, 'metal'); c.tube([T(o + 0.4, 0.01, e), T(o + 0.08, 0.43, e)], 0.012, 'metal'); }
const u = T(o + 0.08, 0, -0.17), v = T(o + 0.42, 0.85, 0.17); c.solid([Math.min(u[0], v[0]), 0, Math.min(u[2], v[2])], [Math.max(u[0], v[0]), 0.85, Math.max(u[2], v[2])]);
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('garage_cabinets', { category: 'garage' }, (c, p) => {
const w = p.w || 3, d = 0.6;
c.box([-w / 2, 0, -d / 2], [w / 2, 2.1, d / 2], { front: 'cabinet_garage', side: 'wall_dark', top: 'wall_dark' }, { fit: { front: [Math.max(1, Math.round(w / 0.9)), 1] } });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('garden_hose', { category: 'outdoor', settings: [
{ key: 'w', label: 'Length', unit: 'm', min: 1, max: 8, step: 0.1, default: 3 },
] }, (c, p) => {
const L = p.w || 3, y = 0.018, P2 = []; for (let i = 0; i <= 26; i++) { const t = i / 26; P2.push([-L / 2 + L * t + 0.35 * Math.sin(t * 13), y + (i % 7 === 3 ? 0.02 : 0), 0.32 * Math.sin(t * 9) + 0.18 * Math.cos(t * 17)]); }
c.tube(P2, 0.016, 'hose_lime', { light: 1 }); const e = P2[26]; c.tube([e, [e[0] + 0.14, y + 0.03, e[2] + 0.03]], 0.026, 'trim_black', { light: 1 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('glass_pendant', { category: 'lighting', settings: [
{ key: 'y', label: 'Ceiling height', unit: 'm above the floor', min: 1.8, max: 8, step: 0.05, default: 2.7 },
{ key: 'drop', label: 'Hangs down', unit: 'm', min: 0.1, max: 3, step: 0.05, default: 0.6 },
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
] }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const yc = p.y || 2.7, y = yc - (p.drop || 0.6), N = 8, R = [[0.05, 0.2], [0.085, 0.13], [0.1, 0], [0.09, -0.02]], at = ([r, h], k) => [Math.cos(k / N * 6.2832) * r, y + h, Math.sin(k / N * 6.2832) * r];
c.can([0, yc - 0.03, 0], 0.05, 0.03, 'trim_black', { sides: 8 }); c.tube([[0, y + 0.24, 0], [0, yc, 0]], 0.006, 'trim_black'); c.can([0, y + 0.19, 0], 0.03, 0.06, 'trim_black', { sides: 6, top: 'trim_black' });
for (let i = 0; i < 3; i++) for (let k = 0; k < N; k++) c.quad([at(R[i], k), at(R[i], k + 1), at(R[i + 1], k + 1), at(R[i + 1], k)], p.off ? 'glass_tint' : 'lamp_glass', { trans: true, light: IN * (1 + 0.4 * (k % 2)), emissive: p.off ? 0 : 1.15 });
c.can([0, y + 0.02, 0], 0.036, 0.1, p.off ? 'fabric_white' : 'lamp_glow', { sides: 6, top: p.off ? 'fabric_white' : 'lamp_glow', emissive: p.off ? 0 : 1.45 }); S([-0.014, y + 0.12, -0.014], [0.014, y + 0.19, 0.014], 'trim_black');
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('gravel_pile', { category: 'outdoor', settings: [
{ key: 'r', label: 'Radius', unit: 'm', min: 0.3, max: 4, step: 0.05, default: 1.2 },
] }, (c, p) => {
const r = p.r || 1.2, tex = p.tex || 'dirt';
[[1, 0.22], [0.72, 0.2], [0.45, 0.18], [0.2, 0.12]].reduce((y, [k, h]) => { c.box([-r * k, y, -r * k * 0.85], [r * k, y + h, r * k * 0.85], tex, { light: 1, collide: false }); return y + h; }, 0);
c.solid([-r * 0.6, 0, -r * 0.5], [r * 0.6, 0.6, r * 0.5]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('gym_duffel', { category: 'gym' }, (c, p) => {
const B = 'wall_dark', q = (z, y, k) => [[-0.27 * k, y, z], [0.27 * k, y, z]], R = [[-0.15, 0.02, 1], [-0.17, 0.13, 1.03], [-0.1, 0.235, 0.95], [0, 0.265, 0.9], [0.1, 0.235, 0.95], [0.17, 0.13, 1.03], [0.15, 0.02, 1]].map((v) => q(...v));
for (let i = 0; i + 1 < R.length; i++) c.quad([R[i][0], R[i][1], R[i + 1][1], R[i + 1][0]], B, { light: [0.75, 1.05, 1.25, 1.2, 0.95, 0.7][i], uv: [[0, 0.3], [1, 0.3], [1, 0], [0, 0]] });
for (const s of [0, 1]) for (let i = 1; i + 2 < R.length; i++) c.quad([R[0][s], R[i][s], R[i + 1][s], R[i + 1][s]], B, { light: 0.85, uv: [[0, 0], [0.4, 0], [0.4, 0.4], [0, 0.4]] });
c.box([-0.2, 0.262, -0.008], [0.2, 0.272, 0.008], 'metal', NC); for (const x of [-0.12, 0.12]) c.tube([[x, 0.05, -0.17], [x, 0.17, -0.17], [x * 0.8, 0.3, -0.07], [x * 0.5, 0.31, 0]], 0.012, 'home_rubber');
c.box([0.02, 0.22, -0.12], [0.2, 0.245, -0.03], 'fabric_blue', NC); c.box([-0.2, 0.25, 0.04], [-0.09, 0.33, 0.13], 'garage_orange', NC); c.box([-0.17, 0.29, 0.06], [-0.11, 0.36, 0.1], 'gym_yellow', NC);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('gym_shelves', { category: 'gym' }, (c, p) => {
const w = p.w || 0.95, h = p.h || 1.86, x = w / 2, f = -0.15, b = 0.15, K = 'trim_black', t = 0.022, Y = [0.05, 0.47, 0.88, 1.32, h - t], O = (l) => ({ collide: false, light: IN * l });
for (const s of [-x, x - t]) c.box([s, 0, f], [s + t, h, b], K, NC); c.box([-x + t, 0, b - 0.012], [x - t, h, b - 0.002], K, O(0.7)); for (const y of Y) c.box([-x + t, y - (y > 1.5 ? 0 : t), f + 0.004], [x - t, y + (y > 1.5 ? t : 0), b - 0.014], K, O(1.5));
c.box([-x + t, 0, f + 0.01], [x - t, 0.03, f + 0.02], K, NC); c.solid([-x, 0, f], [x, h, b]);
c.box([x - 0.47, h, -0.12], [x - 0.04, h + 0.24, 0.12], { all: 'home_tote_green', front: 'home_tote_grey' }, NC); c.box([x - 0.49, h + 0.23, -0.135], [x - 0.02, h + 0.26, 0.135], 'home_tote_green', NC);
let y = Y[3]; c.box([-x + 0.06, y, -0.06], [-x + 0.12, y + 0.15, 0.0], K, O(1.7)); c.box([-x + 0.065, y + 0.15, -0.09], [-x + 0.105, y + 0.2, -0.01], 'trim_white', NC);
c.can([-x + 0.2, y, -0.03], 0.045, 0.17, 'fabric_blue', { sides: 8, top: 'gym_yellow', light: 1.1 }); c.box([-x + 0.155, y + 0.155, -0.075], [-x + 0.245, y + 0.18, 0.015], 'gym_yellow', NC);
for (let k = 0; k < 7; k++) { const a = -x + 0.3 + k * 0.035; c.quad([[a, y, -0.1], [a + 0.008, y, -0.1], [a - 0.11 + k * 0.004, y + 0.125, -0.1], [a - 0.118 + k * 0.004, y + 0.12, -0.1]].map((v) => v), k % 3 ? 'fabric_white' : 'home_books', { light: 1.05 }); c.quad([[a + 0.008, y, -0.1], [a + 0.008, y, 0.09], [a - 0.11 + k * 0.004, y + 0.125, 0.09], [a - 0.11 + k * 0.004, y + 0.125, -0.1]], 'fabric_white', { light: 0.9 }); }
c.box([x - 0.4, y, -0.11], [x - 0.05, y + 0.27, 0.11], 'gym_teal', Object.assign({ fit: { front: true, right: true, left: true, top: true } }, O(1.05))); c.box([x - 0.44, y, -0.1], [x - 0.41, y + 0.26, 0.08], 'fabric_white', NC); c.box([x - 0.48, y, -0.1], [x - 0.455, y + 0.24, 0.08], 'fabric_white', NC);
y = Y[2]; const n = 3, W = (w - t * 2 - 0.03) / n; for (let k = 0; k < n; k++) c.box([-x + t + 0.01 + k * W, y, -0.135], [-x + t + 0.005 + (k + 1) * W, y + 0.29, 0.11], k ? 'gym_lime' : 'gym_teal', Object.assign({ fit: { front: true } }, O(k ? 1.1 : 1)));
y = Y[1]; for (const [a, z, T] of [[-x + 0.12, -0.07, 'garage_orange'], [-x + 0.17, 0.02, 'garage_orange'], [-x + 0.31, -0.06, 'gym_teal'], [-x + 0.36, 0.03, 'gym_teal']]) { c.box([a - 0.09, y, z - 0.035], [a + 0.1, y + 0.025, z + 0.035], 'fabric_white', NC); c.box([a - 0.08, y + 0.025, z - 0.03], [a + 0.07, y + 0.07, z + 0.03], T, NC); c.box([a - 0.08, y + 0.07, z - 0.027], [a - 0.01, y + 0.105, z + 0.027], T, NC); }
c.box([0.08, y, -0.09], [0.36, y + 0.12, 0.08], K, O(1.8)); c.box([0.1, y + 0.12, -0.08], [0.34, y + 0.17, 0.06], 'wall_dark', O(1.2));
y = Y[0]; c.can([-x + 0.22, y, -0.01], 0.13, 0.16, 'wall_dark', { sides: 10, light: 1.1 }); c.can([-x + 0.22, y + 0.16, -0.01], 0.137, 0.02, 'gym_teal', { sides: 10, top: 'gym_teal', light: 1.15 }); c.can([-x + 0.18, y + 0.18, 0], 0.085, 0.12, 'home_rubber', { sides: 10, top: 'gym_teal', light: 1.2 }); c.can([-x + 0.18, y + 0.225, 0], 0.088, 0.022, 'gym_teal', { sides: 10, light: 1.1 });
c.box([0.05, y, -0.1], [0.4, y + 0.2, 0.1], 'wall_dark', O(1.1));
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('hand_truck', { category: 'storage', settings: [
{ key: 'load', label: 'Cartons on it', min: 0, max: 3, step: 1, default: 0 },
] }, (c, p) => {
const t = p.tex || 'bin_red';
for (const s of [-1, 1]) { c.tube([[s * 0.17, 0.05, 0.02], [s * 0.17, 1.1, 0.08], [s * 0.14, 1.22, 0.18]], 0.016, t); c.box([s * 0.24 - 0.035, 0.0, 0.02], [s * 0.24 + 0.035, 0.24, 0.26], 'home_rubber', NC); c.box([s * 0.24 - 0.04, 0.08, 0.1], [s * 0.24 + 0.04, 0.16, 0.18], 'metal', NC); }
c.tube([[-0.14, 1.22, 0.18], [0.14, 1.22, 0.18]], 0.018, 'home_rubber'); for (const y of [0.3, 0.6, 0.9]) c.tube([[-0.17, y, 0.02 + y * 0.055], [0.17, y, 0.02 + y * 0.055]], 0.011, t);
c.tube([[-0.24, 0.12, 0.14], [0.24, 0.12, 0.14]], 0.012, 'metal'); c.box([-0.2, 0.01, -0.24], [0.2, 0.025, 0.03], 'metal', NC);
for (let i = 0; i < (p.load || 0); i++) c.box([-0.25, 0.03 + i * 0.36, -0.42], [0.25, 0.384 + i * 0.36, 0.0], { all: 'coffee_carton', top: 'home_cardboard' }, { fit: { front: true, back: true, left: true, right: true, top: true }, collide: false });
c.solid([-0.27, 0, p.load ? -0.42 : -0.24], [0.27, 1.2, 0.26]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('heavy_bag', { category: 'gym', settings: [
{ key: 'ceil', label: 'Ceiling height', unit: 'm', min: 2, max: 6, step: 0.05, default: 2.68 },
{ key: 'y', label: 'Bottom of the bag', unit: 'm up', min: 0, max: 2, step: 0.05, default: 0.62 },
] }, (c, p) => {
const top = p.ceil || 2.68, lo = p.y ?? 0.62, h = p.h || 1.2, r = 0.185, hi = lo + h, B = 'trim_black';
c.box([-0.2, top - 0.035, -0.2], [0.2, top, 0.2], B, NC); c.box([-0.07, top - 0.1, -0.07], [0.07, top - 0.035, 0.07], B, NC);
for (const [x, z] of [[-1, -1], [1, 1]]) { c.tube([[x * 0.18, top - 0.03, z * 0.18], [0, top - 0.1, 0]], 0.016, B); c.tube([[x * 0.18, top - 0.03, -z * 0.18], [0, top - 0.1, 0]], 0.016, B); }
c.tube([[0, top - 0.1, 0], [0, hi + 0.3, 0]], 0.011, 'metal'); c.box([-0.022, hi + 0.27, -0.022], [0.022, hi + 0.31, 0.022], 'metal', NC);
for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.tube([[0, hi + 0.29, 0], [x * r * 0.68, hi - 0.01, z * r * 0.68]], 0.008, 'metal'); c.box([x * r * 0.7 - 0.02, hi - 0.13, z * r * 0.7 - 0.02], [x * r * 0.7 + 0.02, hi, z * r * 0.7 + 0.02], B, NC); }
c.can([0, lo + 0.05, 0], r, h - 0.05, 'gym_bag_skin', { sides: 12, top: B, light: 1.05 }); c.can([0, lo, 0], r * 0.86, 0.05, B, { sides: 12 });
c.solid([-r, lo, -r], [r, hi, r]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('ironing_board', { category: 'laundry', settings: [
{ key: 'iron', label: 'Iron', kind: 'bool', default: true },
{ key: 'cover', label: 'Cover', kind: 'texture', default: 'laundry_board' },
] }, (c, p) => {
const w = p.w || 1.3, d = p.d || 0.36, h = p.h || 0.9, t = p.cover || 'laundry_board', y = h - 0.04;
c.box([-w / 2, y, -d / 2], [w / 2 - 0.38, h, d / 2], t, NC);
c.box([w / 2 - 0.38, y, -d * 0.42], [w / 2 - 0.2, h, d * 0.42], t, NC); c.box([w / 2 - 0.2, y, -d * 0.31], [w / 2 - 0.08, h, d * 0.31], t, NC); c.box([w / 2 - 0.08, y, -d * 0.18], [w / 2, h, d * 0.18], t, NC);
for (const z of [-0.1, 0.1]) { c.tube([[-w * 0.36, 0.01, z], [w * 0.24, y, z * 0.6]], 0.012, 'metal'); c.tube([[w * 0.3, 0.01, z], [-w * 0.3, y, z * 0.6]], 0.012, 'metal'); }
for (const x of [-w * 0.36, w * 0.3]) c.tube([[x, 0.012, -0.17], [x, 0.012, 0.17]], 0.013, 'trim_black');
if (p.iron !== false) {
const x = -w / 2 + 0.17;
c.box([x - 0.02, h, -0.06], [x, h + 0.25, 0.06], 'metal', NC); c.box([x, h, -0.055], [x + 0.06, h + 0.21, 0.055], 'agility_blue', NC);
c.box([x + 0.1, h + 0.03, -0.018], [x + 0.13, h + 0.19, 0.018], 'fabric_white', NC); c.box([x + 0.05, h + 0.03, -0.018], [x + 0.12, h + 0.06, 0.018], 'fabric_white', NC); c.box([x + 0.05, h + 0.16, -0.018], [x + 0.12, h + 0.19, 0.018], 'fabric_white', NC);
c.box([0.05, h, -0.13], [0.36, h + 0.025, 0.12], 'fabric_white', NC);
}
c.solid([-w / 2, 0, -d / 2], [w / 2, h, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('island', { category: 'kitchen' }, (c, p) => {
const w = p.w || 2.6, d = p.d || 1.1;
c.box([-w / 2, 0, -d / 2], [w / 2, 0.9, d / 2], { front: 'cabinet_white', back: 'cabinet_espresso', side: 'trim_white', top: 'countertop' }, { fit: { front: [Math.round(w / 0.6), 1], back: [Math.round(w / 0.8), 1] } });
c.box([-w / 2 - 0.05, 0.9, -d / 2 - 0.05], [w / 2 + 0.05, 0.95, d / 2 + 0.2], 'countertop');
c.box([-0.35, 0.951, -0.25], [0.35, 0.955, 0.15], 'metal', { collide: false });
c.box([-0.03, 0.95, -0.3], [0.03, 1.25, -0.24], 'metal', { collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('kettle_grill', { category: 'garage' }, (c, p) => {
const g = (y0, r0, y1, r1, t) => { for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, e = a + Math.PI / 5, q = [[Math.cos(a) * r0, y0, Math.sin(a) * r0], [Math.cos(e) * r0, y0, Math.sin(e) * r0], [Math.cos(e) * r1, y1, Math.sin(e) * r1], [Math.cos(a) * r1, y1, Math.sin(a) * r1]]; c.quad(q, t, { light: 0.84 }); } };
const t = p.tex || 'trim_black'; g(0.5, 0.12, 0.6, 0.24, t); g(0.6, 0.24, 0.76, 0.29, t); g(0.76, 0.3, 0.78, 0.3, 'metal'); g(0.78, 0.29, 0.92, 0.24, t); g(0.92, 0.24, 1.0, 0.1, t); g(1.0, 0.1, 1.01, 0.0, t); g(0.5, 0.12, 0.49, 0, t);
c.tube([[-0.05, 1.01, 0], [-0.05, 1.06, 0], [0.05, 1.06, 0], [0.05, 1.01, 0]], 0.012, 'home_oak');
for (const a of [0.5, 2.6, 4.7]) c.tube([[Math.cos(a) * 0.17, 0.55, Math.sin(a) * 0.17], [Math.cos(a) * 0.29, 0.02, Math.sin(a) * 0.29]], 0.012, 'metal'); c.box([-0.13, 0.22, -0.13], [0.13, 0.24, 0.13], 'metal', NC);
c.solid([-0.29, 0, -0.29], [0.29, 1.0, 0.29]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('kid_hoop', { category: 'recreation', settings: [
{ key: 'light', label: 'Brightness', unit: '', min: 0, max: 1.5, step: 0.05, default: 1 },
] }, (c, p) => {
const L1 = { light: p.light ?? 1, collide: false };
c.box([-0.3, 0, -0.35], [0.3, 0.2, 0.35], 'trim_black', L1);
c.box([-0.03, 0.2, 0.15], [0.03, 1.75, 0.21], 'stainless', L1);
c.box([-0.4, 1.45, -0.02], [0.4, 1.95, 0.02], { front: 'window_plain', back: 'window_plain', side: 'trim_white' }, L1);
for (const [x0, z0, x1, z1] of [[-0.18, -0.4, 0.18, -0.38], [-0.18, -0.06, 0.18, -0.04], [-0.18, -0.4, -0.16, -0.04], [0.16, -0.4, 0.18, -0.04]]) c.box([x0, 1.55, z0], [x1, 1.57, z1], 'bin_red', L1);
c.solid([-0.3, 0, -0.35], [0.3, 1.0, 0.35]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('kit_shelf', { category: 'garage' }, (c, p) => {
const w = p.w || 0.76, x = w / 2, d = 0.22, h = p.h || 1.75, K = 'trim_black', n = 5, H = (h - 0.05) / (n - 1), y = (i) => 0.05 + i * H, B = (a, b, t, l) => c.box(a, b, t, { collide: false, light: IN * (l || 1) });
for (const a of [-x, x - 0.045]) for (const z of [-d, d - 0.045]) B([a, 0, z], [a + 0.045, h, z + 0.045], K); for (let i = 0; i < n; i++) B([-x, y(i) - 0.035, -d], [x, y(i), d], K);
B([-0.3, y(0), -0.18], [0.28, y(0) + 0.24, 0.16], 'home_tote_blue'); c.tube([[-0.34, 0.2, -0.24], [0.3, 0.34, -0.2]], 0.02, 'garage_orange');
for (let k = 0; k < 3; k++) B([-0.3 + 0.01 * k, y(1) + k * 0.085, -0.19], [0.18 + 0.01 * k, y(1) + k * 0.085 + 0.075, 0.17], 'pool_blue', 1 + 0.08 * k); for (let k = 0; k < 3; k++) c.tube([[0.24 + (k % 2) * 0.05, y(1) + 0.03 + k * 0.045, -0.2], [0.24 + (k % 2) * 0.05, y(1) + 0.03 + k * 0.045, 0.18]], 0.022, 'garage_orange');
B([-0.32, y(2), -0.16], [-0.08, y(2) + 0.24, 0.14], 'gym_teal'); B([-0.05, y(2), -0.17], [0.16, y(2) + 0.27, 0.12], K, 1.2); B([0.18, y(2), -0.15], [0.33, y(2) + 0.28, 0.1], 'fabric_blue'); B([-0.2, y(3), -0.18], [0.3, y(3) + 0.09, 0.16], K, 1.2); B([-0.26, y(3) + 0.09, -0.17], [0.26, y(3) + 0.17, 0.14], 'gym_teal'); B([-0.22, y(3) + 0.17, -0.15], [0.2, y(3) + 0.23, 0.12], 'fabric_blue', 1.1);
const cone = (X, Z, r, q, t) => { const N = 8, P = (R, Y, k) => [X + Math.cos(k / N * 6.2832) * R, Y, Z + Math.sin(k / N * 6.2832) * R]; for (let k = 0; k < N; k++) c.quad([P(r, h, k + 1), P(r, h, k), P(r * 0.12, h + q, k), P(r * 0.12, h + q, k + 1)], t, { light: 0.75 + 0.3 * Math.abs(Math.cos(k)) }); B([X - r * 1.2, h, Z - r * 1.2], [X + r * 1.2, h + 0.02, Z + r * 1.2], t); };
cone(0.02, -0.02, 0.12, 0.5, 'pool_blue'); c.can([-0.24, h, 0.02], 0.11, 0.17, K, { sides: 9, top: K }); c.can([-0.24, h + 0.17, 0.02], 0.12, 0.14, 'gym_lime', { sides: 9, top: 'gym_lime' }); cone(0.26, 0.02, 0.09, 0.24, 'garage_orange'); c.solid([-x, 0, -d], [x, h, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('kitchen_run', { category: 'kitchen', settings: [
{ key: 'sink', label: 'Sink', kind: 'bool', default: false },
{ key: 'cooktop', label: 'Cooktop', kind: 'bool', default: false },
{ key: 'uppers', label: 'Upper cabinets', kind: 'bool', default: true },
{ key: 'cab', label: 'Cabinet doors', kind: 'texture', default: 'cabinet_white' },
{ key: 'cabSide', label: 'Cabinet sides', kind: 'texture', default: 'trim_white' },
{ key: 'counter', label: 'Counter top', kind: 'texture', default: 'countertop' },
] }, (c, p) => {
const w = p.w || 3, cab = p.cab || 'cabinet_white', cabSide = p.cabSide || 'trim_white', ct = p.counter || 'countertop';
c.box([-w / 2, 0, -0.3], [w / 2, 0.88, 0.3], { front: cab, side: cabSide, top: ct }, { fit: { front: [Math.round(w / 0.6), 1] } });
c.box([-w / 2, 0.88, -0.32], [w / 2, 0.93, 0.32], ct);
if (p.sink) c.box([-0.3, 0.925, -0.22], [0.3, 0.94, 0.18], { top: 'sink_basin', side: 'stainless' }, { fit: { top: true }, collide: false });
if (p.uppers !== false) for (const [a, b] of p.cooktop && w > 1.8 ? [[-w / 2, -0.52], [0.52, w / 2]] : p.cooktop ? [] : [[-w / 2, w / 2]]) c.box([a, 1.5, 0.0], [b, 2.3, 0.32], { front: cab, side: cabSide }, { fit: { front: [Math.max(1, Math.round((b - a) / 0.6)), 1] }, collide: false });
if (p.cooktop) {
c.box([-0.4, 0.93, -0.28], [0.4, 0.95, 0.22], { top: 'cooktop', side: 'trim_black' }, { fit: { top: true }, collide: false });
c.box([-0.45, 1.6, -0.2], [0.45, 1.67, 0.32], 'steel_brushed', { collide: false });
const lo = [[-0.45, -0.2], [0.45, -0.2], [0.45, 0.32], [-0.45, 0.32]], hi = [[-0.15, 0.05], [0.15, 0.05], [0.15, 0.32], [-0.15, 0.32]];
for (const [i, l] of [[0, 1.05], [1, 0.8], [3, 0.8]]) { const j = (i + 1) % 4; c.quad([[lo[i][0], 1.67, lo[i][1]], [lo[j][0], 1.67, lo[j][1]], [hi[j][0], 1.95, hi[j][1]], [hi[i][0], 1.95, hi[i][1]]], 'steel_brushed', { light: 0.84 * l }); }
c.box([-0.15, 1.95, 0.05], [0.15, 2.7, 0.32], 'steel_brushed', { collide: false });
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('laundry_basket', { category: 'laundry', settings: [
{ key: 'full', label: 'Clothes in it', kind: 'bool', default: true },
{ key: 'tex', label: 'Basket', kind: 'texture', default: 'laundry_wicker' },
] }, (c, p) => {
const w = p.w || 0.58, d = p.d || 0.4, h = p.h || 0.28, t = p.tex || 'laundry_wicker', o = { fit: { front: true, back: true, left: true, right: true }, collide: false };
c.box([-w / 2 + 0.03, 0, -d / 2 + 0.03], [w / 2 - 0.03, h * 0.4, d / 2 - 0.03], { all: t }, o);
c.box([-w / 2, h * 0.4, -d / 2], [w / 2, h, d / 2], { all: t }, o);
for (const s of [-1, 1]) c.tube([[s * w / 2, h, -0.08], [s * (w / 2 + 0.02), h + 0.07, -0.05], [s * (w / 2 + 0.02), h + 0.07, 0.05], [s * w / 2, h, 0.08]], 0.012, t);
if (p.full !== false) {
c.box([-w / 2 + 0.03, h - 0.02, -d / 2 + 0.03], [w / 2 - 0.03, h + 0.05, d / 2 - 0.03], 'laundry_clothes', NC); c.box([-w / 2 + 0.09, h + 0.05, -d / 2 + 0.08], [w / 2 - 0.14, h + 0.13, d / 2 - 0.09], 'laundry_clothes', NC);
c.box([w / 2 - 0.17, h - 0.12, -d / 2 - 0.012], [w / 2 - 0.05, h + 0.06, -d / 2 + 0.05], 'fabric_blue', NC);
}
c.solid([-w / 2, 0, -d / 2], [w / 2, h + 0.05, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('laundry_counter', { category: 'laundry', settings: [
{ key: 'h', label: 'Height', unit: 'm', min: 0.6, max: 1.4, step: 0.01, default: 0.94 },
{ key: 'top', label: 'Top', kind: 'texture', default: 'countertop' },
{ key: 'panels', label: 'End panels', kind: 'bool', default: true },
] }, (c, p) => {
const w = p.w || 1.5, d = p.d || 0.68, h = p.h || 0.94, t = p.top || 'countertop';
c.box([-w / 2, h - 0.05, -d / 2], [w / 2, h, d / 2], t);
c.box([-w / 2, h, d / 2 - 0.02], [w / 2, h + 0.1, d / 2], t, NC);
if (p.panels !== false) for (const s of [-1, 1]) c.box([s * (w / 2) - (s > 0 ? 0.03 : 0), 0, -d / 2 + 0.02], [s * (w / 2) + (s > 0 ? 0 : 0.03), h - 0.05, d / 2], 'trim_white', NC);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('laundry_hamper', { category: 'laundry', settings: [
{ key: 'n', label: 'Bags', min: 1, max: 4, step: 1, default: 2 },
{ key: 'full', label: 'Clothes in it', kind: 'bool', default: true },
] }, (c, p) => {
const n = p.n || 2, w = p.w || n * 0.36, d = p.d || 0.42, h = p.h || 0.78, B = w / n, bags = ['fabric_beige', 'fabric_grey', 'fabric_blue', 'fabric_white'];
for (const x of [-w / 2, w / 2]) { c.tube([[x, 0, -d / 2], [x, h, -d / 2], [x, h, d / 2], [x, 0, d / 2]], 0.012, 'metal'); c.tube([[x, 0.12, -d / 2], [x, 0.12, d / 2]], 0.01, 'metal'); }
for (const z of [-d / 2, d / 2]) c.tube([[-w / 2, h, z], [w / 2, h, z]], 0.012, 'metal');
for (let k = 0; k < n; k++) {
const x0 = -w / 2 + k * B + 0.02, x1 = x0 + B - 0.04;
c.box([x0 + 0.02, 0.1, -d / 2 + 0.05], [x1 - 0.02, 0.3, d / 2 - 0.05], bags[k % 4], NC); c.box([x0, 0.3, -d / 2 + 0.02], [x1, h - 0.01, d / 2 - 0.02], bags[k % 4], NC);
if (p.full !== false) { c.box([x0 + 0.03, h - 0.02, -d / 2 + 0.05], [x1 - 0.03, h + 0.04 + 0.05 * (k % 2), d / 2 - 0.06], 'laundry_clothes', NC); c.box([x0 + 0.08, h + 0.03, -d / 2 + 0.1], [x1 - 0.06, h + 0.1 + 0.04 * (k % 2), d / 2 - 0.12], 'laundry_clothes', NC); }
}
c.solid([-w / 2, 0, -d / 2], [w / 2, h, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('laundry_island', { category: 'laundry', settings: [
{ key: 'n', label: 'Baskets', min: 1, max: 6, step: 1, default: 3 },
{ key: 'top', label: 'Top', kind: 'texture', default: 'butcher_block' },
] }, (c, p) => {
const w = p.w || 1.7, d = p.d || 0.8, h = p.h || 0.93, n = p.n || 3, B = (w - 0.04) / n;
c.box([-w / 2 - 0.04, h - 0.05, -d / 2 - 0.04], [w / 2 + 0.04, h, d / 2 + 0.04], p.top || 'butcher_block', NC);
c.box([-w / 2, 0.06, -d / 2 + 0.02], [w / 2, 0.1, d / 2 - 0.02], 'trim_white', NC); c.box([-w / 2 + 0.05, 0, -d / 2 + 0.07], [w / 2 - 0.05, 0.06, d / 2 - 0.07], 'trim_black', NC);
c.box([-w / 2, 0.1, -0.015], [w / 2, h - 0.05, 0.015], 'trim_white', NC); c.box([-w / 2, 0.5, -d / 2 + 0.02], [w / 2, 0.53, d / 2 - 0.02], 'trim_white', NC);
for (let k = 0; k <= n; k++) c.box([-w / 2 + k * B, 0.1, -d / 2 + 0.01], [-w / 2 + k * B + 0.04, h - 0.05, d / 2 - 0.01], 'trim_white', NC);
for (const s of [-1, 1]) for (let k = 0; k < n; k++) {
const x0 = -w / 2 + k * B + 0.07, x1 = x0 + B - 0.1, z0 = s < 0 ? -d / 2 + 0.03 : 0.04, z1 = s < 0 ? -0.04 : d / 2 - 0.03, o = { fit: { front: true, back: true }, collide: false };
c.box([x0, 0.1, z0], [x1, 0.4, z1], { all: 'laundry_wicker' }, o);
if ((k + (s > 0 ? 1 : 0)) % 2) c.box([x0 + 0.02, 0.53, z0 + 0.02], [x1 - 0.02, 0.8, z1], { front: 'laundry_towels', back: 'laundry_towels', side: 'fabric_white' }, o); else c.box([x0, 0.53, z0], [x1, 0.76, z1], { all: 'laundry_wicker' }, o);
}
c.solid([-w / 2 - 0.04, 0, -d / 2 - 0.04], [w / 2 + 0.04, h, d / 2 + 0.04]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
const NCF = { fit: { front: true }, collide: false };
const SUPPLIES = [
[0.24, (c, x, y, z) => {
c.box([x - 0.1, y, z - 0.06], [x + 0.1, y + 0.2, z + 0.06], { front: 'laundry_label', side: 'agility_blue' }, NCF);
c.box([x - 0.1, y + 0.2, z - 0.05], [x - 0.02, y + 0.26, z + 0.05], 'agility_blue', NC); c.box([x + 0.03, y + 0.2, z - 0.03], [x + 0.09, y + 0.27, z + 0.03], 'fabric_white', NC); }],
[0.4, (c, x, y, z) => c.box([x - 0.18, y, z - 0.11], [x + 0.18, y + 0.24, z + 0.11], { front: 'laundry_towels', side: 'laundry_towels', top: 'fabric_white' }, NCF)],
[0.2, (c, x, y, z) => c.box([x - 0.08, y, z - 0.05], [x + 0.08, y + 0.25, z + 0.05], { front: 'laundry_powder', side: 'laundry_powder', top: 'fabric_white' }, NCF)],
[0.42, (c, x, y, z) => { c.box([x - 0.19, y, z - 0.12], [x + 0.19, y + 0.2, z + 0.12], { all: 'laundry_wicker' }, NCF); c.box([x - 0.16, y + 0.18, z - 0.09], [x + 0.16, y + 0.23, z + 0.09], 'laundry_clothes', NC); }],
[0.3, (c, x, y, z) => { for (const [k, t] of [[-0.07, 'utility_green'], [0.05, 'fabric_white']]) {
c.box([x + k - 0.035, y, z - 0.03], [x + k + 0.035, y + 0.17, z + 0.03], t, NC); c.box([x + k - 0.02, y + 0.17, z - 0.02], [x + k + 0.02, y + 0.22, z + 0.02], t, NC); c.box([x + k - 0.03, y + 0.22, z - 0.06], [x + k + 0.03, y + 0.26, z + 0.03], 'bin_red', NC); } }],
];
const stock = (c, x0, x1, y, z, k) => { let x = x0 + 0.04; for (let i = 0; i < 40; i++) { const [w, draw] = SUPPLIES[(k + i) % SUPPLIES.length]; if (x + w > x1 - 0.02) break; draw(c, x + w / 2, y, z); x += w + 0.05; } };
G.content.furniture('laundry_shelf', { category: 'laundry', settings: [
{ key: 'y0', label: 'Lowest shelf at', unit: 'm', min: 0.3, max: 2.2, step: 0.05, default: 1.5 },
{ key: 'n', label: 'Shelves', min: 1, max: 4, step: 1, default: 2 },
{ key: 'shelf', label: 'Boards', kind: 'texture', default: 'wood_light' },
{ key: 'full', label: 'Things on it', kind: 'bool', default: true },
] }, (c, p) => {
const w = p.w || 1.5, d = p.d || 0.28, y0 = p.y0 || 1.5, n = p.n || 2, t = p.shelf || 'wood_light';
for (let i = 0; i < n; i++) {
const y = y0 + i * 0.42;
c.box([-w / 2, y - 0.035, -d / 2], [w / 2, y, d / 2], t, NC);
const m = Math.max(2, Math.round(w / 0.8) + 1); for (let k = 0; k < m; k++) { const x = -w / 2 + 0.08 + (w - 0.16) * k / (m - 1); c.box([x - 0.012, y - 0.17, d / 2 - 0.02], [x + 0.012, y - 0.035, d / 2], 'trim_black', NC); c.box([x - 0.012, y - 0.055, -d / 2 + 0.04], [x + 0.012, y - 0.035, d / 2], 'trim_black', NC); }
if (p.full !== false) stock(c, -w / 2, w / 2, y, 0, i * 3);
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('laundry_sink', { category: 'laundry', settings: [
{ key: 'cab', label: 'Cabinet doors', kind: 'texture', default: 'cabinet_white' },
{ key: 'counter', label: 'Counter top', kind: 'texture', default: 'countertop' },
] }, (c, p) => {
const w = Math.max(0.72, p.w || 0.9), d = 0.64, z = -d / 2, E = 'laundry_enamel', ct = p.counter || 'countertop', cab = p.cab || 'cabinet_white', s = 0.31, y1 = 0.94, yb = 0.62;
c.box([-w / 2 + 0.03, 0, z + 0.07], [w / 2 - 0.03, 0.09, d / 2], 'trim_black', NC);
c.box([-w / 2, 0.09, z + 0.03], [w / 2, yb, d / 2], { front: cab, side: 'trim_white', top: E }, { fit: { front: [2, 1] }, collide: false });
for (const k of [-1, 1]) {
const a = k < 0 ? -w / 2 : s, b = k < 0 ? -s : w / 2;
c.box([a, yb, z + 0.03], [b, y1 - 0.05, d / 2], 'trim_white', NC); c.box([a, y1 - 0.05, z], [b, y1, d / 2], ct, NC);
}
c.box([-s, yb, 0.21], [s, y1 - 0.05, d / 2], 'trim_white', NC); c.box([-s, y1 - 0.05, 0.21], [s, y1, d / 2], ct, NC);
const f = z - 0.03, t = 0.04;
c.box([-s, yb, f], [s, y1 - 0.01, f + t], E, NC); c.box([-s, yb, 0.21 - t], [s, y1 - 0.01, 0.21], E, NC);
for (const k of [-1, 1]) c.box([k < 0 ? -s : s - t, yb, f + t], [k < 0 ? -s + t : s, y1 - 0.01, 0.21 - t], E, NC);
c.box([-s + t, yb, f + t], [s - t, yb + 0.03, 0.21 - t], { top: 'stainless', side: E }, NC);
c.box([-0.03, yb + 0.03, -0.09], [0.03, yb + 0.036, -0.03], 'trim_black', NC);
c.box([-w / 2, y1, d / 2 - 0.02], [w / 2, y1 + 0.1, d / 2], ct, NC);
c.box([-0.035, y1, 0.235], [0.035, y1 + 0.02, 0.3], 'metal', NC);
c.tube([[0, y1, 0.265], [0, y1 + 0.3, 0.265], [0, y1 + 0.37, 0.22], [0, y1 + 0.38, 0.13], [0, y1 + 0.33, 0.07], [0, y1 + 0.25, 0.06]], 0.014, 'metal');
c.tube([[0.03, y1 + 0.05, 0.265], [0.12, y1 + 0.09, 0.25]], 0.009, 'metal');
c.box([-s + 0.02, y1, 0.235], [-s + 0.09, y1 + 0.15, 0.29], { front: 'laundry_label', side: 'agility_blue' }, { fit: { front: true }, collide: false });
c.box([-s + 0.045, y1 + 0.15, 0.25], [-s + 0.065, y1 + 0.2, 0.275], 'fabric_white', NC);
c.solid([-w / 2, 0, f], [w / 2, y1, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('leaning_cardboard', { category: 'storage' }, (c, p) => {
const w = (p.w || 0.75) / 2, h = p.h || 0.72, k = 0.16, T = 'home_cardboard', q = (y0, y1, z0, z1, x0, x1, l) => c.quad([[x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1]], T, { light: l, uv: [[0, 0.38], [1, 0.38], [1, 0.04], [0, 0.04]] });
q(0, h, -k, -0.01, -w, w, 1.02); q(0, h * 0.86, -k - 0.02, -0.035, -w + 0.12, w + 0.07, 0.9); c.quad([[w, 0, -k], [w, 0, -k + 0.02], [w, h, 0.0], [w, h, -0.01]], T, { light: 0.7 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('leaning_ladder', { category: 'garage', settings: [
{ key: 'h', label: 'Length', unit: 'm', min: 1, max: 4, step: 0.05, default: 2.2 },
] }, (c, p) => {
const h = p.h || 2.2, z = (y) => -0.42 + 0.6 * y / h, n = 8; for (const s of [-1, 1]) c.tube([[s * 0.24, 0.01, z(0)], [s * 0.19, h, z(h)]], 0.024, 'laundry_enamel'); for (let i = 1; i <= n; i++) { const y = i * h / (n + 0.4), w = 0.24 - 0.05 * y / h; c.tube([[-w, y, z(y)], [w, y, z(y)]], 0.019, 'laundry_enamel'); for (const s of [-1, 1]) c.box([s * w - 0.03, y - 0.03, z(y) - 0.03], [s * w + 0.03, y + 0.03, z(y) + 0.03], 'trim_black', NC); }
c.solid([-0.26, 0, -0.42], [0.26, h, 0.18]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('light_rig', { category: 'lighting' }, (c, p) => {
const K = 'trim_black', h = p.h || 2.36, N = { light: 0.75 }; c.tube([[0, 0, 0], [0, h, 0]], 0.022, K, N); c.box([-0.09, 0, -0.09], [0.09, 0.02, 0.09], K, NC); c.box([-0.06, h - 0.02, -0.06], [0.06, h, 0.06], K, NC);
c.tube([[0, h - 0.1, 0], [-0.75, h - 0.04, -0.12]], 0.018, K, N); c.tube([[0, 1.72, 0], [-0.3, 2.02, -0.1], [-0.42, h - 0.08, -0.12]], 0.02, K, N); c.tube([[0, h - 0.14, 0], [0.62, h - 0.1, -0.2]], 0.018, K, N); c.tube([[0.62, h - 0.1, -0.2], [0.78, 1.78, -0.26]], 0.016, K, N);
c.tube([[0.02, h - 0.1, 0.02], [0.22, h - 0.26, -0.05], [0.44, h - 0.1, -0.14]], 0.007, K, N); c.tube([[-0.05, h - 0.1, 0.01], [-0.24, h - 0.24, -0.02], [-0.5, h - 0.06, -0.08]], 0.007, K, N); c.tube([[0.03, h - 0.12, 0], [0.035, 1.4, 0.03], [0.05, 0.75, 0.02]], 0.007, K, N);
const panel = (x, y, z, s, t) => { c.quad([[x - s, y, z - t], [x + s, y, z - t], [x + s, y - 0.2, z + t], [x - s, y - 0.2, z + t]], K, { light: 0.9 }); c.quad([[x - s + 0.03, y - 0.035, z - t - 0.012], [x + s - 0.03, y - 0.035, z - t - 0.012], [x + s - 0.03, y - 0.185, z + t - 0.03], [x - s + 0.03, y - 0.185, z + t - 0.03]], 'steel_brushed', { light: 0.75 }); for (const e of [-s, s]) c.quad([[x + e, y, z - t], [x + e * 1.35, y + 0.05, z - t - 0.12], [x + e * 1.35, y - 0.13, z + t - 0.14], [x + e, y - 0.2, z + t]], K, { light: 0.7 }); c.tube([[x, y, z], [x, y + 0.12, z + 0.05]], 0.012, K, N); };
panel(-0.36, 1.98, -0.16, 0.17, 0.1); panel(-0.1, 1.66, -0.2, 0.15, 0.09); c.box([0.7, 1.64, -0.32], [0.86, 1.78, -0.16], K, NC); c.box([0.74, 1.67, -0.42], [0.82, 1.75, -0.32], 'metal', NC); c.box([0.76, 1.69, -0.424], [0.8, 1.73, -0.42], 'fabric_blue', NC);
c.solid([-0.08, 0, -0.08], [0.08, h, 0.08]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('linen_shelf', { category: 'laundry', settings: [
{ key: 'n', label: 'Shelves', min: 2, max: 7, step: 1, default: 5 },
{ key: 'frame', label: 'Frame', kind: 'texture', default: 'trim_white' },
] }, (c, p) => {
const w = p.w || 1.4, d = p.d || 0.42, h = p.h || 2.05, n = p.n || 5, t = p.frame || 'trim_white', step = (h - 0.1) / n, bays = Math.max(1, Math.round(w / 0.7));
c.box([-w / 2, 0, d / 2 - 0.02], [w / 2, h, d / 2], t, NC);
for (let k = 0; k <= bays; k++) { const x = -w / 2 + (w - 0.03) * k / bays; c.box([x, 0, -d / 2], [x + 0.03, h, d / 2], t, NC); }
for (let i = 0; i <= n; i++) c.box([-w / 2, 0.06 + i * step, -d / 2 + 0.005], [w / 2, 0.09 + i * step, d / 2], t, NC);
const B = (w - 0.03) / bays;
for (let i = 0; i < n; i++) for (let k = 0; k < bays; k++) {
const x0 = -w / 2 + 0.06 + B * k, x1 = x0 + B - 0.09, y = 0.09 + i * step, H = step - 0.03, o = { fit: { front: true }, collide: false };
if (i < 2) { c.box([x0, y, -d / 2 + 0.03], [x1, y + H * 0.72, d / 2 - 0.05], { all: 'laundry_wicker' }, o); if ((i + k) % 2) c.box([x0 + 0.03, y + H * 0.66, -d / 2 + 0.06], [x1 - 0.03, y + H * 0.84, d / 2 - 0.08], 'laundry_clothes', NC); }
else if ((i * 2 + k) % 3 === 0) { const m = (x0 + x1) / 2; c.box([x0, y, -d / 2 + 0.05], [m - 0.02, y + H * 0.8, d / 2 - 0.05], { all: 'fabric_white' }, o); c.box([m + 0.02, y, -d / 2 + 0.05], [x1, y + H * 0.55, d / 2 - 0.05], { all: 'fabric_blue' }, o); }
else c.box([x0 + 0.02, y, -d / 2 + 0.04], [x1 - 0.02, y + H * 0.82, d / 2 - 0.05], { front: 'laundry_towels', side: 'laundry_towels', top: 'fabric_white' }, o);
}
c.solid([-w / 2, 0, -d / 2], [w / 2, h, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('mini_fridge', { category: 'recreation' }, (c, p) => {
const w = p.w || 0.5, h = p.h || 0.84, x = w / 2, t = p.tex || 'laundry_enamel';
c.box([-x + 0.02, 0, -0.2], [x - 0.02, 0.04, 0.25], 'trim_black', NC); c.box([-x, 0.04, -0.2], [x, h, 0.25], t, NC); c.box([-x, 0.05, -0.255], [x, h - 0.005, -0.21], t, NC); c.box([-x + 0.01, 0.045, -0.21], [x - 0.01, h - 0.01, -0.2], 'trim_black', NC);
c.box([x - 0.06, h - 0.3, -0.285], [x - 0.035, h - 0.08, -0.255], 'metal', NC); c.box([-0.12, h - 0.22, -0.259], [-0.02, h - 0.12, -0.255], 'bin_red', NC); c.box([0.0, h - 0.27, -0.259], [0.07, h - 0.19, -0.255], 'fabric_blue', NC);
c.solid([-x, 0, -0.26], [x, h, 0.25]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, xf } = P.lib;
G.content.furniture('movie_poster', { category: 'decor', settings: [
{ key: 'film', label: 'Film', kind: 'select', options: [['hooves', 'Hooves'], ['pulp', 'Planet Pulp'], ['mile', 'Dead Mile'], ['pool', 'No Lifeguard']], default: 'hooves' },
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 0.95 },
] }, (c, p) => {
const w = p.w || 0.84, h = p.h || 1.22, y = p.y ?? 0.95, b = 0.025, x = w / 2 - b * 0.6, y0 = y + b * 0.6, y1 = y + h - b * 0.6, my = (y0 + y1) / 2, z = -0.014;
const rim = (w, y, h, b, z, t) => { for (const [x0, y0, x1, y1] of [[-w / 2, y, w / 2, y + b], [-w / 2, y + h - b, w / 2, y + h], [-w / 2, y + b, -w / 2 + b, y + h - b], [w / 2 - b, y + b, w / 2, y + h - b]]) c.box([x0, y0, -z], [x1, y1, 0], t, { collide: false, light: IN }); };
rim(w, y, h, b, 0.03, 'trim_black');
[[x, 0, my, y1], [0, -x, my, y1], [x, 0, y0, my], [0, -x, y0, my]].forEach(([l, r, lo, hi], i) => c.quad([[l, lo, z], [r, lo, z], [r, hi, z], [l, hi, z]], `poster_${p.film || 'hooves'}_${i + 1}`, { light: IN }));
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, doors } = P.lib;
G.content.furniture('mug_shelf', { category: 'kitchen', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 5, step: 0.05, default: 1.3 },
] }, (c, p) => {
const S = (a, b, t, l = 1) => c.box(a, b, t, { collide: false, light: IN * l }), y = p.y ?? 1.3, x = (p.w || 0.5) / 2, K = 'trim_black', M = ['fabric_white', 'fabric_white', 'crab_shell_a', 'fabric_white', 'fabric_blue', 'fabric_white'];
for (const s of [-1, 1]) S([s * x - 0.01, y - 0.05, -0.15], [s * x + 0.01, y + 0.62, 0], K, 1.2);
for (let i = 0; i < 3; i++) {
const q = y + i * 0.21; S([-x, q - 0.015, -0.15], [x, q, 0], 'wood_espresso', 1.1); S([-x, q + 0.05, -0.15], [x, q + 0.06, -0.142], K, 1.3);
for (let k = 0; k < 3; k++) { const m = -x + (k + 0.5) * x * 2 / 3, t = M[(i * 2 + k * 3 + i) % 6]; c.can([m, q, -0.075], 0.042, 0.1, t, { sides: 8, top: 'espresso_dark' }); S([m + 0.04, q + 0.025, -0.085], [m + 0.062, q + 0.08, -0.065], t, 0.9); }
}
for (let k = 0; k < 4; k++) { const m = -x + (k + 0.5) * x / 2; S([m - 0.004, y - 0.05, -0.09], [m + 0.004, y - 0.015, -0.082], K, 1.4); c.can([m, y - 0.15, -0.086], 0.036, 0.09, M[(k * 2 + 1) % 6], { sides: 6, top: 'fabric_white' }); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('neon_sign', { category: 'arcade', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 1.95 },
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
] }, (c, p) => {
const w = (p.w || 1.7) / 2, h = w * 0.62, y = p.y ?? 1.95, on = p.off !== true; c.box([-w, y, -0.05], [w, y + h, 0], 'trim_black', NC);
[[w, 0], [0, -w]].forEach(([l, r], i) => c.quad([[l, y, -0.056], [r, y, -0.056], [r, y + h, -0.056], [l, y + h, -0.056]], 'neon_arcade_' + (i + 1), on ? { emissive: 1 } : { light: 0.35 }));
c.tube([[w - 0.08, y, -0.02], [w - 0.06, y - 0.12, -0.012], [w - 0.09, y - 0.3, -0.012]], 0.006, 'trim_black');
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('nightstand', { category: 'bedroom' }, (c, p) => c.box([-0.25, 0, -0.2], [0.25, 0.55, 0.2], { front: 'cabinet_espresso', side: 'wood_espresso', top: 'wood_espresso' }, { fit: { front: true } }));
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('oak_bookcase', { category: 'storage', settings: [
{ key: 'n', label: 'Shelves', min: 2, max: 6, step: 1, default: 4 },
{ key: 'fill', label: 'How full', unit: '%', min: 0, max: 100, step: 5, default: 65 },
] }, (c, p) => {
const w = p.w || 1.0, d = p.d || 0.32, h = p.h || 1.6, n = p.n || 4, t = p.tex || 'home_oak', x = w / 2, z = d / 2, H = (h - 0.1) / n, f = (p.fill ?? 65) / 100;
c.box([-x, 0, z - 0.02], [x, h, z], t, NC); for (const s of [-x, x - 0.03]) c.box([s, 0, -z], [s + 0.03, h, z], t, NC);
c.box([-x, 0, -z + 0.02], [x, 0.07, z], t, NC); c.box([-x - 0.015, h - 0.03, -z - 0.015], [x + 0.015, h, z], t, NC);
for (let i = 0; i < n; i++) {
const y = 0.07 + i * H, I = w - 0.08; if (i) c.box([-x + 0.03, y - 0.02, -z + 0.01], [x - 0.03, y, z], t, NC);
const len = I * Math.min(1, f * (0.7 + 0.3 * ((i * 7 + 3) % 4))), k = i % 2 ? 1 : -1, a = k < 0 ? -I / 2 : I / 2 - len, hb = Math.min(H - 0.05, 0.27);
if (len > 0.08) c.box([a, y, -z + 0.05], [a + len, y + hb, z - 0.03], { all: 'home_books', top: 'fabric_white' }, { fit: { front: [Math.max(1, Math.round(len / 0.36)), 1] }, collide: false });
const free = I - len, m = k < 0 ? I / 2 - free / 2 : -I / 2 + free / 2;
if (free > 0.2 && f > 0) { if (i % 3 === 0) c.box([m - 0.07, y, -0.04], [m + 0.07, y + 0.18, -0.02], { all: 'wood_espresso', front: 'home_art_wedding' }, { fit: { front: true }, collide: false }); else if (i % 3 === 1) { c.box([m - 0.05, y, -0.06], [m + 0.05, y + 0.12, 0.04], 'fabric_blue', NC); c.box([m - 0.03, y + 0.12, -0.04], [m + 0.03, y + 0.16, 0.02], 'fabric_blue', NC); } else c.box([m - 0.09, y, -0.1], [m + 0.09, y + 0.09, 0.08], 'laundry_wicker', NC); }
}
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('oak_dresser', { category: 'bedroom', settings: [
{ key: 'rows', label: 'Rows of drawers', min: 1, max: 6, step: 1, default: 3 },
{ key: 'cols', label: 'Drawers across', min: 1, max: 4, step: 1, default: 2 },
{ key: 'mirror', label: 'Mirror', kind: 'bool', default: false },
{ key: 'front', label: 'Drawer fronts', kind: 'texture', default: 'home_drawer' },
{ key: 'decor', label: 'Things on top', kind: 'bool', default: true },
] }, (c, p) => {
const w = p.w || 1.4, d = p.d || 0.48, h = p.h || 0.86, R = p.rows || 3, C = p.cols || 2, t = p.tex || 'home_oak', z = -d / 2;
c.box([-w / 2 + 0.02, 0, z + 0.04], [w / 2 - 0.02, 0.08, d / 2], t, NC);
c.box([-w / 2, 0.08, z], [w / 2, h - 0.03, d / 2], t, NC);
c.box([-w / 2 - 0.02, h - 0.03, z - 0.025], [w / 2 + 0.02, h, d / 2], t, NC);
const H = (h - 0.13) / R, B = (w - 0.02) / C;
for (let r = 0; r < R; r++) for (let k = 0; k < C; k++) c.box([-w / 2 + 0.02 + k * B, 0.1 + r * H, z - 0.018], [-w / 2 + k * B + B, 0.08 + r * H + H, z], { all: t, front: p.front || 'home_drawer' }, { fit: { front: true }, collide: false });
if (p.mirror) {
const m = w * 0.36, y = h + 0.06;
c.box([-m - 0.05, h, d / 2 - 0.06], [m + 0.05, y + 0.86, d / 2 - 0.015], t, NC);
c.box([-m, y, d / 2 - 0.066], [m, y + 0.81, d / 2 - 0.055], { all: t, front: 'mirror' }, { fit: { front: true }, collide: false });
}
if (p.decor !== false) {
c.box([w * 0.28, h, -0.08], [w * 0.28 + 0.2, h + 0.1, 0.06], 'wood_espresso', NC); c.box([w * 0.28 + 0.085, h + 0.05, -0.088], [w * 0.28 + 0.115, h + 0.075, -0.08], 'home_curtain', NC);
c.box([-w * 0.4, h, 0.03], [-w * 0.4 + 0.15, h + 0.19, 0.05], { all: 'wood_espresso', front: 'home_art_wedding' }, { fit: { front: true }, collide: false });
c.box([-w * 0.12, h, -0.12], [-w * 0.12 + 0.13, h + 0.02, -0.02], 'laundry_enamel', NC);
}
c.solid([-w / 2 - 0.02, 0, z - 0.03], [w / 2 + 0.02, h, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('office_chair', { category: 'seating' }, (c, p) => {
c.box([-0.3, 0.03, -0.03], [0.3, 0.07, 0.03], 'trim_black', NC); c.box([-0.03, 0.03, -0.3], [0.03, 0.07, 0.3], 'trim_black', NC);
c.box([-0.03, 0.07, -0.03], [0.03, 0.45, 0.03], 'metal', NC);
const up = p.tex || 'fabric_leather';
c.box([-0.25, 0.45, -0.24], [0.25, 0.53, 0.24], up, NC);
c.box([-0.22, 0.6, 0.2], [0.22, 1.08, 0.26], up, NC);
c.box([-0.03, 0.5, 0.2], [0.03, 0.62, 0.24], 'metal', NC);
for (const x of [-0.27, 0.24]) { c.box([x, 0.53, 0.0], [x + 0.03, 0.72, 0.04], 'trim_black', NC); c.box([x - 0.01, 0.72, -0.12], [x + 0.04, 0.75, 0.12], 'trim_black', NC); }
c.solid([-0.17, 0, -0.17], [0.17, 1.05, 0.2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('office_printer', { category: 'office' }, (c, p) => {
const K = 'trim_black', x = 0.42, t = 0.72; for (const X of [-x, -0.015, x - 0.03]) c.box([X, 0, -0.2], [X + 0.03, t, 0.2], K, NC); for (const y of [0, 0.345, t - 0.03]) c.box([-x, y, -0.198], [x, y + 0.03, 0.198], K, NC); c.box([-x, 0, 0.18], [x, t, 0.199], K, NC); c.solid([-x, 0, -0.2], [x, 1.05, 0.2]);
for (const [a, y, T, h] of [[-0.36, 0.375, 'fabric_white', 0.16], [0.06, 0.375, 'home_books', 0.24], [-0.36, 0.03, 'home_cardboard', 0.24], [0.06, 0.03, 'fabric_white', 0.12]]) c.box([a, y, -0.15], [a + 0.29, y + h, 0.16], T, { collide: false, light: IN * 0.8 });
c.box([-0.3, t, -0.19], [0.22, t + 0.2, 0.18], 'trim_white', NC); c.box([-0.26, t + 0.2, -0.15], [0.18, t + 0.29, 0.16], 'trim_white', { collide: false, light: IN * 1.08 }); c.box([-0.22, t + 0.07, -0.196], [0.14, t + 0.12, -0.19], K, NC); c.box([0.06, t + 0.205, -0.16], [0.17, t + 0.25, -0.15], 'fabric_blue', { collide: false, emissive: 0.7 });
c.box([-0.2, t + 0.29, -0.08], [0.1, t + 0.33, 0.12], 'gym_yellow', NC); c.box([0.27, t, -0.12], [0.4, t + 0.16, 0.02], K, NC);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('orb_pendant', { category: 'lighting', settings: [
{ key: 'drop', label: 'Hangs down', unit: 'm', min: 0.1, max: 3, step: 0.05, default: 0.75 },
{ key: 'r', label: 'Radius', unit: 'm', min: 0.1, max: 1, step: 0.05, default: 0.32 },
{ key: 'y', label: 'Ceiling height', unit: 'm above the floor', min: 1.8, max: 8, step: 0.05, default: 2.7 },
] }, (c, p) => {
const yc = p.y || 2.7, r = p.r || 0.32, cy = yc - (p.drop || 0.75), NC3 = { collide: false };
c.box([-0.01, cy + r, -0.01], [0.01, yc, 0.01], 'trim_black', NC3);
const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2; pts.push([Math.cos(a) * r, cy, Math.sin(a) * r]); }
c.tube(pts, 0.012, 'trim_black');
for (let k = 0; k < 4; k++) {
const b = k / 4 * Math.PI, m = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2; m.push([Math.cos(a) * r * Math.cos(b), cy + Math.sin(a) * r, Math.cos(a) * r * Math.sin(b)]); }
c.tube(m, 0.01, 'trim_black');
}
c.box([-0.05, cy - 0.06, -0.05], [0.05, cy + 0.06, 0.05], 'fabric_white', { collide: false, emissive: true });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('ottoman', { category: 'living' }, (c, p) => { const w = p.w || 1.1, d = p.d || 0.8; c.box([-w / 2, 0, -d / 2], [w / 2, 0.42, d / 2], p.tex || 'fabric_leather'); });
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('outdoor_sofa', { category: 'outdoor' }, (c, p) => {
const w = p.w || 2.0;
c.box([-w / 2, 0, -0.45], [w / 2, 0.3, 0.45], 'trim_black', { light: 1 });
c.box([-w / 2 + 0.08, 0.3, -0.42], [w / 2 - 0.08, 0.45, 0.3], 'fabric_grey', { light: 1 });
c.box([-w / 2, 0.3, 0.3], [w / 2, 0.85, 0.45], 'fabric_grey', { light: 1 });
c.box([-w / 2, 0.3, -0.45], [-w / 2 + 0.08, 0.6, 0.3], 'trim_black', { light: 1 });
c.box([w / 2 - 0.08, 0.3, -0.45], [w / 2, 0.6, 0.3], 'trim_black', { light: 1 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('paddling_pool', { category: 'outdoor', settings: [
{ key: 'r', label: 'Radius', unit: 'm', min: 0.3, max: 2, step: 0.05, default: 0.75 },
] }, (c, p) => {
const r = p.r || 0.75, h = 0.27, N = 14, B = 'pool_blue', at = (q, y, k) => { const a = k / N * Math.PI * 2; return [Math.cos(a) * q, y, Math.sin(a) * q]; };
for (let k = 0; k < N; k++) {
const l = 0.82 + 0.2 * Math.cos(k / N * Math.PI * 2 + 2.4);
c.quad([at(r * 0.92, 0, k), at(r * 0.92, 0, k + 1), at(r, h, k + 1), at(r, h, k)], B, { light: l }); c.quad([at(r, h, k), at(r, h, k + 1), at(r * 0.93, h, k + 1), at(r * 0.93, h, k)], B, { light: 1.35 });
c.quad([at(r * 0.93, h, k), at(r * 0.93, h, k + 1), at(r * 0.87, 0.03, k + 1), at(r * 0.87, 0.03, k)], B, { light: l * 0.85 });
const uv = (v) => [v[0] / r / 2 + 0.5, v[2] / r / 2 + 0.5], a = at(r * 0.9, 0.12, k), b = at(r * 0.9, 0.12, k + 1), o = [0, 0.12, 0]; c.quad([a, b, o, o], 'water', { light: 0.95, uv: [uv(a), uv(b), uv(o), uv(o)] });
}
for (const [z0, z1, x] of [[-r, -r + 0.06, r * 0.6], [r - 0.06, r, r * 0.6]]) c.solid([-x, 0, z0], [x, 0.2, z1]); for (const [x0, x1, z] of [[-r, -r + 0.06, r * 0.6], [r - 0.06, r, r * 0.6]]) c.solid([x0, 0, -z], [x1, 0.2, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('painting', { category: 'decor', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 1.3 },
] }, (c, p) => {
const w = p.w || 1.2, h = p.h || 0.9, y = p.y || 1.3;
c.box([-w / 2, y, -0.02], [w / 2, y + h, 0.02], { front: 'painting', side: 'trim_black' }, { fit: { front: true }, collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('pantry', { category: 'kitchen' }, (c, p) => {
const w = p.w || 1.2;
c.box([-w / 2, 0, -0.3], [w / 2, 2.4, 0.3], { front: 'cabinet_white', side: 'trim_white' }, { fit: { front: [Math.round(w / 0.6), 2] } });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('path_light', { category: 'outdoor', settings: [
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
] }, (c, p) => {
const h = p.h || 0.42, K = 'trim_black'; c.box([-0.014, -0.1, -0.014], [0.014, h, 0.014], K, NC); c.box([-0.035, h - 0.05, -0.035], [0.035, h, 0.035], p.off ? 'fabric_white' : 'path_glow', { collide: false, emissive: p.off ? 0 : 1.45 }); c.can([0, h, 0], 0.09, 0.03, K, { sides: 6, top: K });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('patio_chair', { category: 'outdoor' }, (c, p) => {
legs(c, 0.2, 0.45, 0.02, 'trim_black');
c.box([-0.23, 0.43, -0.23], [0.23, 0.47, 0.23], 'trim_black', NC);
c.box([-0.23, 0.47, 0.2], [0.23, 1.0, 0.23], { front: 'fence_iron', back: 'fence_iron', side: 'trim_black', top: 'trim_black' }, Object.assign({ fit: { front: [2, 1], back: [2, 1] } }, NC));
c.box([-0.24, 0.98, 0.19], [0.24, 1.03, 0.24], 'trim_black', NC);
for (const x of [-0.24, 0.21]) c.box([x, 0.62, -0.2], [x + 0.03, 0.66, 0.22], 'trim_black', NC);
c.solid([-0.16, 0, -0.16], [0.16, 1.0, 0.2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('patio_table', { category: 'outdoor', settings: [
{ key: 'r', label: 'Radius', unit: 'm', min: 0.2, max: 2, step: 0.05, default: 0.55 },
] }, (c, p) => {
const r = p.r || 0.55;
c.box([-r, 0.72, -r], [r, 0.75, r], 'trim_black', { light: 1 });
c.box([-0.05, 0, -0.05], [0.05, 0.72, 0.05], 'trim_black', { light: 1, walkable: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('pc_desk', { category: 'office', settings: [
{ key: 'monitors', label: 'Monitors', min: 0, max: 3, step: 1, default: 2 },
] }, (c, p) => {
const w = p.w || 1.5, x = w / 2, K = 'trim_black', t = 0.74; c.box([-x, t - 0.035, -0.36], [x, t, 0.36], 'wall_dark', { collide: false, light: IN * 0.8 }); for (const X of [-x + 0.02, x - 0.06]) for (const Z of [-0.34, 0.3]) c.box([X, 0, Z], [X + 0.04, t - 0.035, Z + 0.04], K, NC); c.solid([-x, 0, -0.36], [x, t, 0.36]);
const n = p.monitors ?? 2; for (let i = 0; i < n; i++) { const X = (i - (n - 1) / 2) * 0.62; c.box([X - 0.29, t + 0.16, 0.12], [X + 0.29, t + 0.52, 0.145], K, NC); c.box([X - 0.275, t + 0.175, 0.112], [X + 0.275, t + 0.505, 0.118], { all: K, front: 'pc_screen' }, { fit: { front: true }, collide: false, emissive: true }); c.box([X - 0.03, t, 0.15], [X + 0.03, t + 0.3, 0.18], K, NC); c.box([X - 0.11, t, 0.06], [X + 0.11, t + 0.015, 0.24], K, NC); }
c.box([-0.24, t, -0.22], [0.2, t + 0.02, -0.08], 'wall_dark', { collide: false, light: IN * 1.3 }); c.box([0.27, t, -0.2], [0.33, t + 0.025, -0.1], K, NC); c.box([x - 0.16, t, -0.2], [x - 0.08, t + 0.13, -0.12], 'trim_white', NC); c.box([-x + 0.06, t, -0.24], [-x + 0.28, t + 0.02, -0.06], 'fabric_white', NC);
c.box([x - 0.32, 0.02, -0.12], [x - 0.1, 0.48, 0.3], K, NC); c.box([x - 0.29, 0.06, -0.126], [x - 0.13, 0.44, -0.12], 'fabric_blue', { collide: false, emissive: 0.55 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('pegboard', { category: 'garage', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 3, step: 0.05, default: 1.05 },
] }, (c, p) => {
const w = p.w || 1.2, h = p.h || 0.8, y = p.y ?? 1.05;
c.box([-w / 2, y, -0.015], [w / 2, y + h, 0.02], { all: 'butcher_block', front: 'garage_pegboard' }, { fit: { front: [Math.max(1, Math.round(w / h / 1.2)), 1] }, collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('pergola', { category: 'outdoor' }, (c, p) => {
const w = p.w || 6, d = p.d || 5, h = p.h || 2.6;
const post = (x, z) => c.box([x - 0.1, 0, z - 0.1], [x + 0.1, h, z + 0.1], 'trim_white', { light: 1, walkable: false });
for (const sx of [-1, 1]) for (const sz of [-1, 1]) post(sx * (w / 2 - 0.3), sz * (d / 2 - 0.3));
for (const sz of [-1, 1]) c.box([-w / 2, h, sz * (d / 2 - 0.3) - 0.08], [w / 2, h + 0.25, sz * (d / 2 - 0.3) + 0.08], 'trim_white', { light: 1, collide: false });
for (let i = 0; i <= Math.round(w / 0.5); i++) {
const x = -w / 2 + 0.15 + i * ((w - 0.3) / Math.round(w / 0.5));
c.box([x - 0.04, h + 0.25, -d / 2 - 0.2], [x + 0.04, h + 0.45, d / 2 + 0.2], 'trim_white', { light: 1, collide: false });
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('plank_wall', { category: 'decor' }, (c, p) => {
const w = p.w || 2, h = p.h || 2.7; c.box([-w / 2, 0, -0.03], [w / 2, h, 0], 'plank_wall', Object.assign({ omit: ['back', 'top', 'bottom'] }, NC));
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('plush_bin', { category: 'recreation' }, (c, p) => {
c.box([-0.4, 0, -0.28], [0.4, 0.42, 0.28], { top: 'plush_pile', side: 'concrete' }, { fit: { top: true } });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('pod_machine', { category: 'kitchen', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 0.9 },
] }, (c, p) => {
const y = p.y || 0.9;
c.box([-0.13, y, -0.18], [0.13, y + 0.32, 0.17], { front: 'pod_machine', side: 'trim_black', top: 'trim_black' }, { fit: { front: true }, collide: false });
c.box([0.25, y, -0.1], [0.45, y + 0.22, 0.1], { side: 'coffee_bag', top: 'metal' }, { fit: { front: true, back: true, left: true, right: true }, collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('pool_floats', { category: 'outdoor' }, (c, p) => {
const N = 12, blob = (x, y, z, rx, h, rz, t, l) => { const P = (q, Y, k) => { const a = k / N * 6.2832, m = 1 + 0.07 * Math.sin(k * 2.3); return [x + Math.cos(a) * rx * q * m, Y, z + Math.sin(a) * rz * q * m]; }; for (let k = 0; k < N; k++) { const s = l * (0.72 + 0.2 * Math.cos(k / N * 6.28 + 2.3)); c.quad([P(0.9, y, k + 1), P(0.9, y, k), P(1, y + h * 0.5, k), P(1, y + h * 0.5, k + 1)], t, { light: s * 0.85 }); c.quad([P(1, y + h * 0.5, k + 1), P(1, y + h * 0.5, k), P(0.72, y + h, k), P(0.72, y + h, k + 1)], t, { light: s * 1.1 }); const o = [x, y + h * 0.92, z]; c.quad([P(0.72, y + h, k + 1), P(0.72, y + h, k), o, o], t, { light: l * 1.08 }); } };
blob(0.1, 0, 0, 0.72, 0.26, 0.5, 'pool_blue', 0.95); blob(0.45, 0.2, -0.12, 0.42, 0.2, 0.26, 'fabric_white', 0.95); blob(0.3, 0.24, 0.2, 0.5, 0.17, 0.2, 'fabric_blue', 1);
const r = 0.5, T = (a, q, y) => { const X = Math.cos(a) * q, Z = Math.sin(a) * q, t = 0.42; return [-0.32 + X * Math.cos(t) - y * Math.sin(t) * 0.6, 0.5 + X * Math.sin(t) + y * Math.cos(t), Z]; };
for (let k = 0; k < 14; k++) { const a = k / 14 * 6.2832, b = (k + 1) / 14 * 6.2832, l = 0.8 + 0.2 * Math.cos(a + 2.4); c.quad([T(b, r * 0.9, 0), T(a, r * 0.9, 0), T(a, r, 0.17), T(b, r, 0.17)], 'pool_blue', { light: l }); c.quad([T(a, r * 0.98, 0.17), T(b, r * 0.98, 0.17), T(b, r * 0.86, 0.02), T(a, r * 0.86, 0.02)], 'pool_blue', { light: l * 0.8 }); const o = T(0, 0, 0.02); c.quad([T(a, r * 0.86, 0.02), T(b, r * 0.86, 0.02), o, o], 'pool_blue', { light: 0.98 }); }
c.solid([-0.75, 0, -0.45], [0.8, 0.5, 0.45]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('pool_gear', { category: 'recreation' }, (c, p) => {
c.box([-0.17, 0, -0.13], [0.17, 0.42, 0.17], 'laundry_wicker', NC);
[['garage_orange', -0.09, 0.02, 1.35], ['agility_blue', 0.03, 0.08, 1.45], ['utility_green', 0.1, -0.03, 1.25]].forEach(([t, x, z, h], i) => c.tube([[x, 0.3, z], [x * 1.6, h, z + 0.06 + 0.02 * i]], 0.035, t));
const ring = (x, y, z, r, l, t) => { const g = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, v = Math.sin(a) * r; g.push([x + Math.cos(a) * r, y + v, z + v * l]); } c.tube(g, 0.085, t); };
ring(0.52, 0.36, 0.02, 0.27, 0.28, 'bin_red'); ring(0.5, 0.35, -0.18, 0.26, 0.28, 'fabric_white');
c.solid([-0.17, 0, -0.13], [0.17, 0.42, 0.17]); c.solid([0.17, 0, -0.32], [0.86, 0.6, 0.17]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('pool_rail', { category: 'outdoor' }, (c, p) => {
const pts = [[0, 0, -0.5], [0, 0.72, -0.5]]; for (let i = 1; i <= 7; i++) { const a = Math.PI * (1 - i / 7 * 0.78); pts.push([0, 0.72 + Math.sin(a) * 0.25, -0.25 + Math.cos(a) * 0.25]); }
pts.push([0, 0.4, 0.42], [0, -0.45, 0.72]);
c.tube(pts, 0.027, 'metal', { light: 1 });
c.tube([[0, 0.002, -0.58], [0, 0.002, -0.42]], 0.06, 'metal', { light: 1 });
c.solid([-0.05, 0, -0.55], [0.05, 1.0, -0.4]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('pool_slide', { category: 'outdoor' }, (c, p) => {
const T = 'wall_dark', L1 = { light: 1, collide: false };
c.box([-0.45, 0, -0.45], [0.45, 1.65, 0.45], { side: T, top: 'stone_slab' }, L1);
for (let y = 0.3; y < 1.6; y += 0.3) c.box([0.45, y, -0.3], [0.5, y + 0.04, 0.3], 'stainless', L1);
for (const z of [-0.3, 0.3]) c.box([0.45, 0, z - 0.02], [0.5, 1.9, z + 0.02], 'stainless', L1);
const path = [[0, 1.65, 0], [-0.5, 1.42, 0.3], [-0.9, 1.05, 0.45], [-1.3, 0.62, 0.35], [-1.65, 0.28, 0.15]];
for (let i = 0; i + 1 < path.length; i++) {
const a = path[i], b = path[i + 1], dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1, rx = -dz / l * 0.32, rz = dx / l * 0.32;
const P = (q, s, h) => [q[0] + rx * s, q[1] + h, q[2] + rz * s];
c.quad([P(a, -1, 0), P(b, -1, 0), P(b, 1, 0), P(a, 1, 0)], T);
for (const sd of [-1, 1]) c.quad([P(a, sd, 0), P(b, sd, 0), P(b, sd, 0.22), P(a, sd, 0.22)], T);
}
c.solid([-0.5, 0, -0.5], [0.5, 1.9, 0.5]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('pool_table', { category: 'recreation' }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const w = 1.42 / 2, l = 2.6 / 2, W = 'pool_wood', K = 'pool_cloth';
for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x = sx * (w - 0.17), z = sz * (l - 0.24); S([x - 0.1, 0.42, z - 0.1], [x + 0.1, 0.6, z + 0.1], W); c.can([x, 0.1, z], 0.075, 0.34, W, { sides: 8, light: IN * 0.9 }); c.can([x, 0.3, z], 0.095, 0.06, W, { sides: 8, light: IN * 1.1 }); S([x - 0.09, 0, z - 0.09], [x + 0.09, 0.11, z + 0.09], W, 1.05); }
S([-w + 0.09, 0.5, -l + 0.09], [w - 0.09, 0.7, l - 0.09], W, 0.95); S([-w + 0.05, 0.63, -l + 0.05], [w - 0.05, 0.71, l - 0.05], W, 1.15);
c.box([-w + 0.13, 0.7, -l + 0.13], [w - 0.13, 0.765, l - 0.13], K, O(1.08));
for (const s of [-1, 1]) { const a = Math.min(s * (w - 0.13), s * w), b = Math.max(s * (w - 0.13), s * w), e = Math.min(s * (l - 0.13), s * l), f = Math.max(s * (l - 0.13), s * l);
S([a, 0.7, -l], [b, 0.815, l], W, 1.2); S([-w, 0.7, e], [w, 0.814, f], W, 1.15);
const q = s * (w - 0.155), r = s * (l - 0.155); for (const g of [-1, 1]) S([q - 0.025, 0.76, g > 0 ? 0.09 : -l + 0.23], [q + 0.025, 0.805, g > 0 ? l - 0.23 : -0.09], K, 0.9); S([-w + 0.23, 0.76, r - 0.025], [w - 0.23, 0.805, r + 0.025], K, 0.85);
for (let k = 1; k < 8; k++) if (k !== 4) S([s * (w - 0.06) - 0.008, 0.815, -l + 0.13 + k * (2 * l - 0.26) / 8 - 0.008], [s * (w - 0.06) + 0.008, 0.819, -l + 0.13 + k * (2 * l - 0.26) / 8 + 0.008], 'fabric_white'); }
for (const [x, z] of [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]) { const X = x * (w - 0.125), Z = z * (l - 0.125); c.can([X, 0.72, Z], 0.062, 0.1, 'trim_black', { sides: 8, top: 'espresso_dark', light: IN * 0.7 }); S([X - 0.05, 0.56, Z - 0.05], [X + 0.05, 0.72, Z + 0.05], 'trim_black', 0.8); }
c.solid([-w, 0, -l], [w, 0.82, l]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('popcorn_machine', { category: 'arcade' }, (c, p) => {
c.box([-0.28, 0, -0.28], [0.28, 0.82, 0.28], { side: 'bin_red', top: 'metal' }, { fit: { front: true, back: true, left: true, right: true } });
c.box([-0.26, 0.82, -0.26], [0.26, 1.45, 0.26], { front: 'popcorn_glass', back: 'popcorn_glass', left: 'popcorn_glass', right: 'popcorn_glass', top: 'bin_red', bottom: 'metal' }, { fit: { front: true, back: true, left: true, right: true }, emissive: true });
c.box([-0.3, 1.45, -0.3], [0.3, 1.56, 0.3], 'bin_red');
c.box([-0.1, 1.56, -0.1], [0.1, 1.66, 0.1], 'metal', { collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('post', { category: 'building' }, (c, p) => {
const s = p.s || 0.12, h = p.h || 0.55;
c.box([-s, 0, -s], [s, h, s], 'trim_black', { light: 1 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('post_trim', { category: 'outdoor', settings: [
{ key: 's', label: 'Post width', unit: 'm', min: 0.1, max: 0.6, step: 0.01, default: 0.22 },
{ key: 'h', label: 'Post height', unit: 'm', min: 1, max: 5, step: 0.05, default: 2.7 },
] }, (c, p) => {
const s = (p.s || 0.22) / 2, h = p.h || 2.7; for (const [y0, y1, o] of [[0, 0.16, 0.035], [0.16, 0.19, 0.018], [h - 0.2, h - 0.03, 0.03], [h - 0.24, h - 0.2, 0.015]]) c.box([-s - o, y0, -s - o], [s + o, y1, s + o], 'trim_white', { collide: false, light: 1 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('printer_bench', { category: 'office', settings: [
{ key: 'n', label: 'Printers', min: 1, max: 6, step: 1, default: 3 },
] }, (c, p) => {
const w = p.w || 2, x = w / 2, K = 'trim_black', t = 0.72, n = p.n ?? 3, W = w / n; for (const y of [0.1, 0.4, t - 0.03]) c.box([-x, y, -0.24], [x, y + 0.03, 0.24], 'wall_dark', { collide: false, light: IN * 0.8 }); for (const X of [-x, -0.02, x - 0.04]) for (const Z of [-0.24, 0.2]) c.box([X, 0, Z], [X + 0.04, t - 0.03, Z + 0.04], K, NC); c.solid([-x, 0, -0.24], [x, t + 0.5, 0.24]);
for (let i = 0; i < n; i++) { const a = -x + W * i + 0.05, b = a + W - 0.1, h = i % 2 ? 0.44 : 0.5; c.box([a, t, -0.2], [b, t + h, 0.2], K, NC); c.box([a + 0.02, t + 0.03, -0.207], [b - 0.02, t + h - 0.03, -0.202], { all: K, front: 'printer_front' }, { fit: { front: true }, collide: false, emissive: 0.8 }); c.can([(a + b) / 2, t + h, 0.03], 0.09, 0.07, ['garage_orange', 'fabric_white', 'gym_teal'][i % 3], { sides: 8, top: K }); }
for (let i = 0; i < 6; i++) { const X = -x + 0.12 + i * (w - 0.24) / 5.4, T = ['home_cardboard', 'fabric_white', 'gym_teal', 'fabric_white', 'bin_red', 'home_cardboard'][i]; c.box([X, 0.43, -0.16], [X + 0.2, 0.43 + 0.1 + (i % 3) * 0.05, 0.14], T, { collide: false, light: IN * 0.8 }); c.box([X, 0.13, -0.18], [X + 0.24, 0.13 + 0.12 + ((i + 1) % 3) * 0.04, 0.14], i % 2 ? 'fabric_white' : 'home_cardboard', { collide: false, light: IN * 0.7 }); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, xf } = P.lib;
G.content.furniture('projector', { category: 'living', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0.5, max: 6, step: 0.05, default: 2.15 },
{ key: 'ceil', label: 'Ceiling', unit: 'm above the floor', min: 1, max: 8, step: 0.05, default: 2.7 },
] }, (c, p) => {
const y = p.y ?? 2.15, top = Math.max(y + 0.16, p.ceil ?? 2.7), S = (a, b, t, o) => c.box(a, b, t, Object.assign({ collide: false, light: IN * 1.1 }, o)), LX = 0.08, LY = y + 0.07, LZ = -0.215;
S([-0.2, y, -0.15], [0.2, y + 0.13, 0.15], { all: 'trim_white', back: 'trim_black' });
for (let k = 0; k < 4; k++) S([-0.17 + k * 0.035, y + 0.03, -0.16], [-0.152 + k * 0.035, y + 0.1, -0.15], 'trim_black');
S([-0.02, y + 0.13, -0.02], [0.02, top - 0.02, 0.02], 'steel_brushed'); S([-0.09, top - 0.02, -0.09], [0.09, top, 0.09], 'trim_white');
let hit = null; const inv = (4 - c.rot) % 4;
for (const q of G.data.props || []) {
if (q.type !== 'projector_screen' || q.off || !q.at) continue; const [x, z] = xf(inv, q.at[0] - c.o[0], q.at[2] - c.o[2]), h = (q.w || 3.2) / 2;
if (z < -0.6 && z > -9 && Math.abs(x) < h && Math.abs((q.at[1] ?? 0) - c.o[1]) < 1 && (!hit || z > hit.z)) hit = { x, z: z + 0.06, h: h - 0.04, y0: (q.at[1] ?? 0) - c.o[1] + (q.y ?? 0.6) + 0.04, y1: (q.at[1] ?? 0) - c.o[1] + (q.y ?? 0.6) + h * 9 / 8 - 0.04 };
}
S([LX - 0.05, LY - 0.05, LZ], [LX + 0.05, LY + 0.05, -0.15], 'trim_black', { omit: ['front'] });
c.quad([[LX + 0.05, LY - 0.05, LZ], [LX - 0.05, LY - 0.05, LZ], [LX - 0.05, LY + 0.05, LZ], [LX + 0.05, LY + 0.05, LZ]], 'projector_lens', hit ? { emissive: 1.3 } : { light: IN * 0.7 });
if (hit && G.tvs && G.tvs.ready) {
const r = 0.03, n = [[LX + r, LY - r], [LX - r, LY - r], [LX - r, LY + r], [LX + r, LY + r]], f = [[hit.x + hit.h, hit.y0], [hit.x - hit.h, hit.y0], [hit.x - hit.h, hit.y1], [hit.x + hit.h, hit.y1]];
for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; c.quad([[...n[k], LZ], [...n[j], LZ], [...f[j], hit.z], [...f[k], hit.z]], 'projector_beam', { trans: true, emissive: 1 }); }
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, xf } = P.lib;
G.content.furniture('projector_screen', { category: 'living', settings: [
{ key: 'w', label: 'Width', unit: 'm', min: 1, max: 6, step: 0.1, default: 3.2 },
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 0.6 },
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
] }, (c, p) => {
const w = p.w || 3.2, h = w * 9 / 16, y = p.y ?? 0.6, b = 0.05, e = 0.04, z = -0.05, O = { collide: false, light: IN };
const pic = p.off ? 'fabric_white' : G.tvs ? G.tvs.screen([c.o[0], c.o[1] + y + h / 2, c.o[2]], w / 2) : 'tv';
for (const [x0, y0, x1, y1] of [[-w / 2, y, w / 2, y + b], [-w / 2, y + h - b, w / 2, y + h], [-w / 2, y + b, -w / 2 + b, y + h - b], [w / 2 - b, y + b, w / 2, y + h - b]]) c.box([x0, y0, z - 0.012], [x1, y1, z + 0.01], 'trim_black', O);
c.quad([[w / 2 - e, y + e, z], [-w / 2 + e, y + e, z], [-w / 2 + e, y + h - e, z], [w / 2 - e, y + h - e, z]], pic, p.off ? { light: IN } : { emissive: 0.9 });
c.box([-w / 2 - 0.03, y - 0.035, z - 0.02], [w / 2 + 0.03, y, z + 0.015], 'trim_black', O);
c.box([-w / 2 - 0.08, y + h, -0.12], [w / 2 + 0.08, y + h + 0.11, 0], 'trim_white', O);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('push_mower', { category: 'garage' }, (c, p) => {
const wheel = (x, y, z, r, hw) => { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 6, h = r * Math.cos(a), v = r * Math.sin(a) || r * 0.26; c.box([x - hw, y - v, z - h], [x + hw, y + v, z + h], 'home_rubber', NC); } c.box([x - hw - 0.006, y - r * 0.4, z - r * 0.4], [x + hw + 0.006, y + r * 0.4, z + r * 0.4], 'fabric_white', NC); };
c.box([-0.25, 0.1, -0.4], [0.25, 0.24, 0.3], 'bin_red', NC); c.box([-0.2, 0.24, -0.34], [0.2, 0.28, 0.24], 'bin_red', NC); c.box([-0.13, 0.28, -0.24], [0.13, 0.42, 0.1], 'trim_black', NC); c.box([-0.09, 0.42, -0.2], [0.09, 0.46, 0.06], 'metal', NC); c.box([0.13, 0.3, -0.14], [0.19, 0.38, 0.02], 'metal', NC);
for (const s of [-1, 1]) { wheel(s * 0.28, 0.11, -0.32, 0.11, 0.03); wheel(s * 0.28, 0.13, 0.26, 0.13, 0.03); c.tube([[s * 0.21, 0.2, 0.26], [s * 0.21, 0.98, 0.92]], 0.014, 'metal'); }
c.tube([[-0.21, 0.98, 0.92], [0.21, 0.98, 0.92]], 0.02, 'home_rubber'); c.tube([[-0.21, 0.62, 0.615], [0.21, 0.62, 0.615]], 0.01, 'metal');
c.box([-0.18, 0.2, 0.32], [0.18, 0.52, 0.62], 'fabric_leather', NC);
c.solid([-0.31, 0, -0.42], [0.31, 0.5, 0.62]); c.solid([-0.22, 0.5, 0.5], [0.22, 1.0, 0.94]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('quilt_bed', { category: 'bedroom', settings: [
{ key: 'l', label: 'Length', unit: 'm', min: 1.7, max: 2.4, step: 0.05, default: 2.1 },
{ key: 'wood', label: 'Frame', kind: 'texture', default: 'home_oak' },
{ key: 'blanket', label: 'Blanket at the foot', kind: 'texture', default: 'fabric_blue' },
] }, (c, p) => {
const w = p.w || 1.6, l = p.l || 2.1, q = p.tex || 'home_quilt_a', o = p.wood || 'home_oak', x = w / 2, z = l / 2;
for (const s of [-1, 1]) {
c.box([s * x - 0.045, 0, z - 0.09], [s * x + 0.045, 1.22, z], o, NC); c.box([s * x - 0.05, 1.22, z - 0.095], [s * x + 0.05, 1.27, z + 0.005], o, NC);
c.box([s * x - 0.045, 0, -z], [s * x + 0.045, 0.72, -z + 0.09], o, NC); c.box([s * x - 0.05, 0.72, -z - 0.005], [s * x + 0.05, 0.76, -z + 0.095], o, NC);
c.box([s * x - 0.02, 0.2, -z + 0.09], [s * x + 0.02, 0.36, z - 0.09], o, NC);
}
c.box([-x + 0.045, 0.3, z - 0.065], [x - 0.045, 1.08, z - 0.025], o, NC); c.box([-x + 0.045, 1.08, z - 0.075], [x - 0.045, 1.16, z - 0.015], o, NC);
c.box([-x + 0.045, 0.2, -z + 0.03], [x - 0.045, 0.6, -z + 0.06], o, NC);
c.box([-x + 0.03, 0.3, -z + 0.09], [x - 0.03, 0.58, z - 0.08], 'mattress', NC);
c.box([-x - 0.015, 0.3, -z + 0.1], [x + 0.015, 0.615, z - 0.62], q, NC);
c.box([-x + 0.01, 0.56, z - 0.7], [x - 0.01, 0.635, z - 0.52], 'fabric_white', NC);
const n = w > 1.15 ? 2 : 1, pw = (w - 0.2 - (n - 1) * 0.08) / n;
for (let i = 0; i < n; i++) { const a = -w / 2 + 0.1 + i * (pw + 0.08); c.box([a, 0.58, z - 0.5], [a + pw, 0.72, z - 0.13], 'fabric_white', NC); c.box([a + 0.04, 0.72, z - 0.46], [a + pw - 0.04, 0.75, z - 0.17], 'fabric_white', NC); }
if (p.blanket !== 'none') c.box([-x - 0.025, 0.4, -z + 0.16], [x + 0.025, 0.66, -z + 0.56], p.blanket || 'fabric_blue', NC);
c.solid([-x - 0.05, 0, -z], [x + 0.05, 0.62, z]);
c.solid([-x - 0.05, 0, z - 0.1], [x + 0.05, 1.25, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('quilt_rack', { category: 'bedroom', settings: [
{ key: 'q2', label: 'Second quilt', kind: 'texture', default: 'home_quilt_b' },
] }, (c, p) => {
const w = p.w || 0.85, x = w / 2, t = 'home_oak', a = p.tex || 'home_quilt_a', b = p.q2 || 'home_quilt_b';
for (const s of [-x, x - 0.04]) { c.box([s, 0, -0.17], [s + 0.04, 0.05, 0.17], t, NC); c.box([s, 0.05, -0.12], [s + 0.04, 0.62, -0.07], t, NC); c.box([s, 0.05, 0.07], [s + 0.04, 0.92, 0.12], t, NC); c.box([s, 0.3, -0.07], [s + 0.04, 0.34, 0.07], t, NC); }
c.tube([[-x + 0.02, 0.6, -0.095], [x - 0.02, 0.6, -0.095]], 0.016, t); c.tube([[-x + 0.02, 0.9, 0.095], [x - 0.02, 0.9, 0.095]], 0.016, t);
c.box([-x + 0.08, 0.17, -0.135], [x - 0.08, 0.63, -0.055], a, NC); c.box([-x + 0.08, 0.36, 0.055], [x - 0.08, 0.93, 0.135], b, NC);
c.solid([-x, 0, -0.17], [x, 0.9, 0.17]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN } = P.lib;
G.content.furniture('radio', { category: 'living', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 3, step: 0.05, default: 0.95 },
{ key: 'volume', label: 'Volume', min: 0.1, max: 2, step: 0.1, default: 1 },
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
] }, (c, p) => {
const y = p.y ?? 0.95, W = 0.19, S = (a, b, t, o) => c.box(a, b, t, Object.assign({ collide: false, light: IN * 1.1 }, o)), fit = { fit: { front: true } }, wood = 'wood_espresso';
S([-W, y, -0.07], [W, y + 0.02, 0.07], wood); S([0, y + 0.02, -0.065], [W, y + 0.21, 0.065], { all: wood, front: 'radio_speaker' }, fit);
S([-W, y + 0.02, -0.065], [0, y + 0.11, 0.065], wood); S([-W, y + 0.2, -0.065], [0, y + 0.21, 0.065], wood);
S([-W, y + 0.11, -0.065], [0, y + 0.2, 0.065], wood, { omit: ['front'] });
c.quad([[0, y + 0.11, -0.065], [-W, y + 0.11, -0.065], [-W, y + 0.2, -0.065], [0, y + 0.2, -0.065]], 'radio_dial', p.off ? { light: IN * 0.45 } : { emissive: 0.8 });
for (const x of [-0.05, -0.14]) S([x - 0.018, y + 0.047, -0.09], [x + 0.018, y + 0.083, -0.065], { all: 'trim_black', front: 'steel_brushed' });
S([-W, y + 0.21, -0.07], [W, y + 0.225, 0.07], wood);
for (const x of [-0.13, 0.13]) S([x - 0.008, y + 0.225, -0.01], [x + 0.008, y + 0.262, 0.01], 'steel_brushed'); S([-0.138, y + 0.262, -0.012], [0.138, y + 0.278, 0.012], 'trim_black');
S([-0.176, y + 0.225, 0.045], [-0.168, y + 0.52, 0.053], 'steel_brushed');
if (!p.off && G.tvs && G.tvs.radio) G.tvs.radio([c.o[0], c.o[1] + y + 0.12, c.o[2]], p.volume ?? 1);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('rc_parts', { category: 'recreation', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 3, step: 0.01, default: 0.76 },
] }, (c, p) => {
const y = p.y ?? 0.76, K = 'trim_black', B = (a, b, t, l = 1) => c.box([a[0], y + a[1], a[2]], [b[0], y + b[1], b[2]], t, { collide: false, light: IN * l }), T = (q, r, t) => c.tube(q.map(([a, b, d]) => [a, y + b, d]), r, t);
B([-0.5, 0, -0.27], [0.32, 0.006, 0.24], 'gym_teal', 0.95);
B([-0.28, 0.006, -0.05], [-0.08, 0.1, 0.05], 'bin_red', 0.9); B([-0.42, 0.13, -0.045], [0.06, 0.155, 0.045], K); B([-0.3, 0.155, -0.035], [-0.12, 0.19, 0.035], 'fabric_blue'); B([-0.09, 0.155, -0.03], [-0.02, 0.2, 0.03], 'stainless');
for (const a of [-0.36, 0]) for (const b of a ? [-1, 1] : [-1]) { B([a - 0.075, 0.07, b * 0.12 - 0.04], [a + 0.075, 0.22, b * 0.12 + 0.04], 'home_rubber'); B([a - 0.03, 0.115, b * 0.162 - 0.003], [a + 0.03, 0.175, b * 0.162 + 0.003], 'stainless'); }
B([0.09, 0.006, 0.08], [0.24, 0.086, 0.21], 'home_rubber'); B([0.135, 0.086, 0.115], [0.195, 0.09, 0.175], 'stainless');
B([-0.46, 0.006, -0.25], [-0.16, 0.06, -0.12], 'garage_orange', 1.05); B([-0.38, 0.06, -0.242], [-0.24, 0.1, -0.128], 'window_dark'); B([-0.375, 0.1, -0.24], [-0.245, 0.106, -0.13], 'garage_orange', 1.15);
B([0.42, 0, -0.16], [0.62, 0.05, -0.02], K); B([0.45, 0.05, -0.14], [0.59, 0.075, -0.04], 'stainless', 0.7); for (const a of [0.475, 0.555]) { B([a - 0.012, 0.075, -0.1], [a + 0.012, 0.115, -0.076], 'stainless'); } T([[0.52, 0.06, -0.03], [0.56, 0.1, 0.24]], 0.005, 'stainless');
B([0.44, 0, 0.12], [0.58, 0.035, 0.17], 'fabric_blue'); B([0.46, 0, 0.19], [0.6, 0.035, 0.24], 'gym_yellow'); T([[0.02, 0.014, -0.22], [0.1, 0.014, -0.19]], 0.011, 'bin_red'); T([[0.1, 0.014, -0.19], [0.21, 0.012, -0.149]], 0.004, 'stainless');
B([0.2, 0.006, -0.06], [0.3, 0.02, 0.04], 'stainless', 0.8); for (const [a, b] of [[0.225, -0.03], [0.26, 0.0], [0.275, -0.04], [0.235, 0.015]]) B([a - 0.006, 0.02, b - 0.006], [a + 0.006, 0.027, b + 0.006], 'gym_yellow');
for (const [a, b, t] of [[-0.6, 0.12, 'bin_red'], [-0.68, -0.02, 'gym_lime']]) { c.can([a, y, b], 0.033, 0.12, t, { sides: 8, top: 'stainless', light: IN * 1.05 }); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('rc_ramp', { category: 'recreation' }, (c, p) => {
const w = 0.28, h = 0.17, Z = -0.36, E = 0.22, T = 'wood_light', q = (a, t, l, uv) => c.quad(a, t, { light: IN * l, uv: uv || [[0, 1], [1, 1], [1, 0], [0, 0]] });
q([[w, 0.004, Z], [-w, 0.004, Z], [-w, h, E], [w, h, E]], T, 1.1); q([[w, 0, E], [w, h, E], [-w, h, E], [-w, 0, E]], T, 0.6);
for (const s of [-1, 1]) { const a = [[s * w, 0, Z], [s * w, 0, E], [s * w, h, E], [s * w, 0.004, Z]]; q(s > 0 ? a.slice().reverse() : a, T, 0.8); q(s > 0 ? a : a.slice().reverse(), T, 0.6); }
for (const [x, z] of [[-0.62, -0.75], [0.55, -1.05], [0.5, 0.62]]) { c.box([x - 0.06, 0, z - 0.06], [x + 0.06, 0.012, z + 0.06], 'garage_orange', NC); c.can([x, 0.012, z], 0.042, 0.07, 'garage_orange', { sides: 6, light: IN * 1.1 }); c.can([x, 0.082, z], 0.028, 0.04, 'fabric_white', { sides: 6, light: IN * 1.1 }); c.can([x, 0.122, z], 0.017, 0.04, 'garage_orange', { sides: 6, top: 'garage_orange', light: IN * 1.1 }); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('rc_shelf', { category: 'recreation', settings: [
{ key: 'n', label: 'Shelves', min: 2, max: 7, step: 1, default: 4 },
] }, (c, p) => {
const w = p.w || 1.5, x = w / 2, d = 0.24, h = p.h || 1.25, n = p.n || 4, K = 'trim_black', R = 'bin_red', H = (h - 0.06) / (n - 1), O = (l) => ({ collide: false, light: IN * l });
for (const a of [-x, -0.025, x - 0.05]) for (const z of [-d, d - 0.05]) c.box([a, 0, z], [a + 0.05, h, z + 0.05], K, NC);
const truck = (X, y, i, s) => {
const C = ['bin_red', 'fabric_blue', 'gym_lime', 'garage_orange', 'trim_black', 'gym_teal', 'gym_yellow'][i % 7], L = 0.2 * s; for (const a of [-1, 1]) for (const b of [-1, 1]) c.box([X + a * L * 0.68 - 0.05 * s, y, b * 0.095 * s - 0.03 * s], [X + a * L * 0.68 + 0.05 * s, y + 0.1 * s, b * 0.095 * s + 0.03 * s], 'home_rubber', NC);
c.box([X - L, y + 0.075 * s, -0.07 * s], [X + L, y + 0.13 * s, 0.07 * s], C, O(1.05)); c.box([X - L * 0.25, y + 0.13 * s, -0.06 * s], [X + L * 0.4, y + 0.19 * s, 0.06 * s], { all: 'window_dark', top: C }, O(1)); if (i % 2) c.box([X + L * 0.75, y + 0.18 * s, -0.08 * s], [X + L * 1.05, y + 0.195 * s, 0.08 * s], K, NC); c.box([X - L * 0.8, y + 0.131 * s, -0.02], [X + L * 0.8, y + 0.133 * s, 0.02], 'fabric_white', NC); };
for (let i = 0; i < n; i++) { const y = 0.04 + i * H; c.box([-x, y - 0.035, -d], [x, y, d], { all: K, front: i % 2 || i === n - 1 ? R : K }, O(1)); if (i < n - 1) for (let k = 0; k < Math.floor(w / 0.5); k++) truck(-x + 0.27 + k * (w - 0.1) / Math.floor(w / 0.5), y, i * 3 + k, 1 + 0.12 * ((i + k) % 3)); }
const T = 'abc'; [[-x + 0.24, 0.42, 0.24], [-x + 0.72, 0.46, 0.36], [x - 0.24, 0.4, 0.28]].forEach(([X, W, q], i) => { if (X < x) c.box([X - W / 2, h - 0.02, -0.18], [X + W / 2, h - 0.02 + q, 0.18], { all: 'rc_box_' + T[i], top: 'wall_dark' }, { fit: { front: true, left: true, right: true, back: true }, collide: false }); });
c.solid([-x, 0, -d], [x, h + 0.2, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('rc_stack', { category: 'recreation' }, (c, p) => {
const boxes = p.boxes || [[0.75, 0.5, 0.5], [0.7, 0.45, 0.45], [0.72, 0.6, 0.48]];
let y = 0;
boxes.forEach((b, i) => {
const t = 'rc_box_' + 'abc'[i % 3], o = ((i % 2) ? 0.03 : -0.02);
c.box([-b[0] / 2 + o, y, -b[2] / 2], [b[0] / 2 + o, y + b[1], b[2] / 2], { front: t, side: t, top: 'wall_dark' }, { fit: { front: true, left: true, right: true, back: true } });
y += b[1];
});
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('rc_truck', { category: 'recreation', settings: [
{ key: 'paint', label: 'Paint', kind: 'select', options: [[0, 'Red'], [1, 'Blue'], [2, 'Green'], [3, 'Yellow'], [4, 'Orange']], default: 0 },
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 3, step: 0.01, default: 0 },
{ key: 's', label: 'Size', unit: '\u00d7', min: 0.8, max: 3, step: 0.1, default: 1.5 },
] }, (c, p) => {
const C = [['bin_red', 'fabric_white'], ['fabric_blue', 'garage_orange'], ['gym_lime', 'trim_black'], ['gym_yellow', 'bin_red'], ['garage_orange', 'fabric_blue']][(p.paint || 0) % 5], s = p.s || 1.5, y = p.y ?? 0, B = (a, b, t, l = 1) => c.box(a.map((v, i) => v * s + (i === 1 ? y : 0)), b.map((v, i) => v * s + (i === 1 ? y : 0)), t, { collide: false, light: IN * l }), K = 'trim_black';
for (const a of [-1, 1]) for (const b of [-1, 1]) { B([a * 0.1 - 0.032, 0, b * 0.135 - 0.052], [a * 0.1 + 0.032, 0.104, b * 0.135 + 0.052], 'home_rubber'); B([a * 0.133 - 0.002, 0.034, b * 0.135 - 0.02], [a * 0.133 + 0.002, 0.07, b * 0.135 + 0.02], 'stainless', 1.1); }
for (const b of [-0.135, 0.135]) B([-0.07, 0.044, b - 0.012], [0.07, 0.06, b + 0.012], K); B([-0.035, 0.07, -0.16], [0.035, 0.095, 0.16], K);
B([-0.075, 0.095, -0.2], [0.075, 0.14, 0.19], C[0], 1.05); B([-0.077, 0.108, -0.202], [0.077, 0.12, 0.192], C[1], 1.05); B([-0.066, 0.14, -0.06], [0.066, 0.195, 0.07], 'window_dark'); B([-0.07, 0.195, -0.045], [0.07, 0.205, 0.075], C[0], 1.15);
B([-0.05, 0.14, 0.085], [0.05, 0.146, 0.18], K); B([-0.07, 0.1, -0.215], [0.07, 0.112, -0.2], 'stainless'); for (const a of [-0.05, 0.05]) B([a - 0.013, 0.118, -0.206], [a + 0.013, 0.134, -0.2], 'fabric_white', 1.5); if ((p.paint || 0) % 2 === 0) { B([-0.085, 0.215, 0.15], [0.085, 0.222, 0.2], K); for (const a of [-0.06, 0.06]) B([a - 0.005, 0.14, 0.165], [a + 0.005, 0.215, 0.178], K); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, xf, doors } = P.lib;
G.content.furniture('reef_tank', { category: 'living', settings: [
{ key: 'uppersTo', label: 'Cabinets above up to', unit: 'm above the floor', min: 1.6, max: 4, step: 0.05, default: 2.05 },
{ key: 'fish', label: 'Fish', min: 0, max: 30, step: 1, default: 15 },
] }, (c, p) => {
const w = p.w || 1.8, d = p.d || 0.7, x = w / 2, z = d / 2, t = p.tex || 'wood_espresso', top = Math.max(1.6, p.uppersTo || 2.05), pairs = 2 * Math.max(1, Math.round(w / 0.6));
const seed = Math.floor(p.at[0] * 11 + p.at[2] * 23), rnd = (k) => G.math.hash(seed + k * 1.37, k * 3.1 + 0.5);
const [dark, frame, edge] = P.shades(t), B = (a, b, light = IN, tex = t, o) => c.box(a, b, tex, Object.assign({ collide: false, light }, o));
B([-x + 0.04, 0, -z + 0.06], [x - 0.04, 0.08, z - 0.06], IN * 0.5, 'trim_black'); B([-x, 0.08, -z + 0.026], [x, 0.81, z - 0.026], IN * 0.85, dark); for (const s of [-1, 1]) B([s < 0 ? -x - 0.003 : x, 0.08, -z + 0.026], [s < 0 ? -x : x + 0.003, 0.81, z - 0.026]);
for (const s of [-1, 1]) doors(c, { x0: -x, x1: x, y0: 0.08, y1: 0.81, z: s * (z - 0.026), s, n: pairs, tex: t, pull: 'top' });
B([-x - 0.02, 0.81, -z - 0.02], [x + 0.02, 0.838, z + 0.02], IN, frame); B([-x - 0.024, 0.838, -z - 0.024], [x + 0.024, 0.85, z + 0.024], IN, edge);
const y1 = 1.5, crown = top - 0.07, rows = top > 2.3 ? 2 : 1;
B([-x - 0.03, y1, -z - 0.03], [x + 0.03, y1 + 0.05, z + 0.03], IN, frame); B([-x - 0.004, y1 + 0.05, -z - 0.004], [x + 0.004, crown, z + 0.004], IN * 0.85, dark); for (const s of [-1, 1]) B([s < 0 ? -x - 0.007 : x + 0.004, y1 + 0.05, -z - 0.004], [s < 0 ? -x - 0.004 : x + 0.007, crown, z + 0.004]);
for (const s of [-1, 1]) for (let i = 0; i < rows; i++) doors(c, { x0: -x - 0.004, x1: x + 0.004, y0: y1 + 0.05 + (crown - y1 - 0.05) * i / rows, y1: y1 + 0.05 + (crown - y1 - 0.05) * (i + 1) / rows, z: s * (z + 0.004), s, n: pairs, tex: t, pull: i || rows === 1 ? 'bottom' : 'top' });
for (const [a, b, o] of [[crown, crown + 0.025, 0.036], [crown + 0.025, crown + 0.05, 0.052], [crown + 0.05, top, 0.066]]) B([-x - o, a, -z - o], [x + o, b, z + o], IN, o > 0.06 ? edge : o > 0.05 ? frame : t);
const X = x - 0.02, Z = z - 0.02, b0 = 0.85, sand = 0.925, water = 1.462, g = 0.012, ix = X - g, iz = Z - g;
for (const [a, b] of [[b0, b0 + 0.03], [y1 - 0.035, y1]]) { for (const s of [-1, 1]) { B([-X, a, s < 0 ? -Z : Z - 0.02], [X, b, s < 0 ? -Z + 0.02 : Z], IN * 0.7, 'trim_black'); B([s < 0 ? -X : X - 0.02, a, -Z], [s < 0 ? -X + 0.02 : X, b, Z], IN * 0.7, 'trim_black'); } }
B([-0.3 * w, y1 - 0.012, -0.09], [0.3 * w, y1 - 0.002, 0.09], 1, 'lamp_glow', { emissive: 1.4 });
B([-ix, b0, -iz], [ix, sand, iz], 1, 'reef_sand', { emissive: 0.6 });
for (let i = 0; i < 7; i++) { const a = (rnd(i) * 1.7 - 0.85) * ix, q = 0.06 + rnd(i + 8) * 0.09, e = (rnd(i + 16) * 1.4 - 0.7) * iz; B([Math.max(-ix, a - q), sand, Math.max(-iz, e - q * 0.6)], [Math.min(ix, a + q), sand + 0.012 + rnd(i + 24) * 0.012, Math.min(iz, e + q * 0.6)], 1, 'reef_sand', { emissive: 0.72 }); }
const rocks = [];
const rock = (cx, cy, cz, rx, ry, rz, k, tex = 'reef_rock', glow = 1, bump = 0.34) => {
const N = 7, M = 4, v = (i, j) => { const la = -Math.PI / 2 + Math.PI * j / M, lo = (i % N) / N * Math.PI * 2 + k, q = j === 0 || j === M ? 1 : 1 - bump / 2 + bump * rnd(k * 9 + (i % N) * 3.3 + j * 7.7); return [cx + Math.cos(la) * Math.cos(lo) * rx * q, cy + Math.sin(la) * ry * q, cz + Math.cos(la) * Math.sin(lo) * rz * q]; };
for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const up = [0.55, 0.62, 0.85, 1.1][j] * (0.9 + 0.2 * rnd(k + i * 5 + j)) * glow, u = i / N * 2, e = 1 / N * 2; c.quad([v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1)], tex, { light: up, emissive: Math.max(0.55, Math.min(1.45, up)), uv: [[u, 1 - j / M], [u + e, 1 - j / M], [u + e, 1 - (j + 1) / M], [u, 1 - (j + 1) / M]] }); }
if (tex === 'reef_rock') rocks.push([cx, cy, cz, Math.max(rx, ry, rz) * 0.92, rx, ry, rz]);
};
const card = (cx, y, cz, r, h, tex, turn = 0.5, glow = 1.05) => { for (const q of [turn, turn + Math.PI / 2]) { const a = Math.cos(q) * r, b = Math.sin(q) * Math.min(r, iz * 0.45); c.quad([[cx - a, y, cz - b], [cx + a, y, cz + b], [cx + a, y + h, cz + b], [cx - a, y + h, cz - b]], tex, { emissive: glow }); } };
const k = ix / 0.87, L = -0.5 * k, Rt = 0.44 * k;
rock(L, sand + 0.05, 0.02, 0.2, 0.13, 0.17, 1); rock(L - 0.17 * k, sand + 0.03, -0.05, 0.14, 0.1, 0.12, 2); rock(L + 0.07, sand + 0.19, 0.04, 0.12, 0.1, 0.1, 3); rock(L + 0.2 * k, sand + 0.02, -0.06, 0.1, 0.07, 0.09, 4);
rock(Rt, sand + 0.05, 0.01, 0.17, 0.12, 0.15, 5); rock(Rt + 0.19 * k, sand + 0.07, 0.05, 0.13, 0.15, 0.12, 6); rock(Rt + 0.13 * k, sand + 0.24, 0.03, 0.12, 0.07, 0.1, 7); rock(Rt - 0.18 * k, sand + 0.02, 0.07, 0.1, 0.07, 0.09, 8);
card(L + 0.08, sand + 0.25, 0.03, 0.1, 0.17, 'reef_staghorn', 0.4); card(L - 0.17 * k, sand + 0.1, -0.05, 0.085, 0.14, 'reef_acro', 0.8); card(L - 0.06, sand + 0.13, 0.07, 0.075, 0.12, 'reef_acro', 0.2);
{ const fx = Rt + 0.2 * k, fy = sand + 0.27; c.quad([[fx - 0.12, fy, 0.09], [fx + 0.1, fy, 0.01], [fx + 0.1, fy + 0.22, 0.01], [fx - 0.12, fy + 0.22, 0.09]], 'reef_fan', { emissive: 1.05 }); }
card(Rt + 0.05, sand + 0.28, -0.01, 0.08, 0.13, 'reef_staghorn', 1.0); card(Rt - 0.19 * k, sand + 0.07, 0.07, 0.07, 0.1, 'reef_acro', 0.5, 0.95);
rock(L + 0.2 * k, sand + 0.08, -0.07, 0.06, 0.045, 0.055, 9, 'reef_brain', 1.1, 0.1); rock(Rt + 0.06, sand + 0.13, -0.11, 0.055, 0.045, 0.045, 10, 'reef_brain', 1.05, 0.1);
const an = [Rt - 0.06 * k, sand + 0.155, -0.03];
for (let i = 0; i < 38; i++) {
const a = i * 2.4 + rnd(i + 90) * 0.5, q = 0.0125 * Math.sqrt(i), e = 0.04 + 0.022 * rnd(i + 70), l = 0.25 + q * 7, s = 0.0042, at = (o, y) => [an[0] + Math.cos(a) * (q + o), an[1] + y, an[2] + Math.sin(a) * (q + o)];
const P3 = [at(0, -0.02), at(e * l * 0.35, e * 0.62), at(e * l * 1.2, e * (1.05 - l * 0.35))], g3 = 0.55 + 0.35 * rnd(i + 50);
for (let n = 0; n < 2; n++) for (const [ux, uz] of [[s, s], [s, -s]]) { const A = P3[n], C = P3[n + 1]; c.quad([[A[0] - ux, A[1], A[2] - uz], [A[0] + ux, A[1], A[2] + uz], [C[0] + ux, C[1], C[2] + uz], [C[0] - ux, C[1], C[2] - uz]], 'reef_tentacle', { emissive: g3, uv: [[0, 1 - n / 2], [0.3, 1 - n / 2], [0.3, 0.5 - n / 2], [0, 0.5 - n / 2]] }); }
}
const wall = (tex, e, lo, hi, o) => { for (const s of [-1, 1]) { c.quad([[-X * s, lo, s * (Z - e)], [X * s, lo, s * (Z - e)], [X * s, hi, s * (Z - e)], [-X * s, hi, s * (Z - e)]], tex, o); c.quad([[s * (X - e), lo, Z * s], [s * (X - e), lo, -Z * s], [s * (X - e), hi, -Z * s], [s * (X - e), hi, Z * s]], tex, o); } };
wall('reef_water', g, b0 + 0.02, water, { trans: true, emissive: 0.8 });
c.quad([[-ix, water, -iz], [ix, water, -iz], [ix, water, iz], [-ix, water, iz]], 'reef_surface', { trans: true, emissive: 1.1, uv: [[0, 0], [w / 0.45, 0], [w / 0.45, d / 0.45], [0, d / 0.45]] });
wall('crab_glass', 0.001, b0, y1, { trans: true });
if (P.tanksOut) {
P.tanksOut.push({ o: c.o.slice(), X: xf(c.rot, 1, 0), Z: xf(c.rot, 0, 1), x: ix - 0.01, z: iz - 0.01, y0: sand + 0.02, y1: water - 0.015, rocks, anemone: [an[0], an[1] + 0.06, an[2]], cave: [0.0, sand + 0.07, 0.06], n: p.fish ?? 15, seed });
}
c.solid([-x - 0.02, 0, -z - 0.02], [x + 0.02, b0, z + 0.02]); c.solid([-X, b0, -Z], [X, y1, Z]); c.solid([-x - 0.03, y1, -z - 0.03], [x + 0.03, top, z + 0.03]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('retro_shelf', { category: 'arcade' }, (c, p) => {
const w = p.w || 0.9, d = 0.38, h = p.h || 1.9, NC3 = { collide: false };
for (const x of [-w / 2, w / 2 - 0.03]) for (const z of [-d / 2, d / 2 - 0.03]) c.box([x, 0, z], [x + 0.03, h, z + 0.03], 'trim_black', NC3);
const ys = [0.12, 0.6, 1.08, 1.56];
for (const y of ys) c.box([-w / 2, y, -d / 2], [w / 2, y + 0.025, d / 2], 'trim_black', NC3);
c.box([-0.3, 1.585, -0.1], [0.05, 1.75, 0.15], 'bin_red', NC3);
c.box([-0.25, 1.75, -0.08], [0.0, 1.81, 0.12], 'stainless', NC3);
c.box([-0.2, 1.105, 0.02], [0.1, 1.33, 0.08], 'rc_box_b', NC3);
c.box([-0.15, 0.625, 0.0], [0.12, 0.9, 0.07], 'rc_box_a', NC3);
c.box([0.15, 0.625, -0.05], [0.35, 0.72, 0.15], 'trim_white', NC3);
c.solid([-w / 2, 0, -d / 2], [w / 2, h, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('rocking_chair', { category: 'seating', settings: [
{ key: 'cushion', label: 'Cushion', kind: 'texture', default: 'fabric_blue' },
] }, (c, p) => {
const t = p.tex || 'home_oak';
for (const x of [-0.25, 0.25]) {
c.tube([[x, 0.11, -0.44], [x, 0.05, -0.28], [x, 0.022, 0], [x, 0.045, 0.28], [x, 0.12, 0.5]], 0.02, t);
c.tube([[x, 0.05, -0.2], [x, 0.66, -0.2]], 0.018, t); c.tube([[x, 0.04, 0.2], [x, 0.44, 0.2], [x * 0.92, 1.12, 0.34]], 0.02, t);
c.box([x - 0.035, 0.66, -0.25], [x + 0.035, 0.69, 0.25], t, NC); c.tube([[x, 0.25, -0.2], [x, 0.25, 0.2]], 0.012, t);
}
c.tube([[-0.25, 0.22, -0.2], [0.25, 0.22, -0.2]], 0.012, t);
c.box([-0.27, 0.42, -0.25], [0.27, 0.46, 0.23], t, NC); c.box([-0.22, 0.46, -0.22], [0.22, 0.51, 0.18], p.cushion || 'fabric_blue', NC);
for (let k = 0; k < 6; k++) { const x = -0.18 + k * 0.072; c.tube([[x, 0.46, 0.21], [x * 0.95, 1.06, 0.33]], 0.009, t); }
c.box([-0.27, 1.04, 0.3], [0.27, 1.17, 0.345], t, NC);
c.solid([-0.26, 0, -0.26], [0.26, 1.1, 0.34]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('round_clock', { category: 'decor', settings: [
{ key: 'r', label: 'Radius', unit: 'm', min: 0.15, max: 1, step: 0.05, default: 0.42 },
{ key: 'y', label: 'Height', unit: 'm above the floor, middle', min: 0.3, max: 6, step: 0.05, default: 1.65 },
] }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const r = p.r || 0.42, y = p.y || 1.65, N = 16, at = (R, k, z) => [-Math.cos(k / N * 6.2832) * R, y + Math.sin(k / N * 6.2832) * R, z], q = r * 0.8;
for (let k = 0; k < N; k++) { const l = IN * (0.9 + 0.25 * Math.max(0, Math.sin((k + 0.5) / N * 6.2832)));
c.quad([at(r, k, 0), at(r, k + 1, 0), at(r, k + 1, -0.07), at(r, k, -0.07)], 'wood_light', { light: l * 0.75 }); c.quad([at(r, k, -0.07), at(r, k + 1, -0.07), at(q, k + 1, -0.075), at(q, k, -0.075)], 'barnwood', { light: l }); c.quad([at(q, k, -0.075), at(q, k + 1, -0.075), at(q * 0.96, k + 1, -0.03), at(q * 0.96, k, -0.03)], 'fabric_white', { light: l * 0.8 });
const U = (v) => [0.5 - v[0] / q / 1.95, 0.5 - (v[1] - y) / q / 1.95], a = at(q * 0.97, k, -0.032), b = at(q * 0.97, k + 1, -0.032); c.quad([[0, y, -0.032], a, b, [0, y, -0.032]], 'clock_round', { uv: [[0.5, 0.5], U(a), U(b), [0.5, 0.5]], light: IN * 1.05 }); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('round_table', { category: 'living', settings: [
{ key: 'tray', label: 'Tray on it', kind: 'bool', default: true },
] }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const r = (p.w || 0.95) / 2, h = p.h || 0.42, N = 12, at = (R, y, k) => [Math.cos(k / N * 6.2832) * R, y, Math.sin(k / N * 6.2832) * R];
c.can([0, 0, 0], r * 0.55, 0.05, 'wood_espresso', { sides: N, top: 'wood_espresso', light: IN * 0.8 }); c.can([0, 0.05, 0], r * 0.22, h - 0.1, 'wood_espresso', { sides: 8, light: IN * 0.8 });
c.can([0, h - 0.05, 0], r, 0.05, 'wood_espresso', { sides: N, light: IN });
for (let k = 0; k < N; k++) { const a = at(r, h, k), b = at(r, h, k + 1), U = (q) => [0.5 + q[0] / r / 2, 0.5 + q[2] / r / 2]; c.quad([[0, h, 0], a, b, [0, h, 0]], 'table_mosaic', { uv: [[0.5, 0.5], U(a), U(b), [0.5, 0.5]], light: IN * 1.1 }); }
if (p.tray !== false) { const q = r * 0.5, X = 0.06, Z = -0.05; for (let k = 0; k < N; k++) { const A = at(q, h + 0.012, k), B = at(q, h + 0.012, k + 1), A1 = at(q * 1.08, h + 0.06, k), B1 = at(q * 1.08, h + 0.06, k + 1), m = (v) => [v[0] + X, v[1], v[2] + Z]; c.quad([m([0, h + 0.012, 0]), m(A), m(B), m([0, h + 0.012, 0])], 'home_oak', { light: IN * 0.95 }); c.quad([m(A), m(B), m(B1), m(A1)], 'home_oak', { light: IN * (0.8 + 0.3 * Math.abs(Math.cos(k))) }); } }
c.solid([-r * 0.9, 0, -r * 0.9], [r * 0.9, h, r * 0.9]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('rowing_machine', { category: 'gym' }, (c, p) => {
const K = 'trim_black', S = 'metal', L = 'wall_dark', z0 = -0.86, y = 0.33, r = 0.25, N = 12, A = (k) => (k / N) * Math.PI * 2;
for (const s of [-1, 1]) for (let k = 0; k < N; k++) { const q = (a) => [s * 0.085, y + Math.sin(a) * r, z0 + Math.cos(a) * r], u = (a) => [0.5 + Math.cos(a) * 0.5, 0.5 - Math.sin(a) * 0.5]; c.quad([[s * 0.085, y, z0], [s * 0.085, y, z0], q(A(k)), q(A(k + 1))], 'gym_flywheel', { light: IN * 1.1, uv: [[0.5, 0.5], [0.5, 0.5], u(A(k)), u(A(k + 1))] }); if (s > 0) c.quad([[-0.085, q(A(k))[1], q(A(k))[2]], q(A(k)), q(A(k + 1)), [-0.085, q(A(k + 1))[1], q(A(k + 1))[2]]], k % 2 ? L : K, { light: 0.95 }); }
c.box([-0.3, 0, z0 - 0.09], [0.3, 0.05, z0 - 0.03], S, NC); c.tube([[0, 0.05, z0 - 0.06], [0, 0.16, z0 + 0.05]], 0.03, K);
c.box([-0.06, 0.1, z0 + 0.12], [0.06, 0.36, -0.42], L, NC); c.box([-0.045, 0.27, -0.5], [0.045, 0.335, 1.1], S, NC); c.box([-0.028, 0.335, -0.42], [0.028, 0.35, 1.08], 'steel_brushed', NC);
c.box([-0.04, 0.05, 1.0], [0.04, 0.28, 1.06], S, NC); c.box([-0.24, 0, 0.98], [0.24, 0.05, 1.08], S, NC);
for (const s of [-1, 1]) { c.quad([[s * 0.09, 0.14, -0.3], [s * 0.21, 0.14, -0.3], [s * 0.21, 0.4, -0.5], [s * 0.09, 0.4, -0.5]], L, { light: 1.15 }); c.box([s * 0.15 - 0.06, 0.26, -0.425], [s * 0.15 + 0.06, 0.29, -0.36], K, NC); }
c.tube([[-0.21, 0.2, -0.38], [0.21, 0.2, -0.38]], 0.02, S); c.box([-0.15, 0.4, 0.42], [0.15, 0.45, 0.68], K, NC); c.box([-0.1, 0.45, 0.45], [0.1, 0.465, 0.65], L, NC); c.box([-0.06, 0.35, 0.44], [0.06, 0.4, 0.66], S, NC);
c.tube([[-0.23, 0.42, -0.53], [0.23, 0.42, -0.53]], 0.017, L); c.tube([[0, 0.42, -0.53], [0, 0.44, z0 + 0.2]], 0.005, 'metal');
c.tube([[0.02, 0.5, z0 + 0.1], [0.02, 0.74, z0 + 0.02], [0.02, 0.88, z0 + 0.16]], 0.018, K); c.box([-0.09, 0.8, z0 + 0.17], [0.13, 1.0, z0 + 0.2], { all: K, back: 'gym_monitor' }, { fit: { back: true }, collide: false });
c.solid([-0.12, 0, z0 - 0.25], [0.12, 0.6, -0.35]); c.solid([-0.06, 0.1, -0.35], [0.06, 0.45, 1.08]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('rug', { category: 'decor', settings: [
{ key: 'tile', label: 'Repeat the pattern', kind: 'bool', default: false },
] }, (c, p) => {
const w = p.w || 2.4, d = p.d || 1.8;
c.box([-w / 2, 0.0, -d / 2], [w / 2, 0.02, d / 2], { top: p.tex || 'rug_floral', side: p.tex || 'rug_floral' }, { fit: p.tile ? undefined : { top: [Math.max(1, Math.round(w)), Math.max(1, Math.round(d))] }, collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('sawhorse_table', { category: 'garage', settings: [
{ key: 'job', label: 'Project on top', kind: 'bool', default: true },
] }, (c, p) => {
const w = p.w || 1.8, d = p.d || 0.8, h = 0.82, t = 'wood_light';
for (const s of [-1, 1]) { const x = s * (w / 2 - 0.35); c.box([x - 0.045, h - 0.12, -d / 2 + 0.05], [x + 0.045, h - 0.03, d / 2 - 0.05], t, NC); for (const a of [-1, 1]) for (const b of [-1, 1]) c.tube([[x + a * 0.02, h - 0.06, b * (d / 2 - 0.14)], [x + a * 0.19, 0.01, b * (d / 2 - 0.08)]], 0.022, t); c.box([x - 0.12, 0.28, -d / 2 + 0.1], [x + 0.12, 0.31, d / 2 - 0.1], t, NC); }
c.box([-w / 2, h - 0.03, -d / 2], [w / 2, h, d / 2], p.tex || 'butcher_block', NC);
if (p.job !== false) {
c.box([-0.4, h, -0.08], [-0.2, h + 0.24, 0.12], 'home_oak', NC); c.box([-0.33, h + 0.12, -0.086], [-0.27, h + 0.18, -0.08], 'trim_black', NC);
const q = [[-0.44, h + 0.24, -0.12], [-0.3, h + 0.36, -0.12], [-0.3, h + 0.36, 0.16], [-0.44, h + 0.24, 0.16]], r = [[-0.3, h + 0.36, -0.12], [-0.16, h + 0.24, -0.12], [-0.16, h + 0.24, 0.16], [-0.3, h + 0.36, 0.16]]; for (const g of [q, r]) { c.quad(g, 'barnwood'); }
for (const e of [-0.08, 0.12]) { const g = [[-0.4, h + 0.24, e], [-0.2, h + 0.24, e], [-0.3, h + 0.35, e], [-0.3, h + 0.35, e]]; c.quad(g, 'home_oak'); }
c.box([0.05, h, -0.2], [0.65, h + 0.025, -0.08], 'wood_light', NC); c.box([0.12, h + 0.025, -0.24], [0.55, h + 0.05, -0.12], 'wood_light', NC); c.box([0.5, h, 0.1], [0.63, h + 0.15, 0.23], 'metal', NC); c.box([0.498, h + 0.04, 0.098], [0.632, h + 0.11, 0.232], 'home_oak', NC); c.box([0.05, h, 0.12], [0.3, h + 0.02, 0.15], 'garage_orange', NC);
}
c.solid([-w / 2, 0, -d / 2], [w / 2, h, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('sea_claw', { category: 'arcade', settings: [
{ key: 'h', label: 'Height', unit: 'm', min: 1.4, max: 2.2, step: 0.05, default: 1.6 }, { key: 'box', label: 'Cardboard box on top', kind: 'bool', default: true },
] }, (c, p) => {
const x = 0.4, b = 0.4, H = p.h || 1.6, W = 'sea_water', em = (v) => ({ collide: false, emissive: v });
c.box([-x, 0, -0.38], [x, H, b], { all: W, front: W, top: 'trim_white' }, NC);
c.box([-x, 1.28, -0.42], [x, H, -0.38], { all: W, front: 'sea_title' }, Object.assign({ fit: { front: true } }, em(0.75)));
c.box([-x, 0, -0.42], [x, 0.56, -0.38], { all: W, front: 'sea_reef' }, Object.assign({ fit: { front: true } }, em(0.6)));
c.box([-x, 0.56, -0.42], [-0.24, 1.28, -0.38], W, em(0.6)); c.box([0.24, 0.56, -0.42], [x, 1.28, -0.38], W, em(0.6)); c.box([-0.24, 1.21, -0.42], [0.24, 1.28, -0.38], W, em(0.6)); c.box([-0.24, 0.56, -0.42], [0.24, 0.64, -0.38], W, em(0.6));
c.box([-0.24, 0.64, -0.385], [0.24, 1.21, -0.381], 'sea_prizes', Object.assign({ fit: { front: true } }, em(0.95)));
for (const s of [-1, 1]) c.box([s * (x + 0.002), 0.05, -0.36], [s * (x + 0.006), 0.8, 0.4], { all: W, left: 'sea_reef', right: 'sea_reef' }, Object.assign({ fit: { left: true, right: true } }, NC));
c.box([-0.26, 0.5, -0.5], [0.0, 0.56, -0.42], 'trim_black', NC); c.can([-0.18, 0.56, -0.46], 0.018, 0.09, 'gym_yellow', { sides: 6, top: 'gym_yellow' }); c.box([-0.09, 0.56, -0.485], [-0.04, 0.58, -0.435], 'bin_red', em(0.9)); c.box([-0.37, 0.8, -0.43], [-0.28, 0.94, -0.42], 'trim_black', NC);
c.solid([-x, 0, -b], [x, H, b]);
if (p.box !== false) {
const y = H, K = 'home_cardboard'; c.box([-0.34, y, -0.2], [0.14, y + 0.3, 0.26], { all: K, top: 'trim_black' }, NC);
for (const [q, r] of [[[-0.34, -0.2], -1], [[0.14, -0.2], 1]]) c.quad([[q[0], y + 0.3, q[1]], [q[0], y + 0.3, 0.26], [q[0] + r * 0.12, y + 0.43, 0.24], [q[0] + r * 0.12, y + 0.43, -0.18]], K, { light: 0.8 });
c.quad([[-0.34, y + 0.3, 0.26], [0.14, y + 0.3, 0.26], [0.1, y + 0.47, 0.32], [-0.3, y + 0.47, 0.32]], K, { light: 0.75 });
c.box([-0.16, y, -0.36], [0.1, y + 0.09, -0.22], 'plush_pile', NC); c.box([0.2, y, -0.3], [0.3, y + 0.26, -0.18], 'trim_black', NC); c.box([0.2, y + 0.08, -0.305], [0.3, y + 0.16, -0.3], 'gym_yellow', NC); c.box([0.31, y, -0.28], [0.39, y + 0.2, -0.18], 'bin_red', NC);
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('sectional', { category: 'living', settings: [
{ key: 'l', label: 'Length', unit: 'm', min: 1, max: 6, step: 0.05, default: 2.6 },
] }, (c, p) => {
const w = p.w || 3.2, l = p.l || 2.6, d = 0.95, f = p.tex || 'fabric_leather';
c.box([-w / 2, 0, -d / 2], [w / 2, 0.42, d / 2], f);
c.box([-w / 2, 0.42, d / 2 - 0.25], [w / 2, 0.85, d / 2], f);
c.box([w / 2 - d, 0, -l + d / 2], [w / 2, 0.42, -d / 2], f);
c.box([w / 2 - 0.25, 0.42, -l + d / 2], [w / 2, 0.85, d / 2 - 0.25], f);
c.box([-w / 2, 0.42, -d / 2], [-w / 2 + 0.22, 0.62, d / 2 - 0.25], f);
c.box([-w / 2 + 0.4, 0.42, d / 2 - 0.42], [-w / 2 + 0.85, 0.7, d / 2 - 0.25], 'fabric_white', { collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('sewing_table', { category: 'office', settings: [
{ key: 'work', label: 'Quilt in progress', kind: 'texture', default: 'home_quilt_b' },
] }, (c, p) => {
const w = p.w || 1.15, d = p.d || 0.5, h = 0.74, t = p.tex || 'home_oak', x = w / 2, z = d / 2, E = 'laundry_enamel';
c.box([-x, h - 0.03, -z], [x, h, z], t, NC); for (const a of [-x + 0.03, x - 0.08]) { c.box([a, 0, -z + 0.03], [a + 0.05, h - 0.03, -z + 0.08], t, NC); c.box([a, 0, z - 0.08], [a + 0.05, h - 0.03, z - 0.03], t, NC); }
c.box([-0.2, h, -0.06], [0.24, h + 0.05, 0.12], E, NC); c.box([0.13, h + 0.05, -0.04], [0.23, h + 0.3, 0.1], E, NC); c.box([-0.2, h + 0.22, -0.035], [0.13, h + 0.31, 0.095], E, NC); c.box([-0.2, h + 0.12, -0.03], [-0.11, h + 0.22, 0.09], E, NC);
c.tube([[-0.155, h + 0.05, 0.02], [-0.155, h + 0.13, 0.02]], 0.007, 'metal'); c.box([0.23, h + 0.2, -0.02], [0.26, h + 0.29, 0.08], 'trim_black', NC); c.box([0.0, h + 0.31, 0.0], [0.05, h + 0.37, 0.05], 'bin_red', NC);
c.box([-x + 0.02, h, -z + 0.03], [-0.14, h + 0.035, 0.12], p.work || 'home_quilt_b', NC); c.box([-x + 0.1, h - 0.3, -z - 0.012], [-0.16, h + 0.037, -z + 0.03], p.work || 'home_quilt_b', NC);
for (let k = 0; k < 3; k++) c.box([0.34 + k * 0.065, h, 0.1], [0.385 + k * 0.065, h + 0.06, 0.145], ['fabric_blue', 'utility_green', 'bin_red'][k], NC);
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('shed', { category: 'outdoor' }, (c, p) => {
c.box([-2.4, -0.5, -2.4], [2.4, 2.35, 2.4], { side: 'siding_blue', top: 'trim_white', bottom: 'concrete' }, { fit: { front: [3, 2], back: [3, 2], left: [3, 2], right: [3, 2] }, light: 1, collide: false });
c.box([-2.65, 2.35, -2.65], [2.65, 2.55, 2.65], { top: 'trim_white', side: 'trim_white', bottom: 'soffit' }, { light: 1, collide: false });
c.box([-0.5, 0, -2.43], [0.5, 2.05, -2.4], 'door_dark', { fit: { front: true }, light: 1, collide: false });
c.box([-2.4, -0.6, -2.4], [2.4, -0.1, 2.4], 'foundation', { light: 1, collide: false });
c.solid([-2.65, -0.6, -2.65], [2.65, 2.55, 2.65]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('shelf_rack', { category: 'garage' }, (c, p) => {
const w = p.w || 1.6;
c.box([-w / 2, 0, -0.3], [w / 2, 0.05, 0.3], 'trim_black', { collide: false });
c.box([-w / 2 + 0.1, 0.05, -0.25], [-w / 2 + 0.6, 0.45, 0.2], 'dirt', { collide: false });
c.box([-w / 2 + 0.7, 0.05, -0.2], [w / 2 - 0.1, 0.25, 0.2], 'agility_blue', { collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('shop_light', { category: 'lighting', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 1.8, max: 5, step: 0.05, default: 2.45 },
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
] }, (c, p) => {
const w = p.w || 1.25, y = p.y ?? 2.45, x = w / 2;
c.box([-x, y, -0.09], [x, y + 0.05, 0.09], 'laundry_enamel', NC); for (const z of [-0.045, 0.045]) c.box([-x + 0.03, y - 0.03, z - 0.016], [x - 0.03, y, z + 0.016], 'fabric_white', { collide: false, emissive: !p.off });
for (const s of [-1, 1]) c.tube([[s * (x - 0.15), y + 0.05, 0], [s * (x - 0.15), y + 0.25, 0]], 0.006, 'metal');
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('shop_vac', { category: 'garage' }, (c, p) => {
c.box([-0.18, 0.08, -0.18], [0.18, 0.42, 0.18], 'trim_black', NC); c.box([-0.2, 0.42, -0.2], [0.2, 0.47, 0.2], 'garage_orange', NC); c.box([-0.15, 0.47, -0.15], [0.15, 0.62, 0.15], 'garage_orange', NC); c.box([-0.1, 0.62, -0.02], [0.1, 0.65, 0.02], 'trim_black', NC);
for (const a of [-0.2, 0.14]) for (const b of [-0.2, 0.14]) c.box([a, 0, b], [a + 0.06, 0.09, b + 0.06], 'home_rubber', NC);
c.tube([[0.1, 0.3, -0.18], [0.16, 0.36, -0.34], [0.32, 0.5, -0.32], [0.36, 0.3, -0.16], [0.34, 0.04, 0], [0.36, 0.03, 0.26]], 0.024, 'home_rubber');
c.solid([-0.2, 0, -0.2], [0.2, 0.65, 0.2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN } = P.lib;
G.content.furniture('shower', { category: 'bathroom', settings: [
{ key: 'side', label: 'Wall on the', kind: 'select', options: [['left', 'Left'], ['right', 'Right'], ['both', 'Both sides']], default: 'left' },
] }, (c, p) => {
const w = (p.w || 1.3) / 2, d = (p.d || 1.1) / 2, s = p.side === 'right' ? -1 : 1, both = p.side === 'both', H = 2.15, G1 = 2.0, T = 0.03, S = (a, b, t, o) => c.box([Math.min(a[0], b[0]), a[1], a[2]], [Math.max(a[0], b[0]), b[1], b[2]], t, Object.assign({ collide: false, light: IN }, o));
S([-w, 0, -d], [w, 0.06, d], 'fabric_white', { light: IN * 1.1 }); S([-w, 0.06, -d], [w, 0.09, -d + 0.05], 'trim_white'); if (!both) S([-s * w, 0.06, -d + 0.05], [-s * (w - 0.05), 0.09, d], 'trim_white');
c.can([s * (w - 0.45), 0.06, 0.05], 0.055, 0.012, 'steel_brushed', { sides: 8, top: 'steel_brushed' });
S([-w, 0.06, d - T], [w, H, d], { all: 'trim_white', front: 'shower_tile' }); for (const q of both ? [1, -1] : [s]) S([q * (w - T), 0.06, -d], [q * w, H, d - T], { all: 'trim_white', left: 'shower_tile', right: 'shower_tile', front: 'trim_white' });
const g0 = -s * w, g1 = -s * w + s * w * 1.1, glass = { trans: true, light: 1.05, collide: true };
S([g0, 0.09, -d + 0.02], [g1, G1, -d + 0.03], 'shower_glass', Object.assign({ fit: { front: true, back: true } }, glass)); if (!both) S([-s * w, 0.09, -d + 0.03], [-s * (w - 0.01), G1, d - T], 'shower_glass', Object.assign({ fit: { left: true, right: true } }, glass));
S([g1, 0.09, -d + 0.012], [g1 + s * 0.022, G1 + 0.02, -d + 0.038], 'steel_brushed'); S([g0, G1, -d + 0.012], [g1, G1 + 0.02, -d + 0.038], 'steel_brushed');
if (!both) { S([-s * w, 0.09, -d + 0.005], [-s * (w - 0.025), G1 + 0.02, -d + 0.03], 'steel_brushed'); S([-s * w, G1, -d + 0.03], [-s * (w - 0.02), G1 + 0.02, d - T], 'steel_brushed'); }
const x = s * (w - 0.45), z = d - T; S([x - 0.012, 1.0, z - 0.05], [x + 0.012, 2.06, z - 0.026], 'steel_brushed', { light: IN * 1.2 }); S([x - 0.012, 2.04, z - 0.36], [x + 0.012, 2.064, z - 0.026], 'steel_brushed', { light: IN * 1.2 });
for (const y of [1.06, 1.95]) S([x - 0.02, y, z - 0.03], [x + 0.02, y + 0.03, z], 'steel_brushed'); c.can([x, 1.99, z - 0.35], 0.12, 0.022, 'steel_brushed', { sides: 8, top: 'steel_brushed' });
S([x - 0.13, 1.0, z - 0.065], [x + 0.13, 1.045, z - 0.02], 'steel_brushed', { light: IN * 1.25 }); for (const q of [-1, 1]) S([x + q * 0.15 - 0.022, 0.995, z - 0.07], [x + q * 0.15 + 0.022, 1.05, z - 0.015], 'trim_black');
const b = -s * (w - 0.34); S([b - 0.17, 1.12, z - 0.11], [b + 0.17, 1.135, z], 'steel_brushed'); [[-0.1, 0.17, 'pool_tile'], [-0.01, 0.2, 'trim_black'], [0.09, 0.14, 'bin_red']].forEach(([o, h, t]) => { S([b + o - 0.028, 1.135, z - 0.085], [b + o + 0.028, 1.135 + h, z - 0.035], t); S([b + o - 0.012, 1.135 + h, z - 0.072], [b + o + 0.012, 1.16 + h, z - 0.048], 'trim_white'); });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('slider_shades', { category: 'living', settings: [
{ key: 'right', label: 'Right shade', unit: 'm', min: 0, max: 3, step: 0.05, default: 0.85 },
{ key: 'left', label: 'Left shade', unit: 'm', min: 0, max: 3, step: 0.05, default: 0.2 },
] }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const w = (p.w || 3) / 2, h = p.h || 2.1, t = 0.11, K = 'wall_dark';
for (const s of [-1, 1]) S([Math.min(s * w, s * (w + t)), 0, -0.025], [Math.max(s * w, s * (w + t)), h + t, 0], K); S([-w, h, -0.025], [w, h + t, 0], K);
S([-w + 0.01, h - 0.09, -0.085], [w - 0.01, h, -0.01], 'fabric_white', 0.95);
const R = p.right ?? 0.85, L = p.left ?? 0.2;
if (R > 0) { S([-w + 0.02, 0.03, -0.045], [-w + R, h - 0.08, -0.035], 'shade_weave', 1.1); S([-w + 0.02, 0.02, -0.052], [-w + R, 0.05, -0.03], 'fabric_white', 0.8); } if (L > 0) { S([w - L, 0.03, -0.055], [w - 0.02, h - 0.08, -0.045], 'shade_weave', 1.1); S([w - L, 0.02, -0.062], [w - 0.02, 0.05, -0.04], 'fabric_white', 0.8); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, xf } = P.lib;
G.content.furniture('small_art', { category: 'decor', settings: [
{ key: 'art', label: 'Picture', kind: 'select', options: [['sun', 'Sunset'], ['leaf', 'Fern'], ['hills', 'Hills'], ['blocks', 'Blocks'], ['moon', 'Moon'], ['vase', 'Flowers'], ['waves', 'Waves'], ['bull', 'Stag']], default: 'sun' },
{ key: 'frame', label: 'Frame', kind: 'select', options: [['trim_black', 'Black'], ['wood_light', 'Light wood'], ['wood_espresso', 'Dark wood'], ['trim_white', 'White']], default: 'trim_black' },
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 1.4 },
] }, (c, p) => {
const w = p.w || 0.34, h = p.h || 0.34, y = p.y ?? 1.4, b = 0.03, x = w / 2 - b * 0.7, y0 = y + b * 0.7, y1 = y + h - b * 0.7, z = -0.012;
const rim = (w, y, h, b, z, t) => { for (const [x0, y0, x1, y1] of [[-w / 2, y, w / 2, y + b], [-w / 2, y + h - b, w / 2, y + h], [-w / 2, y + b, -w / 2 + b, y + h - b], [w / 2 - b, y + b, w / 2, y + h - b]]) c.box([x0, y0, -z], [x1, y1, 0], t, { collide: false, light: IN }); };
rim(w, y, h, b, 0.03, p.frame || 'trim_black');
c.quad([[x, y0, z], [-x, y0, z], [-x, y1, z], [x, y1, z]], 'mini_' + (p.art || 'sun'), { light: IN * 1.05 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('small_sofa', { category: 'living' }, (c, p) => {
const w = p.w || 0.9, x = w / 2, d = 0.42, f = p.tex || 'fabric_beige', O = (l) => ({ collide: false, light: IN * l }), a = 0.17;
for (const s of [-x + 0.05, x - 0.11]) for (const z of [-d + 0.04, d - 0.1]) c.box([s, 0, z], [s + 0.06, 0.07, z + 0.06], 'wood_espresso', NC);
c.box([-x, 0.07, -d], [x, 0.3, d], f, NC); c.box([-x, 0.3, 0.2], [x, 0.84, d], f, NC);
c.box([-x + a, 0.3, -d - 0.02], [x - a, 0.46, 0.06], f, O(1.06)); c.box([-x + a, 0.44, 0.06], [x - a, 0.8, 0.2], f, O(1.03));
for (const s of [-1, 1]) c.box([Math.min(s * x, s * (x - a)), 0.3, -d], [Math.max(s * x, s * (x - a)), 0.62, 0.2], f, O(0.97));
c.solid([-x, 0, -d], [x, 0.84, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('snow_blower', { category: 'garage' }, (c, p) => {
const wheel = (x, y, z, r, hw) => { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 6, h = r * Math.cos(a), v = r * Math.sin(a) || r * 0.26; c.box([x - hw, y - v, z - h], [x + hw, y + v, z + h], 'home_rubber', NC); } c.box([x - hw - 0.006, y - r * 0.4, z - r * 0.4], [x + hw + 0.006, y + r * 0.4, z + r * 0.4], 'fabric_white', NC); };
const O = 'garage_orange';
c.box([-0.34, 0.06, -0.62], [0.34, 0.12, -0.24], O, NC); c.box([-0.34, 0.5, -0.56], [0.34, 0.55, -0.22], O, NC); c.box([-0.34, 0.06, -0.27], [0.34, 0.55, -0.22], O, NC); for (const s of [-0.34, 0.31]) c.box([s, 0.05, -0.62], [s + 0.03, 0.55, -0.22], O, NC);
c.tube([[-0.31, 0.3, -0.42], [0.31, 0.3, -0.42]], 0.025, 'trim_black'); for (let k = 0; k < 6; k++) { const x = -0.26 + k * 0.104, a = k * 0.9; c.box([x - 0.012, 0.3 - 0.15 * Math.abs(Math.cos(a)) - 0.03, -0.42 - 0.15 * Math.abs(Math.sin(a)) - 0.03], [x + 0.012, 0.3 + 0.15 * Math.abs(Math.cos(a)) + 0.03, -0.42 + 0.15 * Math.abs(Math.sin(a)) + 0.03], 'bin_red', NC); }
c.box([-0.2, 0.2, -0.22], [0.2, 0.44, 0.28], O, NC); c.box([-0.16, 0.44, -0.1], [0.16, 0.68, 0.22], 'trim_black', NC); c.box([-0.1, 0.68, -0.04], [0.1, 0.74, 0.14], 'fabric_white', NC);
c.box([-0.07, 0.55, -0.42], [0.07, 0.9, -0.28], O, NC); c.box([-0.08, 0.86, -0.52], [0.08, 0.98, -0.3], O, NC);
for (const s of [-1, 1]) { wheel(s * 0.29, 0.2, 0.12, 0.2, 0.06); c.tube([[s * 0.2, 0.42, 0.26], [s * 0.24, 0.9, 0.66], [s * 0.24, 0.92, 0.86]], 0.016, 'trim_black'); c.tube([[s * 0.24, 0.92, 0.76], [s * 0.24, 0.92, 0.9]], 0.024, 'home_rubber'); }
c.box([-0.24, 0.84, 0.56], [0.24, 0.89, 0.68], O, NC);
c.solid([-0.36, 0, -0.62], [0.36, 0.75, 0.3]); c.solid([-0.26, 0.4, 0.3], [0.26, 0.95, 0.9]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('sofa', { category: 'living' }, (c, p) => {
const w = p.w || 2.2, d = p.d || 0.95, f = p.tex || 'fabric_leather';
c.box([-w / 2, 0, -d / 2], [w / 2, 0.42, d / 2], f);
c.box([-w / 2, 0.42, d / 2 - 0.25], [w / 2, 0.85, d / 2], f);
c.box([-w / 2, 0.42, -d / 2], [-w / 2 + 0.22, 0.62, d / 2 - 0.25], f);
c.box([w / 2 - 0.22, 0.42, -d / 2], [w / 2, 0.62, d / 2 - 0.25], f);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('softbox', { category: 'lighting' }, (c, p) => {
const h = p.h || 1.6, K = 'trim_black'; c.box([-0.018, 0.1, 0.1], [0.018, h, 0.136], K, NC); for (const [a, b] of [[-0.34, -0.12], [0.34, -0.12], [0, 0.5]]) c.tube([[0, 0.32, 0.118], [a, 0.015, 0.118 + b]], 0.012, K);
const f = -0.16, R = 0.33, r = 0.07, o = (q, k, z) => { const a = Math.PI * (0.125 + k * 0.25); return [Math.cos(a) * q, h + Math.sin(a) * q, z]; };
for (let k = 0; k < 8; k++) c.quad([o(R, k, f), o(R, k + 1, f), o(r, k + 1, 0.12), o(r, k, 0.12)], K, { light: 0.8 + 0.3 * Math.sin(k) * 0.4 });
for (let k = 0; k < 4; k++) c.quad([[0, h, f + 0.01], o(R - 0.02, k * 2, f + 0.01), o(R - 0.02, k * 2 + 1, f + 0.01), o(R - 0.02, k * 2 + 2, f + 0.01)], 'fabric_white', { emissive: 1.35 });
c.box([-0.05, h - 0.06, 0.12], [0.05, h + 0.06, 0.24], K, NC); c.solid([-0.12, 0, 0.0], [0.12, h, 0.24]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('solid', { category: 'building' }, (c, p) => {
const [w, h, d] = p.size; c.solid([-w / 2, 0, -d / 2], [w / 2, h, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('split_ac', { category: 'living', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 2.25 },
] }, (c, p) => {
const y = p.y || 2.25;
c.box([-0.45, y, -0.11], [0.45, y + 0.3, 0.11], { front: 'split_ac', side: 'trim_white', top: 'trim_white', bottom: 'wall_dark' }, { fit: { front: true }, collide: false, light: c.light });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('sports_car', { category: 'vehicles' }, (c, p) => {
const L = 4.7, W = 1.9, F = { top: [1, 2], left: [2, 1], right: [2, 1], front: true, back: true };
for (const x of [-W / 2, W / 2 - 0.24]) for (const z of [-1.5, 1.45]) c.box([x, 0, z - 0.34], [x + 0.24, 0.68, z + 0.34], { side: 'car_wheel', top: 'trim_black', front: 'trim_black', back: 'trim_black' }, { fit: { left: true, right: true }, collide: false, light: 1 });
c.box([-W / 2 + 0.02, 0.22, -L / 2], [W / 2 - 0.02, 0.8, L / 2], { top: 'car_stripe', side: 'car_side', front: 'car_front', back: 'car_rear', bottom: 'trim_black' }, { fit: F, collide: false, light: 1 });
c.box([-0.8, 0.8, -0.55], [0.8, 1.27, 1.15], { top: 'car_stripe', side: 'window_dark', front: 'window_dark', back: 'window_dark' }, { fit: { top: [1, 1] }, collide: false, light: 1 });
c.solid([-W / 2, 0, -L / 2], [W / 2, 1.27, L / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('steel_shelves', { category: 'garage', settings: [
{ key: 'n', label: 'Shelves', min: 2, max: 6, step: 1, default: 4 },
{ key: 'fill', label: 'How full', unit: '%', min: 0, max: 100, step: 5, default: 70 },
] }, (c, p) => {
const w = p.w || 1.8, d = p.d || 0.5, h = p.h || 1.9, n = p.n || 4, x = w / 2, z = d / 2, t = p.tex || 'metal', H = (h - 0.08) / (n - 1), f = (p.fill ?? 70) / 100, B = Math.max(1, Math.round((w - 0.1) / 0.58)), M = ['home_tote_blue', 'home_tote_grey', 'home_tote_green'];
for (const a of [-x, x - 0.035]) for (const b of [-z, z - 0.035]) c.box([a, 0, b], [a + 0.035, h, b + 0.035], t, NC);
for (let i = 0; i < n; i++) {
const y = 0.06 + i * H; c.box([-x, y - 0.03, -z], [x, y, z], t, NC); const room = i === n - 1 ? 0.42 : H - 0.04;
for (let k = 0; k < B; k++) {
const s = (i * 7 + k * 5 + 3) % 10; if (s / 10 >= f) continue; const m = -x + 0.05 + (w - 0.1) * (k + 0.5) / B, e = (w - 0.1) / B / 2 - 0.03, v = (i * 2 + k) % 4;
if (v < 2) c.box([m - e, y, -z + 0.03], [m + e, y + Math.min(room, 0.34), z - 0.04], { all: M[(i + k) % 3], top: 'home_tote_grey' }, { fit: { front: true }, collide: false });
else if (v === 2) c.box([m - e * 0.85, y, -z + 0.05], [m + e * 0.75, y + Math.min(room, 0.3), z - 0.06], { all: 'home_cardboard' }, { fit: { front: true }, collide: false });
else for (let j = 0; j < 3; j++) { const a = m - e * 0.65 + j * e * 0.65; c.box([a - 0.08, y, -0.12], [a + 0.08, y + 0.19, 0.04], 'metal', NC); c.box([a - 0.082, y + 0.05, -0.122], [a + 0.082, y + 0.14, 0.042], ['fabric_white', 'siding_blue', 'bin_red'][j], NC); }
}
}
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('step_block', { category: 'building', settings: [
{ key: 'top', label: 'Top', kind: 'texture', default: 'concrete' },
{ key: 'side', label: 'Sides', kind: 'texture', default: 'concrete' },
] }, (c, p) => { c.box([-p.w / 2, 0, -p.d / 2], [p.w / 2, p.h, p.d / 2], { top: p.top || 'concrete', side: p.side || 'concrete' }, { light: 1, walkable: true }); });
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('step_ladder', { category: 'garage' }, (c, p) => {
const h = p.h || 1.9, z = (y) => -0.24 + 0.4 * y / h;
for (const s of [-1, 1]) { c.tube([[s * 0.25, 0.01, z(0)], [s * 0.18, h, z(h)]], 0.022, 'garage_orange'); c.tube([[s * 0.24, 0.01, z(0) + 0.07], [s * 0.17, h - 0.1, z(h) + 0.05]], 0.016, 'metal'); }
for (let k = 1; k < 7; k++) { const y = k * h / 7, w = 0.25 - 0.07 * y / h; c.box([-w, y - 0.015, z(y) - 0.05], [w, y + 0.015, z(y) + 0.03], 'metal', NC); }
c.box([-0.19, h - 0.02, z(h) - 0.07], [0.19, h + 0.02, z(h) + 0.05], 'garage_orange', NC); c.solid([-0.26, 0, -0.26], [0.26, h, 0.2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('stone_edging', { category: 'outdoor', settings: [
{ key: 'w', label: 'Length', unit: 'm', min: 0.3, max: 20, step: 0.1, default: 2 },
{ key: 'h', label: 'Height', unit: 'm', min: 0.03, max: 0.5, step: 0.01, default: 0.09 },
{ key: 'd', label: 'Thickness', unit: 'm', min: 0.08, max: 0.6, step: 0.01, default: 0.2 },
] }, (c, p) => {
const pts = p.pts || [[-(p.w || 2) / 2, 0, 0], [(p.w || 2) / 2, 0, 0]], W = (p.d || 0.2) / 2, h = p.h || 0.09, R = (i, k) => { const q = Math.sin(i * 12.99 + k * 78.2 + pts.length) * 43758.5; return q - Math.floor(q); };
let L = 0; const at = [0]; for (let i = 1; i < pts.length; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]); at.push(L); }
const P = (s) => { let i = 1; while (i < pts.length - 1 && at[i] < s) i++; const a = pts[i - 1], b = pts[i], t = Math.max(0, Math.min(1, (s - at[i - 1]) / (at[i] - at[i - 1] || 1))); return [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * t); };
for (let s = 0, n = 0; s < L - 0.04; n++) {
let e = Math.min(L, s + 0.26 + 0.2 * R(n, 1)); if (L - e < 0.14) e = L; const a = P(s + 0.012), b = P(e - 0.012), dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1, w1 = W * (0.88 + 0.24 * R(n, 2)), w2 = W * (0.88 + 0.24 * R(n, 3)), nx = -dz / l, nz = dx / l, H = h * (0.75 + 0.5 * R(n, 4)), t = 0.9 + 0.16 * R(n, 5), u = R(n, 6);
const c4 = (q, y) => [[a[0] + nx * w1, a[1] + y, a[2] + nz * w1], [b[0] + nx * w2, b[1] + y, b[2] + nz * w2], [b[0] - nx * w2, b[1] + y, b[2] - nz * w2], [a[0] - nx * w1, a[1] + y, a[2] - nz * w1]], T = c4(0, H), B = c4(0, -0.12);
c.quad(T, 'rock_tan', { light: 1.08 * t, uv: [[u, 0], [u + l, 0], [u + l, W * 2], [u, W * 2]] });
for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; c.quad([B[i], B[j], T[j], T[i]], 'rock_tan', { light: (i === 0 || i === 3 ? 0.82 : 0.68) * t, uv: [[u, 0.3], [u + (i % 2 ? W * 2 : l), 0.3], [u + (i % 2 ? W * 2 : l), 0], [u, 0]] }); }
s = e;
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('stone_steps', { category: 'outdoor', settings: [
{ key: 'w', label: 'Width', unit: 'm', min: 0.6, max: 5, step: 0.05, default: 1.8 },
{ key: 'n', label: 'Steps', min: 1, max: 20, step: 1, default: 8 },
{ key: 'rise', label: 'Each step up', unit: 'm', min: 0.08, max: 0.3, step: 0.005, default: 0.1875 },
{ key: 'run', label: 'Each step deep', unit: 'm', min: 0.25, max: 1.2, step: 0.05, default: 0.45 },
] }, (c, p) => {
const w = p.w || 1.8, n = p.n ?? 8, r = p.rise || 0.1875, d = p.run || 0.45, R = (i, k) => { const q = Math.sin(i * 12.99 + k * 78.2) * 43758.5; return q - Math.floor(q); };
for (let i = 0; i < n; i++) {
const m = i % 2 ? 2 : 3, y = r * (i + 1), z = i * d; let x = -w / 2 - 0.16 * R(i, 1);
for (let k = 0; k < m; k++) { const e = k === m - 1 ? w / 2 + 0.16 * R(i, 2) : -w / 2 + w * (k + 1) / m + (R(i, k + 3) - 0.5) * 0.24, f = z - 0.05 * R(i, k + 6);
c.box([x + 0.008, y - Math.max(r + 0.06, 0.3), f], [e - 0.008, y - 0.006 * k, z + d + 0.06], { top: 'stone_slab', side: 'rock_edge' }, { light: 0.92 + 0.14 * R(i, k + 9), walkable: true, fit: { front: [Math.max(1, Math.round((e - x) / 0.6)), 1] } }); x = e; }
}
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('storage_totes', { category: 'storage', settings: [
{ key: 'n', label: 'Totes high', min: 1, max: 6, step: 1, default: 3 },
{ key: 'cols', label: 'Stacks', min: 1, max: 6, step: 1, default: 2 },
{ key: 'mix', label: 'Mixed colours', kind: 'bool', default: true },
] }, (c, p) => {
const n = p.n || 3, C = p.cols || 2, W = 0.62, H = 0.34, D = 0.44, M = ['home_tote_blue', 'home_tote_grey', 'home_tote_green'];
for (let k = 0; k < C; k++) { const m = Math.max(1, n - (k * 2 + 1) % 3 % 2 * (C > 1 ? 1 : 0)), x = (k - (C - 1) / 2) * W; for (let i = 0; i < m; i++) { const t = p.mix === false ? (p.tex || M[1]) : M[(i * 2 + k) % 3], j = ((i * 5 + k * 3) % 4 - 1.5) * 0.012; c.box([x - 0.28 + j, i * H, -D / 2], [x + 0.28 + j, i * H + H - 0.012, D / 2], { all: t, top: 'home_tote_grey' }, { fit: { front: true }, collide: false }); } c.solid([x - 0.3, 0, -D / 2], [x + 0.3, m * H, D / 2]); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('stream_desk', { category: 'office' }, (c, p) => {
const w = p.w || 1.5, d = p.d || 0.85, x = w / 2, z = d / 2, K = 'trim_black', t = 0.74, on = (X, Z, W, D, H, tex, l) => c.box([X - W / 2, t, Z - D / 2], [X + W / 2, t + H, Z + D / 2], tex, { collide: false, light: IN * (l || 1) });
c.box([-x, t - 0.035, -z], [x, t, z], 'wall_dark', { collide: false, light: IN * 0.8 }); for (const X of [-x + 0.02, x - 0.06]) for (const Z of [-z + 0.02, z - 0.06]) c.box([X, 0, Z], [X + 0.04, t - 0.035, Z + 0.04], K, NC);
for (const X of [-x + 0.02, x - 0.06]) c.box([X, 0.08, -z + 0.06], [X + 0.04, 0.12, z - 0.06], K, NC); c.box([-x + 0.06, 0.4, z - 0.05], [x - 0.06, t - 0.035, z - 0.03], K, NC);
c.solid([-x, 0, -z], [x, t, z]);
on(-0.5, 0.05, 0.3, 0.22, 0.006, 'fabric_white'); on(-0.42, -0.2, 0.22, 0.3, 0.012, 'fabric_white', 0.92); on(-0.1, 0.18, 0.24, 0.18, 0.02, 'gym_yellow'); on(0.02, -0.06, 0.2, 0.14, 0.03, 'gym_teal'); on(0.2, 0.2, 0.18, 0.12, 0.05, 'garage_orange'); on(-0.24, 0.02, 0.12, 0.16, 0.05, 'fabric_blue'); on(0.12, -0.26, 0.16, 0.1, 0.025, 'bin_red'); on(-0.02, 0.32, 0.26, 0.12, 0.04, 'home_books');
c.can([-0.62, t, 0.28], 0.05, 0.11, 'gym_lime', { sides: 7, top: K }); for (const [X, T] of [[-0.64, 'trim_white'], [-0.61, 'garage_orange'], [-0.6, 'fabric_blue']]) c.box([X, t + 0.1, 0.27], [X + 0.008, t + 0.2, 0.278], T, NC);
c.box([0.36, t, -0.16], [0.64, t + 0.36, 0.0], { all: 'gift_bag' }, { fit: { front: true, back: true }, collide: false }); c.quad([[0.36, t + 0.36, -0.08], [0.5, t + 0.36, -0.14], [0.46, t + 0.52, -0.1], [0.34, t + 0.48, -0.06]], 'gym_yellow', { light: 1 }); c.quad([[0.48, t + 0.36, -0.04], [0.64, t + 0.36, -0.1], [0.62, t + 0.5, -0.05], [0.53, t + 0.46, -0.03]], 'garage_orange', { light: 1 });
c.quad([[-0.3, t + 0.02, -0.3], [-0.04, t + 0.02, -0.3], [-0.04, t + 0.2, -0.24], [-0.3, t + 0.2, -0.24]], K, { light: 0.9 }); c.box([-0.2, t, -0.24], [-0.14, t + 0.12, -0.2], K, NC);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('stream_rig', { category: 'office', settings: [
{ key: 'lightZ', label: 'Light distance', unit: 'm', min: 0.2, max: 3, step: 0.05, default: 0.65 },
] }, (c, p) => {
const NC3 = { collide: false };
c.box([-0.03, 0, -0.03], [0.03, 1.22, 0.03], 'trim_black', NC3);
c.box([-0.25, 0, -0.02], [0.25, 0.03, 0.02], 'trim_black', NC3); c.box([-0.02, 0, -0.25], [0.02, 0.03, 0.25], 'trim_black', NC3);
c.box([-0.09, 1.22, -0.08], [0.09, 1.36, 0.12], 'trim_black', NC3);
c.box([-0.07, 1.23, -0.2], [0.07, 1.35, -0.08], 'metal', NC3);
c.box([0.22, 0.76, -0.33], [0.26, 1.05, -0.29], 'trim_black', NC3);
c.box([0.2, 1.0, -0.48], [0.28, 1.12, -0.33], 'metal', NC3);
const lz = p.lightZ ?? 0.65;
c.box([-0.03, 0, lz - 0.03], [0.03, 1.75, lz + 0.03], 'trim_black', NC3);
c.box([-0.2, 1.6, lz - 0.2], [0.2, 2.0, lz + 0.2], { front: 'fabric_white', side: 'trim_black', top: 'trim_black' }, { collide: false, emissive: true });
c.solid([-0.22, 0, -0.22], [0.22, 1.4, 0.22]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('table', { category: 'kitchen', settings: [
{ key: 'top', label: 'Top', kind: 'texture', default: 'wall_dark' },
{ key: 'leg', label: 'Legs', kind: 'texture', default: undefined },
] }, (c, p) => {
const w = p.w || 2, d = p.d || 1, h = p.h || 0.76, top = p.top || 'wall_dark', leg = p.leg || top;
c.box([-w / 2, h - 0.05, -d / 2], [w / 2, h, d / 2], top);
for (const sx of [-1, 1]) for (const sz of [-1, 1])
c.box([sx * (w / 2 - 0.1) - 0.04, 0, sz * (d / 2 - 0.1) - 0.04], [sx * (w / 2 - 0.1) + 0.04, h - 0.05, sz * (d / 2 - 0.1) + 0.04], leg, { walkable: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('table_lamp', { category: 'lighting', settings: [
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
{ key: 'base', label: 'Base', kind: 'texture', default: 'laundry_enamel' },
] }, (c, p) => {
const b = p.base || 'laundry_enamel', g = p.off ? 'fabric_beige' : 'lamp_glow', o = { collide: false, emissive: !p.off };
c.box([-0.06, 0, -0.06], [0.06, 0.02, 0.06], 'wood_espresso', NC); c.box([-0.045, 0.02, -0.045], [0.045, 0.08, 0.045], b, NC); c.box([-0.06, 0.08, -0.06], [0.06, 0.19, 0.06], b, NC); c.box([-0.035, 0.19, -0.035], [0.035, 0.23, 0.035], b, NC);
c.tube([[0, 0.23, 0], [0, 0.3, 0]], 0.008, 'metal');
const Q = (y0, r0, y1, r1) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, e = a + Math.PI / 4, P4 = [[Math.cos(a) * r0, y0, Math.sin(a) * r0], [Math.cos(e) * r0, y0, Math.sin(e) * r0], [Math.cos(e) * r1, y1, Math.sin(e) * r1], [Math.cos(a) * r1, y1, Math.sin(a) * r1]]; c.quad(P4, g); } };
Q(0.27, 0.15, 0.47, 0.09); if (!p.off) c.box([-0.03, 0.3, -0.03], [0.03, 0.38, 0.03], 'lamp_glow', o);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, doors } = P.lib;
G.content.furniture('table_setting', { category: 'kitchen' }, (c, p) => {
const S = (a, b, t, l = 1) => c.box(a, b, t, { collide: false, light: IN * l });
for (const [m, z] of [[-0.62, -0.2], [-0.62, 0.24]]) S([m - 0.17, 0.001, z - 0.2], [m + 0.17, 0.014, z + 0.2], { all: 'metal', top: 'dining_marble' }, 1.1);
const B = [[0.055, 0.002], [0.11, 0.035], [0.12, 0.085], [0.105, 0.085], [0.085, 0.035], [0, 0.025]], at = ([r, y], k) => [-0.1 + Math.cos(k * Math.PI / 5) * r, y, -0.02 + Math.sin(k * Math.PI / 5) * r];
for (let i = 0; i < 5; i++) for (let k = 0; k < 10; k++) c.quad([at(B[i], k), at(B[i], k + 1), at(B[i + 1], k + 1), at(B[i + 1], k)], i < 3 ? 'dining_bowl' : 'dining_glaze', { light: IN * [0.8, 1, 1.2, 0.9, 1][i], uv: [[k / 5, 1], [(k + 1) / 5, 1], [(k + 1) / 5, 0], [k / 5, 0]] });
c.can([0.34, 0.001, 0.02], 0.07, 0.022, 'fabric_white', { sides: 10, top: 'fabric_white' }); c.can([0.34, 0.023, 0.02], 0.04, 0.004, 'trim_black', { sides: 8, top: 'trim_black' });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('throw_loveseat', { category: 'living', settings: [
{ key: 'flip', label: 'Patchwork throw on the other arm', kind: 'bool', default: false },
] }, (c, p) => {
const w = p.w || 1.8, x = w / 2, d = 0.46, f = p.tex || 'fabric_beige', O = (l) => ({ collide: false, light: IN * l });
c.box([-x, 0.06, -d], [x, 0.3, d], f, NC); for (const s of [-x + 0.05, x - 0.11]) for (const z of [-d + 0.04, d - 0.1]) c.box([s, 0, z], [s + 0.06, 0.06, z + 0.06], 'wood_espresso', NC);
c.box([-x + 0.2, 0.3, -d - 0.02], [-0.005, 0.46, 0.22], f, O(1.06)); c.box([0.005, 0.3, -d - 0.02], [x - 0.2, 0.46, 0.22], f, O(1.03));
c.box([-x, 0.3, 0.2], [x, 0.84, d], f, NC); for (const s of [-1, 1]) c.box([Math.min(s * x, s * (x - 0.2)), 0.3, -d], [Math.max(s * x, s * (x - 0.2)), 0.62, 0.2], f, O(0.98));
const C = 'throw_cherry', a = -x + 0.12, b = x * 0.45; c.box([a, 0.3, 0.17], [b, 0.875, d + 0.02], C, O(1.05)); c.box([a + 0.06, 0.46, -0.36], [b - 0.1, 0.485, 0.18], C, O(1.1));
c.quad([[a, 0.875, 0.17], [b, 0.875, 0.17], [b - 0.05, 0.48, -0.02], [a + 0.02, 0.48, -0.06]], C, { uv: [[0, 0.8], [1.2, 0.8], [1.2, 0], [0, 0]], light: 0.95 });
c.quad([[a + 0.08, 0.485, -0.36], [b - 0.2, 0.485, -0.36], [b - 0.34, 0.2, -d - 0.045], [a + 0.02, 0.12, -d - 0.045]], C, { uv: [[0, 0], [1, 0], [1, 0.6], [0, 0.6]], light: 0.9 });
const Q = 'throw_patch', s = p.flip ? -1 : 1, e = (u, v) => [Math.min(s * u, s * v), Math.max(s * u, s * v)], [m, n] = e(x - 0.3, x + 0.035); c.box([m, 0.6, -0.4], [n, 0.68, 0.06], Q, O(1.05)); const [g, h] = e(x + 0.003, x + 0.04); c.box([g, 0.1, -0.36], [h, 0.6, 0.0], Q, O(0.95)); const [k, l] = e(x - 0.42, x - 0.18); c.box([k, 0.46, -0.34], [l, 0.6, 0.0], Q, O(1));
c.solid([-x, 0, -d], [x, 0.84, d]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('toilet', { category: 'bathroom' }, (c, p) => {
const P = 'trim_white', NC2 = { collide: false };
c.box([-0.12, 0, -0.26], [0.12, 0.3, 0.2], P, NC2);
c.box([-0.19, 0.3, -0.42], [0.19, 0.4, 0.16], P, NC2);
c.box([-0.2, 0.4, -0.44], [0.2, 0.43, 0.13], P, NC2);
c.box([-0.19, 0.43, -0.42], [0.19, 0.45, 0.11], P, NC2);
c.box([-0.21, 0.43, 0.12], [0.21, 0.8, 0.3], P, NC2);
c.box([-0.22, 0.8, 0.11], [0.22, 0.83, 0.31], P, NC2);
c.box([-0.17, 0.71, 0.095], [-0.09, 0.735, 0.12], 'stainless', NC2);
c.solid([-0.18, 0, -0.38], [0.18, 0.83, 0.3]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('tool_chest', { category: 'garage' }, (c, p) => {
const w = p.w || 0.75, d = p.d || 0.46, h = p.h || 1.0, x = w / 2, z = d / 2;
for (const a of [-x + 0.03, x - 0.09]) for (const b of [-z + 0.03, z - 0.09]) c.box([a, 0, b], [a + 0.06, 0.1, b + 0.06], 'home_rubber', NC);
c.box([-x, 0.1, -z], [x, h - 0.02, z], { all: 'bin_red', front: 'garage_toolchest' }, { fit: { front: true }, collide: false }); c.box([-x - 0.01, h - 0.02, -z - 0.01], [x + 0.01, h, z + 0.01], 'home_rubber', NC);
c.tube([[x + 0.05, h - 0.1, -z + 0.05], [x + 0.05, h - 0.1, z - 0.05]], 0.012, 'metal');
c.box([-0.22, h, -0.05], [-0.02, h + 0.1, 0.06], 'garage_orange', NC); c.box([-0.1, h + 0.05, -0.15], [-0.05, h + 0.09, -0.05], 'trim_black', NC);
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('tractor', { category: 'vehicles' }, (c, p) => {
const R = 'tractor_red', K = 'trim_black', TR = 'tractor_tread', RP = 0.25, B = (a, b, t, l, o) => c.box(a, b, t, Object.assign({ collide: false, light: IN * (l || 1) }, o)), T = (p, r, t) => c.tube(p, r, t || K);
const wheel = (x, y, z, r, w, hub) => {
const N = 16, P = (q, k, X) => { const a = k / N * Math.PI * 2; return [X, y + Math.sin(a) * q, z + Math.cos(a) * q]; };
for (let k = 0; k < N; k++) { const l = 0.7 + 0.35 * Math.max(0, Math.sin((k + 0.5) / N * Math.PI * 2)), R1 = r, R2 = r * 0.86;
c.quad([P(R1, k, x - w / 2), P(R1, k + 1, x - w / 2), P(R1, k + 1, x + w / 2), P(R1, k, x + w / 2)], TR, { light: l, uv: [[0, k * RP], [0, (k + 1) * RP], [1, (k + 1) * RP], [1, k * RP]] });
for (const s of [-1, 1]) { const X = x + s * w / 2, q = (a, b, A, B, t, li) => c.quad(s > 0 ? [P(a, k, A), P(a, k + 1, A), P(b, k + 1, B), P(b, k, B)] : [P(b, k, B), P(b, k + 1, B), P(a, k + 1, A), P(a, k, A)], t, { light: li }); q(R1, r * 0.55, X, X + s * 0.005, K, l * 1.15); q(r * 0.55, 0.001, X + s * 0.005, X - s * w * 0.18, hub, 0.95 * l); } }
};
for (const s of [-1, 1]) { wheel(s * 0.72, 0.74, 0.72, 0.74, 0.42, R); wheel(s * 0.62, 0.47, -1.02, 0.47, 0.28, R); }
B([-0.24, 0.5, -1.5], [0.24, 0.82, 1.35], K, 0.9); B([-0.5, 0.4, -1.08], [0.5, 0.52, -0.96], K); B([-0.55, 0.66, 0.64], [0.55, 0.82, 0.8], K);
B([-0.33, 0.8, -1.58], [0.33, 1.22, -0.12], { side: R, top: R, front: 'tractor_grille' }, 1.05, { fit: { front: true } }); B([-0.3, 1.22, -1.4], [0.3, 1.3, -0.12], R, 1.12); B([-0.335, 0.86, -1.2], [0.335, 1.0, -0.4], K, 0.9);
T([[0.38, 1.0, -0.3], [0.38, 2.3, -0.3]], 0.03); T([[0.38, 1.35, -0.3], [0.38, 1.85, -0.3]], 0.048, 'metal');
const Y0 = 0.98, Y1 = 2.32, Z0 = -0.12, Z1 = 1.12, X = 0.62; B([-X, 0.86, Z0], [X, Y0, Z1], K); B([-0.24, Y0, 0.42], [0.24, 1.3, 0.86], 'fabric_leather', 0.8); B([-0.24, 1.3, 0.76], [0.24, 1.85, 0.9], 'fabric_leather', 0.8); T([[0, Y0, 0.05], [0, 1.42, 0.22]], 0.025); T([[-0.17, 1.42, 0.2], [0, 1.5, 0.12], [0.17, 1.42, 0.2], [0, 1.36, 0.3], [-0.17, 1.42, 0.2]], 0.016);
for (const x of [-X, X - 0.05]) for (const z of [Z0, 0.5, Z1 - 0.05]) B([x, Y0, z], [x + 0.05, Y1, z + 0.05], K);
const gl = { trans: true, light: 0.8, collide: false }; c.quad([[-X, Y0, Z0], [X, Y0, Z0], [X, Y1, Z0], [-X, Y1, Z0]], 'glass_tint', gl); c.quad([[X, Y0, Z1], [-X, Y0, Z1], [-X, Y1, Z1], [X, Y1, Z1]], 'glass_tint', gl); for (const x of [-X, X]) c.quad([[x, Y0, Z0], [x, Y0, Z1], [x, Y1, Z1], [x, Y1, Z0]], 'glass_tint', gl);
B([-0.7, Y1, Z0 - 0.12], [0.7, 2.46, Z1 + 0.12], { top: R, side: R, bottom: K }, 1.08); B([-0.6, 2.46, Z0], [0.6, 2.5, Z1], R, 1.12); for (const s of [-1, 1]) { B([s * 0.55 - 0.07, 2.22, Z1 + 0.06], [s * 0.55 + 0.07, 2.32, Z1 + 0.16], 'laundry_enamel', 1.2); B([s * 0.5 - 0.07, 2.22, Z0 - 0.16], [s * 0.5 + 0.07, 2.32, Z0 - 0.06], 'laundry_enamel', 1.2); T([[s * 0.68, 2.36, Z1], [s * 0.86, 2.36, Z1]], 0.014); c.can([s * 0.88, 2.36, Z1], 0.05, 0.12, 'garage_orange', { sides: 7, top: 'garage_orange' }); T([[s * 0.62, 1.9, Z0], [s * 0.9, 1.95, Z0 - 0.12]], 0.013); B([s * 0.92 - 0.08, 1.62, Z0 - 0.15], [s * 0.92 + 0.08, 1.95, Z0 - 0.11], K); B([s * 0.92 - 0.065, 1.64, Z0 - 0.108], [s * 0.92 + 0.065, 1.93, Z0 - 0.104], 'mirror'); }
for (const s of [-1, 1]) { const a = s > 0 ? 0.5 : -0.96, b = a + 0.46; B([a, 1.44, 0.3], [b, 1.52, 1.16], K, 0.95); c.quad([[a, 1.52, 0.3], [b, 1.52, 0.3], [b, 1.2, -0.02], [a, 1.2, -0.02]], K, { light: 0.6 }); c.quad([[b, 1.52, 1.16], [a, 1.52, 1.16], [a, 1.14, 1.42], [b, 1.14, 1.42]], R, { light: 0.8 }); B([a + 0.08, 1.36, 1.3], [a + 0.24, 1.44, 1.36], 'garage_orange', 1.2); B([a + 0.24, 1.36, 1.3], [a + 0.38, 1.44, 1.36], 'bin_red', 1.2); }
for (const s of [-1, 1]) { T([[s * 0.46, 0.8, 0.0], [s * 0.46, 1.42, -0.1]], 0.05); T([[s * 0.46, 1.42, -0.1], [s * 0.46, 1.2, -1.45], [s * 0.46, 0.42, -2.0]], 0.055); T([[s * 0.46, 0.82, -0.12], [s * 0.46, 1.14, -1.0]], 0.032, 'metal'); T([[s * 0.4, 1.2, -1.35], [s * 0.4, 0.6, -1.98]], 0.026, 'metal'); }
T([[-0.46, 0.98, -1.68], [0.46, 0.98, -1.68]], 0.04);
{ const w = 0.85, q = (p, l) => c.quad(p, K, { light: l }); B([-w, 0.12, -2.1], [w, 0.62, -2.05], K, 0.9); B([-w, 0.08, -2.55], [w, 0.12, -2.05], K, 1.0); B([-w, 0.58, -2.3], [w, 0.62, -2.05], K, 1.1); for (const s of [-1, 1]) B([Math.min(s * w, s * (w - 0.03)), 0.1, -2.42], [Math.max(s * w, s * (w - 0.03)), 0.6, -2.05], K, 0.8); B([-w, 0.07, -2.6], [w, 0.095, -2.53], 'metal'); }
for (const s of [-1, 1]) T([[s * 0.2, 0.55, 1.3], [s * 0.4, 0.42, 1.72]], 0.03); T([[0, 0.9, 1.3], [0, 0.72, 1.7]], 0.026, 'metal'); B([-0.2, 0.6, 1.35], [0.2, 1.0, 1.42], K);
c.solid([-0.95, 0, -0.1], [0.95, 2.5, 1.46]); c.solid([-0.78, 0, -1.6], [0.78, 1.45, -0.1]); c.solid([-0.86, 0, -2.6], [0.86, 0.75, -1.6]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('treadmill', { category: 'gym' }, (c, p) => {
c.box([-0.38, 0.03, -0.75], [0.38, 0.14, 0.88], 'trim_black', NC); c.box([-0.27, 0.14, -0.6], [0.27, 0.155, 0.86], 'home_rubber', NC);
c.box([-0.3, 0.14, -0.82], [0.3, 0.27, -0.56], 'fabric_leather', NC); for (const s of [-1, 1]) { c.box([s * 0.325 - 0.045, 0.14, -0.56], [s * 0.325 + 0.045, 0.165, 0.86], 'metal', NC); c.tube([[s * 0.34, 0.14, -0.62], [s * 0.34, 1.12, -0.74]], 0.03, 'trim_black'); c.tube([[s * 0.34, 0.98, -0.72], [s * 0.34, 0.96, -0.3]], 0.022, 'fabric_leather'); c.box([s * 0.3 - 0.06, 0, 0.7], [s * 0.3 + 0.06, 0.03, 0.82], 'home_rubber', NC); c.box([s * 0.3 - 0.06, 0, -0.75], [s * 0.3 + 0.06, 0.03, -0.63], 'home_rubber', NC); }
c.box([-0.37, 1.04, -0.8], [0.37, 1.2, -0.66], 'trim_black', NC); c.box([-0.17, 1.1, -0.79], [0.17, 1.32, -0.74], { all: 'trim_black', back: 'tv' }, { fit: { back: true }, collide: false, emissive: true });
c.solid([-0.38, 0, -0.82], [0.38, 0.6, 0.88]); c.solid([-0.38, 0.6, -0.82], [0.38, 1.2, -0.6]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs } = P.lib;
G.content.furniture('tv', { category: 'living', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 1.2 },
{ key: 'off', label: 'Switched on', kind: 'bool', default: false, invert: true },
] }, (c, p) => {
const w = p.w || 1.4, h = p.h || 0.8, y = p.y || 1.2;
const pic = p.off ? 'window_dark' : G.tvs ? G.tvs.screen([c.o[0], c.o[1] + y + h / 2, c.o[2]]) : 'tv', b = 0.03, e = 0.024;
c.box([-w / 2, y, -0.03], [w / 2, y + h, 0.03], 'trim_black', { omit: ['front'], collide: false });
for (const [x0, y0, x1, y1] of [[-w / 2, y, w / 2, y + b], [-w / 2, y + h - b, w / 2, y + h], [-w / 2, y + b, -w / 2 + b, y + h - b], [w / 2 - b, y + b, w / 2, y + h - b]]) c.box([x0, y0, -0.05], [x1, y1, -0.03], 'trim_black', { omit: ['back'], collide: false });
c.quad([[w / 2 - e, y + e, -0.03], [-w / 2 + e, y + e, -0.03], [-w / 2 + e, y + h - e, -0.03], [w / 2 - e, y + h - e, -0.03]], pic, p.off ? { light: IN * 0.8 } : { emissive: true });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('utv', { category: 'vehicles' }, (c, p) => {
const R1 = 'bin_red', L1 = { light: 1, collide: false };
for (const x of [-0.78, 0.56]) for (const z of [-1.0, 1.0]) c.box([x, 0, z - 0.33], [x + 0.22, 0.64, z + 0.33], { side: 'car_wheel', top: 'trim_black', front: 'trim_black', back: 'trim_black' }, { fit: { left: true, right: true }, light: 1, collide: false });
c.box([-0.7, 0.35, -1.45], [0.7, 0.85, 1.5], { side: R1, top: R1, front: R1, back: R1, bottom: 'trim_black' }, L1);
c.box([-0.72, 0.85, -1.48], [0.72, 1.05, -0.7], R1, L1);
c.box([-0.6, 0.85, -0.2], [0.6, 1.1, 0.35], 'fabric_leather', L1);
c.box([-0.6, 1.1, 0.25], [0.6, 1.45, 0.35], 'fabric_leather', L1);
c.box([-0.72, 0.85, 0.6], [0.72, 1.15, 1.52], { side: R1, top: 'trim_black', front: R1, back: R1 }, L1);
for (const x of [-0.68, 0.62]) for (const z of [-0.68, 0.5]) c.box([x, 0.85, z], [x + 0.06, 1.95, z + 0.06], 'trim_black', L1);
c.box([-0.72, 1.92, -0.72], [0.72, 2.0, 0.58], { top: R1, side: 'trim_black' }, L1);
c.box([-0.66, 1.05, -0.72], [0.66, 1.88, -0.69], { front: 'window_dark', back: 'window_dark', side: 'trim_black' }, L1);
c.solid([-0.8, 0, -1.5], [0.8, 2.0, 1.55]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('vanity', { category: 'bathroom' }, (c, p) => {
const w = p.w || 1.2, NC2 = { collide: false };
c.box([-w / 2 + 0.04, 0, -0.21], [w / 2 - 0.04, 0.09, 0.27], 'trim_black', NC2);
c.box([-w / 2, 0.09, -0.25], [w / 2, 0.82, 0.27], { front: 'vanity', side: 'trim_white', top: 'trim_white' }, { fit: { front: [Math.max(1, Math.round(w / 0.8)), 1] }, collide: false });
c.box([-w / 2 - 0.02, 0.82, -0.28], [w / 2 + 0.02, 0.86, 0.28], 'countertop', NC2);
c.box([-w / 2 - 0.02, 0.86, 0.255], [w / 2 + 0.02, 0.97, 0.28], 'countertop', NC2);
const sinks = w >= 1.5 ? [-w / 4, w / 4] : [0];
for (const x of sinks) {
c.box([x - 0.22, 0.86, -0.19], [x + 0.22, 0.862, 0.13], { top: 'sink_basin', side: 'countertop' }, { fit: { top: true }, collide: false });
c.box([x - 0.016, 0.86, 0.17], [x + 0.016, 1.03, 0.205], 'stainless', NC2);
c.box([x - 0.013, 1.0, 0.06], [x + 0.013, 1.028, 0.2], 'stainless', NC2);
for (const hx of [-0.09, 0.09]) c.box([x + hx - 0.018, 0.86, 0.17], [x + hx + 0.018, 0.93, 0.2], 'stainless', NC2);
}
c.box([-w / 2 + 0.04, 1.08, 0.26], [w / 2 - 0.04, 2.0, 0.28], 'trim_black', NC2);
c.box([-w / 2 + 0.08, 1.12, 0.255], [w / 2 - 0.08, 1.96, 0.26], { front: 'mirror', side: 'trim_black' }, { fit: { front: true }, collide: false });
c.box([-w / 2 + 0.15, 2.04, 0.2], [w / 2 - 0.15, 2.1, 0.28], 'stainless', { emissive: true, collide: false });
c.solid([-w / 2, 0, -0.28], [w / 2, 0.97, 0.28]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('wall_art', { category: 'decor', settings: [
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 1.45 },
] }, (c, p) => {
const w = p.w || 0.7, h = p.h || 0.55, y = p.y ?? 1.45;
c.box([-w / 2, y, -0.018], [w / 2, y + h, 0.012], { all: 'wood_espresso', front: p.tex || 'home_art_barn' }, { fit: { front: true }, collide: false });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('wall_clock', { category: 'decor', settings: [
{ key: 'r', label: 'Radius', unit: 'm', min: 0.1, max: 1.5, step: 0.05, default: 0.45 },
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 1.6 },
] }, (c, p) => {
const r = p.r || 0.45, y = p.y || 1.6, NC3 = { collide: false };
const ring = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI * 2; ring.push([Math.cos(a) * r, y + Math.sin(a) * r, -0.03]); }
c.tube(ring, 0.025, 'wood_espresso');
const ring2 = ring.map(([x, yy, z]) => [x * 0.72, y + (yy - y) * 0.72, z]); c.tube(ring2, 0.012, 'trim_black');
for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, x = Math.cos(a) * r * 0.86, yy = y + Math.sin(a) * r * 0.86; c.box([x - 0.02, yy - 0.02, -0.04], [x + 0.02, yy + 0.02, -0.02], 'trim_black', NC3); }
c.box([-0.012, y - 0.01, -0.05], [0.012, y + r * 0.6, -0.04], 'trim_black', NC3);
c.box([-0.01, y - 0.012, -0.05], [r * 0.45, y + 0.012, -0.04], 'trim_black', NC3);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('wall_lantern', { category: 'lighting', settings: [
{ key: 'off', label: 'Lit', kind: 'bool', default: false, invert: true },
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0, max: 6, step: 0.05, default: 1.75 },
] }, (c, p) => {
const y = (p.y ?? 1.75) - 0.22, k = p.off !== true, NC3 = { collide: false }, B = (a, b, t, o) => c.box(a, b, t, Object.assign({}, NC3, o)), zc = -0.125;
B([-0.085, y, -0.025], [0.085, y + 0.44, 0.01], 'trim_white');
B([-0.05, y + 0.235, -0.06], [0.05, y + 0.385, -0.025], 'trim_black');
B([-0.022, y + 0.29, zc - 0.01], [0.022, y + 0.33, -0.06], 'trim_black');
for (const [r, a, b] of [[0.095, 0.235, 0.252], [0.07, 0.252, 0.272], [0.045, 0.272, 0.294], [0.02, 0.294, 0.335]]) B([-r, y + a, zc - r], [r, y + b, zc + r], 'trim_black');
const r = 0.066, t = 0.013;
for (const x of [-r, r]) for (const z of [-r, r]) B([x - t / 2, y + 0.01, zc + z - t / 2], [x + t / 2, y + 0.24, zc + z + t / 2], 'trim_black');
for (const [h, e] of [[0.0, 0.016], [0.105, 0.008]]) for (const q of [-1, 1]) {
B([-r - e, y + h, zc + q * r - 0.009], [r + e, y + h + 0.016, zc + q * r + 0.009], 'trim_black'); B([q * r - 0.009, y + h, zc - r - e], [q * r + 0.009, y + h + 0.016, zc + r + e], 'trim_black');
}
B([-0.016, y + 0.195, zc - 0.016], [0.016, y + 0.236, zc + 0.016], 'trim_black');
B([-0.026, y + 0.12, zc - 0.026], [0.026, y + 0.197, zc + 0.026], k ? 'lamp_glow' : 'fabric_white', { emissive: k });
const g = r - 0.006; B([-g, y + 0.016, zc - g], [g, y + 0.235, zc + g], k ? 'lamp_glass' : 'crab_glass', { trans: true, light: 1, skip: 'tb', fit: [1, 1], emissive: k });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('wall_plate', { category: 'living', settings: [
{ key: 'kind', label: 'What', kind: 'select', options: [['switches', 'light switches'], ['sockets', 'power points']], default: 'switches' },
{ key: 'gang', label: 'How many', min: 1, max: 4, step: 1, default: 2 },
{ key: 'y', label: 'Height', unit: 'm above the floor', min: 0.1, max: 2.2, step: 0.05, default: 1.15 },
] }, (c, p) => {
const n = p.gang || 2, w = 0.035 + n * 0.023, y = p.y ?? 1.15, o = p.kind === 'sockets';
c.box([-w, y - 0.058, -0.008], [w, y + 0.058, 0], 'trim_white', NC); for (let k = 0; k < n; k++) { const x = (k - (n - 1) / 2) * 0.046; if (o) for (const v of [-0.026, 0.014]) c.box([x - 0.012, y + v, -0.011], [x + 0.012, y + v + 0.018, -0.008], 'wall_dark', NC); else c.box([x - 0.012, y - 0.028, -0.015], [x + 0.012, y + 0.028, -0.008], 'fabric_white', { collide: false, light: 0.78 }); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('washer', { category: 'laundry', settings: [
{ key: 'pedestal', label: 'On a drawer base', kind: 'bool', default: false },
] }, (c, p) => {
const w = p.w || 0.68, d = 0.64, h = 0.87, b = p.pedestal ? 0.32 : 0, z = -d / 2, E = 'laundry_enamel';
if (b) {
c.box([-w / 2, 0.02, z + 0.01], [w / 2, b - 0.01, d / 2], E, NC);
c.box([-w / 2 + 0.05, b - 0.11, z - 0.015], [w / 2 - 0.05, b - 0.08, z + 0.01], 'stainless', NC);
}
c.box([-w / 2 + 0.03, 0, z + 0.05], [w / 2 - 0.03, 0.03, d / 2 - 0.03], 'trim_black', NC);
c.box([-w / 2, b + 0.02, z], [w / 2, b + h, d / 2], { front: 'laundry_washer', side: E, top: E, bottom: E }, { fit: { front: true }, collide: false });
c.box([-w / 2 - 0.004, b + h - 0.03, z - 0.012], [w / 2 + 0.004, b + h, d / 2], E, NC);
const cy = b + 0.02 + (h - 0.02) * (1 - 19 / 32), r = w * 0.3, ring = [];
for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2; ring.push([Math.cos(a) * r, cy + Math.sin(a) * r, z - 0.02]); }
c.tube(ring, 0.024, 'stainless');
c.box([-r - 0.05, cy - 0.06, z - 0.03], [-r + 0.01, cy + 0.06, z], 'stainless', NC);
c.box([r - 0.015, cy - 0.05, z - 0.055], [r + 0.02, cy + 0.05, z - 0.02], 'trim_black', NC);
c.tube([[0.02, b + h - 0.095, z - 0.035], [0.02, b + h - 0.095, z]], 0.034, 'metal');
c.solid([-w / 2, 0, z - 0.03], [w / 2, b + h, d / 2]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('wheeled_bag', { category: 'gym' }, (c, p) => {
const B = 'wall_dark', K = 'trim_black';
c.box([-0.2, 0.05, -0.17], [0.2, 0.62, 0.13], { all: B, left: 'gym_bag_panel', right: 'gym_bag_panel' }, { fit: { left: [1, 1], right: [1, 1] }, collide: false }); c.box([-0.185, 0.62, -0.15], [0.185, 0.68, 0.11], B, NC);
c.box([-0.17, 0.1, -0.24], [0.17, 0.42, -0.17], K, NC); c.box([-0.14, 0.44, -0.21], [0.14, 0.58, -0.17], K, NC); c.box([-0.15, 0.27, -0.247], [0.15, 0.28, -0.238], 'metal', NC);
for (const s of [-1, 1]) { c.tube([[s * 0.15, 0.3, 0.15], [s * 0.15, 1.06, 0.17]], 0.017, K); c.box([s * 0.19 - 0.03, 0, 0.06], [s * 0.19 + 0.03, 0.12, 0.18], 'home_rubber', NC); c.box([s * 0.15 - 0.03, 0.2, 0.13], [s * 0.15 + 0.03, 0.7, 0.16], K, NC); }
c.tube([[-0.15, 1.06, 0.17], [-0.11, 1.1, 0.17], [0.11, 1.1, 0.17], [0.15, 1.06, 0.17]], 0.024, 'home_rubber'); c.solid([-0.21, 0, -0.24], [0.21, 0.68, 0.18]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('wheelie_bin', { category: 'garage' }, (c, p) => {
const t = p.tex || 'home_tote_green', q = (a) => { c.quad(a, t); }, plain = p.tex || 'utility_green';
const b = [[-0.22, 0.06, -0.2], [0.22, 0.06, -0.2], [0.22, 0.06, 0.24], [-0.22, 0.06, 0.24]], u = [[-0.28, 0.98, -0.32], [0.28, 0.98, -0.32], [0.28, 0.98, 0.28], [-0.28, 0.98, 0.28]];
for (let k = 0; k < 4; k++) { const j = (k + 1) % 4, g = [b[k], b[j], u[j], u[k]]; c.quad(g, plain, { light: 0.84 }); }
c.box([-0.3, 0.96, -0.35], [0.3, 1.01, 0.3], plain, NC); c.box([-0.26, 1.01, -0.3], [0.26, 1.045, 0.26], plain, NC); c.tube([[-0.24, 0.96, 0.35], [0.24, 0.96, 0.35]], 0.018, 'home_rubber'); for (const s of [-1, 1]) { c.box([s * 0.22 - 0.02, 0.94, 0.28], [s * 0.22 + 0.02, 0.98, 0.35], 'home_rubber', NC); c.box([s * 0.27 - 0.035, 0, 0.14], [s * 0.27 + 0.035, 0.24, 0.34], 'home_rubber', NC); }
c.solid([-0.29, 0, -0.33], [0.29, 1.03, 0.34]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('window_blind', { category: 'living', settings: [
{ key: 'y', label: 'Top', unit: 'm above the floor', min: 0.5, max: 5, step: 0.05, default: 2.3 },
{ key: 'drop', label: 'How far down', unit: 'm', min: 0.05, max: 3, step: 0.05, default: 0.75 },
] }, (c, p) => {
const O = (l) => ({ collide: false, light: IN * l }), S = (a, b, t, l = 1) => c.box(a, b, t, O(l));
const w = (p.w || 1.3) / 2, y = p.y || 2.3, D = p.drop || 0.75; S([-w, y - 0.07, -0.08], [w, y, 0], 'espresso_dark', 1.3); S([-w + 0.02, y - D, -0.03], [w - 0.02, y - 0.05, -0.02], p.tex || 'fabric_grey', 0.55); S([-w + 0.02, y - D - 0.02, -0.035], [w - 0.02, y - D + 0.01, -0.015], 'trim_black');
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('window_casing', { category: 'decor', settings: [
{ key: 'y', label: 'Sill height', unit: 'm above the floor', min: 0, max: 3, step: 0.05, default: 0.9 }, { key: 'blind', label: 'Blind down', kind: 'bool', default: true },
] }, (c, p) => {
const w = p.w || 1.6, y = p.y ?? 0.9, h = p.h || 1.2, x = w / 2, t = 0.11, K = p.tex || 'wood_espresso';
for (const [a, b, u, v] of [[-x - t, -x, y - t, y + h + t], [x, x + t, y - t, y + h + t], [-x, x, y + h, y + h + t], [-x, x, y - t, y]]) c.box([a, u, -0.045], [b, v, 0], K, NC);
if (p.blind !== false) { c.box([-x, y + 0.02, -0.02], [x, y + h, -0.005], 'fabric_grey', { collide: false, light: IN * 0.75 }); c.box([-x, y, -0.03], [x, y + 0.03, -0.003], K, NC); }
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('workbench', { category: 'garage' }, (c, p) => {
const w = p.w || 2.2;
c.box([-w / 2, 0, -0.3], [-w / 2 + 0.6, 0.85, 0.3], { front: 'drawers_garage', side: 'wall_dark' }, { fit: { front: true } });
c.box([w / 2 - 0.6, 0, -0.3], [w / 2, 0.85, 0.3], { front: 'drawers_garage', side: 'wall_dark' }, { fit: { front: true } });
c.box([-w / 2, 0.85, -0.32], [w / 2, 0.9, 0.32], { all: 'wood_bench' });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC } = P.lib;
G.content.furniture('wrapped_box', { category: 'gym' }, (c, p) => {
const w = (p.w || 0.46) / 2, h = p.h || 0.66, d = (p.d || 0.42) / 2, T = 'gym_plastic';
c.box([-w, 0, -d], [w, h, d], T, { fit: true }); c.quad([[-w - 0.012, 0.01, -d - 0.02], [w + 0.015, 0.01, -d - 0.012], [w - 0.01, 0.07, -d - 0.002], [-w + 0.01, 0.06, -d - 0.002]], T, { light: 1.1 });
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('writing_desk', { category: 'office', settings: [
{ key: 'pc', label: 'Computer', kind: 'bool', default: true },
{ key: 'papers', label: 'Papers and mug', kind: 'bool', default: true },
] }, (c, p) => {
const w = p.w || 1.4, d = p.d || 0.65, h = 0.75, t = p.tex || 'home_oak', x = w / 2, z = d / 2;
c.box([-x, h - 0.035, -z], [x, h, z], t, NC); c.box([-x + 0.02, 0, z - 0.04], [x - 0.02, h - 0.035, z - 0.02], t, NC);
c.box([-x + 0.02, 0, -z + 0.03], [-x + 0.05, h - 0.035, z - 0.02], t, NC);
c.box([x - 0.42, 0, -z + 0.04], [x - 0.02, h - 0.035, z - 0.02], t, NC);
for (let k = 0; k < 3; k++) c.box([x - 0.41, 0.06 + k * 0.215, -z + 0.022], [x - 0.03, 0.265 + k * 0.215, -z + 0.04], { all: t, front: 'home_drawer' }, { fit: { front: true }, collide: false });
if (p.pc !== false) {
c.box([-0.36, h + 0.14, 0.12], [0.2, h + 0.48, 0.15], { all: 'trim_black', front: 'tv' }, { fit: { front: true }, collide: false, emissive: true }); c.box([-0.11, h, 0.13], [-0.05, h + 0.16, 0.17], 'trim_black', NC); c.box([-0.2, h, 0.06], [0.04, h + 0.015, 0.22], 'trim_black', NC);
c.box([-0.3, h, -0.2], [0.1, h + 0.02, -0.06], { all: 'trim_black', top: 'gate_white' }, { fit: { top: [2, 1] }, collide: false }); c.box([0.16, h, -0.17], [0.22, h + 0.03, -0.07], 'trim_black', NC);
c.box([-x + 0.1, 0.02, -0.14], [-x + 0.28, 0.44, 0.24], 'trim_black', NC);
}
if (p.papers !== false) { c.box([x - 0.34, h, -0.2], [x - 0.12, h + 0.025, 0.08], 'fabric_white', NC); c.box([x - 0.31, h + 0.025, -0.16], [x - 0.09, h + 0.032, 0.12], 'laundry_enamel', NC); c.box([-x + 0.12, h, -0.12], [-x + 0.2, h + 0.1, -0.04], 'bin_red', NC); c.box([-x + 0.2, h + 0.03, -0.09], [-x + 0.23, h + 0.08, -0.07], 'bin_red', NC); }
c.solid([-x, 0, -z], [x, h, z]);
});
})();
;
(function () {
'use strict';
const P = G.props, { IN, NC, legs, xf } = P.lib;
G.content.furniture('yard_tools', { category: 'garage' }, (c, p) => {
const w = p.w || 1.5; c.box([-w / 2, 1.5, 0], [w / 2, 1.6, 0.03], 'home_oak', NC); const n = 5;
for (let k = 0; k < n; k++) {
const x = -w / 2 + 0.15 + (w - 0.3) * k / (n - 1), z = -0.05; c.box([x - 0.04, 1.53, -0.07], [x + 0.04, 1.56, 0], 'metal', NC); c.tube([[x, 0.28, z], [x, 1.72 - 0.06 * (k % 3), z]], 0.014, k % 2 ? 'home_oak' : 'wood_light');
if (k === 0) { c.box([x - 0.11, 0.05, z - 0.02], [x + 0.11, 0.33, z + 0.01], 'metal', NC); c.box([x - 0.08, 0.0, z - 0.02], [x + 0.08, 0.05, z + 0.01], 'metal', NC); }
else if (k === 1) for (let j = -3; j <= 3; j++) c.tube([[x, 0.36, z], [x + j * 0.055, 0.06, z - 0.02], [x + j * 0.055, 0.03, z - 0.07]], 0.006, 'utility_green');
else if (k === 2) { c.box([x - 0.2, 0.05, z - 0.05], [x + 0.2, 0.36, z - 0.02], 'agility_blue', NC); c.box([x - 0.2, 0.03, z - 0.09], [x + 0.2, 0.07, z - 0.02], 'metal', NC); }
else if (k === 3) { c.box([x - 0.16, 0.24, z - 0.02], [x + 0.16, 0.28, z + 0.02], 'metal', NC); for (let j = 0; j < 7; j++) c.box([x - 0.155 + j * 0.05, 0.17, z - 0.02], [x - 0.143 + j * 0.05, 0.24, z - 0.005], 'metal', NC); }
else { c.box([x - 0.17, 0.22, z - 0.03], [x + 0.17, 0.28, z + 0.03], 'bin_red', NC); c.box([x - 0.16, 0.06, z - 0.03], [x + 0.16, 0.22, z + 0.03], 'crab_weave', NC); }
}
c.solid([-w / 2, 0, -0.1], [w / 2, 1.6, 0.03]);
});
})();
;
G.content.finish();
(function () {
'use strict';
const SUN = (() => { const v = [-0.45, 0.8, -0.4], l = Math.hypot(...v); return v.map((q) => q / l); })();
function slopeLight(a, b, c) {
const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map((q) => q / l); if (n[1] < 0) n = n.map((q) => -q);
const d = n[0] * SUN[0] + n[1] * SUN[1] + n[2] * SUN[2];
return Math.max(0.5, Math.min(1.15, 1 + 1.1 * (d - SUN[1])));
}
function clipHalf(q, k, v, less) {
const out = [], inside = (p) => (less ? p[k] <= v + 1e-9 : p[k] >= v - 1e-9);
for (let i = 0; i < q.length; i++) {
const a = q[i], b = q[(i + 1) % q.length], ia = inside(a), ib = inside(b);
if (ia) out.push(a);
if (ia !== ib) { const t = (v - a[k]) / (b[k] - a[k]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); }
}
return out;
}
const area = (q) => { let s = 0; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; s += a[0] * b[2] - b[0] * a[2]; } return Math.abs(s) / 2; };
function cutRect(q, r) {
const out = []; let rest = q;
const take = (p) => { if (p.length >= 3 && area(p) > 1e-5) out.push(p); };
take(clipHalf(rest, 0, r.x0, true)); rest = clipHalf(rest, 0, r.x0, false);
take(clipHalf(rest, 0, r.x1, false)); rest = clipHalf(rest, 0, r.x1, true);
take(clipHalf(rest, 2, r.z0, true)); rest = clipHalf(rest, 2, r.z0, false);
take(clipHalf(rest, 2, r.z1, false));
return out;
}
function clipDiag(q, over) {
const out = [], f = (p) => (over ? p[0] - p[1] : p[1] - p[0]);
for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], fa = f(a), fb = f(b); if (fa >= -1e-9) out.push(a); if ((fa > 1e-9 && fb < -1e-9) || (fa < -1e-9 && fb > 1e-9)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }
return out;
}
function everyStep(P, want) {
const out = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], n = Math.round(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * FINE); out.push(a); if (n > 1 && want(a, b)) for (let k = 1; k < n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); }
return out;
}
function fan(mb, P, uv, tex, o) {
if (P.length === 3) { mb.poly(P, P.map(uv), tex, o); return; } const c = [0, 1, 2].map((k) => P.reduce((t, p) => t + p[k], 0) / P.length);
for (let i = 0; i < P.length; i++) { const t = [c, P[i], P[(i + 1) % P.length]]; mb.poly(t, t.map(uv), tex, o); }
}
const FINE = 4;
class Terrain {
constructor(site) {
this.site = site; this.cs = 0.5;
const b = site.terrainBounds; this.b = b;
this.nx = Math.round((b.x1 - b.x0) / this.cs); this.nz = Math.round((b.z1 - b.z0) / this.cs);
this.h = new Float32Array((this.nx + 1) * (this.nz + 1));
for (let j = 0; j <= this.nz; j++) for (let i = 0; i <= this.nx; i++)
this.h[j * (this.nx + 1) + i] = site.height(b.x0 + i * this.cs, b.z0 + j * this.cs);
this.hole = new Uint8Array(this.nx * this.nz); this.part = new Map();
for (let j = 0; j < this.nz; j++) for (let i = 0; i < this.nx; i++) {
const x0 = b.x0 + i * this.cs, z0 = b.z0 + j * this.cs;
const inHole = (x, z) => site.holes.some((r) => x >= r.x0 - 1e-6 && x <= r.x1 + 1e-6 && z >= r.z0 - 1e-6 && z <= r.z1 + 1e-6);
const c = this.cs;
if (inHole(x0, z0) && inHole(x0 + c, z0) && inHole(x0, z0 + c) && inHole(x0 + c, z0 + c) && inHole(x0 + c / 2, z0 + c / 2)) { this.hole[j * this.nx + i] = 1; continue; }
const over = site.holes.filter((r) => r.x0 < x0 + c - 1e-6 && r.x1 > x0 + 1e-6 && r.z0 < z0 + c - 1e-6 && r.z1 > z0 + 1e-6);
if (over.length) this.part.set(j * this.nx + i, over);
}
}
heightAt(x, z) {
const b = this.b; const fx = (x - b.x0) / this.cs, fz = (z - b.z0) / this.cs;
const i = Math.floor(fx), j = Math.floor(fz);
if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) return this.site.height(x, z);
if (this.hole[j * this.nx + i]) return null;
const pr = this.part.get(j * this.nx + i);
if (pr && pr.some((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1)) return null;
const tx = fx - i, tz = fz - j, W = this.nx + 1;
const h00 = this.h[j * W + i], h10 = this.h[j * W + i + 1], h01 = this.h[(j + 1) * W + i], h11 = this.h[(j + 1) * W + i + 1];
if (tx > tz) return h00 + (h10 - h00) * tx + (h11 - h10) * tz;
return h00 + (h11 - h01) * tx + (h01 - h00) * tz;
}
pieces(i, j) {
const key = j * this.nx + i, C = this.cut; if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) return null; if (C && C.has(key)) return C.get(key);
const cs = this.cs, x0 = this.b.x0 + i * cs, z0 = this.b.z0 + j * cs, s = cs / FINE, W = this.nx + 1, S = this.site, n = FINE - 1; let out = null;
const h = [this.h[j * W + i], this.h[j * W + i + 1], this.h[(j + 1) * W + i], this.h[(j + 1) * W + i + 1]], at = (u, v) => G.ground.at(S, x0 + (u + 0.5) * s, z0 + (v + 0.5) * s);
if (!this.hole[key] && !this.part.has(key) && Math.max(...h) - Math.min(...h) <= 0.9 && !(S.painted && S.painted(x0 + cs / 2, z0 + cs / 2))) {
const a = at(0, 0); if (at(n, 0) !== a || at(0, n) !== a || at(n, n) !== a || at(1, 2) !== a) { out = []; for (let v = 0; v < FINE; v++) for (let u = 0; u < FINE; u++) out.push(at(u, v)); }
}
if (C) C.set(key, out); return out;
}
build(mb) { this.buildCells(mb, 0, 0, this.nx, this.nz); this.buildSkirt(mb); }
buildCells(mb, ci0, cj0, ci1, cj1) {
const b = this.b, cs = this.cs, W = this.nx + 1, site = this.site;
mb.light = 1.0; this.cut = new Map();
for (let j = cj0; j < cj1; j++) for (let i = ci0; i < ci1; i++) {
if (this.hole[j * this.nx + i]) continue;
const x0 = b.x0 + i * cs, z0 = b.z0 + j * cs, x1 = x0 + cs, z1 = z0 + cs;
const h00 = this.h[j * W + i], h10 = this.h[j * W + i + 1], h01 = this.h[(j + 1) * W + i], h11 = this.h[(j + 1) * W + i + 1];
const steep = Math.max(h00, h10, h01, h11) - Math.min(h00, h10, h01, h11) > 0.9;
const tex = steep ? 'retaining_wall' : site.groundTex(x0 + cs / 2, z0 + cs / 2);
const v00 = [x0, h00, z0], v10 = [x1, h10, z0], v01 = [x0, h01, z1], v11 = [x1, h11, z1];
const uv = (v) => (steep ? [v[0] + v[2], -v[1]] : [v[0], v[2]]);
const dh = site.terrainEdits && site.terrainEdits.dh;
const edited = !steep && dh && (dh[i + ',' + j] || dh[i + 1 + ',' + j] || dh[i + ',' + (j + 1)] || dh[i + 1 + ',' + (j + 1)]);
const lit = (a, b2, c) => edited ? { light: slopeLight(a, b2, c) } : steep ? { flat: true, light: 0.8 } : {};
const pr = this.part.get(j * this.nx + i);
if (pr) {
for (const T of [[v00, v10, v11], [v00, v11, v01]]) {
let polys = [T]; for (const r of pr) polys = polys.flatMap((q) => cutRect(q, r));
const [A, B, C] = T, u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
const nrm = { nx: u[1] * w[2] - u[2] * w[1], ny: u[2] * w[0] - u[0] * w[2], nz: u[0] * w[1] - u[1] * w[0] };
const o = Object.assign(nrm, lit(A, B, C));
for (const q of polys) for (let k = 1; k < q.length - 1; k++) { const t3 = [q[0], q[k], q[k + 1]]; mb.poly(t3, t3.map(uv), tex, o); }
}
continue;
}
const id = this.pieces(i, j);
if (id) {
const s = cs / FINE, L0 = lit(v00, v10, v11), L1 = lit(v00, v11, v01), done = new Set();
for (let v = 0; v < FINE; v++) for (let u = 0; u < FINE; u++) {
if (done.has(v * FINE + u)) continue; const k = id[v * FINE + u]; let w = u + 1, h = v + 1;
while (w < FINE && id[v * FINE + w] === k && !done.has(v * FINE + w)) w++;
for (; h < FINE; h++) { let ok = true; for (let q = u; q < w; q++) if (id[h * FINE + q] !== k || done.has(h * FINE + q)) ok = false; if (!ok) break; }
for (let a = v; a < h; a++) for (let q = u; q < w; q++) done.add(a * FINE + q);
const tx = site.groundTex(x0 + (u + w) / 2 * s, z0 + (v + h) / 2 * s), Q = [[u, v], [w, v], [w, h], [u, h]].map((p) => [p[0] / FINE, p[1] / FINE]);
for (const over of [true, false]) {
const P = clipDiag(Q, over); if (P.length < 3) continue;
const pts = everyStep(P, () => true).map(([a, b2]) => [x0 + a * cs, over ? h00 + (h10 - h00) * a + (h11 - h10) * b2 : h00 + (h11 - h01) * a + (h01 - h00) * b2, z0 + b2 * cs]); if (area(pts) > 1e-6) fan(mb, pts, uv, tx, over ? L0 : L1);
}
}
continue;
}
const S = [this.pieces(i, j - 1), this.pieces(i + 1, j), this.pieces(i, j + 1), this.pieces(i - 1, j)];
if (S.some(Boolean)) {
const side = (p, q) => (p[1] === 0 && q[1] === 0 && S[0]) || (p[0] === 1 && q[0] === 1 && S[1]) || (p[1] === 1 && q[1] === 1 && S[2]) || (p[0] === 0 && q[0] === 0 && S[3]);
for (const [T, L, over] of [[[[0, 0], [1, 0], [1, 1]], lit(v00, v10, v11), true], [[[0, 0], [1, 1], [0, 1]], lit(v00, v11, v01), false]]) fan(mb, everyStep(T, side).map(([a, b2]) => [x0 + a * cs, over ? h00 + (h10 - h00) * a + (h11 - h10) * b2 : h00 + (h11 - h01) * a + (h01 - h00) * b2, z0 + b2 * cs]), uv, tex, L);
continue;
}
mb.poly([v00, v10, v11], [uv(v00), uv(v10), uv(v11)], tex, lit(v00, v10, v11));
mb.poly([v00, v11, v01], [uv(v00), uv(v11), uv(v01)], tex, lit(v00, v11, v01));
}
}
buildSkirt(mb) {
const b = this.b, site = this.site;
const F = 400;
const skirt = (ax0, az0, ax1, az1) => { const y = site.height(Math.max(b.x0, Math.min(b.x1, (ax0 + ax1) / 2)), Math.max(b.z0, Math.min(b.z1, (az0 + az1) / 2))); mb.poly([[ax0, y - 0.05, az0], [ax1, y - 0.05, az0], [ax1, y - 0.05, az1], [ax0, y - 0.05, az1]],
[[ax0, az0], [ax1, az0], [ax1, az1], [ax0, az1]], 'field_grass'); };
skirt(b.x0 - F, b.z0 - F, b.x1 + F, b.z0); skirt(b.x0 - F, b.z1, b.x1 + F, b.z1 + F);
skirt(b.x0 - F, b.z0, b.x0, b.z1); skirt(b.x1, b.z0, b.x1 + F, b.z1);
}
}
G.Terrain = Terrain;
})();
;
(function () {
'use strict';
const K = G.arch, IN = K.IN, OUT = K.OUT;
class World {
constructor(renderer, physics, opts) {
this.r = renderer; this.ph = physics; this.doorDefs = []; this.staticSprites = []; this.opts = opts || {};
G.services.register('world', this);
}
mb() { return new G.MeshBuilder((n) => this.r.layerOf(n)); }
buildTerrainChunks(n) {
const T = this.terrain, was = this.opts.ground; this.terrainChunkN = n;
if (was && was.terrain === T) { this.terrainChunks = was.chunks; return; }
this.terrainChunks = new Map();
for (let cj = 0; cj < T.nz; cj += n) for (let ci = 0; ci < T.nx; ci += n) this.rebuildTerrainChunk(ci / n, cj / n);
const mb = this.mb(); T.buildSkirt(mb); this.terrainChunks.set('skirt', this.r.addStatic(mb.toArrays()));
}
rebuildTerrainChunk(a, c) {
const T = this.terrain, n = this.terrainChunkN, key = a + ',' + c, old = this.terrainChunks.get(key);
if (old) this.r.removeStatic(old);
const mb = this.mb(); T.buildCells(mb, a * n, c * n, Math.min(T.nx, (a + 1) * n), Math.min(T.nz, (c + 1) * n));
this.terrainChunks.set(key, this.r.addStatic(mb.toArrays()));
}
build() {
const t0 = performance.now();
const site = G.data.site, house = G.data.house;
this.terrain = (this.opts.ground && this.opts.ground.terrain) || new G.Terrain(site); this.ph.terrain = this.terrain;
const mb = this.mb(); if (!this.opts.pieces) mb.faces = [];
G.arch.glassOut = this.glass = [];
if (this.opts.terrainChunk) this.buildTerrainChunks(this.opts.terrainChunk);
else this.terrain.build(mb);
this.buildHouse(mb, house);
this.buildSite(mb, site);
if (site.outbuilding) this.buildOutbuilding(mb, site.outbuilding);
if (!this.opts.pieces) this.buildProps(mb);
if (mb.faces) G.hidden = mb.dropHidden((l) => !!(this.r.cutoutLayers && this.r.cutoutLayers.has(l))); const A = mb.toArrays(); if (!this.opts.pieces) { this.tuckUnder(A.opaque); A.opaque = G.sealSeams(A.opaque); }
this.r.addStatic(A); G.arch.glassOut = null;
for (const p of this.glass) { p.dyn = this.r.createDynamic(p.mb.toArrays()); p.mb = null; }
if (this.opts.pieces) this.refurnish(); else this.buildSprites();
this.stats = { verts: mb.vertexCount, colliders: this.ph.colliders.length, ms: performance.now() - t0 };
G.events.emit('world:built', this.stats);
return this;
}
tuckUnder(a) {
const H = this.house, S = 8, D = 0.05; let n = 0;
for (const name in H.levels) {
const Y = H.levels[name].y, R = H.rooms.filter((r) => r.lv === name).map((r) => r.rect), top = new Set(H.rooms.map((r) => this.r.layerOf(r.floor))); if (!R.length) continue;
const inR = (x, z) => R.some((r) => x >= r[0] && x <= r[2] && z >= r[1] && z <= r[3]), e = 0.02, seen = new Map(), under = (x, z) => { const k = Math.round(x * 200) * 100003 + Math.round(z * 200); let v = seen.get(k); if (v === undefined) seen.set(k, (v = inR(x - e, z - e) && inR(x + e, z - e) && inR(x - e, z + e) && inR(x + e, z + e))); return v; };
for (let i = 0; i < a.length; i += 3 * S) {
const y0 = a[i + 1], y1 = a[i + S + 1], y2 = a[i + 2 * S + 1], hi = Math.max(y0, y1, y2), lo = Math.min(y0, y1, y2); if (Math.abs(hi - Y) > 0.0015) continue; const flat = hi - lo < 0.0015; if (flat ? top.has(Math.round(a[i + 5])) : lo > Y - 0.08) continue;
for (let k = 0; k < 3; k++) { const o = i + k * S; if (Math.abs(a[o + 1] - Y) < 0.0015 && under(a[o], a[o + 2])) { a[o + 1] = Y - D; n++; } }
}
}
G.tucked = n;
}
buildProps(mb) {
G.props.crabsOut = this.crabs = [];
G.props.tanksOut = this.tanks = [];
G.props.firesOut = this.fires = [];
this.usables = [];
for (const p of G.data.props) {
this.seat(p); const P = G.props, use = P.useOf(p); if (!use) { P.build(mb, this.ph, p); continue; }
const q = { p, use, boxes: [], hinges: [], dyn: null }, rec = Object.create(this.ph); rec.add = (b) => { const c = this.ph.add(b); q.boxes.push(c); return c; };
if (use.after === 'vanish') { const own = this.mb(); P.build(own, rec, p); q.dyn = this.r.createDynamic(own.toArrays()); }
else { P.hingesOut = use.after === 'open' ? q.hinges : null; try { P.build(mb, rec, p); } finally { P.hingesOut = null; } for (const h of q.hinges) h.dyn = this.r.createDynamic(h.arrays); }
this.usables.push(q);
}
G.props.firesOut = null;
}
seat(p) { if (p.at[1] === null) p.at = [p.at[0], G.data.site.height(p.at[0], p.at[2]), p.at[2]]; }
refurnish() {
const P = G.props, ph = this.ph, old = World.PIECES, now = new Map(), parts = [];
if (this.propMesh) { this.r.removeStatic(this.propMesh); ph.removeGroup('things'); }
ph.grp = 'things'; this.crabs = []; this.tanks = []; this.fires = [];
for (const p of G.data.props) {
this.seat(p); const key = JSON.stringify(p); let c = now.get(key) || old.get(key);
if (!c) {
const mb = this.mb(), boxes = [], was = [P.crabsOut, P.tanksOut, P.firesOut]; c = { boxes, fires: [] };
P.crabsOut = []; P.tanksOut = []; P.firesOut = c.fires;
try { P.build(mb, { add: (b) => { boxes.push(b); return b; }, colliders: [] }, p); } finally { [P.crabsOut, P.tanksOut, P.firesOut] = was; }
Object.assign(c, mb.toArrays());
}
now.set(key, c); parts.push(c); for (const b of c.boxes) ph.add(Object.assign({}, b)); this.fires.push(...c.fires);
}
World.PIECES = now;
const join = (k) => { const a = new Float32Array(parts.reduce((n, c) => n + c[k].length, 0)); let o = 0; for (const c of parts) { a.set(c[k], o); o += c[k].length; } return a; };
this.propMesh = this.r.addStatic({ opaque: join('opaque'), trans: join('trans') });
this.staticSprites = []; this.buildSprites(); ph.grp = null;
}
buildHouse(mb, H) {
const T = H.extT;
const opsFor = (lv, horiz, line, s0, s1, tol) => H.openings.filter((o) => {
if (o.lv !== lv) return false;
const c = horiz ? o.at[1] : o.at[0], s = horiz ? o.at[0] : o.at[1];
return Math.abs(c - line) < tol && s > s0 && s < s1;
}).map((o) => this._op(o, H.levels[lv], horiz));
if (!H.footprints) G.walls.refresh(H);
this.bays = K.bays(H);
for (const [lvName, lv] of Object.entries(H.levels)) {
const fp = H.footprints[lvName] || { face: [], centre: [] };
const ws = H.walls[lvName] || [], joints = K.wallJoints(ws, H.intT);
ws.forEach((w, i) => this._wall(mb, H, lvName, lv, w, opsFor, joints[i], fp));
const rms = H.rooms.filter((r) => r.lv === lvName);
const meets = (r, o, k) => (k === 'w' ? Math.abs(o[2] - r[0]) < 1e-3 && o[1] < r[3] && o[3] > r[1] : k === 'e' ? Math.abs(o[0] - r[2]) < 1e-3 && o[1] < r[3] && o[3] > r[1]
: k === 'n' ? Math.abs(o[3] - r[1]) < 1e-3 && o[0] < r[2] && o[2] > r[0] : Math.abs(o[1] - r[3]) < 1e-3 && o[0] < r[2] && o[2] > r[0]);
for (const rm of rms) {
K.slab(mb, this.ph, { rect: rm.rect, y0: lv.y - 0.3, y1: lv.y, top: rm.floor, bottom: lvName === 'lower' ? null : (rm.bottom || 'ceiling'),
light: IN, lightBottom: rm.bottom === 'wood_joists' ? 0.8 : IN, sides: rm.sides, skipSides: rm.skipSides, side: rm.side || 'trim_white', tag: 'floor' });
const r = rm.rect, e = 0.05, x = (k) => (rms.some((o) => o !== rm && meets(r, o.rect, k)) ? e : 0);
mb.rect('y', lv.y - 0.02, r[0] - x('w'), r[2] + x('e'), r[1] - x('n'), r[3] + x('s'), rm.floor, { light: IN, normalSign: 1 });
}
for (const L of fp.loops || []) K.cornerBoards(mb, L.face, lvName === 'lower' ? lv.y : lv.y + 0.025, lvName === 'lower' ? lv.top + 0.025 : (q) => { const b = this.bays.find((v) => v.lv === lvName && q[0] > v.box[0] - 0.2 && q[0] < v.box[2] + 0.2 && q[1] > v.box[1] - 0.2 && q[1] < v.box[3] - 0.2); return b ? b.y1 - 0.02 : lv.top - 0.3; }, 'trim_white');
}
this._overhangs(mb, H);
for (const w of H.walls.all || []) this._wall(mb, H, null, { y: w[4].y0, top: w[4].y1, wall: 'wall_grey' }, w, opsFor, null, null);
for (const c of H.ceilings) K.slab(mb, this.ph, { rect: c.rect, y0: c.y, y1: c.top, top: c.topTex || 'dirt', bottom: c.bottom || 'ceiling', light: IN, walkable: false, tag: 'ceiling' });
for (const b of this.bays) this._bay(mb, H, b);
for (const s of H.stairs) K.stairs(mb, this.ph, s);
for (const l of H.landings) K.slab(mb, this.ph, { rect: l.rect, y0: l.y0, y1: l.y1, top: l.top, bottom: l.bottom || 'ceiling', sides: true, side: l.side || 'trim_white', light: IN });
for (const r of H.railings) K.railing(mb, this.ph, r.a, r.b, r.y, 0.95, r.tex, IN);
for (const r of H.stairRails || []) K.stairRail(mb, this.ph, r, IN);
for (const f of H.fascia || []) mb.box(f.min, f.max, f.tex || 'trim_white', { light: IN });
this.roofCuts = K.roofCuts(H);
H.roofs.forEach((r, i) => { K.roofOwner = { k: 'roof', i: r._i ?? i }; this._roof(mb, r); });
H.sheds.forEach((s, i) => { K.roofOwner = { k: 'shed', i: s._i ?? i }; K.shedRoof(mb, this.ph, s); });
K.roofOwner = null;
for (const d of H.dormerWalls) mb.box(d.min, d.max, { side: d.tex || H.extTex, top: 'shingles', bottom: 'soffit' }, { light: OUT });
for (const g of H.gableWindows) { if (g.axis === 'x') mb.rect('x', g.x, g.z0, g.z1, g.y0, g.y1, g.tex, { fit: [1, 1], light: 1, flat: true }); else mb.rect('z', g.z, g.x1, g.x0, g.y0, g.y1, g.tex, { fit: [1, 1], light: 1, flat: true }); }
for (const g of H.gates) this.doorDefs.push(Object.assign({ y1: g.y0 + 0.8 }, g));
this.house = H;
}
_bay(mb, H, b) {
const lv = H.levels[b.lv], [x0, z0, x1, z1] = b.box, y = b.y1 - 0.06, r = b.roof, alongX = r.axis === 'x', far = r.end === 'open';
const rc = Math.min(lv.top, ...H.ceilings.filter((c) => c.y > lv.y + 1.8 && c.y < lv.top && c.rect[0] < x1 && c.rect[2] > x0 && c.rect[1] < z1 + 0.5 && c.rect[3] > z0 - 0.5).map((c) => c.y));
const at = alongX ? (far ? x1 : x0) : far ? z1 : z0, s = far ? 1 : -1;
const strip = (d0, d1, ya, yb, side, light) => { if (yb - ya < 0.005) return; const p = at + d0 * s, q = at + d1 * s, lo = Math.min(p, q), hi = Math.max(p, q);
mb.box(alongX ? [lo, ya, z0] : [x0, ya, lo], alongX ? [hi, yb, z1] : [x1, yb, hi], { side, top: side, bottom: 'ceiling' }, { light }); };
const R = [x0, z0, x1, z1]; R[alongX ? (far ? 2 : 0) : far ? 3 : 1] = at - 0.06 * s;
K.slab(mb, this.ph, { rect: R, y0: y, y1: y + 0.05, top: 'dirt', bottom: 'ceiling', light: IN, walkable: false, tag: 'ceiling' });
if (y > rc) strip(-0.12, 0, rc, b.y1, lv.wall, IN);
if (b.y1 < lv.top) { strip(-0.07, 0.125, y - 0.01, lv.top, lv.wall, IN); strip(-0.125, 0, b.y1, lv.top, H.extTex, OUT); }
}
_overhangs(mb, H) {
const inside = (x, z, ol) => { let c = false; for (let i = 0, j = ol.length - 1; i < ol.length; j = i++) { const a = ol[i], b = ol[j]; if ((a[1] > z) !== (b[1] > z) && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
for (const [lvName, below] of [['main', 'lower'], ['upper', 'main']]) {
const fp = H.footprints[lvName] || { face: [], faceT: [] }, ol = fp.face, under = H.outline[below] || [], y = H.levels[lvName].y; if (under.length < 3 || ol.length < 3) continue;
for (let i = 0; i < ol.length; i++) {
const a = ol[i], b = ol[(i + 1) % ol.length], dx = Math.sign(b[0] - a[0]), dz = Math.sign(b[1] - a[1]); if ((dx && dz) || (!dx && !dz)) continue; const T = fp.faceT[i] || H.extT;
const L = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]), nx = dz, nz = -dx, n = Math.max(1, Math.round(L / 0.1)); let run = null;
const held = (x, z) => (H.walls[below] || []).some((w) => { const wx = w[2] - w[0], wz = w[3] - w[1], l2 = wx * wx + wz * wz, u = l2 ? Math.max(0, Math.min(1, ((x - w[0]) * wx + (z - w[1]) * wz) / l2)) : 0; return ((w[4] || {}).t || H.intT) > T - 0.02 && !((w[4] || {}).y1 < y - 0.31) && Math.hypot(x - w[0] - wx * u, z - w[1] - wz * u) < 0.03; });
const over = (t) => !held(a[0] + dx * t - nx * T / 2, a[1] + dz * t - nz * T / 2) && inside(a[0] + dx * t + nx * 0.3, a[1] + dz * t + nz * 0.3, under);
const flush = (t) => { if (run === null) return; const p = [a[0] + dx * run + nx * 0.02, a[1] + dz * run + nz * 0.02], q = [a[0] + dx * t - nx * T, a[1] + dz * t - nz * T];
mb.box([Math.min(p[0], q[0]), y - 0.297, Math.min(p[1], q[1])], [Math.max(p[0], q[0]), y, Math.max(p[1], q[1])], { side: 'trim_white', bottom: 'ceiling', top: 'trim_white' }, { light: IN }); run = null; };
for (let k = 0; k < n; k++) { const t = (k + 0.5) / n * L; if (over(t)) { if (run === null) run = k / n * L; } else flush(k / n * L); } flush(L);
}
for (let i = 0; i < ol.length; i++) {
const a = ol[i], b = ol[(i + 1) % ol.length], dx = Math.sign(b[0] - a[0]), dz = Math.sign(b[1] - a[1]); if ((dx && dz) || (!dx && !dz)) continue; const T = fp.faceT[i] || H.extT;
const L = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]), nx = dz, nz = -dx, n = Math.max(1, Math.round(L / 0.1)); let run = null;
const free = (t) => { const x = a[0] + dx * t - nx * T / 2, z = a[1] + dz * t - nz * T / 2; return !inside(x, z, under) && (lvName !== 'main' || G.data.site.height(x + nx * 0.4, z + nz * 0.4) < y - 0.8); };
const flush = (t) => { if (run === null) return; const p = [a[0] + dx * run, a[1] + dz * run], q = [a[0] + dx * t, a[1] + dz * t], o = [p[0] + nx * 0.025, p[1] + nz * 0.025], e = [q[0] - nx * T, q[1] - nz * T];
mb.box([Math.min(o[0], e[0]), y - 0.3, Math.min(o[1], e[1])], [Math.max(o[0], e[0]), y + 0.02, Math.max(o[1], e[1])], { side: 'trim_white', bottom: 'ceiling', top: 'trim_white' }, { light: OUT }); run = null; };
for (let k = 0; k < n; k++) { const t = (k + 0.5) / n * L; if (free(t)) { if (run === null) run = k / n * L; } else flush(k / n * L); } flush(L);
}
this._floorEdges(mb, H, lvName, below, y, under, inside);
}
}
_floorEdges(mb, H, lvName, below, y, under, inside) {
const slabs = H.rooms.filter((r) => r.lv === lvName).map((r) => r.rect).concat(H.ceilings.filter((c) => Math.abs(c.top - y) < 0.06).map((c) => c.rect), H.landings.filter((l) => Math.abs(l.y1 - y) < 0.02).map((l) => l.rect));
const floor = (x, z) => slabs.some((r) => x > r[0] - 1e-6 && x < r[2] + 1e-6 && z > r[1] - 1e-6 && z < r[3] + 1e-6);
const runs = (L, test, put) => { const n = Math.max(1, Math.round(L / 0.05)); let run = null; for (let k = 0; k <= n; k++) { const on = k < n && test((k + 0.5) / n * L); if (on && run === null) run = k / n * L; else if (!on && run !== null) { put(run, k / n * L); run = null; } } };
const box = (x0, z0, x1, z1, side = 'trim_white') => { mb.box([x0, y - 0.3, z0], [x1, y - 0.001, z1], { side, bottom: 'ceiling', top: side }, { light: IN, skip: 't' }); mb.rect('y', y - 0.001, x0, x1, z0, z1, side, { light: IN * 0.85, flat: true, normalSign: 1 }); };
for (const rm of H.rooms) {
if (rm.lv !== lvName) continue; const [x0, z0, x1, z1] = rm.rect, e = 0.03;
for (const [c, o] of [[z0, -1], [z1, 1]]) runs(x1 - x0, (t) => !floor(x0 + t, c + o * e) && inside(x0 + t, c + o * e, under), (p, q) => box(x0 + p, Math.min(c, c + o * 0.025), x0 + q, Math.max(c, c + o * 0.025)));
for (const [c, o] of [[x0, -1], [x1, 1]]) runs(z1 - z0, (t) => !floor(c + o * e, z0 + t) && inside(c + o * e, z0 + t, under), (p, q) => box(Math.min(c, c + o * 0.025), z0 + p, Math.max(c, c + o * 0.025), z0 + q));
}
for (const w of H.walls[lvName] || []) {
const X = Math.abs(w[1] - w[3]) < 1e-6; if (!X && Math.abs(w[0] - w[2]) > 1e-6) continue;
const T = (w[4] || {}).t || H.intT, c = X ? w[1] : w[0], E = Math.min(T, H.intT) / 2, s0 = Math.min(w[X ? 0 : 1], w[X ? 2 : 3]) - E, L = Math.abs(X ? w[2] - w[0] : w[3] - w[1]) + E * 2, P = (t, o) => (X ? [s0 + t, c + o] : [c + o, s0 + t]);
const held = (x, z) => (H.walls[below] || []).some((v) => { const vx = v[2] - v[0], vz = v[3] - v[1], l2 = vx * vx + vz * vz, u = l2 ? Math.max(0, Math.min(1, ((x - v[0]) * vx + (z - v[1]) * vz) / l2)) : 0; return ((v[4] || {}).t || H.intT) > T - 0.02 && !((v[4] || {}).y1 < y - 0.31) && Math.hypot(x - v[0] - vx * u, z - v[1] - vz * u) < 0.03; });
runs(L, (t) => { const m = P(t, 0), a = P(t, -T / 2 + 0.01), b = P(t, T / 2 - 0.01); return (!floor(...a) || !floor(...b)) && inside(...a, under) && inside(...b, under) && !held(...m); },
(p, q) => { const a = P(p, -T / 2 - 0.004), b = P(q, T / 2 + 0.004); box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), H.levels[lvName].wall); });
}
}
_op(o, lv, horiz) {
return Object.assign({}, o, { s: horiz ? o.at[0] : o.at[1], sill: lv.y + (o.sill || 0), head: lv.y + (o.head || 2.1) });
}
_wall(mb, H, lvName, lv, w, opsFor, joint, fp) {
const opt = w[4] || {};
const t = opt.t || H.intT, a = [w[0], w[1]], b = [w[2], w[3]];
const out = fp ? G.walls.sides(w, fp) : { L: false, R: false };
if (joint && (joint[0] || joint[1])) {
const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
a[0] -= ux * joint[0]; a[1] -= uz * joint[0]; b[0] += ux * joint[1]; b[1] += uz * joint[1];
}
const bay = lvName && this.bays.find((v) => v.lv === lvName && v.walls.includes(w));
const texL = opt.texL || (out.L ? H.extTex : lv.wall), texR = opt.texR || (out.R ? H.extTex : lv.wall);
const extSide = out.L && !out.R ? 'L' : out.R && !out.L ? 'R' : undefined;
const base = { a, b, t, y0: opt.y0 ?? lv.y, y1: opt.y1 ?? (bay ? bay.y1 : lv.top), texL, texR, lightL: out.L ? OUT : IN, lightR: out.R ? OUT : IN, extSide, capEnds: true,
endTex: out.L && out.R ? 'trim_white' : (out.L ? texR : out.R ? texL : lv.wall) };
const horiz = Math.abs(a[1] - b[1]) < 1e-6, line = horiz ? a[1] : a[0];
const angled = !horiz && Math.abs(a[0] - b[0]) > 1e-6;
if (angled) { K.wall(mb, this.ph, Object.assign(base, { ops: [] }), this.doorDefs); return; }
const s0 = Math.min(horiz ? a[0] : a[1], horiz ? b[0] : b[1]), s1 = Math.max(horiz ? a[0] : a[1], horiz ? b[0] : b[1]);
const ops = lvName ? opsFor(lvName, horiz, line, s0, s1, t / 2 + 0.06) : [];
if (bay) for (const o of ops) { o.head = Math.min(o.head, bay.y1 - 0.12); o.sill = Math.min(o.sill, o.head - 0.2); }
K.wall(mb, this.ph, Object.assign(base, { ops }), this.doorDefs);
if (lvName && opt.base !== false) for (const left of [true, false]) if (left ? out.L : out.R) this._baseBand(mb, a, b, t, left, base.y0, base.y1, ops);
if (lvName === 'upper' && !out.L && !out.R) {
const c = horiz ? a[1] : a[0], rooms = H.rooms.filter((r) => r.lv === 'upper');
const has = (x, z) => rooms.some((r) => x > r.rect[0] && x < r.rect[2] && z > r.rect[1] && z < r.rect[3]);
const open = (q) => { const d = t / 2 + 0.05; return horiz ? !(has(q, c - d) && has(q, c + d)) : !(has(c - d, q) && has(c + d, q)); };
const st = 0.05; let run = null;
const flush = (e) => { if (run === null) return; if (horiz) mb.rect('y', lv.y, run, e, c - t / 2, c + t / 2, lv.wall, { light: IN, normalSign: -1 }); else mb.rect('y', lv.y, c - t / 2, c + t / 2, run, e, lv.wall, { light: IN, normalSign: -1 }); run = null; };
for (let q = s0; q < s1 - 1e-6; q += st) { const e = Math.min(s1, q + st); if (open((q + e) / 2)) { if (run === null) run = q; } else flush(q); if (e >= s1) flush(e); }
flush(s1);
}
}
_baseBand(mb, a, b, t, left, y0, y1, ops) {
const S = G.data.site; if (!S || !S.height) return;
const horiz = Math.abs(a[1] - b[1]) < 1e-6; if (!horiz && Math.abs(a[0] - b[0]) > 1e-6) return;
const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.05) return;
const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, k = left ? 1 : -1, nx = uz * k, nz = -ux * k;
const face = t / 2, ground = (s) => S.height(a[0] + ux * s + nx * (face + 0.3), a[1] + uz * s + nz * (face + 0.3));
const n = Math.max(1, Math.round(L / 0.5)), piece = [];
for (let i = 0; i < n; i++) { const s0 = (i / n) * L, s1 = ((i + 1) / n) * L; piece.push({ s0, s1, g: Math.min(ground(s0 + 0.01), ground((s0 + s1) / 2), ground(s1 - 0.01)) }); }
const runs = []; for (const p of piece) { const q = runs[runs.length - 1]; if (q && Math.abs(q.g - p.g) < 0.04) q.s1 = p.s1; else runs.push(Object.assign({}, p)); }
const dir = horiz ? ux : uz, a0 = horiz ? a[0] : a[1];
const gaps = (ops || []).map((o) => ({ u: (o.s - a0) * dir - o.w / 2, v: (o.s - a0) * dir + o.w / 2, sill: o.sill }));
const cut = [];
for (const r of runs) {
let parts = [[r.s0, r.s1]];
for (const q of gaps) if (q.sill < r.g + 0.3) parts = parts.flatMap(([u, v]) => (q.v <= u || q.u >= v ? [[u, v]] : [[u, Math.max(u, q.u)], [Math.min(v, q.v), v]]).filter(([x, y]) => y - x > 0.02));
for (const [u, v] of parts) cut.push({ s0: u, s1: v, g: r.g });
}
for (const r of cut) {
const lo = Math.max(y0 - 0.05, r.g - 0.1), hi = Math.min(y1 + 0.02, r.g + 0.3); if (hi - lo < 0.08 || r.g < y0 - 0.02) continue;
const e0 = r.s0 < 1e-6 ? -0.02 : 0, e1 = r.s1 > L - 1e-6 ? 0.02 : 0;
const p0 = [a[0] + ux * (r.s0 + e0) + nx * face, a[1] + uz * (r.s0 + e0) + nz * face], p1 = [a[0] + ux * (r.s1 + e1) + nx * (face + 0.02), a[1] + uz * (r.s1 + e1) + nz * (face + 0.02)];
mb.box([Math.min(p0[0], p1[0]), lo, Math.min(p0[1], p1[1])], [Math.max(p0[0], p1[0]), hi, Math.max(p0[1], p1[1])], 'foundation', { light: OUT });
}
}
_roof(mb, r) {
K.roof(mb, this.ph, r, this.roofCuts);
if (r.gableTrans || r.underside) {
const [X0, Z0, X1, Z1] = r.rect, W = (X1 - X0) / 2, Am = (X0 + X1) / 2, top = r.eave + W * r.pitch;
const o = r.over ?? 0.45, eo = r.eave - o * r.pitch;
if (r.underside) {
const zs = r.start === 'open' ? Z0 : Z0 - o, ze = r.end === 'open' ? Z1 : Z1 + o;
for (const side of [-1, 1]) {
const ae = side < 0 ? X0 - o : X1 + o;
const pts = [[ae, eo - 0.06, zs], [ae, eo - 0.06, ze], [Am, top - 0.06, ze], [Am, top - 0.06, zs]];
mb.poly(pts, pts.map((p) => [p[2], -Math.abs(p[0] - Am) * 1.3]), r.underside, { light: 0.78, flat: true });
}
}
}
}
buildSite(mb, S) {
const ph = this.ph;
for (const f of S.fences) {
const { a, b } = f, L = Math.hypot(b[0] - a[0], b[1] - a[1]), h = f.h || S.fence.h, tex = f.tex || 'fence_iron'; if (L < 0.05) continue;
const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], ground = (p) => S.height(p[0], p[1]);
if (f.gate) {
const X = Math.abs(a[1] - b[1]) <= Math.abs(a[0] - b[0]), k = X ? 0 : 1;
this.doorDefs.push({ kind: 'fence_gate', axis: X ? 'x' : 'z', c: a[1 - k], o0: Math.min(a[k], b[k]), o1: Math.max(a[k], b[k]), y0: ground(at(0.5)), gateH: h, name: f.name || 'Gate', tex, hinge: f.hinge, swing: f.swing, openDeg: f.openDeg, startOpen: f.startOpen, locked: f.locked });
continue;
}
const n = Math.max(1, Math.round(L / 2)), hs = []; for (let i = 0; i < n; i++) hs.push(Math.min(ground(at((i + 0.02) / n)), ground(at((i + 0.98) / n)), ground(at((i + 0.5) / n))));
for (let i = 0, j; i < n; i = j) { j = i + 1; while (j < n && Math.abs(hs[j] - hs[i]) < 0.04) j++; K.railing(mb, ph, i ? at(i / n) : a, j < n ? at(j / n) : b, hs[i], h, tex, OUT, true); }
}
for (const P of S.pools || []) this._pool(mb, P);
const H = G.data.house, deckCtx = (d) => { const lv = G.deck.level(d, H.levels); return { doorDefs: this.doorDefs, outline: H.outline[lv], wallTop: H.levels[lv].top, stairs: S.stairs, openings: H.openings, levels: H.levels }; };
for (const d of S.decks) G.deck.build(mb, ph, d, deckCtx(d));
for (const p of S.posts) K.post(mb, ph, p.x, p.z, p.y0, p.y1, p.s, p.tex || 'trim_white');
for (const r of S.railings) K.railing(mb, ph, r.a, r.b, r.y, 0.95, r.tex || 'rail_white', OUT);
for (const s of S.stairs) {
K.stairs(mb, ph, Object.assign({ light: OUT }, s));
if (s.rails) for (const a of [s.a0, s.a1]) {
const X = s.axis === 'x', at = (v) => (X ? [v[2], v[1], v[0]] : v);
const pts = [[a, s.y0 + 0.95, s.s0], [a, s.y1 + 0.95, s.s1], [a, s.y1 + 0.05, s.s1], [a, s.y0 + 0.05, s.s0]];
mb.poly(pts.map(at), [[0, 0], [Math.round(Math.abs(s.s1 - s.s0)), 0], [Math.round(Math.abs(s.s1 - s.s0)), 1], [0, 1]], 'rail_white', { light: OUT, flat: true });
const lo = Math.min(s.s0, s.s1), hi = Math.max(s.s0, s.s1);
ph.add({ min: at([a - 0.04, Math.min(s.y0, s.y1) - 0.1, lo]), max: at([a + 0.04, Math.max(s.y0, s.y1) + 1.0, hi]), walkable: false, tag: 'rail' });
}
}
for (const po of S.porticos || []) this._portico(mb, po);
for (const s of S.stoneColumns) { mb.box(s.min, s.max, s.tex || 'stone_veneer', { light: OUT }); ph.add({ min: s.min, max: s.max, walkable: false, tag: 'stone' }); }
}
_pool(mb, P) {
const ph = this.ph, [x0, z0, x1, z1] = P.rect, top = P.top, floor = top - (P.floor ?? 1.5), water = top - (P.water ?? 0.25), wallT = 0.2;
for (const [mn, mx] of [[[x0 - wallT, floor, z0 - wallT], [x1 + wallT, top, z0]], [[x0 - wallT, floor, z1], [x1 + wallT, top, z1 + wallT]],
[[x0 - wallT, floor, z0], [x0, top, z1]], [[x1, floor, z0], [x1 + wallT, top, z1]]]) {
mb.box(mn, mx, P.tile || 'pool_tile', { light: 0.9, skip: 't' }); ph.add({ min: mn, max: mx, walkable: false, tag: 'pool' });
}
K.slab(mb, ph, { rect: P.rect, y0: floor - 0.2, y1: floor, top: P.tile || 'pool_tile', light: 0.85, tag: 'pool' });
for (const s of G.siteParts.poolSteps(P)) K.slab(mb, ph, { rect: s.rect, y0: floor, y1: s.top, top: P.tile || 'pool_tile', sides: true, side: P.tile || 'pool_tile', light: 0.9 });
mb.rect('y', water, x0, x1, z0, z1, 'water', { trans: true, light: 1, flat: true, uvScale: 0.5 });
ph.addWater({ x0, z0, x1, z1, level: water });
for (const [mn, mx] of [[[x0, top - 0.6, z0 - 0.01], [x1, top + 1.2, z0 + 0.01]], [[x0, top - 0.6, z1 - 0.01], [x1, top + 1.2, z1 + 0.01]], [[x0 - 0.01, top - 0.6, z0], [x0 + 0.01, top + 1.2, z1]], [[x1 - 0.01, top - 0.6, z0], [x1 + 0.01, top + 1.2, z1]]])
ph.add({ min: mn, max: mx, walkable: false, npcOnly: true, tag: 'pool-lip' });
const c = P.coping ?? 0.35;
for (const [mn, mx] of [[[x0 - c, top - 0.05, z0 - c], [x1 + c, top + 0.04, z0]], [[x0 - c, top - 0.05, z1], [x1 + c, top + 0.04, z1 + c]],
[[x0 - c, top - 0.05, z0], [x0, top + 0.04, z1]], [[x1, top - 0.05, z0], [x1 + c, top + 0.04, z1]]]) {
mb.box(mn, mx, P.copingTex || 'pool_coping', { light: OUT }); ph.add({ min: mn, max: mx, walkable: true, tag: 'coping' });
}
}
_portico(mb, po) {
const ph = this.ph, f = po.facing || 'n', X = f === 'n' || f === 's', back = f === 'n' || f === 'w' ? 1 : -1;
const u0 = X ? Math.min(po.a[0], po.b[0]) : Math.min(po.a[1], po.b[1]), u1 = X ? Math.max(po.a[0], po.b[0]) : Math.max(po.a[1], po.b[1]);
const vc = X ? (po.a[1] + po.b[1]) / 2 : (po.a[0] + po.b[0]) / 2, y1 = po.y1, top = y1 + 0.3, archY = y1 - 0.35, depth = po.depth ?? 1.75;
const box = (ua, ub, ya, yb, va, vb, tex) => mb.box(X ? [ua, ya, Math.min(va, vb)] : [Math.min(va, vb), ya, ua], X ? [ub, yb, Math.max(va, vb)] : [Math.max(va, vb), yb, ub], tex, { light: OUT });
for (const p of [po.a, po.b]) K.post(mb, ph, p[0], p[1], po.y0, top, 0.3, po.tex || 'trim_white');
const n = 7;
for (let i = 0; i < n; i++) {
const t0 = i / n, t1 = (i + 1) / n, m0 = u0 + (u1 - u0) * t0, m1 = u0 + (u1 - u0) * t1;
const tc = (t0 + t1) / 2 * 2 - 1, yb = archY + Math.sqrt(Math.max(0, 1 - tc * tc)) * 0.45;
box(m0, m1, yb, top, vc - 0.16, vc + 0.16, po.tex || 'trim_white');
}
const va = vc - back * 0.2, vb = vc + back * depth;
box(u0 - 0.2, u1 + 0.2, top, top + 0.12, va, vb, po.tex || 'trim_white');
if (X) mb.rect('y', top, u0 - 0.2, u1 + 0.2, Math.min(va, vb), Math.max(va, vb), 'soffit', { light: 0.8, normalSign: -1, flat: true });
else mb.rect('y', top, Math.min(va, vb), Math.max(va, vb), u0 - 0.2, u1 + 0.2, 'soffit', { light: 0.8, normalSign: -1, flat: true });
}
buildOutbuilding(mb, B) {
const T = 0.2, ol = B.outline, top = B.y + B.h;
for (let i = 0; i < ol.length; i++) {
const a = ol[i], b = ol[(i + 1) % ol.length];
const dx = Math.sign(b[0] - a[0]), dz = Math.sign(b[1] - a[1]), nx = dz, nz = -dx;
const ca = [a[0] - nx * T / 2, a[1] - nz * T / 2], cb = [b[0] - nx * T / 2, b[1] - nz * T / 2];
const horiz = dz === 0, line = horiz ? a[1] : a[0];
const ops = B.openings.filter((o) => Math.abs((horiz ? o.at[1] : o.at[0]) - line) < 0.2).map((o) => Object.assign({}, o, { s: horiz ? o.at[0] : o.at[1], sill: B.y + o.sill, head: B.y + o.head, name: o.name }));
K.wall(mb, this.ph, { a: ca, b: cb, t: T, y0: B.y - 0.15, y1: top, texL: 'siding_blue', texR: B.wall, lightL: OUT, lightR: IN, extSide: 'L', ops }, this.doorDefs);
}
const r = [ol[0][0], ol[0][1], ol[2][0], ol[2][1]];
K.slab(mb, this.ph, { rect: r, y0: B.y - 0.3, y1: B.y, top: B.floor, light: IN });
K.slab(mb, this.ph, { rect: r, y0: top - 0.3, y1: top - 0.15, top: 'dirt', bottom: 'ceiling', light: IN });
mb.box([r[0] - 0.02, B.y - 0.35, r[1] - 0.02], [r[2] + 0.02, B.y - 0.12, r[3] + 0.02], 'foundation', { light: OUT, skip: 'tb' });
K.cornerBoards(mb, ol, B.y - 0.12, top, 'trim_white');
for (const rf of B.roofs) K.roof(mb, this.ph, rf);
const g = B.gableWindow;
mb.rect(g.axis, g.c, g.a0, g.a1, g.y0, g.y1, 'window_dark', { fit: [1, 1], light: 1, flat: true });
this.outbuilding = B;
}
buildSprites() {
const ph = this.ph;
const ground = (x, z) => { const g = ph.groundAt(x, z, 50, 0, 0.05); return g === -Infinity ? 0 : g; };
const add = (s) => {
const y = s.at[1] === null || s.at[1] === undefined ? ground(s.at[0], s.at[2]) : s.at[1];
const e = { x: s.at[0], y, z: s.at[2], name: s.name, yaw: s.yaw || 0, scale: s.scale || 1, frame: 0, nudge: s.nudge || 0 };
const looks = G.data.spriteInfo[s.name]?.looks; if (looks) e.look = Math.floor(G.math.hash(Math.round(e.x / 1.5) + 0.37, Math.round(e.z / 1.5) + 5.1) * looks) % looks;
this.staticSprites.push(e); const use = this.usables && G.props.useOf(s), q = use && { p: s, use, sprite: e, boxes: [], hinges: [] }; if (q) this.usables.push(q);
if (s.solid) { const r = s.solid * 0.7;
const col = ph.add({ min: [e.x - r, y, e.z - r], max: [e.x + r, y + ((G.data.spriteInfo[s.name]?.size || 1) * (s.scale || 1)) * 0.92, e.z + r], walkable: false, tag: 'sprite' }); if (q) q.boxes.push(col); }
};
for (const s of G.data.sprites) add(s);
for (const p of G.data.pois) if (p.pos[1] === null) p.pos[1] = ground(p.pos[0], p.pos[2]);
const sc = G.data.scatter;
for (const [a, b] of G.ground.walls(G.data.site)) {
const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-3) continue;
const n = Math.max(1, Math.ceil(L / 2));
for (let k = 0; k < n; k++) {
const p = [a[0] + (b[0] - a[0]) * (k / n), a[1] + (b[1] - a[1]) * (k / n)], q = [a[0] + (b[0] - a[0]) * ((k + 1) / n), a[1] + (b[1] - a[1]) * ((k + 1) / n)];
this.ph.add({ min: [Math.min(p[0], q[0]) - 0.1, -60, Math.min(p[1], q[1]) - 0.1], max: [Math.max(p[0], q[0]) + 0.1, 80, Math.max(p[1], q[1]) + 0.1], solid: true, walkable: false, playerOnly: true, tag: 'bound' });
}
}
for (const t of G.ground.woods(G.data.site)) add({ name: t.name, at: [t.x, null, t.z], solid: 0.35, scale: t.scale });
let placed = 0, k = 0; const b = G.data.site.terrainBounds;
while (placed < sc.fieldGrass.count && k < 20000) {
k++;
const x = b.x0 + G.math.hash(k, 1.7) * (b.x1 - b.x0), z = b.z0 + G.math.hash(2.3, k) * (b.z1 - b.z0);
if (G.data.site.groundTex(x, z) !== 'field_grass') continue;
add({ name: G.math.hash(k, k) < 0.75 ? sc.fieldGrass.sprite : sc.fieldGrass.weeds, at: [x, null, z], scale: 0.8 + G.math.hash(x, k) * 0.6 });
placed++;
}
}
collectSprites(cam, out) {
this._fires(cam, out);
for (const s of this.staticSprites) {
const dir = 0;
if (s.light === undefined) s.light = this.lightAt(s.x, s.y + 0.4, s.z);
let x = s.x, z = s.z;
if (s.nudge) {
const dx = cam.pos[0] - x, dz = cam.pos[2] - z, d = Math.hypot(dx, dz);
if (d > 1e-3) { const k = Math.min(s.nudge, d * 0.5) / d; x += dx * k; z += dz * k; }
}
const o = s.out || (s.out = { name: s.name, dir, frame: 0, emissive: s.name === 'sconce' || s.name === 'lamp_post' });
o.x = x; o.y = s.y; o.z = z; o.scale = s.scale; o.look = s.look; o.light = s.light; o.flip = false; out.push(o);
}
}
_fires(cam, out) {
const R = this.r; if (!this.fires || !this.fires.length) { if (R && R.lightSources) delete R.lightSources.fires; return; }
const t = performance.now() / 1000, lights = [];
for (const [k, f] of this.fires.entries()) {
const n = Math.max(1, Math.round(f.w / 0.32));
for (let i = 0; i < n; i++) {
const u = n === 1 ? 0 : (i / (n - 1) - 0.5) * f.w * 0.8, s = f.size * (i === Math.floor(n / 2) ? 1 : 0.78 + 0.08 * ((i * 7 + k) % 3));
const frame = Math.floor(t * 12 + i * 4.7 + k * 3) % 12;
out.push({ x: f.pos[0] + f.right[0] * u, y: f.pos[1], z: f.pos[2] + f.right[2] * u, name: 'fire', dir: 0, frame, scale: s, light: 1, emissive: true });
}
const flick = 0.82 + 0.1 * Math.sin(t * 9.1 + k) + 0.06 * Math.sin(t * 23.7 + k * 2) + 0.05 * Math.sin(t * 4.3);
const at = [f.pos[0] + f.front[0] * 0.35, f.pos[1] + 0.35, f.pos[2] + f.front[2] * 0.35]; if (!f.span) f.span = this.ph.lightSpan(at);
lights.push({ span: f.span, d: Math.hypot(f.pos[0] - cam.pos[0], f.pos[2] - cam.pos[2]), pos: at, radius: f.reach * (0.92 + 0.08 * flick), color: f.color.map((c) => c * flick), dir: f.front });
}
if (R) { R.lightSources = R.lightSources || {}; R.lightSources.fires = lights.sort((a, b) => a.d - b.d).slice(0, 3); }
}
levelAt(y) { return y >= 2.9 ? 'upper' : y >= -0.15 ? 'main' : 'lower'; }
roomAt(x, y, z) {
const H = this.house; const lv = this.levelAt(y);
if (y < 5.7 && y > -3.2) for (const r of H.rooms) {
if (r.lv !== lv) continue;
if (x >= r.rect[0] && x < r.rect[2] && z >= r.rect[1] && z < r.rect[3]) return { name: r.name, level: H.levels[lv].name, indoors: true, room: r };
}
for (const st of H.stairs || []) {
const X = st.axis === 'x', u = X ? z : x, v = X ? x : z;
if (u >= Math.min(st.a0, st.a1) && u < Math.max(st.a0, st.a1) && v >= Math.min(st.s0, st.s1) && v < Math.max(st.s0, st.s1) && y > Math.min(st.y0, st.y1) - 0.2 && y < Math.max(st.y0, st.y1) + 2.2) return { name: 'Stairs', level: H.levels[lv].name, indoors: true };
}
const d = this.deckAt(x, y, z);
return { name: (d && G.deck.label(d)) || this.outdoorName(x, y, z), level: 'Outside', indoors: false };
}
deckAt(x, y, z) { return G.data.site.decks.find((d) => x >= d.rect[0] && x < d.rect[2] && z >= d.rect[1] && z < d.rect[3] && y > d.top - 0.2 && y < d.top + G.deck.height(d)); }
outdoorName(x, y, z) {
for (const P of G.data.site.pools || []) { const r = P.rect; if (x > r[0] && x < r[2] && z > r[1] && z < r[3] && y < P.top - 0.1) return 'In the pool'; }
return G.ground.label(G.data.site, x, z);
}
isIndoors(x, y, z) { return this.roomAt(x, y, z).indoors; }
inHouse(x, y, z) { const q = this.roomAt(x, y, z); return q.indoors && !(q.room && this._apart().has(q.room)); }
_apart() {
const R = this.house.rooms; if (this._ap && this._apR === R && this._apN === R.length) return this._ap;
const near = (a, b) => a.rect[0] <= b.rect[2] + 0.5 && b.rect[0] <= a.rect[2] + 0.5 && a.rect[1] <= b.rect[3] + 0.5 && b.rect[1] <= a.rect[3] + 0.5, left = new Set(R); let house = new Set();
while (left.size) { const q = [left.values().next().value], S = new Set(q); left.delete(q[0]); while (q.length) { const a = q.pop(); for (const b of left) if (near(a, b)) { left.delete(b); S.add(b); q.push(b); } } if (S.size > house.size) house = S; }
this._apR = R; this._apN = R.length; return (this._ap = new Set(R.filter((r) => !house.has(r))));
}
lightAt(x, y, z) { if (this.isIndoors(x, y, z)) return IN; const d = this.deckAt(x, y, z); if (d && d.roof) return 0.86; const sh = G.ground.shade(G.data.site, x, y, z); return sh === null ? OUT : sh; }
}
World.PIECES = new Map();
G.World = World;
})();
;
(function () {
'use strict';
const M = G.math;
const DEFAULT_TEX = { door: 'door_panel', double: 'door_panel', french: 'door_french', front: 'door_front', garage: 'garage_door', slide: 'window_dark', gate: 'gate_white', fence_gate: 'fence_iron', outbuilding: 'door_dark' };
G.doorTex = (kind) => DEFAULT_TEX[kind] || 'door_panel';
const KIND_NAME = { front: 'front door', slide: 'sliding door', french: 'French doors', double: 'double doors', garage: 'garage door', gate: 'gate', fence_gate: 'gate' };
const nameOf = (def, kind) => (def.name && !/^new (door|open|slide|french|double|front|garage|window)$/i.test(def.name.trim()) ? def.name : KIND_NAME[kind] || 'door');
const ROLL = G.garageRoll = { open: { lag: 0.25, move: 4.73 }, close: { lag: 0.1, move: 5.38 } };
class DoorSystem {
constructor(renderer, physics) {
this.r = renderer; this.ph = physics; this.doors = [];
G.services.register('doors', this);
G.events.on('glass:shattered', (e) => { const d = e.pane && e.pane.slide; if (d && e.pane === d.fixed && d.open > 0.5 && !d.glass.broken) G.svc('debris').shatter(d.glass, e.at || d.center, [0, 0, 0], e.foe); });
}
create(def) {
const id = this.doors.length;
const kind = def.kind || 'door';
const d = { id, def, kind, open: 0, target: 0, leaves: [], speed: 2.2, autoClose: 0, name: nameOf(def, kind) };
d.maxAng = def.openDeg ? Math.max(20, Math.min(180, def.openDeg)) * Math.PI / 180 : def.maxAngle || Math.PI * 0.55;
d.speed *= Math.min(1, Math.PI * 0.55 / d.maxAng);
const tex = def.tex || DEFAULT_TEX[kind] || 'door_panel';
const t = def.thick || 0.05;
const horiz = def.axis === 'x';
const c = def.c, y0 = def.y0, y1 = kind === 'gate' || kind === 'fence_gate' ? def.y0 + (def.gateH || (kind === 'gate' ? 0.8 : 1.2)) : def.y1;
const mkLeaf = (a0, a1, hingeAt) => {
const mb = new G.MeshBuilder((n) => this.r.layerOf(n));
const light = def.light ?? 0.95;
const mn = horiz ? [a0, y0, c - t / 2] : [c - t / 2, y0, a0];
const mx = horiz ? [a1, y1, c + t / 2] : [c + t / 2, y1, a1];
const fitU = Math.max(1, Math.round((a1 - a0) / (kind === 'garage' ? 2.6 : kind === 'slide' ? 1.2 : 1.0)));
const trans = kind === 'slide' || kind === 'french';
const f0 = [hingeAt === a0 ? -fitU : fitU, 1], f1 = [hingeAt === a1 ? -fitU : fitU, 1];
if (tex === 'screen_mesh' || tex === 'glass_tint') {
if (horiz) mb.rect('z', c, a0, a1, y0, y1, tex, { trans: true, light: 1, flat: true }); else mb.rect('x', c, a1, a0, y0, y1, tex, { trans: true, light: 1, flat: true });
} else
mb.box(mn, mx, { side: tex, top: 'trim_white', bottom: 'trim_white' }, { light, fit: { n: f0, s: f1, e: f0, w: f1 }, trans: trans && false });
if (tex === 'screen_mesh' || tex === 'glass_tint' || kind === 'gate' || def.frame) {
const fw = 0.06, ft = t + 0.03, lo = a0, hi = a1, B = (s0, s1, yb, yt) => mb.box(horiz ? [s0, yb, c - ft / 2] : [c - ft / 2, yb, s0], horiz ? [s1, yt, c + ft / 2] : [c + ft / 2, yt, s1], def.frameTex || 'trim_white', { light });
B(lo, lo + fw, y0, y1); B(hi - fw, hi, y0, y1);
B(lo, hi, y1 - fw, y1); B(lo, hi, y0, y0 + fw);
B(lo, hi, (y0 + y1) / 2 - fw / 2, (y0 + y1) / 2 + fw / 2);
}
const dyn = this.r.createDynamic(mb.toArrays());
const leaf = { dyn, a0, a1, hingeAt, mn, mx };
const sideSign = def.swing === '-' ? -1 : 1;
if (hingeAt !== null) {
const dirA = hingeAt === a0 ? 1 : -1;
const v = horiz ? [dirA, 0] : [0, dirA];
const rv = [v[1], -v[0]];
const perp = horiz ? rv[1] : rv[0];
leaf.sign = Math.sign(perp) === sideSign ? 1 : -1;
leaf.pivot = d.maxAng > Math.PI * 0.67 ? (sideSign > 0 ? Math.max(def.wallLow ?? c + 0.06, def.wallHigh ?? c + 0.06) : Math.min(def.wallLow ?? c - 0.06, def.wallHigh ?? c - 0.06)) : c;
}
d.leaves.push(leaf);
};
const o0 = def.o0 + 0.02, o1 = def.o1 - 0.02, mid = (o0 + o1) / 2;
if (kind === 'double' || kind === 'french' || kind === 'front' || kind === 'outbuilding' || def.double) { mkLeaf(o0, mid, o0); mkLeaf(mid, o1, o1); }
else if (kind === 'slide') {
mkLeaf(mid, o1, null); d.slide = true;
const fb = new G.MeshBuilder((n) => this.r.layerOf(n)); const off = 0.07;
const mn = horiz ? [o0, y0, c - t / 2 + off] : [c - t / 2 + off, y0, o0], mx = horiz ? [mid + 0.05, y1, c + t / 2 + off] : [c + t / 2 + off, y1, mid + 0.05];
const light = def.light ?? 0.95, W = G.svc('world'), sheet = (a0, a1, at) => { const g = new G.MeshBuilder((n) => this.r.layerOf(n)), e = 0.03; g.box(horiz ? [a0 + e, y0 + e, at - t / 2] : [at - t / 2, y0 + e, a0 + e], horiz ? [a1 - e, y1 - e, at + t / 2] : [at + t / 2, y1 - e, a1 - e], { side: tex, top: 'trim_black', bottom: 'trim_black' }, { light, fit: { n: [1, 1], s: [1, 1], e: [1, 1], w: [1, 1] } }); return this.r.createDynamic(g.toArrays()); };
const frame = (g, a0, a1, at) => { const w = 0.05, h = t / 2 + 0.012, B = (s0, s1, yb, yt) => g.box(horiz ? [s0, yb, at - h] : [at - h, yb, s0], horiz ? [s1, yt, at + h] : [at + h, yt, s1], 'trim_black', { light }); B(a0, a0 + w, y0, y1); B(a1 - w, a1, y0, y1); B(a0 + w, a1 - w, y1 - w, y1); B(a0 + w, a1 - w, y0, y0 + w); };
const pane = (a0, a1, at, dyn, col) => { const p = { dyn, col, horiz, c: at, o0: a0, o1: a1, sill: y0, head: y1, slide: d }; col.pane = p; if (W && W.glass) W.glass.push(p); return p; };
frame(fb, o0, mid + 0.05, c + off); this.r.addStatic(fb.toArrays()); d.fixed = pane(o0, mid + 0.05, c + off, sheet(o0, mid + 0.05, c + off), this.ph.add({ min: mn, max: mx, walkable: false, tag: 'glass' }));
const L = d.leaves[0], fl = new G.MeshBuilder((n) => this.r.layerOf(n)); this.r.removeDynamic(L.dyn); L.dyn = sheet(mid, o1, c); frame(fl, mid, o1, c); d.leaves.push(Object.assign({}, L, { dyn: this.r.createDynamic(fl.toArrays()) }));
d.sheet = (col) => pane(mid, o1, c, L.dyn, col); d.gap = [mid, def.o1];
}
else if (kind === 'garage') { mkLeaf(o0, o1, null); d.roll = true; }
else mkLeaf(o0, o1, def.hinge === 'b' ? o1 : o0);
const mn = horiz ? [def.o0, y0, c - 0.08] : [c - 0.08, y0, def.o0], mx = horiz ? [def.o1, y1, c + 0.08] : [c + 0.08, y1, def.o1];
const cm = mn.slice(), cx = mx.slice(); if (d.gap) { cm[horiz ? 0 : 2] = d.gap[0]; cx[horiz ? 0 : 2] = d.gap[1]; }
d.collider = this.ph.add({ min: cm, max: cx, walkable: false, tag: 'door', door: d }); if (d.sheet) d.glass = d.sheet(d.collider);
d.pick = kind === 'gate' || kind === 'fence_gate' ? { min: mn, max: [mx[0], Math.max(mx[1], y0 + 1.9), mx[2]] } : { min: mn, max: mx };
d.center = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2];
d.locked = !!def.locked; d.lockedMsg = def.lockedMsg || null; d.msg = def.msg || null;
this.doors.push(d);
if (def.startOpen) { d.open = d.target = 1; d.collider.enabled = false; }
this._apply(d);
return d;
}
_apply(d) {
const e = d.roll ? d.open : d.open * d.open * (3 - 2 * d.open);
for (const L of d.leaves) {
if (d.slide) {
const off = -(L.a1 - L.a0) * 0.95 * e;
L.dyn.model = d.def.axis === 'x' ? M.modelYRot(0, 0, 0, off, 0, 0) : M.modelYRot(0, 0, 0, 0, 0, off);
} else if (d.roll) {
const k = 1 - 0.93 * e, top = L.mx[1];
const m = M.identity(); m[5] = k; m[13] = top * (1 - k); L.dyn.model = m;
} else {
const ang = d.maxAng * e * L.sign;
const px = d.def.axis === 'x' ? L.hingeAt : L.pivot, pz = d.def.axis === 'x' ? L.pivot : L.hingeAt;
L.dyn.model = M.modelYRot(ang, px, pz);
}
}
}
requestOpen(id, who) {
const d = this.doors[id]; if (!d || d.locked) return false;
if (d.target !== 1) { d.target = 1; this._motor(d); G.events.emit('door:opening', { door: d, who }); }
if (who && who !== 'player' && !d.def.startOpen) d.autoClose = 6;
return this.isOpen(id);
}
_motor(d) {
if (!d.roll) return; const way = d.target ? 'open' : 'close', R = ROLL[way], done = d.target ? d.open : 1 - d.open;
d.lag = done > 0 ? 0 : R.lag; d.cue = done > 0 ? R.lag + done * R.move : 0;
}
close(id) { const d = this.doors[id]; if (d && d.target !== 0) { d.target = 0; this._motor(d); } }
toggle(id, who) { const d = this.doors[id]; if (!d) return; if (d.locked && d.target < 0.5) { this.tryLocked(d); return; } if (d.target > 0.5) { this.close(id); G.events.emit('door:closing', { door: d, who }); } else { this.requestOpen(id, who); d.autoClose = 0; } }
tryLocked(d) { if (this.shoveT > 0) return; this.shoveT = 0.4; G.events.emit('door:locked', { door: d, pitch: 0.88 + Math.random() * 0.26 }); }
isOpen(id) { const d = this.doors[id]; return d && (d.glass && d.glass.broken) || d && d.open > (d.roll ? 0.68 : 0.6); }
update(dt) {
this.shoveT = Math.max(0, (this.shoveT || 0) - dt);
for (const d of this.doors) {
if (d.autoClose > 0 && d.target === 1 && !(d.roll && d.open < 1)) {
d.autoClose -= dt;
if (d.autoClose <= 0) { if (this._occupied(d)) d.autoClose = 2; else { this.close(d.id); if (d.roll) G.events.emit('door:closing', { door: d, who: null }); } }
}
if (d.open === d.target) continue;
if (d.lag > 0) { d.lag -= dt; continue; }
if (d.target < d.open && d.open < 0.7 && this._occupied(d)) { d.target = 1; d.autoClose = 2; if (d.roll) { this._motor(d); G.events.emit('door:opening', { door: d, who: null }); } }
const speed = d.roll ? 1 / ROLL[d.target ? 'open' : 'close'].move : d.speed;
d.open = d.target > d.open ? Math.min(d.target, d.open + dt * speed) : Math.max(d.target, d.open - dt * speed);
d.collider.enabled = d.open < (d.roll ? 0.66 : 0.35) && !(d.glass && d.glass.broken);
if (d.open === 1) G.events.emit('door:opened', d);
if (d.open === 0) G.events.emit('door:closed', d);
this._apply(d);
}
}
_occupied(d) {
const actors = G.svc('actors'); if (!actors) return false;
for (const a of actors.list) {
const b = a.body;
if (b.x + b.r > d.pick.min[0] - 0.3 && b.x - b.r < d.pick.max[0] + 0.3 && b.z + b.r > d.pick.min[2] - 0.3 && b.z - b.r < d.pick.max[2] + 0.3 && b.y < d.pick.max[1] && b.y + b.h > d.pick.min[1]) return true;
}
return false;
}
_openBox(L) {
const m = L.dyn.model, min = [Infinity, L.mn[1], Infinity], max = [-Infinity, L.mx[1], -Infinity];
for (const x of [L.mn[0], L.mx[0]]) for (const z of [L.mn[2], L.mx[2]]) { const X = m[0] * x + m[8] * z + m[12], Z = m[2] * x + m[10] * z + m[14]; min[0] = Math.min(min[0], X); max[0] = Math.max(max[0], X); min[2] = Math.min(min[2], Z); max[2] = Math.max(max[2], Z); }
return { min, max };
}
pickRay(o, dir, maxT) {
let best = null;
for (const d of this.doors) {
const boxes = [d.pick];
if (d.open === 1 && d.maxAng > Math.PI * 0.67 && !d.slide && !d.roll) for (const L of d.leaves) boxes.push(this._openBox(L));
for (const b of boxes) { const t = M.rayAABB(o, dir, b.min, b.max); if (t >= 0 && t < maxT && (!best || t < best.t)) best = { door: d, t }; }
}
return best;
}
}
G.DoorSystem = DoorSystem;
})();
;
(function () {
'use strict';
const M = G.math;
const FALL = 0.3;
class Actor {
constructor(def) {
this.id = def.id; this.name = def.name || def.id; this.kind = def.kind || 'npc';
this.sprite = def.sprite; this.scale = def.scale || 1;
this.body = { x: def.pos[0], y: def.pos[1], z: def.pos[2], vy: 0, r: def.radius || 0.25, h: def.height || 1.6, step: def.step || 0.45, grounded: false };
this.yaw = def.yaw || 0;
this.wish = [0, 0]; this.speed = def.speed || 2;
this.anim = 'idle'; this.animT = Math.random() * 10; this.frame = 0;
this.visible = def.visible !== false; this.def = def;
this.hp = def.hp; this.dead = false; this.flashT = 0;
}
}
class ActorSystem {
constructor(physics, assets) {
this.ph = physics; this.list = []; this.byId = new Map(); this.assets = assets;
G.services.register('actors', this);
}
spawn(def) { const a = new Actor(def); this.list.push(a); this.byId.set(a.id, a); G.events.emit('actor:spawned', a); return a; }
get(id) { return this.byId.get(id); }
play(a, anim) {
const L = this.assets.sprites.get(a.sprite); if (!L || !L.clips[anim]) return false;
a.anim = anim; a.animT = 0; a.animPlays = (a.animPlays || 0) + 1;
a.animUntil = L.clips[anim].loop ? 0 : G.spriteClipLength(L, anim);
return true;
}
damage(a, amount = 1) {
if (a.dead || a.hp === undefined) return;
a.hp -= amount; a.flashT = 0.2;
G.events.emit('npc:hit', { actor: a, hp: a.hp });
if (a.hp > 0) return;
const cam = G.svc('player').cam, L = this.assets.sprites.get(a.sprite);
const dx = a.body.x - cam.pos[0], dz = a.body.z - cam.pos[2], dl = Math.hypot(dx, dz) || 1;
a.dead = true; a.deathT = 0; a.wish = [0, 0];
a.deathFall = { F: [dx / dl, dz / dl], R: [-dz / dl, dx / dl] };
a.deathDir = this._dir(a, cam, L ? L.info : { dirs: 1 }); a.deathFrame = 0;
{ const F = a.deathFall.F, len = (L ? L.info.size : 1.8) * a.scale, hit = this.ph.raycast && this.ph.raycast([a.body.x, a.body.y + 0.35, a.body.z], [F[0], 0, F[1]], len, (c) => c.solid && !c.npcOnly && !c.playerOnly), room = hit ? hit.t ?? hit.d ?? hit.dist ?? hit : len;
a.slide = Number.isFinite(room) ? Math.min(len * 0.75, Math.max(0, len - room)) : 0; a.slid = 0; }
a.deathSeen = a.deathDir;
if (L && L.corpse) a.deathDir = Math.round(a.deathDir / 2) % 4 * 2;
if (a.brain) { a.brain.agent.stop(); a.brain.state = 'dead'; }
G.events.emit('npc:anim', { actor: a, anim: 'death' });
G.events.emit('npc:died', { actor: a });
}
_tell(a, dt) {
const plays = a.animPlays || 0;
if (a.toldAnim === undefined) { a.toldAnim = a.anim; a.toldPlays = plays; a.toldT = Math.random() * 2; return; }
if (a.anim !== a.toldAnim || plays !== a.toldPlays) {
const quick = a.anim !== 'attack' && plays === a.toldPlays && a.toldT < 0.3;
a.toldAnim = a.anim; a.toldPlays = plays; a.toldT = 0; if (!quick) G.events.emit('npc:anim', { actor: a, anim: a.anim }); return;
}
a.toldT += dt; const L = this.assets.sprites.get(a.sprite), c = L && L.clips[a.anim]; if (c && !c.loop) return;
const n = c ? (c.dirs[0] || []).length : 0, len = n > 1 ? Math.max(0.5, n / c.fps) : 2;
if (a.toldT >= len) { a.toldT %= len; G.events.emit('npc:anim', { actor: a, anim: a.anim, again: true }); }
}
_steps(a, sp, moved, dt) {
if (a.anim !== 'walk' || moved < 0.12 || moved < sp * 0.25) { a.stepT = Math.min(a.stepT || 0, 0.5); return; }
const L = this.assets.sprites.get(a.sprite), c = L && L.clips.walk, n = c ? (c.dirs[0] || []).length : 0, every = (n > 1 ? n / c.fps : 0.9) / 2;
const pace = moved / Math.max(0.1, a.speed);
a.stepT = (a.stepT ?? 0.5) + dt * Math.pow(Math.max(0.4, Math.min(5, pace)), 0.65) / Math.max(0.15, every);
if (a.stepT >= 1) { a.stepT %= 1; G.events.emit('npc:step', { actor: a, run: Math.max(0, Math.min(1, pace - 1)) }); }
}
_dir(a, cam, info) {
if (info.dirs !== 8) return 0;
const toCam = Math.atan2(cam.pos[2] - a.body.z, cam.pos[0] - a.body.x);
return ((Math.round(M.wrapAngle(toCam - a.yaw) / (Math.PI / 4)) % 8) + 8) % 8;
}
update(dt) {
for (const a of this.list) {
if (a.kind === 'player') continue;
if (a.flashT > 0) a.flashT -= dt;
if (a.car) { a.car.update(dt, this); continue; }
if (a.swim) { a.swim.swim(dt); this._tell(a, dt); continue; }
if (a.dead) {
a.deathT += dt; const s = (a.slide || 0) * Math.min(1, a.deathT / FALL), d = s - (a.slid || 0); if (d > 0) { a.slid = s; a.body.x -= a.deathFall.F[0] * d; a.body.z -= a.deathFall.F[1] * d; } continue;
}
const b = a.body;
let wx = a.wish[0], wz = a.wish[1];
if (b.inWater) { wx *= 0.5; wz *= 0.5; }
for (const o of this.list) {
if (o === a || o.dead) continue; const dx = b.x - o.body.x, dz = b.z - o.body.z, d2 = dx * dx + dz * dz;
const rr = b.r + o.body.r; if (d2 < rr * rr && d2 > 1e-6 && Math.abs(b.y - o.body.y) < 1) { const d = Math.sqrt(d2); wx += (dx / d) * (rr - d) * 4; wz += (dz / d) * (rr - d) * 4; }
}
const x0 = b.x, z0 = b.z; this.ph.move(b, wx * dt, wz * dt, dt);
const sp = Math.hypot(a.wish[0], a.wish[1]);
if (sp > 0.05) {
const target = Math.atan2(a.wish[1], a.wish[0]);
a.yaw += M.wrapAngle(target - a.yaw) * Math.min(1, dt * 10);
}
if (a.animUntil > 0 && a.animT >= a.animUntil) { a.animUntil = 0; a.anim = 'idle'; }
if (a.anim === 'walk' || a.anim === 'idle') a.anim = sp > 0.15 ? 'walk' : (a.restAnim || 'idle');
const k = a.anim === 'walk' ? Math.max(0.6, sp / a.speed) : 1; a.animT += dt * k;
this._tell(a, dt * k); this._steps(a, sp, Math.hypot(b.x - x0, b.z - z0) / Math.max(1e-4, dt), dt);
}
}
collectSprites(cam, out, world) {
for (const a of this.list) {
if (!a.visible || !a.sprite) continue;
const L = this.assets.sprites.get(a.sprite); if (!L) continue;
const info = L.info;
const light = world.lightAt(a.body.x, a.body.y + 0.5, a.body.z), flash = a.flashT > 0;
if (a.dead && !a.car) {
if (a.deathT >= FALL && (L.corpse || L.clips.corpse)) {
const q = G.corpse.look(L, a.body, a.deathFall.F, a.deathDir, info.size * a.scale, cam.pos);
out.push({ x: q.x, y: q.y, z: q.z, name: a.sprite, cell: q.cell, flip: q.flip, scale: a.scale * q.wide, light, flash, layer: a.marks && G.splatter.corpse(a, L, q.cell), lie: { f: q.f, up: q.up } }); continue;
}
const t = Math.min(1, a.deathT / FALL), tilt = t * t * Math.PI * 0.5 * 0.985;
const [cell, flip] = G.spriteFrame(L, L.clips.death ? 'death' : 'idle', a.deathDir, L.clips.death ? a.deathT : 0);
out.push({ x: a.body.x, y: a.body.y, z: a.body.z, name: a.sprite, cell, flip, scale: a.scale, light, flash, layer: a.marks && G.splatter.layer(a, L, cell, flip, a.deathDir), fall: { F: a.deathFall.F, R: a.deathFall.R, tilt } });
continue;
}
const dir = a.view = this._dir(a, cam, info);
const [cell, flip] = G.spriteFrame(L, a.anim, dir, a.animT);
out.push({ x: a.body.x, y: a.body.y + (a.car ? a.car.lift : 0), z: a.body.z, name: a.sprite, dir, cell, flip, scale: a.scale, light: a.car && a.dead ? light * 0.3 : light, flash, layer: a.marks && G.splatter.layer(a, L, cell, flip, dir) });
}
if (G.headlights) G.headlights(this.list, this.assets, cam, out);
}
}
G.ActorSystem = ActorSystem;
})();
;
(function () {
'use strict';
const M = G.math;
class NavAgent {
constructor(actor, opts = {}) {
this.a = actor; this.path = null; this.i = 0; this.goal = null; this.opts = opts;
this.stuckT = 0; this.lastD = Infinity; this.waitDoor = -1; this.fails = 0;
}
nav() { return G.svc('nav'); }
goTo(x, y, z, close) {
const nav = this.nav(); const b = this.a.body;
const s = nav.nearest(b.x, b.y, b.z, 3); let t = nav.nearest(x, y, z, 4);
const part = nav.nodes.part, dry = this.opts.avoidWater !== false;
this.short = close && dry && s >= 0 && part[s] > 0 && (t < 0 || part[t] !== part[s]);
if (this.short) { t = nav.nearestDry(s, x, y, z); if (t === s) { this.path = null; return true; } }
if (s < 0 || t < 0) { this.path = null; return false; }
const going = !!this.path;
const raw = nav.findPath(s, t, { avoidWater: this.opts.avoidWater !== false });
if (!raw) { this.path = null; this.fails++; return false; }
this.path = nav.smooth(raw); this.i = this.path.length > 1 ? 1 : 0; this.goal = [x, y, z];
if (!going) { this.stuckT = 0; this.chk = null; } this.lastD = Infinity; this.raw = raw;
G.events.emit('npc:path', { actor: this.a, path: this.path });
return true;
}
clearTo(node) {
const nav = this.nav(), b = this.a.body; const [x, y, z] = nav.pos(node);
const L = Math.hypot(x - b.x, z - b.z), n = Math.ceil(L / 0.2);
for (let k = 1; k <= n; k++) {
const t = k / n, px = b.x + (x - b.x) * t, pz = b.z + (z - b.z) * t, py = b.y + (y - b.y) * t;
if (nav.ph.blocked(px, pz, b.r, py, b.h, 0.45, { ignoreDoors: true, noTerrain: true })) return false;
}
return true;
}
goToNode(n) { const p = this.nav().pos(n); return this.goTo(p[0], p[1], p[2]); }
stop() { this.path = null; this.a.wish[0] = this.a.wish[1] = 0; }
get done() { return !this.path; }
update(dt, speed) {
const a = this.a, b = a.body; if (a.brain && a.brain.spec.hunt) speed *= G.power('npcSpeed');
if (!this.path) { a.wish[0] = a.wish[1] = 0; return; }
const nav = this.nav(), doors = G.svc('doors');
const id = this.path[this.i];
const [tx, ty, tz] = nav.pos(id);
const dId = nav.nodes.door[id];
if (dId >= 0 && !doors.isOpen(dId)) {
doors.requestOpen(dId, a.id);
const dist = Math.hypot(tx - b.x, tz - b.z);
if (dist < 1.2) { a.wish[0] = a.wish[1] = 0; this.waitDoor = dId; this.stuckT = 0; this.chk = [b.x, b.z]; return; }
}
this.waitDoor = -1;
const dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz);
const last = this.i === this.path.length - 1;
const climbing = Math.abs(ty - b.y) > 0.12;
let passR = last || climbing ? 0.28 : 0.45;
if (!last && d < passR && d > 0.12 && !this.clearTo(this.path[this.i + 1])) passR = 0.12;
if (d < passR && Math.abs(ty - b.y) < 1.2) {
if (last) { this.stop(); G.events.emit('npc:arrived', a); return; }
this.i++; this.lastD = Infinity; this.fails = 0; return;
}
let sp = speed; if (last && d < 1) sp *= Math.max(0.35, d);
a.wish[0] = (dx / d) * sp; a.wish[1] = (dz / d) * sp;
if (b.hitWall) {
const ux = dx / d, uz = dz / d, free = (k) => !nav.ph.blocked(b.x + ux * 0.2 - uz * k, b.z + uz * 0.2 + ux * k, b.r, b.y, b.h, b.step, { noTerrain: true });
if (!free(0)) for (const k of [0.06, -0.06, 0.13, -0.13, 0.2, -0.2]) if (free(k)) { const q = Math.sign(k) * Math.min(sp, 1.5); a.wish[0] = ux * sp * 0.5 - uz * q; a.wish[1] = uz * sp * 0.5 + ux * q; break; }
}
if (!this.chk) this.chk = [b.x, b.z];
if ((this.stuckT += dt) > 1.5) {
const moved = Math.hypot(b.x - this.chk[0], b.z - this.chk[1]);
this.stuckT = 0; this.chk = [b.x, b.z];
if (moved < 0.25) {
if (++this.fails > 2) {
b.x = tx; b.z = tz; b.y = ty; this.fails = 0; this.teleports = (this.teleports || 0) + 1;
} else if (this.goal) { const f = this.fails; this.goTo(...this.goal, this.short); this.fails = f; }
}
}
}
}
const WORLD_NOISE = new Set(['splat', 'glass']);
class Brain {
constructor(actor, spec) {
this.a = actor; this.spec = spec; this.agent = new NavAgent(actor, { avoidWater: !spec.swims });
this.state = 'idle'; this.t = 1 + Math.random() * 2; this.task = null; this.followId = null; this.followT = 0;
this.home = [actor.body.x, actor.body.y, actor.body.z];
}
homeRect() {
const s = this.spec; if (!s.homeRoom) return null;
if (this._hr === undefined) {
const H = G.svc('world').house || {}, rms = (H.rooms || []).filter((r) => r.name === s.homeRoom && (!s.homeLevel || r.lv === s.homeLevel));
this._hr = rms.length ? [Math.min(...rms.map((r) => r.rect[0])), Math.min(...rms.map((r) => r.rect[1])), Math.max(...rms.map((r) => r.rect[2])), Math.max(...rms.map((r) => r.rect[3]))] : null;
}
return this._hr;
}
livesInside() { return this._in ?? (this._in = !!this.spec.staysInside && G.svc('world').inHouse(this.home[0], this.home[1] + 0.5, this.home[2])); }
pickTask() {
const s = this.spec, w = s.weights; const total = Object.values(w).reduce((p, q) => p + q, 0);
let r = Math.random() * total;
for (const [k, v] of Object.entries(w)) { if ((r -= v) <= 0) return k; }
return 'wander';
}
begin(task) {
const nav = G.svc('nav'), b = this.a.body; this.task = task; this.a.restAnim = null;
if (task === 'wander') {
const hr = this.homeRect(), m = this.spec.homeMargin ?? 0.6, wr = this.spec.homeRadius;
const start = nav.nearest(b.x, b.y, b.z, 3);
const filt = wr ? (i) => Math.hypot(nav.nodes.x[i] - this.home[0], nav.nodes.z[i] - this.home[2]) <= wr && Math.abs(nav.nodes.y[i] - this.home[1]) < 1.2
: hr ? (i) => { const x = nav.nodes.x[i], z = nav.nodes.z[i], y = nav.nodes.y[i]; return x >= hr[0] - m && z >= hr[1] - m && x <= hr[2] + m && z <= hr[3] + m && Math.abs(y - this.home[1]) < 1.2; }
: this.spec.indoorOnly || this.livesInside() ? (i) => G.svc('world').inHouse(nav.nodes.x[i], nav.nodes.y[i] + 0.5, nav.nodes.z[i])
: this.spec.roamArea ? (i) => { const r = this.spec.roamArea, x = nav.nodes.x[i], z = nav.nodes.z[i]; return x >= r[0] && z >= r[1] && x <= r[2] && z <= r[3]; } : null;
const n = this.spec.roam ? nav.randomAnywhere(start, Math.random, filt) : nav.randomReachable(start, wr ? wr * 2 + 2 : this.spec.wanderRadius || 8, Math.random, filt);
if (n >= 0 && this.agent.goToNode(n)) { this.state = 'moving'; return; }
if (wr && this.agent.goTo(this.home[0], this.home[1], this.home[2])) { this.state = 'moving'; return; }
} else if (task === 'poi') {
const pois = G.data.pois.filter((p) => p.tags.some((t) => this.spec.poiTags.includes(t)) && p !== this.lastPoi);
const p = pois[Math.floor(Math.random() * pois.length)];
if (p && this.agent.goTo(p.pos[0], p.pos[1], p.pos[2])) { this.state = 'moving'; this.poi = p; this.lastPoi = p; return; }
} else if (task === 'rest') {
this.state = 'resting'; this.t = 4 + Math.random() * 8;
const anims = this.spec.restAnims || ['idle']; this.a.restAnim = anims[Math.floor(Math.random() * anims.length)]; this.a.anim = this.a.restAnim;
return;
}
this.state = 'idle'; this.t = 1 + Math.random() * 2;
}
playerTarget() {
const p = G.svc('player'); if (!p || p.dead || p.noclip || p.unseen || G.power('unseen', 0)) return null;
return p;
}
canSee(pb) {
const h = this.spec.hunt, through = !!(h && h.ranged) && this.state === 'hunt';
const b = this.a.body, eye = [b.x, b.y + Math.min(1.6, b.h * 0.8), b.z];
const tx = pb.x - eye[0], ty = pb.y + 1.5 - eye[1], tz = pb.z - eye[2], L = Math.hypot(tx, ty, tz);
if (L < 0.5) return true;
const hit = G.svc('nav').ph.raycast(eye, [tx / L, ty / L, tz / L], L, (c) => c.solid && !c.npcOnly && !c.playerOnly && !(through && c.pane));
return !hit;
}
huntCheck(dt) {
const h = this.spec.hunt; if (!h) return false;
const p = this.playerTarget();
if (!p) { if (this.state === 'hunt') this.endHunt(); this.aware = 0; return false; }
if (this.state === 'hunt') return true;
if (h.relentless) { this.startHunt(true); return true; }
if ((this.calmT = (this.calmT || 0) - dt) > 0) { this.aware = 0; return false; }
this.scanDt = (this.scanDt || 0) + dt;
if ((this.scanT = (this.scanT || 0) - dt) > 0) return false;
this.scanT = 0.2; const sdt = this.scanDt; this.scanDt = 0;
const b = this.a.body, pb = p.body, d = Math.hypot(pb.x - b.x, pb.z - b.z);
const alert = (this.alertT || 0) > 0, range = h.detectRange * (alert ? h.alertBoost ?? 1.5 : 1) * G.power('npcSight');
let inView = d <= range && Math.abs(pb.y - b.y) < 2.5, ang = 0;
if (inView && d > (h.closeRange ?? 1.2) && h.fov && h.fov < 360) {
ang = Math.abs(G.math.wrapAngle(Math.atan2(pb.z - b.z, pb.x - b.x) - this.a.yaw)) * 180 / Math.PI;
if (ang > h.fov / 2) inView = false;
}
if (inView && h.needsSight && !this.canSee(pb)) inView = false;
if (inView && d <= (h.closeRange ?? 1.2)) { this.aware = 1; }
else if (inView) {
const st = h.spotTime || [0.35, 2.2], f = Math.min(1, d / range);
let t = st[0] + (st[1] - st[0]) * f;
if (h.fov && ang > h.fov / 4) t *= 1.7;
if (alert) t *= 0.55;
if (p.moving === 'run') t *= 0.7; else if (!p.moving) t *= 1.3;
this.aware = Math.min(1, (this.aware || 0) + sdt / t);
} else this.aware = Math.max(0, (this.aware || 0) - sdt * (h.forgetRate ?? 0.35));
if (this.aware >= 1) { this.aware = 0; this.startHunt(false); return true; }
if (inView && this.aware > 0.45 && this.state !== 'investigate' && this.state !== 'looking') {
this.agent.stop(); this.state = 'looking'; this.t = 1.2; this.lookYaw = Math.atan2(pb.z - b.z, pb.x - b.x); this.a.restAnim = null; this.a.anim = 'idle';
this.alertT = Math.max(this.alertT || 0, 4); G.events.emit('npc:suspicious', { actor: this.a });
}
if (inView && this.state === 'looking' && this.aware > 0.45) this.lookYaw = Math.atan2(pb.z - b.z, pb.x - b.x);
return false;
}
hear(pos, loud, kind, dist) {
if (this.a.dead || this.state === 'follow') return;
const prio = WORLD_NOISE.has(kind) ? 3 : 2;
if (this.state === 'hunt') { if (prio === 2) { this.lastKnown = pos.slice(); this.lostT = 0; } return; }
if ((this.calmT || 0) > 0) return;
if ((this.state === 'investigate' || this.state === 'looking') && prio > (this.noisePrio || 3)) return;
const h = this.spec.hunt || {}, b = this.a.body;
this.noisePrio = prio;
this.alertT = Math.max(this.alertT || 0, prio === 2 ? 10 : 6);
this.turnTo = Math.atan2(pos[2] - b.z, pos[0] - b.x);
if (h.leash && Math.hypot(pos[0] - this.home[0], pos[2] - this.home[2]) > this.leashLen() + 1) { this.agent.stop(); this.state = 'looking'; this.t = 3; this.lookYaw = this.turnTo; this.a.restAnim = null; this.a.anim = 'idle'; return; }
if (this.state === 'investigate' && this.noiseAt && Math.hypot(pos[0] - this.noiseAt[0], pos[2] - this.noiseAt[2]) < 1.2 && Math.abs(pos[1] - this.noiseAt[1]) < 1.5) return;
const nav = G.svc('nav');
let n = nav.nearest(pos[0], pos[1], pos[2], 2); if (n < 0) n = nav.nearest(pos[0], pos[1] - 1.2, pos[2], 3);
if (n < 0 || !this.agent.goToNode(n)) { this.state = 'looking'; this.t = 3; this.lookYaw = this.turnTo; return; }
this.noiseAt = pos.slice(); this.state = 'investigate'; this.task = 'investigate'; this.a.restAnim = null;
this.invSpeed = prio === 2 ? 1.5 : 1.2;
G.events.emit('npc:heard', { actor: this.a, pos: pos.slice(), kind });
}
startHunt(enraged) {
if (this.a.dead) return;
if (enraged) this.enraged = true;
if (this.state !== 'hunt') G.events.emit('npc:hunt', { actor: this.a, enraged: !!this.enraged });
this.state = 'hunt'; this.task = null; this.a.restAnim = null; if (this.a.anim !== 'attack') this.a.anim = 'idle';
this.repath = 0; this.lostT = 0; this.atkT = -1; this.atkCool = 0;
if (this.heldOrb) { G.svc('orbs').drop(this.heldOrb); this.heldOrb = null; }
}
endHunt() {
this.state = 'idle'; this.agent.stop(); this.t = 1 + Math.random() * 2; this.atkT = -1;
if (this.a.anim === 'attack') { this.a.anim = 'idle'; this.a.animUntil = 0; }
if (this.heldOrb) { G.svc('orbs').drop(this.heldOrb); this.heldOrb = null; }
const h = this.spec.hunt;
this.lastKnown = null; this.lostT = 0; this.lookYaw = undefined; this.alertT = 0;
if (h && h.leash) {
this.calmT = h.calmTime ?? 4; this.enraged = false;
if (this.agent.goTo(this.home[0], this.home[1], this.home[2])) { this.state = 'moving'; this.task = 'home'; }
}
}
leashLen() { const h = this.spec.hunt; return h && h.leash ? h.leash + (this.spec.homeRadius || 0) : 0; }
leashPoint(x, y, z) {
const h = this.spec.hunt, Lm = this.leashLen(); if (!Lm) return [x, y, z];
const dx = x - this.home[0], dz = z - this.home[2], L = Math.hypot(dx, dz);
return L <= Lm ? [x, y, z] : [this.home[0] + dx / L * Lm, this.home[1], this.home[2] + dz / L * Lm];
}
hunt(dt) {
const h = this.spec.hunt, a = this.a, b = a.body, p = this.playerTarget();
if (!p) { this.endHunt(); return; }
const pb = p.body, d = Math.hypot(pb.x - b.x, pb.z - b.z), dy = Math.abs(pb.y - b.y);
this.atkCool -= dt;
const seen = d <= h.loseRange && ((this.sightT = (this.sightT || 0) - dt) > 0 ? this.lastSeen : (this.sightT = 0.25, this.lastSeen = !h.needsSight || this.canSee(pb)));
if (seen || this.enraged) { this.lastKnown = [pb.x, pb.y, pb.z]; this.lostT = 0; } else this.lostT = (this.lostT || 0) + dt;
if (!this.lastKnown) this.lastKnown = [pb.x, pb.y, pb.z];
if (this.lostT > (h.loseTime ?? 5) && this.atkT < 0) { this.endHunt(); return; }
if (h.ranged) return this.huntRanged(dt, h, p, pb, d, dy, seen);
if (this.atkT >= 0) {
this.agent.stop(); a.yaw = Math.atan2(pb.z - b.z, pb.x - b.x);
const prev = this.atkT; this.atkT += dt;
if (prev < h.hitAt && this.atkT >= h.hitAt && d < h.attackRange + 0.5 && dy < 1.2) p.hurt(this.a.def.damage || 1, 'npc:' + (this.a.def.type || 'bull'));
if (this.atkT >= h.swingTime) this.atkT = -1;
return;
}
if (seen && d < h.attackRange && dy < 1.2) {
this.agent.stop(); a.yaw = Math.atan2(pb.z - b.z, pb.x - b.x);
if (this.atkCool <= 0) { this.atkT = 0; this.atkCool = h.cooldown; G.svc('actors').play(a, 'attack'); G.events.emit('npc:attack', { actor: a }); }
return;
}
this.chaseTo(dt, h, seen ? [pb.x, pb.y, pb.z] : this.lastKnown, h.chaseSpeed);
}
chaseTo(dt, h, tgt, speed) {
const a = this.a, b = a.body; tgt = this.leashPoint(...tgt);
const far = Math.hypot(tgt[0] - b.x, tgt[2] - b.z);
if (far < 0.6 && Math.abs(tgt[1] - b.y) < 1.5) {
this.agent.stop(); a.wish[0] = a.wish[1] = 0; if (a.anim === 'walk') a.anim = 'idle'; this.lookYaw = this.lookYaw ?? a.yaw; a.yaw = this.lookYaw + Math.sin(this.lostT * 1.6) * 1.3; return; }
this.lookYaw = undefined;
if ((this.repath -= dt) <= 0 || (this.agent.done && this.repath < 0.3) || !this.goalAt || Math.hypot(tgt[0] - this.goalAt[0], tgt[2] - this.goalAt[2]) > 1.5) { this.repath = 0.6; this.goalAt = tgt; this.agent.goTo(tgt[0], tgt[1], tgt[2], true); }
if (this.agent.done && this.agent.short) a.yaw += G.math.wrapAngle(Math.atan2(tgt[2] - b.z, tgt[0] - b.x) - a.yaw) * Math.min(1, dt * 6);
this.agent.update(dt, speed);
}
huntRanged(dt, h, p, pb, d, dy, seen) {
const a = this.a, b = a.body, r = h.ranged, orbs = G.svc('orbs');
const rel = Math.max(0.01, r.releaseAt ?? 0.5), anim = r.castTime ?? 0.75;
const charge = Math.max(0, r.charge ?? rel), shots = Math.max(1, Math.round(r.shots ?? 1)), gap = Math.max(0.05, r.shotGap ?? 0.3);
const fireEnd = charge + (shots - 1) * gap, total = fireEnd + Math.max(0, anim - rel);
const orbOpts = (g) => ({ speed: r.speed, damage: a.def.damage || 1, life: r.life, light: r.light, color: r.color, gather: g, throws: r.throws });
if (this.atkT >= 0) {
this.agent.stop(); a.wish[0] = a.wish[1] = 0; a.yaw = Math.atan2(pb.z - b.z, pb.x - b.x);
const prev = this.atkT; this.atkT += dt; const t = this.atkT;
a.anim = 'attack';
a.animT = t < charge ? rel * (charge > 0 ? t / charge : 1) : t < fireEnd ? rel : rel + (t - fireEnd);
if (r.throws === 'bullet' && (this.kick = (this.kick || 0) - dt) > 0) a.animT = Math.max(0, rel - 0.09);
a.animUntil = a.animT + 0.25;
const cry = Math.min(r.shoutAt ?? rel, rel) / rel * charge; if (prev <= cry && t > cry) G.events.emit('npc:cast', { actor: a });
for (let k = 0; k < shots; k++) {
const at = charge + k * gap;
if (prev < at && t >= at) {
if (this.heldOrb) {
if (seen) orbs.release(this.heldOrb, this.aimOff([pb.x, pb.y + 1.2, pb.z], this.heldOrb, r.spread ?? 0)); else orbs.drop(this.heldOrb);
this.heldOrb = null; this.kick = 0.07;
}
if (k < shots - 1 && seen) this.heldOrb = orbs.hold(a, orbOpts(r.gather && r.gather.hand ? r.gather : { appear: 0, full: gap * 0.8, from: (r.gather && r.gather.to) || [0.42, 1.02], to: (r.gather && r.gather.to) || [0.42, 1.02], spark: 0.25 }));
}
}
if (t >= total) { this.atkT = -1; a.animUntil = 0; a.anim = 'idle'; this.atkCool = r.cooldown; if (this.heldOrb) { orbs.drop(this.heldOrb); this.heldOrb = null; } }
return;
}
const open = !h.relentless || d < 1.5 || (this.lineT = (this.lineT || 0) - dt) > 0 ? this.line !== false || d < 1.5 : (this.lineT = 0.3, this.line = this.canHit(pb));
if (seen && open && d <= r.range && dy < 2.5) {
this.agent.stop(); a.wish[0] = a.wish[1] = 0; if (a.anim === 'walk') a.anim = 'idle'; a.yaw = Math.atan2(pb.z - b.z, pb.x - b.x);
if (this.atkCool <= 0) {
this.atkT = 0; this.atkCool = 1e9; G.svc('actors').play(a, 'attack'); G.events.emit('npc:attack', { actor: a, ranged: true });
const g = Object.assign({ appear: 0.14, full: 0.46 }, r.gather || {}), k = charge / rel;
this.heldOrb = orbs.hold(a, orbOpts(Object.assign({}, g, { appear: g.appear * k, full: g.full * k })));
}
return;
}
this.chaseTo(dt, h, seen ? [pb.x, pb.y, pb.z] : this.lastKnown, h.chaseSpeed);
}
canHit(pb) {
const b = this.a.body, ph = G.svc('nav').ph, O = G.svc('oranges'), v = [pb.x - b.x, pb.y - b.y, pb.z - b.z], L = Math.hypot(...v) || 1, u = v.map((k) => k / L), far = Math.max(0, L - 0.4);
for (const w of [0.12, -0.12]) {
const o = [b.x - u[2] * w, b.y + 1.2, b.z + u[0] * w], at = (s) => o.map((k, i) => k + u[i] * s);
if (ph.raycast(o, u, far, (c) => c.solid && !c.npcOnly && !c.playerOnly && !c.pane)) return false;
for (let s = 0.3; s < far; s += 0.07) { const h = O.hitTest(ph, at(s), at(Math.min(far, s + 0.07))); if (h && h.kind !== 'water' && !h.glass) return false; }
}
return true;
}
aimOff(at, orb, deg) {
if (!deg) return at;
const o = orb.p || at, dx = at[0] - o[0], dy = at[1] - o[1], dz = at[2] - o[2], L = Math.hypot(dx, dy, dz) || 1;
const rad = deg * Math.PI / 180, yaw = Math.atan2(dz, dx) + (Math.random() * 2 - 1) * rad, pitch = Math.asin(dy / L) + (Math.random() * 2 - 1) * rad * 0.5;
return [o[0] + Math.cos(pitch) * Math.cos(yaw) * L, o[1] + Math.sin(pitch) * L, o[2] + Math.cos(pitch) * Math.sin(yaw) * L];
}
follow(targetId, seconds) { this.followId = targetId; this.followT = seconds; this.state = 'follow'; this.repath = 0; this.a.restAnim = null; this.a.anim = 'idle'; }
update(dt) {
const a = this.a;
if (this.huntCheck(dt)) { this.hunt(dt); return; }
if (this.state === 'follow') {
this.followT -= dt;
const tgt = G.svc('actors').get(this.followId);
if (!tgt || this.followT <= 0) { this.state = 'idle'; this.agent.stop(); this.t = 1; return; }
const tb = tgt.body, b = a.body;
const d = Math.hypot(tb.x - b.x, tb.z - b.z), dy = Math.abs(tb.y - b.y);
if (d < (this.spec.followDist || 1.8) && dy < 1) { this.agent.stop(); if (a.anim === 'walk') a.anim = 'idle'; a.yaw = Math.atan2(tb.z - b.z, tb.x - b.x); }
else if ((this.repath -= dt) <= 0 || (this.agent.done && this.repath < 0.5)) { this.repath = 0.8; this.agent.goTo(tb.x, tb.y, tb.z, true); }
this.agent.update(dt, this.spec.runSpeed || a.speed * 1.6);
return;
}
this.alertT = Math.max(0, (this.alertT || 0) - dt);
if (this.state === 'investigate') {
this.agent.update(dt, a.speed * (this.spec.investigateSpeed || this.invSpeed || 1.3));
if (this.agent.done) { this.state = 'looking'; this.t = 3 + Math.random() * 2; this.lookYaw = a.yaw; this.noiseAt = null; }
return;
}
if (this.state === 'looking') {
a.wish[0] = a.wish[1] = 0; if (a.anim === 'walk') a.anim = 'idle';
const want = (this.aware || 0) > 0.45 ? this.lookYaw : this.lookYaw + Math.sin((this.t || 0) * 1.3) * 1.2;
a.yaw += G.math.wrapAngle(want - a.yaw) * Math.min(1, dt * 4);
if ((this.t -= dt) <= 0) { this.state = 'idle'; this.t = 0.5; this.noisePrio = 3; }
return;
}
if (this.state === 'moving') {
this.agent.update(dt, a.speed);
if (this.agent.done) {
if (this.task === 'poi' && this.poi) {
this.state = 'resting'; this.t = this.poi.time || 6; this.a.restAnim = this.poi.anim && this.spec.restAnims && this.spec.restAnims.includes(this.poi.anim) ? this.poi.anim : null;
if (this.a.restAnim) this.a.anim = this.a.restAnim;
if (this.poi.face !== undefined) a.yaw = this.poi.face;
G.events.emit('npc:poi', { actor: a, poi: this.poi });
} else { this.state = 'idle'; this.t = 0.5 + Math.random() * 2.5; }
}
return;
}
a.wish[0] = a.wish[1] = 0;
if ((this.t -= dt) <= 0) {
if (this.state === 'resting') { this.a.restAnim = null; this.a.anim = 'idle'; }
this.begin(this.pickTask());
}
}
}
class AISystem {
constructor() {
this.brains = new Map();
G.services.register('ai', this);
G.events.on('player:whistle', (p) => {
for (const br of this.brains.values()) if (br.spec.comesWhenCalled) {
const b = br.a.body; if (Math.hypot(b.x - p.x, b.z - p.z) < 200) { br.follow(p.id, Infinity); G.events.emit('npc:called', { actor: br.a }); }
}
});
G.events.on('player:dismiss', () => { for (const br of this.brains.values()) if (br.state === 'follow') br.followT = 0; });
G.events.on('npc:hit', (e) => { const br = this.brains.get(e.actor.id); if (br && br.spec.hunt && !e.actor.dead) br.startHunt(true); });
G.events.on('player:respawned', () => {
for (const br of this.brains.values()) if (br.spec.hunt && br.spec.hunt.forgetOnRespawn !== false) { br.enraged = false; if (br.state === 'hunt') br.endHunt(); }
});
}
attach(actor, spec) { const b = spec.drives && G.CarBrain ? new G.CarBrain(actor, spec) : spec.swims && G.SwimBrain ? new G.SwimBrain(actor, spec) : new Brain(actor, spec); this.brains.set(actor.id, b); actor.brain = b; return b; }
update(dt) { for (const b of this.brains.values()) if (!b.a.dead) b.update(dt); }
}
G.AISystem = AISystem; G.NavAgent = NavAgent; G.Brain = Brain;
})();
;
(function () {
'use strict';
const M = G.math;
class PlayerSystem {
constructor(input, physics, actors, cfg) {
this.in = input; this.ph = physics; this.cfg = cfg;
const s = G.data.config.spawn;
this.actor = actors.spawn({ id: 'player', name: 'You', kind: 'player', pos: s.pos, radius: 0.22, height: 1.72, step: 0.42, visible: false });
this.body = this.actor.body; this.body.isPlayer = true;
this.yaw = s.yaw; this.pitch = s.pitch || 0; this.noclip = false;
this.cam = { pos: [0, 0, 0], fwd: [0, 0, -1], yaw: 0, pitch: 0, fov: (cfg.fov || 75) * Math.PI / 180 };
this.focus = null; this.bob = 0;
G.services.register('player', this);
this.dead = false; this.deadT = 0;
this.stats = Object.assign({ maxHealth: 5, walkSpeed: 3.0, runSpeed: 5.8, jumpSpeed: 5.2, swimFactor: 0.5, hitCooldown: 1.0 }, cfg.player || {});
this.health = this.stats.maxHealth; this.graceT = 0;
G.events.on('player:died', (e) => {
if (this.dead) return; this.dead = true; this.health = 0; this.deathCause = (e && e.cause) || 'unknown';
this.deadT = G.data.traffic ? G.data.traffic.respawnDelay : 3;
G.events.emit('player:health', { health: 0, max: this.stats.maxHealth });
});
}
hurt(n = 1, cause = 'unknown') {
if (this.dead || this.noclip || this.unseen || this.graceT > 0 || n <= 0 || G.power('shield', 0)) return false;
this.health = Math.max(0, this.health - n); this.graceT = this.stats.hitCooldown;
G.events.emit('player:hurt', { health: this.health, max: this.stats.maxHealth, cause });
G.events.emit('player:health', { health: this.health, max: this.stats.maxHealth });
if (this.health <= 0) G.events.emit('player:died', { cause });
return true;
}
heal(n = 1) {
if (this.dead) return;
this.health = Math.min(this.stats.maxHealth, this.health + n);
G.events.emit('player:health', { health: this.health, max: this.stats.maxHealth });
}
setStat(name, value) {
if (!(name in this.stats)) { console.warn('unknown player stat', name, Object.keys(this.stats)); return; }
this.stats[name] = value;
if (name === 'maxHealth') this.health = Math.min(this.health, value);
G.events.emit('player:health', { health: this.health, max: this.stats.maxHealth });
}
update(dt) {
const I = this.in, b = this.body;
if (this.dead) {
this.in.consumeMouse();
this.deadT -= dt;
this.cam.pos = [b.x, b.y + Math.max(0.25, 1.6 - (3 - this.deadT) * 3), b.z];
this.pitch = Math.min(1.2, this.pitch + dt * 1.5); const cp = Math.cos(this.pitch);
this.cam.fwd = [Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp]; this.cam.pitch = this.pitch;
this.focus = null;
if (this.deadT <= 0 && !this.over) { this.over = true; G.events.emit('player:over'); }
return;
}
const [mx, my] = I.consumeMouse();
const sens = this.cfg.mouseSensitivity || 0.0024;
this.yaw += mx * sens + I.axis('turnLeft', 'turnRight') * dt * 2.2;
this.pitch = M.clamp(this.pitch - my * sens + I.axis('lookDown', 'lookUp') * dt * 1.5, -1.45, 1.45);
const f = I.axis('back', 'forward'), s = I.axis('left', 'right');
const run = I.isDown('run');
const st = this.stats;
const sp = (run ? st.runSpeed : st.walkSpeed) * (b.inWater ? st.swimFactor : 1) * G.power('speed');
const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
let vx = (sy * f + cy * s), vz = (-cy * f + sy * s);
const l = Math.hypot(vx, vz); if (l > 1) { vx /= l; vz /= l; }
{
const wasGrounded = b.grounded, x0 = b.x, z0 = b.z; let jumped = false;
if (I.wasPressed('jump') && (b.grounded || b.inWater)) { b.vy = b.inWater ? 3.5 : st.jumpSpeed * Math.sqrt(G.power('jump')); b.grounded = false; jumped = true; }
const vy0 = b.vy;
this.ph.move(b, vx * sp * dt, vz * sp * dt, dt);
const snd = G.svc('sound');
const mv = dt > 0 ? Math.hypot(b.x - x0, b.z - z0) / dt : 0;
this.moving = mv > 0.4 ? (run ? 'run' : 'walk') : null;
if (snd && dt > 0) snd.playerMoved(this, dt, Math.hypot(b.x - x0, b.z - z0), run, b.inWater, jumped, !wasGrounded && b.grounded ? -vy0 : 0);
}
this.bob += Math.hypot(vx, vz) * dt * (run ? 11 : 8);
const bobY = !this.noclip && b.grounded ? Math.sin(this.bob) * 0.03 * Math.min(1, Math.hypot(vx, vz)) : 0;
const cp = Math.cos(this.pitch);
this.cam.pos = [b.x, b.y + 1.6 * (b.hFull ? b.h / b.hFull : 1) + bobY, b.z];
this.cam.fwd = [sy * cp, Math.sin(this.pitch), -cy * cp];
this.cam.yaw = this.yaw; this.cam.pitch = this.pitch;
{ const w = (G.svc('renderer') || {}).drunk || 0; if (w > 0) { const t = performance.now() / 1000, y = this.yaw + Math.sin(t * 0.9) * 0.10 * w, q = Math.max(-1.45, Math.min(1.45, this.pitch + Math.sin(t * 1.37 + 1) * 0.06 * w)), k = Math.cos(q); this.cam.fwd = [Math.sin(y) * k, Math.sin(q), -Math.cos(y) * k]; this.cam.yaw = y; this.cam.pitch = q; } }
this.actor.yaw = Math.atan2(-cy, sy);
this.graceT = Math.max(0, this.graceT - Math.max(0, dt));
if (this.dead) return;
this.focus = null;
const doors = G.svc('doors');
const hit = doors && doors.pickRay(this.cam.pos, this.cam.fwd, 2.6);
if (hit) this.focus = { type: 'door', door: hit.door, label: hit.door.locked && hit.door.tried ? hit.door.name + ': locked' : (hit.door.target > 0.5 ? 'Close ' : 'Open ') + hit.door.name };
{ const pw = G.svc('powers'), u = pw && pw.pick(this.cam.pos, this.cam.fwd, hit ? hit.t : 2.6); if (u) this.focus = { type: 'use', use: u, label: u.use.prompt }; }
if (I.wasPressed('interact') && this.focus) {
if (this.focus.type === 'door') doors.toggle(this.focus.door.id, 'player');
else if (this.focus.type === 'use') G.svc('powers').use(this.focus.use);
G.events.emit('player:interact', this.focus);
}
if (I.wasPressed('whistle')) { const near = G.svc('actors').list.some((a) => a.brain && !a.dead && a.brain.spec.comesWhenCalled && a.brain.state === 'follow' && a.brain.followId === 'player'); G.events.emit(near ? 'player:dismiss' : 'player:whistle', { id: 'player', x: b.x, y: b.y, z: b.z }); }
}
}
G.PlayerSystem = PlayerSystem;
})();
;
(function () {
'use strict';
const M = G.math;
class TrafficSystem {
constructor(physics) {
this.ph = physics; this.cfg = G.data.traffic; this.trucks = [];
this.timers = this.cfg.lanes.map(() => 1 + Math.random() * 4);
G.services.register('traffic', this);
}
rand([a, b]) { return a + Math.random() * (b - a); }
update(dt) {
const C = this.cfg;
C.lanes.forEach((lane, i) => {
if ((this.timers[i] -= dt) > 0) return;
this.timers[i] = this.rand(C.interval);
this.trucks.push({ x: lane.dir > 0 ? C.x0 : C.x1, z: lane.z, dir: lane.dir, speed: this.rand(C.speed) });
});
for (const t of this.trucks) {
t.x += t.dir * t.speed * dt;
const g = this.ph.terrainAt(t.x, t.z); t.y = g === null ? -0.6 : g;
}
this.trucks = this.trucks.filter((t) => t.x >= C.x0 - 1 && t.x <= C.x1 + 1);
const p = G.svc('player'); if (!p || p.dead || p.noclip || p.unseen || G.power('shield', 0)) return;
const b = p.body;
for (const t of this.trucks) {
if (Math.abs(b.x - t.x) < C.halfLength + b.r && Math.abs(b.z - t.z) < C.halfWidth + b.r && b.y < t.y + 2.0 && b.y + b.h > t.y) {
G.events.emit('player:died', { cause: 'truck', by: t });
break;
}
}
}
collectSprites(cam, out) {
for (const t of this.trucks) {
const yaw = t.dir > 0 ? 0 : Math.PI;
const toCam = Math.atan2(cam.pos[2] - t.z, cam.pos[0] - t.x);
const dir = ((Math.round(M.wrapAngle(toCam - yaw) / (Math.PI / 4)) % 8) + 8) % 8;
out.push({ x: t.x, y: t.y, z: t.z, name: this.cfg.sprite, dir, frame: 0, light: 0.9 });
}
}
}
G.TrafficSystem = TrafficSystem;
})();
;
(function () {
'use strict';
const N = 64, MAX = 24, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), solidAt = (px, x, y) => x >= 0 && y >= 0 && x < N && y < N && px[(y * N + x) * 4 + 3] > 127;
const store = new WeakMap();
const arts = new Map();
function read(im, n, c, flip) {
const v = document.createElement('canvas'); v.width = v.height = n; const x = v.getContext('2d', { willReadFrequently: true }); x.imageSmoothingEnabled = false; if (flip) { x.translate(n, 0); x.scale(-1, 1); }
x.drawImage(im, c.sx || 0, c.sy || 0, c.sw || n, c.sh || n, 0, 0, n, n); return x.getImageData(0, 0, n, n).data;
}
function frame(L, cell, flip) {
let m = store.get(L); if (!m) store.set(L, (m = new Map())); const k = cell * 2 + (flip ? 1 : 0); if (m.has(k)) return m.get(k);
const c = L.cells[cell], px = read(c.image || L.image, N, c, flip); let x0 = N, y0 = N, x1 = 0, y1 = 0, sx = 0, sy = 0, n = 0;
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (px[(y * N + x) * 4 + 3] > 127) { x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1); sx += x; sy += y; n++; }
const f = { px, box: n ? [x0, y0, x1, y1] : null, mid: n ? [sx / n, sy / n] : [N / 2, N / 2] }; m.set(k, f); return f;
}
function hit(a, p, v, size, name = 'splat_orange') {
const tex = G.svc('actors').assets.textures.get(name); if (!tex) return; let art = arts.get(name);
if (!art) { const n = tex.naturalWidth || tex.width; arts.set(name, (art = { n, px: read(tex, n, {}) })); }
const b = a.body, yaw = a.car ? a.car.heading : a.yaw, c = Math.cos(yaw), s = Math.sin(yaw), dx = p[0] - b.x, dz = p[2] - b.z, turn = Math.random() * 6.283;
let f = dx * c + dz * s, w = -dx * s + dz * c, nf, nw, top = false; const y = Math.max(0.05, p[1] - b.y);
if (a.car) {
const [HL, HW] = a.car.box; f = clamp(f, -HL, HL); w = clamp(w, -HW, HW); const gf = HL - Math.abs(f), gw = HW - Math.abs(w), gy = b.h - y; top = gy < gf && gy < gw; nf = !top && gf < gw ? Math.sign(f) : 0; nw = !top && !nf ? Math.sign(w) : 0;
} else {
const l = Math.hypot(v[0], v[2]) || 1, vx = -v[0] / l, vz = -v[2] / l; nf = vx * c + vz * s; nw = -vx * s + vz * c; const out = f * nf + w * nw, d = clamp(out, 0, 0.15) - out; f += nf * d; w += nw * d;
}
const M = a.marks || (a.marks = { list: [], n: 0 }); M.list.push({ art, f, w, y, nf, nw, top, size, ct: Math.cos(turn), st: Math.sin(turn), at: [] }); if (M.list.length > MAX) M.list.shift(); M.n++;
}
function place(a, L, m, dir) {
const view = a.dead && !a.car && a.deathSeen !== undefined ? (dir + a.deathSeen - a.deathDir + 8) % 8 : dir, key = dir * 8 + view; if (m.at[key] !== undefined) return m.at[key]; m.at[key] = null;
const [k, flip] = G.spriteFrame(L, 'idle', dir, 0), F = frame(L, k, flip); if (!F.box) return null; const [x0, y0, x1, y1] = F.box, one = L.info.dirs !== 8, cf = Math.cos(view * Math.PI / 4), cw = Math.sin(view * Math.PI / 4), see = m.top || one ? 1 : m.nf * cf + m.nw * cw; if (see < 0.3) return null;
const side = m.f * cw - m.w * cf, thin = Math.max(0.6, see); let x, y, rw, rh;
if (a.car) { const across = a.car.box[0] * Math.abs(cw) + a.car.box[1] * Math.abs(cf), kx = (x1 - x0) / 2 / across, ky = (y1 - y0) / a.body.h; x = (x0 + x1) / 2 + side * kx; y = y1 - m.y * ky; rw = m.size / 2 * kx * thin; rh = m.size / 2 * ky; }
else { const px = N / (L.info.size * (a.scale || 1) * (L.info.dirScale ? L.info.dirScale[dir] ?? 1 : 1)); x = N / 2 + (one ? 0 : side) * px; y = N - 1.5 - m.y * px; rh = clamp(m.size / 2 * px, 3, 11); rw = rh * thin; }
let best = 1e9, bx = x, by = y; for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) if (solidAt(F.px, i, j)) { const d = (i + 0.5 - x) ** 2 + (j + 0.5 - y) ** 2; if (d < best) { best = d; bx = i + 0.5; by = j + 0.5; } }
if (best > 1) { const gx = F.mid[0] - bx, gy = F.mid[1] - by, g = Math.hypot(gx, gy) || 1, q = Math.min(g, 0.45 * Math.min(rw, rh)); x = bx + gx / g * q; y = by + gy / g * q; }
return (m.at[key] = { x, y, rw, rh });
}
function paint(a, L, F, dir, put) {
const [k0, flip0] = G.spriteFrame(L, 'idle', dir, 0), R = frame(L, k0, flip0), ox = Math.round(F.mid[0] - R.mid[0]), oy = Math.round(F.mid[1] - R.mid[1]);
for (const m of a.marks.list) {
const q = place(a, L, m, dir), art = m.art, S = art.n; if (!q) continue; const x = q.x + ox, y = q.y + oy;
for (let j = Math.floor(y - q.rh * 1.5); j <= y + q.rh * 1.5; j++) for (let i = Math.floor(x - q.rw * 1.5); i <= x + q.rw * 1.5; i++) {
if (!solidAt(F.px, i, j)) continue; const u = (i + 0.5 - x) / q.rw, v = (j + 0.5 - y) / q.rh, U = Math.floor((u * m.ct - v * m.st + 1) / 2 * S), V = Math.floor((u * m.st + v * m.ct + 1) / 2 * S); if (U < 0 || V < 0 || U >= S || V >= S) continue;
const e = (V * S + U) * 4; if (art.px[e + 3] > 127) put(i, j, art.px[e], art.px[e + 1], art.px[e + 2]);
}
}
}
function own(a, key, draw) {
const R = G.svc('renderer'), M = a.marks; if (!R.skin) return undefined;
if (!M.skin || M.skin.owner !== a) { if (!(M.skin = R.skin(a))) return undefined; M.key = null; }
key += '/' + M.n; if (M.key !== key) { M.key = key; const px = draw(); if (!px) { M.none = true; return undefined; } M.none = false; R.paintSkin(M.skin, px); } return M.none ? undefined : M.skin.layer;
}
G.splatter = {
hit,
layer(a, L, cell, flip, dir) {
if (!a.marks) return undefined;
return own(a, cell + '/' + dir + (flip ? 'f' : ''), () => {
const F = frame(L, cell, flip), out = new Uint8Array(frame(L, cell, false).px); let any = false;
paint(a, L, F, dir, (x, y, r, g, b) => { const o = (y * N + (flip ? N - 1 - x : x)) * 4; out[o] = r; out[o + 1] = g; out[o + 2] = b; any = true; }); return any ? out : null;
});
},
corpse(a, L, cell) {
const C = L.corpse; if (!a.marks || !C || cell < C.first) return undefined; const i = cell - C.first, K = G.corpse.LIFTS, side = Math.floor(i / 8 / K.length), M = a.marks;
return own(a, 'corpse' + i, () => {
if (M.side !== side) {
const dir = L.clips.idle.dirs.length > 1 ? side * 2 : 0, [k, flip] = G.spriteFrame(L, 'idle', dir, 0), F = frame(L, k, flip), wet = new Uint8Array(N * N * 4); let any = false;
paint(a, L, F, dir, (x, y, r, g, b) => { const o = (y * N + x) * 4; wet[o] = r; wet[o + 1] = g; wet[o + 2] = b; wet[o + 3] = 1; any = true; });
M.side = side; M.dead = any ? G.corpse.solid(L, a.sprite, G.data.npcTypes[a.def.type], side, wet) : null;
}
return M.dead && G.corpse.draw(M.dead, i % 8, K[Math.floor(i / 8) % K.length]).image.getContext('2d').getImageData(0, 0, N, N).data;
});
},
};
})();
;
(function () {
'use strict';
const MAX_SPLATS = 320;
const EAT = { down: 0.55, heal: 1.6, up: 1.75, time: 2.3 };
const xform = (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];
function invAffine(m) {
const a = m[0], b = m[1], c = m[2], d = m[4], e = m[5], f = m[6], g = m[8], h = m[9], i = m[10];
const A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g, det = a * A + b * B + c * C;
const r = [A / det, (c * h - b * i) / det, (b * f - c * e) / det, B / det, (a * i - c * g) / det, (c * d - a * f) / det, C / det, (b * g - a * h) / det, (a * e - b * d) / det];
const o = new Float32Array(16);
o[0] = r[0]; o[1] = r[1]; o[2] = r[2]; o[4] = r[3]; o[5] = r[4]; o[6] = r[5]; o[8] = r[6]; o[9] = r[7]; o[10] = r[8]; o[15] = 1;
o[12] = -(o[0] * m[12] + o[4] * m[13] + o[8] * m[14]); o[13] = -(o[1] * m[12] + o[5] * m[13] + o[9] * m[14]); o[14] = -(o[2] * m[12] + o[6] * m[13] + o[10] * m[14]);
return o;
}
const TG = 1.0;
function buildTriGrid(R) {
const cells = new Map(), tris = [];
const cut = R.cutoutLayers || new Set();
for (const arr of R.staticCPU || []) {
for (let i = 0; i + 23 < arr.length; i += 24) {
if (cut.has(Math.round(arr[i + 5]))) continue;
const a = [arr[i], arr[i + 1], arr[i + 2]], b = [arr[i + 8], arr[i + 9], arr[i + 10]], c = [arr[i + 16], arr[i + 17], arr[i + 18]];
const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
const nl = Math.hypot(n[0], n[1], n[2]); if (nl < 1e-9) continue;
const t = { a, e1, e2, n: [n[0] / nl, n[1] / nl, n[2] / nl] }; tris.push(t);
const x0 = Math.floor(Math.min(a[0], b[0], c[0]) / TG), x1 = Math.floor(Math.max(a[0], b[0], c[0]) / TG);
const z0 = Math.floor(Math.min(a[2], b[2], c[2]) / TG), z1 = Math.floor(Math.max(a[2], b[2], c[2]) / TG);
for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { const k = x * 100003 + z; let l = cells.get(k); if (!l) cells.set(k, (l = [])); l.push(t); }
}
}
return { cells, tris: tris.length };
}
function rayTris(grid, p0, p1) {
const d = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]];
const x0 = Math.floor(Math.min(p0[0], p1[0]) / TG), x1 = Math.floor(Math.max(p0[0], p1[0]) / TG);
const z0 = Math.floor(Math.min(p0[2], p1[2]) / TG), z1 = Math.floor(Math.max(p0[2], p1[2]) / TG);
let best = null; const seen = new Set();
for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
const l = grid.cells.get(x * 100003 + z); if (!l) continue;
for (const t of l) {
if (seen.has(t)) continue; seen.add(t);
const { a, e1, e2 } = t;
const pv = [d[1] * e2[2] - d[2] * e2[1], d[2] * e2[0] - d[0] * e2[2], d[0] * e2[1] - d[1] * e2[0]];
const det = e1[0] * pv[0] + e1[1] * pv[1] + e1[2] * pv[2]; if (Math.abs(det) < 1e-12) continue;
const inv = 1 / det, tv = [p0[0] - a[0], p0[1] - a[1], p0[2] - a[2]];
const u = (tv[0] * pv[0] + tv[1] * pv[1] + tv[2] * pv[2]) * inv; if (u < 0 || u > 1) continue;
const qv = [tv[1] * e1[2] - tv[2] * e1[1], tv[2] * e1[0] - tv[0] * e1[2], tv[0] * e1[1] - tv[1] * e1[0]];
const v = (d[0] * qv[0] + d[1] * qv[1] + d[2] * qv[2]) * inv; if (v < 0 || u + v > 1) continue;
const s = (e2[0] * qv[0] + e2[1] * qv[1] + e2[2] * qv[2]) * inv; if (s < 0 || s > 1) continue;
if (!best || s < best.s) {
let n = t.n; if (n[0] * d[0] + n[1] * d[1] + n[2] * d[2] > 0) n = [-n[0], -n[1], -n[2]];
best = { s, n, tri: t };
}
}
}
return best;
}
function coplanarTris(grid, p, n, size) {
const out = [], seen = new Set(), r = size * 0.75;
for (let z = Math.floor((p[2] - r) / TG); z <= Math.floor((p[2] + r) / TG); z++)
for (let x = Math.floor((p[0] - r) / TG); x <= Math.floor((p[0] + r) / TG); x++) {
const l = grid.cells.get(x * 100003 + z); if (!l) continue;
for (const t of l) {
if (seen.has(t)) continue; seen.add(t);
if (Math.abs(t.n[0] * n[0] + t.n[1] * n[1] + t.n[2] * n[2]) < 0.999) continue;
if (Math.abs(t.n[0] * (t.a[0] - p[0]) + t.n[1] * (t.a[1] - p[1]) + t.n[2] * (t.a[2] - p[2])) > 0.02) continue;
out.push(t);
}
}
return out;
}
function clipToTri(poly, t) {
const V = [t.a, [t.a[0] + t.e1[0], t.a[1] + t.e1[1], t.a[2] + t.e1[2]], [t.a[0] + t.e2[0], t.a[1] + t.e2[1], t.a[2] + t.e2[2]]];
let out = poly;
for (let i = 0; i < 3 && out.length; i++) {
const A = V[i], B = V[(i + 1) % 3], Cx = V[(i + 2) % 3];
const E = [B[0] - A[0], B[1] - A[1], B[2] - A[2]];
let m = [t.n[1] * E[2] - t.n[2] * E[1], t.n[2] * E[0] - t.n[0] * E[2], t.n[0] * E[1] - t.n[1] * E[0]];
if (m[0] * (Cx[0] - A[0]) + m[1] * (Cx[1] - A[1]) + m[2] * (Cx[2] - A[2]) < 0) m = [-m[0], -m[1], -m[2]];
const d = (q) => m[0] * (q[0] - A[0]) + m[1] * (q[1] - A[1]) + m[2] * (q[2] - A[2]);
const res = [];
for (let k = 0; k < out.length; k++) {
const P = out[k], Q = out[(k + 1) % out.length], dp = d(P), dq = d(Q);
if (dp >= 0) res.push(P);
if ((dp >= 0) !== (dq >= 0)) { const f = dp / (dp - dq); res.push([P[0] + (Q[0] - P[0]) * f, P[1] + (Q[1] - P[1]) * f, P[2] + (Q[2] - P[2]) * f]); }
}
out = res;
}
return out.length >= 3 ? out : [];
}
G.TriGrid = { build: buildTriGrid, ray: rayTris };
class OrangeSystem {
constructor(input) {
this.in = input; this.flying = []; this.splats = [];
this.state = 'ready'; this.t = 0; this.count = 0;
G.services.register('oranges', this);
}
getGrid() {
const R = G.svc('renderer');
if (!this.grid || this.gridVer !== R.staticVersion) { this.grid = buildTriGrid(R); this.gridVer = R.staticVersion; }
return this.grid;
}
update(dt) { this.dt = dt;
const player = G.svc('player'); const b = player.body;
this.t += dt * (this.state === 'eat' ? 1 : G.power('throwRate'));
if (this.in.wasPressed('eat') && this.state === 'ready' && !player.dead) { this.state = 'eat'; this.t = 0; this.eaten = false; G.events.emit('player:eat'); }
if (this.state === 'eat') { if (player.dead) this.state = 'ready'; else { if (!this.eaten && this.t > EAT.heal) { this.eaten = true; player.heal(1); } if (this.t > EAT.time) { this.state = 'ready'; this.t = 0; } } }
if (this.in.wasPressed('throw') && this.state === 'ready' && !player.dead) { this.state = 'windup'; this.t = 0; G.events.emit('player:throw'); }
if (this.state === 'windup' && this.t > 0.16) { this.launch(player); this.state = 'release'; this.t = 0; }
else if (this.state === 'release' && this.t > 0.12) { this.state = 'empty'; this.t = 0; }
else if (this.state === 'empty' && this.t > 0.35) { this.state = 'return'; this.t = 0; }
else if (this.state === 'return' && this.t > 0.22) { this.state = 'ready'; this.t = 0; }
this.drawFPV(player);
this.stepProjectiles(dt);
for (const s of this.splats) if (s.follow) s.model = s.follow.model;
}
launch(player) {
const c = player.cam, f = c.fwd, r = [Math.cos(c.yaw), 0, Math.sin(c.yaw)];
const p = [c.pos[0] + f[0] * 0.4 + r[0] * 0.18, c.pos[1] + f[1] * 0.4 - 0.15, c.pos[2] + f[2] * 0.4 + r[2] * 0.18];
const sp = 15 * G.power('throwPower');
this.flying.push({ p, v: [f[0] * sp, f[1] * sp + 2.2, f[2] * sp], life: 4 });
const snd = G.svc('sound'); if (snd) snd.emit(c.pos, snd.SOUNDS.throw, 'throw');
}
stepProjectiles(dt) {
const ph = G.svc('physics');
for (const o of this.flying) {
o.life -= dt; o.v[1] -= 9.8 * dt;
const n = Math.max(1, Math.ceil(Math.hypot(o.v[0], o.v[1], o.v[2]) * dt / 0.06));
for (let i = 0; i < n && !o.dead; i++) {
const prev = o.p.slice();
o.p[0] += o.v[0] * dt / n; o.p[1] += o.v[1] * dt / n; o.p[2] += o.v[2] * dt / n;
const victim = this.hitActor(o.p);
if (victim) {
o.dead = true; G.svc('actors').damage(victim, G.power('orangeDamage'));
G.splatter.hit(victim, o.p, o.v, 0.6 + Math.random() * 0.35); const l = Math.hypot(o.v[0], o.v[2]) || 1, x = o.p[0] - o.v[0] / l * 0.15, z = o.p[2] - o.v[2] / l * 0.15;
if (!this.castSplat([x, o.p[1], z], [x, o.p[1] - 3, z], 'splat_orange', 0.25 + Math.random() * 0.25)) G.events.emit('orange:splat', { pos: o.p.slice(), tex: 'splat_orange' });
if (victim.car || victim.hp === undefined) break;
this.bloodBurst([victim.body.x, o.p[1], victim.body.z], o.v, victim.dead ? 40 : 24);
G.svc('debris').blood([victim.body.x, o.p[1], victim.body.z], o.v, victim.dead ? 46 : 26);
break;
}
const hit = this.hitTest(ph, prev, o.p);
if (hit && hit.glass && hit.col && hit.col.pane && !hit.col.pane.broken) {
G.svc('debris').shatter(hit.col.pane, hit.pos, o.v);
o.v = o.v.map((v) => v * 0.7); continue;
}
if (hit) { o.dead = true; if (hit.kind !== 'water') this.splat(hit); }
}
if (o.life <= 0) o.dead = true;
}
this.flying = this.flying.filter((o) => !o.dead);
}
bloodBurst(p, v, n) {
const R = G.svc('renderer');
if (!this.grid || this.gridVer !== R.staticVersion) { this.grid = buildTriGrid(R); this.gridVer = R.staticVersion; }
const vl = Math.hypot(v[0], v[2]) || 1, fx = v[0] / vl, fz = v[2] / vl;
for (let i = 0; i < n; i++) {
let d = [fx * 0.8 + (Math.random() * 2 - 1), (i % 3 === 0 ? 0.35 : -0.1) - Math.random() * 0.8, fz * 0.8 + (Math.random() * 2 - 1)];
if (i === 0) d = [0, -1, 0];
const l = Math.hypot(d[0], d[1], d[2]), reach = 1.5 + Math.random() * 2.2;
const q = [p[0] + d[0] / l * reach, p[1] + d[1] / l * reach, p[2] + d[2] / l * reach];
const h = rayTris(this.grid, p, q);
if (h) this.splat({ pos: [p[0] + (q[0] - p[0]) * h.s, p[1] + (q[1] - p[1]) * h.s, p[2] + (q[2] - p[2]) * h.s], n: h.n, tri: h.tri }, 'splat_blood', i === 0 ? 0.8 + Math.random() * 0.4 : 0.28 + Math.random() * 0.4);
}
}
prepare() { const R = G.svc('renderer'); if (!this.grid || this.gridVer !== R.staticVersion) { this.grid = buildTriGrid(R); this.gridVer = R.staticVersion; } }
castSplat(from, to, tex, size, ok) {
const R = G.svc('renderer');
if (!this.grid || this.gridVer !== R.staticVersion) { this.grid = buildTriGrid(R); this.gridVer = R.staticVersion; }
const h = rayTris(this.grid, from, to); if (!h || (ok && !ok([0, 1, 2].map((i) => from[i] + (to[i] - from[i]) * h.s)))) return false;
this.splat({ pos: [from[0] + (to[0] - from[0]) * h.s, from[1] + (to[1] - from[1]) * h.s, from[2] + (to[2] - from[2]) * h.s], n: h.n, tri: h.tri }, tex, size);
return true;
}
hitActor(p, but) {
for (const a of G.svc('actors').list) {
if (a === but || a.kind === 'player' || !a.visible || (a.dead && !a.car)) continue;
const b = a.body, r = a.def.hitRadius || (a.hp === undefined ? b.r + 0.12 : 0.4); if (a.car) { if (p[1] > b.y && p[1] < b.y + b.h && a.car.inside(p[0], p[2], 0.05)) return a; continue; }
if (p[1] < b.y || p[1] > b.y + b.h) continue;
if ((p[0] - b.x) ** 2 + (p[2] - b.z) ** 2 < r * r) return a;
}
return null;
}
hitTest(ph, a, p) {
const R = G.svc('renderer');
if (!this.grid || this.gridVer !== R.staticVersion) { this.grid = buildTriGrid(R); this.gridVer = R.staticVersion; }
const tri = rayTris(this.grid, a, p);
const box = this.hitBoxes(ph, a, p);
if (!tri) return box;
if (box && (box.kind === 'water' || box.leaf || box.glass)) {
if (box.kind === 'water') return box;
const L = Math.max(1e-6, Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]));
if (Math.hypot(box.pos[0] - a[0], box.pos[1] - a[1], box.pos[2] - a[2]) / L <= tri.s + 0.05) return box;
}
return { pos: [a[0] + (p[0] - a[0]) * tri.s, a[1] + (p[1] - a[1]) * tri.s, a[2] + (p[2] - a[2]) * tri.s], n: tri.n, tri: tri.tri };
}
hitBoxes(ph, a, p) {
const w = ph.waterAt(p[0], p[2]); if (w && p[1] < w.level) return { kind: 'water' };
const th = ph.terrainAt(p[0], p[2]);
if (th !== null && p[1] <= th) return { pos: [p[0], th, p[2]], axis: 1, sign: 1 };
const R = 0.04;
for (const c of ph.query(p[0] - R, p[2] - R, p[0] + R, p[2] + R, [])) {
if (!c.solid || c.npcOnly || c.playerOnly || c.tag === 'sprite' || c.tag === 'roof') continue;
if (p[1] < c.min[1] || p[1] > c.max[1]) continue;
let best = null;
for (let ax = 0; ax < 3; ax++) {
if (a[ax] < c.min[ax]) { const s = (c.min[ax] - a[ax]) / Math.max(1e-6, p[ax] - a[ax]); if (!best || s > best.s) best = { s, ax, sign: -1, v: c.min[ax] }; }
else if (a[ax] > c.max[ax]) { const s = (a[ax] - c.max[ax]) / Math.max(1e-6, a[ax] - p[ax]); if (!best || s > best.s) best = { s, ax, sign: 1, v: c.max[ax] }; }
}
if (!best) best = { ax: 1, sign: 1, v: c.max[1] };
const pos = p.slice(); pos[best.ax] = best.v;
if (c.door) {
const d = c.door, t = d.def.thick || 0.05; const nAx = d.def.axis === 'x' ? 2 : 0;
if (best.ax === nAx) pos[nAx] = d.def.c + best.sign * t / 2;
const along = d.def.axis === 'x' ? pos[0] : pos[2];
const leaf = d.leaves.find((L) => along >= L.a0 - 0.01 && along <= L.a1 + 0.01) || d.leaves[0];
return { pos, axis: best.ax, sign: best.sign, leaf, glass: !!c.pane, col: c };
}
return { pos, axis: best.ax, sign: best.sign, glass: c.tag === 'glass', col: c };
}
return null;
}
remove(d) { const i = this.splats.indexOf(d); if (i >= 0) { this.splats.splice(i, 1); G.svc('renderer').removeDynamic(d); } }
splat(hit, tex = 'splat_orange', size = 0.45 + Math.random() * 0.4) {
const R = G.svc('renderer');
const mb = new G.MeshBuilder((nm) => R.layerOf(nm));
const a = Math.random() * Math.PI * 2;
const off = 0.006 + (this.count++ % 40) * 0.0005;
let n = hit.n; if (!n) { n = [0, 0, 0]; n[hit.axis] = hit.sign; }
const c = [hit.pos[0] + n[0] * off, hit.pos[1] + n[1] * off, hit.pos[2] + n[2] * off];
const ref = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
let t1 = [ref[1] * n[2] - ref[2] * n[1], ref[2] * n[0] - ref[0] * n[2], ref[0] * n[1] - ref[1] * n[0]];
const tl = Math.hypot(t1[0], t1[1], t1[2]); t1 = [t1[0] / tl, t1[1] / tl, t1[2] / tl];
const t2 = [n[1] * t1[2] - n[2] * t1[1], n[2] * t1[0] - n[0] * t1[2], n[0] * t1[1] - n[1] * t1[0]];
const corner = (u, v) => {
const cu = Math.cos(a), su = Math.sin(a), du = (u * cu - v * su) * size / 2, dv = (u * su + v * cu) * size / 2;
return [c[0] + t1[0] * du + t2[0] * dv, c[1] + t1[1] * du + t2[1] * dv, c[2] + t1[2] * du + t2[2] * dv];
};
let pts = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)];
if (hit.leaf) { const inv = invAffine(hit.leaf.dyn.model); pts = pts.map((q) => xform(inv, q)); }
const light = G.svc('world').lightAt(c[0], c[1] + 0.1, c[2]);
if (hit.tri && this.grid) {
const cs = Math.cos(a), sn = Math.sin(a), h2 = size / 2;
const uvOf = (q) => { const d = [q[0] - c[0], q[1] - c[1], q[2] - c[2]];
const du = d[0] * t1[0] + d[1] * t1[1] + d[2] * t1[2], dv = d[0] * t2[0] + d[1] * t2[1] + d[2] * t2[2];
const u = (du * cs + dv * sn) / h2, v = (-du * sn + dv * cs) / h2; return [(u + 1) / 2, (1 - v) / 2]; };
let pieces = 0;
for (const t of coplanarTris(this.grid, hit.pos, hit.tri.n, size)) {
const poly = clipToTri(pts, t);
for (let i = 1; i + 1 < poly.length; i++) { const tri = [poly[0], poly[i], poly[i + 1]]; mb.poly(tri, tri.map(uvOf), tex, { light, flat: true, noTess: true }); pieces++; }
}
if (!pieces) return;
} else mb.poly(pts, [[0, 1], [1, 1], [1, 0], [0, 0]], tex, { light, flat: true, noTess: true });
const d = R.createDynamic(mb.toArrays());
if (hit.leaf) { d.follow = hit.leaf.dyn; d.model = hit.leaf.dyn.model; }
this.splats.push(d);
if (this.splats.length > MAX_SPLATS) R.removeDynamic(this.splats.shift());
G.events.emit('orange:splat', { pos: c, tex });
}
collectSprites(cam, out) {
for (const o of this.flying) out.push({ x: o.p[0], y: o.p[1] - 0.12, z: o.p[2], name: 'orange', dir: 0, frame: 0, light: 1 });
}
drawFPV(player) {
const R = G.svc('renderer'), c = player.cam, f = c.fwd;
const moving = Math.min(1, Math.hypot(this.in.axis('back', 'forward'), this.in.axis('left', 'right')));
let rx = 0.27 + Math.sin(player.bob * 0.5) * 0.012 * moving, uy = -0.25 - Math.abs(Math.cos(player.bob * 0.5)) * 0.011 * moving, fz = 0.5, sc = 0.65, show = true;
const k = (v) => Math.min(1, v);
if (this.state === 'windup') { const e = k(this.t / 0.16); rx += 0.04 * e; uy -= 0.05 * e; fz -= 0.06 * e; sc *= 1 + 0.1 * e; }
else if (this.state === 'release') { const e = k(this.t / 0.12); rx += 0.04 - 0.2 * e; uy += -0.05 + 0.3 * e; fz += 0.4 * e; show = e < 0.5; }
else if (this.state === 'empty' || player.dead) show = false;
else if (this.state === 'return') { const e = k(this.t / 0.22); uy -= 0.22 * (1 - e); }
else if (this.state === 'eat') { const s = (v) => v * v * (3 - 2 * v), e = this.t < EAT.up ? s(k(this.t / EAT.down)) : 1 - s(k((this.t - EAT.up) / (EAT.time - EAT.up))); uy -= 0.5 * e; rx -= 0.1 * e; }
{ const T = R.uiLayer && R.uiLayer.title; if (T) { this.upT = 0; show = false; } else if ((this.upT ?? 1) < 1) { this.upT = Math.min(1, this.upT + (this.dt || 0.016) / 0.5); uy -= 0.35 * (1 - this.upT) ** 2; } }
if (!show) { R.overlay = []; return; }
const fl = Math.hypot(f[0], f[2]) || 1, right = [-f[2] / fl, 0, f[0] / fl];
const up = [right[1] * f[2] - right[2] * f[1], right[2] * f[0] - right[0] * f[2], right[0] * f[1] - right[1] * f[0]];
const p = [0, 1, 2].map((i) => c.pos[i] + f[i] * fz + right[i] * rx + up[i] * uy);
const light = G.svc('world').lightAt(c.pos[0], c.pos[1], c.pos[2]);
R.overlay = [{ x: p[0], y: p[1], z: p[2], name: 'orange', dir: 0, frame: 0, scale: sc, light, view: true }];
}
}
G.OrangeSystem = OrangeSystem;
})();
;
(function () {
'use strict';
const DEF = { speed: 7, damage: 1, life: 3, radius: 0.22, light: 5.5, color: [0.95, 0.97, 1.15], hand: 1.25,
gather: { appear: 0.14, full: 0.46, from: [0.28, 0.7], to: [0.42, 1.02], spark: 0.12 } };
const TEX = 'splat_white';
const DRIP = { every: 0.22, chance: 0.9, reach: 3.2, size: [0.1, 0.28], burst: 14, burstSize: [0.18, 0.5], big: [0.95, 1.35] };
const THROWS = { burger: { sprite: 'burger', splats: ['splat_ketchup', 'splat_mustard'], burst: ['splat_sauce', 'splat_sauce2', 'splat_sauce3'], every: 0.3, size: [0.12, 0.34], big: [1.5, 1.9], spatter: 26, light: 0, radius: 0.2, pitch: 0.95 },
bullet: { sprite: 'bullet', gun: true, light: 0, radius: 0.06, hole: 'bullet_hole', holeSize: [0.09, 0.13], throwSound: 'gunshot', hitSound: 'bullet_hit' } };
const any = (l) => l[Math.floor(Math.random() * l.length)];
const rnd = (a) => a[0] + Math.random() * (a[1] - a[0]);
class OrbSystem {
constructor() {
this.orbs = []; this.fizz = []; this.mess = [];
G.services.register('orbs', this);
}
hold(caster, opts = {}) {
const set = {}; for (const [k, v] of Object.entries(opts)) if (v !== undefined) set[k] = v;
if (set.gather) set.gather = Object.assign({}, DEF.gather, set.gather);
const T = THROWS[opts.throws]; const o = Object.assign({}, DEF, set, T && { look: T, light: T.light, radius: T.radius }, { caster, held: true, t: 0, p: [0, 0, 0], v: [0, 0, 0] });
this.place(o); this.orbs.push(o); return o;
}
place(o) {
const b = o.caster.body, yaw = o.caster.yaw || 0, g = o.gather;
let fwd = 0.45, h = o.hand; o.s = 1;
if (g && g.hand) {
const q = g.hand[Math.max(0, Math.min(g.hand.length - 1, Math.floor((o.caster.animT || 0) * g.fps + 1e-6)))], c = Math.cos(yaw), s = Math.sin(yaw);
o.p = [b.x + c * q[0] - s * (q[2] || 0), b.y + q[1], b.z + s * q[0] + c * (q[2] || 0)]; o.s = Math.min(1, o.t / 0.08); return;
}
if (g) {
const k = Math.max(0, Math.min(1, (o.t - g.appear) / Math.max(0.01, g.full - g.appear))), e = k * k * (3 - 2 * k);
fwd = g.from[0] + (g.to[0] - g.from[0]) * e; h = g.from[1] + (g.to[1] - g.from[1]) * e;
o.s = o.t < g.appear ? 0 : (g.spark + (1 - g.spark) * e) * (1 + 0.09 * Math.sin(o.t * 37) + 0.05 * Math.sin(o.t * 13));
h += Math.sin(o.t * 9) * 0.015 * e;
}
o.p = [b.x + Math.cos(yaw) * fwd, b.y + h, b.z + Math.sin(yaw) * fwd];
}
release(o, at) {
if (!o || !o.held) return;
this.place(o); o.held = false; o.t = 0; o.s = 1;
const d = [at[0] - o.p[0], at[1] - o.p[1], at[2] - o.p[2]], L = Math.hypot(d[0], d[1], d[2]) || 1;
o.v = [d[0] / L * o.speed, d[1] / L * o.speed, d[2] / L * o.speed];
if (o.look && o.look.gun) { o.from = o.p.slice(); this.fizz.push({ p: o.p.slice(), t: 0, light: 6, color: [1.5, 1.1, 0.6], flash: 0.09 }); }
G.events.emit('orb:thrown', { pos: o.p.slice(), caster: o.caster, look: o.look });
}
land(oranges, size, big, put) {
const S = oranges.splats, live = new Set(S), r = size * (big ? 0.44 : 0.4); this.mess = this.mess.filter((m) => live.has(m.d));
const near = (p, k) => this.mess.filter((m) => Math.hypot(m.p[0] - p[0], m.p[1] - p[1], m.p[2] - p[2]) < (m.r + r) * k);
let at = null; const ok = (p) => { at = p.slice(); return big || !near(p, 1).length; }, last = S[S.length - 1];
put(ok); const d = S[S.length - 1]; if (!at || d === last) return;
if (big) for (const m of near(at, 1)) { oranges.remove(m.d); this.mess.splice(this.mess.indexOf(m), 1); }
this.mess.push({ p: at, r, d });
}
drip(oranges, p, v, look) {
const sp = Math.hypot(v[0], v[1], v[2]) || 1, f = [v[0] / sp, v[1] / sp, v[2] / sp];
const d = [f[0] * 0.35 + (Math.random() * 2 - 1) * 0.6, -1, f[2] * 0.35 + (Math.random() * 2 - 1) * 0.6];
if (Math.random() < 0.25) { d[1] = (Math.random() * 2 - 1) * 0.3; }
const L = Math.hypot(d[0], d[1], d[2]), r = DRIP.reach * (0.5 + Math.random() * 0.5);
const to = [p[0] + d[0] / L * r, p[1] + d[1] / L * r, p[2] + d[2] / L * r], size = rnd((look || DRIP).size);
if (look) this.land(oranges, size, false, (ok) => oranges.castSplat(p, to, any(look.splats), size, ok)); else oranges.castSplat(p, to, TEX, size);
}
burst(oranges, p, v, n, look) {
const sp = Math.hypot(v[0], v[2]) || 1, fx = v[0] / sp, fz = v[2] / sp;
const from = n ? [p[0] + n[0] * 0.15, p[1] + n[1] * 0.15, p[2] + n[2] * 0.15] : p;
for (let i = 0; i < (look ? look.spatter : DRIP.burst); i++) {
const d = [(Math.random() * 2 - 1) + (n ? n[0] * 0.6 : fx * 0.5), (Math.random() * 2 - 1) * 0.7 - 0.35 + (n ? n[1] * 0.6 : 0), (Math.random() * 2 - 1) + (n ? n[2] * 0.6 : fz * 0.5)];
const L = Math.hypot(d[0], d[1], d[2]) || 1, r = 0.8 + Math.random() * 2;
const to = [from[0] + d[0] / L * r, from[1] + d[1] / L * r, from[2] + d[2] / L * r], size = rnd(DRIP.burstSize);
if (look) this.land(oranges, size * 0.7, false, (ok) => oranges.castSplat(from, to, any(look.splats), size * 0.7, ok)); else oranges.castSplat(from, to, TEX, size);
}
}
pane(hit, q) {
if (hit.col && hit.col.pane) return hit.col.pane.broken ? null : hit.col.pane; if (hit.kind || hit.leaf) return null;
const p = hit.pos || q; return (G.svc('world').glass || []).find((g) => { const u = g.horiz ? p[0] : p[2], c = g.horiz ? p[2] : p[0]; return !g.broken && Math.abs(c - g.c) < 0.1 && u > g.o0 + 0.03 && u < g.o1 - 0.03 && p[1] > g.sill + 0.03 && p[1] < g.head - 0.03; }) || null;
}
spark(p, v) { const L = Math.hypot(...v) || 1; this.fizz.push({ p: p.map((k, i) => k - v[i] / L * 0.08), t: 0, light: 1.2, color: [1.2, 0.9, 0.5], flash: 0.1, size: 0.35 }); }
drop(o) { const i = this.orbs.indexOf(o); if (i >= 0) { this.orbs.splice(i, 1); if (o.look) { const O = G.svc('oranges'); if (O && !o.look.gun) this.land(O, 0.7, true, (ok) => O.castSplat(o.p, [o.p[0], o.p[1] - 3, o.p[2]], any(o.look.burst), 0.7, ok)); return; } this.fizz.push({ p: o.p, t: 0, light: o.light, color: o.color }); } }
update(dt) {
const player = G.svc('player'), ph = G.svc('physics'), oranges = G.svc('oranges');
for (let i = this.orbs.length - 1; i >= 0; i--) {
const o = this.orbs[i]; o.t += dt;
if (o.held) { if (o.caster.dead || (o.caster.brain && o.caster.brain.heldOrb !== o)) { this.drop(o); continue; } this.place(o); continue; }
const a = o.p, steps = Math.max(1, Math.ceil(o.speed * dt / 0.06));
let gone = false;
for (let k = 0; k < steps && !gone; k++) {
const q = [a[0] + o.v[0] * dt / steps, a[1] + o.v[1] * dt / steps, a[2] + o.v[2] * dt / steps];
if (player && !player.dead && !player.noclip) {
const pb = player.body, R = (pb.r || 0.3) + o.radius;
if (q[1] > pb.y - 0.1 && q[1] < pb.y + 1.85 && (q[0] - pb.x) ** 2 + (q[2] - pb.z) ** 2 < R * R) {
player.hurt(o.damage, o.caster && o.caster.def && o.caster.def.type ? 'npc:' + o.caster.def.type : 'orb'); G.events.emit('orb:hit', { pos: q, player: true, pitch: o.look && o.look.pitch, look: o.look });
if (oranges && !(o.look && o.look.gun)) { const s = rnd((o.look || DRIP).big), to = [q[0], pb.y - 0.5, q[2]]; if (o.look) this.land(oranges, s, true, (ok) => oranges.castSplat(q, to, any(o.look.burst), s, ok)); else oranges.castSplat(q, to, TEX, s); this.burst(oranges, q, o.v, null, o.look); }
gone = true; break;
}
}
const other = oranges && G.svc('actors').list.some((n) => n !== o.caster && n.kind !== 'player') && oranges.hitActor(q, o.caster);
if (other) {
if (o.look && o.look.gun) { G.events.emit('orb:hit', { pos: q, look: o.look }); this.spark(q, o.v); gone = true; break; }
const s = rnd((o.look || DRIP).size) + 0.45; G.splatter.hit(other, q, o.v, s, o.look ? any(o.look.burst) : TEX); G.events.emit('orb:hit', { pos: q, pitch: o.look && o.look.pitch }); this.burst(oranges, q, o.v, null, o.look); gone = true; break;
}
const hit = oranges && oranges.hitTest && !((o.thru = (o.thru || 0) - o.speed * dt / steps) > 0) ? oranges.hitTest(ph, a, q) : null, pane = hit && this.pane(hit, q);
if (pane) {
G.svc('debris').shatter(pane, hit.pos || q, o.v, true); o.thru = 0.25; o.v = o.v.map((v) => v * 0.85); o.speed *= 0.85;
} else if (hit && hit.kind !== 'water') {
G.events.emit('orb:hit', { pos: hit.pos || q, pitch: o.look && o.look.pitch, look: o.look });
if (o.look && o.look.gun) { if (hit.n || hit.axis !== undefined) oranges.splat(hit, o.look.hole, rnd(o.look.holeSize)); this.spark(hit.pos || q, o.v); gone = true; break; }
if (oranges) { if (hit.n || hit.axis !== undefined) { const s = rnd((o.look || DRIP).big); if (o.look) this.land(oranges, s, true, (ok) => { ok(hit.pos || q); oranges.splat(hit, any(o.look.burst), s); }); else oranges.splat(hit, TEX, s); } this.burst(oranges, hit.pos || q, o.v, hit.n, o.look); }
gone = true; break;
}
a[0] = q[0]; a[1] = q[1]; a[2] = q[2];
o.trail = (o.trail || 0) + o.speed * dt / steps;
if (o.trail >= (o.look || DRIP).every && oranges && !(o.look && o.look.gun)) { o.trail = 0; if (Math.random() < DRIP.chance) this.drip(oranges, a, o.v, o.look); }
}
if (gone || o.t > o.life) { this.orbs.splice(i, 1); if (!o.look) this.fizz.push({ p: o.p.slice(), t: 0, light: o.light * 1.4, color: o.color }); }
}
for (let i = this.fizz.length - 1; i >= 0; i--) if ((this.fizz[i].t += dt) > (this.fizz[i].flash || 0.35)) this.fizz.splice(i, 1);
const R = G.svc('renderer');
R.dynLights = [
...this.orbs.map((o) => ({ pos: o.p, radius: o.light * (o.held ? Math.max(0, o.s ?? 1) : 1), color: o.color, span: ph.lightSpan(o.p) })).filter((l) => l.radius > 0.05),
...this.fizz.map((f) => ({ pos: f.p, radius: f.light * (1 - f.t / (f.flash || 0.35)), color: f.color, span: f.span || (f.span = ph.lightSpan(f.p)) })),
];
}
collectSprites(cam, out) {
for (const o of this.orbs) {
const s = o.held ? Math.max(0, o.s ?? 1) : 1; if (s < 0.02) continue;
if (o.look && o.look.gun) {
if (o.held) continue; const L = Math.hypot(...o.v) || 1, back = Math.min(1.5, o.from ? Math.hypot(o.p[0] - o.from[0], o.p[1] - o.from[1], o.p[2] - o.from[2]) : 9);
for (let i = 0; i < 18 && i * 0.07 <= back; i++) { const s = 1 - i * 0.045; out.push({ x: o.p[0] - o.v[0] / L * i * 0.07, y: o.p[1] - o.v[1] / L * i * 0.07 - 0.07 * s, z: o.p[2] - o.v[2] / L * i * 0.07, name: 'bullet', dir: 0, frame: 0, scale: s, emissive: true, light: 1 }); } continue;
}
if (o.look) {
const W = G.svc('world'); let [x, y, z] = o.p, k = s;
if (o.held) {
const b = o.caster.body, u = cam.pos[0] - b.x, w = cam.pos[2] - b.z, d = Math.hypot(u, w) || 1, f = (u * Math.cos(o.caster.yaw) + w * Math.sin(o.caster.yaw)) / d;
if (Math.abs(f) < 0.8 && d > 1.2) { const behind = 0.08 - ((x - b.x) * u + (z - b.z) * w) / d; if (behind > 0) { const D = Math.hypot(cam.pos[0] - x, cam.pos[1] - y, cam.pos[2] - z), m = Math.min(0.6, behind / D * 1.05); x += (cam.pos[0] - x) * m; y += (cam.pos[1] - y) * m; z += (cam.pos[2] - z) * m; k *= 1 - m; } }
}
out.push({ x, y: y - 0.33 * k, z, name: o.look.sprite, dir: 0, cell: o.held ? 0 : Math.floor(o.t * 18) % 8, scale: k, light: W ? W.lightAt(o.p[0], o.p[1], o.p[2]) : 1 }); continue;
}
out.push({ x: o.p[0], y: o.p[1] - 0.275 * s, z: o.p[2], name: 'orb', dir: 0, frame: 0, scale: s, emissive: true, light: 1 });
}
for (const f of this.fizz) if (f.flash) { const s = f.size || 1; out.push({ x: f.p[0], y: f.p[1] - 0.35 * s, z: f.p[2], name: 'muzzle_flash', dir: 0, cell: Math.min(2, Math.floor(f.t / f.flash * 3)), scale: s, emissive: true, light: 1 }); } else { const s = 1 + f.t * 3; out.push({ x: f.p[0], y: f.p[1] - 0.275 * s, z: f.p[2], name: 'orb', dir: 0, frame: 2, scale: s * (1 - f.t / 0.35), emissive: true, light: 1 }); }
}
}
G.OrbSystem = OrbSystem;
})();
;
(function () {
'use strict';
const DEFAULTS = {
step: 3, run: 8, splash: 6, jump: 3, land: 4, landPerSpeed: 0.5, throw: 3, splat: 8, glass: 14, splatCome: 1, glassCome: 2,
door: 9, doorClose: 10, garage: 14, whistle: 18, doorLoss: 6, wallLoss: 10, stepWalk: 0.75, stepRun: 1.1,
};
const SOUNDS = new Proxy({}, { get: (o, k) => { const c = (G.data.config && G.data.config.noise) || {}; const v = c[k]; return Number.isFinite(+v) && v !== null && v !== '' ? +v : DEFAULTS[k]; } });
const YOURS = new Set(['step', 'run', 'jump', 'land', 'splash', 'throw']);
class SoundSystem {
constructor() {
this.recent = [];
G.services.register('sound', this);
this.SOUNDS = SOUNDS;
G.events.on('orange:splat', (e) => { if (e.tex === 'splat_orange') this.emit(e.pos, SOUNDS.splat, 'splat'); });
G.events.on('glass:shattered', (e) => { const p = e.at || (e.pane && e.pane.center); if (p) this.emit(p, e.foe ? 0 : SOUNDS.glass, 'glass'); });
for (const e of ['player:whistle', 'player:dismiss']) G.events.on(e, (p) => this.emit([p.x, p.y + 1.5, p.z], SOUNDS.whistle, 'whistle'));
const doorPos = (d) => d.center || [0, 0, 0];
G.events.on('door:opening', (e) => { if (e.who === 'player') this.emit(doorPos(e.door), e.door.kind === 'garage' ? SOUNDS.garage : SOUNDS.door, 'door'); });
G.events.on('door:closing', (e) => { if (e.who === 'player') this.emit(doorPos(e.door), e.door.kind === 'garage' ? SOUNDS.garage : SOUNDS.doorClose, 'door'); });
}
emit(pos, loud, kind = 'noise') {
G.events.emit('noise', { pos, loud, kind });
const nav = G.svc('nav'), ai = G.svc('ai'); if (YOURS.has(kind)) loud *= G.power('quiet'); if (!nav || !ai || !(loud > 0)) return [];
const rec = { pos: pos.slice(), loud, kind, t: performance.now(), heard: [] }; this.recent.push(rec); if (this.recent.length > 20) this.recent.shift();
const listeners = [];
for (const br of ai.brains.values()) {
if (br.a.dead || !br.hear || !br.spec.hunt) continue;
const ears = br.spec.hearing ?? 1; if (!(ears > 0)) continue;
const b = br.a.body; if (Math.hypot(b.x - pos[0], b.z - pos[2]) > loud * ears + 1) continue;
listeners.push(br);
}
if (!listeners.length) return [];
const reach = loud * Math.max(...listeners.map((br) => br.spec.hearing ?? 1));
const dist = this.spread(nav, pos, reach);
const heard = [];
for (const br of listeners) {
const b = br.a.body, ears = br.spec.hearing ?? 1;
const n = nav.nearest(b.x, b.y + 0.1, b.z, 1.5);
let d = n >= 0 && dist.has(n) ? dist.get(n) : Infinity;
const eye = [b.x, b.y + 1.2, b.z], v = [pos[0] - eye[0], pos[1] - eye[1], pos[2] - eye[2]], L = Math.hypot(v[0], v[1], v[2]);
if (L < d) {
const blocked = L > 0.3 && nav.ph.raycast(eye, [v[0] / L, v[1] / L, v[2] / L], L - 0.2, (c) => c.solid && !c.npcOnly && !c.playerOnly && c.tag !== 'rail');
d = Math.min(d, blocked ? L + SOUNDS.wallLoss : L);
}
if (d <= loud * ears) heard.push([d, br]);
}
const come = { splat: SOUNDS.splatCome, glass: SOUNDS.glassCome }[kind];
if (come !== undefined) {
const going = (br) => br.state === 'hunt' || (br.state === 'investigate' && br.noiseAt && Math.hypot(br.noiseAt[0] - pos[0], br.noiseAt[1] - pos[1], br.noiseAt[2] - pos[2]) < 6);
let left = come - [...ai.brains.values()].filter((br) => !br.a.dead && br.state === 'investigate' && going(br)).length;
heard.sort((p, q) => p[0] - q[0]); heard.splice(0, heard.length, ...heard.filter(([, br]) => going(br) || left-- > 0));
}
heard.forEach(([d, br], i) => { heard[i] = br; rec.heard.push(br.a.name || br.a.id); br.hear(pos, loud, kind, d); });
return heard;
}
spread(nav, pos, reach) {
const N = nav.nodes, dist = new Map();
let s = nav.nearest(pos[0], pos[1], pos[2], 1.5);
if (s < 0) s = nav.nearest(pos[0], pos[1] - 1.2, pos[2], 2.5);
if (s < 0) return dist;
const doors = G.svc('doors');
const heap = new (nav.constructor.Heap || Heap)();
const d0 = Math.hypot(N.x[s] - pos[0], N.y[s] - pos[1], N.z[s] - pos[2]);
dist.set(s, d0); heap.push(s, d0);
while (heap.size) {
const i = heap.pop(), di = dist.get(i);
if (di > reach) break;
const e = N.edges[i];
for (let k = 0; k < e.length; k += 2) {
const o = e[k]; let c = di + e[k + 1];
if (N.door[o] >= 0 && N.door[i] < 0 && doors && !doors.isOpen(N.door[o])) c += SOUNDS.doorLoss;
if (c > reach) continue;
const old = dist.get(o); if (old !== undefined && old <= c) continue;
dist.set(o, c); heap.push(o, c);
}
}
return dist;
}
yourSteps(speed, dt, grounded, inWater, landSpeed) {
const st = (G.svc('player') || {}).stats || {}, pace = speed / Math.max(0.1, st.walkSpeed || 3);
if (landSpeed > 2) { this.footT = 0; G.events.emit('player:step', { run: Math.min(1, landSpeed / 6), land: true }); return; }
if (!grounded || inWater || speed < 0.4) { this.footT = Math.min(this.footT ?? 0.5, 0.5); return; }
this.footT = (this.footT ?? 0.5) + dt * Math.pow(Math.min(5, Math.max(0.4, pace)), 0.65) * 2.1;
if (this.footT >= 1) { this.footT %= 1; G.events.emit('player:step', { run: Math.max(0, Math.min(1, pace - 1)) }); }
}
playerMoved(player, dt, moved, run, inWater, jumped, landSpeed) {
const b = player.body, at = [b.x, b.y + 0.1, b.z];
if (player.noclip) return;
if (jumped) this.emit(at, SOUNDS.jump, 'jump');
this.yourSteps(moved / dt, dt, b.grounded, inWater, landSpeed);
if (landSpeed > 2) this.emit(at, SOUNDS.land + (landSpeed - 2) * SOUNDS.landPerSpeed, 'land');
if (!b.grounded && !inWater) return;
this.stepAcc = (this.stepAcc || 0) + moved;
const every = run ? SOUNDS.stepRun : SOUNDS.stepWalk;
if (this.stepAcc >= every) { this.stepAcc -= every; this.emit(at, inWater ? SOUNDS.splash : run ? SOUNDS.run : SOUNDS.step, inWater ? 'splash' : run ? 'run' : 'step'); }
}
}
class Heap {
constructor() { this.a = []; this.p = []; }
push(v, pr) { const a = this.a, p = this.p; a.push(v); p.push(pr); let i = a.length - 1; while (i > 0) { const j = (i - 1) >> 1; if (p[j] <= p[i]) break; [a[i], a[j]] = [a[j], a[i]]; [p[i], p[j]] = [p[j], p[i]]; i = j; } }
pop() { const a = this.a, p = this.p, top = a[0], lv = a.pop(), lp = p.pop(); if (a.length) { a[0] = lv; p[0] = lp; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && p[l] < p[m]) m = l; if (r < a.length && p[r] < p[m]) m = r; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; [p[i], p[m]] = [p[m], p[i]]; i = m; } } return top; }
get size() { return this.a.length; }
}
G.SoundSystem = SoundSystem; G.data.sounds = SOUNDS;
})();
;
(function () {
'use strict';
const DEFAULTS = { on: true, rate: 11025, bits: 7, drive: 0.7, highpass: 150, lowpass: 6500, reverb: 0.3, reverbTime: 1.6, output: 0.75 };
const WORKLET = `
  class PsxCrush extends AudioWorkletProcessor {
    static get parameterDescriptors() { return [{ name: 'rate', defaultValue: 11025, minValue: 500, maxValue: 96000 }, { name: 'bits', defaultValue: 8, minValue: 1, maxValue: 24 }]; }
    constructor() { super(); this.ph = 0; this.hold = [0, 0]; }
    process(ins, outs, P) {
      const i = ins[0], o = outs[0]; if (!i || !i.length) return true;
      const step = Math.min(1, P.rate[0] / sampleRate), q = Math.pow(2, Math.max(1, P.bits[0]) - 1);
      let ph0 = this.ph, ph = ph0;
      for (let c = 0; c < o.length; c++) {
        const x = i[c] || i[0], y = o[c]; let h = this.hold[c] || 0; ph = ph0;
        for (let n = 0; n < y.length; n++) { ph += step; if (ph >= 1) { ph -= 1; h = Math.round(x[n] * q) / q; } y[n] = h; }
        this.hold[c] = h;
      }
      this.ph = ph; return true;
    }
  }
  registerProcessor('psx-crush', PsxCrush);`;
const loaded = new WeakMap();
function shaperCurve(drive) {
const n = 2048, c = new Float32Array(n), k = Math.max(0, drive) * 60;
for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; c[i] = k > 0 ? ((1 + k) * x) / (1 + k * Math.abs(x)) : x; }
return c;
}
function impulse(ctx, secs) {
const sr = ctx.sampleRate, len = Math.max(1, Math.round(sr * secs)), b = ctx.createBuffer(2, len, sr);
for (let ch = 0; ch < 2; ch++) {
const d = b.getChannelData(ch);
for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3) * 0.5;
for (const [t, a] of [[0.031, 0.5], [0.047, 0.4], [0.073, 0.32], [0.11, 0.25]]) { const k = Math.round((t + ch * 0.007) * sr); if (k < len) d[k] += a; }
}
return b;
}
function chain(ctx, settings) {
const input = ctx.createGain(), output = ctx.createGain();
const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.Q.value = 0.7;
const shaper = ctx.createWaveShaper(); shaper.oversample = 'none';
const crushIn = ctx.createGain(), crushOut = ctx.createGain();
const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.9;
const dry = ctx.createGain(), wet = ctx.createGain(), verb = ctx.createConvolver(), level = ctx.createGain();
hp.connect(shaper); shaper.connect(crushIn); crushOut.connect(lp);
lp.connect(dry); lp.connect(verb); verb.connect(wet); dry.connect(level); wet.connect(level); level.connect(output);
crushIn.connect(crushOut);
let S = Object.assign({}, DEFAULTS), crusher = null, verbTime = -1, routedOn = null;
const useNode = (node) => { crushIn.disconnect(); crushIn.connect(node); node.connect(crushOut); crusher = node; set(S); };
if (ctx.audioWorklet && typeof AudioWorkletNode !== 'undefined') {
let p = loaded.get(ctx);
if (!p) { p = ctx.audioWorklet.addModule('data:application/javascript,' + encodeURIComponent(WORKLET)); loaded.set(ctx, p); }
p.then(() => useNode(new AudioWorkletNode(ctx, 'psx-crush', { outputChannelCount: [2] }))).catch((e) => { console.warn('PS1 sound: no worklet, using a script processor', e); useNode(scriptCrusher(ctx, () => S)); });
} else if (ctx.createScriptProcessor) useNode(scriptCrusher(ctx, () => S));
function route(on) {
if (on === routedOn) return; routedOn = on;
input.disconnect();
if (on) input.connect(hp); else input.connect(output);
}
function set(s) {
S = Object.assign({}, DEFAULTS, s || {});
const on = S.on !== false; route(on);
hp.frequency.value = Math.max(10, S.highpass); lp.frequency.value = Math.min(ctx.sampleRate / 2 - 100, Math.max(200, S.lowpass));
shaper.curve = shaperCurve(S.drive);
if (crusher && crusher.parameters) { crusher.parameters.get('rate').value = S.rate; crusher.parameters.get('bits').value = S.bits; }
if (Math.abs(S.reverbTime - verbTime) > 1e-3) { verbTime = S.reverbTime; verb.buffer = impulse(ctx, Math.max(0.1, S.reverbTime)); }
wet.gain.value = Math.max(0, S.reverb); dry.gain.value = 1;
level.gain.value = Math.max(0, S.output) / Math.pow(1 + Math.max(0, S.drive) * 60, 0.25);
}
set(settings);
const quieter = (g, peak = 0.4) => { const k = S.on === false ? 0 : Math.max(0, S.drive) * 60; if (!k || g <= 0) return g; const y = g * (1 + k) * peak / (1 + k * peak); return Math.min(g, y / (1 + k - k * Math.min(y, 1)) / peak); };
return { input, output, set, quieter, get settings() { return S; } };
}
function scriptCrusher(ctx, get) {
const node = ctx.createScriptProcessor(1024, 2, 2); let ph = 0; const hold = [0, 0];
node.onaudioprocess = (e) => {
const S = get(), step = Math.min(1, S.rate / ctx.sampleRate), q = Math.pow(2, Math.max(1, S.bits) - 1), ph0 = ph;
for (let c = 0; c < e.outputBuffer.numberOfChannels; c++) {
const x = e.inputBuffer.getChannelData(Math.min(c, e.inputBuffer.numberOfChannels - 1)), y = e.outputBuffer.getChannelData(c); let h = hold[c]; ph = ph0;
for (let n = 0; n < y.length; n++) { ph += step; if (ph >= 1) { ph -= 1; h = Math.round(x[n] * q) / q; } y[n] = h; }
hold[c] = h;
}
};
return node;
}
function testSound(ctx, dest) {
const t0 = ctx.currentTime + 0.05, out = ctx.createGain(); out.gain.value = 0.5; out.connect(dest);
const note = (f, t, d, type = 'square', v = 0.25) => {
const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f;
g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + d);
o.connect(g); g.connect(out); o.start(t); o.stop(t + d + 0.05);
};
[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, t0 + i * 0.12, 0.25));
for (const f of [130.81, 164.81, 196]) note(f, t0 + 0.55, 1.1, 'sawtooth', 0.16);
const len = Math.round(ctx.sampleRate * 0.3), nb = ctx.createBuffer(1, len, ctx.sampleRate), d = nb.getChannelData(0);
for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
const ns = ctx.createBufferSource(), ng = ctx.createGain(); ns.buffer = nb; ng.gain.value = 0.6; ns.connect(ng); ng.connect(out); ns.start(t0 + 1.5);
note(90, t0 + 1.5, 0.35, 'sine', 0.6);
}
G.psxAudio = { DEFAULTS, chain, testSound };
})();
;
(function () {
'use strict';
const DEFAULTS = { on: true, muffle: 1, echoes: 1 }, C = 343, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), dB = (x) => Math.pow(10, x / 20);
const LOSS = { wall: [8, 800], floor: [9, 650], glass: [4, 2200], door: [6, 1300], hill: [8, 700], thing: [1.2, 5000] };
const KIND = { wall: 'wall', stone: 'wall', pool: 'wall', 'under-stair': 'wall', floor: 'floor', ceiling: 'floor', roof: 'floor', glass: 'glass', door: 'door', stair: 'thing' };
const NOTHING = new Set(['screen', 'rail', 'bound', 'sprite', 'pool-lip', 'coping', 'post', 'trim']);
const HARD = [[/carpet|rug|mattress|fabric/, 0.08], [/concrete|epoxy|tile|stone|foundation|paver/, 1], [/wood|deck|oak/, 0.38]];
const kindOf = (c) => { if (c.npcOnly || c.playerOnly || NOTHING.has(c.tag)) return null; const k = KIND[c.tag]; if (k) return k; const m = c.min, M = c.max; return c.solid && (M[0] - m[0]) * (M[1] - m[1]) * (M[2] - m[2]) > 0.5 ? 'thing' : null; };
const solidWall = (c) => { const k = KIND[c.tag]; return !!k && k !== 'thing' && !c.npcOnly && !c.playerOnly; };
function ring(ctx, secs, bright, wait, knocks) {
const sr = ctx.sampleRate, n = Math.round(sr * (secs + wait)), b = ctx.createBuffer(2, n, sr), w = Math.round(wait * sr);
for (let ch = 0; ch < 2; ch++) {
const d = b.getChannelData(ch); let y = 0;
for (let i = w; i < n; i++) { const t = (i - w) / (n - w), a = Math.exp(-6.9 * t), k = clamp(bright * (1 - 0.75 * t), 0.02, 1); y += ((Math.random() * 2 - 1) - y) * k; d[i] = y * a / Math.sqrt(k); }
for (const [t, a] of knocks) { const i = Math.round((t * (1 + ch * 0.13)) * sr); if (i < n) d[i] += a * (ch ? -1 : 1); }
}
return b;
}
const RINGS = {
tiny: [0.32, 0.9, 0.001, [[0.004, 3], [0.007, -2.5], [0.011, 2], [0.017, -1.4]]],
soft: [0.38, 0.22, 0.003, [[0.009, 1.5], [0.014, -1]]],
room: [0.8, 0.45, 0.006, [[0.011, 2.4], [0.019, -1.8], [0.028, 1.3]]],
big: [1.7, 0.4, 0.014, [[0.021, 2.6], [0.034, -2], [0.049, 1.5], [0.071, -1]]],
out: [1.9, 0.12, 0.09, [[0.12, 0.7], [0.19, -0.5]]],
};
const LOUD = { tiny: 3.2, soft: 2.6, room: 3.8, big: 6 };
class Acoustics {
constructor(audio) {
this.audio = audio; this.live = []; this.t = 0; this.space = { in: 0, x: 8, z: 8, h: 3, hall: 0, long: 8, size: 0.5, hard: 0.5, ring: 0.7, wet: 0.3 };
this.rays = []; for (let i = 0; i < 16; i++) this.rays.push([Math.cos(i * Math.PI / 8), 0, Math.sin(i * Math.PI / 8)]);
this.rays.push([0, 1, 0]); for (let i = 0; i < 4; i++) this.rays.push([Math.cos(i * Math.PI / 2 + 0.4) * 0.7, 0.714, Math.sin(i * Math.PI / 2 + 0.4) * 0.7]);
this.hits = this.rays.map(() => 8); this.ri = 0; this.fresh = 0;
}
get S() { return Object.assign({}, DEFAULTS, (G.data.config.audio || {}).acoustics); }
get on() { return this.S.on !== false && !!this.room; }
build(ctx, out) {
this.ctx = ctx; this.room = ctx.createGain(); this.wet = ctx.createGain(); this.wet.connect(out); this.echo = ctx.createGain(); this.echo.connect(out); this.rings = {};
const P = this.audio.psx ? this.audio.psx.settings : {}; this.ringT = 0;
for (const k in RINGS) { const g = ctx.createGain(), v = ctx.createConvolver(); g.gain.value = 0; this.room.connect(g); g.connect(v); v.connect(this.wet); this.rings[k] = { g, v }; }
this.setRing(P.reverbTime ?? 1.6);
const H = this.hall = { in: ctx.createGain(), a: ctx.createDelay(0.5), b: ctx.createDelay(0.5), fa: ctx.createBiquadFilter(), back: ctx.createGain(), out: ctx.createGain() }; H.in.gain.value = 0; H.back.gain.value = 0; H.out.gain.value = 0.9; H.fa.type = 'lowpass'; H.fa.frequency.value = 2600;
const side = (n, p) => { if (!ctx.createStereoPanner) { n.connect(H.out); return; } const s = ctx.createStereoPanner(); s.pan.value = p; n.connect(s); s.connect(H.out); };
this.room.connect(H.in); H.in.connect(H.a); H.a.connect(H.fa); H.fa.connect(H.b); H.b.connect(H.back); H.back.connect(H.a); side(H.a, -0.7); side(H.b, 0.7); H.out.connect(this.wet);
}
setRing(secs) { if (!this.ctx || Math.abs(secs - this.ringT) < 0.01) return; this.ringT = secs; const k = clamp(secs / 1.6, 0.2, 3); for (const n in RINGS) { const [s, b, w, e] = RINGS[n]; this.rings[n].v.buffer = ring(this.ctx, s * k, b, w, e); } }
update(dt) {
const cam = this.audio.ear(), ph = G.svc('physics'); if (!cam || !ph || !this.on || !cam.pos.every(Number.isFinite)) return; this.t += dt; const E = cam.pos;
if (this.last && Math.hypot(E[0] - this.last[0], E[1] - this.last[1], E[2] - this.last[2]) > 4) this.fresh = 0; this.last = E.slice();
for (let k = this.fresh ? 3 : this.rays.length; k > 0; k--) { const d = this.rays[this.ri], h = ph.raycast(E, d, d[1] ? 9 : 26, solidWall); this.hits[this.ri] = h ? h.t : Infinity; this.ri = (this.ri + 1) % this.rays.length; }
if ((this.spaceT = (this.spaceT || 0) - dt) <= 0 || !this.fresh) { this.spaceT = 0.15; this.measure(E); } this.fresh = 1;
this.flood(E, 1500);
const pl = G.svc('player'), w = ph.waterAt(E[0], E[2]), under = !!(w && E[1] < w.level - 0.02); if (under !== this.under) { this.under = under; const f = this.audio.ears; if (f) f.frequency.setTargetAtTime(under ? 420 : 20000, this.ctx.currentTime, 0.06); this.wet.gain.setTargetAtTime(under ? 0.25 : 1, this.ctx.currentTime, 0.06); this.echo.gain.setTargetAtTime(under ? 0 : 1, this.ctx.currentTime, 0.06); }
this.live = this.live.filter((v) => !v.done); for (const v of this.live) if ((v.next -= dt) <= 0) { v.next = 0.1; this.set(v, 0.05); }
}
measure(E) {
const h = this.hits.map((d) => Math.max(0.3, d)), W = G.svc('world'), q = this.space, cap = (d, m) => Math.min(d, m), pair = (i) => cap(h[i], 26) + cap(h[(i + 8) % 16], 26); let shut = 0, up = 0; for (let i = 0; i < 16; i++) if (h[i] < 14) shut++; for (let i = 16; i < 21; i++) if (h[i] < 9) up++;
const R = W.roomAt(E[0], E[1] - 1, E[2]), inside = R.indoors ? 1 : 0; q.in = inside ? 1 : clamp(shut / 16 * 0.5 + up / 5 * 0.4, 0, 0.8);
let s = 1e9, si = 0; for (let i = 0; i < 8; i++) { const d = pair(i); if (d < s) { s = d; si = i; } } const l = pair((si + 4) % 8); q.x = s; q.z = l; q.h = cap(Math.min(...h.slice(16)), 9) + 1.6;
const room = inside && (G.data.house.rooms || []).find((r) => r.name === R.name && E[0] >= r.rect[0] && E[0] < r.rect[2] && E[2] >= r.rect[1] && E[2] < r.rect[3]), tex = String((room && (room.floor || room.tex)) || ''), hd = HARD.find(([re]) => re.test(tex)); q.hard = inside ? (hd ? hd[1] : 0.5) : 0.6; q.name = R.name;
q.size = clamp(Math.log2(s * l * q.h / 14) / 4.6, 0, 1); q.long = l; q.hall = inside * clamp((l / s - 1.7) / 1.8, 0, 1) * clamp((3.6 - s) / 1.4, 0, 1) * clamp((l - 4) / 3, 0, 1);
q.ring = (0.25 + 1.35 * q.size) * (0.5 + 0.7 * q.hard) * (1 + 0.5 * q.hall); const g = { tiny: 0, soft: 0, room: 0, big: 0, out: 0 }, t = this.ctx.currentTime, A = (this.reverb ?? 0.3) * 2;
if (q.in > 0.45) { const small = clamp(1 - q.size / 0.4, 0, 1) * q.hard; g.tiny = small; const r = q.ring, m = 1 - small; if (r < 0.75) { const k = clamp((r - 0.35) / 0.4, 0, 1); g.soft = m * (1 - k); g.room = m * k; } else { const k = clamp((r - 0.75) / 0.75, 0, 1); g.room = m * (1 - k); g.big = m * k; } }
const open = 1 - q.in; g.out = 0.55 * open; q.wet = q.in * (0.3 + 0.45 * q.hard + 0.25 * q.size); for (const k in g) this.rings[k].g.gain.setTargetAtTime(A * (k === 'out' ? g[k] * 1.2 : g[k] * q.wet * LOUD[k]), t, 0.12);
const H = this.hall, e = this.S.echoes; H.in.gain.setTargetAtTime(A * 0.65 * q.hall * Math.min(1.5, e), t, 0.12); H.back.gain.setTargetAtTime(clamp(0.3 + 0.35 * q.hall, 0, 0.7) * (q.hall > 0.05 ? 1 : 0), t, 0.12); const d = clamp(l / C * 1.6, 0.03, 0.4); H.a.delayTime.setTargetAtTime(d, t, 0.2); H.b.delayTime.setTargetAtTime(d * 0.93, t, 0.2);
}
flood(E, budget) {
const nav = G.svc('nav'), doors = G.svc('doors'); if (!nav || !nav.nodes) return; const N = nav.nodes, n = N.x.length, REACH = 60, STEP = 0.25; let F = this.work;
if (!F) {
const pl = G.svc('player'), s = nav.nearest(E[0], pl ? pl.body.y + 0.1 : E[1] - 1.6, E[2], 2.5); if (s < 0) return; const now = this.done, k = this.doorKey(doors); if (now && now.n === n && now.start === s && now.doors === k && this.t - now.t < 3) return;
F = this.spare && this.spare.n === n ? this.spare : { n, dist: new Float32Array(n), from: new Int32Array(n), shut: new Uint8Array(n) }; this.spare = null; F.dist.fill(1e9); F.start = s; F.doors = k; F.at = 0; F.b = [[s]]; F.dist[s] = Math.hypot(N.x[s] - E[0], N.z[s] - E[2]); F.from[s] = -1; F.shut[s] = 0; this.work = F;
}
while (budget > 0) {
const L = F.b[F.at]; if (!L || !L.length) { if (++F.at * STEP > REACH || F.at > F.b.length) { this.spare = this.done; F.t = this.t; F.b = null; this.done = F; this.work = null; return; } continue; }
const i = L.pop(); budget--; const di = F.dist[i]; if (Math.floor(di / STEP) < F.at) continue; const e = N.edges[i];
for (let k = 0; k < e.length; k += 2) { const o = e[k], sh = N.door[o] >= 0 && N.door[i] < 0 && doors && !doors.isOpen(N.door[o]) ? 1 : 0, d = di + e[k + 1] + sh * 6; if (d >= F.dist[o] - 1e-3) continue; F.dist[o] = d; F.from[o] = i; F.shut[o] = F.shut[i] + sh; const b = Math.max(F.at, Math.floor(d / STEP)); (F.b[b] = F.b[b] || []).push(o); }
}
}
doorKey(doors) { let k = ''; if (doors && doors.doors) for (let i = 0; i < doors.doors.length; i++) k += doors.isOpen(i) ? 1 : 0; return k; }
trace(P, range, pow = 1.1, least = 0) {
const cam = this.audio.ear(), ph = G.svc('physics'), N = G.svc('nav'), mf = clamp(this.S.muffle, 0, 3), E = cam.pos; if (!P) return { amp: 1, cut: 20000, pan: 0, d: 0, thru: 0, round: 0 };
const v = [P[0] - E[0], P[1] - E[1], P[2] - E[2]], L = Math.hypot(v[0], v[1], v[2]) || 1e-3, curve = (d) => Math.pow(clamp(1 - d / range, 0, 1), 2 * pow / 2), air = (d) => 14000 * Math.exp(-d / 32);
let [loss, cut] = L > 0.4 ? this.through(ph, E, v, L) : [0, 20000]; loss *= mf; cut = mf > 0 ? cut * Math.pow(0.55, Math.max(0, mf - 1)) + (mf < 1 ? (1 - mf) * 12000 : 0) : 20000;
const A = curve(L) * dB(-loss); let amp = A, c = Math.min(cut, air(L)), dir = v, d = L, round = 0;
if (loss > 2.5 && this.done && N) {
const F = this.done, s = N.nearest(P[0], P[1] - 0.9, P[2], 2); if (s >= 0 && F.dist[s] < 1e8) {
const sh = F.shut[s], far = Math.max(L, F.dist[s] - sh * 6), W = this.doorway(ph, N.nodes, F, s, E, P), bends = clamp((far / L - 1) * 1.6, 0, 3) + (W.seen ? 0 : 1), B = curve(far) * dB(-(2 * bends + 6 * sh) * mf);
if (B > 0.001) { const a2 = A * A, b2 = B * B, t = a2 + b2, k = b2 / t, u = [W.p[0] - E[0], W.p[1] - E[1], W.p[2] - E[2]], ul = Math.hypot(u[0], u[1], u[2]) || 1; amp = Math.sqrt(t); c = Math.exp(Math.log(c) * (1 - k) + Math.log(Math.min(air(far), 6500 * Math.pow(0.72, bends) * Math.pow(0.35, sh))) * k); dir = [0, 1, 2].map((i) => v[i] / L * (1 - k) + u[i] / ul * k); d = L * (1 - k) + far * k; round = k; }
}
}
const f = cam.fwd, rx = -f[2], rz = f[0], rl = Math.hypot(rx, rz) || 1, dl = Math.hypot(dir[0], dir[1], dir[2]) || 1, pan = L > 0.3 ? clamp((dir[0] * rx + dir[2] * rz) / rl / dl, -1, 1) : 0;
return { amp: Math.max(amp, least), cut: clamp(c, 260, 20000), pan: pan * 0.9, d, thru: loss, round };
}
through(ph, E, v, L) {
const d = [v[0] / L, v[1] / L, v[2] / L], a = [], q = ph.query(Math.min(E[0], E[0] + v[0]) - 0.05, Math.min(E[2], E[2] + v[2]) - 0.05, Math.max(E[0], E[0] + v[0]) + 0.05, Math.max(E[2], E[2] + v[2]) + 0.05, this._q || (this._q = []));
for (const c of q) { const k = kindOf(c); if (!k) continue; const t = G.math.rayAABB(E, d, c.min, c.max); if (t >= 0.05 && t < L - 0.12) a.push([t, k]); }
a.sort((x, y) => x[0] - y[0]); let loss = 0, cut = 20000, last = -9, lk = '', heavy = 0;
for (const [t, k] of a) { if (t - last < 0.35 && (k === lk || k === 'thing')) { last = t; continue; } last = t; lk = k; const [l, c] = LOSS[k]; if (k === 'thing') { loss += Math.min(l, 1.2); cut = Math.min(cut, c); continue; } loss += l * Math.pow(0.6, heavy); cut = Math.min(c, cut * 0.8); heavy++; }
if (ph.terrain && L > 2) for (let i = 1; i < 10; i++) { const t = i / 10, x = E[0] + v[0] * t, z = E[2] + v[2] * t, g = ph.terrainAt(x, z); if (g !== null && g > E[1] + v[1] * t + 0.35) { loss += LOSS.hill[0]; cut = Math.min(cut * 0.8, LOSS.hill[1]); break; } }
return [Math.min(loss, 24), cut];
}
doorway(ph, N, F, s, E, P) {
const w = []; for (let i = s, k = 0; i >= 0 && k < 400; i = F.from[i], k++) w.push(i); let p = null, ok = 0;
for (let k = w.length - 3; k >= 0; k -= 2) { const i = w[k], q = [N.x[i], N.y[i] + 1.4, N.z[i]], u = [q[0] - E[0], q[1] - E[1], q[2] - E[2]], l = Math.hypot(u[0], u[1], u[2]); if (l > 0.6 && ph.raycast(E, [u[0] / l, u[1] / l, u[2] / l], l, solidWall)) break; p = q; if (++ok > 14) break; }
return p ? { p, seen: true } : { p: P, seen: false };
}
voice(src, gn, at, o) {
const x = this.ctx, v = { src, gn, at, range: o.range, pow: o.pow ?? 1.1, least: o.least || 0, vol: o.volume ?? 1, clear: o.clear, own: !at, next: 0.1, lp: x.createBiquadFilter(), air: x.createGain(), pan: x.createStereoPanner ? x.createStereoPanner() : null, send: x.createGain() };
v.lp.type = 'lowpass'; v.lp.Q.value = 0.3; src.connect(v.lp); v.lp.connect(v.air); v.air.connect(gn); if (v.pan) { gn.connect(v.pan); v.pan.connect(o.out); } else gn.connect(o.out); v.lp.connect(v.send); v.send.connect(this.room); return v;
}
level(v, a) { const P = this.audio.psx; return P && P.quieter && !v.clear && !v.plain ? P.quieter(a) : a; }
set(v, glide) {
const at = typeof v.at === 'function' ? v.at() : v.at, r = v.r = this.trace(at, v.range, v.pow, v.least), a = r.amp * v.vol, t = this.ctx.currentTime, to = (p, x) => (glide ? p.setTargetAtTime(x, t, glide) : (p.value = x));
if (v.base === undefined) { v.base = Math.max(1e-4, this.level(v, a)); v.gn.gain.value = v.base; } to(v.air.gain, this.level(v, a) / v.base); to(v.lp.frequency, r.cut); if (v.pan) to(v.pan.pan, r.pan);
to(v.send.gain, v.own ? v.vol * 0.55 : a * (0.6 + 0.6 * clamp(r.d / 20, 0, 1)) * (1 - 0.5 * clamp(r.thru / 8, 0, 1) * (1 - r.round)));
if (at && v.at0 && v.src.playbackRate && glide) { const E = this.audio.ear().pos, d = Math.hypot(at[0] - E[0], at[1] - E[1], at[2] - E[2]); if (v.dist !== undefined) { const s = clamp((v.dist - d) / 0.1, -30, 30); v.rush = (v.rush || 0) * 0.6 + s * 0.4; if (v.rate) to(v.src.playbackRate, v.rate * C / (C - v.rush * 1.4)); } v.dist = d; }
return r;
}
start(v, buf) {
const at = typeof v.at === 'function' ? v.at() : v.at; v.at0 = at; const r = this.set(v, 0), secs = buf ? buf.duration / (v.src.playbackRate.value || 1) : 0; v.rate = v.src.playbackRate.value; if (!v.loop) setTimeout(() => { v.done = true; }, (secs + 0.6) * 1000); this.live.push(v);
const late = v.own ? 0 : Math.min(0.3, r.d / C); if (v.vol * r.amp > 0.1 || (v.own && v.vol > 0.35)) this.bounce(v, at || this.audio.ear().pos, r); return late < 0.008 ? 0 : late;
}
bounce(v, P, r) {
const S = this.S, ph = G.svc('physics'), cam = this.audio.ear(), E = cam.pos; if (!(S.echoes > 0) || (this.echoing || 0) > 18) return; const Y = Math.max(P[1], E[1] - 0.6), walls = [], ax = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const add = (O, i, t) => { const k = i < 2 ? 0 : 1, w = O[k * 2] + ax[i][k] * t; if (!walls.some((q) => q.k === k && Math.abs(q.w - w) < 0.4)) walls.push({ k, w }); };
for (let i = 0; i < 4; i++) { const h = ph.raycast([P[0], Y, P[2]], [ax[i][0], 0, ax[i][1]], 45, solidWall); if (h) add(P, i, h.t); const e = ph.raycast(E, [ax[i][0], 0, ax[i][1]], 45, solidWall); if (e) add(E, i, e.t); }
const L = Math.hypot(P[0] - E[0], P[1] - E[1], P[2] - E[2]), out = [];
for (const q of walls) {
const k = q.k * 2, a = E[k] - q.w, b = P[k] - q.w; if (a * b <= 0) continue; const M = [P[0], Y, P[2]]; M[k] = 2 * q.w - P[k]; const u = [M[0] - E[0], M[1] - E[1], M[2] - E[2]], l = Math.hypot(...u), gap = (l - L) / C; if (gap < 0.024 || l > 90) continue;
const t = Math.abs(a) / (Math.abs(a) + Math.abs(b)) * l, dir = u.map((x) => x / l), h = ph.raycast(E, dir, t + 0.5, solidWall); if (!h || Math.abs(h.t - t) > 0.45) continue;
const R = [E[0] + dir[0] * t, E[1] + dir[1] * t, E[2] + dir[2] * t], w = [R[0] - P[0], R[1] - Y, R[2] - P[2]], wl = Math.hypot(...w); if (wl > 0.6 && ph.raycast([P[0], Y, P[2]], w.map((x) => x / wl), wl - 0.5, solidWall)) continue;
out.push({ gap, amp: 1.7 / (1 + l / 12), u, l, cut: 5200 * Math.exp(-l / 60) });
}
out.sort((x, y) => y.amp - x.amp); this.lastEchoes = out; const x = this.ctx, f = cam.fwd, rl = Math.hypot(f[0], f[2]) || 1;
for (const q of out.slice(0, 4)) {
const d = x.createDelay(0.5), g = x.createGain(), lp = x.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = q.cut; d.delayTime.value = Math.min(0.5, q.gap); g.gain.value = v.vol * q.amp * S.echoes * (v.own ? 1 : 0.9); v.src.connect(lp); lp.connect(d); d.connect(g);
if (x.createStereoPanner) { const p = x.createStereoPanner(); p.pan.value = clamp((-q.u[0] * f[2] + q.u[2] * f[0]) / rl / q.l, -1, 1) * 0.9; g.connect(p); p.connect(this.echo); } else g.connect(this.echo);
this.echoing = (this.echoing || 0) + 1; setTimeout(() => { this.echoing--; g.disconnect(); }, (v.src.buffer ? v.src.buffer.duration * 1.2 : 2) * 1000 + 900);
}
}
}
G.Acoustics = Acoustics; Acoustics.DEFAULTS = DEFAULTS;
})();
;
(function () {
'use strict';
const RANGE = 25, LOOP_RANGE = 9, STEP_RANGE = 16, CALL_RANGE = 75;
const unpack = (uri) => { const b = atob(uri.slice(uri.indexOf(',') + 1)), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
const LEVEL = -19, CLOSE = 1.5;
function loudness(d, sr) {
const bq = (f0, G, Q, high) => { const K = Math.tan(Math.PI * f0 / sr), n = 1 + K / Q + K * K, V = Math.pow(10, G / 20), W = Math.pow(V, 0.4996667741545416); return high ? [1, -2, 1, 2 * (K * K - 1) / n, (1 - K / Q + K * K) / n] : [(V + W * K / Q + K * K) / n, 2 * (K * K - V) / n, (V - W * K / Q + K * K) / n, 2 * (K * K - 1) / n, (1 - K / Q + K * K) / n]; };
const A = bq(1681.974450955533, 3.999843853973347, 0.7071752369554196), B = bq(38.13547087602444, 0, 0.5003270373238773, true);
const H = Math.max(1, Math.round(sr * 0.025)), sums = []; let x1 = 0, x2 = 0, y1 = 0, y2 = 0, z1 = 0, z2 = 0, s = 0;
for (let i = 0, n = d.length + H * 2; i < n; i++) {
const x = i < d.length ? d[i] : 0, y = A[0] * x + A[1] * x1 + A[2] * x2 - A[3] * y1 - A[4] * y2, z = B[0] * y + B[1] * y1 + B[2] * y2 - B[3] * z1 - B[4] * z2;
x2 = x1; x1 = x; y2 = y1; y1 = y; z2 = z1; z1 = z; s += z * z; if (i % H === H - 1) { sums.push(s / H); s = 0; }
}
let p = []; for (let i = 0; i < Math.max(1, sums.length - 3); i++) { const q = sums.slice(i, i + 4); p.push(q.reduce((a, b) => a + b, 0) / q.length); }
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length, top = Math.max(...p); if (!(top > 1e-9)) return null;
p = p.filter((v) => v > top * 0.01); const m = mean(p); return -0.691 + 10 * Math.log10(mean(p.filter((v) => v > m * 0.1)));
}
function even(buf) {
const L = loudness(buf.getChannelData(0), buf.sampleRate); if (L === null || Math.abs(L - LEVEL) < CLOSE) return buf;
const g = Math.pow(10, Math.max(-24, Math.min(24, LEVEL - L)) / 20), K = 0.7;
for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let i = 0; i < d.length; i++) { const v = d[i] * g, a = Math.abs(v); d[i] = a <= K ? v : Math.sign(v) * (K + (0.95 - K) * Math.tanh((a - K) / (0.95 - K))); } }
return buf;
}
class AudioSystem {
constructor() {
this.ctx = null; this.buffers = new Map(); this.loops = [];
this.direct = location.protocol === 'file:' || !!window.G_WEB;
this.pack = (this.direct && window.G_EMBEDDED_SOUNDS) || {};
if (!window.G_WEB) for (const [f, q] of Object.entries(this.pack)) if (q.d) { const el = new Audio(); el.preload = 'metadata'; el.onloadedmetadata = () => { if (Math.abs(el.duration - q.d) > 0.06) { console.info('sound', f, 'has changed: run tools/embed-assets.ps1 to pack it again'); delete this.pack[f]; this.buffers.delete(f); } el.removeAttribute('src'); el.load(); }; el.src = f; }
this.volume = 0.8; this.voices = new Map(); this.lastFile = new Map();
G.services.register('audio', this);
const S = G.data.soundFiles || { global: {}, npcs: {}, furniture: {} };
const group = (m) => { const out = {}; for (const [n, f] of Object.entries(m || {})) { const k = n.replace(/[_-]?\d+$/, ''); (out[k] = out[k] || []).push(f); } return out; };
this.global = group(S.global); this.npc = S.npcs || {}; this.furn = {}; this.steps = S.footsteps || []; this.own = S.player || {};
for (const [t, m] of Object.entries(S.furniture || {})) this.furn[t] = group(m);
const unlock = () => { this.start(); window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock); };
window.addEventListener('pointerdown', unlock); window.addEventListener('keydown', unlock);
const mine = (what) => this.own[what] || this.global[what];
G.events.on('noise', (e) => { if (!['door', 'splat', 'step', 'run', 'throw', 'whistle'].includes(e.kind)) this.play(mine(e.kind), e.pos); });
G.events.on('player:throw', () => this.play(mine('throw'), null, { volume: 0.55 }));
G.events.on('player:eat', () => this.play(mine('eat'), null, { volume: 0.6, pitch: 0.95 + Math.random() * 0.1 }));
const lips = (what) => { const w = this.lips; if (w) { w.gn.gain.setTargetAtTime(0, this.ctx.currentTime, 0.015); w.src.stop(this.ctx.currentTime + 0.08); this.lips = null; } this.play(mine(what) || mine('whistle'), null, { volume: 0.55, pitch: 0.97 + Math.random() * 0.06, clear: true, on: (src, gn) => { const v = { src, gn }; this.lips = v; src.onended = () => { if (this.lips === v) this.lips = null; }; return true; } }); };
G.events.on('player:whistle', () => lips('whistle')); G.events.on('player:dismiss', () => lips('dismiss'));
G.events.on('orange:splat', (e) => { if (e.tex === 'splat_orange') this.play(mine('splat'), e.pos); });
G.events.on('orb:hit', (e) => e.look && e.look.hitSound ? this.play(this.global[e.look.hitSound], e.pos, { volume: 0.7, range: 25 }) : this.play(mine('splat'), e.pos, { pitch: (e.pitch || 0.7) + Math.random() * 0.08 }));
G.events.on('orb:thrown', (e) => { if (e.look && e.look.throwSound) this.play(this.global[e.look.throwSound], e.pos, { volume: 1, range: 60, pitch: 0.96 + Math.random() * 0.08 }); else if (e.look) this.play(mine('throw'), e.pos, { volume: 0.8, pitch: 0.85 + Math.random() * 0.08 }); });
G.events.on('player:step', (e) => { if (!e.land || !mine('land')) this.yourStep(e.run); });
const motor = (e, what) => { const d = e.door, v = {}, was = d.motor; d.motor = v; if (was && was.src) { was.gn.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04); was.src.stop(this.ctx.currentTime + 0.2); }
this.play(this.global['garage_' + what], this.doorPos(d), { pitch: 1, at: d.cue, volume: 0.9, on: (src, gn) => { if (d.motor !== v) return false; v.src = src; v.gn = gn; src.onended = () => { v.src = null; }; return true; } }); };
G.events.on('door:opening', (e) => e.door.kind === 'garage' ? motor(e, 'open') : this.play(this.global.door_open, this.doorPos(e.door), { volume: 0.7, range: 12 }));
G.events.on('door:closing', (e) => { if (e.door.kind === 'garage') motor(e, 'close'); });
G.events.on('door:closed', (d) => { if (d.kind !== 'garage') this.play(this.global.door_close, this.doorPos(d), { volume: 0.7, range: 12 }); });
G.events.on('door:locked', (e) => this.play(this.global.door_locked, this.doorPos(e.door), { volume: 0.7, pitch: e.pitch }));
G.events.on('player:hurt', () => this.play(mine('hurt'), null));
G.events.on('player:died', () => this.play(mine('death'), null));
const casts = (a) => !!(a.brain && a.brain.spec.hunt && a.brain.spec.hunt.ranged);
G.events.on('npc:anim', (e) => { if (!['idle', 'walk', 'sit'].includes(e.anim) && !(e.anim === 'attack' && casts(e.actor))) this.voice(e.actor, e.anim); });
G.events.on('npc:cast', (e) => { const v = this.voices.get(e.actor); if (!v || (v.what !== 'active' && !(v.what === 'attack' && (G.data.npcTypes[e.actor.def.type] || {}).talker))) this.voice(e.actor, 'attack'); });
G.events.on('npc:called', (e) => { const a = e.actor, t = performance.now(); if (t - (a.answered ?? -1e9) < 2500) return; a.answered = t; setTimeout(() => { if (!a.dead && a.brain && a.brain.state === 'follow') this.voice(a, 'called'); }, 950); });
G.events.on('npc:step', (e) => this.step(e.actor, e.run));
G.events.on('npc:hit', (e) => { if (casts(e.actor)) this.hush(e.actor); if (e.hp > 0) this.voice(e.actor, 'hurt'); });
for (const p of G.data.props || []) { const m = this.furn[p.type]; if (m && m.loop) this.loops.push({ files: m.loop, pos: [p.at[0], (p.at[1] || 0) + 0.8, p.at[2]], node: null }); }
G.events.on('actor:spawned', (a) => this.engine(a)); { const A = G.svc('actors'); if (A) for (const a of A.list) this.engine(a); }
this.spots = [];
for (const q of (G.data.site && G.data.site.sounds) || []) {
if (!q.sound || !q.pos) continue;
const files = q.sound.includes('/') ? [q.sound] : this.global[q.sound]; if (!files || !files.length) { console.warn('sound source: no file for', q.sound); continue; }
if (q.loop === false) this.spots.push({ files, pos: q.pos, range: q.range || 12, volume: q.volume ?? 0.8, every: q.every || [4, 12], t: Math.random() * 3 });
else this.loops.push({ files, pos: q.pos, range: q.range || 12, volume: q.volume ?? 0.8, node: null });
}
}
doorPos(d) { return (d && d.center) || null; }
tryStart() {
const AC = window.AudioContext || window.webkitAudioContext; if (!AC || this.ctx) return; const x = new AC();
setTimeout(() => { const ok = x.state === 'running'; x.close(); if (ok) this.start(); }, 400);
}
start() {
if (this.ctx) return;
const A = (G.data.config && G.data.config.audio) || {}; if (A.volume !== undefined) this.volume = A.volume;
const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
try {
this.ctx = new AC(); this.master = this.ctx.createGain(); this.master.gain.value = this.volume;
if (G.psxAudio) { this.psx = G.psxAudio.chain(this.ctx, A.psx); this.ears = this.ctx.createBiquadFilter(); this.ears.type = 'lowpass'; this.ears.Q.value = 0.3; this.ears.frequency.value = 20000; this.master.connect(this.ears); this.ears.connect(this.psx.input); this.psx.output.connect(this.ctx.destination);
const Q = Object.assign({}, G.psxAudio.DEFAULTS, A.psx); this.clear = this.ctx.createGain(); this.clear.gain.value = this.volume;
this.psxClear = G.psxAudio.chain(this.ctx, Object.assign({}, Q, { rate: Math.max(Q.rate, 11025), drive: Math.min(Q.drive, 0.05), lowpass: Math.max(Q.lowpass, 6500) })); this.clear.connect(this.psxClear.input); this.psxClear.output.connect(this.ctx.destination);
if (G.Acoustics && this.ctx.createConvolver) {
this.roomIn = this.ctx.createGain(); this.roomIn.gain.value = this.volume; this.psxRoom = G.psxAudio.chain(this.ctx, this.roomSet(Q)); this.roomIn.connect(this.psxRoom.input); this.psxRoom.output.connect(this.ctx.destination);
this.music = this.ctx.createGain(); this.music.gain.value = this.volume; this.psxMusic = G.psxAudio.chain(this.ctx, A.psx); this.music.connect(this.psxMusic.input); this.psxMusic.output.connect(this.ctx.destination);
this.space = new G.Acoustics(this); this.space.build(this.ctx, this.roomIn); this.tune();
} }
else this.master.connect(this.ctx.destination);
} catch (e) { console.warn('audio', e); this.ctx = null; }
if (this.ctx) for (const t of new Set((G.data.npcs || []).map((n) => n.type).concat(G.data.npcsLater || []))) for (const fs of Object.values(this.npc[t] || {})) for (const f of fs) { if (this.direct && !this.pack[f]) this.player(f, true); else this.load(f); }
if (this.ctx) for (const f of [...this.steps, ...Object.values(this.own).flat(), ...Object.values(this.global).flat()]) { if (this.direct && !this.pack[f]) this.player(f, true); else this.load(f); }
}
roomSet(Q) { return Object.assign({}, Q, { drive: 0, reverb: 0, bits: Math.max(Q.bits, 13), rate: Math.max(Q.rate, 11025), highpass: Math.min(Q.highpass, 150) }); }
tune() {
const A = (G.data.config && G.data.config.audio) || {}; if (A.volume !== undefined) this.volume = A.volume; if (!this.ctx) return;
this.master.gain.value = this.volume; if (!this.psx) return; const Q = Object.assign({}, G.psxAudio.DEFAULTS, A.psx), sp = this.space && this.space.on; this.psx.set(sp ? Object.assign({}, Q, { reverb: 0 }) : A.psx); this.clear.gain.value = this.volume;
if (this.space) { this.roomIn.gain.value = this.music.gain.value = this.volume; this.psxRoom.set(this.roomSet(Q)); this.psxMusic.set(A.psx); this.space.reverb = Q.reverb; this.space.setRing(Q.reverbTime); }
this.psxClear.set(Object.assign({}, Q, sp ? { reverb: 0 } : null, { rate: Math.max(Q.rate, 11025), drive: Math.min(Q.drive, 0.05), lowpass: Math.max(Q.lowpass, 6500) }));
}
moods(dt) {
const S = G.svc('actors'); if (!S) return;
for (const a of S.list) {
const type = a.def && a.def.type; if (!type || !this.npc[type] || a.dead || !a.brain) continue;
const st = a.brain.state, on = st === 'hunt' || st === 'follow', mood = on ? 'active' : 'idle', every = mood === 'idle' && (G.data.npcTypes[type] || {}).engine ? 0 : G.content.soundEvery(type, mood);
a.saidT = (a.saidT ?? 99) + dt;
if (a.mood !== mood) { a.sayT = a.mood === undefined ? Math.random() * every : on ? Math.max(0, 3 - a.saidT) : every * (0.6 + Math.random() * 0.8); a.mood = mood; }
if ((a.sayT -= dt) > 0) continue;
if (!(every > 0)) { a.sayT = 1; continue; }
const now = this.voices.get(a); if (now && !(on && now.what === 'idle')) { a.sayT = 0.4 + Math.random() * 0.6; continue; }
a.sayT = every * (0.6 + Math.random() * 0.8); if (on) a.saidT = 0;
if (this.voice(a, mood, true) === false && on) a.sayT = 0.5;
}
}
engine(a) { const t = a.def && G.data.npcTypes[a.def.type], M = t && t.engine && this.npc[a.def.type]; if (M && M.idle && M.idle.length) this.loops.push({ files: M.idle, actor: a, pos: [a.body.x, a.body.y + 1, a.body.z], range: 34, volume: 0.2, rate: 1 }); }
hush(a) {
const v = this.voices.get(a); if (!v) return; this.voices.delete(a);
if (v.src) { v.gn.gain.setTargetAtTime(0, this.ctx.currentTime, 0.02); v.src.stop(this.ctx.currentTime + 0.1); }
}
voice(a, anim, sure) {
if (!a || !a.def || !this.ctx) return;
const M = this.npc[a.def.type] || {}, files = M[anim] || (anim === 'active' ? M.attack : anim === 'attack' && (G.data.npcTypes[a.def.type] || {}).talker ? M.active : null); if (!files || !files.length) return;
if (!sure && Math.random() * 100 >= G.content.soundChance(a.def.type, anim)) return;
const was = this.voices.get(a); if (!sure) a.sayT = Math.max(a.sayT || 0, 2);
const key = a.def.type + '/' + (M[anim] ? anim : 'attack'), last = this.lastFile.get(key), line = (f) => f && f.split('/').pop(), other = files.filter((f) => line(f) !== line(a.lastSaid)), fresh = other.filter((f) => f !== last), pick = fresh.length ? fresh : other.length ? other : files, file = pick[Math.floor(Math.random() * pick.length)], T = G.data.npcTypes[a.def.type] || {}, range = anim === 'called' ? CALL_RANGE : T.voiceRange ?? RANGE, least = anim === 'called' ? 0.4 : 0;
if (this.gainPan([a.body.x, a.body.y + 1, a.body.z], range)[0] <= 0.01 && !least) return false;
this.lastFile.set(key, file); a.lastSaid = file;
const v = { src: null, what: anim }; this.voices.set(a, v);
const over = () => { if (this.voices.get(a) === v) this.voices.delete(a); };
this.play([file], () => [a.body.x, a.body.y + 1, a.body.z], { range, least, volume: T.voiceVolume ?? 1, on: (src, gn) => {
if (this.voices.get(a) !== v) return false;
if (was && was.src) { was.gn.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03); was.src.stop(this.ctx.currentTime + 0.15); }
v.src = src; v.gn = gn; src.onended = over; return true;
}, off: over });
}
step(a, run) {
const files = this.steps; if (!files.length || !this.ctx || !a || !a.def || a.stepBusy) return;
if (Math.random() * 100 >= G.content.soundChance(a.def.type, 'walk')) return;
const pick = files.length > 1 ? files.filter((f) => f !== a.stepLast) : files, file = pick[Math.floor(Math.random() * pick.length)]; a.stepLast = file;
const M = (G.data.spriteManifest || {})[a.sprite], size = ((M && M.size) || a.body.h || 1.7) * (a.scale || 1), F = G.content.footstep(size);
this.play([file], [a.body.x, a.body.y, a.body.z], { range: STEP_RANGE, volume: F.volume * (1 + 0.2 * run), pitch: F.pitch * (0.96 + Math.random() * 0.08),
on: (src) => { if (src.buffer && src.buffer.duration > 1.2) { a.stepBusy = true; src.onended = () => { a.stepBusy = false; }; } return true; } });
}
yourStep(run) {
const own = this.own.walk || this.global.step, files = own || this.steps; if (!files.length || !this.ctx) return;
const pick = files.length > 1 ? files.filter((f) => f !== this.lastStep) : files, file = pick[Math.floor(Math.random() * pick.length)]; this.lastStep = file;
const F = G.content.footstep(1.75); this.play([file], null, { volume: F.volume * (0.8 + 0.4 * run), pitch: (own ? 1 : F.pitch) * (0.96 + Math.random() * 0.08) });
}
player(file, spare) {
const P = this.players || (this.players = new Map()); let L = P.get(file); if (!L) P.set(file, L = []);
let el = L.find((e) => e.free); if (!el && L.length < 6) { el = new Audio(file); el.preload = 'auto'; el.preservesPitch = false; el.free = true; el.onerror = () => { if (!el.told) console.warn('sound', file, 'could not be played'); el.told = true; }; L.push(el); }
if (el && !spare) el.free = false; return el;
}
playDirect(file, g, opts) {
const el = this.player(file); if (!el) { if (opts.off) opts.off(); return; }
let done = false; const end = () => { if (done) return; done = true; clearInterval(fade); el.pause(); el.free = true; if (src.onended) src.onended(); };
let fade = 0; const vol = (v) => { el.volume = Math.max(0, Math.min(1, v * this.volume)); };
const src = { onended: null, buffer: { duration: el.duration || 0 }, stop: () => setTimeout(end, 150) };
const gn = { gain: { get value() { return el.volume; }, set value(v) { vol(v); }, setTargetAtTime: () => { fade = setInterval(() => { el.volume *= 0.6; }, 20); } } };
vol(g); if (opts.on && opts.on(src, gn) === false) { el.free = true; return; }
el.loop = !!opts.loop; el.playbackRate = opts.pitch ?? (opts.loop ? 1 : 0.94 + Math.random() * 0.12); el.currentTime = opts.at || 0; el.onended = end; el.play().catch(end); return { src, gn };
}
load(file) {
if (this.buffers.has(file)) return this.buffers.get(file);
const p = (this.pack[file] ? Promise.resolve(unpack(this.pack[file].u)) : this.direct ? Promise.reject(new Error('file://')) : fetch(file).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }))
.then((b) => this.ctx.decodeAudioData(b)).then(even).catch((e) => { console.warn('sound', file, e.message || e); return null; });
this.buffers.set(file, p); return p;
}
ear() { const pl = G.svc('player'); return pl && pl.cam ? pl.cam : null; }
gainPan(pos, range) {
const cam = this.ear(); if (!pos || !cam) return [1, 0];
const dx = pos[0] - cam.pos[0], dy = pos[1] - cam.pos[1], dz = pos[2] - cam.pos[2], d = Math.hypot(dx, dy, dz);
if (d > range) return [0, 0];
const g = Math.pow(1 - d / range, 2), f = cam.fwd, rx = -f[2], rz = f[0], rl = Math.hypot(rx, rz) || 1;
return [g, d > 0.3 ? Math.max(-1, Math.min(1, (dx * rx + dz * rz) / rl / d)) : 0];
}
play(files, pos, opts = {}) {
if (!files || !files.length || !this.ctx) return;
const at = typeof pos === 'function' ? pos() : pos;
const sp = this.space && this.space.on ? this.space : null;
let [g, pan] = this.gainPan(at, opts.range || RANGE); g = Math.max(g, opts.least || 0); if (g <= 0.01) {
if (opts.off) opts.off(); return; }
const file = files[Math.floor(Math.random() * files.length)];
if (this.direct && !this.pack[file]) { this.playDirect(file, g * (opts.volume ?? 1), opts); return; }
this.load(file).then((buf) => {
if (!buf) { if (opts.off) opts.off(); return; }
const src = this.ctx.createBufferSource(), gn = this.ctx.createGain(); src.buffer = buf;
if (sp) {
const v = sp.voice(src, gn, pos, { range: opts.range || RANGE, volume: opts.volume, least: opts.least ? Math.pow(opts.least, 0.55) : 0, clear: opts.clear, out: (opts.clear && this.clear) || this.master });
if (opts.on && opts.on(src, gn) === false) return;
src.playbackRate.value = opts.pitch ?? (0.94 + Math.random() * 0.12); src.start(this.ctx.currentTime + sp.start(v, buf), opts.at || 0); return;
}
gn.gain.value = this.psx && this.psx.quieter && !opts.clear ? this.psx.quieter(Math.pow(g, 0.55) * (opts.volume ?? 1)) : g * (opts.volume ?? 1);
if (opts.on && opts.on(src, gn) === false) return;
src.playbackRate.value = opts.pitch ?? (0.94 + Math.random() * 0.12);
let node = gn; if (this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = pan; gn.connect(p); node = p; }
src.connect(gn); node.connect((opts.clear && this.clear) || this.master); src.start(0, opts.at || 0);
});
}
update(dt, still) {
if (!this.ctx) return;
if (this.space) this.space.update(dt);
if (!still) this.moods(dt);
for (const L of this.loops) {
if (L.actor) {
const b = L.actor.body, c = L.actor.car; L.pos = [b.x, b.y + 1, b.z]; if (L.actor.dead) { if (L.node) { const n = L.node; L.node = null; if (n.v) n.v.done = true; n.gn.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25); if (n.src.playbackRate && n.src.playbackRate.setTargetAtTime) n.src.playbackRate.setTargetAtTime(0.35, this.ctx.currentTime, 0.35); setTimeout(() => n.src.stop(), 1500); } L.dead = true; }
L.volume = (G.data.npcTypes[L.actor.def.type] || {}).engineVolume ?? 0.2; L.rate += ((c ? c.revs : 1) - L.rate) * Math.min(1, dt * 5);
}
if (L.dead) continue;
const [g, pan] = this.gainPan(L.pos, L.range || LOOP_RANGE);
if (this.direct && !this.pack[L.files[0]] && g > 0.01 && !L.node) L.node = this.playDirect(L.files[0], 0, { loop: true });
if (g > 0.01 && !L.node && !L.loading && (!this.direct || this.pack[L.files[0]])) {
L.loading = true;
this.load(L.files[0]).then((buf) => {
L.loading = false; if (!buf) { L.dead = true; return; }
const src = this.ctx.createBufferSource(), gn = this.ctx.createGain(); src.buffer = buf; src.loop = true; gn.gain.value = 0;
if (this.space && this.space.on) { const v = this.space.voice(src, gn, () => L.pos, { range: L.range || LOOP_RANGE, volume: L.volume ?? 0.7, pow: 2, out: this.master }); v.loop = true; v.plain = !L.actor; v.base = 1; gn.gain.value = 1; this.space.start(v, buf); src.start(); L.node = { src, gn, v }; return; }
const pn = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
src.connect(gn); if (pn) { gn.connect(pn); pn.connect(this.master); } else gn.connect(this.master); src.start();
L.node = { src, gn, pn };
});
}
if (L.node) {
if (g <= 0.01) { L.node.src.stop(); if (L.node.v) L.node.v.done = true; L.node = null; continue; }
if (L.node.v && !this.space.on) { L.node.src.stop(); L.node.v.done = true; L.node = null; continue; }
if (L.node.v) { const v = L.node.v; v.vol = L.volume ?? 0.7; if (L.rate) { v.rate = L.rate; if (!v.rush) L.node.src.playbackRate.value = L.rate; } continue; }
const vol = g * (L.volume ?? 0.7); L.node.gn.gain.value = L.actor && this.psx && this.psx.quieter ? this.psx.quieter(vol) : vol; if (L.rate && L.node.src.playbackRate) L.node.src.playbackRate.value = L.rate; if (L.node.pn) L.node.pn.pan.value = pan;
}
}
for (const q of this.spots) if ((q.t -= dt) <= 0) { q.t = q.every[0] + Math.random() * Math.max(0, q.every[1] - q.every[0]); this.play(q.files, q.pos, { range: q.range, volume: q.volume }); }
}
}
G.AudioSystem = AudioSystem; G.audioEven = even;
})();
;
(function () {
'use strict';
const stem = (f) => f.split('/').pop().replace(/\.[^.]+$/, '').replace(/[_-]?\d+$/, '').trim().toLowerCase();
class MusicSystem {
constructor(audio) {
this.audio = audio; this.files = (G.data.musicFiles || []).slice().sort();
this.named = new Map(); this.list = [];
for (const f of this.files) { const k = stem(f); if (k === 'chase') (this.chase = this.chase || []).push(f); this.named.has(k) ? this.named.get(k).push(f) : this.named.set(k, [f]); }
const H = G.data.house || {}, S0 = G.data.site || {}, places = new Set(['chase', 'in the pool', 'outside', String(S0.placeDefault || '').toLowerCase()]);
for (const r of H.rooms || []) if (r.name) places.add(String(r.name).trim().toLowerCase());
for (const A of S0.ground || []) if (A.label) places.add(String(A.label).trim().toLowerCase());
for (const d of (S0.decks || [])) { const n = G.deck && G.deck.label ? G.deck.label(d) : d.name; if (n) places.add(String(n).trim().toLowerCase()); }
this.list = this.files.filter((f) => !places.has(stem(f)));
this.tracks = new Map();
this.want = null; this.cur = null; this.order = []; this.pos = -1; this.areaT = 0; this.area = '';
this.direct = location.protocol === 'file:' || !!window.G_WEB;
if (this.direct && !window.G_WEB) for (const n of ['theme', 'chase', 'music']) for (const x of ['wav', 'mp3', 'ogg', 'm4a']) {
const f = `assets/music/${n}.${x}`; if (this.files.includes(f)) continue;
const el = new Audio(); el.preload = 'metadata'; el.onloadedmetadata = () => { this.files.push(f); if (n === 'chase') (this.chase = this.chase || []).push(f); else this.list.push(f); el.src = ''; }; el.src = f;
}
G.services.register('music', this);
}
get S() { return Object.assign({ on: true, volume: 0.6, shuffle: true, fade: 2, chase: true, areas: true }, (G.data.config.audio || {}).music || {}); }
nextInList() {
if (!this.list.length) return null;
if (this.pos < 0 || this.pos >= this.order.length - 1) {
this.order = this.list.slice();
if (this.S.shuffle) for (let i = this.order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.order[i], this.order[j]] = [this.order[j], this.order[i]]; }
this.pos = -1;
}
return this.order[++this.pos];
}
track(key, file, loop) {
let t = this.tracks.get(key);
if (t && t.file !== file) { t.el.pause(); this.tracks.delete(key); t = null; }
if (!t) {
const pack = this.audio.pack[file], direct = this.direct && !pack, ctx = this.audio.ctx, el = new Audio(pack ? pack.u : file); el.loop = loop; el.preload = 'auto';
let gain, src = null;
if (direct) {
el.volume = 0; gain = { gain: { get value() { return el.volume; }, set value(v) { el.volume = Math.max(0, Math.min(1, v)); } } };
} else { src = ctx.createMediaElementSource(el); gain = ctx.createGain(); gain.gain.value = 0; src.connect(gain); gain.connect(this.audio.music || this.audio.master); }
t = { el, gain, src, file, key, direct };
el.addEventListener('playing', () => { if (this.cur === t) { console.info('music:', file); } });
if (!loop) el.addEventListener('ended', () => { if (this.cur === t) { this.tracks.delete(key); this.cur = null; this.playlistNext = true; } });
el.addEventListener('error', () => { if (t.bad) return; console.warn('music: could not play', file); t.bad = true;
el.pause(); this.tracks.delete(key); this.list = this.list.filter((f) => f !== file); this.order = this.order.filter((f) => f !== file); this.pos = -1; if (this.chase) { this.chase = this.chase.filter((f) => f !== file); if (!this.chase.length) this.chase = null; }
for (const [k, L] of this.named) { const m = L.filter((f) => f !== file); if (m.length) this.named.set(k, m); else this.named.delete(k); }
if (this.cur === t) { this.cur = null; this.playlistNext = true; } });
this.tracks.set(key, t);
}
return t;
}
pick() {
const S = this.S, ai = G.svc('ai');
if (S.chase && this.chase && ai && [...ai.brains.values()].some((b) => b.state === 'hunt' && !b.a.dead)) return { key: 'chase', files: this.chase, loop: true };
if (S.areas && this.area && this.named.has(this.area) && this.area !== 'chase') return { key: 'area:' + this.area, files: this.named.get(this.area), loop: true };
return this.list.length ? { key: 'list', loop: false } : null;
}
update(dt) {
const ctx = this.audio.ctx; if (!ctx || (!this.files.length && !this.tracks.size)) return;
const S = this.S;
if ((this.areaT -= dt) <= 0) {
this.areaT = 0.4; const p = G.svc('player'), w = G.svc('world');
if (p && w) { const b = p.body; this.area = String((w.roomAt(b.x, b.y + 0.5, b.z) || {}).name || '').trim().toLowerCase(); }
}
const want = S.on && !this.over ? this.pick() : null;
if (want && (!this.cur || this.cur.key !== want.key || this.playlistNext)) {
let t = null;
if (want.key === 'list') {
const keep = this.tracks.get('list');
if (keep && !this.playlistNext && !keep.bad) t = keep;
else { this.playlistNext = false; const f = this.nextInList(); if (f) t = this.track('list', f, false); }
} else t = this.track(want.key, want.files[Math.floor(Math.random() * want.files.length)], true);
if (t && !t.bad) { this.cur = t; t.el.play().catch(() => { }); }
}
if (!want) this.cur = null;
const step = dt / Math.max(0.05, this.over || S.fade);
for (const t of this.tracks.values()) {
const target = t === this.cur ? (t.direct ? Math.min(1, S.volume * this.audio.volume * 2) : S.volume) : 0, g = t.gain.gain.value;
const v = g < target ? Math.min(target, g + step * Math.max(0.05, S.volume)) : Math.max(target, g - step * Math.max(0.05, S.volume));
t.gain.gain.value = v;
if (t !== this.cur && v <= 0.001 && !t.el.paused) t.el.pause();
if (t === this.cur && t.el.paused && !t.bad && !t.el.ended && (this.retryT = (this.retryT || 0) - dt) <= 0) { this.retryT = 1; t.el.play().catch(() => { }); }
}
}
}
G.MusicSystem = MusicSystem;
})();
;
(function () {
'use strict';
const MAX = 8, SEE = 14, HEAR = 11;
const SNOW = [0.5, 1.1], HISS = 0.16;
const T = G.tvs = {
get S() { return Object.assign({ on: true, fps: 8, width: 96, volume: 0.25 }, G.data.config.tv || {}); },
files: [], sets: [], ready: false,
init(renderer, still) {
const S = this.S, disk = location.protocol === 'file:', pack = this.pack = (disk && window.G_EMBEDDED_VIDEOS) || {}; this.urls = {};
this.files = S.on ? (disk ? Object.keys(pack) : (G.content && G.content.files) || []).filter((f) => /^assets\/videos\/.+\.(mp4|webm|m4v|mov|ogv)$/i.test(f)) : [];
if (!this.files.length) { return; }
this.w = Math.max(16, Math.min(320, Math.round(S.width))); this.h = Math.round(this.w * 9 / 16);
this.R = renderer; renderer.initVideo(this.w, this.h, MAX); this.still = still;
const cv = this.cv = document.createElement('canvas'); cv.width = this.w; cv.height = this.h; this.cx = cv.getContext('2d', { alpha: false }); this.ready = true;
},
screen(at, half = 0.8) {
if (!this.ready) return 'tv';
const key = at.map((v) => v.toFixed(2)).join(); let q = this.sets.find((s) => s.key === key);
if (!q) { const n = this.sets.filter((s) => !s.radio).length; this.sets.push(q = { key, at, half, ch: n % MAX }); if (n < MAX) { q.main = true; this.blank(q); } }
return 'tv_screen_' + q.ch;
},
radio(at, vol = 1) { if (this.ready) this.sets.push({ key: 'radio' + this.sets.length, at, ch: 'radio' + this.sets.length, radio: true, main: true, vol: vol * 0.5 }); },
blank(q) { if (q.radio) return; this.cx.fillStyle = '#000'; this.cx.fillRect(0, 0, this.w, this.h); if (this.still) { this.cx.imageSmoothingEnabled = false; this.cx.drawImage(this.still, 0, 0, this.w, this.h); } this.R.paintVideo(q.ch, this.cv); },
url(f) {
const p = this.pack[f]; if (!p) return f.split('/').map(encodeURIComponent).join('/'); if (this.urls[f]) return this.urls[f];
const k = p.u.indexOf(','), s = atob(p.u.slice(k + 1)), b = new Uint8Array(s.length); for (let i = 0; i < b.length; i++) b[i] = s.charCodeAt(i);
p.u = ''; return (this.urls[f] = URL.createObjectURL(new Blob([b], { type: 'video/' + (/\.webm$/i.test(f) ? 'webm' : /\.ogv$/i.test(f) ? 'ogg' : 'mp4') })));
},
next(q) {
const L = this.files; if (!L.length) { q.el.removeAttribute('src'); q.file = null; this.blank(q); return; }
const busy = this.sets.map((s) => s.file).filter(Boolean); let pick = L.filter((f) => !busy.includes(f)); if (!pick.length) pick = L.filter((f) => f !== q.file); if (!pick.length) pick = L;
q.file = pick[Math.floor(Math.random() * pick.length)]; q.el.src = this.url(q.file); q.snow = SNOW[0] + Math.random() * (SNOW[1] - SNOW[0]);
},
static(q) {
const w = this.w, h = this.h, im = this.im || (this.im = this.cx.createImageData(w, h)), d = im.data, band = (this.t * 1.7 % 1.3 - 0.15) * h;
for (let y = 0, i = 0; y < h; y++) { const b = Math.abs(y - band) < h * 0.08 ? 70 : 0, line = Math.random() < 0.06 ? -60 : 0; for (let x = 0; x < w; x++, i += 4) { const v = Math.random() ** 1.4 * 215 + b + line; d[i] = d[i + 1] = v; d[i + 2] = v + 12; d[i + 3] = 255; } }
this.cx.putImageData(im, 0, 0); this.R.paintVideo(q.ch, this.cv);
},
open(q) {
const el = q.el = document.createElement(q.radio ? 'audio' : 'video'); el.playsInline = true; el.preload = 'auto'; el.muted = true; el.disablePictureInPicture = true;
el.addEventListener('ended', () => { this.next(q); });
el.addEventListener('error', () => { if (!q.file) return; console.warn('TVs: could not play', q.file, '- save it as an ordinary .mp4 (H.264)'); this.files = this.files.filter((f) => f !== q.file); this.next(q); });
this.next(q);
},
wire(q) {
const A = G.svc('audio'), x = A && A.ctx; if (!x || q.wired || x.state !== 'running') return; q.wired = true;
const src = x.createMediaElementSource(q.el), even = x.createDynamicsCompressor(); even.threshold.value = -32; even.ratio.value = 6;
if (q.radio) { const lo = x.createBiquadFilter(), hi = x.createBiquadFilter(); lo.type = 'highpass'; lo.frequency.value = 320; hi.type = 'lowpass'; hi.frequency.value = 3400; src.connect(lo); lo.connect(hi); hi.connect(even); }
else src.connect(even);
if (!this.noise) { const b = this.noise = x.createBuffer(1, x.sampleRate, x.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; }
const ns = x.createBufferSource(); ns.buffer = this.noise; ns.loop = true; q.hiss = x.createGain(); q.hiss.gain.value = 0; ns.connect(q.hiss); q.hiss.connect(even); ns.start(0, Math.random());
const gn = x.createGain(); q.el.muted = false; q.gn = gn;
if (A.space && A.space.on) { even.playbackRate = { value: 1, setTargetAtTime() {} }; const v = q.v = A.space.voice(even, gn, () => q.at, { range: HEAR, volume: this.S.volume * (q.vol ?? 1), pow: 2, out: A.master }); v.loop = v.plain = true; v.base = 1; gn.gain.value = 1; A.space.start(v, null); }
else { even.connect(gn); gn.gain.value = 0; gn.connect(A.master); }
},
update(dt) {
if (!this.ready) return;
const S = this.S, p = G.svc('player'), E = p.cam.pos; this.t = (this.t || 0) + dt;
for (const q of this.sets) {
const d = Math.hypot(E[0] - q.at[0], E[1] - q.at[1], E[2] - q.at[2]); q.d = d;
q.seen = d < SEE && this.R.inView(q.at.map((v) => v - (q.half || 0.8)), q.at.map((v) => v + (q.half || 0.8)));
}
for (const q of this.sets) {
if (!q.main) continue;
const loud = S.volume * (q.vol ?? 1), mine = this.sets.filter((s) => s.ch === q.ch), near = Math.abs(E[1] - q.at[1]) < 5 && mine.some((s) => s.d < SEE);
if (near && !q.el) this.open(q);
if (!q.el) continue;
const el = q.el; q.near = near && !document.hidden;
const snow = q.snow !== null && !!q.file;
if (q.hiss) q.hiss.gain.value = snow && q.near ? HISS : 0;
if (snow) {
if (!q.near) continue;
if ((q.snow -= dt) <= 0 && (el.readyState >= 2 || q.snow < -4)) { q.snow = null; q.retry = 0; q.last = -9; if (q.hiss) q.hiss.gain.value = 0; }
else { this.wire(q); if (q.v) q.v.vol = loud; if (!q.radio && mine.some((s) => s.seen) && this.t - (q.last || -9) >= 1 / 15) { q.last = this.t; this.static(q); } continue; }
}
if (q.near && el.paused && q.file && (q.retry = (q.retry || 0) - dt) <= 0) { q.retry = 1; el.play().catch(() => { }); }
if (!q.near && !el.paused) { el.pause(); q.retry = 0; }
this.wire(q);
if (q.v) q.v.vol = q.near ? loud : 0; else if (q.gn) { const A = G.svc('audio'); q.gn.gain.value = A.gainPan(q.at, HEAR)[0] * loud; }
if (!q.radio && mine.some((s) => s.seen) && el.readyState >= 2 && this.t - (q.last || -9) >= 1 / Math.max(1, S.fps)) {
q.last = this.t; const vw = el.videoWidth, vh = el.videoHeight; if (!vw) continue;
const k = Math.min(this.w / vw, this.h / vh), w = vw * k, h = vh * k, c = this.cx; c.fillStyle = '#000'; c.fillRect(0, 0, this.w, this.h); c.imageSmoothingEnabled = true; c.drawImage(el, (this.w - w) / 2, (this.h - h) / 2, w, h);
this.R.paintVideo(q.ch, this.cv);
}
}
},
};
document.addEventListener('visibilitychange', () => { if (document.hidden) for (const q of T.sets) if (q.el) q.el.pause(); });
})();
;
(function () {
'use strict';
const N = 32, FPS = 8, NEAR = 16;
const rnd = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const GAMES = {
arcade_screen(r, t) {
r('#101a5a', 0, 0, N, 24); r('#1c2c7c', 0, 14, N, 10); r('#2c7a30', 0, 24, N, 8); const round = Math.floor(t / 9), hit = Math.floor(t * 1.3), a = 5 + Math.round(rnd(hit) * 9), b = Math.max(a + 5, 26 - Math.round(rnd(hit + 50) * 9)), T = t % 9;
const hp = (s) => Math.max(1, 13 - Math.floor(T * (0.8 + rnd(round + s) * 0.9))); r('#7a1a1a', 1, 2, 13, 2); r('#7a1a1a', 18, 2, 13, 2); r('#f4e04a', 1, 2, hp(1), 2); r('#f4e04a', 31 - hp(2), 2, hp(2), 2);
const man = (x, d, c, k) => { const j = rnd(k) > 0.8 ? 4 : 0, y = 15 - j; r(c, x, y, 3, 5); r('#e8b890', x, y - 3, 3, 3); r(c, x - 1, y + 5, 2, 4); r(c, x + 2, y + 5, 2, 4); if (rnd(k + 9) > 0.45) r('#e8b890', d > 0 ? x + 3 : x - 3, y + 1, 3, 1); if (rnd(k + 5) > 0.7) r(c, d > 0 ? x + 3 : x - 3, y + 5, 3, 1); };
man(a, 1, '#f0c040', hit); man(b, -1, '#d83030', hit + 31); if (b - a < 8 && rnd(hit + 3) > 0.4) { r('#fff', a + 4, 14, 2, 2); r('#ffb030', a + 3, 13, 1, 1); r('#ffb030', a + 6, 16, 1, 1); }
},
arcade_screen_b(r, t) {
const f = Math.floor(t * 8), tri = (v, m) => { v %= m * 2; return v < m ? v : m * 2 - v; }, gone = Math.floor(t % 26), x = tri(f + 5, 29), y = 11 + tri(Math.floor(f * 1.0), 15), C = ['#e63c3c', '#f0a032', '#5ad25a', '#5096f0'];
r('#080818', 0, 0, N, N); r('#30305a', 0, 0, N, 1); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) if (((i * 7 + (3 - j) * 6 + Math.floor(t / 26) * 5) % 24) + (3 - j) * 0.01 >= gone) r(C[j], 1 + i * 5, 3 + j * 2, 4, 1);
r('#e6e6f0', Math.max(0, Math.min(25, x - 3)), 29, 7, 1); r('#fff', x, y, 2, 2);
},
arcade_screen_c(r, t) {
const f = Math.floor(t * 8); r('#04040e', 0, 0, N, N); for (let i = 0; i < 18; i++) r(i % 3 ? '#6a6a92' : '#d8d8f0', Math.floor(rnd(i) * N), Math.floor(rnd(i + 40) * N + f * (i % 3 ? 0.5 : 1)) % N, 1, 1);
const X = 14 + Math.round(Math.sin(t * 1.1) * 10); for (let i = 0; i < 4; i++) { const k = f + i * 11, w = Math.floor(k / 44), y = (k % 44) - 5, x = 3 + Math.floor(rnd(w * 9 + i) * 22), dead = y > 9 + rnd(w + i) * 10; if (dead) { if (y < 13 + rnd(w + i) * 10) { r('#ffb030', x - 1, y, 5, 1); r('#fff0a0', x + 1, y - 2, 1, 5); } } else { const c = ['#6ef06e', '#f06ed0', '#f0d050', '#60c8f0'][i]; r(c, x, y, 4, 2); r(c, x - 1, y + 1 - (f % 2), 1, 2); r(c, x + 4, y + 1 - (f % 2), 1, 2); r('#04040e', x + 1, y, 1, 1); } }
r('#78c8ff', X, 27, 4, 2); r('#fff', X + 1, 25, 2, 2); r('#ff8030', X + 1, 29, 2, 1 + f % 2); for (let i = 0; i < 3; i++) r('#fff078', X + 1, 23 - ((f * 3 + i * 9) % 26), 1, 2);
},
arcade_screen_d(r, t) {
const f = t * 10; for (let y = 0; y < 13; y++) r(['#46286e', '#6e2e78', '#a63c6e', '#dc5a50', '#f08c46'][Math.min(4, Math.floor(y / 2.7))], 0, y, N, 1); r('#ffe08c', 12, 7, 8, 6); r('#5a2a5a', 2, 11, 8, 2); r('#5a2a5a', 21, 10, 9, 3);
const bend = Math.sin(t * 0.5) * 9; for (let y = 13; y < N; y++) { const k = (y - 12) / 20, m = 16 + bend * (1 - k) * (1 - k), w = 1 + k * 13, s = Math.floor(6 / k + f) % 4 < 2; r(s ? '#2e8a3a' : '#247030', 0, y, N, 1); r(s ? '#e63c3c' : '#f0f0f0', Math.round(m - w - 1 - k), y, Math.round(w * 2 + 2 + k * 2), 1); r('#4a4a56', Math.round(m - w), y, Math.round(w * 2), 1); if (s) r('#f0f0f0', Math.round(m), y, 1, 1); }
const o = (t * 0.35) % 1, oy = 13 + Math.round(o * o * 16), os = 1 + Math.round(o * o * 4); r('#3c78e6', Math.round(16 + bend * (1 - o) * (1 - o) - os + o * 5), oy, os * 2, os); const x = 13 + Math.round(Math.sin(t * 0.9) * 4); r('#dc2828', x, 25, 7, 3); r('#28283c', x + 1, 24, 5, 1); r('#101018', x - 1, 27, 2, 2); r('#101018', x + 6, 27, 2, 2); r('#ffd23c', x + 1, 26, 1, 1); r('#ffd23c', x + 5, 26, 1, 1);
},
};
G.arcade = {
at: [], t: 0, last: -1,
update(dt) {
this.t += dt; if (!this.at.length || this.t - this.last < 1 / FPS) return; const E = G.svc('player').cam.pos, R = G.svc('renderer');
if (!this.at.some((p) => Math.abs(p[1] + 1.3 - E[1]) < 2.6 && Math.hypot(p[0] - E[0], p[2] - E[2]) < NEAR)) return; this.last = this.t;
if (!this.cv) { this.cv = document.createElement('canvas'); this.cv.width = this.cv.height = N; this.c = this.cv.getContext('2d', { alpha: false }); }
const r = (col, x, y, w, h) => { this.c.fillStyle = col; this.c.fillRect(x, y, w, h); }; for (const [name, draw] of Object.entries(GAMES)) { draw(r, this.t); R.paintWorld(name, this.cv); }
},
};
})();
;
(function () {
'use strict';
const GRAV = 9.8, MAX_SHARDS = 700;
const rnd = (a, b) => a + Math.random() * (b - a);
const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const randUnit = () => norm([rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)]);
class DebrisSystem {
constructor() {
this.shards = []; this.drops = []; this.dyn = null; this.dirty = false; this.n = 0;
G.services.register('debris', this);
}
shatter(pane, at, v, foe) {
if (pane.broken) return;
pane.broken = true; pane.col.enabled = false;
const R = G.svc('renderer'); if (pane.dyn) { R.removeDynamic(pane.dyn); pane.dyn = null; }
const W = pane.o1 - pane.o0, H = pane.head - pane.sill;
const count = Math.round(Math.min(48, Math.max(12, W * H * 22)));
const dir = norm(v), speed = Math.hypot(v[0], v[1], v[2]);
for (let i = 0; i < count; i++) {
const u = pane.o0 + Math.random() * W, h = pane.sill + Math.random() * H;
const p = pane.horiz ? [u, h, pane.c] : [pane.c, h, u];
const near = 1 / (1 + Math.hypot(p[0] - at[0], p[1] - at[1], p[2] - at[2]) * 2);
const k = rnd(0.15, 0.35) * speed * (0.4 + near);
const back = Math.random() < 0.15 ? -0.6 : 1;
const vel = [dir[0] * k * back + rnd(-1, 1), dir[1] * k * 0.3 + rnd(-0.3, 1.4), dir[2] * k * back + rnd(-1, 1)];
const a = randUnit(), b = norm(cross(a, randUnit()));
const s = rnd(0.035, 0.12);
const tri = [[rnd(-1, -0.3) * s, rnd(-1, 0) * s], [rnd(0.3, 1) * s, rnd(-1, 0.2) * s], [rnd(-0.4, 0.4) * s, rnd(0.4, 1) * s]];
this.shards.push({ p, v: vel, a, b, th: Math.random() * 6.28, w: rnd(-14, 14), tri, rest: false, bounces: 0, n: null });
}
while (this.shards.length > MAX_SHARDS) this.shards.shift();
this.dirty = true;
G.events.emit('glass:shattered', { pane, at, foe: !!foe });
}
blood(at, v, count) {
const vl = Math.hypot(v[0], v[2]) || 1, fx = v[0] / vl, fz = v[2] / vl;
for (let i = 0; i < count; i++) {
const k = rnd(1.0, 4.5);
this.drops.push({ p: at.slice(), v: [fx * k + rnd(-1.8, 1.8), rnd(-0.8, 2.6), fz * k + rnd(-1.8, 1.8)], s: rnd(0.03, 0.07), life: 3 });
}
this.dirty = true;
}
sweep(grid, p, q) {
const h = G.TriGrid.ray(grid, p, q);
return h ? { pos: [p[0] + (q[0] - p[0]) * h.s, p[1] + (q[1] - p[1]) * h.s, p[2] + (q[2] - p[2]) * h.s], n: h.n, tri: h.tri } : null;
}
update(dt) {
if (!this.shards.length && !this.drops.length) return;
const O = G.svc('oranges'), grid = O.getGrid();
let moving = 0;
for (const s of this.shards) {
if (s.rest) continue; moving++;
s.v[1] -= GRAV * dt; s.th += s.w * dt;
const q = [s.p[0] + s.v[0] * dt, s.p[1] + s.v[1] * dt, s.p[2] + s.v[2] * dt];
const hit = this.sweep(grid, s.p, q);
if (!hit) { s.p = q; if (s.p[1] < -30) { s.rest = true; s.gone = true; } continue; }
if (hit.n[1] > 0.55 || s.bounces >= 2 || Math.hypot(...s.v) < 1.2) {
s.rest = true; s.n = hit.n; s.p = [hit.pos[0] + hit.n[0] * (0.004 + (this.n++ % 7) * 0.0006), hit.pos[1] + hit.n[1] * (0.004 + (this.n % 7) * 0.0006), hit.pos[2] + hit.n[2] * 0.004];
} else {
const d = s.v[0] * hit.n[0] + s.v[1] * hit.n[1] + s.v[2] * hit.n[2];
s.v = [(s.v[0] - 2 * d * hit.n[0]) * 0.35, (s.v[1] - 2 * d * hit.n[1]) * 0.35, (s.v[2] - 2 * d * hit.n[2]) * 0.35];
s.p = [hit.pos[0] + hit.n[0] * 0.01, hit.pos[1] + hit.n[1] * 0.01, hit.pos[2] + hit.n[2] * 0.01]; s.bounces++;
}
}
this.shards = this.shards.filter((s) => !s.gone);
for (const d of this.drops) {
d.life -= dt; d.v[1] -= GRAV * dt; moving++;
const q = [d.p[0] + d.v[0] * dt, d.p[1] + d.v[1] * dt, d.p[2] + d.v[2] * dt];
const hit = this.sweep(grid, d.p, q);
if (hit) { d.dead = true; O.splat(hit, 'splat_blood', rnd(0.2, 0.5)); } else d.p = q;
if (d.life <= 0) d.dead = true;
}
this.drops = this.drops.filter((d) => !d.dead);
if (moving || this.dirty) this.rebuild();
}
rebuild() {
const R = G.svc('renderer'), cam = G.svc('player').cam;
const mb = new G.MeshBuilder((nm) => R.layerOf(nm));
for (const s of this.shards) {
let t1, t2;
if (s.rest) {
const ref = Math.abs(s.n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
t1 = norm(cross(ref, s.n)); t2 = cross(s.n, t1);
const c = Math.cos(s.th), sn = Math.sin(s.th); [t1, t2] = [[t1[0] * c + t2[0] * sn, t1[1] * c + t2[1] * sn, t1[2] * c + t2[2] * sn], [t2[0] * c - t1[0] * sn, t2[1] * c - t1[1] * sn, t2[2] * c - t1[2] * sn]];
} else {
const c = Math.cos(s.th), sn = Math.sin(s.th);
t1 = [s.a[0] * c + s.b[0] * sn, s.a[1] * c + s.b[1] * sn, s.a[2] * c + s.b[2] * sn]; t2 = norm(cross(s.a, s.b));
}
const pts = s.tri.map(([x, y]) => [s.p[0] + t1[0] * x + t2[0] * y, s.p[1] + t1[1] * x + t2[1] * y, s.p[2] + t1[2] * x + t2[2] * y]);
mb.poly(pts, [[0.1, 0.9], [0.9, 0.8], [0.5, 0.1]], 'glass_shard', { trans: true, light: 1.15, flat: true, noTess: true });
}
for (const d of this.drops) {
const f = cam.fwd, r = norm([-f[2], 0, f[0]]), u = cross(r, f), s = d.s;
const P = (x, y) => [d.p[0] + r[0] * x * s + u[0] * y * s, d.p[1] + r[1] * x * s + u[1] * y * s, d.p[2] + r[2] * x * s + u[2] * y * s];
mb.poly([P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)], [[0.3, 0.7], [0.7, 0.7], [0.7, 0.3], [0.3, 0.3]], 'splat_blood', { trans: true, light: 1, flat: true, noTess: true });
}
if (this.dyn) R.removeDynamic(this.dyn);
this.dyn = mb.vertexCount ? R.createDynamic(mb.toArrays()) : null;
this.dirty = false;
}
}
G.DebrisSystem = DebrisSystem;
})();
;
(function () {
'use strict';
const rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (k) => k * k * (3 - 2 * k);
const SHELLS = ['crab_shell_a', 'crab_shell_b', 'crab_shell_c'];
const NEAR = 10;
function part(R, s, boxes) {
const mb = new G.MeshBuilder((n) => R.layerOf(n));
for (const [x0, x1, y0, y1, z0, z1, tex] of boxes) mb.box([x0 * s, y0 * s, z0 * s], [x1 * s, y1 * s, z1 * s], tex, { light: 1.0, noTess: true, fit: /shell/.test(tex) ? [1, 1] : undefined });
return R.createDynamic(mb.toArrays());
}
const shellBoxes = (t) => [[-0.5, 0.3, 0.15, 0.95, -0.42, 0.42, t], [-0.85, -0.5, 0.35, 1.0, -0.28, 0.28, t], [-1.1, -0.85, 0.6, 1.0, -0.14, 0.14, t]];
const bodyBoxes = [[-0.35, 0.3, 0.2, 0.5, -0.16, 0.16, 'fabric_beige'],
[0.28, 0.6, 0.12, 0.5, -0.25, 0.25, 'crab_legs'], [0.55, 0.98, 0.06, 0.4, 0.08, 0.36, 'crab_legs'], [0.55, 0.8, 0.06, 0.28, -0.3, -0.12, 'crab_legs'],
[0.5, 0.56, 0.5, 0.74, -0.15, -0.09, 'trim_black'], [0.5, 0.56, 0.5, 0.74, 0.05, 0.11, 'trim_black']];
const legBoxes = (k) => [-1, 1].flatMap((sd) => [0, 1].map((i) => { const x = 0.12 + i * 0.22 + ((i + (sd > 0 ? 1 : 0) + k) % 2 ? 0.1 : -0.04), a = 0.2 * sd, b = 0.58 * sd; return [x, x + 0.09, 0, 0.2, Math.min(a, b), Math.max(a, b), 'crab_legs']; }));
function pose(out, p, yaw, pitch, roll, along, lift) {
const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll);
const X = [cy * cp, sp, -sy * cp], Y0 = [-cy * sp, cp, sy * sp], Z0 = [sy, 0, cy];
const Y = [0, 1, 2].map((i) => Y0[i] * cr + Z0[i] * sr), Z = [0, 1, 2].map((i) => Z0[i] * cr - Y0[i] * sr);
out[0] = X[0]; out[1] = X[1]; out[2] = X[2]; out[4] = Y[0]; out[5] = Y[1]; out[6] = Y[2]; out[8] = Z[0]; out[9] = Z[1]; out[10] = Z[2];
for (let i = 0; i < 3; i++) out[12 + i] = p[i] + X[i] * along + Y[i] * lift;
out[3] = out[7] = out[11] = 0; out[15] = 1;
}
class CrabSystem {
constructor(defs) {
const R = (this.r = G.svc('renderer')); G.services.register('crabs', this);
this.prev = null; this.time = 0;
this.list = (defs || []).map((d, id) => {
const len = [0]; for (let i = 1; i < d.path.length; i++) len.push(len[i - 1] + Math.hypot(...[0, 1, 2].map((k) => d.path[i][k] - d.path[i - 1][k])));
const c = { id, d, s: d.s, len, L: len[len.length - 1], t: 0, goal: 0, state: 'idle', timer: rand(0, 5), hide: 0, scare: 0, delay: 0, speed: 0.05, shell: d.k % 3, lift: 0, roll: 0, pitch: 0, yaw: Math.atan2(-d.front[2], d.front[0]), look: 0, step: 0, free: null, bare: 0 };
c.t = c.goal = Math.random() * c.L; c.pos = this.at(c, c.t);
c.shells = SHELLS.map((t) => part(R, d.s, shellBoxes(t))); c.body = part(R, d.s, bodyBoxes); c.legs = [0, 1].map((k) => part(R, d.s, legBoxes(k)));
return c;
});
G.events.on('orange:splat', (e) => this.startle(e.pos, 2.5, rand(3, 6)));
G.events.on('glass:shattered', (e) => e.at && this.startle(e.at, 5, rand(3, 6)));
}
at(c, t) {
const P = c.d.path; let i = 1; while (i < P.length - 1 && c.len[i] < t) i++;
const f = clamp((t - c.len[i - 1]) / Math.max(1e-6, c.len[i] - c.len[i - 1]), 0, 1); return [0, 1, 2].map((k) => P[i - 1][k] + (P[i][k] - P[i - 1][k]) * f);
}
startle(p, r, secs) { for (const c of this.list) if (Math.hypot(c.pos[0] - p[0], c.pos[1] - p[1], c.pos[2] - p[2]) < r) this.duck(c, secs + rand(0, 2.5)); }
duck(c, secs) { if (c.scare <= 0) c.delay = rand(0, 0.22); c.scare = Math.max(c.scare, secs); }
update(dt) {
if (!this.list.length || dt <= 0) return;
const b = G.svc('player').body, v = this.prev ? Math.hypot(b.x - this.prev[0], b.z - this.prev[1]) / dt : 0; this.prev = [b.x, b.z]; this.time += dt;
for (const c of this.list) {
const dx = c.pos[0] - b.x, dz = c.pos[2] - b.z, dist = Math.hypot(dx, dz), seen = dist < NEAR && Math.abs(c.pos[1] - b.y) < 4;
for (const m of [...c.shells, c.body, ...c.legs]) m.visible = false;
if (!seen) continue;
if (v < 12 && ((dist < 2.1 && v > 1.4) || (dist < 2.6 && v > 4))) this.duck(c, rand(1.6, 4.5));
this.think(c, dt); this.draw(c, dt);
}
}
think(c, dt) {
if (c.scare > 0) { c.scare -= dt; c.delay -= dt; }
const want = c.state === 'fall' ? 1 : c.scare > 0 && c.delay <= 0 ? 1 : c.hold || 0;
c.hide = want > c.hide ? Math.min(want, c.hide + dt * 7) : Math.max(want, c.hide - dt * 0.9);
c.lift += (0 - c.lift) * Math.min(1, dt * 6);
if (c.state === 'fall') return this.falling(c, dt);
if (c.state === 'flip') return this.flipped(c, dt);
if (c.hide > 0.15 && !c.hold) return;
c.timer -= dt;
if (c.state === 'swap') return this.swapping(c);
if (c.state === 'walk') {
const goal = c.free ? c.free : null; let dir, left;
if (goal) { dir = [0, 1, 2].map((k) => goal[k] - c.pos[k]); left = Math.hypot(...dir); }
else { const a = this.at(c, clamp(c.t + Math.sign(c.goal - c.t) * 0.012, 0, c.L)); dir = [0, 1, 2].map((k) => a[k] - c.pos[k]); left = Math.abs(c.goal - c.t); }
const hd = Math.hypot(dir[0], dir[2]), up = Math.atan2(dir[1], hd), sp = c.speed * (Math.abs(up) > 0.5 ? 0.55 : 1);
if (hd > 1e-5) this.turn(c, Math.atan2(-dir[2], dir[0]), dt * 5);
c.pitch += (clamp(up, -1.3, 1.3) - c.pitch) * Math.min(1, dt * 6); c.step += dt * sp * 170;
const go = Math.min(left, sp * dt);
if (goal) { for (let k = 0; k < 3; k++) c.pos[k] += left > 1e-6 ? dir[k] / left * go : 0; if (left < 0.004) { c.free = null; c.t = c.goal = 0; c.pos = this.at(c, 0); this.rest(c); } }
else { c.t += Math.sign(c.goal - c.t) * go; c.pos = this.at(c, c.t); if (left < 0.003) this.arrive(c); }
for (const o of this.list) if (o !== c && o.d.tank === c.d.tank && o.state !== 'fall' && (o.state !== 'walk' || o.id < c.id) && Math.abs(o.pos[1] - c.pos[1]) < c.s * 2) {
const q = Math.hypot(o.pos[0] - c.pos[0], o.pos[2] - c.pos[2]) / (o.s * 1.7); if (q < 1) c.lift = Math.max(c.lift, o.s * 0.95 * ease(1 - q)); }
return;
}
c.pitch *= 1 - Math.min(1, dt * 4); c.look += (Math.sin(this.time * 1.3 + c.id * 2.1) * 0.35 - c.look) * Math.min(1, dt * 2);
if (c.timer <= 0) { c.goal = Math.random() < 0.3 ? (Math.random() < 0.5 ? 0 : c.L) : rand(0, c.L); if (Math.abs(c.goal - c.t) < 0.05) c.goal = c.t > c.L / 2 ? 0 : c.L; c.state = 'walk'; c.speed = Math.random() < 0.22 ? rand(0.15, 0.22) : rand(0.035, 0.075); }
}
rest(c) { c.state = 'idle'; c.timer = rand(0.8, 6); }
turn(c, yaw, k) { let d = yaw - c.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); c.yaw += d * Math.min(1, k); c.look *= 0.9; }
arrive(c) {
this.rest(c);
if (c.d.climbs && c.pos[1] > c.d.sand + 0.07 && Math.random() < 0.3) return this.fall(c);
if (c.d.swap && c.t > c.L - 0.06 && Math.random() < 0.6) { c.state = 'swap'; c.timer = 4.2; }
}
fall(c) {
const f = c.d.front, q = c.d.lane, k = (q[0] - c.pos[0]) * f[0] + (q[2] - c.pos[2]) * f[2];
c.from = c.pos.slice(); c.to = [c.pos[0] + f[0] * k, c.d.sand, c.pos[2] + f[2] * k]; c.state = 'fall'; c.timer = 0; c.dur = Math.sqrt(2 * Math.max(0.02, c.from[1] - c.to[1]) / 5);
}
falling(c, dt) {
c.timer += dt; const k = Math.min(1, c.timer / c.dur);
for (const i of [0, 2]) c.pos[i] = c.from[i] + (c.to[i] - c.from[i]) * k; c.pos[1] = c.from[1] + (c.to[1] - c.from[1]) * k * k;
c.roll = Math.PI * k; c.pitch *= 1 - k;
if (k >= 1) { c.state = 'flip'; c.timer = rand(3.2, 5); c.pitch = 0; this.startle(c.pos, 0.12, 1); c.scare = 0; }
}
flipped(c, dt) {
if (c.hide > 0.3) return;
c.timer -= dt; c.step += dt * 16;
c.roll = c.timer > 0.35 ? Math.PI + Math.sin(this.time * 9) * 0.28 : Math.PI * Math.max(0, c.timer / 0.35);
if (c.timer <= 0) { c.roll = 0; c.state = 'walk'; c.free = c.d.path[0]; c.speed = rand(0.05, 0.08); }
}
swapping(c) {
const t = 4.2 - c.timer; c.hold = t < 1 ? 1 : t > 2.6 && t < 3.6 ? 1 : 0; c.bare = t > 1.6 && t < 2.6 ? 1 : 0;
if (c.bare) { c.step += 0.5; c.look = Math.sin(this.time * 14) * 0.7; }
if (t > 2.6 && !c.swapped) { c.swapped = true; c.shell = (c.shell + 1 + (Math.random() < 0.5 ? 1 : 0)) % 3; }
if (c.timer <= 0) { c.hold = 0; c.bare = 0; c.swapped = false; this.rest(c); }
}
draw(c) {
const s = c.s, h = ease(clamp(c.hide, 0, 1)), yaw = c.yaw + (c.state === 'idle' || c.bare ? c.look : 0), over = Math.abs(Math.sin(c.roll / 2));
const bob = c.state === 'walk' ? Math.abs(Math.sin(c.step * 1.6)) * 0.05 * s : 0, up = c.lift + bob - h * 0.13 * s, p = [c.pos[0], c.pos[1] + up + over * s * 0.98, c.pos[2]];
const sh = c.shells[c.shell]; if (!c.bare) { sh.visible = true; pose(sh.model, p, yaw, c.pitch, c.roll, 0, 0); }
c.body.visible = c.bare || h < 0.97; pose(c.body.model, p, yaw, c.pitch, c.roll, -0.62 * s * h, 0.12 * s * h);
if (h < 0.45) { const L = c.legs[Math.floor(c.step) % 2]; L.visible = true; pose(L.model, p, yaw, c.pitch, c.roll, -0.5 * s * h, 0); }
}
}
G.CrabSystem = CrabSystem;
})();
;
(function () {
'use strict';
const rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const NEAR = 12;
const KINDS = {
tang: { size: 0.17, tall: 0.31, fat: 0.075, speed: [0.12, 0.2], agile: 2.2, bold: 0.9 },
yellow: { size: 0.135, tall: 0.32, fat: 0.07, speed: [0.09, 0.16], agile: 2.6, bold: 0.8 },
chromis: { size: 0.078, tall: 0.17, fat: 0.07, speed: [0.12, 0.19], agile: 4, bold: 0.5 },
clown: { size: 0.1, tall: 0.22, fat: 0.1, speed: [0.04, 0.08], agile: 3.5, bold: 0.25 },
gramma: { size: 0.085, tall: 0.18, fat: 0.085, speed: [0.05, 0.1], agile: 4, bold: 0 },
};
const ORDER = ['tang', 'clown', 'chromis', 'yellow', 'chromis', 'clown', 'chromis', 'gramma', 'chromis', 'tang', 'chromis', 'yellow', 'chromis', 'clown', 'gramma'];
function build(R, kind) {
const K = KINDS[kind], tex = 'reef_fish_' + kind, H = K.tall, W = K.fat, mk = () => new G.MeshBuilder((n) => R.layerOf(n)), uv = (v) => [v[0] + 0.5, 0.5 - v[1]];
const face = (mb, q, glow) => mb.poly(q, q.map(uv), tex, { light: glow, flags: glow, noTess: true, flat: true });
const b = mk(), xs = [-0.29, -0.1, 0.17, 0.36, 0.5], hs = [0.09, H, H, H * 0.72, 0.03], ws = [0.012, W * 0.8, W, W * 0.72, 0.008];
for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
const a = i, c = i + 1, m = 0.45;
const P = (k, y, f) => [xs[k], hs[k] * y, s * ws[k] * f];
face(b, [P(a, m, 1), P(c, m, 1), P(c, 1, 0), P(a, 1, 0)], 1.2); face(b, [P(a, -m, 1), P(c, -m, 1), P(c, m, 1), P(a, m, 1)], 1); face(b, [P(a, -1, 0), P(c, -1, 0), P(c, -m, 1), P(a, -m, 1)], 0.78);
}
face(b, [[-0.29, -0.5, 0], [0.5, -0.5, 0], [0.5, 0.5, 0], [-0.29, 0.5, 0]], 0.95);
const t = mk(); face(t, [[-0.5, -0.4, 0], [-0.27, -0.4, 0], [-0.27, 0.4, 0], [-0.5, 0.4, 0]], 0.95);
return [b, t].map((m) => { const d = R.createDynamic(m.toArrays()); d.visible = false; return d; });
}
const copy = (R, d) => { const c = { parts: d.parts, model: new Float32Array(16), visible: false }; R.dynamic.add(c); return c; };
class FishSystem {
constructor(tanks) {
const R = this.r = G.svc('renderer'); G.services.register('fish', this); this.time = 0; this.prev = null; const made = {};
const bub = new G.MeshBuilder((n) => R.layerOf(n)); bub.box([-0.5, -0.5, -0.5], [0.5, 0.5, 0.5], 'fabric_white', { light: 1, flags: 1.2, noTess: true });
const bubble = (tanks || []).length ? R.createDynamic(bub.toArrays()) : null; if (bubble) bubble.visible = false;
this.tanks = (tanks || []).map((T) => {
const t = { T, calm: 0, fish: [], bubbles: [], on: false };
for (let i = 0; i < T.n; i++) {
const kind = ORDER[i % ORDER.length], K = KINDS[kind]; made[kind] = made[kind] || build(R, kind);
const f = { kind, K, s: K.size * rand(0.88, 1.12), p: [rand(-0.8, 0.8) * T.x, rand(T.y0 + 0.2, T.y1 - 0.06), rand(-0.7, 0.7) * T.z], v: [rand(-0.1, 0.1), 0, 0.01], yaw: rand(0, 6.28), pitch: 0, wag: rand(0, 6), speed: 0.1, goal: [0, 0, 0], left: 0, scare: 0, graze: 0, home: kind === 'gramma' ? T.cave : kind === 'clown' ? T.anemone : null, off: [rand(-0.12, 0.12), rand(-0.05, 0.05), rand(-0.07, 0.07)] };
f.parts = made[kind].map((d) => copy(R, d)); this.pick(t, f); t.fish.push(f);
}
t.lead = t.fish.find((f) => f.kind === 'chromis');
for (let i = 0; i < 9 && T.n; i++) t.bubbles.push({ d: copy(R, bubble), y: rand(T.y0, T.y1), s: rand(0.006, 0.013), ph: rand(0, 6) });
return t;
});
const scare = (e, r) => { const p = e.pos || e.at; if (p) this.startle(p, r); };
G.events.on('orange:splat', (e) => scare(e, 2.2)); G.events.on('glass:shattered', (e) => scare(e, 5)); G.events.on('orb:hit', (e) => scare(e, 2.5));
}
local(T, p) { const dx = p[0] - T.o[0], dz = p[2] - T.o[2]; return [dx * T.X[0] + dz * T.X[1], p[1] - T.o[1], dx * T.Z[0] + dz * T.Z[1]]; }
startle(p, r) { for (const t of this.tanks) if (t.on) { const q = this.local(t.T, p); if (Math.hypot(Math.max(0, Math.abs(q[0]) - t.T.x), q[1] - 1.2, Math.max(0, Math.abs(q[2]) - t.T.z)) < r) this.bolt(t, q); } }
bolt(t, q) {
const T = t.T; t.calm = -rand(3, 6);
for (const f of t.fish) { f.scare = rand(0.7, 1.5); f.graze = 0; f.left = f.scare + rand(1, 3); f.goal = f.home ? [f.home[0] + rand(-0.03, 0.03), f.home[1], f.home[2] + rand(-0.03, 0.03)] : [(q[0] > f.p[0] ? -1 : 1) * rand(0.5, 0.95) * T.x, rand(T.y0 + 0.04, T.y0 + 0.2), (q[2] > 0 ? -1 : 1) * rand(0.3, 0.9) * T.z]; }
}
pick(t, f) {
const T = t.T, K = f.K; f.speed = rand(...K.speed); f.left = rand(3, 8); f.graze = 0;
if (t.calm > 1.5 && t.at && Math.random() < K.bold) {
const q = t.at; f.goal = [clamp(q[0] + rand(-0.28, 0.28), -T.x, T.x), clamp(q[1] + rand(-0.2, 0.08), T.y0 + 0.08, T.y1 - 0.05), clamp(q[2] + rand(-0.12, 0.12), -T.z, T.z)]; f.speed *= 1.3; f.left = rand(1, 3); return;
}
if (f.kind === 'clown') { f.goal = [f.home[0] + rand(-0.13, 0.13), f.home[1] + rand(-0.01, 0.13), f.home[2] + rand(-0.12, 0.12)]; f.left = rand(0.8, 2.5); return; }
if (f.kind === 'gramma') { const out = Math.random() < 0.35; f.goal = [f.home[0] + rand(-0.06, 0.06) * (out ? 4 : 1), f.home[1] + (out ? rand(0.05, 0.25) : rand(0, 0.04)), f.home[2] + rand(-0.05, 0.05)]; f.left = rand(1.5, 4); return; }
if (f.kind !== 'chromis' && Math.random() < 0.35 && T.rocks.length) {
const r = T.rocks[Math.floor(Math.random() * T.rocks.length)], a = rand(0, 6.28), k = f.s * 0.5; f.goal = [clamp(r[0] + Math.cos(a) * (r[4] + k), -T.x, T.x), clamp(r[1] + r[5] * 0.7 + k * 0.6, T.y0 + 0.06, T.y1), clamp(r[2] + Math.sin(a) * (r[6] + k), -T.z, T.z)]; f.graze = 1; f.rock = r; f.left = rand(5, 9); return;
}
const far = f.p[0] > 0 ? -1 : 1; f.goal = [(Math.random() < 0.75 ? far : -far) * rand(0.35, 0.95) * T.x, rand(T.y0 + 0.1, T.y1 - 0.05), rand(-0.9, 0.9) * T.z];
}
update(dt) {
if (!this.tanks.length || dt <= 0) return;
const pl = G.svc('player'), b = pl.body, eye = pl.cam ? pl.cam.pos : [b.x, b.y + 1.6, b.z], v = this.prev ? Math.hypot(b.x - this.prev[0], b.z - this.prev[1]) / dt : 0; this.prev = [b.x, b.z]; this.time += dt;
for (const t of this.tanks) {
const T = t.T, q = this.local(T, eye), dist = Math.hypot(Math.max(0, Math.abs(q[0]) - T.x), Math.max(0, Math.abs(q[2]) - T.z)), on = dist < NEAR && Math.abs(q[1] - 1.2) < 4.5;
if (on !== t.on) { t.on = on; for (const f of t.fish) for (const d of f.parts) d.visible = on; for (const u of t.bubbles) u.d.visible = on; }
if (!on) continue;
if (v > 3.6 && v < 12 && dist < 1.4 && t.calm > -1) this.bolt(t, q);
else if (t.calm < 0) t.calm = Math.min(0, t.calm + dt);
else if (dist < 1.3 && v < 0.6) { const was = t.calm; t.calm += dt; if (was <= 1.5 && t.calm > 1.5) for (const f of t.fish) f.left = Math.min(f.left, rand(0, 2.5)); } else t.calm = 0;
t.at = q;
const h = Math.min(dt, 0.05); for (const f of t.fish) this.swim(t, f, h); for (const f of t.fish) this.draw(T, f);
for (const u of t.bubbles) {
u.y += dt * (0.16 + u.s * 6); if (u.y > T.y1 + 0.01) { u.y = T.y0; u.s = rand(0.006, 0.013); }
const l = [T.x * 0.93 + Math.sin(this.time * 3 + u.ph) * 0.008, u.y, T.z * 0.8 + Math.cos(this.time * 2.3 + u.ph) * 0.008], m = u.d.model, w = this.world(T, l), s = u.s; m.fill(0); m[0] = m[5] = m[10] = s; m[15] = 1; m[12] = w[0]; m[13] = w[1]; m[14] = w[2];
}
}
}
world(T, l) { return [T.o[0] + T.X[0] * l[0] + T.Z[0] * l[2], T.o[1] + l[1], T.o[2] + T.X[1] * l[0] + T.Z[1] * l[2]]; }
swim(t, f, dt) {
const T = t.T, p = f.p, K = f.K; f.left -= dt; f.scare = Math.max(0, f.scare - dt);
let g = f.goal;
if (f.kind === 'chromis' && f !== t.lead && f.scare <= 0) {
const L = t.lead, w = this.time * 0.5 + f.wag * 0.05; g = [L.p[0] + f.off[0] + Math.sin(w) * 0.04, L.p[1] + f.off[1] + Math.sin(w * 1.7) * 0.02, L.p[2] + f.off[2] + Math.cos(w * 1.3) * 0.03];
}
let dx = g[0] - p[0], dy = g[1] - p[1], dz = g[2] - p[2]; const d = Math.hypot(dx, dy, dz) || 1e-4, follow = g !== f.goal;
if (!follow && (f.left <= 0 || (d < 0.05 && !f.graze && !f.home && f.scare <= 0))) this.pick(t, f);
let sp = f.scare > 0 ? 0.55 + K.size : follow ? clamp(d * 1.6, 0.05, 0.3) : f.speed * Math.min(1, 0.15 + d * 7);
const n = [dx / d * sp, dy / d * sp, dz / d * sp];
for (const r of T.rocks) {
const m = f.s * 0.4, ex = (p[0] - r[0]) / (r[4] + m), ey = (p[1] - r[1]) / (r[5] + m), ez = (p[2] - r[2]) / (r[6] + m), q = Math.hypot(ex, ey, ez);
if (q < 1.25) { const k = (1.25 - q) * 0.9; n[0] += ex / (q || 1) * k * 0.5; n[1] += (ey / (q || 1) + 0.35) * k * 0.5; n[2] += ez / (q || 1) * k * 0.7; if (q < 1) { const o = (1 - q) * 0.25; p[0] += ex * o * r[4]; p[1] += Math.abs(ey) * o * r[5] + 0.0006; p[2] += ez * o * r[6]; } }
}
const m = f.s * 0.55, X = T.x - f.s * 0.42, Z = T.z - f.s * 0.3;
if (Math.abs(p[0]) > X - m) n[0] -= Math.sign(p[0]) * (Math.abs(p[0]) - X + m) * 1.6; if (Math.abs(p[2]) > Z - m * 0.6) n[2] -= Math.sign(p[2]) * (Math.abs(p[2]) - Z + m * 0.6) * 1.6;
for (const o of t.fish) if (o !== f) { const a = p[0] - o.p[0], b = p[1] - o.p[1], c = p[2] - o.p[2], q = Math.hypot(a, b, c), R = (f.s + o.s) * 0.45; if (q < R) { const k = (R - q) / R * 0.16 / (q || 1e-3); n[0] += a * k; n[1] += b * k; n[2] += c * k; } }
const e = Math.min(1, dt * K.agile * (f.scare > 0 ? 4 : 1)); for (let i = 0; i < 3; i++) f.v[i] += (n[i] - f.v[i]) * e;
f.v[1] = clamp(f.v[1], -0.16 - f.scare, 0.16 + f.scare);
for (let i = 0; i < 3; i++) p[i] += f.v[i] * dt;
p[0] = clamp(p[0], -X, X); p[1] = clamp(p[1], T.y0 + f.s * K.tall, T.y1 - f.s * K.tall * 1.1); p[2] = clamp(p[2], -Z, Z);
const hv = Math.hypot(f.v[0], f.v[2]), graze = f.graze && d < 0.09, look = graze ? [f.rock[0] - p[0], f.rock[2] - p[2]] : hv > 0.022 ? [f.v[0], f.v[2]] : t.calm > 1.5 && K.bold > 0.4 ? [t.at[0] - p[0], t.at[2] - p[2]] : null;
if (look) { const w = Math.atan2(look[1], look[0]) - f.yaw, a = Math.atan2(Math.sin(w), Math.cos(w)), max = dt * (f.scare > 0 ? 14 : 2.2 + K.agile); f.turn = clamp(a * Math.min(1, dt * 6), -max, max); f.yaw += f.turn; f.turn /= dt; } else f.turn = 0;
const tilt = graze ? -0.55 + Math.sin(this.time * 7 + f.wag * 0.01) * 0.12 : clamp(Math.atan2(f.v[1], Math.max(0.06, hv)), -0.7, 0.7); f.pitch += (tilt - f.pitch) * Math.min(1, dt * 4);
const go = Math.hypot(...f.v); f.wag += dt * (3.5 + go * 1.7 / f.s * 1.5 + (f.scare > 0 ? 12 : 0)); f.beat = clamp(0.22 + go * 1.4, 0.22, 0.75);
}
draw(T, f) {
const s = f.s, bob = Math.sin(this.time * 1.4 + f.off[0] * 90) * 0.004, sway = Math.sin(f.wag) * f.beat, yaw = f.yaw - sway * 0.16, w = this.world(T, [f.p[0], f.p[1] + bob, f.p[2]]);
const set = (m, y, pitch, at) => {
const cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(pitch), sp = Math.sin(pitch), W = (x, z) => [T.X[0] * x + T.Z[0] * z, T.X[1] * x + T.Z[1] * z], F = W(cy * cp, sy * cp), U = W(-cy * sp, -sy * sp), S = W(-sy, cy);
m[0] = F[0] * s; m[1] = sp * s; m[2] = F[1] * s; m[3] = 0; m[4] = U[0] * s; m[5] = cp * s; m[6] = U[1] * s; m[7] = 0; m[8] = S[0] * s; m[9] = 0; m[10] = S[1] * s; m[11] = 0; m[12] = at[0]; m[13] = at[1]; m[14] = at[2]; m[15] = 1;
};
const M = f.parts[0].model; set(M, yaw, f.pitch, w);
const j = -0.28, r = [w[0] + M[0] * j, w[1] + M[1] * j, w[2] + M[2] * j], a = yaw + sway + clamp(-(f.turn || 0) * 0.12, -0.5, 0.5), N = f.parts[1].model; set(N, a, f.pitch, r); for (const i of [0, 1, 2]) N[12 + i] -= N[i] * j;
}
}
G.FishSystem = FishSystem;
})();
;
(function () {
'use strict';
const LV_Y = { lower: -3, main: 0, upper: 3 };
const norm = (m, extra) => {
if (!m) return null;
const o = typeof m === 'string' ? { text: m } : Object.assign({}, m);
return Object.assign({ radius: 1, once: false }, extra || {}, o);
};
class TriggerSystem {
constructor() {
this.list = []; this.current = null; this.shownT = 0;
G.services.register('triggers', this);
this.build();
}
build() {
const L = this.list; L.length = 0;
const doors = G.svc('doors');
if (doors) for (const d of doors.doors) {
const t = norm(d.msg || d.lockedMsg); if (!t) continue;
t.box = d.pick; L.push(t);
}
for (const p of G.data.props || []) { const t = norm(p.msg); if (t) { t.at = p.at; L.push(t); } }
for (const s of G.data.sprites || []) { const t = norm(s.msg); if (t) { t.at = s.at; L.push(t); } }
const H = G.data.house, done = new Set();
for (const r of (H && H.rooms) || []) {
if (!r.msg) continue;
const key = r.lv + '/' + r.name; if (done.has(key)) continue; done.add(key);
const t = norm(r.msg, { area: true, duration: 4 });
t.rects = H.rooms.filter((q) => q.lv === r.lv && q.name === r.name).map((q) => q.rect); t.y = LV_Y[r.lv];
L.push(t);
}
for (const d of (G.data.site && G.data.site.decks) || []) { const t = norm(d.msg, { area: true, duration: 4 }); if (t) { t.rects = [d.rect]; t.y = d.top; L.push(t); } }
for (const m of G.data.messages || []) {
const area = !!(m.room || m.rect);
const t = norm(m, area ? { area: true, duration: 4 } : null); if (!t || !t.text) continue;
if (t.rect) t.rects = [t.rect];
if (typeof t.y === 'string') t.y = LV_Y[t.y];
L.push(t);
}
}
say(text, secs = 4) { this.saying = { text }; this.sayT = secs; }
dist(t, b) {
const feet = b.y, sameLevel = (y) => y === null || y === undefined || Math.abs(feet - y) < 1.6;
if (t.box) {
if (feet + 1.0 < t.box.min[1] - 0.5 || feet > t.box.max[1]) return Infinity;
const dx = Math.max(t.box.min[0] - b.x, 0, b.x - t.box.max[0]), dz = Math.max(t.box.min[2] - b.z, 0, b.z - t.box.max[2]);
return Math.hypot(dx, dz);
}
if (t.at) return sameLevel(t.at[1]) ? Math.hypot(t.at[0] - b.x, t.at[2] - b.z) : Infinity;
if (t.rects) {
if (!sameLevel(t.y)) return Infinity;
return t.rects.some(([x0, z0, x1, z1]) => b.x >= x0 && b.x <= x1 && b.z >= z0 && b.z <= z1) ? 0 : Infinity;
}
if (t.room) {
const r = G.svc('world').roomAt(b.x, b.y + 0.5, b.z);
return r && r.name === t.room && sameLevel(t.y) ? 0 : Infinity;
}
return Infinity;
}
update(dt) {
const p = G.svc('player'); let best = null, bs = Infinity;
if (p && !p.dead) for (const t of this.list) {
const d = this.dist(t, p.body);
const inside = d <= t.radius;
if (!inside) { t.inside = false; continue; }
if (t.area && !t.inside) { t.inside = true; t.enteredT = 0; }
if (t.area) { t.enteredT += dt || 0; if (t.duration > 0 && t.enteredT > t.duration) continue; }
if (t.once && t.seen && t !== this.current) continue;
const score = (t.area ? 1000 : 0) + d;
if (score < bs) { bs = score; best = t; }
}
if (this.saying && (this.sayT -= dt || 0) > 0) best = this.saying; else this.saying = null;
if (best !== this.current) {
this.current = best;
if (best) best.seen = true;
G.events.emit('hud:overlay', best ? best.text : null);
}
}
}
G.TriggerSystem = TriggerSystem;
})();
;
(function () {
'use strict';
const SHOW = { room: 4, bulls: 5, health: 5, again: 8 };
class HUD {
constructor(root) {
this.root = root; root.innerHTML = '';
this.$ = (id) => root.querySelector('#' + id);
this.now = 0; this.focus = null; this.msg = { text: '', left: 0 }; this.over = { text: '', on: false, k: 0 };
this.at = { room: -1e9, bulls: -1e9, health: -1e9, kill: -1e9, hurt: -1e9, death: -1e9 };
this.place = { name: '', level: '' }; this.been = new Map(); this.bulls = null; this.deathMsg = '';
G.events.on('hud:toast', (m) => this.toast(m));
G.events.on('hud:overlay', (m) => { if (m) this.over.text = String(m); this.over.on = !!m; });
{ const p = G.svc('player'); this.health = p ? p.health : 5; this.max = p ? p.stats.maxHealth : 5; }
G.events.on('player:health', (e) => { if (e.health !== this.health || e.max !== this.max) this.at.health = this.now; this.health = e.health; this.max = e.max; });
G.events.on('player:hurt', () => { this.at.hurt = this.at.health = this.now; });
G.events.on('door:locked', ({ door }) => { if (this.focus && this.focus.type === 'door' && this.focus.door === door) { door.tried = true; if (!this.over.on) this.toast("It's locked."); } });
const DEATH = { truck: 'You were killed by a red F150', bull: 'You were trampled by a bull', orb: 'Heather got you' };
const npcMsg = (type, key) => { const t = (G.data.npcTypes || {})[type]; return t && t[key] ? String(t[key]).replace(/\{name\}/g, t.name || type) : ''; };
G.events.on('player:died', (e) => {
const c = String((e && e.cause) || ''); this.deathMsg = (c.startsWith('npc:') ? npcMsg(c.slice(4), 'deathMessage') || DEATH[c.slice(4)] : DEATH[c]) || ''; this.at.death = this.now;
});
G.events.on('player:respawned', () => { this.at.death = -1e9; });
G.events.on('npc:died', (e) => { const a = e && e.actor, m = a && a.def && npcMsg(a.def.type, 'killMessage'); if (m) this.toast(m); });
}
intro() {
const I = (G.data.config && G.data.config.intro) || {};
if (!I.on || false) { this.remind(); return; }
const name = (G.data.config && G.data.config.title) || '', fill = (s) => String(s || '').replace(/\{title\}/g, name).trim();
const c = I.color || [0.93, 0.93, 0.93]; this.introLook = { big: I.size !== 'small', color: c.every((v) => Math.abs(v - 0.93) < 0.004) ? null : c };
const hold = Math.max(0, +I.hold || 0);
const pages = (Array.isArray(I.pages) ? I.pages : []).map((p) => ({ text: fill(p && p.text), sub: fill(p && p.sub), hold: p && Number.isFinite(+p.hold) && p.hold !== '' && p.hold !== null ? Math.max(0, +p.hold) : hold }))
.filter((p) => p.text || p.sub);
if (!pages.length) { this.remind(); return; }
this.introPages = pages; this.introPage = -1;
this.introT0 = performance.now() / 1000;
this.introI = { delay: Math.max(0, +I.delay || 0), fadeIn: Math.max(0, +I.fadeIn || 0), fadeOut: Math.max(0, +I.fadeOut || 0), gap: Math.max(0, +(I.gap ?? 0.4) || 0) };
}
introAlpha() {
if (this.introT0 === undefined) return 0;
const I = this.introI;
let t = performance.now() / 1000 - this.introT0 - I.delay;
if (t < 0) return 0;
let k = 0;
for (; k < this.introPages.length; k++) { const one = I.fadeIn + this.introPages[k].hold + I.fadeOut + I.gap; if (t < one) break; t -= one; }
if (k >= this.introPages.length) { this.introT0 = undefined; this.remind(); return 0; }
const P = this.introPages[k];
this.introPage = k;
if (t < I.fadeIn) return t / I.fadeIn;
if (t < I.fadeIn + P.hold) return 1;
const o = t - I.fadeIn - P.hold;
return o < I.fadeOut ? 1 - o / I.fadeOut : 0;
}
toast(msg) { this.msg.text = String(msg); this.msg.left = 2.5; }
remind() { this.at.bulls = this.at.health = this.now; if (this.place.name) this.at.room = this.now; }
shown(at, hold) { const t = this.now - at; return t < 0 ? 0 : Math.min(1, t / 0.25) * Math.max(0, Math.min(1, 1 - (t - hold) / 0.7)); }
update(dt, input) {
const player = G.svc('player'), world = G.svc('world'); this.now += dt;
this.msg.left = Math.max(0, this.msg.left - dt); this.over.k += ((this.over.on ? 1 : 0) - this.over.k) * Math.min(1, dt * 9);
{ const E = G.svc('ending'), n = E ? E.left : null; if (n !== this.bulls) { if (this.bulls !== null && n < this.bulls) this.at.kill = this.now; this.bulls = n; this.at.bulls = this.now; } }
this.focus = player.focus; const b = player.body, room = world.roomAt(b.x, b.y + 0.5, b.z), id = room.name + '|' + room.level;
if (id !== this.next) { this.next = id; this.nextT = 0; } else if ((this.nextT += dt) > 0.3 && id !== this.here) {
if (this.here) this.been.set(this.here, this.now); this.here = id; this.place = { name: room.name, level: room.level };
if (this.now - (this.been.get(id) ?? -1e9) > SHOW.again) this.at.room = this.now;
}
if (this.introT0 !== undefined) this.introAlpha();
{ const O = G.svc('oranges'), want = this.health <= 2 || (O && O.state === 'eat') || this.now - this.at.health < SHOW.health; this.healthK = Math.max(0, Math.min(1, (this.healthK || 0) + (want ? dt / 0.25 : -dt / 0.7))); }
this.roomK = this.shown(this.at.room, SHOW.room); this.bullsK = this.shown(this.at.bulls, SHOW.bulls);
}
}
G.HUD = HUD;
})();
;
(function () {
'use strict';
G.TYPE = {
12: { space: 4, g: {
"0": "7,1,-9,6,c 1i y x 1 x z 1i s", "1": "7,0,-9,7,1k 1k 8 8 8 8 8 8 3j", "2": "7,1,-8,5,u h h 2 c g s n", "3": "7,0,-8,6,v m c e 1 1d 1f v", "4": "7,0,-9,7,4 c s k 10 2u 3j 4 f", "5": "6,1,-8,5,u g s r 1 h h u",
"6": "7,0,-9,7,c u 12 w 1q 2r z y u", "7": "7,0,-9,7,1q 3j 1u 6 4 c 8 o o", "8": "7,1,-9,6,s 1i y y 1q z z y 1q", "9": "7,0,-9,7,o 1i 2q 2r 1j v y 1g 1k", "!": "3,1,-8,2,3 3 2 2 2 2 2 2", "\"": "4,0,-8,4,f 7",
"#": "7,0,-9,6,4 5 d v a v k k 1g", "$": "6,0,-11,6,c 4 4 v 13 10 u 5 1h 1r c 4 c", "%": "8,0,-10,8,3 e 3g 2c 2g 2w u 1m 16 30 1s 5c", "&": "8,0,-9,8,g 1k 14 1k 3b 5w 3w 5p 3i", "'": "2,0,-8,2,3 1", "(": "5,1,-9,3,1 2 2 4 4 4 4 4 2 2 1",
")": "5,1,-9,3,4 2 2 1 1 1 1 1 2 2 4", "*": "6,1,-8,5,a t v e 2", "+": "6,0,-6,6,4 1r c c", ",": "4,0,-3,4,6 f 6 6 c", "-": "8,1,-5,6,1r 1r", ".": "4,0,-3,4,6 f 6",
"/": "7,0,-9,6,1 3 2 6 4 c 8 g 1c", ":": "4,0,-6,4,6 6 0 6 f 6", ";": "4,1,-6,3,6 6 0 6 7 7 2 4", "<": "6,0,-7,5,3 6 s o 7", "=": "8,1,-6,6,1r 0 1r 1r", ">": "6,1,-7,4,8 e 3 3 e 8",
"?": "6,0,-9,5,6 p p d 6 4 4 4 4", "@": "8,0,-8,7,u x 1b 37 39 1r x u", "A": "7,0,-9,6,4 c e e a q u j 1n", "B": "7,1,-9,6,c 1q 1f 1f 1q 1e 1d 1e 1q", "C": "7,0,-9,6,4 v j h 1c 1d h j e", "D": "7,0,-9,7,1o 3i 1f 1d 1d 1d 1f 1f 1q",
"E": "8,0,-8,7,3j x 11 1o 1o 11 x 1r", "F": "7,0,-9,7,6 1r 1d 1h 1o 1o 1g 1c 3c", "G": "7,0,-9,7,o 1q y y 2r 2r z y u", "H": "8,0,-8,7,3b 1e 1e 1q 1e 1e 1f 3j", "I": "6,0,-9,6,u 1r c c c c c c 1r", "J": "6,0,-9,6,4 f 2 2 2 2 1e 1e s",
"K": "7,0,-9,7,1e 3b 10 1o 1k 1o 1g 1e 1j", "L": "7,0,-9,7,1k 1k 1c 1c g g h 1d 3j", "M": "8,0,-8,8,2v 2u 3a 3a 2a 2i 2i 6z", "N": "8,0,-9,7,2 3b 1m 1m 1m 1i m m 1e", "O": "7,0,-9,7,4 1q z 2p 2p 2p x 1f u", "P": "7,1,-8,5,v h h v s o o o",
"Q": "7,0,-9,7,c 1q y 2r 2p x 16 1q s 7", "R": "8,0,-9,8,1k 3g 2u 2u 3g 30 1w 2u 6v", "S": "7,0,-8,7,1q y y u 3 2r 2q 1q", "T": "7,0,-9,7,1q 33 21 21 8 8 8 c u", "U": "7,1,-9,6,1i 1j y y y y y 1e s", "V": "7,0,-9,7,1j 3b 1e 1i m k s s c",
"W": "8,0,-8,7,3j d 19 1b 1q u m i", "X": "7,0,-8,7,3a k s 8 o k 1i 3b", "Y": "7,0,-9,7,3b 3b 1g s o 8 8 8 1q", "Z": "7,0,-9,7,e 3i 12 c o q 1f 1n 1r", "[": "4,1,-9,3,7 4 4 4 4 4 4 4 4 6", "\\": "7,0,-9,6,1c g o 8 4 4 2 3 1",
"]": "4,0,-9,3,7 3 3 3 3 3 3 3 3 7", "^": "5,0,-8,5,c a j h", "_": "8,2,1,5,v s", "`": "3,0,-9,3,4 3", "a": "7,0,-6,7,1o 1i 1a 1q 2u 1r", "b": "7,0,-8,6,1c g u r h h h v",
"c": "7,0,-6,6,e j 1f 1c j u", "d": "7,0,-8,7,e 2 u 1i 2q 2q 12 1r", "e": "7,0,-6,6,u j 1j 1r h v", "f": "6,0,-9,7,4 u j 1k g g g g 3g", "g": "7,0,-6,7,v 1j 12 1o 1k 1q 2r 2r 1o", "h": "7,0,-8,7,2o w 18 1e 1e y y 3b",
"i": "7,1,-8,6,o o 1k 14 8 8 8 1r w", "j": "5,0,-8,4,3 3 7 1 1 1 1 1 d f 6", "k": "7,0,-8,7,2o w 13 10 1k 1o 1g 3b", "l": "6,0,-8,6,1o c 4 c c 4 4 1r", "m": "8,1,-6,7,3g 3i 2i 2i 3e 3j", "n": "8,0,-6,7,32 1m 1f y 1e 1j",
"o": "7,0,-6,7,s 1i 2r 2r y 1q 8", "p": "7,0,-6,7,30 1i z x z 1q w w 34", "q": "7,0,-6,6,f j 1d 1d j v 1 1 3", "r": "7,0,-6,7,3a r g g g 1k", "s": "6,0,-6,6,u i u 3 h 1q", "t": "6,0,-8,6,o o 1q o o p r f",
"u": "8,0,-6,8,5o 2s 2s 2s 1w 1r", "v": "7,0,-6,7,3b 1i m k s c", "w": "8,0,-6,8,73 2i 2i 1q 1i 1g", "x": "8,0,-6,8,73 18 o o 1o 3i 6", "y": "7,0,-6,7,3b 1i m k c 8 2w 3c 1c", "z": "6,0,-6,6,u 1e 4 9 p 1r",
"{": "3,0,-9,3,1 3 2 2 2 6 2 2 2 1", "|": "3,1,-9,1,1 1 1 1 1 1 1 1 1 1", "}": "3,1,-8,2,2 3 2 3 3 2 2 2 2", "~": "7,1,-5,5,p n", "’": "3,1,-9,2,2 3 3 2", "‘": "3,0,-8,3,2 2 7",
"“": "6,0,-9,5,1 b b v", "”": "6,1,-9,4,9 f d b", "–": "7,1,-5,6,1q 1r", "—": "13,1,-5,12,35r 35r", "…": "13,0,-3,12,183 31v 183", "×": "6,1,-6,4,b 6 e 9",
"£": "8,0,-9,7,c v z z 1c 1k g 35 3j", "°": "4,0,-9,3,2 7 3",
} },
22: { space: 6, g: {
"0": "13,1,-16,11,3c e6 li le eb 16p 16p 16p sh 16r 16r eb lj r2 e4 6w", "1": "13,1,-16,12,xs 34w 34w 68 2o 2o 2o 2o 68 68 5c 5c 5c 68 35q 35r", "2": "13,1,-15,11,6w r0 ee 1dy 1dy lq s 3c dc ow lc 16o 1k3 1hb 17i e8", "3": "12,1,-15,10,e6 b2 7g 7s 1c 3c 70 3q 3 3 lf oz lj se e4 2w", "4": "13,0,-16,13,g 1k 3c 60 d4 pk m0 17c 2s8 5js 6bj 6bi o 1k 73 73", "5": "12,1,-15,10,e4 ag 74 74 ao e4 cu 7b 3 3 oz oz p2 e4 6w",
"6": "13,1,-16,11,1k 72 cu pb lq e8 19s 1ks 1e6 1dz 16r 16r lj pb e6 70", "7": "12,0,-16,12,1df 1kv 1kv 2rr 2di c c o o 1c 1c 34 34 2o 2o 1s 1s", "8": "13,1,-16,11,6w e4 p2 lf lf le pq se pa 1dv 16r 16r 1dv 1hj se e4", "9": "13,1,-16,11,6o e0 lo 16u 16u 16v 16v pb e7 6z 6 li 1dw 1ks s8 dc", "!": "6,1,-15,4,6 7 7 7 6 6 6 6 6 6 6 0 6 e 6", "\"": "8,1,-16,6,1e 1j 1j 1e 1e i",
"#": "12,1,-16,11,w 2u 2u 2u 24 5o sf d4 bc 1ku 1ku mo mo m8 19c 19c", "$": "12,1,-20,10,1c 1c 1c 1c 1c 70 e6 mf fa fa m8 ds 1q z mb mb f7 se e4 34 w 1c 1c 1c w", "%": "15,1,-19,13,3 f e 1q 1ks 34c 2hk 4vk 52o 5i8 2u8 5c 72 c6 9u o6 1gu 18c sg 2dc 5j4 4qo 4qo", "&": "15,1,-16,13,5c rk 1gw 180 1gg o0 qu pb 333 4wo 4sw 38w 4s3 4tv 6bj 34e", "'": "4,1,-16,2,3 3 3 3 3 1", "(": "6,1,-17,4,1 3 7 6 6 4 c c c c c c 4 4 6 6 2 3 1",
")": "6,1,-17,4,c c e 6 7 3 3 3 3 3 3 3 3 2 6 6 c c", "*": "12,1,-16,10,3k 5o 64 3c sf sf 3c 60 64 3w", "+": "11,1,-12,9,o o g e7 e7 o o o o", ",": "7,1,-6,5,6 u v v v f 7 e s s", "-": "14,1,-9,12,1ke 35r 1kv", ".": "8,1,-5,6,u 1q 1r 1q u",
"/": "12,0,-17,12,3 7 6 c c o 1k 1c 2o 2o 5c 5c ao ao lc 1ds 2rk sg", ":": "8,1,-12,6,8 s 1q 1q s 0 0 u 1q 1r 1q u", ";": "7,1,-12,6,8 s 1q 1q s 0 c u 1q 1r 1q u e s 1k 1k", "<": "10,1,-13,8,2 7 u 1k 6o 5c 68 3c v 7", "=": "14,1,-11,12,35q 35r 2 0 1fm 35r 1ku", ">": "10,1,-13,9,3k cg 6o 1k u 7 e 1o 6o cg",
"?": "10,1,-16,9,3c e4 aq ar cj df 5q 1o 1k 34 34 w 0 34 34 1c", "@": "15,1,-15,13,ds 1iw 170 2g6 54u 5ga 5ci 5de 5di 5fa 5j0 2dv 2rq 1i4 e0", "A": "12,0,-16,12,2o 6o 6o 6o 6o 6w bc bc bc bc e4 sc p8 lo 1hq 333", "B": "13,1,-16,11,34 1ks ry ar ar ar 7b e6 e6 av ar 77 ar 77 se 1ks", "C": "13,1,-16,11,w e7 sf lr 1dz 16v 16r 16o 16o 16v 16v 16v li m6 e4 6w", "D": "14,1,-16,12,1k0 35k 35o 1e6 li li lj lf lf lf lj li li lq 35o 35k",
"E": "14,1,-15,12,35q 35r 16r eb fn fk s0 s0 s0 183 177 eb 16r 1kv 35q", "F": "13,1,-16,12,7w 35q 1j3 lf mr mr mo s0 s0 mo mo mo lc lc 340 340", "G": "14,1,-16,12,68 sc 1fg 170 2dq 2do 2dg 2dg 2e7 2e7 2di 2dq 172 1em se dy", "H": "14,1,-15,13,666 5z2 ss 170 170 170 1ks 1ks 170 170 170 170 170 65a 69r g", "I": "11,0,-16,10,71 e7 e7 1k 1k o 1k o o o 1k 1k o 1k an sf 77", "J": "12,0,-16,12,w 73 73 o o o o o o o 17c 2zc 2zc 2s0 1kg rk",
"K": "13,0,-16,13,1ho 69r 1i4 ew fk gw kg rk rk og mo ew m0 lk 1i4 333", "L": "13,1,-16,12,340 34w 328 lc lc lc lc lc lc lc lf lf lf oz 35r 35q", "M": "15,1,-15,13,5xr 2zj 2zi 2zi 2zi 2zi 14m 2pi 2pi 2pi 2ie 2jq 2jq 63r 60f", "N": "14,1,-16,12,8 30f 333 1hi qu qu qu o6 o6 mu fq ms m4 m6 1e6 34e", "O": "14,1,-16,12,1c s8 1ks 1e6 2rq 2di 2di 2df 2df 2df 2df 2di 16u 1e6 sc e0 6o", "P": "12,1,-15,11,1ko sc 7a 7b 77 lj e6 e4 ds ao ao ao ao qo 1j4",
"Q": "13,1,-16,12,2o s8 1ek 2rw 2do 2di 2di 2di 2di 2di 2di 2jq 1ks 1ko s8 du j u", "R": "14,0,-16,14,gw 6bc 320 170 170 ss t8 1ko 1kg 188 17c t4 t4 17j 65b cge", "S": "13,1,-15,11,72 se p2 1dy le ow e4 3i 7 sj 16r 16r 1dz 1i6 1ko", "T": "13,0,-16,13,35o 35q 4te 4sm 1mv 1r6 68 2o 2o 2o 2o 2o 2o 68 s8 s8", "U": "14,1,-16,12,1ek 33z 1em 170 170 170 170 170 170 170 170 170 170 lo rc ds", "V": "13,0,-16,14,2ta cjj 5z0 2e0 u0 180 180 180 19s o0 og o0 rk dc cg cg",
"W": "14,0,-15,14,cn3 53i 1qe 6c 1yc 2r0 2r0 164 10s 114 1fc 1fc 1fc 1fc m0", "X": "13,0,-15,13,666 1ek mo mo ds 68 68 68 68 ds q8 mw 1ek 667 667", "Y": "12,-1,-16,14,666 cn3 2zi m0 mo ds ds 68 68 5c 5c 5c 5c 68 1ks 1ks", "Z": "13,1,-16,11,1o 1ku 17i 17i 17g fs 34 34 68 ci cj oz 1dv 1kv 1kv 1kv", "[": "7,2,-17,4,f f c c c c c c c c c c c c c c c f 7", "\\": "12,1,-17,11,sg 16o 1ds lc ow ao 5c 5c 2o 2o 1c 1c o c c 6 7 3",
"]": "7,0,-17,5,e f 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 v e", "^": "9,0,-16,9,g 1k 3c 24 5o 5i ar ar", "_": "15,3,2,11,k 1kv 1j4", "`": "5,0,-17,5,g o e 3", "a": "12,1,-11,11,ds sc p8 p8 m4 sc 1hg 170 170 1en s7", "b": "12,-1,-15,13,5xc 2rk e8 e8 hc sc pa li le lf eb le li ri sc",
"c": "12,1,-11,10,70 72 b3 p3 lj lc lc le p3 e7 70 o", "d": "13,1,-15,12,3g 3g c c cs 1ks 1fg 2rw 2do 2do 2do 2do 2sc 1fi sf 5c", "e": "12,1,-11,10,3c e6 p2 lf lf sf ow lc oz cn 72 1c", "f": "10,0,-16,12,8 3i 73 5j 5j de 1kg cg 5c 5c 5c 5c 5c 5c e0 35k 180", "g": "13,1,-11,11,2v e7 pr lo lo lo s8 s8 16o 16o se 1e7 16r 16r 1j2 e0", "h": "14,0,-15,13,5xc 5xc 16o 16o 19s 1do 1ho 1dw 16s 16s 16s 16s 16s 1e7 68v 2kw",
"i": "13,1,-15,12,cg cg cg 3k 0 340 34w 2o 2o 2o 2o 2o 2o 3g 35r 2rm", "j": "9,0,-15,8,u u u e 4 3i 7 7 7 7 7 7 3 3 2 6b 6f 6m 70 3c", "k": "14,0,-15,13,5xc 5xc 16o 16o 172 18f 188 19c 1cw 1k0 1kg 1f4 1eg 2zj 69r r", "l": "12,0,-15,12,340 34w 2o 2o 2o 2o 2o 2o 2o 2o 2o 2o 2o dm 35r 32e", "m": "15,1,-11,13,bc 6bg 35o 2y6 2jw 2j0 2j2 2is 2xa 2y6 6bj 5ja", "n": "14,1,-11,13,5m8 5x4 330 1e4 170 170 ss 170 170 2rw 667 2zg",
"o": "13,1,-11,11,3c e4 pq 1dz 16v 16r 16r 16r 1dz r2 e4 1k", "p": "13,0,-10,12,324 r2 oz lf lf lf lf 77 au e4 mw lc lc 1hc 340", "q": "12,1,-11,11,6c se pq 172 16u 16u 16u 16u lq pq e6 6 6 6 v u", "r": "13,1,-11,11,1e6 1kv dz 6f 5e 5c 3k 5c 5c ds 1kg", "s": "11,1,-11,10,e4 e6 pa li s0 e4 6 lf lj se sc 74", "t": "11,0,-15,11,5c 5c 5c 5c 1ks 1ku cg 5c 5c 5c 5c dj 6f 72 3i 1k",
"u": "14,0,-11,14,5ko by4 2sc t8 170 170 ss 2e4 2f0 1ku 1kv p2", "v": "13,0,-11,13,1lj 69r 2zi m4 m0 m0 bc c0 ds 6o 68 2o", "w": "15,0,-11,15,826 pa7 o26 53g 1u0 31k 320 320 1fc 1fc 188", "x": "15,0,-11,14,656 clb 1fg mo ds 68 68 dc q8 1fi 69r 667", "y": "13,0,-11,13,pr 69r 1ek lo m0 bc c0 6o 68 68 2o 2f4 62o 69s 328 1ds", "z": "12,1,-11,10,7w se pa lo m0 1c 2q 5f cj qv sf 7i",
"{": "6,1,-16,4,1 3 6 6 4 6 6 6 e e 6 6 6 6 6 7 3", "|": "6,2,-16,2,3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3", "}": "6,1,-16,4,c c 6 6 7 6 6 6 3 7 6 6 6 7 7 e c", "~": "12,1,-9,10,cj dv qn lc", "’": "6,1,-16,4,2 f f 7 3 6 c", "‘": "6,1,-15,4,7 6 c e f f 4",
"“": "10,1,-16,8,1 37 2u 5i 6n 73 6v 1u", "”": "10,1,-16,9,1w dq dr 6n 2u 5i b0 8", "–": "13,1,-9,11,lr 1kv 1kv", "—": "25,1,-9,22,13bx3 2hwcf 2hwcf", "…": "23,1,-5,21,l5hj 17mof 18byn 17mkv l2ww", "×": "10,1,-12,8,1 6b 2u 1o s 1q 2v 5f",
"£": "14,1,-16,12,34 e4 pa 16v 173 173 16s e8 340 1j4 74 74 32b 2o3 2pz 326 1o", "°": "7,1,-16,5,c u r j u 4",
} },
};
})();
;
(function () {
'use strict';
const INK = { bone: '#ddd3bd', dim: '#958b78', line: '#4a4337', rust: '#b5301f', amber: '#e0b04a', good: '#7fae6a', bad: '#d03a28', off: '#3a342b' };
const EDGE = 14, BULL = ['w...........w', 'ww.........ww', '.ww.bbbbb.ww.', '..wbbbbbbbw..', 'dbbbbbbbbbbbd', '.dbb.bbb.bbd.', '...bbbbbbb...', '...bdbbbdb...', '....ddddd....', '....d.d.d....', '.....ddd.....'], HIDE = { w: INK.bone, b: INK.dim, d: '#5d5547' };
const PLAIN = { '\u2018': "'", '\u2019': '\u2019' }, clean = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\t/g, ' ');
const ease = (f) => { f = Math.max(0, Math.min(1, f)); return f * f * (3 - 2 * f); };
class HudLayer {
constructor(renderer, hud) {
this.R = renderer; this.hud = hud; this.INK = INK; this.u = 1; this.runs = new Map(); this.bars = 0; this.last = performance.now();
this.cv = document.createElement('canvas'); this.c = this.cv.getContext('2d');
this.face = new Image(); this.face.src = (window.G_EMBEDDED_ASSETS && window.G_EMBEDDED_ASSETS['assets/ui/health.png']) || 'assets/ui/health.png';
renderer.uiLayer = this;
}
update() { }
glyph(ch, size) { const T = G.TYPE[size], g = T.g; let q = g[ch] ?? g[PLAIN[ch]] ?? g['?']; if (typeof q === 'string') { const [adv, x, y, w, rows] = q.split(','); q = g[ch in g ? ch : '?'] = { adv: +adv, x: +x, y: +y, w: +w, rows: rows.split(' ').map((r) => parseInt(r, 36)) }; } return q; }
width(s, size = 12) { let w = 0; for (const ch of clean(s)) w += ch === ' ' ? G.TYPE[size].space : this.glyph(ch, size).adv; return w * this.u; }
type(s, x, y, { size = 12, col = INK.bone, align = 'left', edge = 'shadow' } = {}) {
s = clean(s); if (!s) return 0; const u = this.u, id = size + edge + col + '|' + s; let r = this.runs.get(id);
if (!r) {
if (this.runs.size > 240) this.runs.clear();
const w = this.width(s, size) / u, cv = document.createElement('canvas'), up = Math.round(size * 1.1); cv.width = w + 6; cv.height = Math.round(size * 1.6); const c = cv.getContext('2d');
const put = (dx, dy, k) => { c.fillStyle = k; let q = 2 + dx; for (const ch of s) { if (ch === ' ') { q += G.TYPE[size].space; continue; } const g = this.glyph(ch, size); g.rows.forEach((v, j) => { for (let i = 0; i < g.w; i++) if (Math.floor(v / 2 ** (g.w - 1 - i)) % 2) c.fillRect(q + g.x + i, up + g.y + j + dy, 1, 1); }); q += g.adv; } };
if (edge === 'outline') for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { if (a || b) put(a, b, '#000'); } else if (edge === 'shadow') put(1, 1, '#000');
put(0, 0, col); this.runs.set(id, r = { cv, w, up });
}
const X = Math.round(align === 'center' ? x - r.w * u / 2 : align === 'right' ? x - r.w * u : x); this.c.drawImage(r.cv, X - 2 * u, Math.round(y) - r.up * u, r.cv.width * u, r.cv.height * u); return r.w * u;
}
wrap(s, max, size = 12, even = false) {
const out = []; for (const para of clean(s).split('\n')) {
const go = (lim) => { const L = []; let l = ''; for (const w of para.split(' ')) { const t = l ? l + ' ' + w : w; if (l && this.width(t, size) > lim) { L.push(l); l = w; } else l = t; } L.push(l); return L; };
let L = go(max); if (even && L.length > 1) for (let m = max * 0.5; m < max; m += 4 * this.u) { const q = go(m); if (q.length === L.length) { L = q; break; } } out.push(...L);
} return out;
}
box(x, y, w, h, col) { this.c.fillStyle = col; this.c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
rule(x, y, w) { this.box(x, y, w, this.u, INK.dim); }
key(k, x, y) { const u = this.u, w = this.width(k) + 6 * u; this.box(x - u, y - 11 * u, w + 2 * u, 15 * u, '#000'); this.box(x, y - 10 * u, w, 13 * u, INK.bone); this.box(x + u, y - 9 * u, w - 2 * u, 11 * u, '#14110d'); this.type(k, x + 3 * u, y, { edge: 'none' }); return w; }
condition(x, y, hp, max, t) {
const c = this.c, u = this.u, f = max ? hp / max : 0, col = f > 0.6 ? INK.good : f > 0.3 ? INK.amber : INK.bad, W = 40, off = Math.floor(t * (26 + 30 * (1 - f)));
if (this.face.complete && this.face.naturalWidth) { this.box(x - u, y - u, 18 * u, 18 * u, '#000'); c.drawImage(this.face, x, y, 16 * u, 16 * u); }
const X = x + 20 * u, Y = y + 7 * u, a0 = c.globalAlpha; let y0 = 0;
for (let i = 0; i < W; i++) {
const p = (i + off) % 24, v = hp <= 0 ? 0 : p === 9 ? -2 : p === 11 ? 6 : p === 12 ? 2 : p === 13 ? -4 : p === 16 ? 2 : 0, a = Math.max(v, y0), b = Math.min(v, y0); y0 = v;
c.globalAlpha = a0; this.box(X + i * u, Y - (a - 1) * u, u, (a - b + 1) * u, '#000'); c.globalAlpha = a0 * (0.25 + 0.75 * i / W); this.box(X + i * u, Y - a * u, u, (a - b + 1) * u, col);
}
c.globalAlpha = a0; const w = Math.max(1, Math.floor(W / Math.max(1, max)) - 2); for (let i = 0; i < max; i++) { const q = X + i * (w + 2) * u; this.box(q, y + 14 * u, w * u, 3 * u, '#000'); this.box(q, y + 14 * u, w * u, 2 * u, i < hp ? col : INK.off); }
}
blood(W, H, k) {
const u = this.u, n = Math.round(Math.min(1, k) * 8); if (!n) return; const w = Math.ceil(W / u), h = Math.ceil(H / u), id = w + 'x' + h; if (this.bloodId !== id) { this.bloodId = id; this.bloods = []; }
if (!this.bloods[n]) {
const cv = this.bloods[n] = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'), rnd = (i, j) => { const q = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return q - Math.floor(q); }; c.fillStyle = 'rgba(96,8,5,.75)';
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = Math.max(Math.abs(x / w - 0.5), Math.abs(y / h - 0.5)) * 2, a = (e - (1.1 - 0.4 * n / 8)) * 2.4; if (a > 0 && rnd(x >> 1, y >> 1) < a) c.fillRect(x, y, 1, 1); }
}
this.c.drawImage(this.bloods[n], 0, 0, w * u, h * u);
}
drawInto(gl, fbo, W, H) {
const cv = this.cv, c = this.c, now = performance.now(), dt = Math.min(0.1, (now - this.last) / 1000); this.last = now; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.imageSmoothingEnabled = false; const u = this.u = Math.max(1, Math.round(H / 300)), done = () => this.blit(gl, fbo, W, H);
if (this.menu) { this.menu.paint(this, W, H, u); return done(); }
if (this.ending && this.ending.on) { this.ending.paint(this, W, H, u); return done(); }
if (this.scene) { const on = this.scene.on; this.scene.paint(this, W, H); if (on) return done(); }
if (this.title) { this.since = now; this.title.paint(this, W, H, u); return done(); }
const S = this.hud, f = (now - (this.since || -1e9)) / 700;
c.save(); this.play(S, W, H, u, dt); c.restore();
if (f < 1) { c.globalCompositeOperation = 'destination-in'; c.fillStyle = `rgba(0,0,0,${f})`; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; }
if (this.ending) this.ending.paint(this, W, H, u);
done();
}
play(S, W, H, u, dt) {
const c = this.c, E = EDGE * u, dead = S.now - S.at.death; if (dead < 60) { this.death(S, W, H, u, dead); return; }
{ const hurt = Math.max(0, 1 - (S.now - S.at.hurt) / 0.7), low = S.health === 1 ? 0.6 + 0.25 * Math.max(0, Math.sin(S.now * 5)) : 0; this.blood(W, H, Math.max(hurt, low)); }
const I = S.introT0 !== undefined && S.introPages ? S.introPages[Math.max(0, S.introPage)] : null; let foot = 0; this.bars = Math.max(0, Math.min(1, this.bars + (I ? dt : -dt) / 0.8));
if (this.bars > 0) {
const look = S.introLook, size = look && look.big ? 22 : 12, line = (size === 22 ? 24 : 14) * u, col = look && look.color ? `rgb(${look.color.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255)).join(',')})` : INK.bone;
const T = I && I.text ? this.wrap(I.text, W - 40 * u, size, true) : [], B = I && I.sub ? this.wrap(I.sub, W - 40 * u, 12, true) : [], need = Math.max(42 * u, T.length * line + B.length * 14 * u + 16 * u); this.tall = I ? Math.max(this.tall || 0, need) : this.tall || 42 * u;
const k = ease(this.bars), top = Math.round(27 * u * k); foot = Math.round(this.tall * k); this.box(0, 0, W, top, '#000'); this.box(0, H - foot, W, foot, '#000');
const a = S.introAlpha(); if (a > 0) { c.globalAlpha = a * k; let y = H - this.tall / 2 - (T.length * line + B.length * 14 * u) / 2 + (size === 22 ? 17 : 10) * u; for (const l of T) { this.type(l, W / 2, y, { size, col, align: 'center' }); y += line; } for (const l of B) { this.type(l, W / 2, y - (size === 22 ? 5 : 0) * u, { col: INK.dim, align: 'center' }); y += 14 * u; } c.globalAlpha = 1; }
} else this.tall = 0;
{ const x = Math.round(W / 2), y = Math.round(H / 2); this.box(x - u, y, 4 * u, 2 * u, 'rgba(0,0,0,.6)'); this.box(x, y - u, 2 * u, 4 * u, 'rgba(0,0,0,.6)'); this.box(x - u, y, 3 * u, u, INK.bone); this.box(x, y - u, u, 3 * u, INK.bone);
if (S.focus) for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const X = x + a * 6 * u, Y = y + b * 5 * u; this.box(X + u, Y + u, u, u, '#000'); this.box(X, Y, u, u, INK.bone); this.box(X - a * u, Y, u, u, INK.bone); this.box(X, Y - b * u, u, u, INK.bone); } }
const right = W / 2 + 0.24 * H, left = E, max = Math.min(right - left, 200 * u), mid = (w) => Math.round(Math.max(left + w / 2, Math.min(W / 2 - 12 * u, right - w / 2))); let y = H - foot - E, reach = W;
const say = (s, a) => { if (a <= 0.02) return; c.globalAlpha = Math.min(1, a); const L = this.wrap(s, Math.min(max, 170 * u), 12, true), w = Math.max(...L.map((l) => this.width(l))), x = mid(w); L.forEach((l, i) => this.type(l, x, y - (L.length - 1 - i) * 13 * u, { align: 'center', edge: 'outline' })); y -= L.length * 13 * u + 5 * u; reach = Math.min(reach, x - w / 2); c.globalAlpha = 1; };
if (S.focus) {
const F = S.focus, shut = F.type === 'door' && F.door.locked && F.door.tried, label = this.label(F.label), k = shut ? '' : G.keyName ? G.keyName('interact') : 'E', kw = k ? this.width(k) + 11 * u : 0, L = this.wrap(label, max - kw, 12, true), w = Math.max(...L.map((l) => this.width(l))), x = mid(w + kw) - Math.round((w + kw) / 2), y1 = y - (L.length - 1) * 13 * u;
if (k) this.key(k, x, y1); L.forEach((l, i) => this.type(l, x + kw, y1 + i * 13 * u, { col: shut ? INK.dim : INK.bone, edge: 'outline' })); y = y1 - 19 * u; reach = Math.min(reach, x);
}
if (S.over.k > 0.02 && S.over.text) say(S.over.text, S.over.k); if (S.msg.left > 0 && S.msg.text) say(S.msg.text, S.msg.left / 0.4);
const pw = G.svc('powers'); for (const a of pw ? pw.active : []) {
const w = 48 * u, x = mid(w), f = a.time > 0 ? Math.max(0, a.left / a.time) : 1, off = a.time > 0 && a.left < 3 && Math.floor(a.left * 4) % 2 === 0, col = off ? INK.bone : INK.amber;
this.type(String(a.def.name || '').slice(0, 28), x, y - 3 * u, { col, align: 'center', edge: 'outline' }); this.box(x - w / 2 - u, y, w + 2 * u, 3 * u, '#000'); this.box(x - w / 2, y + u, Math.round(w * f), u, col); reach = Math.min(reach, x - this.width(a.def.name || '') / 2); y -= 20 * u;
}
if (S.healthK > 0) { c.globalAlpha = S.healthK; this.condition(E, (reach < E + 66 * u ? Math.min(y + 13 * u, H - foot - E) : H - foot - E) - 14 * u - (reach < E + 66 * u ? 8 * u : 0), S.health, S.max, S.now); c.globalAlpha = 1; }
const top = 22 * u;
const clear = 1 - ease(this.bars);
if (S.roomK * clear > 0 && S.place.name) { c.globalAlpha = S.roomK * clear; const L = this.wrap(S.place.name, W * 0.52), w = Math.max(40 * u, ...L.map((l) => this.width(l))); let q = top; for (const l of L) { this.type(l, E, q); q += 13 * u; } this.box(E + u, q - 8 * u, w, u, '#000'); this.box(E, q - 9 * u, w, u, INK.dim); if (S.place.level) this.type(S.place.level, E, q + 3 * u, { col: INK.dim }); c.globalAlpha = 1; }
if (S.bullsK * clear > 0 && S.bulls > 0) {
c.globalAlpha = S.bullsK * clear; const s = S.bulls === 1 ? '1 bull left' : S.bulls + ' bulls left', t = S.now - S.at.kill, x = W - E, w = this.type(s, x, top, { align: 'right', col: t < 1.2 && Math.floor(t * 7) % 2 === 0 ? INK.bad : INK.bone });
const X = x - w - 17 * u, Y = top - 9 * u; for (const o of [u, 0]) BULL.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (HIDE[r[i]]) this.box(X + i * u + o, Y + j * u + o, u, u, o ? '#000' : HIDE[r[i]]); }); c.globalAlpha = 1;
}
}
label(s) { return String(s).replace(/^(\S+ )([A-Z])(?=[a-z]+(?!\S*')(\s|$))/, (m, a, b) => a + b.toLowerCase()); }
death(S, W, H, u, t) {
const c = this.c; this.blood(W, H, 1 - t / 1.5); c.globalAlpha = 0.88 * ease(t / 1.1); this.box(0, 0, W, H, '#040201'); const a = ease((t - 0.5) / 0.7); if (a <= 0) { c.globalAlpha = 1; return; }
c.globalAlpha = a; this.type('You are dead', W / 2, H / 2 - 2 * u, { size: 22, col: INK.rust, align: 'center' }); let y = H / 2 + 18 * u; for (const l of S.deathMsg ? this.wrap(S.deathMsg, W * 0.8, 12, true) : []) { this.type(l, W / 2, y, { col: INK.dim, align: 'center' }); y += 14 * u; } c.globalAlpha = 1;
}
blit(gl, fbo, W, H) {
if (!this.prog) {
const vs = `#version 300 es
        out vec2 uv; void main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); uv = vec2(p.x, 1.0 - p.y); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }   // one big triangle; the canvas's top row at the top`;
const fs = `#version 300 es
        precision mediump float; in vec2 uv; uniform sampler2D uT; out vec4 o; void main(){ o = texture(uT, uv); }`;
const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
this.prog = p; this.uT = gl.getUniformLocation(p, 'uT'); this.vao = gl.createVertexArray();
this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex);
for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
}
gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, W, H);
gl.useProgram(this.prog); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex);
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.cv); } catch (e) { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); return; }
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
gl.uniform1i(this.uT, 0);
const cull = gl.isEnabled(gl.CULL_FACE), blend = gl.isEnabled(gl.BLEND);
gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
gl.bindVertexArray(this.vao); gl.drawArrays(gl.TRIANGLES, 0, 3);
if (this.title && !this.menu) this.title.draw(gl, W, H);
if (!blend) gl.disable(gl.BLEND); if (cull) gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
}
}
G.HudLayer = HudLayer;
})();
;
(function () {
'use strict';
const M = G.math, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
G.carRoom = (type) => [Math.max(0.6, type.radius || 1.2), Math.min(2.2, type.height || 1.9)];
if (!G.Brain) return;
class CarAgent extends G.NavAgent {
fit() { const t = G.data.npcTypes[this.a.def.type] || {}, W = G.svc('world'); return this.nav().fits(...G.carRoom(t), (x, y, z) => W.isIndoors(x, y + 0.5, z)); }
goTo(x, y, z) {
const nav = this.nav(), b = this.a.body, F = this.fit(), s = nav.nearestFit(F, b.x, b.y, b.z, 5); if (s < 0) { this.path = null; return false; }
const t = nav.nearestFit(F, x, y, z, 25, F.part[s]); if (t < 0) { this.path = null; return false; } const T = nav.pos(t); this.short = Math.hypot(T[0] - x, T[2] - z) > 2;
if (t === s) { this.path = null; return true; } const raw = nav.findPath(s, t, { avoidWater: true, fit: F }); if (!raw) { this.path = null; return false; }
this.path = nav.smooth(raw, F); this.i = this.path.length > 1 ? 1 : 0; this.goal = [x, y, z]; G.events.emit('npc:path', { actor: this.a, path: this.path }); return true;
}
clear(x, y, z, short = 2) {
const nav = this.nav(), F = this.fit(), b = this.a.body, ph = G.svc('physics'), L = Math.hypot(x - b.x, z - b.z); let h = b.y;
for (let s = 0.3; s < L - short; s += 0.3) { const u = b.x + (x - b.x) * s / L, v = b.z + (z - b.z) * s / L, g = ph.groundAt(u, v, h, 1.2, 0.1); if (Number.isFinite(g)) h = g; if (nav.nearestFit(F, u, h, v, nav.cs * 0.75) < 0) return false; } return true;
}
atEnd(x, y, z) { const nav = this.nav(), F = this.fit(), b = this.a.body, s = nav.nearestFit(F, b.x, b.y, b.z, 5), t = s < 0 ? -1 : nav.nearestFit(F, x, y, z, 25, F.part[s]); if (t < 0) return true; const T = nav.pos(t); return Math.hypot(T[0] - b.x, T[2] - b.z) < 2; }
update(dt, speed) {
const a = this.a, b = a.body, nav = this.nav(); if (!this.path) { a.wish[0] = a.wish[1] = 0; return; } speed *= G.power('npcSpeed');
let d, dx, dz; for (;;) { const [tx, , tz] = nav.pos(this.path[this.i]); dx = tx - b.x; dz = tz - b.z; d = Math.hypot(dx, dz); const last = this.i === this.path.length - 1; if (d > (last ? 0.9 : 1.8)) break; if (!last && d > 0.5 && !this.clear(...nav.pos(this.path[this.i + 1]), 0)) break;
if (last) { this.stop(); G.events.emit('npc:arrived', a); return; } this.i++; }
if (this.i === this.path.length - 1) speed *= clamp(d / 3, 0.3, 1); a.wish[0] = dx / d * speed; a.wish[1] = dz / d * speed;
if (!this.chk) this.chk = [b.x, b.z]; if ((this.stuckT += dt) > 1.6) { if (Math.hypot(b.x - this.chk[0], b.z - this.chk[1]) < 0.5) { a.car.unstick = 0.9; if (++this.fails > 3) { this.fails = 0; this.stop(); } } else this.fails = 0; this.stuckT = 0; this.chk = [b.x, b.z]; }
}
}
class CarBrain extends G.Brain {
constructor(a, spec) { super(a, spec); this.agent = new CarAgent(a, {}); this.agent.fails = 0; a.car = new Car(a); this.phase = null; this.agent.fit(); }
begin(task) {
if (task !== 'wander') { super.begin(task === 'poi' ? 'rest' : task); return; }
const nav = G.svc('nav'), F = this.agent.fit(), b = this.a.body, s = nav.nearestFit(F, b.x, b.y, b.z, 5), R = this.spec.homeRadius, r = R || this.spec.wanderRadius || 20, c = R ? this.home : [b.x, b.y, b.z]; this.task = task; this.a.restAnim = null;
if (s >= 0) for (let k = 0; k < 14; k++) { const an = Math.random() * 6.283, q = r * Math.sqrt(0.1 + Math.random() * 0.9), t = nav.nearestFit(F, c[0] + Math.cos(an) * q, c[1], c[2] + Math.sin(an) * q, 5, F.part[s]); if (t >= 0 && t !== s && this.agent.goToNode(t) && !this.agent.done) { this.state = 'moving'; return; } }
this.state = 'idle'; this.t = 2;
}
endHunt() { super.endHunt(); this.phase = null; if (this.a.car) this.a.car.order = null; }
hunt(dt) {
const h = this.spec.hunt, r = Object.assign({ from: 10, speed: 13, time: 1.1, back: 0.8, backSpeed: 5, rest: 0.6 }, h.ram), a = this.a, b = a.body, car = a.car, p = this.playerTarget(); if (!p) { this.endHunt(); return; }
const pb = p.body, dx = pb.x - b.x, dz = pb.z - b.z, d = Math.hypot(dx, dz), dy = Math.abs(pb.y - b.y), aim = Math.atan2(dz, dx), off = Math.abs(M.wrapAngle(aim - car.heading)), slow = G.power('npcSpeed'); this.atkCool = (this.atkCool || 0) - dt;
const seen = d <= h.loseRange && ((this.sightT = (this.sightT || 0) - dt) > 0 ? this.lastSeen : (this.sightT = 0.25, this.lastSeen = !h.needsSight || this.canSee(pb)));
if (seen || this.enraged) { this.lastKnown = [pb.x, pb.y, pb.z]; this.lostT = 0; } else this.lostT = (this.lostT || 0) + dt; if (!this.lastKnown) this.lastKnown = [pb.x, pb.y, pb.z];
if (this.lostT > (h.loseTime ?? 5) && !this.phase) { this.endHunt(); return; }
if (this.phase) {
this.agent.stop(); this.agent.chk = null; this.agent.stuckT = 0; this.phT += dt;
if (this.phase === 'back') { car.order = { aim, v: -r.backSpeed * slow, turn: 1.6 }; if (this.phT > r.back || (this.phT > 0.25 && car.bumped)) this.go('rev'); }
else if (this.phase === 'rev') { car.order = { aim, v: 0, turn: 1.4, rev: true }; if (this.phT > 0.35) { this.go('ram'); this.hitYet = false; G.events.emit('npc:attack', { actor: a }); G.events.emit('npc:anim', { actor: a, anim: 'attack' }); } }
else {
car.order = { aim: off < 1.2 ? aim : car.heading, v: r.speed * slow, turn: 0.55, hard: true };
if (!this.hitYet && car.v > 2.5 && dy < 1.6 && car.inside(pb.x, pb.z, pb.r + 0.25)) { this.hitYet = true; p.hurt(a.def.damage || 1, 'npc:' + a.def.type); car.v *= 0.45; this.go(null); this.atkCool = r.rest; }
else if (this.phT > r.time || (this.phT > 0.2 && car.bumped) || (this.phT > 0.35 && off > 1.8)) { if (car.bumped && !this.hitYet) { this.detour = 3; car.unstick = 0.9; car.straight = true; }
this.go(null); this.atkCool = r.rest; }
}
return;
}
car.order = null;
if ((this.runT = (this.runT || 0) - dt, this.detour = (this.detour || 0) - dt, this.runT) <= 0) { this.runT = 0.2; this.run = d < r.from && ((!(this.detour > 0) && this.agent.clear(pb.x, pb.y, pb.z)) || this.agent.atEnd(pb.x, pb.y, pb.z)); }
if (seen && this.run && d < r.from && dy < 3 && !(car.unstick > 0)) {
if (off < 0.45 && this.atkCool <= 0) { this.go('back'); return; }
if (d < 7 && off > 0.45) { this.agent.stop(); car.order = { aim, v: Math.sin(car.t * 0.9) > 0 ? -3 * slow : 2.4 * slow, turn: 1.7 }; return; }
if (d < 7) { this.agent.stop(); car.order = { aim, v: 0, turn: 1.2, rev: true }; return; }
}
if (h.relentless && this.prowling(dt, pb, seen)) { this.chaseTo(dt, h, this.prowl, h.chaseSpeed * 0.7); return; }
this.chaseTo(dt, h, seen ? [pb.x, pb.y, pb.z] : this.lastKnown, h.chaseSpeed);
}
prowling(dt, pb, seen) {
if (seen && !this.prowl && !this.agent.short) { this.idleT = 0; return false; } const b = this.a.body;
if (this.prowl) { if ((this.prowlT -= dt) > 0 && Math.hypot(this.prowl[0] - b.x, this.prowl[2] - b.z) > 2.5 && Math.hypot(pb.x - this.from[0], pb.z - this.from[1]) < 8) return true; this.prowl = null; this.idleT = -Math.random() * 2; }
this.idleT = Math.abs(this.a.car.v) < 0.4 ? (this.idleT || 0) + dt : Math.min(this.idleT || 0, 0); if (this.idleT < 2.5) return false; this.idleT = 0;
const nav = this.agent.nav(), F = this.agent.fit(), s = nav.nearestFit(F, b.x, b.y, b.z, 5); if (s < 0) return false;
for (let k = 0; k < 16; k++) { const an = Math.random() * 6.283, q = 8 + Math.random() * 16, n = nav.nearestFit(F, pb.x + Math.cos(an) * q, b.y, pb.z + Math.sin(an) * q, 5, F.part[s]); if (n < 0) continue; const p = nav.pos(n); if (Math.hypot(p[0] - b.x, p[2] - b.z) < 7) continue; this.prowl = p; this.from = [pb.x, pb.z]; this.prowlT = 14; this.repath = 0; return true; }
return false;
}
go(ph) { this.phase = ph; this.phT = 0; this.a.car.bumped = false; if (!ph) this.a.car.order = null; }
}
class Car {
constructor(a) { this.a = a; a.body.climbs = true; this.heading = a.yaw || 0; this.v = 0; this.t = Math.random() * 9; this.lift = 0; this.roll = 0; this.unstick = 0; this.order = null; this.bumped = false; this.revs = 1; const T = G.data.npcTypes[a.def.type] || {}; this.box = T.box || [2.4, 1]; }
inside(x, z, more = 0) { const b = this.a.body, c = Math.cos(this.heading), s = Math.sin(this.heading), dx = x - b.x, dz = z - b.z; return Math.abs(dx * c + dz * s) < this.box[0] + more && Math.abs(-dx * s + dz * c) < this.box[1] + more; }
update(dt, sys) {
if (dt <= 0) return; const a = this.a, b = a.body, o = !a.dead && this.order; this.t += dt; let want = 0, aim = this.heading, turn = 1.9, rate = 7;
if (a.dead) rate = 9;
else if (this.unstick > 0) { this.unstick -= dt; want = this.straight ? -3.5 : -2.5; aim = this.straight ? this.heading : this.heading + Math.sin(this.t * 0.7) * 0.8; if (this.unstick <= 0) this.straight = false; }
else if (o) { want = o.v; aim = o.aim; turn = o.turn; rate = o.hard ? 22 : 12; }
else { const sp = Math.hypot(a.wish[0], a.wish[1]); if (sp > 0.05) { aim = Math.atan2(a.wish[1], a.wish[0]); want = sp * clamp(Math.cos(M.wrapAngle(aim - this.heading)) * 1.25, 0.16, 1); } }
const diff = M.wrapAngle(aim - this.heading), grip = clamp(0.4 + Math.abs(this.v) / 3, 0.4, 1); if (!a.dead) this.heading = M.wrapAngle(this.heading + clamp(diff, -turn * grip * dt, turn * grip * dt)); a.yaw = this.heading;
this.v += clamp(want - this.v, -rate * dt * (Math.sign(want) !== Math.sign(this.v) ? 1.6 : 1), rate * dt * (Math.sign(want) !== Math.sign(this.v) ? 1.6 : 1));
const x0 = b.x, z0 = b.z, y0 = b.y, dx = Math.cos(this.heading) * this.v * dt, dz = Math.sin(this.heading) * this.v * dt, nav = G.svc('nav'), F = a.brain.agent.fit(), ok = (x, z) => nav.nearestFit(F, x, b.y, z, 0.75) >= 0;
let go = Math.abs(this.v) > 0.02; if (go && !ok(b.x + dx * 2, b.z + dz * 2) && ok(b.x, b.z)) go = false; sys.ph.move(b, go ? dx : 0, go ? dz : 0, dt);
const moved = Math.hypot(b.x - x0, b.z - z0), meant = Math.hypot(dx, dz); if (meant > 0.004 && moved < meant * 0.35) {
this.bumped = true; this.v *= 0.2; this.scrape = 0.35;
}
if ((this.scrape = (this.scrape || 0) - dt) > 0 && !a.dead) {
{ const ax = Math.cos(aim), az = Math.sin(aim), k = Math.sign(-Math.sin(this.heading) * ax + Math.cos(this.heading) * az) || 1; for (const q of [k, -k]) { const u = b.x, w = b.z; sys.ph.move(b, -Math.sin(this.heading) * q * 1.6 * dt, Math.cos(this.heading) * q * 1.6 * dt, 0); if (Math.hypot(b.x - u, b.z - w) > 0.4 * dt) break; } }
}
this.roll += moved * 2.3; const s = clamp(moved / dt / 6, 0, 1); this.lift = a.dead ? Math.max(-0.14, this.lift - dt * 0.4) : Math.sin(this.roll) * (0.02 + 0.045 * s) * Math.min(1, s * 6) + Math.sin(this.roll * 0.43 + 1) * 0.03 * s + (o && o.rev ? Math.sin(this.t * 46) * 0.028 : Math.sin(this.t * 38) * 0.006);
this.revs = a.dead ? 0.4 : o && o.rev ? 1.7 : 1 + 0.75 * clamp(Math.abs(this.v) / 11, 0, 1); a.anim = 'idle'; a.animT += dt; this.shove(sys);
}
stage(dt, x, z, heading, v) {
const a = this.a, s = clamp(v / 6, 0, 1); a.body.x = x; a.body.z = z; a.body.vy = 0; a.yaw = this.heading = heading; this.v = v; this.t += dt; this.roll += v * dt * 2.3; this.rock = Math.max(0, (this.rock || 0) - dt * 1.6);
this.lift = Math.sin(this.roll) * (0.02 + 0.045 * s) * Math.min(1, s * 6) + Math.sin(this.roll * 0.43 + 1) * 0.03 * s + Math.sin(this.t * 38) * 0.006 + Math.sin(this.t * 13) * 0.05 * this.rock;
this.revs = 1 + 0.75 * clamp(v / 11, 0, 1); a.anim = 'idle'; a.animT += dt;
}
shove(sys) {
const p = G.svc('player'), b = this.a.body; if (!p || p.noclip || p.dead) return; const q = p.body; if (q.y > b.y + b.h - 0.1 || q.y + q.h < b.y) return; const c = Math.cos(this.heading), s = Math.sin(this.heading), dx = q.x - b.x, dz = q.z - b.z, u = dx * c + dz * s, w = -dx * s + dz * c, U = this.box[0] + q.r, W = this.box[1] + q.r; if (Math.abs(u) >= U || Math.abs(w) >= W) return;
let mu = 0, mw = 0; if (U - Math.abs(u) < W - Math.abs(w)) mu = (U - Math.abs(u) + 0.01) * (u < 0 ? -1 : 1); else mw = (W - Math.abs(w) + 0.01) * (w < 0 ? -1 : 1); const L = Math.hypot(mu, mw), k = Math.min(1, 0.4 / L); mu *= k; mw *= k;
sys.ph.move(q, mu * c - mw * s, mu * s + mw * c, 0);
}
}
G.headlights = function (list, assets, cam, out) {
const R = G.svc('renderer'); if (!R) return; const on = [];
for (const a of list) { const H = a.car && !a.dead && a.visible && a.brain && (a.brain.state === 'hunt' || a.car.lit) && (G.data.npcTypes[a.def.type] || {}).headlights; if (H) on.push([Math.hypot(a.body.x - cam.pos[0], a.body.z - cam.pos[2]), a, H]); }
const lights = []; on.sort((p, q) => p[0] - q[0]);
for (const [, a, H] of on) {
const b = a.body, h = a.car.heading, c = Math.cos(h), s = Math.sin(h), y = b.y + a.car.lift, L = assets.sprites.get(a.sprite);
if (lights.length < 4) for (const k of [-1, 1]) { const g = h + k * 0.05; lights.push({ pos: [b.x + c * H.forward - s * H.side * k, y + H.up, b.z + s * H.forward + c * H.side * k], dir: [Math.cos(g) * 0.98, -0.2, Math.sin(g) * 0.98], radius: H.reach, color: H.color, beam: true }); }
const V = L && H.views && H.views[a.view]; if (!V) continue; const size = L.info.size * a.scale * (L.info.dirScale ? L.info.dirScale[a.view] ?? 1 : 1);
const dx = b.x - cam.pos[0], dz = b.z - cam.pos[2], d = Math.hypot(dx, dz) || 1, near = Math.min(0.4, d * 0.3);
for (const [u, v] of V) { const w = (u / 64 - 0.5) * size, g = 0.85 + Math.min(0.6, d * 0.025); out.push({ x: b.x - dz / d * w - dx / d * near, y: y + (1 - v / 64) * size - size * (1.5 / 64) - g / 2, z: b.z + dx / d * w - dz / d * near, name: 'headlight', dir: 0, frame: 0, scale: g, light: 1, emissive: 1.49 }); }
}
R.lightSources = R.lightSources || {}; if (lights.length) R.lightSources = Object.assign({ cars: lights }, R.lightSources, { cars: lights }); else delete R.lightSources.cars;
};
G.CarBrain = CarBrain; G.Car = Car;
})();
;
(function () {
'use strict';
const M = G.math, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const EDGE = 0.75;
class SwimBrain extends G.Brain {
constructor(a, spec) {
super(a, Object.assign({ weights: { wander: 1 } }, spec)); this.state = 'swimming'; a.swim = this; const b = a.body, ph = G.svc('physics'); let best = null, bd = Infinity;
for (const w of ph.water) { const d = Math.hypot(b.x - clamp(b.x, w.x0, w.x1), b.z - clamp(b.z, w.z0, w.z1)); if (d < bd) { bd = d; best = w; } }
this.pool = best; if (!best) { console.warn(`${a.name}: there's no pool to swim in`); return; }
const ex = Math.min(EDGE, (best.x1 - best.x0) / 2 - 0.05), ez = Math.min(EDGE, (best.z1 - best.z0) / 2 - 0.05); this.box = [best.x0 + ex, best.z0 + ez, best.x1 - ex, best.z1 - ez];
const P = ((G.data.site || {}).pools || []).find((p) => Math.abs(p.rect[0] - best.x0) < 0.01 && Math.abs(p.rect[1] - best.z0) < 0.01), S = P ? G.siteParts.poolSteps(P).map((s) => s.rect) : [];
this.shallow = S.length ? [Math.min(...S.map((r) => r[0])) - 0.5, Math.min(...S.map((r) => r[1])) - 0.5, Math.max(...S.map((r) => r[2])) + 0.5, Math.max(...S.map((r) => r[3])) + 0.5] : null;
this.keepIn(b); this.time = Math.random() * 9; this.v = 0; this.pick(); a.yaw = Math.atan2(this.to[1] - b.z, this.to[0] - b.x); this.place(b);
}
inShallow(x, z) { const s = this.shallow; return !!s && x > s[0] && x < s[2] && z > s[1] && z < s[3]; }
keepIn(b) {
const [x0, z0, x1, z1] = this.box, s = this.shallow; b.x = clamp(b.x, x0, x1); b.z = clamp(b.z, z0, z1); if (!this.inShallow(b.x, b.z)) return;
const out = [[s[0], b.z], [s[2], b.z], [b.x, s[1]], [b.x, s[3]]].filter(([x, z]) => x >= x0 && x <= x1 && z >= z0 && z <= z1).sort((p, q) => Math.hypot(p[0] - b.x, p[1] - b.z) - Math.hypot(q[0] - b.x, q[1] - b.z))[0]; if (out) { b.x = out[0]; b.z = out[1]; }
}
pick() {
const [x0, z0, x1, z1] = this.box, b = this.a.body, far = Math.min(3, Math.hypot(x1 - x0, z1 - z0) * 0.35); this.to = [(x0 + x1) / 2, (z0 + z1) / 2]; this.left = 14;
for (let k = 0; k < 40; k++) {
const x = x0 + Math.random() * (x1 - x0), z = z0 + Math.random() * (z1 - z0); if (Math.hypot(x - b.x, z - b.z) < far) continue; let ok = true;
for (let i = 1; i <= 16 && ok; i++) ok = !this.inShallow(b.x + (x - b.x) * i / 16, b.z + (z - b.z) * i / 16); if (ok) { this.to = [x, z]; return; }
}
}
place(b) { const deep = this.spec.depth ?? b.h * 0.66; b.y = this.pool.level - deep + Math.sin(this.time * 1.7) * 0.035 + Math.sin(this.time * 0.9) * 0.02; b.vy = 0; b.inWater = true; b.grounded = false; }
update() { }
hear() { } follow() { } startHunt() { }
swim(dt) {
const a = this.a, b = a.body; a.wish[0] = a.wish[1] = 0; if (!this.pool || !(dt > 0)) return; this.time += dt;
let dx = this.to[0] - b.x, dz = this.to[1] - b.z, d = Math.hypot(dx, dz); if (d < 0.7 || (this.left -= dt) <= 0) { this.pick(); dx = this.to[0] - b.x; dz = this.to[1] - b.z; d = Math.hypot(dx, dz) || 1; }
for (const o of G.svc('actors').list) if (o !== a && o.swim) { const ox = b.x - o.body.x, oz = b.z - o.body.z, l = Math.hypot(ox, oz); if (l > 1e-3 && l < 1.4) { dx += ox / l * (1.4 - l) * d * 1.5; dz += oz / l * (1.4 - l) * d * 1.5; } }
const off = M.wrapAngle(Math.atan2(dz, dx) - a.yaw); a.yaw = M.wrapAngle(a.yaw + clamp(off * 1.6, -1.3, 1.3) * dt);
const L = G.svc('actors').assets.sprites.get(a.sprite), c = L && L.clips.idle, len = c ? (c.dirs[0] || []).length / c.fps : 1, push = 0.72 + 0.5 * Math.max(0, Math.sin((a.animT % len) / len * Math.PI * 2 - Math.PI * 0.6));
const want = a.speed * push * (0.35 + 0.65 * Math.max(0, Math.cos(off))) * G.power('npcSpeed'); this.v += (want - this.v) * Math.min(1, dt * 3);
b.x += Math.cos(a.yaw) * this.v * dt; b.z += Math.sin(a.yaw) * this.v * dt; this.keepIn(b); this.place(b); a.anim = 'idle'; a.animT += dt;
}
}
G.SwimBrain = SwimBrain;
})();
;
(function () {
'use strict';
const M = G.math, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), FADE = 0.35, STEP = 0.9;
function route(P) {
const out = [], at = (i) => P[clamp(i, 0, P.length - 1)];
for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 24; k++) {
const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], t = k / 24;
out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)));
}
out.push(P[P.length - 1].slice()); const s = [0]; for (let i = 1; i < out.length; i++) s.push(s[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
return { p: out, s, len: s[s.length - 1] };
}
function along(R, s) {
s = clamp(s, 0, R.len); let i = 1; while (i < R.s.length - 1 && R.s[i] < s) i++;
const f = (s - R.s[i - 1]) / Math.max(1e-6, R.s[i] - R.s[i - 1]), a = R.p[i - 1], b = R.p[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}
class SceneSystem {
constructor(enter) {
this.enter = enter; this.list = G.data.scenes || []; this.on = null; this.wait = new Map(); this.played = new Set();
G.services.register('scenes', this);
G.data.npcsLater = this.list.flatMap((S) => Object.values(S.cast || {}).map((c) => c.npc));
for (const type of G.data.npcsLater) { const t = G.data.npcTypes[type]; if (t && t.brain && t.brain.drives) G.svc('nav').fits(...G.carRoom(t), (x, y, z) => G.svc('world').isIndoors(x, y + 0.5, z)); }
G.events.on('npc:died', ({ actor }) => {
const type = actor.def && actor.def.type, A = G.svc('actors').list;
for (const S of this.list) if (S.after && S.after === type && !this.wait.has(S.id) && !A.some((a) => a !== actor && a.def && a.def.type === type && !a.dead)) this.wait.set(S.id, S.delay || 0);
});
}
update(dt) {
if (!this.on) {
const p = G.svc('player');
for (const [id, t] of this.wait) { this.wait.set(id, t - dt); if (t - dt <= 0 && !p.dead) { this.wait.delete(id); this.play(id); break; } }
if (!this.on) return false;
}
this.run(dt); if (this.on.t >= this.on.stop) this.end(); return !!this.on;
}
play(id) {
const S = this.list.find((s) => s.id === id); if (!S || this.on || this.played.has(id)) return false; this.played.add(id);
const p = G.svc('player'), R = G.svc('renderer'), A = G.svc('audio'), ph = G.svc('physics');
const o = this.on = { S, t: 0, stop: Infinity, who: {}, hid: [], shot: 0, shotT: 0, eye: p.cam, fog: R.env.fogRange, bright: R.env.bright, drunk: R.drunk };
o.cam = { pos: [0, 0, 0], fwd: [0, 0, -1], yaw: 0, pitch: 0, fov: p.cam.fov }; p.cam = o.cam;
if (S.fog) R.env.fogRange = S.fog; if (S.bright) R.env.bright = S.bright; R.drunk = 0; R.overlay = []; document.body.classList.add('scene'); if (R.uiLayer) R.uiLayer.scene = this;
for (const a of [...A.voices.keys()]) A.hush(a); for (const q of G.tvs.sets) if (q.el) q.el.pause();
for (const [k, c] of Object.entries(S.cast || {})) {
const w = o.who[k] = { c, done: false }; if (!c.drives) continue;
w.R = route(c.drives); w.s = 0; w.v = c.speed || 8; const q = along(w.R, 0), n = along(w.R, 0.5), y = ph.groundAt(q[0], q[1], 1, 3, 0.1);
w.a = this.cast(c.npc, k, [q[0], Number.isFinite(y) ? y : 0, q[1]], Math.atan2(n[1] - q[1], n[0] - q[0])); w.a.car.lit = true;
for (const a of G.svc('actors').list) if (a !== w.a && a.kind !== 'player' && a.visible && w.R.p.some((r) => Math.hypot(r[0] - a.body.x, r[1] - a.body.z) < 3)) { a.visible = false; o.hid.push(a); }
}
this.cut(); return true;
}
cast(type, id, pos, yaw) { const t = G.data.npcTypes[type]; return this.enter(Object.assign({}, t, { id: 'scene_' + id, type, pos, yaw, speed: Array.isArray(t.speed) ? t.speed[0] : t.speed })); }
run(dt) {
const o = this.on, S = o.S, ph = G.svc('physics'), sys = G.svc('actors'); o.t += dt; o.shotT += dt;
for (const [k, w] of Object.entries(o.who)) {
if (w.R) {
const left = w.R.len - w.s; w.v = Math.min(w.c.speed || 8, Math.sqrt(2 * (w.c.brake || 2.5) * left)); w.s = Math.min(w.R.len, w.s + w.v * dt); if (left < 0.02) { w.s = w.R.len; w.v = 0; if (!w.done) { w.done = true; w.at = o.t; } }
const q = along(w.R, w.s), n = along(w.R, w.s + 1.4), m = along(w.R, w.s - 1.4), b = w.a.body, y = (p) => { const g = ph.groundAt(p[0], p[1], b.y, 1.2, 0.1); return Number.isFinite(g) ? g : b.y; };
b.y += ((y(n) + y(m) + y(q)) / 3 - b.y) * Math.min(1, dt * 8); w.a.car.stage(dt, q[0], q[1], Math.atan2(n[1] - m[1], n[0] - m[0]), w.v);
} else if (w.c.exits) {
const T = o.who[w.c.exits]; if (!T || !T.done || o.t < T.at + (w.c.after || 0)) continue; const b = T.a.body, h = T.a.car.heading, f = [Math.cos(h), Math.sin(h)], k2 = w.c.side === 'right' ? -1 : 1, l = [f[1] * k2, -f[0] * k2];
if (!w.a) {
w.t = 0; w.a = this.cast(w.c.npc, k, [b.x, b.y, b.z], h); w.door = Math.max(1.7, T.a.car.box[1] + 0.85); T.a.car.rock = 1;
const A = G.svc('audio'); A.play(A.global.door_open, [b.x, b.y + 1, b.z], { volume: 0.9, pitch: 0.7, range: 30 });
}
const a = w.a, wb = a.body, e = clamp(w.t / STEP, 0, 1), out = w.t < STEP; w.t += dt; let dx, dz;
if (out) { const s = 0.35 + (w.door - 0.35) * e * e * (3 - 2 * e); dx = b.x + l[0] * s - f[0] * 0.35 - wb.x; dz = b.z + l[1] * s - f[1] * 0.35 - wb.z; } else { dx = f[0] * 1.5 * dt; dz = f[1] * 1.5 * dt; }
wb.x += dx; wb.z += dz; { const g = ph.groundAt(wb.x, wb.z, wb.y, 0.6, 0.1); if (Number.isFinite(g)) wb.y = g; }
const want = out ? Math.atan2(l[1], l[0]) : h; a.yaw = w.t <= dt ? want : a.yaw + M.wrapAngle(want - a.yaw) * Math.min(1, dt * 8);
const sp = Math.hypot(dx, dz) / Math.max(1e-4, dt); a.anim = 'walk'; a.animT += dt * 1.3; if (w.t > dt) sys._steps(a, 1.5, Math.min(2, sp), dt);
if (!out && !w.done) { w.done = true; w.at = o.t; const A = G.svc('audio'); A.play(A.global.door_close, [b.x, b.y + 1, b.z], { volume: 1, pitch: 0.65, range: 30 }); T.a.car.rock = 0.7; }
}
}
const E = S.end || {}, last = o.who[E.after]; if (o.stop === Infinity && (last ? last.done : o.t > (E.delay || 5))) o.stop = last ? last.at + (E.delay || 0) : o.t;
if (o.t > 60) o.stop = o.t;
const sh = S.shots[o.shot], u = sh.until; if (u && o.shot < S.shots.length - 1 && (u.who ? o.who[u.who].s >= u.gone : o.shotT >= u.time)) { o.shot++; o.shotT = 0; this.cut(); } else this.aim(dt);
}
cut() { this.aim(0); const sp = G.svc('audio').space; if (sp) for (const v of sp.live) { v.dist = undefined; v.rush = 0; v.next = 0; } }
aim(dt) {
const o = this.on, sh = o.S.shots[o.shot], c = o.cam, ph = G.svc('physics'), who = (k) => o.who[k] && o.who[k].a, ease = (now, to, k) => (dt ? now + (to - now) * (1 - Math.exp(-dt * k)) : to);
if (sh.behind) {
const a = who(sh.behind), h = o.head = dt && o.head !== undefined ? o.head + M.wrapAngle(a.yaw - o.head) * (1 - Math.exp(-dt * 2.2)) : a.yaw, [f, u, r] = sh.off, C = Math.cos(h), Z = Math.sin(h);
c.pos = [a.body.x + C * f - Z * r, ease(c.pos[1], a.body.y + u, 4), a.body.z + Z * f + C * r]; const g = ph.groundAt(c.pos[0], c.pos[2], c.pos[1] + 1, 3, 0.1); if (Number.isFinite(g)) c.pos[1] = Math.max(c.pos[1], g + 0.4);
} else { const d = sh.drift || [0, 0, 0]; c.pos = sh.at.map((v, i) => v + d[i] * o.shotT); }
const t = Array.isArray(sh.look) ? sh.look : (() => { const a = who(sh.look), b = a.body, n = sh.ahead || 0; return [b.x + Math.cos(a.yaw) * n, b.y + (sh.up ?? 1), b.z + Math.sin(a.yaw) * n]; })();
o.look = o.look && dt ? o.look.map((v, i) => ease(v, t[i], 9)) : t.slice(); const d = o.look.map((v, i) => v - c.pos[i]), L = Math.hypot(...d) || 1;
c.fwd = d.map((v) => v / L); c.yaw = Math.atan2(c.fwd[0], -c.fwd[2]); c.pitch = Math.asin(c.fwd[1]); c.fov = (sh.fov || 60) * Math.PI / 180;
}
end() {
const o = this.on, R = G.svc('renderer'); this.on = null; this.gone = performance.now(); G.svc('player').cam = o.eye; R.env.fogRange = o.fog; R.env.bright = o.bright; R.drunk = o.drunk; document.body.classList.remove('scene');
for (const a of o.hid) a.visible = true;
for (const w of Object.values(o.who)) if (w.a) { if (w.a.car) { w.a.car.lit = false; w.a.car.rock = 0; } w.a.anim = 'idle'; w.a.wish = [0, 0]; }
const sp = G.svc('audio').space; if (sp) for (const v of sp.live) { v.dist = undefined; v.rush = 0; v.next = 0; }
G.events.emit('scene:over', { id: o.S.id });
}
paint(L, W, H) {
const o = this.on, c = L.c, back = o ? 1 : 1 - (performance.now() - this.gone) / (FADE * 1000); if (!o && back <= 0) { L.scene = null; return false; }
c.fillStyle = '#000'; if (o) { const h = Math.round(H * 0.11); c.fillRect(0, 0, W, h); c.fillRect(0, H - h, W, h); }
const k = o ? Math.max(1 - o.t / FADE, o.stop < Infinity ? 1 - (o.stop - o.t) / FADE : 0) : back; if (k > 0) { c.globalAlpha = Math.min(1, k); c.fillRect(0, 0, W, H); c.globalAlpha = 1; } return true;
}
}
G.SceneSystem = SceneSystem;
})();
;
(function () {
'use strict';
const ease = (f) => { f = Math.max(0, Math.min(1, f)); return f * f * (3 - 2 * f); };
const DAY = { fog: [0.72, 0.8, 0.88], top: [0.36, 0.56, 0.86], fogRange: [60, 190], bright: 1 };
const T = { wait: 2.5, fade: 1.2, hold: 1.5, words: -3.5, in: 2.5, again: 3.5 };
class EndingSystem {
constructor(restart) {
this.restart = restart; this.cfg = Object.assign({ kill: 'bull', title: '', text: 'You won.', hint: '', color: [1, 1, 1], dawn: 13, round: [13.5, 7.6, 2], radius: 34, height: 8, swing: 38, turn: 2.6 }, G.data.config.ending); this.on = null; this.wait = 0;
this.total = this.count(); G.services.register('ending', this);
window.addEventListener('mousedown', (e) => { if (!this.on) return; e.preventDefault(); e.stopPropagation(); if (this.on.t > this.at + T.in + T.again && !this.done) { this.done = true; this.restart(); } }, true);
}
get at() { return Math.max(T.fade, T.hold + Math.max(0.1, +this.cfg.dawn || 0) + T.words); }
count() { return G.svc('actors').list.filter((a) => a.def && a.def.type === this.cfg.kill && !a.dead).length; }
get left() { return this.total ? this.count() : null; }
update(dt, scene) {
if (this.on) { this.run(dt); return true; }
const p = G.svc('player'); if (!this.total || p.dead || scene || this.count()) { return false; }
p.graceT = 9; if ((this.wait += dt) < T.wait + T.fade) return false;
this.start(); return true;
}
start() {
const p = G.svc('player'), R = G.svc('renderer'), A = G.svc('audio'), E = R.env;
this.on = { t: 0, from: { fog: E.fog.slice(), top: E.top.slice(), fogRange: E.fogRange.slice(), bright: E.bright } };
this.cam = p.cam = { pos: [0, 0, 0], fwd: [0, 0, -1], yaw: 0, pitch: 0, fov: 1 }; R.env = Object.assign({}, E); R.drunk = 0; R.overlay = []; R.dynLights = [];
for (const a of [...A.voices.keys()]) A.hush(a); for (const a of G.svc('actors').list) { a.visible = false; if (a.brain) a.brain.state = 'dead'; if (a.kind !== 'player') a.dead = true; }
if (G.svc('music')) G.svc('music').over = 5;
for (const q of G.tvs.sets) if (q.el) q.el.pause();
document.body.classList.add('scene'); if (document.exitPointerLock) document.exitPointerLock();
}
run(dt) {
const o = this.on, C = this.cfg, c = this.cam, E = G.svc('renderer').env, k = ease((o.t - T.hold) / Math.max(0.1, +C.dawn || 0)), mix = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f); o.t += dt;
E.fog = mix(o.from.fog, DAY.fog, k); E.top = mix(o.from.top, DAY.top, k); E.bright = o.from.bright + (DAY.bright - o.from.bright) * k; const far = k * k; E.fogRange = [Math.max(o.from.fogRange[0], 12) + (DAY.fogRange[0] - 12) * far, 46 + (DAY.fogRange[1] - 46) * far];
const a = -Math.cos(o.t * C.turn / C.swing) * C.swing * Math.PI / 180, L = C.round; c.pos = [L[0] + Math.sin(a) * C.radius, C.height, L[2] - Math.cos(a) * C.radius];
const d = L.map((v, i) => v - c.pos[i]), l = Math.hypot(...d); c.fwd = d.map((v) => v / l); c.yaw = Math.atan2(c.fwd[0], -c.fwd[2]); c.pitch = Math.asin(c.fwd[1]);
}
paint(L, W, H, u) {
const c = L.c, black = (k) => { if (k > 0) { c.globalAlpha = Math.min(1, k); c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; } };
if (!this.on) { const k = (this.wait - T.wait) / T.fade; black(k); return k > 0; }
const t = this.on.t; black(1 - t / T.fade); const a = ease((t - this.at) / T.in), hint = this.say('hint');
if (a > 0) {
c.globalAlpha = a; this.words(L, W, H, u);
const b = ease((t - this.at - T.in - T.again) / 1.2); if (b > 0 && hint) { const s = hint; c.globalAlpha = b; L.type(s, W / 2, H - 14 * u, { col: this.ink(), align: 'center', edge: 'outline' }); } c.globalAlpha = 1;
}
return true;
}
say(k) { return String(this.cfg[k] || '').replace(/\{title\}/g, G.data.config.title || '').trim(); }
ink() { return `rgb(${(this.cfg.color || [1, 1, 1]).map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255)).join(',')})`; }
words(L, W, H, u) {
const col = this.ink(), title = this.say('title'), text = this.say('text'), put = (l, size) => L.type(l, W / 2, y, { size, col, align: 'center', edge: 'outline' });
let y = Math.round(H * 0.11) + 16 * u; if (title) { for (const l of L.wrap(title, W * 0.94, 22)) { put(l, 22); y += 25 * u; } y -= 2 * u; }
for (const l of text ? L.wrap(text, W * 0.9, 12, true) : []) { put(l, 12); y += 15 * u; }
}
}
G.EndingSystem = EndingSystem;
})();
;
(function () {
'use strict';
const EFFECTS = {
speed: { label: 'Your speed', kind: 'x', def: 2, min: 0.1, max: 5, help: 'Walking, running and swimming.' },
throwRate: { label: 'Throwing speed', kind: 'x', def: 2, min: 0.1, max: 8, help: 'How quickly you can throw one after another.' },
throwPower: { label: 'Orange speed', kind: 'x', def: 2, min: 0.2, max: 4, help: 'How hard they fly, so how far too.' },
orangeDamage: { label: 'Orange damage', kind: 'x', def: 2, min: 0, max: 30 },
jump: { label: 'Jump height', kind: 'x', def: 2, min: 0, max: 8 },
heal: { label: 'Heals you', kind: 'now', def: 2, min: 1, max: 30, step: 1, unit: 'hits' },
maxHealth: { label: 'Extra health', kind: '+', def: 2, min: 1, max: 20, step: 1, unit: 'hits' },
shield: { label: 'Nothing can hurt you', kind: 'on' },
unseen: { label: 'NPCs can\'t see you', kind: 'on', help: 'They still hear you.' },
quiet: { label: 'Noise you make', kind: 'x', def: 0, min: 0, max: 4, help: '0 = silent.' },
npcSpeed: { label: 'Enemies\' speed', kind: 'x', def: 0.5, min: 0, max: 4 },
npcSight: { label: 'How far enemies see', kind: 'x', def: 0.5, min: 0, max: 4 },
time: { label: 'Speed of the world', kind: 'x', def: 0.4, min: 0.05, max: 3, help: 'Everything but you: below 1 is slow motion.' },
fog: { label: 'How far you can see', kind: 'x', def: 3, min: 0.2, max: 10, help: 'Pushes the fog back.' },
light: { label: 'Daylight', kind: 'x', def: 3, min: 0, max: 10 },
drunk: { label: 'Drunk', kind: '+', def: 1, min: 0.1, max: 4, step: 0.1, help: 'The view sways, swims and doubles. 1 = a good few.' },
};
let sums = {};
G.power = (k, off = 1) => sums[k] ?? off;
G.POWER_EFFECTS = EFFECTS;
if (!G.services) return;
const list = () => (G.data.config && G.data.config.powerups) || [], M = G.math;
class PowerSystem {
constructor(world) {
this.world = world; this.active = []; this.fog = 1; this.light = 1; this.swing = [];
this.usables = (world.usables || []).map((q) => {
const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity]; for (const b of q.boxes) for (let i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], b.min[i]); mx[i] = Math.max(mx[i], b.max[i]); }
if (!q.boxes.length) { const s = q.sprite, [x, y, z] = s ? [s.x, s.y, s.z] : q.p.at, h = s ? ((G.data.spriteInfo[s.name] || {}).size || 1) * s.scale : 1, r = Math.min(0.5, Math.max(0.2, h * 0.3)); mn[0] = x - r; mn[1] = y; mn[2] = z - r; mx[0] = x + r; mx[1] = y + Math.max(0.3, h); mx[2] = z + r; }
return Object.assign(q, { min: mn, max: mx, wait: 0, used: false });
});
G.services.register('powers', this);
G.events.on('player:died', () => { this.active = []; this.sum(); });
}
ready(q) { return !q.used && !(q.wait > 0); }
pick(o, d, maxT) {
let best = null; for (const q of this.usables) { if (q.use.how === 'touch' || !this.ready(q)) continue; const t = M.rayAABB(o, d, q.min, q.max); if (t >= 0 && t < maxT && (!best || t < best.t)) best = { q, t }; }
if (!best) return null; const mine = new Set(best.q.boxes), wall = G.svc('physics').raycast(o, d, best.t, (c) => c.solid && c.enabled && !c.npcOnly && !c.playerOnly && !mine.has(c)); return wall && wall.t < best.t - 0.02 ? null : best.q;
}
use(q) {
if (!this.ready(q)) return; if (q.use.again === undefined || q.use.again === null || q.use.after !== 'stay') q.used = true; else q.wait = Math.max(0.3, +q.use.again || 0);
if (q.use.after === 'open' && q.hinges.length) { this.swing.push({ q, t: 0 }); for (const h of q.hinges) for (const b of h.boxes) b.enabled = false; this.wipe(q); }
if (q.use.after === 'vanish') { if (q.dyn) q.dyn.visible = false; for (const b of q.boxes) b.enabled = false; if (q.sprite) { const S = this.world.staticSprites, i = S.indexOf(q.sprite); if (i >= 0) S.splice(i, 1); } this.wipe(q); }
this.give(q.use.give); G.events.emit('object:used', { object: q.p, give: q.use.give });
}
wipe(q) {
const O = G.svc('oranges'), R = G.svc('renderer'); if (!O) return; const inside = (s) => { for (const m of s.parts) for (let i = 0; i < m.cpu.length; i += 8) { const v = m.cpu; if (v[i] < q.min[0] - 0.1 || v[i] > q.max[0] + 0.1 || v[i + 1] < q.min[1] - 0.1 || v[i + 1] > q.max[1] + 0.1 || v[i + 2] < q.min[2] - 0.1 || v[i + 2] > q.max[2] + 0.1) return false; } return true; };
O.splats = O.splats.filter((s) => { if (s.follow || !inside(s)) return true; R.removeDynamic(s); return false; });
}
give(id) {
const def = list().find((p) => p.id === id); if (!def) { console.warn('powerup: there isn\'t one called', id); return; }
const p = G.svc('player'), time = Math.max(0, +def.time || 0); if (def.text) { const T = G.svc('triggers'); if (T) T.say(def.text, 4); }
if (def.sound) { const A = G.svc('audio'); if (A) A.play([def.sound], null, { pitch: 1 }); }
for (const e of def.effects || []) if (e.k === 'heal' && p) p.heal(+e.v || 1);
if (!(def.effects || []).some((e) => EFFECTS[e.k] && EFFECTS[e.k].kind !== 'now')) return;
const on = this.active.find((a) => a.def.id === id); if (on) { on.def = def; on.time = on.left = time; } else this.active.push({ def, time, left: time }); this.sum(on ? 0 : 1); G.events.emit('powerup:on', { powerup: def });
}
sum() {
const s = {}; for (const a of this.active) for (const e of a.def.effects || []) { const E = EFFECTS[e.k]; if (!E || E.kind === 'now') continue; const v = Number.isFinite(+e.v) ? +e.v : E.def; if (E.kind === 'on') s[e.k] = 1; else if (E.kind === '+') s[e.k] = (s[e.k] || 0) + v; else s[e.k] = (s[e.k] ?? 1) * v; }
sums = s; const p = G.svc('player'); if (!p) return; const extra = Math.round(s.maxHealth || 0), d = extra - (this.extra || 0); if (!d) return;
this.extra = extra; p.stats.maxHealth += d; if (!p.dead) p.health = Math.max(1, Math.min(p.stats.maxHealth, p.health + Math.max(0, d))); G.events.emit('player:health', { health: p.health, max: p.stats.maxHealth });
}
update(dt) {
const p = G.svc('player'); dt = Math.max(0, dt); let over = false;
for (const a of this.active) if (a.time > 0 && (a.left -= dt) <= 0) over = a.done = true;
if (over) { for (const a of this.active) if (a.done) G.events.emit('powerup:off', { powerup: a.def }); this.active = this.active.filter((a) => !a.done); this.sum(); }
for (const q of this.usables) {
if (q.wait > 0) q.wait -= dt; if (q.use.how !== 'touch' || !this.ready(q) || !p || p.dead || p.noclip) continue;
const b = p.body, dx = Math.max(q.min[0] - b.x, 0, b.x - q.max[0]), dz = Math.max(q.min[2] - b.z, 0, b.z - q.max[2]); if (Math.hypot(dx, dz) < b.r + 0.15 && b.y < q.max[1] + 0.2 && b.y + b.h > q.min[1]) this.use(q);
}
for (const w of this.swing) { w.t = Math.min(1, w.t + dt / 0.55); const e = 1 - (1 - w.t) ** 3; for (const h of w.q.hinges) h.dyn.model = M.modelYRot(h.ang * e, h.px, h.pz); } if (this.swing.length) this.swing = this.swing.filter((w) => w.t < 1);
const R = G.svc('renderer'), A = (G.data.config || {}).atmosphere || {}; for (const [k, w] of [['fog', 'fog'], ['light', 'light']]) {
const to = G.power(w); if (this[k] === to) continue; this[k] += (to - this[k]) * Math.min(1, dt * 3); if (Math.abs(this[k] - to) < 0.01) this[k] = to;
if (k === 'fog') R.env.fogRange = (A.fogRange || [1, 12]).map((v) => v * this.fog); else R.env.bright = (A.bright ?? 1) * this.light;
}
{ const to = G.power('drunk', 0), d = R.drunk || 0; R.drunk = Math.abs(to - d) < 0.004 ? to : d + (to - d) * Math.min(1, dt * (to > d ? 1.4 : 0.9)); }
}
}
G.PowerSystem = PowerSystem;
})();
;
(function () {
'use strict';
const FONT = "Creepster, 'PSX Pixel', monospace", APPEAR = 2, HOLD = 3.2, ease = (f) => { f = Math.max(0, Math.min(1, f)); return f * f * (3 - 2 * f); };
class TitleScreen {
constructor(el, layer) { this.el = el; this.layer = layer; }
show() {
this.el.style.display = 'block'; document.body.classList.add('titling'); this.layer.title = this;
const go = () => { this.ready = true; }; document.fonts.load('40px Creepster').then(go, go);
}
leave() {
if (this.left) return; const quick = false;
this.left = performance.now(); this.wait = quick ? 0 : 0.35; this.lift = quick ? 0.5 : 2.6; this.out = quick ? 0.4 : 1.6; this.el.style.pointerEvents = 'none';
}
gone() { this.layer.title = null; this.el.style.display = 'none'; document.body.classList.remove('titling'); if (this.then) this.then(); }
paint(L, W, H, u) {
const c = L.c, now = performance.now(); let dark = 1, art = 0;
if (this.ready) {
if (!this.t0) this.t0 = now; if (this.W !== W || this.H !== H) this.compose(W, H); const t = (now - this.t0) / 1000;
art = ease(t / APPEAR); if (t > APPEAR + HOLD && !this.left) this.leave();
if (this.left) { const q = (now - this.left) / 1000 - this.wait, end = this.lift * 0.55; dark = 1 - ease(q / this.lift); art *= 1 - ease((q - end) / this.out); if (q > Math.max(this.lift, end + this.out)) { setTimeout(() => this.gone(), 0); dark = art = 0; this.left = Infinity; } }
this.t = t;
}
if (this.left === Infinity) dark = art = 0;
c.globalAlpha = dark; c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
if (this.controls && art > 0) this.controls.paintHint(L, W, H, u, ease((this.t - 1) / 1.2) * (this.left ? 1 - ease((now - this.left) / 350) : 1));
c.globalAlpha = 1; this.show_ = art;
}
draw(gl, W, H) {
if (!(this.show_ > 0) || !this.art) return;
const R = G.svc('renderer'), X = R && R.psx && R.psx.on ? R.psx.opts : {}, t = this.t, NX = 8, NY = 3;
if (!this.prog) {
const vs = `#version 300 es
        layout(location=0) in vec2 aP; uniform float uT, uIn; uniform vec2 uSnap; uniform float uAspect; out vec2 vUV; out vec3 vAff; out vec3 vLit;
        void main(){
          vec3 p = vec3(aP.x * uAspect, aP.y, 0.0);
          p.z = 0.10 * sin(p.x * 2.6 + uT * 1.7) + 0.06 * sin(p.y * 4.0 - uT * 1.3);           // a slow ripple
          float a = 0.20 * sin(uT * 0.9), b = 0.13 * sin(uT * 0.63 + 1.0);                      // and it sways
          p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz; p.yz = mat2(cos(b), -sin(b), sin(b), cos(b)) * p.yz;
          float w = 1.06 + p.z * 0.45 + uIn * 0.5; vec2 q = vec2(p.x / uAspect, p.y) / w;       // it comes out of the dark towards you
          if (uSnap.x > 0.0) { vec2 h = uSnap * 0.5; q = floor(q * h + 0.5) / h; }
          gl_Position = vec4(q * w, 0.0, w); vUV = vec2(aP.x * 0.5 + 0.5, 0.5 - aP.y * 0.5); vAff = vec3(vUV * w, w);
          float l = 0.62 + 0.75 * exp(-pow((aP.x - 1.5 * sin(uT * 0.8)) * 1.9, 2.0)) - 0.9 * p.z + 0.06 * sin(uT * 11.0) * sin(uT * 7.3);   // a light passing over, flickering
          vLit = max(vec3(l, l * l * 0.9, l * l * 0.8), 0.12);
        }`, fs = `#version 300 es
        precision highp float; in vec2 vUV; in vec3 vAff; in vec3 vLit; uniform sampler2D uTex; uniform float uAffine, uA; out vec4 o;
        void main(){ vec2 uv = uAffine > 0.5 ? vAff.xy / vAff.z : vUV; vec4 c = texture(uTex, uv); if (c.a < 0.5) discard; o = vec4(c.rgb * vLit, 1.0) * uA; }`;
const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error('title: ' + gl.getShaderInfoLog(x)); return x; };
const p = this.prog = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
this.U = {}; for (const n of ['uT', 'uIn', 'uSnap', 'uAspect', 'uTex', 'uAffine', 'uA']) this.U[n] = gl.getUniformLocation(p, n);
const v = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const P = (a, b) => [-1 + 2 * (i + a) / NX, -1 + 2 * (j + b) / NY]; v.push(...P(0, 0), ...P(1, 0), ...P(1, 1), ...P(0, 0), ...P(1, 1), ...P(0, 1)); }
this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao); this.vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex); for (const [k, q] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, q);
}
const U = this.U; gl.useProgram(this.prog); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.bleed());
gl.uniform1i(U.uTex, 0); gl.uniform1f(U.uT, t); gl.uniform1f(U.uIn, Math.pow(1 - Math.min(1, t / (APPEAR + 0.6)), 3)); gl.uniform2f(U.uSnap, X.snap ? W : 0, H); gl.uniform1f(U.uAspect, W / H); gl.uniform1f(U.uAffine, X.affine ? 1 : 0); gl.uniform1f(U.uA, this.show_);
gl.bindVertexArray(this.vao); gl.drawArrays(gl.TRIANGLES, 0, NX * NY * 6); gl.bindVertexArray(null);
}
lines() {
const w = String((G.data.config && G.data.config.title) || 'Bull Run').trim().split(/\s+/); if (w.length < 3) return ['', w.join(' ')];
let k = 0; w.forEach((q, i) => { if (/^(the|of|a|an|and|in|on|with|from)$/i.test(q) && i < w.length - 1) k = i + 1; }); if (!k) k = Math.floor(w.length / 2);
return [w.slice(0, k).join(' '), w.slice(k).join(' ')];
}
compose(W, H) {
this.W = W; this.H = H; const [small, big] = this.lines(), font = (s) => `${s}px ${FONT}`;
const a = document.createElement('canvas'); a.width = W; a.height = H; const c = a.getContext('2d', { willReadFrequently: true });
c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = '#fff';
c.font = font(100); const s1 = Math.floor(Math.min(H * 0.36, 100 * W * 0.9 / c.measureText(big).width)), s0 = Math.floor(s1 * 0.46), base = Math.round(H * 0.44 + s1 * 0.42);
c.font = font(s1); c.fillText(big, W / 2, base); if (small) { c.font = font(s0); c.fillText(small, W / 2, base - Math.round(s1 * 0.92)); }
const by = String((G.data.config || {}).credit || ''); let by0 = H * 0.9;
if (by) { c.font = font(100); const s2 = Math.floor(Math.min(s0 * 0.8, 100 * W * 0.8 / c.measureText(by).width)), yb = Math.round(base + s1 * 0.16 + H * 0.05 + s2); c.font = font(s2); c.fillText(by, W / 2, yb); by0 = yb - s2 * 0.95; }
const im = c.getImageData(0, 0, W, H), d = im.data, on = new Uint8Array(W * H), rnd = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
for (let i = 0; i < W * H; i++) on[i] = d[i * 4 + 3] > 110 ? 1 : 0;
const blot = (x, y) => { const u = x / 7, v = y / 7, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j; return (rnd(i, j) * (1 - f) + rnd(i + 1, j) * f) * (1 - g) + (rnd(i, j + 1) * (1 - f) + rnd(i + 1, j + 1) * f) * g; };
const split = base - s1 * 0.8, shade = (y) => (y < split || y > by0 ? 0.5 : Math.max(0, Math.min(1, (y - split) / (s1 * 0.85))));
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x, p = i * 4; if (!on[i]) { d[p + 3] = 0; continue; }
const edge = (y > 0 && !on[i - W]) || (x > 0 && !on[i - 1]), v = (edge ? 1.22 : 1) * (1.02 - 0.42 * shade(y)) * (0.8 + 0.34 * blot(x, y)); d[p] = Math.min(255, 205 * v); d[p + 1] = 14 * v; d[p + 2] = 12 * v; d[p + 3] = 255;
}
c.putImageData(im, 0, 0); this.art = a;
const feet = []; for (let x = 2; x < W - 2; x++) { let y = Math.min(H - 1, base + Math.round(s1 * 0.2)); while (y > split && !on[y * W + x]) y--; if (y > base - s1 * 0.14 && on[y * W + x - 1] && on[y * W + x + 1]) feet.push([x, y]); }
this.drips = []; const n = Math.min(feet.length, Math.round(W / 34)); for (let k = 0; k < n; k++) { const [x, y] = feet[Math.floor((k + 0.15 + rnd(k, 3) * 0.7) * feet.length / n)]; this.drips.push({ x, y, len: Math.min(8 + rnd(k, 1) ** 2 * H * 0.17, Math.max(4, by0 - y)), wait: 1 + rnd(k, 2) * 3, time: 3 + rnd(k, 5) * 5, fat: rnd(k, 4) > 0.55 }); }
}
bleed() {
const cv = this.cv || (this.cv = document.createElement('canvas')); if (cv.width !== this.W || cv.height !== this.H) { cv.width = this.W; cv.height = this.H; }
const c = cv.getContext('2d'), t = this.t; c.clearRect(0, 0, cv.width, cv.height); c.drawImage(this.art, 0, 0);
for (const q of this.drips) { const f = Math.min(1, Math.max(0, (t - q.wait) / q.time)), l = Math.round(q.len * (1 - (1 - f) ** 2)); if (!l) continue; const w = q.fat ? 2 : 1;
c.fillStyle = '#7c0808'; c.fillRect(q.x, q.y, w, l); c.fillStyle = '#9d0b0b'; c.fillRect(q.x, q.y + l - 2, w + 1, 3); if (w > 1) { c.fillStyle = '#c21212'; c.fillRect(q.x, q.y + l - 2, 1, 1); } }
return cv;
}
}
G.TitleScreen = TitleScreen;
})();
;
(function () {
'use strict';
const NAMES = { Mouse0: 'Click', Mouse1: 'Middle click', Mouse2: 'Right click', ShiftLeft: 'Shift', ShiftRight: 'Shift', ControlLeft: 'Ctrl', ControlRight: 'Ctrl', Escape: 'Esc' };
const key = (a) => { const c = ((G.data.config.bindings || {})[a] || [])[0] || ''; return NAMES[c] || c.replace(/^(Key|Digit)/, ''); };
G.keyName = key;
class Controls {
constructor(layer, input, hud, menu) {
this.layer = layer; this.input = input; this.hud = hud; this.on = false; this.live = false;
G.events.on('input:lock', (locked) => { if (locked) this.close(); else if (!menu.open) this.open(); });
window.addEventListener('keydown', (e) => { if (e.code !== 'Escape' || e.repeat || menu.open || performance.now() - (input.lockedAt || -1e9) < 300) return; if (this.on) this.close(); else this.open(); }, true);
window.addEventListener('mousedown', (e) => { if (this.on) { e.stopPropagation(); e.preventDefault(); this.carryOn(); } }, true);
}
rows() {
if (this.list) return this.list;
const dog = G.svc('actors').list.find((a) => a.brain && a.brain.spec.comesWhenCalled), move = ['forward', 'left', 'back', 'right'].map(key);
return (this.list = [[move.join(move.every((k) => k.length === 1) ? '' : ' '), 'Move'], ['Mouse', 'Look'], [key('run'), 'Run'], [key('jump'), 'Jump'], [key('throw'), 'Throw'], [key('eat'), 'Eat (heals 1)'], [key('interact'), 'Open / use'], dog && [key('whistle'), 'Call ' + dog.name], ['Esc', 'Controls']].filter(Boolean));
}
open() {
if (this.on || !(this.live || this.layer.title)) return; this.on = true; this.t0 = performance.now(); this.layer.menu = this; document.body.classList.add('paused');
const A = G.svc('audio'), M = G.svc('music'), els = []; if (A && A.ctx) A.ctx.suspend();
if (M) for (const t of M.tracks.values()) els.push(t.el);
if (A && A.players) for (const l of A.players.values()) els.push(...l);
for (const q of G.tvs.sets) if (q.el) els.push(q.el);
this.held = els.filter((e) => !e.paused); for (const e of this.held) e.pause();
}
close() {
if (!this.on) return; this.on = false; { const T = this.layer.title, d = performance.now() - this.t0; if (T) { if (T.t0) T.t0 += d; if (T.left) T.left += d; } }
clearTimeout(this.again); this.again = 0; this.layer.menu = null; document.body.classList.remove('paused');
const A = G.svc('audio'); if (A && A.ctx) A.ctx.resume(); for (const e of this.held) e.play().catch(() => { });
if (this.hud.introT0 !== undefined) this.hud.introT0 += (performance.now() - this.t0) / 1000;
}
carryOn() {
if (this.again) return; const t0 = performance.now();
const ask = () => { this.again = 0; if (!this.on) return; if (performance.now() - t0 > 2000 || !this.input.lock()) { this.close(); return; } this.again = setTimeout(ask, 250); };
ask();
}
paintHint(L, W, H, u, alpha) { L.c.globalAlpha = alpha; L.type('Press Esc to see controls', W / 2, H - 16 * u, { col: L.INK.dim, align: 'center' }); L.c.globalAlpha = 1; }
paint(L, W, H, u) {
const c = L.c, K = L.INK, R = this.rows().filter((r) => r[0] !== 'Esc'), game = !L.title, S = this.hud, up = 14 * u, w = 260 * u, h = 70 * u + R.length * up, x = Math.round((W - w) / 2), y = Math.round((H - h) / 2) + 22 * u;
c.fillStyle = game ? 'rgba(6,5,3,.8)' : '#000'; c.fillRect(0, 0, W, H);
L.type(game ? 'Paused' : 'Controls', x, y, { size: 22 }); L.rule(x, y + 6 * u, w);
R.forEach(([k, what], i) => { L.type(k, x, y + 25 * u + i * up, { col: K.dim }); L.type(what, x + 80 * u, y + 25 * u + i * up); });
const foot = y + 22 * u + R.length * up; L.rule(x, foot, w); L.type('Click to continue', x, foot + 14 * u, { col: K.dim });
if (!game) return;
const sx = x + 180 * u; c.fillStyle = K.line; c.fillRect(sx - 9 * u, y + 15 * u, u, foot - y - 23 * u);
L.condition(sx, y + 17 * u, S.health, S.max, S.now); let q = y + 55 * u; for (const l of L.wrap(S.place.name, 82 * u)) { L.type(l, sx, q); q += 13 * u; } L.type(S.place.level, sx, q, { col: K.dim }); q += 21 * u;
if (S.bulls !== null) L.type(S.bulls === 1 ? '1 bull left' : S.bulls + ' bulls left', sx, q);
}
}
G.Controls = Controls;
})();
;
(function () {
'use strict';
async function start() {
const canvas = document.getElementById('view');
const loading = document.getElementById('loading');
const bar = document.getElementById('bar');
const cfg = G.data.config;
try {
G.data.spriteInfo = G.data.spriteManifest;
const assets = new G.Assets();
await assets.load(G.data.textureNames, G.data.spriteManifest, (p) => (bar.style.width = (p * 100).toFixed(0) + '%'));
G.services.register('assets', assets);
const renderer = G.services.register('renderer', new G.Renderer(canvas, { renderHeight: cfg.renderHeight, atmosphere: cfg.atmosphere }));
renderer.loadWorldTextures(assets.textures);
renderer.loadSprites(assets.sprites);
G.tvs.init(renderer, assets.textures.get('tv'));
const physics = G.services.register('physics', new G.Physics());
G.MeshBuilder.TESS = (cfg.psx && cfg.psx.tessellate) || 0;
const world = new G.World(renderer, physics, { terrainChunk: 32 }).build();
if (G.data.lighting && G.data.lighting.enabled) {
const baker = new G.LightBaker(physics, world);
renderer.setLightVolume(baker.bake());
console.log('baked lighting', baker.stats);
G.bakeStats = baker.stats;
}
const doors = new G.DoorSystem(renderer, physics);
for (const d of world.doorDefs) doors.create(d);
const nav = G.services.register('nav', new G.NavGrid(physics, G.NavGrid.grounds(), { cell: 0.5, radius: 0.19, height: 1.5, maxRise: 0.4 }).build());
const input = new G.Input(canvas, cfg.bindings);
const actors = new G.ActorSystem(physics, assets);
const player = new G.PlayerSystem(input, physics, actors, cfg);
const ai = new G.AISystem();
G.data.npcs = G.npcsForGame();
const enter = (n) => {
const g = physics.groundAt(n.pos[0], n.pos[2], n.pos[1], 0.6, 0.12);
if (g > n.pos[1] - 2.5 && g < n.pos[1] + 0.7) n.pos[1] = g;
else { const t = physics.terrainAt(n.pos[0], n.pos[2]); if (g === -Infinity && t !== null && t > n.pos[1]) n.pos[1] = t; }
const a = actors.spawn({ id: n.id, type: n.type, name: n.name, sprite: n.sprite, pos: n.pos, radius: n.radius, height: n.height, speed: n.speed, step: 0.45, hp: n.hp, hitRadius: n.hitRadius, damage: n.damage, yaw: n.yaw });
ai.attach(a, n.brain); return a;
};
for (const n of G.data.npcs) enter(n);
const after = new Map();
G.events.on('npc:died', ({ actor }) => {
const type = actor.def && actor.def.type, A = (G.data.npcTypes[type] || {}).aftermath, F = A && G.svc('audio').global[A.sound]; if (!F || after.has(type)) return;
if (actors.list.some((a) => a !== actor && a.def && a.def.type === type && !a.dead)) return;
after.set(type, { files: F, wait: A.delay || 0 });
});
const aftermath = (dt) => { for (const q of after.values()) if (!q.done && (q.wait -= dt) <= 0) { q.done = true; G.svc('audio').play(q.files, null, { pitch: 1, clear: true }); } };
const traffic = new G.TrafficSystem(physics);
{ const A = cfg.atmosphere || {}, st = document.documentElement.style; st.setProperty('--vignette', A.vignette ?? 0.75); st.setProperty('--grain', A.grain ?? 0.07); }
const hud = new G.HUD(document.getElementById('hud'));
const hudLayer = G.HudLayer ? new G.HudLayer(renderer, hud) : null;
const oranges = new G.OrangeSystem(input);
const orbs = new G.OrbSystem();
const sound = new G.SoundSystem();
const audio = new G.AudioSystem();
const music = new G.MusicSystem(audio);
const debris = new G.DebrisSystem();
const scenes = new G.SceneSystem(enter);
const restart = () => { controls.live = false; document.body.classList.add('over'); setTimeout(() => location.reload(), 450); };
G.events.on('player:over', restart); const ending = new G.EndingSystem(restart); if (hudLayer) hudLayer.ending = ending;
const crabs = new G.CrabSystem(world.crabs), fish = new G.FishSystem(world.tanks);
const powers = new G.PowerSystem(world);
const triggers = new G.TriggerSystem();
renderer.dither = new G.dither.DitherPass(renderer.gl);
{ const cd = cfg.psx && cfg.psx.dither; if (cd) Object.assign(renderer.dither.settings, cd); }
const ditherMenu = { open: false };
const psx = new G.PSXMode(renderer, canvas, cfg.psx || {});
console.log('world', world.stats, 'nav', nav.count, 'nodes', nav.buildMs.toFixed(0) + 'ms', 'doors', doors.doors.length);
oranges.prepare();
loading.style.display = 'none';
const title = new G.TitleScreen(document.getElementById('start'), hudLayer), controls = title.controls = new G.Controls(hudLayer, input, hud, ditherMenu); title.show();
title.then = () => { hud.intro(); controls.live = true; };
window.addEventListener('keydown', (e) => { if (e.code !== 'Escape' && !controls.on) title.leave(); });
document.getElementById('start').addEventListener('mousedown', () => { input.lock(); title.leave(); });
audio.tryStart();
let last = performance.now(), fpsAcc = 0, fpsN = 0;
G.paused = false;
const frame = (now) => {
const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
last = now;
fpsAcc += dt; fpsN++; if (fpsAcc > 0.5) { hud.fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
G.step(dt);
requestAnimationFrame(frame);
};
const spriteList = [];
const show = (dt) => {
const sprites = spriteList; sprites.length = 0;
world.collectSprites(player.cam, sprites);
actors.collectSprites(player.cam, sprites, world);
if (!scenes.on && !ending.on) traffic.collectSprites(player.cam, sprites);
oranges.collectSprites(player.cam, sprites);
orbs.collectSprites(player.cam, sprites);
renderer.render(player.cam, sprites, dt);
};
G.step = (dt) => {
if (controls.on) { input.consumeMouse(); input.endFrame(); if (hudLayer) hudLayer.update(); renderer.render(player.cam, spriteList, 0); return; }
aftermath(dt);
if (ending.update(dt, !!scenes.on)) { controls.live = false; input.consumeMouse(); audio.update(dt, true); music.update(dt); show(dt); if (hudLayer) hudLayer.update(); input.endFrame(); return; }
if (scenes.update(dt)) {
input.consumeMouse(); audio.update(dt, true); music.update(dt); show(dt); if (hudLayer) hudLayer.update(); input.endFrame(); return;
}
powers.update(dt); const wdt = dt * G.power('time');
player.update(dt);
ai.update(wdt);
actors.update(wdt);
doors.update(dt);
traffic.update(wdt);
oranges.update(dt);
orbs.update(wdt);
debris.update(wdt);
crabs.update(wdt); fish.update(wdt);
triggers.update(dt);
audio.update(dt);
music.update(dt); G.tvs.update(dt); G.arcade.update(dt);
show(dt);
hud.update(dt, input);
if (hudLayer) hudLayer.update();
input.endFrame();
};
G.game = { renderer, physics, world, doors, nav, input, actors, player, ai, hud, traffic, oranges, orbs, sound, audio, debris, crabs, fish, powers, ditherMenu, psx, controls, scenes, ending };
requestAnimationFrame(frame);
} catch (e) {
console.error(e);
loading.innerHTML = '<div class="err">Could not start: ' + e.message + '<br><br>' +
'</div>';
}
}
window.addEventListener('load', start);
})();
;
