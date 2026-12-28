import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/affective-media-seminar/',
  title: '感性情報メディア研究室 ゼミ活動',
  description: '研究活動としての作品制作の流れを理解し，実践する',
  ignoreDeadLinks: [/\.skill$/],

  locales: {
    ja: {
      label: '日本語',
      lang: 'ja',
      link: '/ja/',
      themeConfig: {
        nav: [
          { text: 'ホーム', link: '/ja/' },
          { text: 'しらべる・かんがえる', link: '/ja/research/' },
          { text: 'つくる', link: '/ja/create/' },
          { text: 'はかる・くらべる', link: '/ja/evaluate/' },
          { text: 'つたえる', link: '/ja/communicate/' }
        ],
        sidebar: {
          '/ja/': [
            {
              text: 'しらべる・かんがえる',
              items: [
                { text: 'キーワード・ジャンル・分野', link: '/ja/research/' },
                { text: 'グループワーク', link: '/ja/research/groupwork' },
                { text: '事例調査・論文読解', link: '/ja/research/survey' },
                { text: '研究・制作テーマの見本', link: '/ja/research/themes' }
              ]
            },
            {
              text: '4つの研究テーマの学術的土台',
              collapsed: false,
              items: [
                { text: '概要', link: '/ja/research/pillars/' },
                { text: 'Multimodal/Crossmodal Affectivity', link: '/ja/research/pillars/crossmodal' },
                { text: 'Enactive Affectivity', link: '/ja/research/pillars/enactive' },
                { text: 'Digital Kineticism', link: '/ja/research/pillars/kineticism' },
                { text: 'Hapsonics', link: '/ja/research/pillars/hapsonics' }
              ]
            },
            {
              text: 'つくる',
              items: [
                { text: '作品制作コンセプト', link: '/ja/create/' },
                { text: 'オーディオ再生環境', link: '/ja/create/audio' },
                { text: '制作ツール', link: '/ja/create/tools' },
                { text: '卒業制作スケジュール', link: '/ja/create/schedule' }
              ]
            },
            {
              text: 'はかる・くらべる・ほりさげる',
              items: [
                { text: 'はかるもの・はかる方法', link: '/ja/evaluate/' },
                { text: '作品体験の評価', link: '/ja/evaluate/artwork' },
                { text: '身の回りの評価・比較', link: '/ja/evaluate/everyday' },
                { text: 'リフレクシブ・テーマ分析（RTA）', link: '/ja/evaluate/rta' }
              ]
            },
            {
              text: '統計学入門',
              items: [
                { text: '統計の基礎：データと記述統計', link: '/ja/evaluate/stats-basics' },
                { text: '推測統計の考え方：p値と効果量', link: '/ja/evaluate/stats-inference' },
                { text: '検定の選び方と使い方', link: '/ja/evaluate/stats-tests' },
                { text: 'ゼミ演習：Excelとjamovi', link: '/ja/evaluate/stats-exercise' }
              ]
            },
            {
              text: 'つたえる',
              items: [
                { text: 'キャプション・展示', link: '/ja/communicate/' },
                { text: 'コンペ・動画・ポスター', link: '/ja/communicate/presentation' }
              ]
            },
          ]
        },
        outline: { label: '目次' },
        docFooter: { prev: '前のページ', next: '次のページ' }
      }
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Research & Think', link: '/en/research/' },
          { text: 'Create', link: '/en/create/' },
          { text: 'Evaluate & Compare', link: '/en/evaluate/' },
          { text: 'Communicate', link: '/en/communicate/' }
        ],
        sidebar: {
          '/en/': [
            {
              text: 'Research & Think',
              items: [
                { text: 'Keywords & Fields', link: '/en/research/' },
                { text: 'Group Work', link: '/en/research/groupwork' },
                { text: 'Case Studies & Paper Reading', link: '/en/research/survey' }
              ]
            },
            {
              text: 'Foundations of the Four Research Themes',
              collapsed: false,
              items: [
                { text: 'Overview', link: '/en/research/pillars/' },
                { text: 'Multimodal/Crossmodal Affectivity', link: '/en/research/pillars/crossmodal' },
                { text: 'Enactive Affectivity', link: '/en/research/pillars/enactive' },
                { text: 'Digital Kineticism', link: '/en/research/pillars/kineticism' },
                { text: 'Hapsonics', link: '/en/research/pillars/hapsonics' }
              ]
            },
            {
              text: 'Create',
              items: [
                { text: 'Artwork Concepts', link: '/en/create/' },
                { text: 'Audio Setup', link: '/en/create/audio' },
                { text: 'Production Tools', link: '/en/create/tools' },
                { text: 'Graduation Project Schedule', link: '/en/create/schedule' }
              ]
            },
            {
              text: 'Evaluate & Compare',
              items: [
                { text: 'What & How to Measure', link: '/en/evaluate/' },
                { text: 'Artwork Evaluation', link: '/en/evaluate/artwork' },
                { text: 'Everyday Evaluation', link: '/en/evaluate/everyday' },
                { text: 'Reflexive Thematic Analysis (RTA)', link: '/en/evaluate/rta' }
              ]
            },
            {
              text: 'Intro to Statistics',
              items: [
                { text: 'Basics: Data & Descriptive Statistics', link: '/en/evaluate/stats-basics' },
                { text: 'Inference: p-values & Effect Sizes', link: '/en/evaluate/stats-inference' },
                { text: 'Choosing & Using Tests', link: '/en/evaluate/stats-tests' },
                { text: 'Exercise: Excel & jamovi', link: '/en/evaluate/stats-exercise' }
              ]
            },
            {
              text: 'Communicate',
              items: [
                { text: 'Captions & Exhibition', link: '/en/communicate/' },
                { text: 'Competitions, Videos & Posters', link: '/en/communicate/presentation' }
              ]
            }
          ]
        },
        outline: { label: 'On this page' },
        docFooter: { prev: 'Previous', next: 'Next' }
      }
    }
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/affective-media-seminar/favicon.png' }]
  ],

  themeConfig: {
    logo: '/favicon.png',
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/' }
    ]
  }
})
