// 黑洞：深空星場被重力透鏡彎折、傾斜的吸積盤（內圈轉得比外圈快，克卜勒轉速）、
// 盤的後半被彎到黑洞上方成一道弧、貼著陰影一圈細光子環；靠近我們那側較亮（都卜勒增亮）。
// 外掛送進來 8 個數字（上限就是 8 個，所以有幾個是合併的）：
//   fill 上下文（滿＝設定的上限）：光暈越來越大；85% 起轉紅、90% 全紅並慢慢脈動
//   calls 工具次數：每呼叫一次，一團物質從盤外緣捲進去，顏色照工具種類，落入時光子環閃一下
//   mode ＝在忙 1 ＋等你批准 2 ＋快取過期 4：在忙轉快、跑越久內圈越熱越白；等你時光子環呼吸式發亮；
//        快取過期黑洞塌成中子星（藍白小球、兩道脈衝光束、盤冷卻暗紅），送出訊息變回來
//   agents 子代理數（最多 3）：一顆一顆小黑洞繞著轉，做完 2.2 秒加速螺旋併入、光環大閃、掀重力波
//   evts ＝出錯次數 % 32 ＋ 32 ×（壓縮次數 % 32）：出錯兩極噴藍白噴流；壓縮時盤被吞掉再長回來
//   mass 這場累積的工具次數：黑洞慢慢長大，最多大 25%
//   fuel 5 小時額度剩多少：用越多盤越稀薄暗淡
//   look ＝模型（0 Opus 金白、1 Sonnet 翠綠、2 Haiku 冷藍、3 Fable 紫粉）＋ 4 × 最近一次工具種類 ＋ 28 × 關掉的效果
// 互動（全在 GPU 上，不經過外掛重畫）：
//   游標是一顆小質量，彎折附近星光；停在盤上時那一區時間變慢（轉慢、偏紅）；按一下放一道重力波
//   按住生出行星，放手交給真的重力：慢放螺旋被吃、甩快被彈出去，最多 3 顆，飛行時拖淡淡軌跡；也會被小黑洞拉
//   按兩下丟一顆恆星：靠近 3R 時被潮汐扯成一條亮帶繞進去，被吃掉時觸發潮汐瓦解（盤大亮、光環連閃三下）
//   6 秒內吃掉 3 顆行星也會觸發潮汐瓦解
// 1.3.0 起，不加新數字、全在 GPU 上從既有數字推算：
//   自轉（近似克爾黑洞）：越忙轉越快，陰影接近我們那側壓成 D 字、光子環那側更亮更細、星光被拖著扭、盤內緣往內移，內緣裡只剩墜落光絲
//   光子環外再兩道細子環，等你批准時第一道跟著呼吸發亮
//   落入凍結：行星與工具物質團不再直接消失，貼在邊緣越走越慢、轉紅、淡出（外面的人看不到東西穿過視界）
//   熱點：每送出一則訊息，盤內緣多一顆繞行的亮點，幾分鐘內淡掉（最多 3 顆）
//   類星體：30 秒內約 8 次以上工具呼叫，或 15 秒內吃掉 3 顆行星：盤爆亮、兩道金色長噴流、周圍被照亮幾秒
//   超新星：這個畫面累積到第 5、15、50、100 個回合，背景爆一顆超新星，留下一團星雲一直在
//   壓縮：黑洞先縮、盤被吸進去變暗，接著反彈爆閃、一圈衝擊波掃過星光，盤從內往外長回來、比原本亮
// 氛圍：每隔半分鐘左右一顆彗星從畫面邊緣劃過，被黑洞彎折，尾巴背向黑洞；
//   一顆伴星約兩分鐘繞一圈，繞到黑洞後面時被彎成光弧、對齊時變成一整圈（日食）。
// y 軸朝上（點座標）。
import {
  PI, abs, atan, step, buffer, clamp, cos, dot, dt, exp, floor, fract, int, length, max, min, mix, mod, picture, pointers, shader, shapes, sin,
  size, smoothstep, sqrt, time, unsigned, values, vec2, vec3, vec4,
} from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'

const v = values({ fill: [0, 1], calls: [0, 1023], mode: [0, 7], agents: [0, 3], evts: [0, 1023], mass: [0, 1], fuel: [0, 1], look: [0, 255] })

const hash = (x: number, y: number) => {
  let h = int(int(x) * 0x27d4eb2d + int(y) * 0x165667b1 + 977)
  h = int(h ^ (h >>> 15))
  h = int(h * 0x2c1b3c6d)
  h = int(h ^ (h >>> 12))
  h = int(h * 0x297a2d39)
  return int(h ^ (h >>> 15))
}
const lo = (h: number) => unsigned(int(h & 0xffff)) / 65536
const hi = (h: number) => unsigned(int(h >>> 16)) / 65536
const sat = (x: number) => clamp(x, 0, 1)

// 一顆游標的份量：出現時淡入、離開後一秒內淡出、壓在 App 文字上時減弱
const hold = (f: { gone: number; age: number; over: number }) =>
  (1 - smoothstep(0, 1, f.gone)) * smoothstep(0, 0.25, f.age) * (1 - 0.4 * f.over)

const CELL = 30

// 星場：每格最多一顆星，亮度多數很暗、少數很亮；閃爍慢而小，不會被當成閃光
const starsAt = (q: vec2) => {
  const c = vec2(floor(vec2(q / CELL)))
  const h = hash(c.x, c.y)
  const h2 = hash(c.x + 101, c.y - 37)
  const there = smoothstep(0.55, 0.6, lo(h2))
  const at = vec2((c + vec2(0.2 + 0.6 * lo(h), 0.2 + 0.6 * hi(h))) * CELL)
  const b = hi(h2)
  const mag = 0.25 + 0.75 * b * b * b * b
  const rad = 0.7 + 1.1 * b
  const d = length(vec2(q - at))
  const tw = 0.85 + 0.15 * sin(time * (0.4 + 0.5 * lo(h2)) + 6.28 * b)
  const core = exp(-(d * d) / (rad * rad)) * mag * tw * there
  const tint = mix(vec3(0.75, 0.82, 1), vec3(1, 0.88, 0.72), lo(h))
  return vec3(tint * core)
}

// 深空底色：近黑的藍，帶兩團極淡的星雲
const spaceAt = (p: vec2) => {
  const u = vec2(p / size)
  const neb1 = exp(-dot(vec2(u - vec2(0.18, 0.78)), vec2(u - vec2(0.18, 0.78))) * 9)
  const neb2 = exp(-dot(vec2(u - vec2(0.42, 0.12)), vec2(u - vec2(0.42, 0.12))) * 7)
  return vec3(vec3(0.008, 0.009, 0.02) + vec3(0.05, 0.025, 0.09) * neb1 + vec3(0.015, 0.03, 0.06) * neb2)
}

// 吸積盤上的紋路：角頻率全是整數，繞一圈接得起來，沒有接縫
const streaks = (theta: number, rd: number) => {
  const a = sin(theta * 3 + rd * 4 + 1.7 * sin(theta * 2 - rd * 1.5))
  const b = sin(theta * 5 - rd * 6 + 0.8)
  const c = sin(theta * 11 + rd * 9 + 2.1 * sin(theta * 4))
  return 0.55 + 0.2 * a + 0.15 * b + 0.1 * c
}

// 依溫度上色：外圈暗紅、中段琥珀、內圈近白；hot 時整體偏紅
const heat = (t: number, hot: number) => {
  const warm = mix(vec3(0.45, 0.07, 0.02), vec3(1, 0.55, 0.18), sat(t * 1.6))
  const white = mix(warm, vec3(1, 0.93, 0.82), smoothstep(0.55, 1, t))
  return vec3(mix(white, vec3(white * vec3(1.15, 0.55, 0.45)), hot))
}


