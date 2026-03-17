<!--
 * @Author: Czy
 * @Date: 2024-12-19 09:35:48
 * @FilePath: /luxury-travel/src/pages-sub/order-confirm/components/pay-btn.vue
 *  
-->
<template>
  <view class="bg-[#fff] flex items-center justify-between px-[30rpx] border-box">
    <view class="grow shrink">
      <view class="text-[#FF4222] font-bold custom-family mb-[2rpx]">
        <text class="text-[28rpx] leading-[30rpx]">￥</text>
        <text class="text-[32rpx] leading-[39rpx] hm-medium-500">
          <text class="mr-[16rpx]">{{ priceData?.totalPriceCny }}</text>
          <text
            class="text-[24rpx] leading-[34rpx] text-[#767675]"
            v-if="priceData?.priceList?.[0]?.localCurrency !== 'CNY'"
          >
            {{ priceData?.priceList?.[0]?.localCurrency }} {{ priceData?.totalPrice }}
          </text>
        </text>
      </view>
      <view
        class="text-[28rpx] leading-[36rpx] text-[#9E9E9E]"
        v-if="priceData?.priceList?.[0]?.localCurrency !== 'CNY'"
      >
        {{ props.payType === '3' ? '预付' : '到店付' }}以当地货币为准
      </view>
      <view class="text-[28rpx] leading-[36rpx] text-[#9E9E9E]" v-else>
        {{ props.payType === '3' ? '预付' : '到店付' }}
      </view>
    </view>
    <view class="flex h-[130rpx] items-stretch grow shrink">
      <view
        class="flex items-center text-[24rpx] leading-[34rpx] text-[#9E9E9E] mr-[14rpx] shrink-0"
        @click="handleShow"
      >
        <view class="mr-[6rpx] shrink-0">明细</view>
        <view class="rotate-90" v-if="props.type">
          <wd-img
            width="16rpx"
            height="16rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/gray-right.png"
            mode="aspectFit"
            custom-class="shrink-0"
          />
        </view>
        <wd-img
          v-else
          width="16rpx"
          height="16rpx"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/gray-right.png"
          mode="aspectFit"
          custom-class="shrink-0"
        />
      </view>

      <view class="relative self-center grow shrink">
        <wd-button block size="large" @click="handlePaySure" :disabled="props.loading">
          立即预定
        </wd-button>
        <view
          class="absolute right-0 -top-[36rpx] h-[48rpx] bg-[#803B00] text-[#fff] flex items-center justify-center leading-[34rpx] text-[24rpx] rounded-full text-nowrap px-[16rpx]"
          v-if="props.payType !== '3'"
        >
          支付担保金￥{{
            props.payType == '1' ? priceData?.creditcardPayMoney : priceData?.firstNightPayMoney
          }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { RpPriceRes } from '@/service/order/index.d'

const props = defineProps<{
  loading?: boolean
  type?: boolean
  priceData?: RpPriceRes
  payType: string // 1: 信用卡，2：微信打包；3：预付
}>()

const emit = defineEmits<{
  (e: 'toggleAction'): void
  (e: 'paySure'): void
}>()

const handleShow = () => {
  emit('toggleAction')
}
const handlePaySure = () => {
  emit('paySure')
}
</script>
