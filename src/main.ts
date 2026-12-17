import Vue from 'vue'
import App from '@/App.vue'
import store from '@/store'
import '@/plugins/i18n'
import vuetify from '@/plugins/vuetify'

Vue.config.productionTip = true

new Vue({
  store,
  vuetify,
  render: (h) => h(App),
}).$mount('#app')
