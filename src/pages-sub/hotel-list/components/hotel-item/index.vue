<template>
  <view class="flex justify-between mb-[30rpx]" @click="toHotelDetail(props.hotelItem)">
    <view class="pos-relative overflow-hidden rounded-[16rpx]">
      <image
        :src="props.hotelItem.image.split(',')?.[0]"
        mode="aspectFill"
        class="w-[220rpx] min-h-[300rpx] h-full"
      />
      <view
        v-if="props.hotelItem.brand.groupName"
        class="pos-absolute bottom-0 left-0 box-border pt-[10rpx] w-full h-[72rpx] px-[20rpx] center text-center hm-medium-500 text-[24rpx] text-[#fff] pic-bottom-tip"
      >
        {{ props.hotelItem.brand.groupName }}
      </view>
      <!-- 已售空 -->
      <!-- <view
        v-if="!props.hotelItem.status"
        class="pos-absolute bottom-0 right-0 top-0 left-0 m-auto flex justify-center items-center bg-[rgba(0,0,0,0.6)]"
      >
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/sold-out.png"
          mode="aspectFit"
          class="w-[112rpx] h-[112rpx]"
        />
      </view> -->
    </view>

    <view class="pos-relative w-[450rpx] pb-[52rpx]">
      <view class="flex items-start box-border">
        <view class="mb-[4rpx] text-[30rpx] hm-medium-500 text-[#2F2F2F] lh-[42rpx] ellipsis-2">
          {{ props.hotelItem.name }}
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/hotel-pr-tag.png"
            mode="aspectFit"
            class="w-[118rpx] h-[43rpx] shrink-0 ml-[4rpx]"
            v-if="props.hotelItem.promotions?.length"
          />
        </view>
      </view>

      <view class="mb-[6rpx] text-[24rpx] text-[#9E9E9E] lh-[32rpx] truncate">
        {{ props.hotelItem.nameEn }}
      </view>
      <view class="mb-[12rpx] text-[24rpx] text-[#767675] lh-[34rpx] truncate">
        {{ props.hotelItem.address || props.hotelItem.addressEn }}
      </view>
      <view class="flex flex-nowrap items-center overflow-hidden mb-[12rpx]">
        <template
          v-for="(tagListItem, index) in props.hotelItem?.tagList"
          :key="'tagListItem' + index"
        >
          <view
            v-if="tagListItem.text"
            class="shrink-0 h-[38rpx] px-[8rpx] mr-[12rpx] lh-[38rpx] bg-[#F8F8FA] text-[20rpx] text-[#767675]"
          >
            {{ tagListItem.text }}
          </view>
        </template>
      </view>
      <!-- <view v-if="props.hotelItem.promotions?.length" class="mb-[10rpx]">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/exclusive-price.png"
          mode="aspectFit"
          class="block w-[443rpx] h-[45rpx]"
        />
      </view> -->
      <!-- 确认后享 -->
      <view
        class="flex p-[14rpx] relative items-center mb-[10rpx] tag-box box-border w-full rounded-[10rpx]"
        v-if="props.hotelItem.enjoyAfter?.length"
      >
        <view
          class="absolute my-auto top-0 bottom-0 left-[-3rpx] w-[6rpx] h-[6rpx] bg-[#FEE4CF] border-[#FFFAF9] border-[3rpx] rounded-full"
        ></view>

        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/qrhx-tag.png"
          mode="aspectFit"
          class="block w-[96rpx] h-[29rpx] shrink-0 mr-[14rpx]"
        />
        <view class="flex flex-wrap items-center">
          <view
            class="center mr-[12rpx] my-[7rpx]"
            v-for="(tag, idx) in props.hotelItem.enjoyAfter"
            :key="idx"
          >
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/hotel-yes-tag.png"
              mode="scaleToFill"
              class="w-[20rpx] h-[20rpx] mr-[6rpx]"
            />
            <text class="text-[#864018] text-[24rpx]">{{ tag }}</text>
          </view>
        </view>
      </view>

      <!-- 订房立享 -->
      <view
        class="flex p-[14rpx] relative items-center mb-[10rpx] tag-box box-border w-full rounded-[10rpx]"
        v-if="props.hotelItem.enjoyCustomized?.length"
      >
        <view
          class="absolute my-auto top-0 bottom-0 left-[-3rpx] w-[6rpx] h-[6rpx] bg-[#FEE4CF] border-[#FFFAF9] border-[3rpx] rounded-full"
        ></view>

        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/dflx-tag.png"
          mode="aspectFit"
          class="block w-[96rpx] h-[29rpx] shrink-0 mr-[14rpx]"
        />
        <view class="flex flex-wrap items-center">
          <view
            class="center mr-[12rpx] my-[7rpx]"
            v-for="(tag, idx) in props.hotelItem.enjoyCustomized"
            :key="idx"
          >
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/hotel-yes-tag.png"
              mode="scaleToFill"
              class="w-[20rpx] h-[20rpx] mr-[6rpx]"
            />
            <text class="text-[#864018] text-[24rpx]">{{ tag }}</text>
          </view>
        </view>
      </view>

      <view
        class="flex flex-wrap items-center overflow-hidden w-full max-h-[90rpx] mb-[12rpx]"
        v-if="false"
      >
        <view
          v-for="(promotionsItem, index) in props.hotelItem?.promotions"
          :key="'promotions' + index"
          class="shrink-0 h-[38rpx] px-[8rpx] mr-[12rpx] mb-[12rpx] lh-[38rpx] bg-[#F8F8FA] text-[20rpx] text-[#767675]"
        >
          {{ promotionsTagName(promotionsItem?.name) }}
        </view>
      </view>
      <view
        class="pos-absolute left-0 bottom-0 flex items-baseline justify-end w-full h-[52rpx] text-[#FF4222]"
      >
        <template v-if="isLogined">
          <template v-if="!props.hotelItem?.loadPrice && !props.hotelItem?.hotelPrice?.minPrice">
            <view class="text-[30rpx] text-[#767675] font-bold">优惠加载中</view>
          </template>
          <template v-else-if="props.hotelItem?.hotelPrice?.minPrice">
            <view class="font-bold text-[28rpx]">￥</view>
            <view class="hm-medium-500 text-[40rpx]">
              {{ props.hotelItem?.hotelPrice?.minPrice ?? '-' }}
            </view>
            <view class="ml-[4rpx] text-[22rpx]">起</view>
          </template>
        </template>
        <template v-else>
          <view class="hm-medium-500 text-[40rpx]">？？？</view>
        </template>
      </view>
      <!-- 已售空白色蒙板 -->
      <!-- <view
        v-if="!props.hotelItem.status"
        class="pos-absolute bottom-0 right-0 top-0 left-0 m-auto flex justify-center items-center bg-[rgba(255,255,255,0.5)]"
      ></view> -->
    </view>
  </view>
