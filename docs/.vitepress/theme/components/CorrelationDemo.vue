<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useData } from 'vitepress'
import { randn, pearson, tTwoSidedP, formatP } from './stats'

const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const tr = (ja: string, e: string) => (en.value ? e : ja)

const rho = ref(0.5)
const n = ref(30)
const outlier = ref(false)
const z1 = ref<number[]>([])
const z2 = ref<number[]>([])
function resample() {
  z1.value = Array.from({ length: 200 }, randn)
  z2.value = Array.from({ length: 200 }, randn)
}
onMounted(resample)

const pts = computed(() => {
  const ps = z1.value.slice(0, n.value).map((a, i) => {
    const b = z2.value[i]
    return { x: a, y: rho.value * a + Math.sqrt(1 - rho.value ** 2) * b }
  })
  if (outlier.value) ps.push({ x: 3.2, y: -3.2 * Math.sign(rho.value || 1) })
  return ps
})
const r = computed(() => (pts.value.length > 2 ? pearson(pts.value.map((p) => p.x), pts.value.map((p) => p.y)) : 0))
const p = computed(() => {
  const k = pts.value.length
  const rr = Math.min(0.999999, Math.abs(r.value))
  const t = (rr * Math.sqrt(k - 2)) / Math.sqrt(1 - rr * rr)
  return tTwoSidedP(t, k - 2)
})

const S = 300
const sc = (v: number) => S / 2 + (v / 4) * (S / 2 - 15)
</script>

<template>
  <div class="stats-demo">
    <div class="stats-demo-title">{{ tr('デモ：相関係数と散布図', 'Demo: Correlation and scatter plots') }}</div>
    <div class="stats-demo-flex">
      <svg :viewBox="`0 0 ${S} ${S}`" class="stats-demo-svg square" role="img">
        <rect x="0" y="0" :width="S" :height="S" class="frame" />
        <line :x1="S / 2" :x2="S / 2" y1="0" :y2="S" class="grid" />
        <line x1="0" :x2="S" :y1="S / 2" :y2="S / 2" class="grid" />
        <circle
          v-for="(pt, i) in pts"
          :key="i"
          :cx="sc(pt.x)"
          :cy="S - sc(pt.y)"
          :r="outlier && i === pts.length - 1 ? 6 : 3.5"
          :class="outlier && i === pts.length - 1 ? 'dot-out' : 'dot-a'"
        />
      </svg>
      <div>
        <div class="stats-demo-controls vertical">
          <label>
            {{ tr('もとの相関の強さ', 'Underlying correlation') }}: <b>{{ rho.toFixed(2) }}</b>
            <input type="range" min="-1" max="1" step="0.05" v-model.number="rho" />
          </label>
          <label>
            {{ tr('人数', 'n') }}: <b>{{ n }}</b>
            <input type="range" min="5" max="200" step="1" v-model.number="n" />
          </label>
          <label class="check">
            <input type="checkbox" v-model="outlier" />
            {{ tr('外れ値を1つ加える', 'Add one outlier') }}
          </label>
          <button @click="resample">{{ tr('別の人たちで取り直す', 'Draw new participants') }}</button>
        </div>
        <p class="stats-demo-note big">
          r = <b>{{ r.toFixed(2) }}</b>, <span :class="p < 0.05 ? 'sig' : ''">{{ formatP(p) }}</span>
        </p>
        <p class="stats-demo-note">
          {{ tr('人数が少ないと r は大きくぶれます．外れ値1つで r が大きく変わることも確認してみましょう．', 'With few participants, r fluctuates a lot. Notice how a single outlier can change r.') }}
        </p>
      </div>
    </div>
  </div>
</template>
