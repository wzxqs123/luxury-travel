<template>
  <view class="pt-[24rpx]">
    <view
      class="flex items-center justify-between h-[90rpx] sticky bg-[#fff] z-[10] px-[30rpx] date-con"
      :class="isStickyFixed ? 'date-con-shadow' : ''"
      :style="{ top: `${safeAreaInsets?.top + 44}px` }"
    >
      <HotelCalendarCell
        ref="HotelCalendarCellRef"
        class="flex-1"
        @handleDateConfirm="handleDateConfirm"
      >
        <view class="flex-1 flex items-center justify-between" @tap="openCalendar">
          <view>
            <view class="text-[24rpx] text-[#999A9F] font-bold lh-[36rpx]">入住</view>
            <view class="text-[30rpx] text-[#2F2F2F] hm-medium-500 lh-[45rpx]">
              {{ dayjs(searchStore.hotelDateRange.arrivalDate).format('MM-DD') }}
            </view>
          </view>
          <view
            class="border-b border-dotted border-b-[#999A9F] border-t-none border-x-none"
            :class="cacheDayNum === 1 ? 'w-[66rpx]' : 'w-[54rpx]'"
          ></view>
          <view
            class="px-[20rpx] text-[22rpx] text-[#2F2F2F] lh-[36rpx] border border-solid border-[#000] rounded-[92rpx]"
          >
            {{ `共${cacheDayNum}晚` }}
          </view>
          <view
            class="border-b border-dotted border-b-[#999A9F] border-t-none border-x-none"
            :class="cacheDayNum === 1 ? 'w-[66rpx]' : 'w-[54rpx]'"
          ></view>
          <view>
            <view class="text-[24rpx] text-[#999A9F] font-bold lh-[36rpx]">离店</view>
            <view class="text-[30rpx] text-[#2F2F2F] hm-medium-500 lh-[45rpx]">
              {{ dayjs(searchStore.hotelDateRange.departureDate).format('MM-DD') }}
            </view>
          </view>
        </view>
      </HotelCalendarCell>
      <view
        v-if="cacheDayNum !== 1"
        class="box-border flex items-center justify-end border-l border-solid border-[#C7C7C7] border-r-none border-y-none w-[200rpx] h-[54rpx] ml-[40rpx]"
        @tap="onTotalPrice"
      >
        <wd-img
          width="28rpx"
          height="28rpx"
          mode="aspectFill"
          :src="
            isSelTotalPrice
              ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/drop-down-tick.png'
              : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/not-selected.png'
          "
          :enable-preview="false"
        />
        <view class="max-w-[150rpx] ml-[20rpx] text-[28rpx] lh-[40rpx] truncate">
          {{ `${cacheDayNum}晚总价` }}
        </view>
      </view>
    </view>
    <view class="px-[30rpx] pb-[30rpx] pt-[24rpx]">
      <view v-if="!showLoading">
        <!-- 标签 -->
        <view class="flex pb-[14rpx]">
          <view
            v-for="searchTagItem in tagList"
            :key="searchTagItem.value"
            class="px-[16rpx] mr-[16rpx] mb-[16rpx] lh-[48rpx] text-[26rpx] rounded-[10rpx]"
            :class="
              selectTagList?.includes(searchTagItem.value)
                ? 'bg-[#2F2F2F] text-[#fff]'
                : 'text-[#767675] bg-[#F3F4F8]'
            "
            @tap="selectTagChange(searchTagItem.value)"
          >
            {{ searchTagItem.name }}
          </view>
        </view>

        <template v-if="hotelRpListData?.length">
          <view
            v-for="(rPItem, rPIndex) in hotelRpListData"
            :key="'rp' + rPIndex"
            class="re-item mb-[30rpx]"
          >
            <view class="pos-relative z-2 flex p-[30rpx] re-item-main" @tap="openRpDetails(rPItem)">
              <view class="pos-relative overflow-hidden mr-[20rpx] rounded-[24rpx]">
                <image
                  :src="
                    rPItem.image.split(',')?.[0] ||
                    'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/rp-pic-default.png'
                  "
                  mode="aspectFill"
                  class="w-[170rpx] min-h-[150rpx] h-full"
                />
                <view
                  v-if="!rPItem.image.split(',')?.[0]"
                  class="pos-absolute top-0 left-0 flex justify-center items-center w-full h-full text-[#fff] font-bold text-[30rpx] rounded-[24rpx]"
                >
                  暂无图片
                </view>
              </view>

              <view class="pos-relative w-[440rpx] pt-[5rpx] pb-[10rpx]">
                <view class="flex justify-between">
                  <view
                    class="max-w-[400rpx] mb-[10rpx] hm-medium-500 text-[30rpx] lh-[42rpx] ellipsis-2"
                  >
                    {{ rPItem.name }}
                  </view>
                  <view v-if="rPItem?.hotelRoomDetails?.length" class="flex items-center h-[42rpx]">
                    <wd-img
                      width="26rpx"
                      height="26rpx"
                      mode="aspectFit"
                      :src="
                        rPItem.isExpanded
                          ? 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/rp-retract.png'
                          : 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/rp-expand.png'
                      "
                      :enable-preview="false"
                    />
                  </view>
                </view>
                <view class="mb-[14rpx] lh-[34rpx] text-[24rpx] ellipsis-3">
                  {{ amenitiesName(rPItem.amenitiesList) }}
                </view>
                <view class="h-[36rpx]">
                  <wd-img
                    v-if="isShowExclusivePriceImg(rPItem)"
                    width="118rpx"
                    height="36rpx"
                    mode="aspectFit"
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/exclusive-price-short.png"
                    :enable-preview="false"
                  />
                </view>
                <view class="pos-absolute right-0 bottom-0">
                  <view class="flex items-baseline text-[#FF4222]">
                    <view class="text-[28rpx] font-bold">￥</view>
                    <view class="hm-medium-500 text-[40rpx]">{{ rPItem.price }}</view>
                    <view class="text-[22rpx]">起/晚</view>
                  </view>
                </view>
              </view>
            </view>
            <view
              v-if="rPItem.isExpanded"
              class="pos-relative z-0 pt-[32rpx] px-[30rpx] mt-[-32rpx] bg-[#F8F8FA] rounded-b-[30rpx]"
            >
              <view
                v-for="(item, index) in rPItem.hotelRoomDetails"
                :key="'hotelRoomDetails' + index"
                class="py-[30rpx] border-b border-solid border-[#C7C7C7] border-t-none border-x-none last:border-none"
              >
                <view class="flex items-center mb-[5rpx]" @tap="openRpRoomDetails(rPItem, item)">
                  <view class="text-[30rpx] font-bold lh-[42rpx]">
                    <!-- <text>{{ item.breakfast !== 0 ? '含早餐' : '不含早餐' }}</text>
                  <text>{{ `·${rPItem?.amenitiesList?.[1].text}·` }}</text>
                  <text>
                    {{ item.isCancel === 1 ? '当前日期不可取消' : `${item.cancelTime}之前可取消` }}
                  </text> -->
                    {{ item.name || item.nameEn }}
                  </view>
                  <wd-icon name="arrow-right" size="28rpx" custom-class="text-[#2C2C2C]"></wd-icon>
                </view>
                <view
                  v-if="item.name"
                  class="mb-[10rpx] text-[#9E9E9E] text-[24rpx] lh-[34rpx]"
                  @tap="openRpRoomDetails(rPItem, item)"
                >
                  {{ item.nameEn }}
                </view>
                <!-- 专享价优惠标签 -->
                <view v-if="item.interest?.name" class="pos-relative w-full mb-[12rpx]">
                  <view class="flex items-center w-[435rpx] h-[45rpx] exclusive-price-bg">
                    <view class="ml-[-5rpx] h-[36rpx]">
                      <wd-img
                        width="118rpx"
                        height="36rpx"
                        mode="aspectFit"
                        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/exclusive-price-short.png"
                        :enable-preview="false"
                      />
                    </view>
                  </view>
                  <view
                    class="pos-absolute top-0 left-0 box-border w-full pl-[125rpx] h-[45rpx] lh-[45rpx] text-[24rpx] font-bold truncate"
                  >
                    <template
                      v-for="(interestItem, interestIndex) in item?.interestItemList"
                      :key="'interest' + interestIndex"
                    >
                      <text v-if="interestItem.show" class="exclusive-price-text">
                        {{ `${interestIndex === 0 ? '' : ' | '}${interestItem.tag}` }}
                      </text>
                    </template>
                  </view>
                </view>
                <!-- 标签列表 -->
                <view class="flex pb-[6rpx]">
                  <view
                    v-for="(tagItem, tagIndex) in item?.promotionList"
                    :key="'tag' + tagIndex"
                    class="px-[8rpx] mr-[12rpx] mb-[12rpx] text-[22rpx] text-[#767675] lh-[42rpx] bg-[#fff] rounded-b-[4rpx]"
                  >
                    {{ promotionsTagName(tagItem?.name) }}
                  </view>
                </view>
                <view class="flex items-center justify-end" @tap="toConfirmOrder(item, rPItem)">
                  <view class="flex items-baseline text-[#FF4222]">
                    <view class="text-[22rpx]">均</view>
                    <view class="text-[28rpx] font-bold">￥</view>
                    <view class="hm-medium-500 text-[40rpx]">
                      {{ isSelTotalPrice ? item.totalPriceCny : item.avgPriceCny }}
                    </view>
                  </view>
                  <view
                    class="box-border w-[74rpx] p-[2px] ml-[24rpx] bg-[#FF4222] rounded-[10rpx]"
                  >
                    <view
                      class="mb-[3rpx] lh-[40rpx] text-[#fff] text-center text-[28rpx] font-bold"
                    >
                      订
                    </view>
                    <view
                      class="w-full h-[28rpx] lh-[28rpx] text-center bg-[#fff] rounded-[8rpx] text-[18rpx] text-[#767675]"
                    >
                      到店付
                    </view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </template>
        <!-- 空数据 -->
        <view v-else class="flex flex-col justify-center items-center mt-[40rpx]">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/rp-list-empty.png"
            mode="aspectFit"
            class="w-[210rpx] h-[210rpx]"
          />
          <view class="text-[30rpx] lh-[42rpx] text-[#767675] text-center mt-[20rpx]">
            暂无可预订房型
          </view>
          <view class="text-[30rpx] lh-[42rpx] text-[#999A9F] text-center">
            建议那您查看其他日期
          </view>
        </view>
      </view>
      <view
        v-if="showLoading"
        class="w-[full] pt-[20rpx] flex-col flex items-center justify-center"
      >
        <!-- <wd-loading color="#FFD832" />
      <view class="text-center text-[#999999] text-[24rpx] mt-[20rpx]">加载中...</view> -->

        <!-- <view class="h-full flex items-center justify-center"> -->
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/pay-loading.gif"
          mode="scaleToFill"
          class="w-[100rpx] h-[100rpx] mt-[100rpx]"
        />
        <!-- </view> -->
      </view>
      <RpPopup ref="rpPopupRef" @toConfirmOrder="toConfirmOrder"></RpPopup>
    </view>
  </view>
  <wd-message-box />
  <wd-overlay :show="overlayShow" :zIndex="99" customStyle="background-color: transparent;">
    <view class="h-full flex items-center justify-center">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/pay-loading.gif"
        mode="scaleToFill"
        class="w-[100rpx] h-[100rpx]"
      />
    </view>
  </wd-overlay>
