<!--
 * @Author: Czy
 * @Date: 2024-12-04 14:05:17
 * @FilePath: /luxury-travel/src/pages/index/index.vue
 *  
-->
<!-- 使用 type="home" 属性设置首页，其他页面不需要设置，默认为page；推荐使用json5，更强大，且允许注释 -->
<route lang="json5" type="home">
{
  layout: 'tabbar',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '首页',
  },
}
</route>
<template>
  <view class="h-[250px]">
    <wd-swiper
      v-if="swiperList?.length"
      :list="swiperList"
      autoplay
      v-model:current="current"
      @click="handleClick"
      :height="250"
      value-key="imgUrl"
      customClass="!rounded-0 "
      :indicator="{ type: 'dots-bar' }"
    ></wd-swiper>
  </view>

  <view
    class="rounded-[24rpx] relative mx-[32rpx] -mt-[98rpx] w-auto px-[40rpx] pb-[30rpx] pt-[10rpx] bg-[#fff]"
  >
    <zero-privacy onNeed position="bottom" color="#FFD832" @needAuthorization="needAuthorization" />

    <view class="flex justify-center items-center h-[110rpx]">
      <text class="w-[80%] truncate text-[36rpx] leading-[45rpx] hm-bold-2" @click="goAddress">
        {{ useSearchStore().cityInfo.cityName }}
      </text>
      <view class="w-[20%] flex flex-col items-center" @click="refreshLocation">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/home-lant.png"
          class="w-[32rpx] h-[32rpx]"
          mode="scaleToFill"
        />
        <text class="text-[20rpx] mt-1 text-[#767675]">当前位置</text>
      </view>
    </view>
    <view class="bg-[#F3F4F8] h-[2rpx] w-full"></view>

    <hotel-calendar-cell type="cell" />

    <view class="bg-[#F3F4F8] h-[2rpx] w-full"></view>

    <view
      class="text-[#ACACAC] text-[30rpx] flex justify-between items-center h-[110rpx]"
      @click="goSearch"
    >
      <!-- <text>酒店/关键词/品牌</text> -->
      <text
        class="flex-auto w-0 truncate"
        :class="[searchKeyword ? 'text-[#2F2F2F]' : 'text-[#C7C7C7]']"
      >
        {{ searchKeyword || '酒店/关键词/品牌' }}
      </text>

      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/home-right.png"
        mode="scaleToFill"
        class="w-[20rpx] h-[20rpx] mr-[1] shrink-0"
      />
    </view>

    <view class="bg-[#F3F4F8] h-[2rpx] w-full mb-[30rpx]"></view>
    <!-- <wd-button custom-class="!w-full !h-[96rpx]" @click="searchHotel" size="large">
      查询酒店
    </wd-button> -->
    <view
      class="h-[96rpx] custom-bg rounded-full flex items-center justify-center text-[34rpx] hm-medium-500"
      @click="searchHotel"
    >
      查询酒店
    </view>
  </view>

  <view class="mt-[30rpx] mb-[25rpx] mx-[30rpx]">
    <image
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/home-banner.png"
      mode="scaleToFill"
      class="w-[690rpx] h-[312rpx]"
    />
  </view>

  <view class="mt-[30rpx] mb-[25rpx] mx-[30rpx] flex justify-center">
    <image
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/home-video.png"
      mode="scaleToFill"
      class="w-[690rpx] h-[262rpx]"
      v-if="!isPlayVideo"
      @click="tapPalyVideo"
    />

    <video
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/index-movie.mp4"
      v-else
      class="w-[690rpx] h-[320rpx]"
    />
  </view>
  <login-toolbar :isLogined="isLogined" />
  <authorization-popup @refreshLocation="refreshLocation" />
  <customer-fab />
</template>

<script lang="ts" setup>
import { tabbarStore } from '@/components/fg-tabbar/tabbar'
import { navigateTo } from '@/utils/navigateTo'
import { useUserStore, useSearchStore, useHotelDetStore } from '@/store'
import { EnumType } from '@/service/hotel-list/hotel-list.d'
import { GetBannerImages } from '@/service/home'
import { useToast } from 'wot-design-uni'

const isLogined = computed(() => useUserStore().isLogined ?? false)
const toast = useToast()

const current = ref<number>(0)
const searchKeyword = computed(() => {
  if (useSearchStore().cityInfo.type === EnumType.BRAND) {
    return useSearchStore()
      .cityInfo.brands.map((item) => item.name)
      .join(',')
  }
  if (useSearchStore().cityInfo.type === EnumType.ADDRESS) {
    return useSearchStore().cityInfo.address
  }
  return ''
})

const swiperList = ref([])

const isPlayVideo = ref(false)
const hotelDetStore = useHotelDetStore()
function handleClick(e) {
  if (isLogined.value) {
    // 做法与首页搜索相同
    hotelDetStore.setHotelListItemDetails({})
    navigateTo('/pages-sub/hotel-details/index', { id: e.item.hotelId })
  } else {
    toast.show('请先登录')
  }
}

const tapPalyVideo = () => {
  isPlayVideo.value = true
}
const searchHotel = () => {
  navigateTo('/pages-sub/hotel-list/index')
}

defineOptions({
  name: 'Home',
})

// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync()

// 测试 uni API 自动引入
onLoad(() => {
  useSearchStore().fetchUserLocation()
  getBanner()
})
// 跳转城市选择页
const goAddress = () => {
  navigateTo('/pages/location-select/index')
}

const getBanner = () => {
  GetBannerImages({
    pageSize: 10,
    pageNum: 1,
  }).then((res) => {
    swiperList.value = res.rows
  })
}

const goSearch = () => {
  navigateTo('/pages-sub/search/index')
}

onShow((e) => {
  tabbarStore.curIdx !== 0 && tabbarStore.setCurIdx(0)
})
watch(
  () => useSearchStore().cityInfo.cityName,
  () => {
    getBanner()
  },
)
const needAuthorization = (params) => {
  console.log('params', params)
}

const refreshLocation = () => {
  useSearchStore().fetchUserLocation()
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

<style>
.main-title-color {
  color: #d14328;
}

:root,
page {
  --wot-swiper-radius: 0rpx;
}
:deep(.wd-swiper-nav--bottom) {
  bottom: 24% !important;
}
.custom-bg {
  background-color: #ffce00;
  background-image: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/home-btn-bg.png');
  background-repeat: no-repeat;
  background-size: cover;
  box-shadow: 0rpx 5rpx 23rpx 0rpx rgba(255, 206, 0, 0.59);
}
</style>
