<!--
 * @Author: Czy
 * @Date: 2024-12-24 18:19:34
 * @FilePath: /luxury-travel/src/pages-sub/order-confirm/components/exclusive-rates.vue
 *  
-->
<template>
  <view
    class="rounded-[24rpx] bg-[#fff] custom-exclusive-rates p-[30rpx] mb-[20rpx]"
    v-if="rpDetails.interest"
  >
    <view
      class="custom-exclusive flex justify-end items-center"
      @tap="exclusiveFlag = !exclusiveFlag"
    >
      <!-- <wd-img
        width="40rpx"
        height="40rpx"
        :src="
          isEnglish
            ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/chinese.png'
            : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/english.png'
        "
        mode="aspectFit"
        custom-class="mr-[22rpx]"
        @tap.stop="isEnglish = !isEnglish"
        v-if="exclusiveFlag"
      /> -->

      <wd-img
        width="20rpx"
        height="20rpx"
        :src="
          exclusiveFlag
            ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/exclusive-bottom.png'
            : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/exclusive-right.png'
        "
        mode="aspectFit"
        custom-class="text-[#A86A45]"
      />
    </view>
    <view class="flex flex-col mt-[30rpx] text-[28rpx] leading-[50rpx]" v-if="exclusiveFlag">
      <template
        v-for="(textItem, textIndex) in rpDetails.interest.text.trim()?.split(/\r\n|\r|\n/)"
        :key="'text' + textIndex"
      >
        <view v-if="textItem">
          {{ `· ${textItem}` }}
        </view>
      </template>
    </view>
  </view>
</template>

<script setup lang="ts">
import { useHotelDetStore } from '@/store'

const hotelStore = useHotelDetStore()
const rpDetails = computed(() => hotelStore.hotelRpDetails)
const exclusiveFlag = ref(false)
</script>

<style lang="scss" scoped>
.custom-exclusive-rates {
  background-image: linear-gradient(180deg, #ffecd4 0%, #ffffff 37%);
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: 100% 109rpx;
  border: 2rpx solid #ffffff;
  .custom-exclusive {
    height: 53rpx;
    background-image: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/exclusive-price-big.png');
    background-repeat: no-repeat;
    background-size: auto 53rpx;
  }
}
</style>