// 合併數字的第 n 位（n＝1、2、4、8…）
const bit = (x: number, n: number) => mod(floor(x / n), 2)
const radius = () => min(size.x, size.y) * 0.095 * (1 + 0.25 * v.mass)
const center = () => vec2(size.x * 0.75, size.y * 0.66)
const TILT = -0.16
// 小黑洞在傾斜盤面上的位置（orb＝軌道半徑，extra＝多轉的角度）
const holeAt = (k: number, C: vec2, orb: number, extra: number) => {
  const a = time * 0.22 + k * 2.09 + extra
  const ex = cos(a) * orb
  const ey = sin(a) * orb * 0.33
  return vec2(C + vec2(ex * cos(TILT) - ey * sin(TILT), ex * sin(TILT) + ey * cos(TILT)))
}


// 第 k 顆小黑洞：回傳（中心 x, y, 半徑, 存在程度）；併入中的那顆沿螺旋縮進大黑洞
const miniAt = (k: number) => {
  const R = radius()
  const C = center()
  const ev2 = clock.at(vec2(14, 0))
  const pres = clock.at(vec2(15, 0))
  const mA = time - ev2.y
  const mOn = step(0.5, ev2.y) * (1 - step(2.2 + 2, mA))
  const pk0 = k < 0.5 ? pres.x : k < 1.5 ? pres.y : pres.z
  const alive = step(k + 0.5, v.agents)
  const dying = (1 - step(0.5, abs(k - floor(v.agents + 0.5)))) * mOn * (1 - step(2.2, mA))
  const kd = sat(mA / 2.2)
  const kq = kd * kd
  const pk = max(pk0 * alive, dying)
  const sc = holeAt(k, C, R * mix(6.2, mix(6.2, 0.95, kq), dying), dying * kq * 4 * PI)
  const sz = mix(pk, 1 - smoothstep(0.85, 1, kd), dying)
  return vec4(sc.x, sc.y, max(R * 0.24 * sz, 0.5), pk)
}
// 併入中那顆的光暈加亮倍數
const miniBoost = (k: number) => {
  const ev2 = clock.at(vec2(14, 0))
  const mA = time - ev2.y
  const mOn = step(0.5, ev2.y) * (1 - step(2.2 + 2, mA))
  const dying = (1 - step(0.5, abs(k - floor(v.agents + 0.5)))) * mOn * (1 - step(2.2, mA))
  const kd = sat(mA / 2.2)
  return 1 + 2.5 * dying * kd * kd
}

