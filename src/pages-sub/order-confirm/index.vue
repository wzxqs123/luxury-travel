<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '订单确认',
  },
}
</route>

<template>
  <view class="h-[100vh] bg-[#F8F8FA] custom-bg">
    <z-paging safe-area-inset-bottom ref="zPagingRef">
      <template #top>
        <fly-navbar title="订单确认" textColor="#2F2F2F" returnButColorClass="#2F2F2F" noFixed />
      </template>
      <view class="p-[30rpx]">
        <view class="bg-[#fff] rounded-[24rpx] p-[30rpx] mb-[20rpx]">
          <view class="mb-[30rpx]">
            <view class="text-[30rpx] leading-[42rpx] mb-[16rpx] hm-medium-500">
              {{ hotelDetail.name }}·{{ roomDetails.name }}
            </view>
            <view class="text-[24rpx] leading-[34rpx] text-[#767675]">
              {{ amenitiesName(roomDetails.amenitiesList) }}
            </view>
          </view>
          <view class="flex justify-between items-center">
            <view class="">
              <view class="text-[#999A9F] leading-[36rpx] text-[24rpx]">入住</view>
              <view class="leading-[45rpx] text-[32rpx] hm-bold-2">
                {{ dayjs(useSearchStore().hotelDateRange.arrivalDate).format('MM月DD日') }}
              </view>
            </view>
            <view
              class="border-x-0 border-b-0 border-t-[2rpx] border-dashed border-[#999A9F] shrink grow flex-auto mx-[30rpx]"
            ></view>
            <view
              class="border-[1px] border-solid border-[#2F2F2F] h-[36rpx] w-[96rpx] flex items-center justify-center text-[22rpx] leading-[36rpx] rounded-[18rpx]"
            >
              共{{ cacheDayNum }}晚
            </view>
            <view
              class="border-x-0 border-b-0 border-t-[2rpx] border-dashed border-[#999A9F] shrink grow flex-auto mx-[30rpx]"
            ></view>
            <view class="">
              <view class="text-[#999A9F] leading-[36rpx] text-[24rpx]">离店</view>
              <view class="leading-[45rpx] text-[32rpx] hm-bold-2">
                {{ dayjs(useSearchStore().hotelDateRange.departureDate).format('MM月DD日') }}
              </view>
            </view>
          </view>
          <view class="h-[2rpx] my-[20rpx] bg-[#F3F4F8]"></view>
          <view class="">
            <view class="flex items-center mb-[9rpx]">
              <!-- <wd-icon name="warning" size="28rpx" color="#767675"></wd-icon> -->
              <view class="text-[24rpx] leading-[34rpx]">
                {{ rpDetails.name }}
                {{
                  rpDetails.isCancel === 1
                    ? '当前日期不可取消'
                    : `${rpDetails.cancelTime}之前可取消`
                }}
              </view>
            </view>
            <view class="text-[#767675] text-[24rpx] leading-[34rpx]">取消时间以当地酒店为主</view>
          </view>
        </view>
        <!-- 专享价 -->
        <ExclusiveRates></ExclusiveRates>
        <!-- 入住人信息 -->
        <OccupantsInfo
          ref="occupantsInfoRef"
          :roomNum="roomNum"
          @updateRoomNum="updateRoomNum"
        ></OccupantsInfo>
        <!-- 住宿备注 -->
        <view class="bg-[#fff] rounded-[24rpx] p-[30rpx] mb-[20rpx]" @click="handleGoRemark">
          <view class="flex items-center mb-[18rpx]">
            <view class="text-[36rpx] leading-[50rpx] flex-1 hm-medium-500">住宿备注</view>
            <wd-img
              width="20rpx"
              height="20rpx"
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/home-right.png"
              mode="aspectFit"
              custom-class="shrink-0"
            />
          </view>
          <view class="text-[28rpx] leading-[42rpx] text-[#999A9F]">
            您可备注入住环境、服务等要求
          </view>
        </view>
        <!-- 支付方式 -->
        <view class="mb-[30rpx] p-[30rpx] bg-[#fff] rounded-[24rpx]">
          <view class="text-[36rpx] leading-[50rpx] mb-[30rpx] hm-medium-500">支付方式</view>
          <!-- 信用卡担保 -->
          <PayCreditCard
            ref="payCreditCardRef"
            :payType="payType"
            @click="handlePayClick"
          ></PayCreditCard>
          <!-- 微信担保 -->
          <PayWx :payType="payType" @click="handlePayClick"></PayWx>
          <!-- 预付 -->
          <Prepayment :payType="payType" @click="handlePayClick"></Prepayment>
        </view>
        <view
          class="text-[22rpx] leading-[28rpx] text-[#9E9E9E] pb-[12rpx]"
          @click="handleServiceClick"
        >
          提交代表您同意
          <text class="text-[#2F2F2F]">《嗨行奢旅服务协议》</text>
        </view>
      </view>
      <template #bottom>
        <PayBtn
          @toggleAction="show = true"
          @paySure="handlePaySure"
          :priceData="priceData"
          :payType="payType"
          :loading="loading"
        ></PayBtn>
      </template>
    </z-paging>
    <wd-popup
      position="bottom"
      v-model="show"
      custom-class="custom-popup"
      @close="show = false"
      :safe-area-inset-bottom="true"
      lock-scroll
    >
      <view class="center text-[32rpx] leading-[48rpx] mb-[24rpx]">费用明细</view>
      <view class="p-[30rpx] bg-[#fff] rounded-[24rpx] mb-[40rpx] mx-[30rpx] box-border">
        <view class="flex items-center justify-between mb-[24rpx]">
          <view class="text-[30rpx] leading-[48rpx]">房费</view>
          <view
            class="text-[#FF4222] flex items-center"
            v-if="priceData?.priceList?.[0]?.localCurrency !== 'CNY'"
          >
            <view class="text-[28rpx] leading-[39rpx] hm-medium-500">
              {{ priceData?.priceList?.[0]?.localCurrency }} {{ priceData?.totalPrice }}
            </view>
            <view class="text-[30rpx] leading-[42rpx] hm-medium-500">
              (约￥{{ priceData?.totalPriceCny }})
            </view>
          </view>
          <view class="text-[#FF4222] text-[28rpx] leading-[30rpx] hm-medium-500" v-else>
            ￥{{ priceData?.totalPriceCny }}
          </view>
        </view>
        <view
          class="flex items-center justify-between text-[#767675]"
          v-for="item in priceData?.priceList ?? []"
          :key="item.nightDate"
        >
          <view class="text-[28rpx] leading-[48rpx]">{{ item.nightDate }}房费</view>
          <view class="hm-medium-500 text-[28rpx] leading-[48rpx]">
            <text v-if="priceData?.priceList?.[0]?.localCurrency !== 'CNY'">
              <template v-if="!item.localCurrencyPrice">免费</template>
              <template v-else>{{ item.localCurrency }} {{ item.localCurrencyPrice }}</template>
            </text>
            <text v-else>
              <template v-if="!item.payCurrencyPrice">免费</template>
              <template v-else>￥{{ item?.payCurrencyPrice }}</template>
            </text>
          </view>
        </view>
        <view class="flex items-center justify-between text-[#767675]">
          <view class="text-[28rpx] leading-[48rpx]">税费以及服务费</view>
          <view class="hm-medium-500 text-[28rpx] leading-[48rpx]">
            <text v-if="priceData?.priceList?.[0]?.localCurrency !== 'CNY'">
              {{ priceData?.priceList?.[0]?.localCurrency }} {{ priceData?.totalTaxPrice }}
            </text>
            <text v-else>￥{{ priceData?.totalTaxPriceCny }}</text>
          </view>
        </view>
        <view class="flex items-center justify-between text-[#767675]">
          <view class="text-[28rpx] leading-[48rpx]">房间数</view>
          <view class="hm-medium-500 text-[28rpx] leading-[48rpx]">{{ roomNum }}间</view>
        </view>
      </view>
      <PayBtn
        @toggleAction="show = false"
        @paySure="handlePaySure"
        :type="true"
        :loading="loading"
        :priceData="priceData"
        :payType="payType"
      ></PayBtn>
    </wd-popup>
    <wd-overlay
      :show="overlayShow"
      @click="show = false"
      :zIndex="99"
      customStyle="background-color: transparent;"
    >
      <view class="h-full flex items-center justify-center">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/pay-loading.gif"
          mode="scaleToFill"
          class="w-[100rpx] h-[100rpx]"
        />
      </view>
    </wd-overlay>
  </view>
  <!-- <wd-message-box /> -->
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { navigateTo } from '@/utils/navigateTo'
import PayCreditCard from './components/pay-credit-card.vue'
import PayWx from './components/pay-wx.vue'
import Prepayment from './components/prepayment.vue'
import ExclusiveRates from './components/exclusive-rates.vue'
import PayBtn from './components/pay-btn.vue'
import OccupantsInfo from './components/occupants-info.vue'
import { useHotelDetStore, useSearchStore, useOrderStore } from '@/store'
import { AmenitiesList } from '@/service/hotel-details/hotel-details.d'
import { getRpPrice, getPriceCheck, createOrder, PayOrder } from '@/service/order'
import { RpPriceRes } from '@/service/order/index.d'
import { useToast, useMessage } from 'wot-design-uni'
import { downloadByUrl, onSubscribe } from '@/utils'

