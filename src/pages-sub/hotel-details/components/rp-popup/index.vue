<template>
  <wd-popup
    v-model="isShow"
    safe-area-inset-bottom
    position="bottom"
    custom-class="w-[full] h-[70vh] rounded-tl-[30rpx] rounded-tr-[30rpx] aaa"
  >
    <view class="box-border h-full overflow-hidden pos-relative">
      <!-- 关闭按钮 -->
      <view class="pos-absolute z-[3] right-[50rpx] top-[42rpx]" @tap="hidePopupWrap">
        <wd-img
          width="44rpx"
          height="44rpx"
          mode="aspectFit"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/rp-popup-close.png"
          :enable-preview="false"
        />
      </view>
      <view class="box-border pos-relative h-full px-[30rpx] pt-[30rpx] pb-[160rpx] overflow-auto">
        <view class="mb-[30rpx] overflow-hidden rounded-[24rpx]">
          <wd-img
            width="690rpx"
            height="360rpx"
            mode="aspectFill"
            :src="hotelTopRpDetails.image?.split(',')?.[0]"
            :enable-preview="false"
          />
        </view>
        <view class="mb-[8rpx] lh-[46rpx] font-bold text-[32rpx]">
          {{ hotelTopRpDetails.name }}
        </view>
        <view class="flex items-center mb-[30rpx] lh-[36rpx] text-[26rpx]">
          <view>
            {{
              `${dayjs(searchStore.hotelDateRange.arrivalDate).format('YYYY/MM/DD')}入住 - ${dayjs(searchStore.hotelDateRange.departureDate).format('YYYY/MM/DD')}离店`
            }}
          </view>
          <view class="ml-[16rpx]">{{ `共${cacheDayNum}晚` }}</view>
        </view>
        <view class="flex flex-wrap mb-[30rpx]">
          <template
            v-for="(amenitiesItem, amenitiesIndex) in hotelTopRpDetails.amenitiesList"
            :key="'amenities' + amenitiesIndex"
          >
            <view
              v-if="amenitiesItem.value"
              class="box-border flex w-[345rpx] pr-[20rpx] lh-[54rpx]"
            >
              <view class="mr-[24rpx] text-[#999A9F] text-[28rpx]">{{ amenitiesItem.text }}</view>
              <view class="max-w-[240rpx] font-bold text-[28rpx] text-[#2F2F2F] truncate">
                {{ amenitiesItem.value }}
              </view>
            </view>
          </template>
        </view>
        <view
          v-if="hotelRpDetails?.interest"
          class="pos-relative box-border px-[30rpx] pb-[30rpx] pt-[24rpx] mb-[40rpx] rounded-[30rpx] custom-exclusive"
        >
          <!-- <view class="pos-absolute top-[30rpx] right-[30rpx]">
            <wd-img
              width="40rpx"
              height="40rpx"
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/english.png"
              mode="aspectFit"
            />
          </view> -->
          <view class="w-full h-[64rpx] mb-[30rpx] exclusive-price-pic"></view>

          <view class="flex flex-col">
            <template
              v-for="(textItem, textIndex) in hotelRpDetails.interest?.text
                .trim()
                ?.split(/\r\n|\r|\n/)"
              :key="'text' + textIndex"
            >
              <view v-if="textItem" class="flex mb-[12rpx]">
                <view
                  class="box-border w-[18rpx] h-[18rpx] mt-[8rpx] mr-[10rpx] border-[4rpx] border-solid border-[#803B00] rounded-[50%]"
                ></view>
                <view class="w-[595rpx] lh-[34rpx] text-[#995025] text-[24rpx]">
                  {{ textItem }}
                </view>
              </view>
            </template>
          </view>
        </view>
        <view class="mb-[30rpx]">
          <view class="text-[#767675] text-[28rpx] lh-[40rpx]">预订须知：</view>
          <view class="text-[24rpx] text-[#9E9E9E] lh-[40rpx]">
            上述礼遇由酒店实际提供，酒店拥有最终解释权利，并有权根据运营需要对上述礼遇做出动态调整，请在入住时与前台做确认
          </view>
        </view>
      </view>

      <view class="pos-absolute bottom-0 left-0 w-full bg-[#fff] popup-footer-box">
        <view class="box-border flex justify-between items-center w-full h-[130rpx] px-[30rpx]">
          <view class="flex items-baseline text-[#FF4222]">
            <view class="text-[28rpx] font-bold">￥</view>
            <view class="font-bold text-[40rpx]">{{ hotelRpDetails.avgPriceCny }}</view>
            <view class="text-[22rpx]">起/晚</view>
          </view>
          <wd-button
            :hairline="false"
            custom-class="!w-[400rpx] !h-[88rpx] !lh-[88rpx] !m-0 !text-[#2F2F2F] !bg-[#FFD832] !text-[32rpx] !font-bold book-now-but"
            @tap="toConfirmOrder"
          >
            立即预定
          </wd-button>
        </view>
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { HotelRatePlanListDTO, RoomDetail } from '@/service/hotel-details/hotel-details.d'
import { useSearchStore } from '@/store'
import dayjs from 'dayjs'

const emit = defineEmits<{
  (e: 'toConfirmOrder', item: RoomDetail, rPItem: HotelRatePlanListDTO): void
}>()
const searchStore = useSearchStore()
const cacheDayNum = computed(() =>
  dayjs(useSearchStore().hotelDateRange.departureDate).diff(
    dayjs(useSearchStore().hotelDateRange.arrivalDate),
    'day',
  ),
)
const hotelTopRpDetails = ref<HotelRatePlanListDTO>({})
const hotelRpDetails = ref<RoomDetail>({})
const isShow = ref(false)
const showPopupWrap = (topRpItem?: HotelRatePlanListDTO, rpItem?: RoomDetail) => {
  hotelTopRpDetails.value = topRpItem
  hotelRpDetails.value = rpItem
  isShow.value = true
}
const hidePopupWrap = () => {
  isShow.value = false
}
const toConfirmOrder = () => {
  hidePopupWrap()
  emit('toConfirmOrder', hotelRpDetails.value, hotelTopRpDetails.value)
}
defineExpose({
  showPopupWrap,
})
</script>

<style lang="scss" scoped>
.custom-exclusive {
  background: linear-gradient(180deg, #ffecd4 0%, #fffcf7 15%, #fffcf7 100%);
  border: 2rpx solid #ffeacd;
}
.exclusive-price-pic {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/exclusive-price.png')
    0 0 no-repeat;
  background-size: cover;
}
.popup-footer-box {
  box-shadow: 0rpx -3rpx 20rpx 0rpx rgba(41, 41, 41, 0.1);
}
.book-now-but {
  box-shadow: 0rpx 18rpx 45rpx -13rpx #ffd832 !important;
}
</style>
