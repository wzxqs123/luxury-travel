<template>
  <view class="pl-[30rpx] py-[24rpx] text-[#9e9e9e] text-[28rpx] leading-[39rpx]">当前位置</view>
  <view class="px-[30rpx] pb-[46rpx] flex items-center justify-between">
    <view class="flex-[1]">
      <view class="flex items-center gap-x-[10rpx]">
        <image
          class="w-[30rpx] h-[30rpx] shrink-0 basis-[30rpx]"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/navigation-fill.png"
          mode="scaleToFill"
        />
        <view
          class="text-[32rpx] text-[#2F2F2F] leading-[45rpx]"
          v-if="selfLocation.status === '0'"
        >
          定位中...
        </view>
        <view
          class="text-[32rpx] text-[#2F2F2F] leading-[45rpx] flex-auto w-0 truncate"
          @click="handleClick"
          v-else
        >
          {{ selfLocation.status === '1' ? selfLocation.cityName : '定位失败' }}
        </view>
      </view>
    </view>
    <view class="shrink-0 flex items-center ml-[19rpx]" @click="refreshLocation">
      <image
        class="w-[24rpx] h-[24rpx] mr-[8rpx]"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/refresh.png"
        mode="scaleToFill"
      />
      <text class="text-[#767675] leading-[34rpx] text-[24rpx]">重新定位</text>
    </view>
  </view>
  <authorization-popup @refreshLocation="refreshLocation" />
</template>

<script lang="ts" setup>
import { useSearchStore } from '@/store'

const selfLocation = ref<{
  status: string
  cityName: string
  cityId?: number
}>({
  status: '0', // 0:定位中 1:定位成功 2:定位失败
  cityName: '',
})

const handleClick = () => {
  if (selfLocation.value.status === '1') {
    useSearchStore().cityInfo.cityName = selfLocation.value.cityName
    useSearchStore().cityInfo.cityId = selfLocation.value.cityId
    uni.navigateBack()
  }
}

const refreshLocation = () => {
  selfLocation.value.status = '0'
  useSearchStore()
    .fetchUserLocation(true)
    .then((res) => {
      selfLocation.value.cityId = res.cityId
      selfLocation.value.cityName = res.cityName
      selfLocation.value.status = '1'
    })
    .catch((err) => {
      selfLocation.value.status = '2'
      console.log(err)
    })
}

onMounted(() => {
  refreshLocation()
})
</script>

<style lang="scss" scoped></style>
