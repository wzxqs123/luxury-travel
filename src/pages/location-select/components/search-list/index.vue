<!--
 * @Author: Czy
 * @Date: 2024-12-13 09:38:21
 * @FilePath: /luxury-travel/src/pages/location-select/components/search-list/index.vue
 *  
-->
<template>
  <view class="">
    <wd-cell-group border v-if="props.data.hotelList.length > 0 || props.data.list.length > 0">
      <wd-cell
        :title="item.pathName"
        :label="item.pathNameEn"
        custom-title-class="ml-[20rpx] leading-[42rpx] !text-[30rpx]"
        custom-label-class="text-[#999A9F] leading-[39rpx] text-[26rpx] ml-[20rpx]"
        custom-class="customClass"
        v-for="item in props.data.list"
        :key="item.id"
        clickable
        @click="goPositionDetail(item)"
      >
        <template #icon>
          <wd-img
            width="40rpx"
            height="40rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/position.png"
            mode="aspectFit"
          />
        </template>
      </wd-cell>
      <wd-cell
        :title="item.name"
        :label="item.nameEn"
        custom-title-class="ml-[20rpx] leading-[42rpx] !text-[30rpx]"
        custom-label-class="text-[#999A9F] leading-[39rpx] !text-[26rpx] ml-[20rpx]"
        custom-class="customClass"
        v-for="item in props.data.hotelList"
        :key="item.id"
        clickable
        @click="goHotelDetail(item)"
      >
        <template #icon>
          <wd-img
            width="40rpx"
            height="40rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/hotel.png"
            mode="aspectFit"
          />
        </template>
      </wd-cell>
    </wd-cell-group>
    <view v-else class="text-center pt-[30%]">
      <wd-img
        width="280rpx"
        height="280rpx"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/empty.png"
        mode="aspectFit"
      />
      <view class="text-center pt-[71rpx] text-[#999A9F] text-[32rpx] leading-[45rpx]">
        暂无内容
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { CitySelectDTO, Hotel, CityDTO } from '@/service/city-search/city-search.d'
import { useSearchStore, useUserStore, useHotelDetStore } from '@/store'
import { setHistoryStorage } from '@/utils/storage'
import { CITY_STORAGE_KEY } from '@/utils/constants'
import { navigateTo } from '@/utils/navigateTo'

const props = defineProps<{
  data: CitySelectDTO
}>()
const userStore = useUserStore()
const hotelDetStore = useHotelDetStore()
const isLogined = userStore?.isLogined
const goHotelDetail = (item: Hotel) => {
  if (isLogined) {
    setHistoryStorage(item.name, CITY_STORAGE_KEY)
    hotelDetStore.setHotelListItemDetails({})
    navigateTo('/pages-sub/hotel-details/index', { id: item.id })
  } else {
    navigateTo('/pages/login/index')
  }
}
const goPositionDetail = (item: CityDTO) => {
  setHistoryStorage(item.name, CITY_STORAGE_KEY)
  useSearchStore().cityInfo.cityId = item.id
  useSearchStore().cityInfo.cityName = item.name
  uni.navigateBack()
}
</script>
<script lang="ts">
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>

<style lang="scss" scoped>
:deep(.customClass) {
  .wd-cell__left {
    flex: 1 1 auto !important;
    margin-right: 0 !important;
  }
  .wd-cell__right {
    flex: 0 0 0 !important;
  }
}
</style>