// 緩衝區 clock（17×1），各「時刻」為 0 代表還沒發生（緩衝區一開始全是 0）
//  0 轉盤相位、轉速、中子星程度、這回合已經忙了幾秒
//  1 上次看到的工具次數、這團物質出發時刻、從哪個角度捲進來、它的工具種類
//  2 下一顆行星用哪格、正被拖著的是第幾顆＋1、上次按下的時刻、上次按兩下的時刻
//  3–7 天體位置（x, y, 狀態改變時刻, 狀態）：3–5 行星、6 恆星、7 彗星
//      狀態 0 沒有、1 拖著、2 在飛、3 剛被吃、4 正被潮汐扯碎（恆星）
//  8–12 天體速度（x, y, 彗星：下次出現的時刻）
//  13 上次看到的出錯數、噴流開始、上次看到的壓縮數、吞盤開始
//  14 上次看到的子代理數、併入時刻、潮汐瓦解時刻
//  15 三顆小黑洞的存在程度
//  16 模型配色（rgb）與配色強度
//  17 上一格在不在忙、累積回合數、工具呼叫速率（20 秒衰減）、類星體時刻
//  18 四個超新星時刻（第 5、15、50、100 回合）
//  19 三顆熱點各自出現的時刻、下一顆用哪格
//  20–21 整個畫面共用、每格只算一次的數字（省得每個像素重算）：
//      20 光子環閃光、潮汐瓦解增亮、自轉量、類星體亮度  21 壓縮的收縮、反彈、變暗、重新長出
//      22 併入閃光、併入重力波強度、壓縮衝擊波強度、出錯噴流強度  23 噴流偏類星體多少、噴流長度、盤被吸入量、盤吞到哪
const POS = 3
const VEL = 8
const clock: Buffer = buffer({ size: [24, 1], float: 32, filter: 'nearest' }, (p): vec4 => {
  const ci = floor(p.cell.x + 0.1)
  const c0 = clock.at(vec2(0, 0))
  const c1 = clock.at(vec2(1, 0))
  const ctl = clock.at(vec2(2, 0))
  const R = radius()
  const C = center()
  const mode = floor(v.mode + 0.5)
  const look = floor(v.look + 0.5)
  const flags = floor(look / 28)

  let pressing = 0
  let fresh = 0
  let g = vec2(0, 0)
  let gv = vec2(0, 0)
  for (const f of pointers) {
    const live = f.down * (1 - step(0.0001, f.gone))
    if (live > 0.5) {
      pressing = 1
      g = vec2(f.at)
      gv = vec2((f.at - f.was) / max(dt, 0.004))
      if (f.age < 0.0001 && f.over < 0.5) fresh = 1
    }
  }

  if (ci < 0.5) {
    const busy = bit(mode, 1)
    const omega = mix(c0.y, mix(0.3, 1.5, busy), min(1, dt * 1.5))
    const ph = mod(c0.x + dt * omega * 2.2, PI * 200)
    const cm = mix(c0.z, bit(mode, 4), min(1, dt * 0.25))
    const bt = mix(c0.w * max(0, 1 - dt * 0.5), c0.w + dt, busy)
    return vec4(ph, omega, cm, bt)
  }
  if (ci < 1.5) {
    const now = floor(v.calls + 0.5)
    const fired = step(0.5, abs(now - c1.x))
    return vec4(now, mix(c1.y, time, fired), mix(c1.z, lo(hash(now, 53)) * 2 * PI, fired), mix(c1.w, mod(floor(look / 4), 7), fired))
  }
  if (ci < 2.5) {
    // 0.35 秒內第二下＝按兩下：不生行星，改丟恆星
    const dbl = fresh * step(0.5, ctl.z) * (1 - step(0.35, time - ctl.z))
    if (dbl > 0.5) return vec4(ctl.x, 0, time, time)
    if (fresh > 0.5) return vec4(mod(ctl.x + 1, 3), ctl.x + 1, time, ctl.w)
    if (pressing < 0.5) return vec4(ctl.x, 0, ctl.z, ctl.w)
    return vec4(ctl)
  }
  if (ci > 19.5) {
    const ev = clock.at(vec2(13, 0))
    const cA = time - ev.w
    const cOn = step(0.5, ev.w) * (1 - step(5.5, cA))
    if (ci > 21.5) {
      const ev2 = clock.at(vec2(14, 0))
      const c17 = clock.at(vec2(17, 0))
      const jA = time - ev.y
      const jEnv = step(0.5, ev.y) * (1 - step(3, jA)) * smoothstep(0, 0.25, jA) * (1 - smoothstep(1.2, 2.8, jA))
      if (ci > 22.5) {
        const qA = time - c17.w
        const qNow = step(0.5, c17.w) * smoothstep(0, 0.4, qA) * (1 - smoothstep(4, 7, qA))
        const qk = qNow / max(qNow + jEnv, 0.001)
        const jLf = mix(1.5 + 6.5 * smoothstep(0, 0.6, jA), 2 + 9 * smoothstep(0, 1, time - c17.w), qk)
        const cPull = cOn * smoothstep(0, 0.78, cA) * (1 - smoothstep(0.8, 1.3, cA))
        const redge = mix(5.6, mix(mix(5.6, 1.9, sat(cA / 0.8)), 5.6, smoothstep(0.8, 5, cA)), cOn)
        return vec4(qk, jLf, cPull, redge)
      }
      const mA = time - ev2.y
      const mHit = mA - 2.2
      const mOn = step(0.5, ev2.y) * (1 - step(4.2, mA))
      const mBoom = mOn * step(0, mHit) * (1 - smoothstep(0, 1.2, mHit))
      const mWave = 18 * mOn * step(0, mHit) * (1 - smoothstep(0.2, 2, mHit))
      const sA = cA - 0.85
      const cWave = 24 * cOn * step(0, sA) * (1 - smoothstep(0.2, 2.2, sA))
      return vec4(mBoom, mWave, cWave, jEnv)
    }
    if (ci > 20.5) {
      const sA = cA - 0.85
      const collapse = cOn * smoothstep(0, 0.8, cA) * (1 - smoothstep(0.85, 1, cA))
      const rebound = cOn * step(0, sA) * exp(-sA * 2.5)
      const cDim = 1 - 0.75 * cOn * sat(cA / 0.8) * sat(cA / 0.8) * (1 - smoothstep(0.76, 0.88, cA))
      const regrow = cOn * smoothstep(0.9, 1.5, cA) * (1 - smoothstep(2.5, 5.5, cA))
      return vec4(collapse, rebound, cDim, regrow)
    }
    const ev2 = clock.at(vec2(14, 0))
    const c17 = clock.at(vec2(17, 0))
    const age = time - c1.y
    let flash = smoothstep(1.6, 1.8, age) * (1 - smoothstep(1.8, 2.6, age)) * step(0.5, c1.y)
    for (let i = 0; i < 3; i++) {
      const P = clock.at(vec2(POS + i, 0))
      flash = max(flash, (1 - step(0.5, abs(P.w - 3))) * (1 - smoothstep(0, 0.8, time - P.z)))
    }
    const mHit = time - ev2.y - 2.2
    const mOn = step(0.5, ev2.y) * (1 - step(4.2, time - ev2.y))
    const mBoom = mOn * step(0, mHit) * (1 - smoothstep(0, 1.2, mHit))
    const tA = time - ev2.z
    const tOn = step(0.5, ev2.z) * (1 - step(3.5, tA))
    const tdePulse = exp(-((tA - 0.15) * (tA - 0.15)) / 0.006) + exp(-((tA - 0.6) * (tA - 0.6)) / 0.006) + exp(-((tA - 1.05) * (tA - 1.05)) / 0.006)
    flash = max(flash, max(tdePulse * tOn, cOn * exp(-((cA - 0.85) * (cA - 0.85)) / 0.02)))
    flash = max(flash, mBoom * 1.6)
    const tdeGlow = 1 + 1.3 * tOn * (1 - smoothstep(0, 3.5, tA))
    // 自轉：越忙越快（0.3～0.9），跑越久再加一點；中子星時不轉
    const sp = (0.3 + 0.6 * sat((c0.y - 0.3) / 1.2) + 0.1 * smoothstep(30, 300, c0.w)) * (1 - c0.z)
    const qA = time - c17.w
    const quasar = step(0.5, c17.w) * smoothstep(0, 0.4, qA) * (1 - smoothstep(4, 7, qA))
    return vec4(flash, tdeGlow, sp, quasar)
  }
  if (ci > 18.5) {
    // 熱點：開始忙（送出訊息）的那一格，在下一格位置記下時刻
    const c17 = clock.at(vec2(17, 0))
    const c19 = clock.at(vec2(19, 0))
    const started = bit(mode, 1) * (1 - step(0.5, c17.x))
    const k = c19.w
    return vec4(
      mix(c19.x, time + 1, started * (1 - step(0.5, k))),
      mix(c19.y, time + 1, started * (1 - step(0.5, abs(k - 1)))),
      mix(c19.z, time + 1, started * step(1.5, k)),
      mod(k + started, 3),
    )
  }
  if (ci > 17.5) {
    const turns = clock.at(vec2(17, 0)).y
    const c18 = clock.at(vec2(18, 0))
    return vec4(
      mix(c18.x, time, step(4.5, turns) * (1 - step(0.5, c18.x))),
      mix(c18.y, time + 0.6, step(14.5, turns) * (1 - step(0.5, c18.y))),
      mix(c18.z, time + 1.2, step(49.5, turns) * (1 - step(0.5, c18.z))),
      mix(c18.w, time + 1.8, step(99.5, turns) * (1 - step(0.5, c18.w))),
    )
  }
  if (ci > 16.5) {
    const c17 = clock.at(vec2(17, 0))
    const busyNow = bit(mode, 1)
    const ended = step(0.5, c17.x) * (1 - busyNow)
    const fired = step(0.5, abs(floor(v.calls + 0.5) - c1.x))
    const rateQ = c17.z * exp(-dt / 20) + fired
    // 彩蛋：15 秒內吃掉 3 顆行星
    let eaten = 0
    for (let i = 0; i < 3; i++) {
      const P = clock.at(vec2(POS + i, 0))
      const done = 1 - step(0.5, P.w) * (1 - step(2.5, P.w))
      eaten = eaten + done * step(0.5, P.z) * step(time - 15, P.z)
    }
    const go = max(step(5.5, rateQ), step(2.5, eaten)) * max(step(20, time - c17.w), 1 - step(0.5, c17.w))
    return vec4(busyNow, c17.y + ended, rateQ * (1 - go), mix(c17.w, time, go))
  }
  if (ci > 15.5) {
    const model = mod(look, 4)
    const tc = model < 0.5 ? vec3(1, 1, 1) : model < 1.5 ? vec3(0.45, 1.25, 0.95) : model < 2.5 ? vec3(0.32, 0.68, 1.55) : vec3(1.15, 0.5, 1.2)
    const amt = step(0.5, model) * (model > 0.5 && model < 1.5 ? 0.85 : 0.82)
    const c16 = clock.at(vec2(16, 0))
    const k = mix(min(1, dt * 0.5), 1, step(c16.x + c16.y + c16.z, 0.001))
    return vec4(mix(vec3(c16.x, c16.y, c16.z), tc, k), mix(c16.w, amt, k))
  }
  if (ci > 14.5) {
    const c15 = clock.at(vec2(15, 0))
    const cur = vec3(c15.x, c15.y, c15.z)
    const tg = vec3(step(0.5, v.agents), step(1.5, v.agents), step(2.5, v.agents))
    const rate = vec3(mix(vec3(dt * 3, dt * 3, dt * 3), vec3(dt * 0.7, dt * 0.7, dt * 0.7), step(cur, tg)))
    return vec4(mix(cur, tg, min(vec3(1, 1, 1), rate)), 1)
  }
  if (ci > 13.5) {
    const c14 = clock.at(vec2(14, 0))
    const na = floor(v.agents + 0.5)
    const merged = step(na + 0.5, c14.x)
    const S = clock.at(vec2(POS + 3, 0))
    const starEat = (1 - step(0.5, abs(S.w - 3))) * (1 - step(0.05, time - S.z))
    const tde = starEat * step(1, time - c14.z)
    return vec4(na, mix(c14.y, time, merged), mix(c14.z, time, tde), 1)
  }
  if (ci > 12.5) {
    const c13 = clock.at(vec2(13, 0))
    const ev = floor(v.evts + 0.5)
    const ne = mod(ev, 32)
    const nc = floor(ev / 32)
    const fe = step(0.5, abs(ne - c13.x))
    const fc = step(0.5, abs(nc - c13.z))
    return vec4(ne, mix(c13.y, time, fe), nc, mix(c13.w, time, fc))
  }

  // 天體：位置格與速度格算同一套，各回自己那一半
  const isVel = step(7.5, ci)
  const b = ci - POS - 5 * isVel
  const P = clock.at(vec2(POS + b, 0))
  const V = clock.at(vec2(VEL + b, 0))
  const isPlanet = 1 - step(2.5, b)
  const isStar = 1 - step(0.5, abs(b - 3))
  const isComet = 1 - step(0.5, abs(b - 4))
  const Rs = R * mix(1, 0.22, c0.z)
  const GM = 100 * R * R * R
  let pos = vec2(P.x, P.y)
  let vel = vec2(V.x, V.y)
  let t0 = P.z
  let st = P.w
  let aux = V.z
  const mine = (1 - step(0.5, abs(ctl.y - (b + 1)))) * pressing * isPlanet
  const starNew = isStar * step(0.5, ctl.w) * step(t0 + 0.01, ctl.w)
  const cometNew = isComet * (1 - step(0.5, st)) * step(aux, time) * step(4, time) * (1 - bit(flags, 1))
  // 第一下生出的行星，若緊接著按了第二下，就換成恆星（行星收掉）
  const absorbed = isPlanet * step(0.5, st) * (1 - step(2.5, st)) * step(t0, ctl.w) * (1 - step(0.5, ctl.w - t0))
  if (mine > 0.5) {
    t0 = mix(time, P.z, 1 - step(0.5, abs(st - 1)))
    vel = vec2(mix(vec2(0, 0), mix(vel, gv, 0.35), 1 - step(0.5, abs(st - 1))))
    pos = vec2(g)
    st = 1
  } else if (absorbed > 0.5) {
    st = 0
    t0 = -100
  } else if (starNew > 0.5) {
    pos = vec2(mix(vec2(C + vec2(-4 * R, 2 * R)), g, pressing))
    const d0 = vec2(pos - C)
    const r0 = max(length(d0), 1)
    vel = vec2(vec2(d0.y, -d0.x) / r0 * sqrt(GM / r0) * 0.75)
    st = 2
    t0 = time
  } else if (cometNew > 0.5) {
    const h = hash(floor(time * 7), 91)
    const fromTop = step(0.5, hi(h))
    pos = vec2(mix(vec2(-40, size.y * (0.2 + 0.6 * lo(h))), vec2(size.x * (0.1 + 0.45 * lo(h)), size.y + 40), fromTop))
    const aim = vec2(C + vec2(-1, 1) * R * (2.5 + 3 * hi(h)))
    const dd = vec2(aim - pos)
    vel = vec2(dd / max(length(dd), 1) * (sqrt((2 * GM) / max(length(vec2(pos - C)), 1)) + 280))
    st = 2
    t0 = time
    aux = time + 25 + 20 * hi(h)
  } else if (st > 0.5 && st < 1.5) {
    const d0 = vec2(pos - C)
    const r0 = max(length(d0), 1)
    const tang = vec2(vec2(d0.y, -d0.x) / r0)
    vel = vec2(mix(vel, tang * sqrt(GM / r0) * 0.9, 1 - step(120, length(vel))))
    st = 2
    t0 = time
  } else if ((st > 1.5 && st < 2.5) || st > 3.5) {
    const h = min(dt, 0.05) * 0.5
    const drag = mix(mix(0.05, 0, isComet), 0.6, step(3.5, st))
    for (let k = 0; k < 2; k++) {
      const dd = vec2(pos - C)
      const r2 = dot(dd, dd) + R * R * 0.05
      let acc = vec2(dd * (-GM / (r2 * sqrt(r2))))
      // 行星彼此也拉一點（三體亂流）
      for (let j = 0; j < 3; j++) {
        const Q = clock.at(vec2(POS + j, 0))
        const od = vec2(pos - vec2(Q.x, Q.y))
        const o2 = dot(od, od) + R * R * 0.2
        const pull = isPlanet * step(0.5, abs(j - b)) * (1 - step(0.5, abs(Q.w - 2)))
        acc = vec2(acc + od * ((-GM * 0.04 * pull) / (o2 * sqrt(o2))))
      }
      // 小黑洞也有引力（每顆約大黑洞的 12%）
      for (let j = 0; j < 3; j++) {
        const hp = holeAt(j, C, R * 6.2, 0)
        const hd = vec2(pos - hp)
        const h2 = dot(hd, hd) + R * R * 0.09
        acc = vec2(acc + hd * ((-GM * 0.12 * step(j + 0.5, v.agents)) / (h2 * sqrt(h2))))
      }
      vel = vec2((vel + acc * h) * (1 - drag * h))
      pos = vec2(pos + vel * h)
    }
    const rr = length(vec2(pos - C))
    const outside = step(pos.x, -300) + step(size.x + 300, pos.x) + step(pos.y, -300) + step(size.y + 300, pos.y)
    if (time - t0 > 90) {
      st = 0
      t0 = -100
    } else if (rr < Rs * 1.02) {
      st = 3
      t0 = time
      // 從外面看永遠穿不過去：只留一點沿著邊緣的橫向漂移，之後越來越慢
      const dd0 = vec2(pos - C)
      const tn = vec2(vec2(-dd0.y, dd0.x) / max(length(dd0), 1))
      vel = vec2(tn * dot(vel, tn) * 0.25)
    } else if (outside > 0.5) {
      st = 0
      t0 = -100
    } else if (isStar > 0.5 && st < 2.5 && rr < R * 3.2) {
      st = 4
      t0 = time
    }
  } else if (st > 2.5 && st < 3.5) {
    pos = vec2(pos + vel * (exp(-(time - t0) * 2.2) * dt))
    const dF = vec2(pos - C)
    pos = vec2(C + dF * ((Rs * 1.02) / max(length(dF), 1)))
    if (time - t0 > mix(2.4, 0.9, isStar + isComet)) st = 0
  }
  return vec4(mix(vec4(pos.x, pos.y, t0, st), vec4(vel.x, vel.y, aux, 1), isVel))
})

