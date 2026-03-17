<!--
 * @Author: Czy
 * @Date: 2024-12-18 15:49:45
 * @FilePath: /luxury-travel/src/pages-sub/order-confirm/components/pay-wx.vue
 *  
-->
<template>
  <view
    class="border-1 border-solid border-[#767675] rounded-[24rpx] py-[28rpx] px-[30rpx] mb-[20rpx]"
  >
    <view class="flex items-center justify-between" @click="handleClick">
      <view class="text-[30rpx] leading-[45rpx]">微信首晚担保</view>
      <view
        class="border-1 border-solid border-[#999A9F] rounded-full w-[28rpx] h-[28rpx] shrink-0"
        v-if="props.payType !== '2'"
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
    <view v-if="props.payType === '2'">
      <view
        class="mt-[14rpx] text-[24rpx] leading-[33rpx] text-[#803B00] flex items-center justify-between"
      >
        <view class="flex items-center">
          <view
            class="border-[4rpx] border-solid border-[#803B00] rounded-full mr-[6rpx] w-[20rpx] h-[20rpx]"
          ></view>
          <view>支付担保金</view>
        </view>
        <view
          class="border-x-0 border-b-0 border-t-[2rpx] border-dotted border-[#999A9F] shrink grow flex-auto mx-[14rpx]"
        ></view>
        <view class="flex items-center">
          <view
            class="border-[4rpx] border-solid border-[#803B00] rounded-full mr-[6rpx] w-[20rpx] h-[20rpx]"
          ></view>
          <view>到店付房费</view>
        </view>
        <view
          class="border-x-0 border-b-0 border-t-[2rpx] border-dotted border-[#999A9F] shrink grow flex-auto mx-[14rpx]"
        ></view>
        <view class="flex items-center">
          <view
            class="border-[4rpx] border-solid border-[#803B00] rounded-full mr-[6rpx] w-[20rpx] h-[20rpx]"
          ></view>
          <view>5日内担保金</view>
        </view>
      </view>
      <view class="text-[#999A9F] text-[22rpx] leading-[40rpx] mt-[20rpx]">
        <view>1.到酒店入住时需要前台支付房费，发票由酒店开具。</view>
        <view>
          2.为避免No
          Show的发生，嗨行将冻结与首晚房价等额的全额作为担保金，成功入住并退房后3工作日内原路退回。
        </view>
        <view>3.酒店可能会要求提前预付锁房，如不预付订单会取消。</view>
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
  emit('click', '2')
}
</script>
