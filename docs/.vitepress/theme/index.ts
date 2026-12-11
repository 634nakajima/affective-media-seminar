import DefaultTheme from 'vitepress/theme'
import { onMounted, watch, nextTick } from 'vue'
import { useRoute } from 'vitepress'
import mediumZoom from 'medium-zoom'
import DistributionDemo from './components/DistributionDemo.vue'
import PValueSimulator from './components/PValueSimulator.vue'
import CorrelationDemo from './components/CorrelationDemo.vue'
import './custom.css'

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    app.component('DistributionDemo', DistributionDemo)
    app.component('PValueSimulator', PValueSimulator)
    app.component('CorrelationDemo', CorrelationDemo)
  },
  setup() {
    const route = useRoute()
    const initZoom = () => {
      mediumZoom('.main img', { background: 'var(--vp-c-bg)' })
    }
    onMounted(() => initZoom())
    watch(
      () => route.path,
      () => nextTick(() => initZoom())
    )
  }
}