</template>

<script lang="ts" setup>
import { getCurrentInstance } from 'vue'
import HotelCalendarCell from '@/components/hotel-calendar-cell/hotel-calendar-cell.vue'
import { useSearchStore, useHotelDetStore } from '@/store'
import dayjs from 'dayjs'
import { hotelRpList } from '@/service/hotel-details/hotel-details'
import {
  HotelRatePlanListDTO,
  AmenitiesList,
  RoomDetail,
} from '@/service/hotel-details/hotel-details.d'
import { navigateTo } from '@/utils/navigateTo'
import { getRpPrice, getPriceCheck, createOrder, PayOrder } from '@/service/order'

import RpPopup from '../rp-popup/index.vue'
import { useMessage } from 'wot-design-uni'
import { useDebounce } from '@/utils/index'

const { safeAreaInsets } = uni.getWindowInfo() // 获取手机安全区域

const props = defineProps<{
  id: string
  selTagArr: number[]
  scrollTop: number
}>()
const overlayShow = ref(false)
const searchStore = useSearchStore()
const hotelDetStore = useHotelDetStore()
const cacheDayNum = computed(() =>
  dayjs(useSearchStore().hotelDateRange.departureDate).diff(
    dayjs(useSearchStore().hotelDateRange.arrivalDate),
    'day',
  ),
)
const HotelCalendarCellRef = ref()
const isSelTotalPrice = ref(false)
const hotelRpListData = ref<HotelRatePlanListDTO[]>([])
const allRpDataList = ref<HotelRatePlanListDTO[]>([])
const showLoading = ref(false)
const tagList = ref([
  {
    name: '专享价',
    value: 'exclusivePrice',
  },
  {
    name: '大床',
    value: 'bigBed',
  },
  {
    name: '双床',
    value: 'doubleBed',
  },
  {
    name: '含早',
    value: 'breakfast',
  },
])
const selectTagList = ref<string[]>([])
const rpPopupRef = ref()
const isStickyFixed = ref(false) // 是否吸顶
const dateTop = ref(0) // 日历部分距离顶部距离
const instance = getCurrentInstance()

