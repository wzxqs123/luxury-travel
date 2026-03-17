<!--
 * @Author: Czy
 * @Date: 2024-12-04 14:05:17
 * @FilePath: /luxury-travel/src/components/fg-tabbar/fg-tabbar.vue
 *  
-->
<template>
  <view class="bg-white w-full flex items-center fixed bottom-0 left-0 tabbar-btm">
    <view
      :style="{
        paddingBottom: safeAreaInsets?.bottom ? safeAreaInsets?.bottom + 4 + 'px' : '14px',
      }"
      class="flex flex-1 justify-center py-[22rpx]"
      v-for="(item, idx) in tabbarList"
      :key="item.path"
      @click="selectTabBar({ value: idx })"
    >
      <view
        class="flex items-center justify-center"
        :class="[idx === tabbarStore.curIdx ? 'is-activeRow' : 'is-inactiveRow']"
      >
        <image
          mode="aspectFit"
          :src="item.icon"
          class="h-32rpx w-32rpx"
          v-if="idx === tabbarStore.curIdx"
        />
        <text class="text-[30rpx] line-height-[42rpx] ml-[6rpx]">
          {{ item.text }}
        </text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
// unocss icon 默认不生效，需要在这里写一遍才能生效！注释掉也是生效的，但是必须要有！
// i-carbon-code
import { tabBar } from '@/pages.json'
import { tabbarStore } from './tabbar'
const { safeAreaInsets } = uni.getWindowInfo()

/** tabbarList 里面的 path 从 pages.config.ts 得到 */
const tabbarList = tabBar.list.map((item) => ({ ...item, path: `/${item.pagePath}` }))

function selectTabBar({ value: index }: { value: number }) {
  const url = tabbarList[index].path
  tabbarStore.setCurIdx(index)
  uni.switchTab({ url })
}
onLoad(() => {
  console.log('safeAreaInsets?.bottom', safeAreaInsets?.bottom)

  // 解决原生 tabBar 未隐藏导致有2个 tabBar 的问题
  // #ifdef APP-PLUS | H5
  uni.hideTabBar({
    fail(err) {
      console.log('hideTabBar fail: ', err)
    },
    success(res) {
      console.log('hideTabBar success: ', res)
    },
  })
  // #endif
})
</script>
<style lang="scss" scoped>
.is-activeRow {
  width: 160rpx;
  height: 66rpx;
  color: #ffffff;
  background-color: #2f2f2f;
  border-radius: 33rpx;
}
.is-inactiveRow {
  color: #2f2f2f;
}
.tabbar-btm {
  background: #ffffff;
  border-radius: 24rpx 24rpx 0rpx 0rpx;
  box-shadow: 0rpx -3rpx 20rpx 0rpx rgba(41, 41, 41, 0.1);
}
</style>
