<template>
  <wd-popup
    v-model="isShow"
    safe-area-inset-bottom
    position="bottom"
    custom-class="w-[full] h-[70vh] rounded-tl-[30rpx] rounded-tr-[30rpx] !bg-[#FFF9F5]"
    :z-index="99"
  >
    <view class="box-border !pos-relative overflow-scroll transform h-full vip-d-popup !z-999">
      <!-- 关闭按钮 -->
      <!-- <view
        class="pos-absolute z-[3] right-[24rpx] top-[24rpx] flex justify-center items-center w-[46rpx] h-[46rpx]"
        @tap="hidePopupWrap"
      >
        <wd-icon name="close" size="30rpx" custom-class=" text-[#2F2F2F]"></wd-icon>
      </view> -->

      <view
        class="flex justify-end !pos-sticky top-[42rpx] right-[0rpx] z-[999] h-[0] pr-[50rpx]"
        @click="hidePopupWrap"
      >
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/bikecat/hotel-rp-close.png"
          mode="scaleToFill"
          class="!w-[44rpx] !h-[44rpx]"
        />
      </view>
      <!-- 图-礼物 -->
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/vip-d-gift.png"
        mode="aspectFit"
        class="pos-absolute z-1 right-[10rpx] top-[-80rpx] w-[328rpx] h-[327rpx]"
      />
      <view class="pos-relative z-[2] flex flex-col pt-[46rpx] px-[46rpx] mb-[25rpx]">
        <view class="mb-[10rpx] text-[46rpx] font-bold lh-[48rpx]">
          <text>酒店</text>
          <text class="text-[#FA5151]">专享优惠</text>
        </view>
        <view class="pos-relative">
          <view class="pos-relative z-1 text-[26rpx] lh-[48rpx]">
            酒店优惠焕新计 · 旅居体验大升级
          </view>
          <view class="pos-absolute left-0 bottom-[7rpx] z-0 w-[395rpx] h-[20rpx] title-bg"></view>
        </view>
      </view>
      <!-- 内容 -->
      <view class="pos-relative z-[3] px-[30rpx]">
        <!-- <view class="box-border p-[30rpx] mb-[24rpx] bg-[#fff] rounded-[30rpx]">

          <view class="pos-relative mb-[20rpx]">
            <view class="pos-relative z-1 font-bold text-[32rpx] lh-[45rpx]">旅行家专享</view>
            <view
              class="pos-absolute left-0 bottom-[2rpx] z-0 w-[255rpx] h-[20rpx] title-bg"
            ></view>
          </view>

          <view>
            <view class="text-[28rpx] lh-[42rpx]">1. 视房态升级房型 (不含套房)</view>
            <view class="text-[28rpx] lh-[42rpx]">1. 视房态升级房型 (不含套房)</view>
          </view>
        </view> -->
        <view
          v-for="(promotionItem, promotionIndex) in props.promotions"
          :key="'promotion' + promotionIndex"
          class="box-border p-[30rpx] mb-[24rpx] bg-[#fff] rounded-[30rpx]"
        >
          <!-- 标题 -->
          <view class="pos-relative mb-[20rpx]">
            <view class="pos-relative z-1 font-bold text-[32rpx] lh-[45rpx]">
              {{
                `${promotionItem?.type === 1 ? '订立享' : '确认后享'} ${promotionsTagName(promotionItem?.name)}`
              }}
            </view>
            <view
              class="pos-absolute left-0 bottom-[2rpx] z-0 w-[255rpx] h-[20rpx]"
              :class="promotionItem?.type === 1 ? 'title-bg' : 'title-bg2'"
            ></view>
          </view>
          <!-- 内容 -->
          <view>
            <view
              v-if="promotionItem?.remark"
              class="box-border w-full py-[16rpx] px-[20rpx] mb-[20rpx] bg-[rgba(250,81,81,0.1)] text-[26rpx] text-[#FA5151] lh-[40rpx] rounded-[12rpx]"
            >
              {{ promotionItem?.remark }}
            </view>
            <view class="flex flex-col text-[24rpx] text-[#767675] lh-[40rpx]">
              <text>
                {{
                  `入住-退房日期：${startTimeHandle(promotionItem?.startTime)}至 ${dayjs(promotionItem?.endTime).format('YYYY-MM-DD')}`
                }}
              </text>
              <text v-if="promotionItem?.directions">
                {{ `促销说明：${promotionItem?.directions}` }}
              </text>
              <text v-if="promotionItem?.priceType">
                {{ `适用价格：${promotionItem?.priceType}` }}
              </text>
              <text v-if="promotionItem?.roomRequirements">
                {{ `适用房型：${promotionItem?.roomRequirements}` }}
              </text>
              <text v-if="promotionItem?.remark">
                {{ `备注：${promotionItem?.remark}` }}
              </text>
            </view>
          </view>
        </view>
      </view>
      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view>
    <!-- <view class="pos-absolute bottom-0 left-0 w-full bg-[#fff] popup-footer-box">
      <view class="box-border flex justify-between items-center w-full h-[130rpx] px-[30rpx]">
        <view class="flex items-baseline text-[#FF4222]">
          <view class="text-[28rpx] font-bold">￥</view>
          <view class="font-bold text-[40rpx]">2600</view>
          <view class="text-[22rpx]">起/晚</view>
        </view>
        <wd-button
          :hairline="false"
          custom-class="!w-[400rpx] !h-[88rpx] !lh-[88rpx] !m-0 !text-[#2F2F2F] !bg-[#FFD832] !text-[32rpx] !font-bold book-now-but"
        >
          立即预订
        </wd-button>
      </view>
      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view> -->
  </wd-popup>
</template>

<script lang="ts" setup>
import { Promotion } from '@/service/hotel-details/hotel-details.d'
import dayjs from 'dayjs'
const props = defineProps<{
  promotions: Promotion[]
}>()
const isShow = ref(false)
const showPopupWrap = () => {
  isShow.value = true
}
const hidePopupWrap = () => {
  isShow.value = false
}
const promotionsTagName = (name: string) => {
  const parts = name.split('（')
  return parts[0].trim()
}
const startTimeHandle = (startTime: number) => {
  // 获取当前时间的时间戳
  const currentTime = dayjs().valueOf()
  // 如果当前时间大于等于startTime，则返回当前时间
  if (currentTime >= startTime) {
    return `即日起`
  } else {
    return dayjs(startTime).format('YYYY-MM-DD')
  }
}
defineExpose({
  showPopupWrap,
  hidePopupWrap,
})
</script>

<style lang="scss" scoped>
.vip-d-popup {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/vip-d-popup-bg.png')
    0 0 no-repeat;
  background-size: 100%;
}
.title-bg {
  background: linear-gradient(
    90deg,
    #ffa4a4 0%,
    rgba(255, 255, 255, 0) 50%,
    rgba(255, 255, 255, 0) 100%
  );
}
.title-bg2 {
  background: linear-gradient(
    90deg,
    #ffdc6a 0%,
    rgba(255, 255, 255, 0) 50%,
    rgba(255, 255, 255, 0) 100%
  );
}
.popup-footer-box {
  box-shadow: 0rpx -3rpx 20rpx 0rpx rgba(41, 41, 41, 0.1);
}
.book-now-but {
  box-shadow: 0rpx 18rpx 45rpx -13rpx #ffd832 !important;
}
</style>