const toast = useToast()
const message = useMessage()
const zPagingRef = ref()
const payCreditCardRef = ref()
const occupantsInfoRef = ref()
const roomNum = ref(1)
const initPriceData = ref<RpPriceRes>()
const priceData = ref<RpPriceRes>()
const loading = ref(false)
const show = ref(false)
const overlayShow = ref(false)
const payType = ref('1') // 1: 信用卡，2：微信打包；3：预付

const hotelStore = useHotelDetStore()
const orderStore = useOrderStore()
const hotelDetail = computed(() => hotelStore.hotelListItemDetails)
const roomDetails = computed(() => hotelStore.hotelRoomDetails)
const rpDetails = computed(() => hotelStore.hotelRpDetails)
const customerRemark = computed(() => orderStore.orderMarker)

const cacheDayNum = computed(() =>
  dayjs(useSearchStore().hotelDateRange.departureDate).diff(
    dayjs(useSearchStore().hotelDateRange.arrivalDate),
    'day',
  ),
)

const updateRoomNum = (val: number) => {
  roomNum.value = val
  getPriceCheck({
    priceCheck: initPriceData.value,
    roomNum: val,
  }).then((res) => {
    priceData.value = res.data
  })
}

const amenitiesName = (val: AmenitiesList[]) => {
  const resName = []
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
const handlePayClick = (value: string) => {
  // 选择支付方式
  payType.value = value
}

const handleGoRemark = () => {
  navigateTo('/pages-sub/lodging-remark/index')
}

const getRpPriceDetail = () => {
  getRpPrice({
    hotelId: (hotelDetail.value.id ?? roomDetails.value.hotelId) + '',
    roomId: roomDetails.value.id + '',
    rpId: rpDetails.value.id + '',
    startDate: useSearchStore().hotelDateRange.arrivalDate,
    endDate: useSearchStore().hotelDateRange.departureDate,
    num: 1,
  }).then((res) => {
    if (res.code === 666) {
      toast.show(res?.errorMsg)

      return
    }

    initPriceData.value = res.data
    priceData.value = res.data
  })
}

const handlePaySure = async () => {
  // 防止多次触发
  if (loading.value) {
    return
  }
  // 入住人
  // console.log('occupantsInfo', await occupantsInfoRef.value.handleSubmit())
  const occupantsInfo = await occupantsInfoRef.value.handleSubmit()
  // console.log('occupantsInfo', occupantsInfo)

  if (!occupantsInfo) {
    setTimeout(() => {
      zPagingRef.value.scrollToTop()
    }, 10)

    // uni.pageScrollTo({
    //   scrollTop: 0,
    //   duration: 300,
    // })
    return
  }

  const guestList = []
  occupantsInfo.nameList?.forEach((room, index) => {
    room.forEach((item) => {
      guestList.push({
        roomNo: index + 1,
        firstName: item.firstName,
        lastName: item.lastName,
      })
    })
  })

  // 信用卡
  let payCardData: {
    creditCardNo: string
    creditCardExpirationDate: string
  } = {
    creditCardNo: '',
    creditCardExpirationDate: '',
  }
  if (payType.value === '1') {
    payCardData = await payCreditCardRef.value.handleSubmit()
    if (!payCardData) {
      return setTimeout(() => {
        zPagingRef.value.scrollToBottom()
      }, 10)
    }
  }
  // 支付方式
  let payTypeName = ''
  switch (payType.value) {
    case '1':
      payTypeName = 'CREDITCARD_PAY'
      break
    case '2':
      payTypeName = 'FIRST_NIGHT_PAY'
      break
    case '3':
      payTypeName = 'PRE_PAY'
      break
  }

  const params = {
    hotelId: hotelDetail.value.id + '',
    roomId: roomDetails.value.id + '',
    rpId: rpDetails.value.id + '',
    checkIn: useSearchStore().hotelDateRange.arrivalDate,
    checkOut: useSearchStore().hotelDateRange.departureDate,
    roomNum: roomNum.value,
    guestList,
    phone: occupantsInfo.phone,
    hotelMembershipNo: occupantsInfo.hotelMembershipNo,
    customerRemark: customerRemark.value,
    priceCheck: initPriceData.value,
    payType: payTypeName,
    ...payCardData,
  }
  overlayShow.value = true
  loading.value = true
  createOrder(params)
    .then(async (orderRes) => {
      if (orderRes.code === 666) {
        // toast.show(orderRes.errorMsg)
        message.alert({
          msg: orderRes.errorMsg,
          title: '温馨提示',
        })
        overlayShow.value = false
        return
      }
      await onSubscribe()
      console.log('zzzzzzzzzzzz')

      PayOrder({ orderId: orderRes.data })
        .then((res) => {
          if (!res?.data?.nonceStr) {
            return navigateTo(
              '/pages-sub/order-detail/index',
              { orderId: orderRes.data },
              'redirectTo',
            )
          }
          uni.requestPayment({
            ...res.data,
            package: res.data?.dataPackage,
            success: (res) => {
              toast.show({
                msg: '支付成功',
                opened: () => {
                  navigateTo(
                    '/pages-sub/order-detail/index',
                    { orderId: orderRes.data },
                    'redirectTo',
                  )
                },
              })
            },
            fail: () => {
              toast.show({
                msg: '支付失败',
                opened: () => {
                  navigateTo(
                    '/pages-sub/order-detail/index',
                    { orderId: orderRes.data },
                    'redirectTo',
                  )
                },
              })
            },
          } as any)
        })
        .finally(() => {
          overlayShow.value = false
          loading.value = false
        })
    })
    .catch(() => {
      loading.value = false
    })
}

const handleServiceClick = () => {
  navigateTo('/pages-sub/user-agreement/index')
}

onMounted(() => {
  console.log('zzzzashdkahsdkjlahskd')

  useOrderStore().orderMarker = ''
  getRpPriceDetail()
  console.log('hotelStore', hotelStore.hotelListItemDetails)
})
</script>

<style lang="scss" scoped>
.custom-bg {
  // background-image: linear-gradient(180deg, #fffccb 0%, #f8f8fa 100%);
  background-image: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/comfirm-bg.png');
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: 100% 520rpx;
}
:deep(.custom-popup) {
  padding-top: 24rpx !important;
  background: #f3f4f8 !important;
  border-top-left-radius: 24rpx !important;
  border-top-right-radius: 24rpx !important;
}
:deep(.z-paging-content) {
  .zp-page-bottom-container {
    z-index: 10;
    box-shadow: 0rpx -3rpx 20rpx 0rpx rgba(41, 41, 41, 0.1);
  }
}
// :deep(.wd-input__inner) {
//   background: rgba(255, 66, 34, 0.1) !important;
// }
</style>