// 打开日历
const openCalendar = () => {
  HotelCalendarCellRef.value.goToSelectDate()
}
// 切换是否显示多天总价
const onTotalPrice = () => {
  isSelTotalPrice.value = !isSelTotalPrice.value
}
// 确认选择日期
const handleDateConfirm = () => {
  getHotelRp()
}

const openRpDetails = (rPItem: HotelRatePlanListDTO) => {
  if (rPItem?.hotelRoomDetails?.length) {
    rPItem.isExpanded = !rPItem.isExpanded
  }
}
const getHotelRp = () => {
  console.log('触发了')

  showLoading.value = true
  hotelRpList({
    id: props.id,
    startDate: useSearchStore().hotelDateRange.arrivalDate,
    endDate: useSearchStore().hotelDateRange.departureDate,
    num: hotelDetStore.hotelPeopleNum,
  })
    .then((res) => {
      hotelRpListData.value = res.rows
      allRpDataList.value = [...res.rows]
      console.log('res.rows', res.rows)
    })
    .finally(() => {
      showLoading.value = false
    })
}
const amenitiesName = (val: AmenitiesList[]) => {
  const resName = []
  //   val.forEach((item) => {
  //     if (item.text === '面积' && item.value !== '') {
  //       resName.push('房型面积：' + item.value)
  //     } else if (item.text === '大床' && item.value !== '') {
  //       resName.push('床型：' + item.value)
  //     } else if ((item.text === '加床费用' || item.text === '楼层') && item.value !== '') {
  //       resName.push(item.text + '：' + item.value)
  //     } else if (
  //       (item.text === '景观' || item.text === '备品' || item.text === '可加床') &&
  //       item.value !== ''
  //     ) {
  //       resName.push(item.value)
  //     }
  //   })
  val.forEach((item) => {
    if (item.value) {
      if (item.text === '楼层') {
        resName.push(item.text + ':' + item.value)
      } else {
        resName.push(item.value)
      }
    }
  })
  return resName.join(' ')
}
const isShowExclusivePriceImg = (item: HotelRatePlanListDTO) => {
  let resVal = false
  const { hotelRoomDetails } = item
  hotelRoomDetails?.forEach((itemDetail) => {
    if (itemDetail.interest) {
      resVal = true
    }
  })
  return resVal
}
const promotionsTagName = (name: string) => {
  const parts = name.split('（')
  return parts[0].trim()
}
// 点击预订RP
const toConfirmOrder = useDebounce((item: RoomDetail, rPItem: HotelRatePlanListDTO) => {
  if (!overlayShow.value) {
    overlayShow.value = true
    hotelDetStore.setHotelRoomDetails(rPItem)
    hotelDetStore.setHotelRpDetails(item)
    getRpPriceDetail()
    // navigateTo('/pages-sub/order-confirm/index')
  }
}, 300)

