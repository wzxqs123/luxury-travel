<!--
 * @Author: Czy
 * @Date: 2024-09-04 16:56:27
 * @FilePath: /luxury-travel/src/components/login-toolbar/login-toolbar.vue
 *  
-->
<template>
  <view
    class="fixed w-full px-[25rpx] box-border"
    v-if="!isLogined"
    :style="{ bottom: `calc(env(safe-area-inset-bottom) + 50px)` }"
  >
    <view
      class="px-[25rpx] bg-[rgba(0,0,0,0.8)] w-full box-border h-[100rpx] flex justify-between items-center rounded-[10rpx]"
    >
      <view class="color-[#fff] font-size-[30rpx] flex items-center">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/logo.png"
          mode="aspectFit"
          class="w-[58rpx] h-[58rpx] mr-[14rpx]"
        />
        登录后海量酒店资源任你选~
      </view>
      <view class="w-[140rpx]">
        <wd-button size="small" @click="goLogin">立即登录</wd-button>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
const props = defineProps({
  isLogined: {
    type: Boolean,
    default: false,
  },
})

const goLogin = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}
</script>

<style lang="scss" scoped></style>
