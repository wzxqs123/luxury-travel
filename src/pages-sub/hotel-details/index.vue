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
  <scroll-view class="h-[100vh] bg-[#fff]" scroll-y @scroll="onScroll">
    <fly-navbar
      :title="scrollTop > 250 && detailsCon.hotel?.name"
      textColor="#2F2F2F"
      :immersiveTop="scrollTop"
      :scrollTopHandleNum="250"
    />
    <view class="w-full h-[635rpx]">
      <wd-swiper
        v-if="swiperList?.length"
        :list="swiperList"
        autoplay
        v-model:current="current"
        @click="handleImgClick"
        height="635rpx"
      >
        <template #indicator="{ current }">
          <view
            v-if="bannerListTotal"
            class="pos-absolute left-[28rpx] bottom-[88rpx] flex items-center"
          >
            <view
              v-for="(item, index) in swiperList"
              :key="'banner' + index"
              :class="{
                'banner-no-current': current !== index,
                'banner-current': current === index,
              }"
              class="mx-[8rpx] rounded-[16rpx]"
              @tap="tapBannerItem(index)"
            >
              <image :src="item" mode="scaleToFill" class="w-[66rpx] h-[66rpx] rounded-[16rpx]" />
            </view>
          </view>
          <view
            v-if="bannerListTotal"
            class="pos-absolute right-[30rpx] bottom-[90rpx] flex items-center h-[44rpx] px-[14rpx] bg-[rgba(0,0,0,0.5)] lh-[44rpx] text-[#fff] rounded-[54rpx]"
            @click="handleImgClick"
          >
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/img-icon.png"
              mode="aspectFit"
              class="w-[22rpx] h-[22rpx]"
            />
            <view class="ml-[6rpx] text-[#fff] text-[24rpx]">{{ bannerListTotal }}</view>
            <wd-icon
              name="arrow-right"
              size="14rpx"
              custom-class="pt-[2rpx] ml-[6rpx] text-[#fff]"
            ></wd-icon>
          </view>
        </template>
      </wd-swiper>
    </view>
    <view
      class="pos-relative z-1 box-border w-full p-[30rpx] mt-[-65rpx] bg-[#fff] border-b-[16rpx] border-solid border-[#FAFAFA] border-t-none border-x-none rounded-t-[30rpx]"
    >
      <view class="flex justify-between items-end mb-[10rpx]" @click="goIntroduce">
        <view class="flex items-end">
          <view class="lh-[54rpx] text-[42rpx] hm-medium-500 text-[#2F2F2F]">
            {{ detailsCon.hotel?.name }}
          </view>
          <view
            v-if="detailsCon.hotel?.brand?.groupName"
            class="h-[32rpx] ml-[20rpx] lh-[32rpx] text-[22rpx] text-[#653E27]"
          >
            {{ detailsCon.hotel?.brand?.groupName }}
          </view>
        </view>
        <wd-icon name="arrow-right" size="28rpx" custom-class="text-[#2C2C2C]"></wd-icon>
      </view>
      <view
        class="mb-[16rpx] lh-[34rpx] text-[#9E9E9E] text-[24rpx] font-[Arial-Regular]"
        @click="goIntroduce"
      >
        {{ detailsCon.hotel?.nameEn }}
      </view>
      <view
        class="flex justify-between items-center mb-[8rpx]"
        v-if="detailsCon.hotel?.promotions?.length"
      >
        <view class="w-[443rpx] h-[45rpx]">
          <view class="pos-relative flex items-center w-full h-full" @tap="showPopupWrap">
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/exclusive-price.png"
              mode="aspectFit"
              class="w-full h-full"
            />
            <wd-icon
              name="arrow-right"
              size="14rpx"
              custom-class="pos-absolute top-0 bottom-0 left-[295rpx] m-auto lh-[45rpx] text-[#A86A45]"
            ></wd-icon>
          </view>
        </view>
        <view @tap="phoneCall(detailsCon.hotel?.telephone)">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/phone-call.png"
            mode="aspectFit"
            class="block w-[56rpx] h-[56rpx]"
          />
        </view>
      </view>
      <view class="flex flex-wrap pb-[14rpx] hotel-tag">
        <view
          v-for="(promotionsItem, index) in detailsCon.hotel?.promotions"
          :key="'promotions' + index"
          class="flex items-center box-border h-[50rpx] p-x[12rpx] mr-[16rpx] mb-[16rpx] bg-[#F3F4F8] rounded-[8rpx]"
          :class="{ 'is-active': selTagArr.includes(promotionsItem.id) }"
          @tap="selTag(promotionsItem.id)"
        >
          <view
            class="lh-[50rpx] text-[#767675] text-[24rpx]"
            :class="{ 'is-active-text': selTagArr.includes(promotionsItem.id) }"
          >
            {{ promotionsTagName(promotionsItem?.name) }}
          </view>
          <wd-icon
            v-if="selTagArr.includes(promotionsItem.id)"
            name="close"
            size="16rpx"
            custom-class="ml-[10rpx] text-[#803B00]"
          ></wd-icon>
        </view>
      </view>
      <view
        class="flex items-center box-border w-full h-[127rpx] px-[25rpx] mb-[26rpx] map-bg"
        @tap="
          openMap(
            detailsCon.hotel?.latitude,
            detailsCon.hotel?.longitude,
            detailsCon.hotel?.address,
          )
        "
      >
        <view class="max-w-[375rpx] lh-[54rpx] text-[30rpx] text-[#2F2F2F] hm-medium-500 truncate">
          {{ detailsCon.hotel?.address || detailsCon.hotel?.addressEn }}
        </view>
      </view>
      <!-- 酒店专享优惠 -->
      <view
        v-if="hotelPicTextInfo?.remark"
        class="flex items-center justify-between box-border w-full px-[10rpx] h-[74rpx] bg-[#F8F8FA] rounded-[16rpx]"
        @click="goIntroduce"
      >
        <view class="center">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/speaker-tips.png"
            mode="aspectFit"
            class="block w-[57rpx] h-[57rpx] mr-[18rpx]"
          />
          <view
            class="max-w-[528rpx] h-[54rpx] mr-[30rpx] lh-[54rpx] text-[#2F2F2F] text-[26rpx] truncate"
          >
            {{ hotelPicTextInfo?.remark.replace(/<[^>]+>/g, '') }}
          </view>
        </view>

        <wd-icon name="arrow-right" size="28rpx" custom-class="text-[#2C2C2C]"></wd-icon>
      </view>
    </view>
    <RpDetails
      ref="rpDetailsRef"
      :id="query.id"
      :selTagArr="selTagArr"
      :scrollTop="scrollTop"
    ></RpDetails>

    <!-- 底部安全区 -->
    <wd-gap safe-area-bottom height="0"></wd-gap>
    <customer-fab />
  </scroll-view>
  <VipDiscount
    v-show="detailsCon.hotel?.promotions?.length"
    ref="vipDiscountRef"
    :promotions="detailsCon.hotel?.promotions"
  ></VipDiscount>
