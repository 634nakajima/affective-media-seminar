<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'
import { sample, mean, tTestIndependent, formatP } from './stats'

const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const tr = (ja: string, e: string) => (en.value ? e : ja)

const trueD = ref(0.5)
const n = ref(20)
const pvals = ref<number[]>([])
const last = ref<{ a: number[]; b: number[]; t: number; df: number; p: number; d: number } | null>(null)

function runOnce() {
  const a = sample(n.value, 0, 1)
  const b = sample(n.value, trueD.value, 1)
  const r = tTestIndependent(a, b)
  pvals.value.push(r.p)
  last.value = { a, b, ...r }
}
function runMany(k: number) {
  for (let i = 0; i < k; i++) runOnce()
}
function reset() {
  pvals.value = []
  last.value = null
}

const nSig = computed(() => pvals.value.filter((p) => p < 0.05).length)
const rate = computed(() => (pvals.value.length ? (nSig.value / pvals.value.length) * 100 : 0))

const BINS = 20
const hist = computed(() => {
  const h = Array(BINS).fill(0)
  for (const p of pvals.value) h[Math.min(BINS - 1, Math.floor(p * BINS))]++
  return h
})
const hMax = computed(() => Math.max(1, ...hist.value))

const W = 560
const HH = 170
const bx = (i: number) => 40 + (i / BINS) * (W - 60)
const bw = (W - 60) / BINS

const SW = 560
const SH = 110
const sx = (v: number) => 40 + ((v + 3.5) / 8) * (SW - 60)
</script>

<template>
  <div class="stats-demo">
    <div class="stats-demo-title">
      {{ tr('デモ：同じ実験を何度も繰り返すと，p値はどうなる？', 'Demo: What happens to p when we repeat the same experiment?') }}
    </div>

    <div class="stats-demo-controls">
      <label>
        {{ tr('本当の効果量 d', 'True effect size d') }}: <b>{{ trueD.toFixed(1) }}</b>
        <input type="range" min="0" max="1.5" step="0.1" v-model.number="trueD" @input="reset" />
      </label>
      <label>
        {{ tr('人数（各条件）', 'n per condition') }}: <b>{{ n }}</b>
        <input type="range" min="5" max="100" step="1" v-model.number="n" @input="reset" />
      </label>
      <button @click="runOnce">{{ tr('実験を1回', 'Run once') }}</button>
      <button @click="runMany(100)">{{ tr('実験を100回', 'Run 100 times') }}</button>
      <button @click="reset" class="secondary">{{ tr('リセット', 'Reset') }}</button>
    </div>

    <template v-if="last">
      <svg :viewBox="`0 0 ${SW} ${SH}`" class="stats-demo-svg" role="img">
        <text x="6" y="34" class="row-label">A</text>
        <text x="6" y="84" class="row-label">B</text>
        <circle v-for="(v, i) in last.a" :key="'a' + i" :cx="sx(v)" :cy="30" r="3" class="dot-a" />
        <circle v-for="(v, i) in last.b" :key="'b' + i" :cx="sx(v)" :cy="80" r="3" class="dot-b" />
        <line :x1="sx(mean(last.a))" :x2="sx(mean(last.a))" y1="14" y2="46" class="mean-line" />
        <line :x1="sx(mean(last.b))" :x2="sx(mean(last.b))" y1="64" y2="96" class="mean-line" />
      </svg>
      <p class="stats-demo-note">
        {{ tr('直近の実験', 'Latest experiment') }}:
        t({{ last.df }}) = {{ last.t.toFixed(2) }}, <b :class="last.p < 0.05 ? 'sig' : ''">{{ formatP(last.p) }}</b>,
        d = {{ last.d.toFixed(2) }}
        {{ last.p < 0.05 ? tr('→ 有意', '→ significant') : tr('→ 有意でない', '→ not significant') }}
      </p>
    </template>

    <svg :viewBox="`0 0 ${W} ${HH + 40}`" class="stats-demo-svg" role="img">
      <rect
        v-for="(c, i) in hist"
        :key="i"
        :x="bx(i) + 1"
        :y="HH - (c / hMax) * (HH - 20)"
        :width="bw - 2"
        :height="(c / hMax) * (HH - 20)"
        :class="i === 0 ? 'bar-sig' : 'bar'"
      />
      <line x1="40" :x2="W - 20" :y1="HH" :y2="HH" class="axis" />
      <text v-for="v in [0, 0.25, 0.5, 0.75, 1]" :key="v" :x="40 + v * (W - 60)" :y="HH + 16" class="axis-label">{{ v }}</text>
      <text :x="W / 2" :y="HH + 34" class="axis-label">{{ tr('p値の分布（左端の濃い棒が p < .05）', 'Distribution of p (dark bar = p < .05)') }}</text>
    </svg>

    <p class="stats-demo-note">
      {{ tr('実験回数', 'Experiments') }}: <b>{{ pvals.length }}</b> ／
      {{ tr('有意になった回数', 'Significant') }}: <b>{{ nSig }}</b>
      （<b>{{ rate.toFixed(1) }}%</b>）
      <template v-if="pvals.length >= 50">
        <br />
        <span v-if="trueD === 0">{{ tr('本当は差がないのに「有意」になった割合です（偽陽性）．約5%に落ち着きます．', 'This is the false-positive rate: there is no real difference, yet about 5% come out significant.') }}</span>
        <span v-else>{{ tr('本当に差があるときに，それを検出できた割合です（検出力）．人数を増やすと上がります．', 'This is statistical power: the chance of detecting a real difference. It rises with sample size.') }}</span>
      </template>
    </p>
  </div>
</template>
