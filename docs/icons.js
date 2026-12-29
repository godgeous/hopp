// Hopp's eight icons, drawn in a circle of radius 50 around 0,0
const Icons = (() => {
  const names = ['Buddy', 'Together', 'Pinwheel', 'Open door', 'Parcel', 'Pulse', 'Lighthouse', 'Spring']
  const disc = ['#FF6F59', '#4A3FD1', '#CFE9FF', '#0F4A52', '#3F5BF6', '#D91E4A', '#17456B', '#FFCE3A'], ring = ['#FFFFFF', '#FFE9C9', '#24557A', '#FFD98A', '#FFE2AC', '#FFD3DC', '#FFE08A', '#7A2350']
  const PI = Math.PI, { sin, cos, abs, max, min, sqrt } = Math
  const cut = x => max(0, min(1, x)), mix = (a, b, k) => a + (b - a) * k, ease = x => { x = cut(x); return x * x * (3 - 2 * x) }
  const pop = x => { x = cut(x) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x }
  let g, m

  // ---- tools ----
  function faded(a, draw) { const old = g.globalAlpha; g.globalAlpha = old * cut(a); draw(); g.globalAlpha = old }
  function oval(x, y, rx, ry, c) { if (rx > 0 && ry > 0) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 2 * PI); g.fillStyle = c; g.fill() } }
  const circle = (x, y, r, c) => oval(x, y, r, r, c)
  function shape(c, ...p) { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fillStyle = c; g.fill() }
  function round(x, y, w, h, r, c, a = 1) { if (w < .2 || h < .2) return; faded(a, () => { g.beginPath(); g.roundRect(x, y, w, h, min(r, w / 2, h / 2)); g.fillStyle = c; g.fill() }) }
  function stroke(c, w) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke() }
  function arc(x, y, r, from, sweep, c, w) { g.beginPath(); g.arc(x, y, r, from * PI / 180, (from + sweep) * PI / 180); stroke(c, w) }
  function turned(x, y, a, draw) { g.save(); g.translate(x, y); g.rotate(a); draw(); g.restore() }
  function smile(x, y, s, k, w, c) { if (k <= 0) return; for (const i of [-1, 1]) circle(x + i * .5 * s, y - .45 * s, w * .6 * k, c); arc(x, y, .8 * s, 90 - 65 * k, 130 * k, c, w) }
  function sheet(x, y, size) {
    g.save(); g.translate(x, y); g.scale(size, size)
    shape('#FFFFFF', -9, -12, 4, -12, 10, -6, 10, 12, -9, 12); shape('#B9C0D0', 4, -12, 4, -6, 10, -6)
    for (let i = 0; i < 3; i++) { const e = i === 2 ? 1.5 : 5.5; shape('#B9C0D0', -5.5, i * 4 - 1, e, i * 4 - 1, e, i * 4 + .7, -5.5, i * 4 + .7) }
    g.restore()
  }

  // ---- the designs ----
  function buddy() {
    const dark = '#3B1220', look = sin(m.time * .9) * cos(m.time * .37) * 4 * (1 - m.over) * (1 - m.done) + m.send * sin(m.time * 3) * 3, up = -4 * m.over, chew = m.send * sin(m.time * 13), shut = m.time % 3.4 < .13 && m.over < .5 ? .12 : 1
    g.save(); g.translate(0, -m.done * abs(sin(cut(m.sinceDone / .9) * PI * 2)) * 7)
    circle(-27, 12, 6, '#FF9A86'); circle(27, 12, 6, '#FF9A86')
    for (const x of [-15, 15]) {
      if (m.done > .5) { arc(x, -5, 8, 194, 152, dark, 4.5); continue }
      oval(x, -9, 11.5, 11.5 * shut, '#FFFFFF'); oval(x + look, -9 + (up + 1) * shut, 6, 6 * shut, dark); oval(x + look + 2, -9 + (up - 1.5) * shut, 2, 2 * shut, '#FFFFFF')
    }
    if (m.over > .05) oval(0, 18, mix(7, 13, m.over), mix(2, 13, m.over), dark)
    else if (m.send > .3) oval(chew * 2, 16, 8 + chew * 2, 3.5 - chew * 1.5, dark)
    else { const w = mix(9, 14, m.done); g.beginPath(); g.moveTo(-w, 12); g.quadraticCurveTo(0, mix(21, 32, m.done), w, 12); g.quadraticCurveTo(0, mix(16, 14, m.done), -w, 12); g.fillStyle = dark; g.fill() }
    if (m.over > .5) oval(0, 25, 7, 4, '#FF9A86')
    g.restore()
  }

  function together() {
    const apart = mix(mix(12.5 + sin(m.time * 1.6) * 1.6, 21, m.over), 0, ease(m.done)), r = mix(20, 24, ease(m.done)), more = m.send * sin(m.time * 6) * 1.2, a = r + more, b = r - more
    circle(-apart, 0, a, '#FF7A59'); circle(apart, 0, b, '#45C4F0')
    g.save(); g.beginPath(); g.arc(-apart, 0, a, 0, 2 * PI); g.clip(); circle(apart, 0, b, '#FFF0D2'); g.restore()
    if (m.send > .05) for (let i = 0; i < 3; i++) { const k = (m.time * .9 + i / 3) % 1; circle(mix(-26, 26, k), -sin(k * PI) * 9, 3.4 * sin(k * PI) * m.send, '#221D4F') }
    smile(0, 0, 11, m.done, 4.5, '#221D4F')
  }

  function pinwheel() {
    const blade = ['#EF4056', '#FFC531', '#19A693', '#3478E5'], under = ['#B9243A', '#E09A0C', '#0D7568', '#1F52AD']
    const turn = sin(m.time * 1.1) * .14 * (1 - m.send) - m.over * .75 + m.since * 8.38 + m.done * sin(m.sinceDone * 11) * .3 * Math.exp(-m.sinceDone * 3.2), size = 1 + m.over * .08
    g.save(); g.rotate(turn); g.scale(size, size)
    for (let i = 0; i < 4; i++, g.rotate(PI / 2)) {
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -36); g.quadraticCurveTo(22, -36, 27, -20); g.quadraticCurveTo(17, -9, 0, 0); g.fillStyle = blade[i]; g.fill()
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(17, -9, 27, -20); g.quadraticCurveTo(20, -1, 0, 0); g.fillStyle = under[i]; g.fill()
    }
    g.restore()
    circle(0, 0, 5.5 + (m.done > 0 ? 8.5 * pop(m.done) : 0), '#FFFFFF')
    if (m.done > .05) smile(0, 0, 7, m.done * 1.2 - .2, 3, '#24557A'); else circle(0, 0, 2.4, '#24557A')
  }

  function arch(x, w, bottom, drop, c) {
    const high = w > 40 ? 21 : 17
    g.beginPath(); g.moveTo(x, bottom); g.lineTo(x, -15); g.ellipse(x + w / 2, -15, w / 2, high, 0, PI, 2 * PI); g.lineTo(x + w, bottom + drop); g.closePath(); g.fillStyle = c; g.fill()
  }
  function door() {
    const open = mix(mix(.34 + sin(m.time * 1.3) * .05, .96, max(m.over, m.send * .8)), 0, ease(m.done)), edge = 34 * (1 - open * .86), drop = open * 7
    if (open > .02) shape('#2F6A5F', 17 - 34 * open, 27, 17, 27, 17 + 13 * open, 39, 14 - 34 * open, 39)
    arch(-21, 42, 27, 0, '#0A353B'); arch(-17, 34, 27, 0, '#FFD98A')
    if (m.send > .05) for (let i = 0; i < 3; i++) { const k = (m.time * .8 + i / 3) % 1, w = 8 * (1 - k); turned(mix(13, 3, k), mix(18, -12, k), k * 1.5, () => round(-w / 2, -w * .6, w, w * 1.2, 1.5, '#FFFFFF')) }
    arch(-17, edge, 27, drop, '#E8553A')
    round(-17 + edge * .2, -14, edge * .6, 16, 2, '#0A353B', .25); round(-17 + edge * .2, 7, edge * .6, 14, 2, '#0A353B', .25)
    circle(-17 + edge * .87, 4, 2.3 * (1 - open * .4), '#FFD98A')
    if (m.done > 0) { circle(0, -3, 13 * pop(m.done), '#FFD98A'); smile(0, -3, 7, m.done * 1.2 - .2, 3, '#0F4A52') }
  }

  function parcel() {
    const hop = -abs(sin(m.time * 7)) * 6 * m.send, open = max(m.over, .16 + sin(m.time * 1.7) * .07) * (1 - m.send) * (1 - m.done), q = 1 + m.send * sin(m.time * 14) * .04
    if (m.send > .05) for (let i = 0; i < 3; i++) { const k = (m.time * 1.7 + i * .37) % 1; round(-28 - k * 14, -8 + i * 11, 11, 2.6, 1.3, '#FFFFFF', m.send * .7 * (1 - k)) }
    oval(0, 29, 24 + hop * .8, 3.4, '#2C43C9')
    g.save(); g.translate(m.send * 3, hop + 6); g.scale(1 / q, q)
    if (open > .02) shape('#8F5A26', -22, -14, 22, -14, 18, -14 - 9 * open, -18, -14 - 9 * open)
    if (m.over > .05) sheet(0, -18 - 3 * m.over, .8 * m.over)
    round(-22, -14, 44, 36, 3, '#F0B563'); shape('#E09F49', 8, -14, 22, -14, 22, 22, 8, 22); shape('#FFE2AC', -5, -14, 5, -14, 5, 22, -5, 22)
    for (const k of [-1, 1]) shape('#FFCB80', k * 22, -14, k * open * 32, -14 - open * 14, k * open * 30, -10 - open * 14, k * 22, -9)
    if (m.done > 0) { circle(0, 5, 13 * pop(m.done), '#FFFFFF'); smile(0, 5, 7, m.done * 1.2 - .2, 3, '#3F5BF6') }
    g.restore()
  }

  function pulse() {
    const calm = [16, 30, 42, 30, 16], cup = [40, 24, 14, 24, 40], low = [0, 8, 13, 8, 0], grin = [-9, 5, 10, 5, -9]
    for (let i = 0; i < 5; i++) {
      const run = max(0, cos(m.time * 7 - i * 1.1)); let h = mix(mix(calm[i] + sin(m.time * 2 + i * .9) * 5, cup[i], m.over), 16 + 26 * run * run, m.send), y = low[i] * m.over
      if (m.done > 0) { const k = pop(m.done * 1.5 - i * .1); h = mix(h, 15, k); y = mix(y, grin[i], k) }
      round((i - 2) * 12 - 3.9, y - h / 2, 7.8, h, 3.9, '#FFFFFF', m.done > 0 ? 1 : mix(1, .45 + .55 * cut(m.part * 5 - i), m.send))
    }
  }

  function beam(angle, half, strength) {
    const p = [0, -20]
    for (let i = 0; i < 6; i++) { const a = angle + half * (i / 2.5 - 1), s = sin(a), far = 20 * s + sqrt(400 * s * s + 2100); p.push(cos(a) * far, s * far - 20) }
    faded(strength, () => shape('#FFE08A', ...p))
  }
  function lighthouse() {
    const z = cos(m.time * 1.1), calm = (1 - m.over) * (1 - m.done)
    if (calm > .02) beam(z > 0 ? -.06 : PI + .06, .2 * abs(z) + .03, (.25 + .6 * abs(z)) * calm)
    if (m.over > .02) beam(-PI / 2, .42 * m.over, .85 * m.over)
    if (m.done > .02) for (let i = 0; i < 8; i++) beam(i * PI / 4 + m.sinceDone * .7, .17 * m.done, .8 * m.done)
    shape('#FFFFFF', -8, -13, 8, -13, 12, 24, -12, 24); shape('#EF4B4B', -9.1, -3, 9.1, -3, 10.2, 7, -10.2, 7); shape('#EF4B4B', -11.2, 16, 11.2, 16, 12, 24, -12, 24)
    round(-11, -16, 22, 4, 1.5, '#0E2D47'); round(-6, -26, 12, 11, 1, '#FFE08A'); shape('#EF4B4B', -9, -25, 9, -25, 0, -35)
    g.beginPath(); for (let i = 0; i < 19; i++) { const x = mix(-43.9, 43.9, i / 18); g.lineTo(x, 24 + sin(x * .16 + m.time * 2) * 1.8 * cut((44 - abs(x)) / 6)) }
    g.arc(0, 0, 50, 28.7 * PI / 180, 151.3 * PI / 180); g.closePath(); g.fillStyle = '#2F8FB5'; g.fill()
    if (m.send > .02) { const x = mix(-34, 34, m.part), y = 26 + sin(m.time * 4); faded(m.send, () => { shape('#0E2D47', x - 11, y, x + 11, y, x + 7, y + 7, x - 7, y + 7); shape('#FFFFFF', x - 1, y - 2, x - 1, y - 18, x + 10, y - 2) }) }
  }

  function spring() {
    const step = m.since / .72, u = ease(cut(step % 1 * 1.15)), leap = m.done * abs(sin(cut(m.sinceDone / 1.1) * PI * 2)) * 13, gap = mix(mix(5 + sin(m.time * 2.2) * .7, 2.9, m.over), 4.2, m.send) + leap * .13, back = Math.floor(step) % 2 === 0 ? 1 : -1
    for (let i = 0; i < 8; i++) {
      const done = cut(u * 1.8 - (1 - i / 7) * .8), k = back > 0 ? done : 1 - done
      turned(mix(-15, 15, k) * m.send, 24 - leap * .5 - mix(i, 7 - i, m.send > 0 ? done : 0) * gap - sin(done * PI) * 24 * m.send, back * done * PI * m.send, () => { g.beginPath(); g.ellipse(0, 0, 17, 6.2, 0, 0, 2 * PI); stroke(i % 2 ? '#FF5C8A' : '#C22A63', 4.2) })
    }
  }

  const all = [buddy, together, pinwheel, door, parcel, pulse, lighthouse, spring]
  // moment: time, over, send, part, done, sinceDone, since
  function draw(context, icon, x, y, radius, moment) {
    g = context; m = moment
    const q = 1 + .03 * m.over + m.done * .05 * sin(cut(m.sinceDone / .5) * PI), b = icon === 0 ? m.send * sin(m.time * 13) * .02 : 0
    g.save(); g.translate(x, y); g.scale(radius / 50 * (q + b), radius / 50 * (q - b))
    circle(0, 0, 50, disc[icon]); all[icon]()
    if (m.send > .02) faded(m.send, () => arc(0, 0, 46, -90, max(1, 360 * m.part), ring[icon], 3.6))
    g.restore()
  }
  return { names, draw }
})()
