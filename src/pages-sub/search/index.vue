<!-- 首页搜索 -->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '搜索',
    navigationBarBackgroundColor: '#F3F4F8',
  },
}
</route>

<template>
  <view class="h-[100vh] bg-[#F3F4F8] flex flex-col">
    <view class="px-[30rpx] mt-[7rpx] mb-[27rpx] w-full box-border relative box-border">
      <wd-search
        v-model="keyword"
        placeholder-left
        custom-class="custom-search"
        :maxlength="40"
        placeholder="酒店/关键词/品牌"
        hide-cancel
        @search="change"
        @change="change"
      />
      <wd-img
        width="34rpx"
        height="34rpx"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/color-search.png"
        custom-class="search-icon"
        v-if="!keyword"
      />
    </view>
    <view :class="['container', { bgImg: !keyword }]">
      <scroll-view scroll-y class="scrollHeight" :show-scrollbar="false" :enhanced="true">
        <OtaList v-if="!keyword" @chang="handleOtaChange">
          <HistoryCity @select="handleSelect" :storageKey="BRAND_STORAGE_KEY"></HistoryCity>
        </OtaList>
        <SearchList v-else-if="!loading" :data="searchData"></SearchList>
      </scroll-view>
    </view>
    <view class="ota-btn">
      <wd-button block size="large" custom-class="!hm-medium-500" @click="handleBrandClick">
        确定
      </wd-button>
      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view>
  </view>
</template>

<script lang="ts" setup>
import OtaList from './components/ota-list/index.vue'
import SearchList from './components/search-list/index.vue'
import { useSearchStore } from '@/store'
import { EnumType, HotelEsList, HotelBrandMapPoiDTO } from '@/service/hotel-list/hotel-list.d'
import { getHotelBrandMapPoi, getHotelBrandList } from '@/service/hotel-list/hotel-list'
import HistoryCity from './components/history-city/history-city.vue'
import { BRAND_STORAGE_KEY } from '@/utils/constants'

const keyword = ref('')
const loading = ref(false)
const brands = ref<{ id: number; name: string }[]>([])
const timer = ref(null)
const searchData = reactive<{
  hotelList: HotelEsList[]
  list: HotelBrandMapPoiDTO[]
}>({
  hotelList: [],
  list: [],
})

const change = ({ value }) => {
  loading.value = true
  if (timer.value) {
    clearTimeout(timer.value)
    timer.value = null
  }
  timer.value = setTimeout(() => {
    // 酒店品牌页搜索-地图POI
    Promise.allSettled([
      getHotelBrandMapPoi({ region: useSearchStore().cityInfo.cityName, query: value }),
      getHotelBrandList({ name: value }),
    ])
      .then((res) => {
        if (res[0].status === 'fulfilled') {
          searchData.list = res[0].value.rows || []
        }
        if (res[1].status === 'fulfilled') {
          searchData.hotelList = [
            ...res[1].value.data.hotelEsList,
            ...res[1].value.data.hotelEsEnList,
          ]
        }
      })
      .finally(() => {
        loading.value = false
      })
  }, 300)
}

const handleOtaChange = (value: { id: number; name: string }[]) => {
  brands.value = value
}

const handleBrandClick = () => {
  useSearchStore().cityInfo.type = EnumType.BRAND
  useSearchStore().cityInfo.brands = brands.value
  uni.navigateBack()
}

const handleSelect = (value: string) => {
  keyword.value = value
  change({ value })
}
</script>

<style lang="scss" scoped>
.container {
  box-sizing: border-box;
  flex: 1 1 auto;
  height: 0;
  padding: 30rpx 30rpx 0;
  background-color: #fff;
  border-top-left-radius: 31rpx;
  border-top-right-radius: 31rpx;
  &.bgImg {
    background-image: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/ota-bg.png');
    background-repeat: no-repeat;
    background-position: 0 0;
    background-size: 100% auto;
  }
}
.ota-btn {
  z-index: 100;
  padding: 30rpx;
  background-color: #fff;
  box-shadow: 0rpx -2rpx 20rpx 0rpx rgba(159, 159, 159, 0.16);
}

:deep(.custom-search) {
  padding: 0 !important;
  overflow: hidden;
  border-radius: 74rpx;
  .wd-search__block {
    background-color: #fff !important;
    .wd-icon-search {
      display: none;
    }
    .wd-search__input {
      height: 82rpx;
      padding-right: 70rpx !important;
      padding-left: 40rpx !important;
    }
    .wd-search__clear-icon {
      right: 30rpx;
      z-index: 10;
      padding: 0 !important;
      font-size: 34rpx !important;
      color: #999a9f !important;
    }
  }
}
:deep(.search-icon) {
  position: absolute !important;
  top: 50%;
  right: 60rpx;
  transform: translateY(-50%);
}
</style>
