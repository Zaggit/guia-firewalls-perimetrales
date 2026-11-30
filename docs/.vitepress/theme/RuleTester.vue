<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

type Packet = { label: string; dst: string; port: number; proto: string; zone: 'wan' | 'dmz' | 'fw' }
type Rule = { n: number; action: 'pass' | 'block'; proto: string; dst: string; port: string; desc: string; test: (p: Packet) => boolean }

const rules: Rule[] = [
  { n: 1, action: 'pass', proto: 'TCP', dst: 'Este firewall', port: '443', desc: 'Panel web', test: p => p.zone === 'fw' && p.port === 443 },
  { n: 2, action: 'pass', proto: 'TCP', dst: 'DMZ net', port: '22', desc: 'SSH a la DMZ', test: p => p.zone === 'dmz' && p.port === 22 },
  { n: 3, action: 'pass', proto: 'TCP/UDP', dst: 'any', port: '53, 80, 123, 443', desc: 'Web, DNS y NTP', test: p => [53, 80, 123, 443].includes(p.port) },
  { n: 4, action: 'block', proto: 'any', dst: 'any', port: 'any', desc: 'Todo lo demás', test: () => true }
]

const packets: Packet[] = [
  { label: 'Abrir una web', dst: '1.1.1.1', port: 443, proto: 'TCP', zone: 'wan' },
  { label: 'SSH al servidor web', dst: '172.16.20.10', port: 22, proto: 'TCP', zone: 'dmz' },
  { label: 'MySQL en la DMZ', dst: '172.16.20.10', port: 3306, proto: 'TCP', zone: 'dmz' },
  { label: 'Cliente BitTorrent', dst: '203.0.113.80', port: 6881, proto: 'TCP', zone: 'wan' }
]

const sel = ref(0)
const checking = ref(-1)
const matched = ref(-1)
let timers: number[] = []

function clear() { timers.forEach(t => clearTimeout(t)); timers = [] }

function run(i: number) {
  clear()
  sel.value = i
  matched.value = -1
  checking.value = -1
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const step = reduce ? 0 : 420
  const p = packets[i]
  rules.forEach((r, k) => {
    timers.push(window.setTimeout(() => {
      if (matched.value !== -1) return
      checking.value = k
      if (r.test(p)) timers.push(window.setTimeout(() => { matched.value = k }, reduce ? 0 : 260))
    }, step * k))
  })
}

function rowState(k: number) {
  if (matched.value === k) return 'is-match is-' + rules[k].action
  const front = matched.value !== -1 ? matched.value : checking.value
  if (k < front) return 'is-skipped'
  if (k === checking.value && matched.value === -1) return 'is-checking'
  return ''
}

const verdict = computed(() => {
  if (matched.value === -1) return null
  const r = rules[matched.value]
  return r.action === 'pass'
    ? { cls: 'pass', text: `Permitido por la regla ${r.n}: ${r.desc}.` }
    : { cls: 'block', text: `Bloqueado por la regla ${r.n}. Ninguna regla anterior lo permitía.` }
})

onMounted(() => { timers.push(window.setTimeout(() => run(0), 700)) })
onBeforeUnmount(clear)
</script>

<template>
  <section class="rt" aria-labelledby="rt-title">
    <header class="rt-head">
      <h2 id="rt-title" class="rt-title">Prueba un paquete</h2>
      <p class="rt-sub">Sale de 192.168.10.50 por la interfaz LAN. Las reglas se leen de arriba abajo y gana la primera que coincide.</p>
    </header>

    <div class="rt-packets" role="group" aria-label="Paquetes de ejemplo">
      <button v-for="(p, i) in packets" :key="p.label" type="button" class="rt-packet"
              :aria-pressed="sel === i" @click="run(i)">
        <span class="rt-packet-label">{{ p.label }}</span>
        <span class="rt-packet-meta">{{ p.dst }}:{{ p.port }}</span>
      </button>
    </div>

    <table class="rt-rules">
      <thead>
        <tr><th scope="col">Regla</th><th scope="col">Acción</th><th scope="col">Destino</th><th scope="col">Puerto</th></tr>
      </thead>
      <tbody>
        <tr v-for="(r, k) in rules" :key="r.n" :class="rowState(k)">
          <td class="rt-n">{{ r.n }}</td>
          <td><span class="rt-action" :class="r.action">{{ r.action === 'pass' ? 'Pass' : 'Block' }}</span></td>
          <td>{{ r.dst }}<span class="rt-desc">{{ r.desc }}</span></td>
          <td class="rt-port">{{ r.port }}</td>
        </tr>
      </tbody>
    </table>

    <p class="rt-verdict" :class="verdict?.cls" aria-live="polite">
      <template v-if="verdict">{{ verdict.text }}</template>
      <template v-else>Comprobando reglas…</template>
    </p>
  </section>
