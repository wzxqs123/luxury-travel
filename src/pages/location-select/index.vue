<!-- 定位城市，城市选择 -->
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
  <z-paging safe-area-inset-bottom>
    <template #top>
      <view class="header">
        <wd-search
          v-model="keyword"
          @search="change"
          @change="change"
          hide-cancel
          placeholder-left
          custom-class="customSearch"
          placeholder="搜索酒店/城市"
        />
        <view class="pl-[30rpx]" v-if="hotAreaDict.length > 0 && !keyword">
          <scroll-view scroll-x class="scrollHeight" :show-scrollbar="false" :enhanced="true">
            <view class="flex items-center text-[#999A9F] text-[30rpx]">
              <view
                v-for="(item, index) in hotAreaDict"
                :key="item.value"
                :class="[
                  'item',
                  currentArea.value === item.value && 'hm-bold-2',
                  {
                    active: currentArea.value === item.value && index < hotAreaDict.length - 1,
                    lastActive:
                      currentArea.value === item.value && index === hotAreaDict.length - 1,
                  },
                ]"
                @click="handleHotAreaClick(item)"
              >
                {{ item.value === 'CHINA' ? '中国' : item.name }}
              </view>
            </view>
          </scroll-view>
        </view>
        <view class="line"></view>
      </view>
    </template>
    <view class="container">
      <view class="wraper" v-if="!keyword">
        <LocationCurrentCell v-if="currentArea.value === 'CHINA'"></LocationCurrentCell>
        <HistoryCity @select="handleSelect" :storageKey="CITY_STORAGE_KEY"></HistoryCity>
        <HotCity :area="currentArea"></HotCity>
      </view>
      <SearchList v-else-if="!loading" :data="searchData"></SearchList>
    </view>
  </z-paging>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import LocationCurrentCell from '@/components/location-current-cell/location-current-cell.vue'
import HistoryCity from './components/history-city/history-city.vue'
import HotCity from '@/components/hot-city/hot-city.vue'
import SearchList from './components/search-list/index.vue'
import { GetHotAreaDict, CitySelect } from '@/service/city-search/city-search'
import { HotAreaDictRes, CitySelectDTO } from '@/service/city-search/city-search.d'
import { useSearchStore } from '@/store'
import { CITY_STORAGE_KEY } from '@/utils/constants'

const keyword = ref('')
const hotAreaDict = ref<HotAreaDictRes[]>([])
const currentArea = ref<HotAreaDictRes>({ name: '', value: '' })
const loading = ref(false)
const timer = ref(null)
const searchData = ref<CitySelectDTO>({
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
    // 搜索
    CitySelect({ name: value })
      .then((res) => {
        searchData.value = {
          hotelList: res.data.hotelList || [],
          list: res.data.list || [],
        }
      })
      .finally(() => {
        loading.value = false
      })
  }, 300)
}

const handleSelect = (value: string) => {
  keyword.value = value
  change({ value })
}

onMounted(() => {
  GetHotAreaDict().then((res) => {
    if (useSearchStore().cityInfo.areaId) {
      currentArea.value = {
        name: useSearchStore().cityInfo.areaName,
        value: useSearchStore().cityInfo.areaId,
      }
    } else {
      currentArea.value = res.rows?.[0]
    }

    hotAreaDict.value = res.rows
  })
})

const handleHotAreaClick = (item: HotAreaDictRes) => {
  currentArea.value = item
}
</script>

<style lang="scss" scoped>
.container {
  box-sizing: border-box;
  height: 100%;
  background-color: #fff;
}
.wraper {
  box-sizing: border-box;
  height: 100%;
  background-color: #ffffff;
}
.header {
  position: relative;
  padding-bottom: 44rpx;
  background-color: #f3f4f8;
  .line {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 24rpx;
    background-color: #fff;
    border-top-left-radius: 24rpx;
    border-top-right-radius: 24rpx;
  }
}
.scrollHeight {
  box-sizing: border-box;
  // height: 98rpx;
  .item {
    position: relative;
    flex-shrink: 0;
    padding-top: 27rpx;
    padding-bottom: 29rpx;
    margin-right: 52rpx;
    line-height: 42rpx;
    &:last-of-type {
      padding-right: 30rpx;
    }
    &.active {
      color: #2f2f2f;
      &::after {
        position: absolute;
        bottom: 13rpx;
        left: 50%;
        width: 36rpx;
        height: 8rpx;
        content: '';
        background-color: #ffd832;
        border-radius: 4rpx;
        transform: translate(-50%);
      }
    }
    &.lastActive {
      color: #2f2f2f;
      &::after {
        position: absolute;
        bottom: 13rpx;
        left: calc(50% - 15rpx);
        width: 36rpx;
        height: 8rpx;
        content: '';
        background-color: #ffd832;
        border-radius: 4rpx;
        transform: translate(-50%);
      }
    }
  }
}

:deep(.customSearch) {
  padding: 0 !important;
  margin: 7rpx 30rpx;
  background-color: #f3f4f8 !important;
  .wd-search__block {
    background-color: #fff;
    border-radius: 74rpx !important;
    .wd-icon-search {
      font-size: 32rpx;
      color: #4d4d4d;
    }
    .wd-search__input {
      box-sizing: border-box;
      height: 82rpx !important;
      border: 4rpx solid #4d4d4d;
      border-radius: 74rpx;
    }
    .wd-search__clear {
      right: 14rpx !important;
      font-size: 36rpx;
      color: #999a9f !important;
    }
  }
}

:deep(.wd-search__placeholder-txt) {
  font-size: 28rpx;
  color: #999a9f;
}
:deep(.zp-paging-container) {
  .zp-paging-container-content {
    flex: 1 !important;
  }
}
</style>