</template>

<script lang="ts" setup>
import {
  hotelImagesList,
  hotelDetails,
  hotelPicTextDetails,
} from '@/service/hotel-details/hotel-details'
import { HotelPicTextDetailsDTO, HotelDetailsDTO } from '@/service/hotel-details/hotel-details.d'
import { openLocation } from '@/utils'
import VipDiscount from './components/vip-discount/index.vue'
import { navigateTo } from '@/utils/navigateTo'
import { useHotelDetStore, useSearchStore } from '@/store'
import dayjs from 'dayjs'
import RpDetails from './components/rp-details/index.vue'

const query = defineProps<{ id: string }>() // 酒店id
const hotelDetStore = useHotelDetStore()

const bannerListTotal = ref(0)
const current = ref<number>(0)
const swiperList = ref<string[]>([])

const detailsCon = ref<Partial<HotelDetailsDTO>>({}) // 酒店详情数据
const selTagArr = ref<number[]>([])
const hotelPicTextInfo = ref<Partial<HotelPicTextDetailsDTO>>({})
const rpDetailsRef = ref()

const onScroll = (e: any) => {
  scrollTop.value = e.detail.scrollTop
}
const statusBarHeight = ref(0)
const scrollTop = ref(0)
const shadow = ref(true)
const navBarStyle = computed(() => {
  let style = 'padding-top: ' + statusBarHeight.value + 'px;'

  // if (this.bg) {
  //   style += 'color: ' + this.color + ';'
  //   style += 'background-color: ' + this.bg + ';'
  //   return style
  // }

  if (scrollTop.value <= 100) {
    style += 'background-color: rgba(255,255,255,0);'
    if (shadow.value) {
      style += 'box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0);'
    }
  } else {
    style += 'background-color: rgba(255,255,255,1);'
    if (shadow.value) {
      style += 'box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);'
    }
  }
  return style
})
const vipDiscountRef = ref()

