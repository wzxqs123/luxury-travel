<!--
 * @Author: Czy
 * @Date: 2024-12-17 15:48:57
 * @FilePath: /luxury-travel/src/pages-sub/order-confirm/components/prepayment.vue
 *  
-->
<template>
  <view class="border-1 border-solid border-[#767675] rounded-[24rpx] py-[28rpx] px-[30rpx]">
    <view class="flex items-center justify-between" @click="handleClick">
      <view class="text-[30rpx] leading-[45rpx]">预付</view>
      <view
        class="border-1 border-solid border-[#999A9F] rounded-full w-[28rpx] h-[28rpx] shrink-0"
        v-if="props.payType !== '3'"
      ></view>
      <wd-img
        v-else
        width="28rpx"
        height="28rpx"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/drop-down-tick.png"
        mode="aspectFit"
        custom-class="shrink-0"
      />
    </view>
    <view v-if="props.payType === '3'">
      <view class="text-[#999A9F] text-[22rpx] leading-[40rpx] mt-[20rpx]">
        <view>
          1.房费已全额支付，抵达酒店checkin时仍
          <text class="text-[#FF4222]">需刷预授权担保</text>
          。
        </view>
        <view>
          2.全款支付后，
          <text v-if="true">此预订不可更改或取消，房费支付不可退回。</text>
          <text class="text-[#FF4222]" v-else>可在2024-12-18 23:55:00前取消。</text>
        </view>
        <view>3.该订单的住宿发票由嗨行奢旅提供，如有需要请在退房后一年内在订单列表页开具。</view>
        <view>4.根据酒店会员政策，第三方预付可能不予与SNP，详情可咨询酒店。</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
const props = defineProps<{
  payType: string
}>()

const emit = defineEmits<{
  (e: 'click', value: string): void
}>()

const handleClick = () => {
  emit('click', '3')
}
</script>
