<!--
 * @Author: Czy
 * @Date: 2024-12-10 18:12:11
 * @FilePath: /luxury-travel/src/pages-sub/hotel-details/hotel-introduce.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '酒店详情',
  },
}
</route>

<template>
  <scroll-view class="h-[100vh] relative" scroll-y @scroll="onScroll">
    <fly-navbar
      title="酒店详情"
      returnButColorClass="text-[#000]"
      textColor="#000"
      :immersiveTop="scrollTop"
    />
    <view class="absolute top-0 left-0 right-0 bottom-0 m-auto z-[-1] head-bg-handle"></view>

    <view class="py-[20rpx] px-[30rpx] min-h-[480rpx] pt-[200rpx]">
      <view class="text-[42rpx] font-bold">{{ detail.hotelName || props.name || '-' }}</view>
      <view class="text-[#9E9E9E] text-[24rpx] mt-1">{{ props?.nameEn || '-' }}</view>

      <view
        class="bg-[rgba(255,255,255,0.3)] mt-[40rpx] rounded-[30rpx] border-[2rpx] border-solid border-[white] p-[30rpx] lh-[54rpx]"
      >
        <view class="flex items-center text-[30rpx]">
          <text class="text-[#999A9F]">入离时间</text>
          <text class="ml-[30rpx] font-bold">
            {{ checkTimeName() }}
          </text>
        </view>

        <view class="flex items-center text-[30rpx]">
          <text class="text-[#999A9F]">开业时间</text>
          <text class="ml-[30rpx] font-bold">{{ props?.openingTime || '-' }}</text>
        </view>

        <!-- <view class="flex items-center text-[30rpx] mb-[12rpx]">
          <text class="text-[#999A9F]">房间数量</text>
          <text class="ml-[30rpx]">{{ props?.roomNum }}</text>
        </view> -->

        <view class="flex items-center text-[30rpx] mt-[35rpx]">
          <text class="text-[#999A9F]">酒店电话</text>
          <view class="flex justify-between items-center flex-1">
            <text class="ml-[30rpx] font-bold">{{ detail.phone || props?.telephone || '-' }}</text>
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/hotel-phone.png"
              mode="aspectFit"
              class="w-[32rpx] h-[32rpx]"
              @click="toPhone(detail.phone || props?.telephone)"
            />
          </view>
        </view>

        <view class="flex text-[30rpx]">
          <text class="text-[#999A9F]">酒店地址</text>
          <view class="flex justify-between items-center flex-1">
            <text class="ml-[30rpx] font-bold">{{ props?.address || '-' }}</text>
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/hotel-location.png"
              mode="aspectFit"
              class="w-[32rpx] h-[32rpx] shrink-0"
              @click="toAddress"
            />
          </view>
        </view>
      </view>
    </view>

    <view class="w-screen bg-[#f7f7f7] h-[20rpx]"></view>
    <view class="bg-[#fff] w-screen p-[30rpx] box-border !px-[30rpx]" v-if="detail?.remark">
      <view class="text-[32rpx] font-500 mb-2 font-bold">特别备注</view>
      <view class="text-[24rpx] text-[#767675] text-[24rpx] lh-[42rpx]">
        <uv-parse :content="formatRichText(detail?.remark)"></uv-parse>
        <!-- <rich-text :nodes="formatRichText(detail?.remark)"></rich-text> -->
      </view>
    </view>

    <view
      class="bg-[#fff] w-screen p-[30rpx] mt-[20rpx] box-border !px-[30rpx]"
      v-if="detail?.thirdExpenses"
    >
      <view class="text-[32rpx] font-500 mb-2 font-bold">第三人费用</view>
      <view class="text-[24rpx] text-[#767675] text-[24rpx] lh-[42rpx]">
        <uv-parse :content="formatRichText(detail?.thirdExpenses)"></uv-parse>
        <!-- <rich-text :nodes="formatRichText(detail?.remark)"></rich-text> -->
      </view>
    </view>

    <view
      class="bg-[#fff] w-screen p-[30rpx] mt-[20rpx] box-border !px-[30rpx]"
      v-if="detail?.petPolicy"
    >
      <view class="text-[32rpx] font-500 mb-2">宠物政策</view>
      <view class="text-[24rpx] text-[#767675] text-[24rpx] lh-[42rpx]">
        <uv-parse :content="formatRichText(detail?.petPolicy)"></uv-parse>
        <!-- <rich-text :nodes="formatRichText(detail?.remark)"></rich-text> -->
      </view>
    </view>

    <view
      class="bg-[#fff] w-screen p-[30rpx] mt-[20rpx] box-border !px-[30rpx]"
      v-if="detail?.otherDetail"
    >
      <view class="text-[32rpx] font-500 mb-2">其他信息</view>
      <view class="text-[24rpx] text-[#767675] text-[24rpx] lh-[42rpx]">
        <uv-parse :content="formatRichText(detail?.otherDetail)"></uv-parse>

        <!-- <rich-text :nodes="formatRichText(detail?.otherDetail)" @click="test"></rich-text> -->
      </view>
    </view>

    <view
      class="bg-[#fff] w-screen p-[30rpx] mt-[20rpx] box-border !px-[30rpx]"
      v-if="detail?.roomDetail"
    >
      <view class="text-[32rpx] font-500 mb-2">联通房或相邻房</view>
      <view class="text-[24rpx] text-[#767675] text-[24rpx] lh-[42rpx]">
        <uv-parse :content="formatRichText(detail?.roomDetail)"></uv-parse>
        <!-- <rich-text :nodes="formatRichText(detail?.roomDetail)"></rich-text> -->
      </view>
    </view>

    <view
      class="bg-[#fff] w-full p-[30rpx] mt-[20rpx] box-border !px-[30rpx]"
      v-if="detail?.graphicDetail"
    >
      <view class="text-[32rpx] font-500 mb-2">简介</view>
      <view class="text-[24rpx] text-[#767675] text-[24rpx] lh-[42rpx]">
        <!-- <rich-text :nodes="formatRichText(detail?.graphicDetail)"></rich-text> -->
        <uv-parse :content="formatRichText(detail?.graphicDetail)"></uv-parse>
      </view>
    </view>
  </scroll-view>
