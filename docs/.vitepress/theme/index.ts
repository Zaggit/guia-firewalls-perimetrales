import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/source-sans-3/400.css'
import '@fontsource/source-sans-3/400-italic.css'
import '@fontsource/source-sans-3/600.css'
import '@fontsource/source-sans-3/700.css'
import '@fontsource/jetbrains-mono/400.css'
import './custom.css'
import RuleTester from './RuleTester.vue'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'home-hero-image': () => h(RuleTester)
    })
}
