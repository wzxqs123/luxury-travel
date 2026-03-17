<template>
  <view v-show="hotCityList.length > 0">
    <view class="pl-[30rpx] py-[24rpx] text-[#9e9e9e] text-[28rpx] leading-[39rpx]">热门城市</view>
    <view class="px-[30rpx] pb-[46rpx] grid grid-cols-4 gap-x-[18rpx] gap-y-[24rpx]">
      <view
        v-for="item in hotCityList"
        :key="item.id"
        :class="[
          'hot-city-item truncate',
          { selected: item.id === useSearchStore().cityInfo.cityId },
        ]"
        :style="{ fontSize: formatItemTextStyle(item.name) }"
        @click="handleClick(item)"
      >
        {{ item.name }}
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { GetHotCityList } from '@/service/city-search/city-search'
import { HotCityListRes } from '@/service/city-search/city-search.d'
import { useSearchStore } from '@/store'

const hotCityList = ref<HotCityListRes[]>([])

const props = defineProps<{
  area: {
    name: string
    value: string
  }
}>()

watch(
  () => props.area.value,
  (value) => {
    // 国内热门
    if (value) {
      GetHotCityList({
        hotArea: value,
      }).then((res) => {
        hotCityList.value = res.rows || []
      })
    }
  },
  {
    immediate: true,
  },
)

const handleClick = (item: HotCityListRes) => {
  useSearchStore().cityInfo.cityId = item.id
  useSearchStore().cityInfo.cityName = item.name
  useSearchStore().cityInfo.areaId = props.area.value
  useSearchStore().cityInfo.areaName = props.area.name
  uni.navigateBack()
}

/**
 * 根据字符串长度返回字体大小
 */
function formatItemTextStyle(str = '') {
  const strLength = str?.length ?? 0
  if (strLength > 5) {
    return '22rpx'
  }
  return '28rpx'
}
</script>

<style lang="scss" scoped>
.hot-city-item {
  box-sizing: border-box;
  // display: inline-flex;
  // align-items: center;
  // justify-content: center;
  height: 66rpx;
  padding: 0 12rpx;
  line-height: 66rpx;
  text-align: center;
  border: 1px solid #d8d8d8;
  border-radius: 8rpx;
}
.hot-city-item.selected {
  background-color: #ffd832;
  border: 1px solid #ffd832;
}
</style>
