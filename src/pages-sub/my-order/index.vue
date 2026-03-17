<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '我的订单',
  },
}
</route>

<template>
  <z-paging
    ref="pagingRef"
    v-model="dataList"
    @query="
      (pageNum, pageSize) => {
        queryList(pageNum, pageSize, tabIdx)
      }
    "
    safe-area-inset-bottom
    :data-key="tabIdx"
    class="bg-[#F3F4F8]"
    auto-hide-empty-view-when-loading
    auto-show-system-loading
  >
    <!-- z-paging默认铺满全屏，此时页面所有view都应放在z-paging标签内，否则会被盖住 -->
    <!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
    <template #top>
      <wd-tabs @change="changeTabs" v-model="tabIdx" inactiveColor="#999a9f" color="2f2f2f">
        <block v-for="item in tabArr" :key="item.id">
          <wd-tab :title="item.tit"></wd-tab>
        </block>
      </wd-tabs>
    </template>
    <template #refresher>
      <Refresher></Refresher>
    </template>
    <view class="box-border pt-[30rpx]">
      <OrderItem
        v-for="(item, index) in dataList"
        :key="index"
        :orderItem="item"
        :itemIndex="index"
        @countDownTimeEnd="countDownTimeEnd"
        @orderStatusChange="refuseOrder"
        @onCancelOrder="onCancelOrder"
      ></OrderItem>
    </view>

    <template #empty>
      <view class="mt-[-450rpx]">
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
    </template>
    <template #loadingMoreLoading>
      <LoadingMoreLoading></LoadingMoreLoading>
    </template>
    <customer-fab />
  </z-paging>
</template>

<script lang="ts" setup>
import Refresher from '@/components/refresher/index.vue'
import LoadingMoreLoading from '@/components/loading-more-loading/index.vue'
import OrderItem from './components/order-item/index.vue'
import { getOrderPage, GetOrderCancel, RefundOrder } from '@/service/order/index'
import { OrderStatus, QueryMyOrderPageDTO } from '@/service/order/index.d'
import { useMessage } from 'wot-design-uni'

const query = defineProps<{
  type?: number
}>()
const tabIdx = ref<number>(0)
const pagingRef = ref(null)
const dataList = ref([])
const tabArr = ref([
  { id: 0, tit: '全部订单' },
  { id: 1, tit: '已完成' },
  { id: 2, tit: '待支付' },
  { id: 3, tit: '待入住' },
  { id: 4, tit: '已取消' },
])
const message = useMessage()

const changeTabs = (params) => {
  tabIdx.value = params.index
  pagingRef?.value.reload()
}
const refuseOrder = () => {
  pagingRef?.value.refresh()
}

const OrderStatusVal = () => {
  switch (tabIdx.value) {
    case 1:
      return OrderStatus.CheckOut
    case 2:
      return OrderStatus.WaitPay
    case 3:
      return OrderStatus.Booking
    case 4:
      return OrderStatus.Cancel
    default:
      return undefined
  }
}

// 分页请求数据
const queryList = (pageNum, pageSize, fetchTabIdx) => {
  getOrderPage({
    pageNum,
    pageSize,
    orderStatus: OrderStatusVal(),
  })
    .then((res) => {
      // 将请求结果通过complete传给z-paging处理，同时也代表请求结束，这一行必须调用
      if (fetchTabIdx === tabIdx.value) {
        pagingRef.value.completeByKey(res.rows, tabIdx.value)
      }
    })
    .catch(() => {
      // 如果请求失败写paging.value.complete(false);
      // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
      // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
      pagingRef.value.complete(false)
      uni.$emit('z-paging-error-emit')
    })
}
const countDownTimeEnd = (itemIndex: number, statusVal: string) => {
  dataList.value[itemIndex].orderStatus = statusVal
}
const onCancelOrder = (orderInfo: QueryMyOrderPageDTO) => {
  // 取消订单
  message
    .confirm({
      title: '确定取消预订',
      msg: '已支付金额会按原路返回，如有疑问请联系在线客服',
      cancelButtonText: '不同意',
      zIndex: 999,
      confirmButtonText: '同意',
      cancelButtonProps: {
        plain: true,
        hairline: true,
        customClass: '!h-[96rpx] !w-[254rpx] text-[#767675]',
      },
      confirmButtonProps: {
        customClass: '!h-[96rpx] !w-[254rpx] ',
      },
    })
    .then(() => {
      /// 判断订单状态
      if (orderInfo?.orderStatus === 'WAIT_PAY') {
        GetOrderCancel({ orderId: orderInfo?.orderId }).then((res) => {
          if (res.code === 666) {
            return uni.showToast({
              icon: 'none',
              title: res.errorMsg,
            })
          }
          refuseOrder()
        })
      } else {
        RefundOrder({ orderId: orderInfo?.orderId }).then((res) => {
          if (res.code === 666) {
            return uni.showToast({
              icon: 'none',
              title: res.errorMsg,
            })
          }
          refuseOrder()
        })
      }
    })
    .catch(() => {})
}
onShow(() => {
  pagingRef.value?.refresh()
})

onLoad(() => {
  tabIdx.value = Number(query.type) ?? 0
})
</script>

<style lang="scss" scoped>
:deep(.wd-tabs) {
  .wd-tabs__nav {
    height: var(--wot-tabs-nav-height, 108rpx) !important;
  }
  .wd-tabs__nav-item {
    height: var(--wot-tabs-nav-height, 108rpx) !important;
    font-size: 32rpx !important;
  }
  .is-active {
    font-size: 30rpx !important;
    .wd-tabs__nav-item-text {
      position: relative;
      z-index: 2;
      overflow: visible;
      &::after {
        position: absolute;
        bottom: -6rpx;
        left: 0rpx;
        z-index: -1;
        display: block;
        width: 64rpx;
        height: 20rpx;
        content: '';
        background: linear-gradient(to right, #ffd832 0%, rgba(255, 255, 255, 0) 100%);
        border-radius: 8rpx;
      }
    }
  }
  .wd-tabs__line {
    display: none;
  }
}
</style>
