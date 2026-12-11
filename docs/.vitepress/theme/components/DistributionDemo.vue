<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useData } from 'vitepress'
import { randn, mean, sd } from './stats'

const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const tr = (ja: string, e: string) => (en.value ? e : ja)

const diff = ref(1.0)
const spread = ref(1.0)
const n = ref(20)

// 標準正規乱数をあらかじめ用意し，スライダー操作では同じ乱数を使い回す
const zA = ref<number[]>([])
const zB = ref<number[]>([])
const jitA = ref<number[]>([])
const jitB = ref<number[]>([])

function resample() {
  zA.value = Array.from({ length: 100 }, randn)
  zB.value = Array.from({ length: 100 }, randn)
  jitA.value = Array.from({ length: 100 }, () => Math.random())
  jitB.value = Array.from({ length: 100 }, () => Math.random())
}
onMounted(resample)

const clamp7 = (x: number) => Math.min(7, Math.max(1, Math.round(x)))
const center = 4
const dataA = computed(() =>
  zA.value.slice(0, n.value).map((z) => clamp7(center - diff.value / 2 + spread.value * z))
)
const dataB = computed(() =>
  zB.value.slice(0, n.value).map((z) => clamp7(center + diff.value / 2 + spread.value * z))
)

const stat = (xs: number[]) => (xs.length > 1 ? { m: mean(xs), s: sd(xs) } : { m: 0, s: 0 })
const sA = computed(() => stat(dataA.value))
const sB = computed(() => stat(dataB.value))
const dEff = computed(() => {
  const sp = Math.sqrt((sA.value.s ** 2 + sB.value.s ** 2) / 2)
  return sp > 0 ? (sB.value.m - sA.value.m) / sp : 0
})

const W = 560
const H = 200
const x = (v: number) => 50 + ((v - 0.5) / 7) * (W - 70)
const rowY = { A: 60, B: 145 }
</script>

<template>
  <div class="stats-demo">
    <div class="stats-demo-title">
      {{ tr('デモ：平均とばらつき（7段階評価）', 'Demo: Mean and spread (7-point ratings)') }}
    </div>
    <svg :viewBox="`0 0 ${W} ${H}`" class="stats-demo-svg" role="img">
      <line v-for="v in 7" :key="v" :x1="x(v)" :x2="x(v)" y1="20" :y2="H - 25" class="grid" />
      <text v-for="v in 7" :key="'l' + v" :x="x(v)" :y="H - 8" class="axis-label">{{ v }}</text>
      <template v-for="(row, key) in { A: dataA, B: dataB }" :key="key">
        <text x="8" :y="rowY[key] + 4" class="row-label">{{ key === 'A' ? tr('条件A', 'Cond. A') : tr('条件B', 'Cond. B') }}</text>
        <circle
          v-for="(v, i) in row"
          :key="i"
          :cx="x(v) + ((key === 'A' ? jitA : jitB)[i] - 0.5) * 22"
          :cy="rowY[key] - 28 + ((key === 'A' ? jitB : jitA)[i]) * 56"
          r="3.5"
          :class="key === 'A' ? 'dot-a' : 'dot-b'"
        />
      </template>
      <!-- 平均±SD -->
      <template v-for="(s, key) in { A: sA, B: sB }" :key="'m' + key">
        <line :x1="x(s.m - s.s)" :x2="x(s.m + s.s)" :y1="rowY[key] + 34" :y2="rowY[key] + 34" class="sd-bar" />
        <circle :cx="x(s.m)" :cy="rowY[key] + 34" r="5" class="mean-mark" />
      </template>
    </svg>

    <div class="stats-demo-controls">
      <label>
        {{ tr('平均の差', 'Mean difference') }}: <b>{{ diff.toFixed(1) }}</b>
        <input type="range" min="0" max="3" step="0.1" v-model.number="diff" />
      </label>
      <label>
        {{ tr('ばらつき（母集団のSD）', 'Spread (population SD)') }}: <b>{{ spread.toFixed(1) }}</b>
        <input type="range" min="0.3" max="2.5" step="0.1" v-model.number="spread" />
      </label>
      <label>
        {{ tr('人数（各条件）', 'n per condition') }}: <b>{{ n }}</b>
        <input type="range" min="3" max="100" step="1" v-model.number="n" />
      </label>
      <button @click="resample">{{ tr('別の人たちで取り直す', 'Draw new participants') }}</button>
    </div>

    <table class="stats-demo-table">
      <thead>
        <tr><th></th><th>{{ tr('平均', 'Mean') }}</th><th>SD</th></tr>
      </thead>
      <tbody>
        <tr><td>{{ tr('条件A', 'Cond. A') }}</td><td>{{ sA.m.toFixed(2) }}</td><td>{{ sA.s.toFixed(2) }}</td></tr>
        <tr><td>{{ tr('条件B', 'Cond. B') }}</td><td>{{ sB.m.toFixed(2) }}</td><td>{{ sB.s.toFixed(2) }}</td></tr>
      </tbody>
    </table>
    <p class="stats-demo-note">
      {{ tr('効果量', 'Effect size') }} d = <b>{{ dEff.toFixed(2) }}</b>
      {{ tr('（平均の差 ÷ ばらつき）．●は平均，横線は平均±1SD．', '(mean difference ÷ spread). ● = mean, bar = mean ± 1 SD.') }}
    </p>
  </div>
</template>