const message = useMessage()

const getRpPriceDetail = () => {
  // console.log('进来了', useHotelDetStore().hotelRoomDetails)

  getRpPrice({
    hotelId:
      (useHotelDetStore().hotelListItemDetails.id ?? useHotelDetStore().hotelRoomDetails.hotelId) +
      '',
    roomId: useHotelDetStore().hotelRoomDetails.id + '',
    rpId: useHotelDetStore().hotelRpDetails.id + '',
    startDate: useSearchStore().hotelDateRange.arrivalDate,
    endDate: useSearchStore().hotelDateRange.departureDate,
    num: 1,
  })
    .then((res) => {
      if (res.code === 200) {
        return navigateTo('/pages-sub/order-confirm/index')
      }

      if (res.code === 666) {
        message.alert('价格信息临时不可用')
      }
      // uni.showToast({
      //   title: res.msg,
      //   icon: 'none',
      // })
    })
    .finally(() => {
      overlayShow.value = false
    })
}

const selectTagChange = (val: string) => {
  if (selectTagList.value.includes(val)) {
    selectTagList.value = selectTagList.value.filter((item) => item !== val)
  } else {
    if (val === 'bigBed') {
      // 删除双床子项，并添加大床子项
      selectTagList.value = selectTagList.value.filter((item) => item !== 'doubleBed')
    } else if (val === 'doubleBed') {
      // 删除大床子项，并添加双床子项
      selectTagList.value = selectTagList.value.filter((item) => item !== 'bigBed')
    }
    selectTagList.value.push(val)
  }
  rpFilter()
}
const rpFilter = () => {
  nextTick(() => {
    let list = []
    list = JSON.parse(JSON.stringify(allRpDataList.value))
    if (selectTagList.value.includes('exclusivePrice')) {
      // 标签包含专享价
      list = list.filter((item) => {
        const hotelRoomDetails = item.hotelRoomDetails?.filter((detail) => detail.interest)
        item.hotelRoomDetails = hotelRoomDetails
        return hotelRoomDetails?.length
      })
    }
    if (selectTagList.value.includes('bigBed')) {
      // 标签包含大床
      list = list.filter((item) => {
        return item.amenitiesList[1].value?.includes('大床')
      })
    }
    if (selectTagList.value.includes('doubleBed')) {
      // 标签包含双床
      list = list.filter((item) => {
        return item.amenitiesList[1].value?.includes('双床')
      })
    }
    if (selectTagList.value.includes('breakfast')) {
      // 标签包含含早
      list = list.filter((item) => {
        const hotelRoomDetails = item.hotelRoomDetails?.filter((detail) => detail.breakfast)
        item.hotelRoomDetails = hotelRoomDetails
        return hotelRoomDetails?.length
      })
    }
    if (props.selTagArr.length) {
      // 标签包含其他
      list = list.filter((item) => {
        const hotelRoomDetails = item.hotelRoomDetails?.filter((detail) => {
          const promotionIdList = detail.promotionList.map((promotion) => promotion.id)
          return props.selTagArr.some((tag) => promotionIdList?.includes(tag))
        })
        item.hotelRoomDetails = hotelRoomDetails
        return hotelRoomDetails?.length
      })
    }
    hotelRpListData.value = list
  })
}
const openRpRoomDetails = (rPItem: HotelRatePlanListDTO, item: RoomDetail) => {
  rpPopupRef.value.showPopupWrap(rPItem, item)
}
const updateStickyState = () => {
  const query = uni.createSelectorQuery().in(instance.proxy)
  query
    .select('.date-con')
    .boundingClientRect((rect: any) => {
      if (rect) {
        dateTop.value = rect.top
        checkIfSticky()
      }
    })
    .exec()
}
const checkIfSticky = () => {
  // 判断是否达到吸顶条件
  if (props.scrollTop >= dateTop.value) {
    isStickyFixed.value = true
  } else {
    isStickyFixed.value = false
  }
}