// 軌跡（480×300，線性取樣；1.1.0 是 240×150，尾巴糊）：每格記一點顏色、逐格衰減；行星淡暖、恆星碎成亮帶、彗星藍尾背向黑洞
const TW = 480
const TH = 300
const trail: Buffer = buffer({ size: [480, 300], float: 16, filter: 'linear' }, (p): vec4 => {
  const prev = trail.at(p.cell)
  const R = radius()
  const C = center()
  const flags = floor(floor(v.look + 0.5) / 28)
  const wpt = vec2(vec2(p.cell + vec2(0.5, 0.5)) / vec2(TW, TH) * size)
  let add = vec3(0, 0, 0)
  for (let b = 0; b < 5; b++) {
    const P = clock.at(vec2(POS + b, 0))
    const flying = (1 - step(0.5, abs(P.w - 2))) + (1 - step(0.5, abs(P.w - 4)))
    const tearing = 1 - step(0.5, abs(P.w - 4))
    const at = vec2(P.x, P.y)
    const col = b < 2.5 ? vec3(0.5, 0.36, 0.25) * 0.5 * (1 - bit(flags, 4)) : b < 3.5 ? vec3(1, 0.72, 0.42) * mix(0.5, 2.2, tearing) : vec3(0.5, 0.75, 1) * 0.9
    const w = b < 2.5 ? R * 0.06 : b < 3.5 ? R * mix(0.08, 0.16, tearing) : R * 0.07
    const d = vec2(wpt - at)
    add = vec3(add + col * exp(-dot(d, d) / (w * w)) * flying)
    if (b > 3.5) {
      const away = vec2(vec2(at - C) / max(length(vec2(at - C)), 1))
      const tp = vec2(wpt - (at + away * R * 0.45))
      add = vec3(add + col * 0.7 * exp(-dot(tp, tp) / (R * R * 0.02)) * flying)
    }
  }
  return vec4(vec3(prev.x, prev.y, prev.z) * exp(-dt / 0.7) + add * min(1, dt * 20), 1)
})