</template>

<style scoped>
.rt {
  width: 100%;
  max-width: 470px;
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-divider);
  border-top: 6px solid var(--cable-lan);
  border-radius: 6px;
  padding: 20px 20px 16px;
  box-shadow: 0 18px 40px -24px rgba(23, 33, 43, .45);
  text-align: left;
}
.rt-title {
  margin: 0;
  border: 0;
  padding: 0;
  font-family: var(--font-display);
  font-variation-settings: 'wdth' 112;
  font-size: 20px;
  font-weight: 750;
  letter-spacing: -.01em;
  line-height: 1.2;
}
.rt-title::before { display: none; }
.rt-sub { margin: 6px 0 14px; font-size: 14px; line-height: 1.45; color: var(--vp-c-text-2); }
.rt-packets { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
.rt-packet {
  display: flex; flex-direction: column; align-items: flex-start; gap: 1px;
  padding: 8px 10px; border: 1px solid var(--vp-c-divider); border-radius: 4px;
  background: var(--vp-c-bg); text-align: left; cursor: pointer;
  transition: border-color .15s, background-color .15s;
}
.rt-packet:hover { border-color: var(--steel); }
.rt-packet:focus-visible { outline: 2px solid var(--cable-lan); outline-offset: 2px; }
.rt-packet[aria-pressed='true'] { border-color: var(--cable-lan); box-shadow: inset 4px 0 0 var(--cable-lan); background: var(--vp-c-brand-soft); }
.rt-packet-label { font-weight: 600; font-size: 14px; color: var(--vp-c-text-1); }
.rt-packet-meta { font-size: 13px; color: var(--vp-c-text-2); font-variant-numeric: tabular-nums; }
.rt-rules { display: table; width: 100%; margin: 0; border-collapse: collapse; font-size: 14px; }
.rt-rules th { background: transparent; border: 0; border-bottom: 2px solid var(--vp-c-text-1); padding: 4px 8px; font-size: 13px; font-weight: 600; color: var(--vp-c-text-2); text-align: left; }
.rt-rules tr { background: transparent !important; border: 0; transition: background-color .2s, opacity .2s; }
.rt-rules td { border: 0; border-bottom: 1px solid var(--vp-c-divider); padding: 7px 8px; vertical-align: top; line-height: 1.3; }
.rt-n { font-weight: 700; font-variant-numeric: tabular-nums; width: 3.2em; }
.rt-port { font-variant-numeric: tabular-nums; }
.rt-desc { display: block; font-size: 12.5px; color: var(--vp-c-text-3); }
.rt-action { display: inline-block; padding: 1px 7px; border-radius: 3px; font-size: 12.5px; font-weight: 700; color: #fff; }
.rt-action.pass { background: var(--status-pass); }
.rt-action.block { background: var(--cable-wan); }
.is-skipped { opacity: .38; }
.is-checking td { background: var(--dmz-soft); }
.is-match.is-pass td { background: var(--pass-soft); }
.is-match.is-block td { background: var(--wan-soft); }
.is-match td:first-child { box-shadow: inset 4px 0 0 currentColor; }
.is-match.is-pass td:first-child { color: var(--status-pass); }
.is-match.is-block td:first-child { color: var(--cable-wan); }
.rt-verdict { margin: 12px 0 0; min-height: 2.9em; font-size: 15px; line-height: 1.45; font-weight: 600; color: var(--vp-c-text-2); }
.rt-verdict.pass { color: var(--status-pass); }
.rt-verdict.block { color: var(--cable-wan); }
@media (max-width: 420px) { .rt-packets { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .rt-rules tr, .rt-packet { transition: none; } }
</style>
