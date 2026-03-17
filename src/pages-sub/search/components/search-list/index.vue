<template>
  <view class="">
    <wd-cell-group border v-if="props.data.hotelList.length > 0 || props.data.list.length > 0">
      <wd-cell
        :title="item.name"
        custom-title-class="ml-[20rpx] leading-[42rpx] !text-[30rpx]"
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
      <wd-cell
        :title="item.name"
        custom-title-class="ml-[20rpx] leading-[42rpx] !text-[30rpx]"
        custom-class="customClass"
        v-for="item in props.data.list"
        :key="item.uid"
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
import { EnumType, HotelEsList, HotelBrandMapPoiDTO } from '@/service/hotel-list/hotel-list.d'
import { setHistoryStorage } from '@/utils/storage'
import { BRAND_STORAGE_KEY } from '@/utils/constants'
import { useSearchStore, useUserStore, useHotelDetStore } from '@/store'
import { navigateTo } from '@/utils/navigateTo'

const props = defineProps<{
  data: {
    hotelList: HotelEsList[]
    list: HotelBrandMapPoiDTO[]
  }
}>()
const userStore = useUserStore()
const hotelDetStore = useHotelDetStore()
const isLogined = userStore?.isLogined
const goHotelDetail = (item: HotelEsList) => {
  if (isLogined) {
    setHistoryStorage(item.name, BRAND_STORAGE_KEY)
    hotelDetStore.setHotelListItemDetails({})
    navigateTo('/pages-sub/hotel-details/index', { id: item.id })
  } else {
    navigateTo('/pages/login/index')
  }
}

const goPositionDetail = (item: HotelBrandMapPoiDTO) => {
  // const { lng = null, lat = null } = item.location
  const lng = item?.location?.lng
  const lat = item?.location?.lat
  setHistoryStorage(item.name, BRAND_STORAGE_KEY)
  useSearchStore().cityInfo.type = EnumType.ADDRESS
  useSearchStore().cityInfo.address = item.name
  useSearchStore().cityInfo.lng = lng
  useSearchStore().cityInfo.lat = lat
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
  padding-left: 0 !important;
  .wd-cell__left {
    flex: 1 1 auto !important;
    margin-right: 0 !important;
  }
  .wd-cell__right {
    flex: 0 0 0 !important;
  }
}
</style>