// 一顆暗色行星：朝黑洞那一側被盤照亮一道亮邊；stretch 沿指向黑洞方向拉長。回傳（亮邊顏色, 遮住多少）
const planet = (pt: vec2, at: vec2, C: vec2, prad: number, stretch: number, redden: number) => {
  const pd = vec2(pt - at)
  const toC = vec2(C - at)
  const ux = vec2(toC / max(length(toC), 1))
  const uy = vec2(-ux.y, ux.x)
  const lx = dot(pd, ux) / (prad * stretch)
  const ly = (dot(pd, uy) * sqrt(stretch)) / prad
  const pr = length(vec2(lx, ly))
  const body = 1 - smoothstep(0.92, 1.05, pr)
  const lit = sat(lx / max(pr, 0.001)) * smoothstep(0.55, 1, pr) * body
  const rimC = mix(vec3(1, 0.86, 0.66), vec3(1, 0.32, 0.12), redden)
  const glowP = exp(-pr * pr * 0.9) * 0.08
  return vec4(rimC * (lit * 1.3 + glowP), body)
}

// 工具種類的顏色：1 指令藍、2 寫檔橘、3 網頁綠、4 讀取灰、5 對外紅、6 派工紫（0＝照盤色）
const kindColor = (k: number) =>
  k < 1.5 ? vec3(0.35, 0.6, 1) : k < 2.5 ? vec3(1, 0.55, 0.15) : k < 3.5 ? vec3(0.35, 1, 0.5) : k < 4.5 ? vec3(0.82, 0.82, 0.88) : k < 5.5 ? vec3(1, 0.3, 0.25) : vec3(0.72, 0.45, 1)

