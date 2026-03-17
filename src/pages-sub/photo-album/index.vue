<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '相册',
  },
}
</route>

<template>
  <view class="min-h-[100vh] bg-[#fff]">
    <view class="flex flex-wrap pl-[30rpx] pr-[14rpx] pb-[5rpx] pt-[24rpx]">
      <view
        v-for="(tagItem, tagIndex) in imgTagList"
        :key="'tag' + tagIndex"
        class="h-[48rpx] lh-[48rpx] px-[16rpx] mr-[16rpx] mb-[26rpx] bg-[#F3F4F8] text-[26rpx] text-[#767675] rounded-[10rpx]"
        :class="selectTag === tagItem ? '!bg-[#2F2F2F] !text-[#fff]' : ''"
        @tap="tapTag(tagItem)"
      >
        {{ tagItem }}
      </view>
    </view>

    <view>
      <template v-for="(imgItem, imgIndex) in showHandleList" :key="imgIndex">
        <!-- 1-3的图片 -->
        <view v-if="(imgIndex + 1) % 4 === 1" class="flex flex-wrap">
          <view v-for="item in imgItem" :key="item.id" class="w-full">
            <ImgItem :listItem="item" :heightValue="400" @lookImgList="lookImgList"></ImgItem>
          </view>
        </view>

        <!-- 4-6的图片 -->
        <view v-if="(imgIndex + 1) % 4 === 2 || (imgIndex + 1) % 4 === 0" class="flex flex-wrap">
          <view class="w-2/3">
            <ImgItem :listItem="imgItem[0]" :heightValue="400" @lookImgList="lookImgList"></ImgItem>
          </view>
          <view class="w-1/3">
            <template v-for="item in imgItem.slice(1)" :key="item.id">
              <ImgItem :listItem="item" :heightValue="200" @lookImgList="lookImgList"></ImgItem>
            </template>
          </view>
        </view>

        <!-- 7-9的图片 -->
        <view v-if="(imgIndex + 1) % 4 === 3" class="flex flex-wrap">
          <view v-for="item in imgItem" :key="item.id" class="w-1/3">
            <ImgItem :listItem="item" :heightValue="200" @lookImgList="lookImgList"></ImgItem>
          </view>
        </view>
      </template>
    </view>

    <!-- 底部安全区 -->
    <wd-gap safe-area-bottom height="0"></wd-gap>
  </view>
</template>

<script lang="ts" setup>
import { useHotelDetStore } from '@/store'
import { HotelImagesListDTO } from '@/service/hotel-details/hotel-details.d'
import ImgItem from './components/img-item/index.vue'

const hotelDetStore = useHotelDetStore()
const imgList = ref<HotelImagesListDTO[]>([])
const imgTagList = ref([])
const showHandleList = ref<HotelImagesListDTO[][]>([])
const selectTag = ref('全部')
const initImgList = JSON.parse(JSON.stringify(hotelDetStore.bannerImgList))

const initSet = (lists: HotelImagesListDTO[]) => {
  imgList.value = lists
  showHandleList.value = showHand(imgList.value)
}
const imgTag = () => {
  let tagList = initImgList.map((item) => item.title)
  tagList = Array.from(new Set(tagList))
  imgTagList.value = ['全部', ...tagList]
}
const lookImgList = (id: number) => {
  const imgArr = imgList.value.map((item) => item.url)
  const index = imgList.value.findIndex((item) => item.id === id)
  uni.previewImage({
    urls: imgArr,
    current: index,
  })
}
const showHand = (arr: HotelImagesListDTO[]) => {
  const chunkSize = 3
  const result = []
  let i = 0

  while (i < arr.length) {
    result.push(arr.slice(i, i + chunkSize))
    i += chunkSize
  }
  return result
}
const tapTag = (val: string) => {
  if (selectTag.value !== val) {
    selectTag.value = val
    if (val === '全部') {
      initSet(initImgList)
    } else {
      const filterList = initImgList.filter((item: HotelImagesListDTO) => item.title === val)
      initSet(filterList)
    }
  }
}
onLoad(() => {
  initSet(initImgList)
  imgTag()
})
</script>

<style lang="scss" scoped>
//
</style>