watch(cacheDayNum, () => {
  if (cacheDayNum.value === 1) {
    isSelTotalPrice.value = false
  }
})
watch(
  () => props.scrollTop,
  () => {
    checkIfSticky()
  },
)
onMounted(() => {
  isSelTotalPrice.value = false
  getHotelRp()
  // console.log('ssssssssssssss')

  updateStickyState()
  uni.onWindowResize(() => {
    updateStickyState()
  })
})
onUnload(() => {
  uni.offWindowResize(() => {
    updateStickyState()
  })
})

defineExpose({
  rpFilter,
})
</script>

<style lang="scss" scoped>
.date-con-shadow {
  box-shadow: 0rpx 8rpx 10rpx 0rpx rgba(155, 155, 155, 0.06);
}
.re-item {
  .re-item-main {
    background: #ffffff;
    border-radius: 30rpx 30rpx 30rpx 30rpx;
    box-shadow: 0rpx 8rpx 20rpx 0rpx rgba(155, 155, 155, 0.16);
  }
  .exclusive-price-bg {
    background: linear-gradient(to right, #ffecd3 0%, rgba(255, 236, 211, 0) 100%);
    border-radius: 88rpx;
  }
  .exclusive-price-text {
    color: transparent; /* 文字颜色设置为透明，让背景渐变显示出来 */
    background: linear-gradient(to bottom, #532e18, #ce9673);
    -webkit-background-clip: text; /* WebKit 浏览器（如 Chrome、Safari） */
    background-clip: text;
  }
}
</style>