const world = picture(p => {
  // 壓縮：先縮、盤被吸進去變暗，0.85 秒反彈爆閃加衝擊波
  const ev = clock.at(vec2(13, 0))
  const cA0 = time - ev.w
  const cOn0 = step(0.5, ev.w) * (1 - step(5.5, cA0))
  const sA = cA0 - 0.85
  const sh = clock.at(vec2(20, 0))
  const sh2 = clock.at(vec2(21, 0))
  const collapse = sh2.x
  const rebound = sh2.y
  const R = radius() * (1 - 0.14 * collapse + 0.1 * rebound)
  const quasar = sh.w
  const C = center()
  const mode = floor(v.mode + 0.5)
  const waiting = bit(mode, 2)
  const flags = floor(floor(v.look + 0.5) / 28)
  const hot = smoothstep(0.85, 0.9, v.fill)
  const c0 = clock.at(vec2(0, 0))
  const ph = c0.x
  const cm = c0.z
  const Rs = R * mix(1, 0.22, cm)
  // 這回合忙越久越熱：30 秒開始、5 分鐘到頂
  const heatX = smoothstep(30, 300, c0.w)
  const tint = clock.at(vec2(16, 0))
  const fall = clock.at(vec2(1, 0))
  const age = time - fall.y
  const inFlight = step(0, age) * (1 - step(3.2, age)) * step(0.5, fall.y)
  const flash = sh.x
  const ev2 = clock.at(vec2(14, 0))
  const pres = clock.at(vec2(15, 0))
  const jA = time - ev.y
  const jOn = step(0.5, ev.y) * (1 - step(3, jA))
  const cA = time - ev.w
  const cOn = step(0.5, ev.w) * (1 - step(5.5, cA))
  const MERGE = 2.2
  const mA = time - ev2.y
  const sh3 = clock.at(vec2(22, 0))
  const sh4 = clock.at(vec2(23, 0))
  const mHit = mA - MERGE
  const mBoom = sh3.x
  const tdeGlow = sh.y

  // 重力波：按一下、子代理併入
  let pt = vec2(p.point)
  let bend = vec2(0, 0)
  let dil = 0
  const dm = vec2(p.point - C)
  const dmL = length(dm)
  // 很少發生的效果：整個畫面同一個條件，關著時整段跳過（GPU 不會分歧）
  if (sh3.y > 0.001) {
    const km = (dmL - max(mHit, 0) * 650) / 70
    pt = vec2(pt + vec2(dm / max(dmL, 1)) * (sh3.y * -2 * km * exp(-km * km)))
  }
  let ksG = 0
  if (cOn0 > 0.5) {
    const ks = (dmL - max(sA, 0) * 700) / (40 + max(sA, 0) * 30)
    ksG = exp(-ks * ks)
    pt = vec2(pt + vec2(dm / max(dmL, 1)) * (sh3.z * -2 * ks * ksG))
  }
  // 每按一下是新的一格，只看前兩格連點時重力波會少（1.2.0 試過，Bruce 反映），所以全看
  for (const f of pointers) {
    const dp = vec2(p.point - f.at)
    const dist = length(dp)
    const dir = vec2(dp / max(dist, 1))
    const k = (dist - f.age * 560) / 46
    const amp = 13 * f.down * (1 - smoothstep(0.1, 1, f.age))
    pt = vec2(pt + dir * (amp * -2 * k * exp(-k * k)))
    const m = 30 * hold(f)
    bend = vec2(bend - dp * ((m * m) / (dot(dp, dp) + m * m * 4)))
    dil = max(dil, exp(-dot(dp, dp) / (R * R * 2.6)) * hold(f) * (1 - f.down))
  }

  const d = vec2(pt - C)
  const r = length(d)
  const rn = r / R
  const rE = R * 1.45 * (1 - 0.65 * cm)
  const sp = sh.z
  // 參考系拖曳：越貼近陰影，星光被往旁邊帶得越多（1/r³，不用三角函數；Gemini 草稿的寫法）
  const fd = (sp * 0.38 * (R * R * R)) / max(r * r * r, R * R * R * 0.5)
  const q0 = vec2(C + d * (1 - (rE * rE) / max(r * r, 1)) + vec2(-d.y, d.x) * fd + bend)

  // 自轉把陰影接近我們那側壓成 D 字：r(φ) = 1 − 0.22(−cos φ)³，不轉時就是正圓（Gemini 草稿的寫法）
  const e = vec2(d.x * cos(TILT) + d.y * sin(TILT), -d.x * sin(TILT) + d.y * cos(TILT))
  const eK = vec2(e - vec2(0.11 * sp * R, 0))
  const rK = length(eK) / R
  const exK = eK.x / max(rK * R, 1)
  const kL = max(-exK, 0)
  const rn2 = rK / (1 - 0.22 * sp * kL * kL * kL)
  const s21 = sin(time * 2.1)
  const haloR = R * (2.4 + 4.4 * v.fill) * (1 - 0.6 * collapse)
  const out = max(rn2 - 1, 0) * R / haloR
  const pulse = 1 + 0.3 * hot * s21
  const halo = exp(-out * out) * (0.05 + 0.36 * v.fill) * pulse * (1 + 3 * rebound)

  const ct = cos(TILT)
  const st = sin(TILT)
  // 小黑洞（子代理）
  // 光環與光暈改在 minis（shapes）畫；這裡只留透鏡彎折與黑影
  let sDark = 0
  let sLens = vec2(0, 0)
  for (let k = 0; k < 3; k++) {
    const m = miniAt(k)
    const sd = vec2(pt - vec2(m.x, m.y))
    const rs = length(sd)
    const on = step(0.02, m.w)
    sLens = vec2(sLens - sd * ((m.z * m.z * 2.2 * on) / max(rs * rs, 1)))
    sDark = max(sDark, (1 - smoothstep(m.z - 1, m.z + 1, rs)) * on)
  }
  const ql = vec2(q0 + sLens)
  let col = vec3(spaceAt(p.point) + starsAt(ql))

  // 伴星：約 2 分鐘一圈；在黑洞後面時用彎折後的座標畫，自然變成光弧／整圈
  const th = time * 0.052 + 1.3
  const behind = step(0, sin(th))
  const comp = vec2(C + vec2(cos(th) * R * 8.5, sin(th) * R * 0.4 + R * 0.12))
  const cq = vec2(mix(p.point, ql, behind) - comp)
  const cr = R * 0.11
  const cqq = dot(cq, cq) / (cr * cr)
  const compI = (exp(-cqq) * 2.4 + exp(-cqq * 0.06) * 0.2) * (1 - bit(flags, 2))
  col = vec3(col + vec3(1, 0.93, 0.82) * compI)

  col = vec3(col + mix(vec3(1, 0.5, 0.16), vec3(1, 0.18, 0.08), hot) * halo * tdeGlow * (1 + 2.5 * mBoom + 2.5 * quasar))

  // 吸積盤
  const dc = vec2(e.x, e.y / 0.21)
  const rd = length(dc) / R
  const ang = atan(dc.y, dc.x)
  const rate = 1.5 / (rd * sqrt(rd) * 0.6 + 0.4)
  const phL = ph * (1 - 0.6 * dil)
  const c1 = fract(phL / (2 * PI))
  const c2 = fract(phL / (2 * PI) + 0.5)
  const w1 = 1 - abs(2 * c1 - 1)
  // 壓縮時紋路真的被往內吸（不只是被裁掉）
  const cPull = sh4.z
  const rdS = rd + cPull * 1.15
  const swirl =
    w1 * streaks(ang + phL * 0.5 + c1 * 2 * PI * rate, rdS) + (1 - w1) * streaks(ang + phL * 0.5 + c2 * 2 * PI * rate, rdS)
  const redge = sh4.w
  const eatM = mix(1, 1 - smoothstep(redge - 0.4, redge, rd), cOn)
  const cFront =
    cOn * smoothstep(redge - 0.9, redge - 0.25, rd) * (1 - smoothstep(redge - 0.25, redge + 0.1, rd)) * smoothstep(0.8, 1.1, cA) * (1 - smoothstep(3.8, 5, cA))
  const cDim = sh2.z
  const regrow = sh2.w
  // 燃料（5 小時額度）：用越多外緣越縮、越暗，快見底時只剩紋路最亮處
  const fuel = v.fuel
  const outer = 1 - smoothstep(mix(2.4, 3.8, fuel), mix(3.4, 5.6, fuel), rd)
  const sparse = mix(smoothstep(0.62, 0.9, swirl), 1, smoothstep(0.1, 0.45, fuel))
  // 盤內緣（ISCO）：轉越快越往內；內緣與陰影之間只剩稀疏的墜落光絲
  const isco = mix(1.95, 1.35, sp)
  const inner = smoothstep(isco - 0.15, isco + 0.15, rd)
  const gap = (1 - inner) * smoothstep(1.0, 1.12, rn2)
  const fil = smoothstep(0.78, 0.95, swirl) * gap * (0.35 + 0.3 * sp)
  const t = sat((5.4 - rd) / 3.6)
  const beam = 1 + 0.65 * -cos(ang)
  const lively = (0.85 + 0.3 * bit(mode, 1)) * (1 + 1.0 * heatX * t)
  const diskI =
    (inner * swirl + fil) * outer * sparse * beam * (0.55 + 1.1 * t * t) * lively * eatM * mix(0.35, 1, smoothstep(0, 0.5, fuel)) *
      (1 - 0.7 * cm) * (1 - 0.25 * dil) * tdeGlow * (1 + 0.5 * regrow + 1.2 * quasar) * cDim +
    cFront * 0.6 * outer * beam * inner
  let diskC = heat(sat(t * (1 - 0.6 * cm) * (1 - 0.35 * dil) * (1 + 0.3 * heatX + 0.5 * quasar)), max(hot, cm))
  // 模型配色：保留亮度、換色相；忙太久偏藍白
  const lum = dot(diskC, vec3(0.3, 0.55, 0.15))
  diskC = vec3(mix(diskC, vec3(tint.x, tint.y, tint.z) * lum, tint.w * (1 - cm)))
  diskC = vec3(mix(diskC, vec3(0.72, 0.88, 1.4) * lum * 1.35, min(0.92, heatX * (0.35 + 0.65 * t))))
  // 等你時盤暗下來，讓呼吸的光環跳出來
  diskC = vec3(diskC * (1 - 0.3 * waiting))
  const arcC = vec3(mix(heat(0.78, hot), vec3(tint.x, tint.y, tint.z) * 0.8, tint.w * (1 - cm)))

  // 工具呼叫捲進去的那團物質：顏色照工具種類；到內緣後凍結、轉紅、淡出
  const kb = sat(age / 1.8)
  const kk = kb * kb
  const fz = sat((age - 1.8) / 1.4)
  const bA = fall.z - kk * 3 * PI - 0.7 * (1 - 1 / (1 + max(age - 1.8, 0) * 2.5))
  const bd = vec2(dc / R - vec2(cos(bA), sin(bA)) * mix(4.8, isco - 0.05, kk))
  const blob = exp(-dot(bd, bd) / (0.16 + 0.2 * (1 - kb) - 0.08 * fz)) * inFlight * (1.2 + 2.2 * kk) * (1 - fz) * (1 - fz)
  const blobC = mix(mix(diskC, kindColor(fall.w), step(0.5, fall.w)), vec3(0.7, 0.084, 0.028), fz)
  // 熱點改在 spots（shapes）畫

  const shadow = (1 - smoothstep(R - 1.2, R + 1.2, rn2 * R)) * (1 - cm) + (1 - smoothstep(Rs - 1.2, Rs + 1.2, r)) * cm
  const back = smoothstep(-2, 2, e.y)
  col = vec3(col + (diskC * diskI + blobC * blob) * back * (1 - shadow))

  const phi = atan(e.y, e.x)
  const up = smoothstep(-0.35, 0.55, e.y / max(r, 1))
  const down = smoothstep(-0.35, 0.55, -e.y / max(r, 1))
  const arcTop = smoothstep(1.03, 1.07, rn2) * (1 - smoothstep(1.16, 1.42, rn2)) * up
  const arcLow = smoothstep(1.02, 1.06, rn2) * (1 - smoothstep(1.12, 1.3, rn2)) * down * 0.45
  const arcS = 0.8 + 0.2 * sin(phi * 3 - ph * 1.1)
  const arcBeam = 1 + 0.5 * -cos(phi)
  col = vec3(col + arcC * (arcTop + arcLow) * arcS * arcBeam * 0.9 * (1 - cm) * mix(0.4, 1, smoothstep(0, 0.4, fuel)))

  // 光子環；等你批准時約 3 秒一次呼吸式發亮
  const breathe = 1 + 3.2 * waiting * (0.5 + 0.5 * s21)
  // 光子環：轉的時候接近側更亮更細；外面再兩道細子環（光多繞一圈、兩圈），第一道在等你時跟著呼吸
  const appr = kL * sp
  const ring = exp(-((rn2 - 1.035) * (rn2 - 1.035)) / (0.00025 * (1 - 0.45 * appr))) * (1 + 0.7 * appr)
  const u1 = sat(1 - abs(rn2 - 1.07) / max(0.012, 1.3 / R))
  const u2 = sat(1 - abs(rn2 - 1.105) / max(0.009, 1.0 / R))
  const sub1 = u1 * u1 * u1
  const sub2 = u2 * u2 * u2
  const wb = waiting * (0.5 + 0.5 * s21)
  col = vec3(col + vec3(1, 0.9, 0.75) * ring * (1.4 + 2.4 * flash) * breathe * (1 + 0.7 * heatX) * (1 - cm))
  col = vec3(col + vec3(1, 0.86, 0.66) * ((sub1 * (0.35 + 2.6 * wb) + sub2 * (0.15 + 0.5 * wb)) * (1 + 0.5 * appr) * (1 - cm)))
  // 壓縮反彈後往外跑的一圈衝擊波
  col = vec3(col + vec3(0.875, 0.8, 0.725) * (ksG * ksG * ksG * 0.3 * cOn0 * step(0, sA) * (1 - smoothstep(0.2, 1.4, sA))))
  col = vec3(col + vec3(1, 0.66, 0.28) * exp(-max(rn2 - 1, 0) / 0.9) * 0.75 * wb * (1 - cm))

  // 軌跡、恆星碎片、彗星尾
  const tr = trail.at(vec2(p.point / size * vec2(TW, TH) - vec2(0.5, 0.5)))
  col = vec3(col + vec3(tr.x, tr.y, tr.z))

  // 行星、恆星、彗星頭改在 bodies（shapes）畫：只算它們所在的小方塊，不必每個像素都算

  // 事件視界：純黑
  col = vec3(col * (1 - shadow))

  // 中子星
  const nsCore = 1 - smoothstep(Rs * 0.85, Rs * 1.05, r)
  const nsGlow = exp(-r / (Rs * 1.6)) * 0.55
  const ba = 1.25 + 0.45 * sin(time * 2.5)
  const bu = vec2(cos(ba), sin(ba))
  const along = dot(d, bu)
  const across = abs(d.x * bu.y - d.y * bu.x)
  const bw = Rs * 0.35 + abs(along) * 0.09
  const beams = exp(-(across * across) / (bw * bw)) * exp(-abs(along) / (R * 4.5)) * step(Rs, r) * (0.55 + 0.25 * sin(time * 5))
  col = vec3(col + (vec3(0.75, 0.88, 1) * (nsCore * 2.2 + nsGlow + beams)) * cm)

  // 出錯噴流
  const nrm = vec2(-st, ct)
  const maj = vec2(ct, st)
  const jAl = dot(d, nrm)
  const jAc = dot(d, maj)
  // 出錯是藍白短噴流，類星體是金色長噴流：共用同一條噴流算式
  const jEnv = sh3.w
  const qk = sh4.x
  const jw = R * mix(0.12, 0.1, qk) + abs(jAl) * mix(0.06, 0.045, qk)
  const jL = R * sh4.y
  const jet = exp(-(jAc * jAc) / (jw * jw)) * exp(-abs(jAl) / jL) * smoothstep(R * 0.9, R * 1.4, abs(jAl)) * (jEnv * 1.6 + quasar * 1.4)
  col = vec3(col + mix(vec3(0.55, 0.75, 1), vec3(1, 0.85, 0.6), qk) * jet)


  // 盤的前半
  const front = 1 - back
  const nearH = 1 - smoothstep(R * 1.05, R * 1.5, r)
  col = vec3(col * (1 - sat(diskI * 1.4) * front * nearH) + (diskC * diskI + blobC * blob) * front)

  // 小黑洞最上層
  col = vec3(col * (1 - sDark))

  const mapped = vec3(vec3(1, 1, 1) - exp(-col * 1.35))
  return vec4(mapped, 1)
})