</template>

<script lang="ts" setup>
//
import { hotelPicTextDetails } from '@/service/hotel-details/hotel-details'

import { openLocation } from '@/utils'

const detail = ref<any>({})

const scrollTop = ref(0)
const onScroll = (e: any) => {
  scrollTop.value = e.detail.scrollTop
}
const props = defineProps<{
  hotelId: string
  openingTime: string
  name: string
  nameEn: string
  // roomNum: string
  address: string
  longitude: string
  latitude: string
  telephone?: string
  checkinTime?: string
  checkoutTime?: string
}>()
const getHotelPicTextDetails = () => {
  hotelPicTextDetails({ hotelId: props.hotelId }).then((res) => {
    detail.value = res.data
  })
}

const formatRichText = (html: string) => {
  if (!html) return

  // // 控制小程序中图片大小
  let newContent = html.replace(/<img[^>]*>/gi, function (match, capture) {
    match = match.replace(/style="[^"]+"/gi, '').replace(/style='[^']+'/gi, '')
    match = match.replace(/width="[^"]+"/gi, '').replace(/width='[^']+'/gi, '')
    match = match.replace(/height="[^"]+"/gi, '').replace(/height='[^']+'/gi, '')
    return match
  })
  newContent = newContent.replace(/style="[^"]+"/gi, function (match, capture) {
    match = match
      .replace(/width:[^;]+;/gi, 'max-width:100%;')
      .replace(/width:[^;]+;/gi, 'max-width:100%;')
    return match
  })
  // newContent = newContent.replace(/<br[^>]*\/>/gi, '')
  newContent = newContent.replace(
    /<img/gi,
    '<img style="max-width:100%;height:auto;display:inline-block;margin:18rpx auto;"',
  )
  return newContent
}

const checkTimeName = () => {
  let resVal = ''
  if (detail.value?.checkTime) {
    resVal = `入住${detail.value?.checkTime.split(',')[0]} ~ 离店${detail.value?.checkTime.split(',')[1]}`
  } else if (props.checkinTime && props.checkoutTime) {
    resVal = `入住${props.checkinTime} ~ 离店${props.checkoutTime}`
  } else {
    resVal = '-'
  }
  return resVal
}

onMounted(() => {
  getHotelPicTextDetails()
})

const toPhone = (phone: string) => {
  if (!phone) return
  uni.makePhoneCall({
    phoneNumber: phone,
  })
}

const toAddress = () => {
  if (!props?.address) return
  openLocation(parseFloat(props.longitude), parseFloat(props.latitude), props.address)
}
onShareAppMessage((res) => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '嗨行奢旅',
    // imageUrl: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})
onShareTimeline(() => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '嗨行奢旅',
    // imageUrl: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})
</script>

<style lang="scss" scoped>
.head-bg-handle {
  background: #fff
    url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/introduce-bg.png') 0 0
    no-repeat;
  background-size: 100%;
}
</style>
