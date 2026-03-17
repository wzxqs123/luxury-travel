<template>
  <view class="wrap pb-[30rpx]">
    <slot></slot>

    <view class="mb-[40rpx] box-border">
      <view class="text-[36rpx] text-[#2F2F2F] leading-[50rpx] mb-[29rpx] hm-medium-500">
        酒店集团
      </view>
      <view class="ota-list">
        <view
          :class="['item', { active: otaSelectId === item.id }]"
          v-for="item in otaData"
          :key="item.id"
          @click="handleOtaClick(item.id)"
        >
          <wd-img width="116rpx" height="57rpx" :src="item.logo" mode="aspectFit" />
          <view class="title">
            <text>{{ item.name }}</text>
            <view class="radio">
              <view class="radio-active"></view>
            </view>
          </view>
        </view>
      </view>
    </view>
    <view class="brand box-border">
      <view class="text-[36rpx] text-[#2F2F2F] leading-[50rpx] mb-[29rpx] hm-medium-500">
        酒店品牌
      </view>
      <view class="brand-list">
        <view
          :class="[
            'item',
            { active: brandSelects.findIndex((brand) => brand.id === item.id) !== -1 },
          ]"
          v-for="item in brandData"
          :key="item.id"
          @click="handleBrandClick(item)"
        >
          {{ item.name }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { getHotelOta, getHotelBrand } from '@/service/hotel-list/hotel-list'
import { HotelOtaDTO, HotelBrandDTO } from '@/service/hotel-list/hotel-list.d'
import { useSearchStore } from '@/store'

const emit = defineEmits<{
  (e: 'chang', value: { id: number; name: string }[]): void
}>()

const otaData = ref<HotelOtaDTO[]>([])
const brandAllData = ref<HotelBrandDTO[]>([])
const brandData = ref<HotelBrandDTO[]>([])
const otaSelectId = ref<number>()
const brandSelects = ref<{ id: number; name: string }[]>([])

const handleOtaClick = (id: number) => {
  brandSelects.value = []
  if (otaSelectId.value === id) {
    otaSelectId.value = undefined
    brandSelects.value = []
    brandData.value = brandAllData.value
  } else {
    otaSelectId.value = id
    const filterData = brandAllData.value.filter((item) => {
      return item.groupId === otaSelectId.value
    })
    brandSelects.value = filterData.map((item) => ({ name: item.name, id: item.id }))
    brandData.value = filterData
  }
  emit('chang', brandSelects.value)
}

const handleBrandClick = (brandItem: HotelBrandDTO) => {
  const currentIndex = brandSelects.value.findIndex((brand) => brand.id === brandItem.id)
  if (currentIndex !== -1) {
    brandSelects.value.splice(currentIndex, 1)
  } else {
    brandSelects.value.push({
      name: brandItem.name,
      id: brandItem.id,
    })
  }
  emit('chang', brandSelects.value)
}

onMounted(() => {
  getHotelOta({
    cityId: useSearchStore().cityInfo.cityId + '',
  }).then((res) => {
    otaData.value = res.rows || []
  })
  getHotelBrand({
    cityId: useSearchStore().cityInfo.cityId + '',
  }).then((res) => {
    brandAllData.value = res.rows || []
    brandData.value = res.rows || []
    brandSelects.value = [...useSearchStore().cityInfo.brands]
    if (brandSelects.value.length > 0) {
      emit('chang', brandSelects.value)
    }
  })
})
</script>
<style lang="scss" scoped>
.wrap {
  .ota-list {
    box-sizing: border-box;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 14rpx 30rpx;
    .item {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 76rpx;
      padding-right: 24rpx;
      padding-left: 7rpx;
      background-color: #fff;
      border: 2rpx solid #810e15;
      border-radius: 14rpx;
      .title {
        display: flex;
        align-items: center;
        font-size: 24rpx;
        font-weight: 500;
        line-height: 34rpx;
        color: #810e15;
        .radio {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: 24rpx;
          height: 24rpx;
          margin-left: 8rpx;
          border: 2rpx solid #810e15;
          border-radius: 50%;
          .radio-active {
            display: none;
          }
        }
      }
      &.active {
        background-color: #810e15;
        border: 2rpx solid #fff;
        box-shadow: 0rpx 6rpx 15rpx 0rpx rgba(124, 32, 38, 0.2);
        .title {
          color: #fff;
          .radio {
            .radio-active {
              display: block;
              width: 12rpx;
              height: 12rpx;
              background: #fff;
              border-radius: 50%;
            }
            border: 2rpx solid #fff;
          }
        }
      }
    }
  }
  .brand-list {
    box-sizing: border-box;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 20rpx 18rpx;
    .item {
      box-sizing: border-box;
      padding: 15rpx 20rpx;
      overflow: hidden;
      font-size: 26rpx;
      line-height: 36rpx;
      text-align: center;
      text-overflow: ellipsis;
      white-space: nowrap;
      background: #f3f4f8;
      border: 2rpx solid #f3f4f8;
      border-radius: 12rpx;
      &.active {
        color: #810e15;
        background: rgba(129, 14, 21, 0.1);
        border: 2rpx solid #810e15;
      }
    }
  }
}
</style>