// 天體（shapes）：每顆只畫自己的小方塊，App 依「可能蓋到的面積」計價，比在 world 逐像素算省很多。
// 0 左上固定那顆行星、1–3 丟出去的行星、4 恆星、5 彗星頭。畫在最上層（world 已做完色調對應，這裡照同一條曲線）
const QX = [-1, 1, -1, 1, 1, -1]
const QY = [-1, -1, 1, -1, 1, 1]
const tone = (c: vec3) => vec3(vec3(1, 1, 1) - exp(-c * 1.35))
const bodies = shapes(
  { count: 6, instances: 6, cover: 0.13 },
  (vi, n) => {
    const R = radius()
    const C = center()
    const prad = max(R * 0.075, 4)
    const P = clock.at(vec2(POS + max(n - 1, 0), 0))
    const isPark = 1 - step(0.5, n)
    const isPl = step(0.5, n) * (1 - step(3.5, n))
    const isSt = 1 - step(0.5, abs(n - 4))
    const isKo = 1 - step(0.5, abs(n - 5))
    const park = vec2(C + vec2(-3.6 * R, 1.25 * R + 6 * sin(time * 0.35)))
    const at = vec2(mix(vec2(P.x, P.y), park, isPark))
    const near = sat((2.4 * R - length(vec2(at - C))) / (1.3 * R)) * step(1.5, P.w) * isPl
    const stretch = 1 + 3 * near * near
    // 被吃掉的行星（狀態 3）留在邊緣 2.4 秒，越來越淡
    const fzP = sat((time - P.z) / 2.4)
    const plOn = step(0.5, P.w) * (1 - step(2.5, P.w)) + (1 - step(0.5, abs(P.w - 3))) * (1 - fzP) * (1 - fzP)
    const stOn = (1 - step(0.5, abs(P.w - 2))) + (1 - step(0.5, abs(P.w - 4))) * (1 - smoothstep(0, 1.4, time - P.z))
    const koOn = 1 - step(0.5, abs(P.w - 2))
    const on = isPark + isPl * plOn + isSt * stOn + isKo * koOn
    const half = prad * (isPark * 2.4 + isPl * 2.3 * stretch + isSt * 10.5 + isKo * 5.2)
    const toC = vec2(C - at)
    const ang = atan(toC.y, toC.x)
    const off = vec2(QX[vi]! * half, QY[vi]! * half)
    return {
      at: vec2((vec2(at + off) / size) * 2 - 1),
      a: vec4(off.x, off.y, isSt + 2 * isKo, half),
      b: vec4(on, near, stretch, ang),
      hide: on < 0.01,
    }
  },
  s => {
    const R = radius()
    const prad = max(R * 0.075, 4)
    const pd = vec2(s.a.x, s.a.y)
    const kind = floor(s.a.z + 0.5)
    const on = s.b.x
    const edge = 1 - smoothstep(0.75, 1, max(abs(pd.x), abs(pd.y)) / s.a.w)
    if (kind < 0.5) {
      const ux = vec2(cos(s.b.w), sin(s.b.w))
      const uy = vec2(-ux.y, ux.x)
      const stretch = s.b.z
      const lx = dot(pd, ux) / (prad * stretch)
      const ly = (dot(pd, uy) * sqrt(stretch)) / prad
      const pr = length(vec2(lx, ly))
      const body = 1 - smoothstep(0.92, 1.05, pr)
      const lit = sat(lx / max(pr, 0.001)) * smoothstep(0.55, 1, pr) * body
      const rimC = mix(vec3(1, 0.86, 0.66), vec3(1, 0.32, 0.12), s.b.y)
      const glowP = exp(-pr * pr * 0.9) * 0.08 * edge
      return vec4(tone(vec3(rimC * (lit * 1.3 + glowP))) * on, body * 0.92 * on)
    }
    if (kind < 1.5) {
      const srad = prad * 1.5
      const sq = dot(pd, pd) / (srad * srad)
      return vec4(tone(vec3(vec3(1, 0.95, 0.85) * (exp(-sq) * 2.5 + exp(-sq * 0.08) * 0.25 * edge))) * on, 0)
    }
    const kq2 = dot(pd, pd) / (prad * prad)
    return vec4(tone(vec3(vec3(0.75, 0.88, 1) * (exp(-kq2 * 2) * 2 + exp(-kq2 * 0.15) * 0.2 * edge))) * on, 0)
  },
)

