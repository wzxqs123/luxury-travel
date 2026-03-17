<template>
  <view
    class="overflow-hidden pos-relative box-border w-[690rpx] min-h-[381rpx] mx-auto mb-[24rpx] px-[30rpx] bg-[#fff] rounded-[24rpx]"
  >
    <view
      v-if="props.orderItem?.orderStatus === OrderStatus.WaitPay"
      class="pos-absolute top-0 right-0 w-[398rpx] h-[86rpx] pending-pay-bg"
    ></view>
    <view
      class="pos-relative flex justify-between items-center h-[86rpx] border-b border-solid border-b-[#F3F4F8] border-t-none border-x-none"
    >
      <view class="flex items-center">
        <view class="text-[28rpx] h-[86rpx] lh-[86rpx]">
          {{ props.orderItem?.bookTime ?? '-' }}
        </view>
        <view
          class="pos-relative z-10 ml-[12rpx] h-[86rpx] lh-[84rpx] text-[24rpx] hm-medium-500"
          :class="props.orderItem?.orderStatus === OrderStatus.Cancel ? '' : 'text-[#803B00]'"
          @tap="toCopy"
        >
          复制
        </view>
      </view>
      <view>
        <view
          class="flex items-center text-[28rpx] font-bold"
          :class="
            props.orderItem?.orderStatus === OrderStatus.WaitPay
              ? 'text-[#FA5151]'
              : 'text-[#2F2F2F]'
          "
        >
          <view
            v-if="props.orderItem?.orderStatus === OrderStatus.WaitPay"
            class="hm-medium-500 mr-[10rpx]"
          >
            {{ showTime }}
          </view>
          <view class="hm-medium-500">{{ OrderStatusName[props.orderItem?.orderStatus] }}</view>
        </view>
      </view>

      <!-- 已取消的白色蒙版 -->
      <view
        v-if="props.orderItem?.orderStatus === OrderStatus.Cancel"
        class="pos-absolute top-0 left-0 right-0 bottom-0 m-auto bg-[rgba(255,255,255,0.48)]"
      ></view>
    </view>
    <view class="pt-[24rpx] pb-[30rpx]">
      <view class="pos-relative mb-[30rpx]" @tap="toOrderDetail(props.orderItem?.orderId)">
        <view class="flex justify-between mb-[18rpx]">
          <view class="flex flex-col w-[450rpx]">
            <view
              class="flex justify-between h-[50rpx] mb-[4rpx] leading-[50rpx] text-[36rpx] text-[#2F2F2F] hm-medium-500 truncate"
            >
              {{ props.orderItem?.hotelName }}
            </view>
            <view class="mb-[15rpx] text-[28rpx] text-[#767675] mb-[8rpx] lh-[34rpx] truncate">
              {{ props.orderItem?.roomName }}
            </view>
            <view
              class="text-[36rpx] hm-medium-500 leading-[44rpx] truncate"
              :class="props.orderItem?.orderStatus === OrderStatus.Cancel ? '' : 'text-[#FF4222]'"
            >
              {{ `￥${props.orderItem?.totalPrice}` }}
            </view>
          </view>
          <wd-img
            width="140rpx"
            height="140rpx"
            radius="24rpx"
            mode="aspectFill"
            :src="props.orderItem?.roomImage.split(',')?.[0]"
            :enable-preview="false"
          />
        </view>
        <view
          class="box-border flex items-center justify-between w-full h-[122rpx] px-[30rpx] bg-[#F3F4F8] rounded-[24rpx]"
        >
          <view>
            <view class="font-bold text-[30rpx] hm-medium-500 text-[#2F2F2F] lh-[45rpx]">
              {{ dayjs(props.orderItem?.checkIn).format('MM月DD日') }}
            </view>
            <view class="text-[#999A9F] text-[24rpx] lh-[36rpx]">入住时间</view>
          </view>
          <view
            class="w-[66rpx] border-b border-dotted border-b-[#999A9F] border-t-none border-x-none"
          ></view>
          <view class="text-[26rpx] text-[#2F2F2F]">共{{ cacheDayNum }}晚</view>
          <view
            class="w-[66rpx] border-b border-dotted border-b-[#999A9F] border-t-none border-x-none"
          ></view>
          <view>
            <view class="font-bold text-[30rpx] hm-medium-500 text-[#2F2F2F] lh-[45rpx]">
              {{ dayjs(props.orderItem?.checkOut).format('MM月DD日') }}
            </view>
            <view class="text-[#999A9F] text-[24rpx] lh-[36rpx]">离店时间</view>
          </view>
        </view>

        <!-- 已取消的白色蒙版 -->
        <view
          v-if="props.orderItem?.orderStatus === OrderStatus.Cancel"
          class="pos-absolute top-0 left-0 right-0 bottom-0 m-auto bg-[rgba(255,255,255,0.48)]"
        ></view>
      </view>

      <view class="flex justify-end items-center">
        <wd-button
          v-if="props.orderItem?.confirmation"
          size="small"
          plain
          :hairline="false"
          custom-class="!w-[196rpx] !h-[70rpx] !lh-[70rpx] !mr-0 !ml-[20rpx] !text-[#2F2F2F] !text-[28rpx] !border-[#C7C7C7]"
          @tap="onDownLoad"
        >
          下载确认单
        </wd-button>
        <wd-button
          v-if="
            props.orderItem?.orderStatus === OrderStatus.Confirming ||
            props.orderItem?.orderStatus === OrderStatus.WaitPay ||
            props.orderItem?.orderStatus === OrderStatus.Booking
          "
          size="small"
          type="info"
          :plain="
            !(
              (!props.orderItem?.cancelCutoffDate ||
                dayjs(props.orderItem?.cancelCutoffDate).isBefore(dayjs())) &&
              props.orderItem?.orderStatus != 'WAIT_PAY'
            )
          "
          :hairline="false"
          custom-class=" !w-[196rpx] !h-[70rpx] !lh-[70rpx] !mr-0 !ml-[20rpx] !text-[#2F2F2F] !text-[28rpx] !border-[#C7C7C7]"
          @click="cancelOrder"
          :disabled="
            (!props.orderItem?.cancelCutoffDate ||
              dayjs(props.orderItem?.cancelCutoffDate).isBefore(dayjs())) &&
            props.orderItem?.orderStatus != 'WAIT_PAY'
          "
        >
          取消预订
        </wd-button>
        <wd-button
          v-if="props.orderItem?.orderStatus === OrderStatus.WaitPay"
          size="small"
          :hairline="false"
          custom-class="!w-[168rpx] !h-[70rpx] !lh-[70rpx] !mr-0 !ml-[20rpx] !text-[#FFD448] !bg-[#2F2F2F] !text-[28rpx] !font-bold"
          @tap="toPay"
        >
          去支付
        </wd-button>
        <wd-button
          v-if="props.orderItem?.orderStatus !== OrderStatus.WaitPay"
          size="small"
          :hairline="false"
          custom-class="!w-[168rpx] !h-[70rpx] !lh-[70rpx] !mr-0 !ml-[20rpx] !text-[#FFD448] !bg-[#2F2F2F] !text-[28rpx] !font-bold"
          @tap="onAgain"
        >
          再次预订
        </wd-button>
      </view>
    </view>
  </view>
  <wd-toast />
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { PayOrder } from '@/service/order/index'
import {
  QueryMyOrderPageDTO,
  OrderStatus,
  OrderStatusName,
  PayTypeName,
} from '@/service/order/index.d'
import { navigateTo } from '@/utils/navigateTo'
import { useToast } from 'wot-design-uni'
import { useHotelDetStore } from '@/store'
import { downloadByUrl, onSubscribe } from '@/utils'

