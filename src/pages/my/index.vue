<!--
 * @Author: Czy
 * @Date: 2024-12-04 14:05:17
 * @FilePath: /luxury-travel/src/pages/my/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'tabbar',
  style: {
    navigationBarTitleText: '个人中心',
    navigationStyle: 'custom',
  },
}
</route>

<template>
  <view class="w-full">
    <fly-navbar title="个人中心" textColor="#000" />
    <view class="bg-custom-gradient w-full">
      <view class="flex pt-[200rpx] items-center" @tap="goLogin">
        <image
          :src="
            profilePhoto ||
            'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/avatar.png'
          "
          class="w-[120rpx] h-[120rpx] border-rd-[50%] mx-[15px]"
        ></image>
        <view class="flex justify-between items-center flex-1 pr-[32rpx]">
          <view>
            <view class="font-size-[40rpx] font-bold color-[#1E1E1E]">
              {{ isLogined ? nickname : '点击登录' }}
            </view>
          </view>

          <wd-icon name="arrow-right" size="22px"></wd-icon>
        </view>
      </view>

      <view class="rounded-[20rpx] bg-white p-[32rpx] w-auto mx-[30rpx] h-[200rpx] mt-[40rpx]">
        <view class="flex justify-between items-center">
          <text class="font-size-[32rpx] font-bold color-[#333333]">我的订单</text>
          <view @click="goOrderList(0)">
            <text class="font-size-[26rpx] color-[#999999]">查看全部</text>
            <wd-icon name="arrow-right" size="16px" custom-class="!color-[#999999]"></wd-icon>
          </view>
        </view>
        <view class="flex justify-around items-center mt-[40rpx]">
          <!-- <template v-for="(item, index) in orderType" :key="index">
            <wd-badge :modelValue="0" :right="4" :top="4">
              <view class="flex-1 items-center flex flex-col" @click="goOrderList(item.type)">
                <image :src="item.icon" mode="aspectFit" class="w-[60rpx] h-[60rpx]"></image>
                <text class="mt-[14rpx] font-size-[26rpx] color-[#2F2F2F]">
                  {{ item.name }}
                </text>
              </view>
            </wd-badge>
          </template> -->

          <view
            class="flex-1 flex flex-col items-center"
            v-for="(item, index) in orderType"
            :key="index"
            @click="goOrderList(item.type)"
          >
            <template v-if="item.type === 2 || item.type === 3">
              <wd-badge
                :modelValue="item.type === 3 ? doingOrderTotal : payingOrderTotal"
                :max="99"
              >
                <image :src="item.icon" class="w-[60rpx] h-[60rpx]"></image>
              </wd-badge>
            </template>
            <template v-else>
              <image :src="item.icon" class="w-[60rpx] h-[60rpx]"></image>
            </template>
            <text class="mt-[16rpx] text-[26rpx] text-[#2F2F2F] lh-[28rpx]">
              {{ item.name }}
            </text>
          </view>
        </view>
      </view>
    </view>
    <view class="mx-[30rpx] mt-[24rpx] mb-[40rpx] w-auto" @click="goContact">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/my-guanjia.png"
        mode="scaleToFill"
        class="h-[150rpx] w-[690rpx]"
      />
    </view>
    <view class="mx-[30rpx] w-auto">
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/996-logo.png"
        mode="aspectFill"
        class="h-[286rpx] w-[690rpx] rounded-2"
      />
    </view>
    <login-toolbar :isLogined="isLogined" />
  </view>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store'
import { navigateTo } from '@/utils/navigateTo'
import { GetAppUserInfo } from '@/service/user/user'
import { getOrderPage, GetOrderCancel, RefundOrder } from '@/service/order/index'
import { OrderStatus, QueryMyOrderPageDTO } from '@/service/order/index.d'

// 待入住订单总数
const doingOrderTotal = ref(0)
// 待支付订单总数
const payingOrderTotal = ref(0)
const profilePhoto = ref('') // 头像
const nickname = ref('') //  昵称
const isLogined = computed(() => useUserStore().isLogined ?? false)
const orderType = [
  {
    name: '待支付',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/my-pendingPay.png',
    type: 2,
  },
  {
    name: '待入住',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/my-pengingOutIn.png',
    type: 3,
  },
  {
    name: '已完成',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/my-complete.png',
    type: 1,
  },
  {
    name: '已取消',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/my-cancelled.png',
    type: 4,
  },
]

// 获取待出行订单总数
const getDoingOrder = () => {
  getOrderPage({
    pageNum: 1,
    pageSize: 10,
    orderStatus: 'BOOKING' as OrderStatus,
  }).then((res) => {
    doingOrderTotal.value = res.total ?? 0
  })
}
// 获取待支付订单总数
const getPaying = () => {
  getOrderPage({
    pageNum: 1,
    pageSize: 10,
    orderStatus: 'WAIT_PAY' as OrderStatus,
  }).then((res) => {
    payingOrderTotal.value = res.total ?? 0
  })
}

const goLogin = () => {
  if (isLogined.value) return uni.navigateTo({ url: '/pages/set-up/index' })
  // uni.navigateTo({ url: '/pages/login/index' })
  useUserStore().judgeLogin()
}
const goOrderList = (type: number) => {
  if (isLogined.value) {
    navigateTo('/pages-sub/my-order/index', { type })
  } else {
    navigateTo('/pages/login/index')
  }
}
const getUserInfoData = () => {
  GetAppUserInfo().then((res) => {
    profilePhoto.value = res.data?.profilePhoto || ''
    nickname.value = res.data?.nickname || ''
  })
}
onShow(() => {
  if (isLogined.value) {
    getUserInfoData()
    getDoingOrder()
    getPaying()
  }
})

const goContact = () => {
  navigateTo('/pages-sub/contact-us/index')
}
onShareAppMessage((res) => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '嗨行奢旅',
    // imageUrl: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})
onShareTimeline(() => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '嗨行奢旅',
    // imageUrl: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})
</script>

<style lang="scss" scoped>
.bg-custom-gradient {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/my-bg.png')
    0 0 no-repeat;
  background-size: 100%;
}
</style>