</template>

<script lang="ts" setup>
import { HotelListDTO } from '@/service/hotel-list/hotel-list.d'
import { useUserStore, useHotelDetStore } from '@/store'
import { navigateTo } from '@/utils/navigateTo'

const props = defineProps<{
  hotelItem: HotelListDTO
  priceLoading: boolean
}>()
const userStore = useUserStore()
const hotelDetStore = useHotelDetStore()
const isLogined = userStore?.isLogined
const promotionsTagName = (name: string) => {
  const parts = name.split('（')
  return parts[0].trim()
}
const toHotelDetail = (item: HotelListDTO) => {
  if (isLogined) {
    hotelDetStore.setHotelListItemDetails(item)
    navigateTo('/pages-sub/hotel-details/index', { id: item.id })
  } else {
    navigateTo('/pages/login/index')
  }
}
</script>

<style lang="scss" scoped>
.pic-bottom-tip {
  // background: linear-gradient(to right, #ffdcae 0%, #fff1df 100%);
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/pic-btm-tip.png')
    0 0 no-repeat;
  background-size: 100% 100%;
}
.tag-box {
  background: linear-gradient(
    90deg,
    rgba(255, 226, 208, 0.4) 0%,
    rgba(255, 223, 214, 0.1) 49%,
    rgba(255, 255, 255, 0) 100%
  );
}
</style>