const props = defineProps<{
  orderItem: QueryMyOrderPageDTO
  itemIndex: number
}>()
const emit = defineEmits<{
  (e: 'countDownTimeEnd', itemIndex: number, statusVal: string): void
  (e: 'orderStatusChange'): void
  (e: 'onCancelOrder', orderInfo: QueryMyOrderPageDTO): void
}>()
const hotelDetStore = useHotelDetStore()
const cacheDayNum = computed(() => {
  const checkIn = dayjs(props.orderItem?.checkIn)
  const checkOut = dayjs(props.orderItem?.checkOut)
  return checkOut.diff(checkIn, 'day')
})
const showTime = ref('')
const now = dayjs()
const endTime = dayjs(props.orderItem?.payExpireTime)
const diff = ref(0)
let timeInterval

const toast = useToast()

const toCopy = () => {
  const copyVal = `
订单编号：${props.orderItem?.orderId}
订单状态：${OrderStatusName[props.orderItem?.orderStatus]}
${props.orderItem?.confirmIds?.length ? '确认码：' + props.orderItem?.confirmIds.join(' ') : ''}
支付方式：${PayTypeName[props.orderItem?.payType]}
房费金额：${'￥' + props.orderItem?.realPayPrice}
取消政策：${props.orderItem?.cancelCutoffDate ? props.orderItem?.cancelCutoffDate + '前可取消' : '不可取消'}
酒店：${props.orderItem?.hotelName}
房型：${props.orderItem?.roomName}
${props.orderItem?.checkIn ? '入住时间：' + props.orderItem?.checkIn : ''}
房间数：${props.orderItem?.numrooms}
${groupByRoomNo(props.orderItem?.guestList).join('\n')}
电话：${props.orderItem?.phone}
酒店会员号：${props.orderItem?.hotelMembershipNo}
下单时间：${props.orderItem?.bookTime}
${props.orderItem?.payTime ? '支付时间：' + props.orderItem?.payTime : ''}
  `
  uni.setClipboardData({
    data: copyVal, // 要被复制的内容
    success: () => {
      // 复制成功的回调函数
      uni.showToast({
        // 提示
        title: '复制成功',
      })
    },
  })
}
// 根据房间号分类
function groupByRoomNo(data: any) {
  const groupedData = {}

  data.forEach((item) => {
    // 如果房间号对应的数组不存在，则创建一个新数组
    if (!groupedData[item.roomNo]) {
      groupedData[item.roomNo] = []
    }
    // 将当前项添加到对应房间号的数组中
    groupedData[item.roomNo].push(`${item.firstName}${item.lastName}`)
  })

  const result = []
  for (const roomNo in groupedData) {
    // 拼接房间号和客人姓名，用逗号分隔
    const roomString = `房间${roomNo}: ${groupedData[roomNo].join('，')}`

    // 将拼接后的字符串添加到结果数组中
    result.push(roomString)
  }

  return result
}
const countDownTime = () => {
  if (diff.value <= 0) {
    showTime.value = '剩余00:00'
    clearInterval(timeInterval)
    emit('countDownTimeEnd', props.itemIndex, OrderStatus.Cancel)
  } else {
    timeInterval = setInterval(() => {
      diff.value -= 1
      if (diff.value <= 0) {
        showTime.value = '剩余00:00'
        clearInterval(timeInterval)
      } else {
        showTime.value = '剩余' + dayjs.unix(diff.value).format('mm:ss')
      }
    }, 1000)
  }
}
const toOrderDetail = (orderId: string) => {
  navigateTo('/pages-sub/order-detail/index', { orderId })
}
// const cancelObj = computed(() => {
//   const rpObj = props.orderItem.value?.hotelRatePlanInfo?.ratePlans?.length
//     ? props.orderItem.value?.hotelRatePlanInfo?.ratePlans[0]
//     : { isCancel: 1 }
//   return rpObj
// })
const toHotelDetail = () => {
  hotelDetStore.setHotelListItemDetails({})
  navigateTo('/pages-sub/hotel-details/index', { id: props.orderItem.hotelId })
}
// 取消预订
const cancelOrder = () => {
  emit('onCancelOrder', props.orderItem)
}
const onAgain = () => {
  // 再次预订
  toHotelDetail()
}

const toPay = async () => {
  // 去支付
  const msg = await onSubscribe()

  console.log('zzzzzzzzzzzzzzzzzzz')

  PayOrder({ orderId: props.orderItem?.orderId }).then((res) => {
    uni.requestPayment({
      ...res.data,
      package: res.data?.dataPackage,
      success: (res) => {
        toast.show({
          msg: '支付成功',
          opened: () => {
            emit('orderStatusChange')
          },
        })
      },
      fail: () => {
        toast.show({
          msg: '支付失败',
          opened: () => {},
        })
      },
    } as any)
  })
}
const onDownLoad = () => {
  downloadByUrl(props.orderItem?.confirmation)
}
onMounted(() => {
  if (props.orderItem?.orderStatus === OrderStatus.WaitPay) {
    // 倒计时
    diff.value = endTime.diff(now, 'second')
    countDownTime()
  }
})
onUnmounted(() => {
  clearInterval(timeInterval)
})
</script>

<style lang="scss" scoped>
.pending-pay-bg {
  background: linear-gradient(to left, rgba(255, 66, 34, 0.1) 0%, rgba(255, 255, 255, 0.1) 100%);
}
</style>