// 图片列表
const imgList = () => {
  hotelImagesList({
    id: query.id,
  }).then((res) => {
    hotelDetStore.setBannerImgList(res.rows)
    const imgs = res.rows.map((item) => item.url)
    swiperList.value = imgs.slice(0, 4)
    bannerListTotal.value = imgs.length
  })
}
const handleImgClick = () => {
  if (bannerListTotal.value) {
    navigateTo('/pages-sub/photo-album/index')
  }
}
const tapBannerItem = (index: number) => {
  current.value = index
}

// 获取酒店详情
const getHotelDetails = () => {
  hotelDetails({
    id: query.id,
    startDate: useSearchStore().hotelDateRange.arrivalDate,
    endDate: useSearchStore().hotelDateRange.departureDate,
    days: dayjs(useSearchStore().hotelDateRange.departureDate).diff(
      dayjs(useSearchStore().hotelDateRange.arrivalDate),
      'day',
    ),
    num: hotelDetStore.hotelPeopleNum,
  }).then((res) => {
    const { promotions } = hotelDetStore.hotelListItemDetails
    detailsCon.value = res.data

    if (promotions?.length > 0 && detailsCon.value.hotel?.promotions?.length === 0) {
      detailsCon.value.hotel = { ...detailsCon.value.hotel, promotions }
    }
    if (swiperList.value.length === 0) {
      swiperList.value = [detailsCon.value?.hotel?.image]
    }
    if (
      Object.keys(hotelDetStore.hotelListItemDetails).length === 0 &&
      hotelDetStore.hotelListItemDetails.constructor === Object
    ) {
      hotelDetStore.setHotelListItemDetails(detailsCon.value.hotel)
    }
  })
}
// 获取酒店图文详情
const getHotelPicTextDet = () => {
  hotelPicTextDetails({
    hotelId: query.id,
  }).then((res) => {
    hotelPicTextInfo.value = res.data
  })
}
const openMap = (latitude: string, longitude: string, address: string) => {
  openLocation(
    parseFloat(longitude), // 经度
    parseFloat(latitude), // 纬度
    address, // 地址
  )
}
const promotionsTagName = (name: string) => {
  const parts = name.split('（')
  return parts[0].trim()
}
const phoneCall = (phoneVal: string) => {
  uni.makePhoneCall({
    phoneNumber: phoneVal,
  })
}
const goIntroduce = () => {
  const {
    id,
    name,
    nameEn,
    address,
    addressEn,
    longitude,
    latitude,
    openingTime,
    telephone,
    checkinTime,
    checkoutTime,
  } = detailsCon.value.hotel
  navigateTo('/pages-sub/hotel-details/hotel-introduce', {
    hotelId: id,
    openingTime,
    name,
    nameEn,
    address: address || addressEn,
    longitude,
    latitude,
    telephone,
    checkinTime,
    checkoutTime,
  })
}
const selTag = (id: number) => {
  const tagIndex = selTagArr.value.indexOf(id)
  if (tagIndex > -1) {
    selTagArr.value.splice(tagIndex, 1)
  } else {
    selTagArr.value = [id]
  }
  rpDetailsRef.value?.rpFilter()
}
const showPopupWrap = () => {
  vipDiscountRef.value.showPopupWrap()
}
onLoad(() => {
  imgList()
})
onShow(() => {
  getHotelDetails()
  getHotelPicTextDet()
})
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
.hotel-tag {
  .is-active {
    color: #803b00;
    background: rgba(128, 59, 0, 0.1);
    border: 2rpx solid #803b00;
  }
  .is-active-text {
    color: #803b00;
  }
}
.map-bg {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/map-bg.png')
    0 0 no-repeat;
  background-size: contain;
}
.banner-current {
  border: 2px solid #fff;
}
.banner-no-current {
  border: 1px solid #fff;
}

.zmxy-nav-bar {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 99;
  padding-top: 0;
  padding-right: 110px;
  background-color: rgba(255, 255, 255, 0);
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0);
  transition:
    background-color 0.8s,
    box-shadow 0.8s;

  .zmxy-header {
    width: 100%;
    height: 44px;
    padding-left: 10px;
    overflow: hidden;
    line-height: 44px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
