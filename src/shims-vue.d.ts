/* eslint-disable */
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module 'js-md5'
declare module 'js-sha256'
declare module 'jsencrypt'
declare module 'element-resize-detector'
declare module 'vue3-video-play'
declare module 'vue3-carousel-3d'
declare module 'vuex-along'

// 全局属性类型定义
import type ajax from '_@/ajax'
import type { storage, sionStorage, getGlobalProperties } from '_@/utils'
import type filters from '@/filter/filter'
import type JSEncrypt from 'jsencrypt'

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $ajax: typeof ajax
    $storage: typeof storage
    $sessionStorage: typeof sionStorage
    $filters: typeof filters
    $jsEncrypt: typeof JSEncrypt
    $_this: typeof getGlobalProperties
  }
}