// 小黑洞的光子環與光暈（shapes）：每顆只畫半徑 4.5 倍的方塊，外緣淡出
const minis = shapes(
  { count: 6, instances: 3, cover: 0.2 },
  (vi, k) => {
    const m = miniAt(k)
    const half = m.z * 4.5
    const off = vec2(QX[vi]! * half, QY[vi]! * half)
    return {
      at: vec2((vec2(vec2(m.x, m.y) + off) / size) * 2 - 1),
      a: vec4(off.x, off.y, m.z, half),
      b: vec4(m.w, miniBoost(k), 0, 0),
      hide: m.w < 0.02,
    }
  },
  s => {
    const sr = s.a.z
    const rs = length(vec2(s.a.x, s.a.y))
    const sz = min(1, s.a.z / max(radius() * 0.24, 0.5))
    const edge = 1 - smoothstep(0.6, 1, rs / s.a.w)
    const sring = exp(-((rs / sr - 1.08) * (rs / sr - 1.08)) / 0.004)
    const shalo = exp(-max(rs - sr, 0) / (sr * 1.4)) * 0.4 * s.b.y * edge
    const outside = smoothstep(sr - 1, sr + 1, rs)
    return vec4(tone(vec3((vec3(1, 0.86, 0.62) * sring * 1.3 + vec3(1, 0.5, 0.18) * shalo) * sz * outside)), 0)
  },
)

// 超新星殘骸（shapes）：第 5、15、50、100 回合各一團，在畫面右半的四個角落；先爆閃，再慢慢長成一團絲狀星雲
const NX = [0.88, 0.56, 0.96, 0.62]
const NY = [0.9, 0.88, 0.3, 0.14]
const novae = shapes(
  { count: 6, instances: 4, cover: 0.06 },
  (vi, k) => {
    const R = radius()
    const c18 = clock.at(vec2(18, 0))
    const t0 = k < 0.5 ? c18.x : k < 1.5 ? c18.y : k < 2.5 ? c18.z : c18.w
    const a = time - t0
    const on = step(0.5, t0) * step(0, a)
    const half = R * 1.55
    const at = vec2(size.x * (k < 0.5 ? NX[0]! : k < 1.5 ? NX[1]! : k < 2.5 ? NX[2]! : NX[3]!), size.y * (k < 0.5 ? NY[0]! : k < 1.5 ? NY[1]! : k < 2.5 ? NY[2]! : NY[3]!))
    const off = vec2(QX[vi]! * half, QY[vi]! * half)
    return {
      at: vec2((vec2(at + off) / size) * 2 - 1),
      a: vec4(off.x, off.y, a, half),
      b: vec4(on, k + 1, R, 0),
      hide: on < 0.5,
    }
  },
  s => {
    const v2 = vec2(s.a.x, s.a.y)
    const a = s.a.z
    const kk = s.b.y
    const R = s.b.z
    const dd = dot(v2, v2)
    const flash = exp(-((a - 0.25) * (a - 0.25)) / 0.08) * exp(-dd / (R * R * 0.02)) * 3 + exp(-a * 0.9) * exp(-dd / (R * R * 0.6)) * 0.5
    const sz = R * (0.1 + 0.7 * (1 - exp(-a / 9)))
    const dist = sqrt(dd)
    const r = dist / sz
    const u = vec2(v2.x / sz, v2.y / sz)
    const w1 = sin(u.x * 4.3 + kk * 1.7 + 1.3 * sin(u.y * 3.1 + kk)) * sin(u.y * 3.9 - kk * 2.3 + 1.3 * sin(u.x * 2.7 - kk))
    const w2 = sin(u.x * 9.1 + u.y * 5.3 + kk * 0.9 + 2 * w1) * sin(u.y * 8.3 - u.x * 4.1 - kk)
    const rr = r * (1 + 0.08 * w1)
    const rim = exp(-((rr - 0.78) * (rr - 0.78)) / 0.06) * (0.7 + 0.3 * w1)
    const fill = exp(-(rr * rr) / 0.4) * (0.6 + 0.25 * w1 + 0.15 * w2)
    const core = exp(-(r * r) / 0.05)
    const rimC = mix(vec3(1, 0.3, 0.35), vec3(1, 0.55, 0.3), fract(kk * 0.37))
    const fillC = mix(vec3(0.35, 0.75, 1), vec3(0.5, 0.95, 0.8), fract(kk * 0.61))
    const edge = 1 - smoothstep(0.7, 1, dist / s.a.w)
    const c = vec3((rimC * rim * 0.32 + fillC * fill * 0.2 + vec3(0.8, 0.9, 1) * core * 0.12) * smoothstep(0.2, 1.5, a) + vec3(1, 0.95, 0.85) * flash)
    return vec4(tone(vec3(c * edge)), 0)
  },
)

// 熱點（shapes）：每送出一則訊息一顆，繞著盤內緣外側轉，幾分鐘淡掉；轉到黑洞正後方時被陰影擋住
const spots = shapes(
  { count: 6, instances: 3, cover: 0.03 },
  (vi, k) => {
    const R = radius()
    const C = center()
    const c0 = clock.at(vec2(0, 0))
    const c19 = clock.at(vec2(19, 0))
    const sh = clock.at(vec2(20, 0))
    const sh2 = clock.at(vec2(21, 0))
    const st0 = k < 0.5 ? c19.x : k < 1.5 ? c19.y : c19.z
    const sa = time - (st0 - 1)
    const cm = c0.z
    const sp = sh.z
    const Rq = R * (1 - 0.14 * sh2.x + 0.1 * sh2.y)
    const rr = mix(1.95, 1.35, sp) + 0.25
    const a = k * 2.1 + 1 - sa * 1.25
    const ex = cos(a) * rr * Rq
    const ey = sin(a) * rr * Rq * 0.21
    const ct = cos(TILT)
    const st = sin(TILT)
    const dd = vec2(ex * ct - ey * st, ex * st + ey * ct)
    const waiting = bit(floor(v.mode + 0.5), 2)
    const amp =
      step(0.5, st0) * (1 - step(300, sa)) * (0.9 + 1.5 * exp(-sa * 1.5)) * exp(-sa / 120) * smoothstep(0, 0.3, sa) * (1 + 0.65 * -cos(a)) *
      (1 - cm) * (1 - 0.3 * waiting) * sh2.z
    const half = R * 0.5
    const off = vec2(QX[vi]! * half, QY[vi]! * half)
    return {
      at: vec2((vec2(vec2(C + dd) + off) / size) * 2 - 1),
      a: vec4(off.x, off.y, Rq, half),
      b: vec4(amp, dd.x, dd.y, sp),
      hide: amp < 0.01,
    }
  },
  s => {
    const ct = cos(TILT)
    const st = sin(TILT)
    const o = vec2(s.a.x, s.a.y)
    const e = vec2(o.x * ct + o.y * st, -o.x * st + o.y * ct)
    const q = vec2(vec2(e.x, e.y / 0.21) / s.a.z)
    const edge = 1 - smoothstep(0.7, 1, max(abs(o.x), abs(o.y)) / s.a.w)
    // 在黑洞後方、落在 D 字陰影裡的部分被擋住（跟 world 同一條陰影算式）
    const R = s.a.z
    const sp = s.b.w
    const dp = vec2(vec2(s.b.y, s.b.z) + o)
    const ep = vec2(dp.x * ct + dp.y * st, -dp.x * st + dp.y * ct)
    const eK = vec2(ep - vec2(0.11 * sp * R, 0))
    const rK = length(eK) / R
    const kL = max(-eK.x / max(rK * R, 1), 0)
    const rn2 = rK / (1 - 0.22 * sp * kL * kL * kL)
    const vis = 1 - (1 - smoothstep(R - 1.2, R + 1.2, rn2 * R)) * smoothstep(-2, 2, ep.y)
    return vec4(tone(vec3(vec3(1, 0.92, 0.78) * (exp(-dot(q, q) / 0.035) * s.b.x * edge * vis))), 0)
  },
)

export default shader({ fps: 30, passes: [clock, trail, world, novae, spots, bodies, minis] })
