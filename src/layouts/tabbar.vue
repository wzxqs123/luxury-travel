<!--
 * @Author: Czy
 * @Date: 2024-12-04 14:05:17
 * @FilePath: /luxury-travel/src/layouts/tabbar.vue
 *  
-->
<template>
  <wd-config-provider :themeVars="themeVars">
    <view :style="{ paddingBottom: 56 + safeAreaInsets?.bottom + 'px' }">
      <slot />
    </view>
    <!-- 注意下面，多了一个自定义tabbar -->
    <fg-tabbar v-show="useSysStore().isShowTabbar" />
    <wd-toast />
    <wd-message-box />

    <sub-message />
  </wd-config-provider>
</template>

<script lang="ts" setup>
import type { ConfigProviderThemeVars } from 'wot-design-uni'
import { useSysStore } from '@/store'
const { safeAreaInsets } = uni.getWindowInfo()
const themeVars: ConfigProviderThemeVars = {
  // colorTheme: 'red',
  // buttonPrimaryBgColor: '#07c160',
  // buttonPrimaryColor: '#07c160',
}
</script>
