<!--
 * @Author: Czy
 * @Date: 2024-12-16 09:54:41
 * @FilePath: /luxury-travel/src/pages-sub/order-detail/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '',
    navigationStyle: 'custom',
  },
}
</route>

<template>
  <view class="w-full relative box-border pb-[170rpx]">
    <fly-navbar :title="title" textColor="#000" returnButColorClass="text-[#000]" noFixed />
    <view class="absolute top-0 left-0 z-[-1]">
      <image
        class="w-screen h-[520rpx]"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-top-bg.png"
        mode="aspectFill"
      />
    </view>
    <!-- 待支付 -->

    <template v-if="orderDetail?.orderStatus == 'WAIT_PAY' && countDownTime">
      <view class="flex items-center ml-[50rpx] text-[#2F2F2F] text-[40rpx] font-500">
        请在
        <view class="mx-[22rpx]">
          <wd-count-down :time="countDownTime" @finish="onFinish">
            <template #default="{ current }">
              <span class="custom-count-down">{{ current.minutes }}</span>
              <span class="custom-count-down-colon">:</span>
              <span class="custom-count-down">{{ current.seconds }}</span>
            </template>
          </wd-count-down>
        </view>

        完成支付
      </view>
      <view class="text-[#767675] ml-[50rpx] mb-[37rpx] mt-[18rpx]">
        重新预订可能涨价或者没房哦
      </view>
    </template>

    <!-- 已完成 -->
    <template v-if="orderDetail?.orderStatus == 'CHECK_OUT'">
      <view class="font-bold mx-[50rpx] line-height-[56rpx] text-[40rpx] flex items-center">
        订单已完成
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-success.png"
          mode="scaleToFill"
          class="w-[42rpx] h-[42rpx] ml-[16rpx]"
        />
      </view>
    </template>
    <!-- 确认中 -->
    <template v-if="orderDetail?.orderStatus == 'CONFIRMING'">
      <view class="font-bold mx-[50rpx] line-height-[56rpx] text-[40rpx] flex items-center">
        订单确认中
      </view>
      <view class="text-[#767675] mx-[50rpx] line-height-[39rpx] text-[28rpx]">
        您的订单已提交，正在等待酒店确认，请稍候，我们会尽快通知您结果。
      </view>
    </template>

    <template v-if="orderDetail?.orderStatus == 'CANCEL'">
      <view class="font-bold mx-[50rpx] line-height-[56rpx] text-[40rpx] flex items-center">
        订单已取消
      </view>
      <view
        class="text-[#767675] mx-[50rpx] line-height-[39rpx] text-[28rpx] mb-[36rpx]"
        v-if="
          orderDetail?.payTime &&
          !(orderDetail?.prompt && orderDetail?.prompt?.promptText && orderDetail?.prompt?.money)
        "
      >
        订单金额已按原路返回，如有疑问请联系客服
      </view>
    </template>
    <view
      class="text-[#767675] mx-[50rpx] line-height-[39rpx] text-[28rpx]"
      v-if="orderDetail?.prompt && orderDetail?.prompt?.promptText && orderDetail?.prompt?.money"
    >
      <template v-if="orderDetail?.prompt?.money">
        {{ orderDetail?.prompt?.promptText.split('%s')[0] }}
        <text class="text-[#FF4222]">￥{{ orderDetail.prompt.money ?? 0 }}</text>
        {{ orderDetail?.prompt?.promptText.split('%s')[1] }}
      </template>
      <template v-else>
        {{ orderDetail?.prompt?.promptText }}
      </template>
      <!-- 经过平台的不懈努力，已为您与酒店协商争取到
      <text class="text-[#FF4222]">￥{{ orderDetail?.earnestMoney ?? 0 }}</text>
      的首晚担保金，订单金额已按照原路返回。 -->
    </view>

    <!-- 入住中 -->
    <template v-if="newQrm.length > 0">
      <view
        class="mx-[30rpx] px-[30rpx] justify-between font-bold py-[36rpx] box-border rounded-4 my-3 flex items-center qrm-border"
        v-for="item in newQrm"
        :key="item"
      >
        <view class="flex items-center">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-triangle.png"
            mode="scaleToFill"
            class="w-[36rpx] h-[36rpx] mr-[20rpx] shrink-0"
          />
          <view>
            <text class="mr-2">确认码</text>
            <text>{{ item }}</text>
          </view>
        </view>

        <text class="text-[#803B00]" @click="toCopy(item)">复制</text>
      </view>
      <wd-divider dashed v-if="orderDetail?.confirmIds?.length > 2">
        <wd-icon
          name="arrow-up"
          size="20"
          v-if="showMore"
          @click="showMore = !showMore"
          color="#767675"
        />
        <wd-icon name="arrow-down" size="20" v-else @click="showMore = !showMore" color="#767675" />
      </wd-divider>
    </template>

    <!-- 取消原因 -->
    <template v-if="orderDetail?.prompt?.promptText && !orderDetail.prompt?.money">
      <view
        class="text-[28rpx] line-height-[44rpx] mx-[30rpx] w-auto bg-[rgba(255,66,34,0.05)] rounded-[24rpx] p-[30rpx]"
        style="border: 2rpx solid #ff4222"
      >
        <text class="text-[#FF4222]">取消原因：</text>
        <text>
          {{ orderDetail?.prompt?.promptText }}
        </text>
      </view>
    </template>

    <view class="mx-[30rpx] w-auto bg-[#fff] rounded-[24rpx] mt-[34rpx]">
      <view class="flex justify-between items-center px-[30rpx] pt-[30rpx]">
        <!-- 待支付 预付 -->
        <template v-if="orderDetail?.payType == 'PRE_PAY'">
          <view class="font-bold text-[32rpx] flex items-center">
            预付款
            <view class="text-[#FF4222] ml-[18rpx]">
              ￥
              <text class="font-bold line-height-[40rpx]">
                {{ orderDetail?.realPayPrice || '0' }}
              </text>
            </view>
          </view>
        </template>

        <!-- 待支付-微信首晚担保 -->
        <template v-if="orderDetail?.payType == 'FIRST_NIGHT_PAY'">
          <view class="flex flex-col">
            <view class="font-bold text-[32rpx] flex items-center">
              微信首晚担保
              <view class="text-[#FF4222] ml-[18rpx]">
                ￥
                <text class="ml-[-8rpx] hm-medium-500 text-[36rpx] line-height-[40rpx]">
                  {{ orderDetail?.earnestMoney || '-' }}
                </text>
              </view>
            </view>
            <view class="text-[#FF4222] font-400 text-[26rpx] line-height-[40rpx]">
              您支付的担保金将在退房后按原路返回
            </view>
          </view>
        </template>

        <template v-if="orderDetail?.payType == 'CREDITCARD_PAY'">
          <view class="flex flex-col">
            <view class="font-bold text-[32rpx] flex items-center">
              信用卡担保
              <view class="text-[#FF4222] ml-[18rpx]">
                ￥
                <text class="ml-[-8rpx] hm-medium-500 text-[36rpx] line-height-[40rpx]">
                  {{ orderDetail?.earnestMoney || '0' }}
                </text>
              </view>
            </view>
            <view class="text-[#FF4222] font-400 text-[26rpx] line-height-[40rpx]">
              您支付的担保金将在退房后按原路返回
            </view>
          </view>
        </template>
        <view class="text-[#803B00] text-[24rpx] flex items-center" @click="show = true">
          明细
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/home-right.png"
            mode="scaleToFill"
            class="w-[12rpx] h-[18rpx] ml-[10rpx]"
          />
        </view>
      </view>

      <view
        class="px-[30rpx] leading-[39rpx] text-[26rpx]"
        v-if="orderDetail?.recordList && orderDetail?.recordList.length > 0"
      >
        <view v-for="item in orderDetail?.recordList" :key="item.date">
          <text class="text-[#767675]">已为您减免{{ dayjs(item.date).format('MM-DD') }}</text>
          <text class="text-[#FF4222]">
            房费￥{{ item.priceChange }}、税费及服务费￥{{ item.taxChange }}
          </text>
        </view>
      </view>
      <view class="bg-[#F3F4F8] flex h-[2rpx] mx-[30rpx] mt-[30rpx]"></view>
      <template v-if="orderDetail?.payType !== 'PRE_PAY'">
        <view class="font-bold text-[32rpx] flex items-center p-[30rpx]">
          酒店房费
          <view class="text-[#FF4222] ml-[18rpx]">
            ￥
            <text class="ml-[-8rpx] hm-medium-500 text-[36rpx] line-height-[40rpx]">
              {{ orderDetail?.priceCheck?.totalPriceCny || '-' }}
            </text>
          </view>
        </view>

        <view class="bg-[#F3F4F8] flex h-[2rpx] mx-[30rpx]"></view>
      </template>
      <view class="flex justify-between items-center p-[30rpx]">
        <view class="text-[28rpx] flex items-center">
          <text class="mr-1">取消政策</text>
          <wd-tooltip placement="top-start" content="取消时间以当地酒店为主" class="ml-[12rpx]">
            <wd-icon color="#C7C7C7" name="info-circle" size="28rpx"></wd-icon>
          </wd-tooltip>
        </view>
        <!-- 标记 -->
        <view>{{ cancelText }}</view>
      </view>
    </view>

    <!-- 酒店信息卡片 -->
    <view class="mx-[30rpx] p-[30rpx] w-auto bg-[#fff] rounded-[24rpx] mt-[24rpx]">
      <view class="flex items-start" @click="goDetail">
        <image
          :src="orderDetail?.hotelInfo?.image"
          mode="scaleToFill"
          class="w-[126rpx] h-[126rpx] rounded-[24rpx] shrink-0"
        />
        <view class="ml-[24rpx] flex flex-col flex-1 justify-start items-start">
          <view class="flex items-center box-border w-full justify-between">
            <view class="text-[30rpx] ellipsis-2 hm-medium-500 flex-1 mr-1">
              {{ orderDetail?.hotelInfo?.name || '-' }}
            </view>
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/home-right.png"
              mode="scaleToFill"
              class="w-[12rpx] h-[18rpx] shrink-0"
            />
          </view>
          <view class="text-[#767675] text-[24rpx] mt-1">
            {{ orderDetail?.hotelInfo?.address || orderDetail?.hotelInfo?.addressEn || '-' }}
          </view>
        </view>
      </view>
      <view class="flex items-center mt-[30rpx]">
        <view
          class="flex items-center justify-center text-[26rpx] flex-1"
          @click="callPhone(orderDetail?.hotelInfo?.telephone)"
        >
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-phone.png"
            mode="scaleToFill"
            class="w-[25rpx] h-[25rpx] mr-[14rpx]"
          />
          <text>联系酒店</text>
        </view>
        <view class="bg-[#D8D8D8] h-[24rpx] w-[2rpx]"></view>
        <view
          class="flex items-center text-[26rpx] justify-center flex-1"
          @click="
            openMap(
              orderDetail?.hotelInfo?.longitude,
              orderDetail?.hotelInfo?.latitude,
              orderDetail?.hotelInfo?.name,
            )
          "
        >
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-location.png"
            mode="scaleToFill"
            class="w-[25rpx] h-[25rpx] mr-[14rpx]"
          />
          <text>地图导航</text>
        </view>
        <view class="bg-[#D8D8D8] h-[24rpx] w-[2rpx]"></view>
        <view class="flex items-center text-[26rpx] justify-center flex-1" @click="goDetail">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-info.png"
            mode="scaleToFill"
            class="w-[25rpx] h-[25rpx] mr-[14rpx]"
          />
          <text>酒店详情</text>
        </view>
      </view>
    </view>

    <view class="mx-[30rpx] p-[30rpx] w-auto bg-[#fff] rounded-[24rpx] mt-[24rpx]">
      <view class="flex flex-1">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-calendar.png"
          mode="scaleToFill"
          class="w-[36rpx] h-[36rpx] shrink-0 mr-[24rpx]"
        />
        <view class="flex flex-1 items-center justify-between">
          <view class="flex flex-col justify-center items-start hm-medium-500">
            <view class="text-[24rpx] mb-1">入住</view>
            <view class="text-[32rpx]">
              {{ dayjs(orderDetail?.checkIn).format('MM月DD日') ?? '-' }}
            </view>
          </view>
          <view class="flex items-center box-border">
            <view class="dashed-line"></view>
            <view class="dashed-box hm-medium-500">
              共{{ dayjs(orderDetail?.checkOut).diff(dayjs(orderDetail?.checkIn), 'day') }}晚
            </view>
            <view class="dashed-line"></view>
          </view>

          <view class="flex flex-col justify-center items-start hm-medium-500">
            <view class="text-[24rpx] mb-1">离店</view>
            <view class="text-[32rpx]">
              {{ dayjs(orderDetail?.checkOut).format('MM月DD日') ?? '-' }}
            </view>
          </view>
        </view>
      </view>

      <view class="flex flex-1 mt-[70rpx]">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-buliding.png"
          mode="scaleToFill"
          class="w-[36rpx] h-[36rpx] shrink-0 mr-[24rpx]"
        />
        <view class="flex flex-1 flex-col">
          <text class="hm-medium-500 text-[30rpx]">
            <!--   床型 面积-->
            {{ orderDetail?.hotelRatePlanInfo?.name || '-' }}
          </text>
          <view class="bg-[#F8F8FA] rounded-[12rpx] mt-[18rpx] px-[30rpx] py-[20rpx]">
            {{ orderDetail?.roomNum || '0' }}间
          </view>
        </view>
      </view>
      <view class="flex flex-1 mt-[70rpx]">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-user.png"
          mode="scaleToFill"
          class="w-[36rpx] h-[36rpx] shrink-0 mr-[24rpx]"
        />
        <view class="flex flex-1 flex-col">
          <text class="hm-medium-500 text-[30rpx]">住宿信息</text>
          <view
            class="bg-[#F8F8FA] rounded-[12rpx] mt-[22rpx] px-[30rpx] py-[20rpx]"
            v-for="(guest, idx) in guestList"
            :key="idx"
          >
            <view class="flex items-center text-[28rpx]">
              <text class="text-[#767675] w-[90rpx]">姓名</text>
              <text class="ml-[20rpx]">{{ guest[0]?.firstName }}{{ guest[0]?.lastName }}</text>
            </view>

            <template v-if="guest.length > 1">
              <view
                class="flex items-center text-[28rpx] my-1"
                v-for="(cohabitant, idx1) in guest.slice(1)"
                :key="idx1"
              >
                <text class="text-[#767675] w-[90rpx]">同住人</text>
                <text class="ml-[20rpx]">
                  {{ cohabitant?.lastName }}{{ cohabitant?.firstName }}
                </text>
              </view>
            </template>

            <view class="flex items-center text-[28rpx]" v-if="idx == 1">
              <text class="text-[#767675] w-[90rpx]">手机号</text>
              <text class="ml-[20rpx]">{{ orderDetail?.phone || '-' }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="flex flex-1 mt-[70rpx]">
        <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/order-ticket.png"
          mode="scaleToFill"
          class="w-[36rpx] h-[36rpx] shrink-0 mr-[24rpx]"
        />
        <view class="flex flex-1 font-bold text-[30rpx] items-start box-border w-0 hm-medium-500">
          酒店会员号
          <text class="ml-2 flex-1 w-[400rpx]" style="word-wrap: break-word">
            {{ orderDetail?.hotelMembershipNo || '---' }}
          </text>
        </view>
      </view>
    </view>

    <!-- 房费方案 -->
    <view
      class="mx-[30rpx] w-auto rounded-[24rpx] mt-[24rpx]"
      v-if="
        orderDetail?.hotelRatePlanInfo?.ratePlans &&
        orderDetail?.hotelRatePlanInfo?.ratePlans[0]?.interest
      "
    >
      <ExclusiveRates :interest="orderDetail?.hotelRatePlanInfo?.ratePlans[0]?.interest" />
    </view>
    <view v-else class="mx-[30rpx] w-auto bg-[#fff] rounded-[24rpx] mt-[24rpx] p-[30rpx]">
      <view class="text-[32rpx] hm-medium-500">房费方案</view>
      <view class="mt-[30rpx] text-[30rpx]">
        {{ orderDetail?.hotelRatePlanInfo?.ratePlans[0].name }}
      </view>
    </view>

    <view class="mx-[30rpx] p-[30rpx] w-auto bg-[#fff] rounded-[24rpx] mt-[24rpx]">
      <view class="text-[32rpx] hm-medium-500">订单信息</view>

      <view class="flex items-center justify-between mt-[24rpx]">
        <text class="text-[#767675]">订单编号</text>
        <text class="!hm-medium-500">
          {{ orderDetail?.orderNo }}
          <text class="text-[#803B00] ml-2" @click="toCopy(orderDetail?.orderNo)">复制</text>
        </text>
      </view>
      <view class="flex items-center justify-between mt-[24rpx]">
        <text class="text-[#767675]">下单时间</text>

        <text class="!hm-medium-500">{{ orderDetail?.bookTime }}</text>
      </view>
      <view class="flex items-center justify-between mt-[24rpx]">
        <text class="text-[#767675]">支付时间</text>

        <text class="!hm-medium-500">{{ orderDetail?.payTime || '-' }}</text>
      </view>
    </view>

    <view
      class="w-full p-[32rpx] bg-white pos-fixed bottom-0 left-0 right-0 z-[3] pb-[50rpx] flex justify-end box-border btm-box"
    >
      <view class="!box-border !w-[202rpx] !h-[88rpx] mr-[18rpx]" v-if="orderDetail?.confirmation">
        <!-- -->
        <wd-button
          @click="onDownLoad"
          size="small"
          plain
          hairline
          type="info"
          custom-class="!w-[202rpx] !h-[88rpx]"
        >
          下载确认单
        </wd-button>
      </view>

      <view
        class="!box-border !w-[202rpx] !h-[88rpx] mr-[18rpx]"
        v-if="
          orderDetail?.orderStatus == 'WAIT_PAY' ||
          orderDetail?.orderStatus == 'CONFIRMING' ||
          orderDetail?.orderStatus == 'BOOKING'
        "
      >
        <wd-button
          @click="cancelOrder"
          size="small"
          :hairline="false"
          type="info"
          custom-class="!w-[202rpx] !h-[88rpx] !text-[30rpx] cancel-btn"
          :disabled="
            (!orderDetail?.cancelCutoffDate ||
              dayjs(orderDetail?.cancelCutoffDate).isBefore(dayjs())) &&
            orderDetail?.orderStatus != 'WAIT_PAY'
          "
          :plain="
            !(
              (!orderDetail?.cancelCutoffDate ||
                dayjs(orderDetail?.cancelCutoffDate).isBefore(dayjs())) &&
              orderDetail?.orderStatus != 'WAIT_PAY'
            )
          "
        >
          <!--  -->
          <!--  -->
          取消预订
        </wd-button>
      </view>
      <view
        class="!box-border !w-[202rpx] !h-[88rpx] mr-[18rpx]"
        v-if="orderDetail?.orderStatus !== 'WAIT_PAY'"
      >
        <wd-button
          @click="onAgain"
          size="small"
          custom-class="!text-[#FFD448]  !w-[202rpx] !h-[88rpx] !bg-[#2F2F2F] !text-[30rpx] !font-bold"
        >
          再次预订
        </wd-button>
      </view>

      <view
        class="!box-border !w-[202rpx] !h-[88rpx] mr-[18rpx]"
        v-if="orderDetail?.orderStatus == 'WAIT_PAY'"
      >
        <wd-button
          @click="toPay"
          size="small"
          custom-class="!text-[#FFD448]  !w-[202rpx] !h-[88rpx] !bg-[#2F2F2F] !text-[30rpx] !font-bold"
        >
          去支付
        </wd-button>
      </view>
    </view>
  </view>
  <customer-fab />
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
        <view class="text-[# ] flex items-center">
          <view class="text-[38rpx] hm-medium-500 leading-[39rpx]">
            <text class="text-[28rpx]">￥</text>
            <text>{{ orderDetail?.priceCheck?.totalPriceCny }}</text>
          </view>
          <!-- <view class="text-[30rpx] leading-[42rpx]">(约￥2600)</view> -->
        </view>
      </view>
      <view
        class="flex items-center justify-between text-[#767675]"
        v-for="(room, roomIdx) in orderDetail?.priceCheck?.priceList"
        :key="roomIdx"
      >
        <view class="text-[28rpx] leading-[48rpx]">{{ room?.nightDate ?? '-' }}房费</view>
        <view class="text-[30rpx] hm-medium-500 leading-[48rpx]">
          <text class="text-[24rpx]">￥</text>
          <text>{{ room?.payCurrencyPrice ?? '-' }}</text>
        </view>
      </view>
      <view class="flex items-center justify-between text-[#767675]">
        <view class="text-[28rpx] leading-[48rpx]">税费以及服务费</view>
        <view class="text-[30rpx] hm-medium-500 leading-[48rpx]">
          <text class="text-[24rpx]">￥</text>
          <text>{{ orderDetail?.priceCheck?.totalTaxPriceCny }}</text>
        </view>
      </view>

      <view class="flex items-center justify-between text-[#767675]">
        <view class="text-[28rpx] leading-[48rpx]">房间数</view>
        <view class="hm-medium-500 text-[28rpx] leading-[48rpx]">
          {{ orderDetail?.roomNum ?? '-' }}间
        </view>
      </view>

      <!-- <view
        class="text-[#FA5151] mt-[16rpx] font-400 text-[24rpx] bg-[rgba(250,81,81,0.1)] rounded-[10rpx] px-[20rpx] py-[16rpx]"
      >
        已为您减免2024-11-12房费￥800、税费及服务费￥80
      </view> -->
      <!-- <view class="flex items-center justify-between text-[#767675]">
        <view class="text-[28rpx] leading-[48rpx]">房间数</view>
        <view class="font-bold text-[28rpx] leading-[48rpx]">1间</view>
      </view> -->

      <view class="flex items-center justify-between mt-[32rpx]">
        <view class="text-[30rpx] leading-[48rpx]">预付</view>
        <view class="text-[#FF4222] flex items-center">
          <!-- <view class="text-[28rpx] leading-[39rpx] mr-[24rpx]">HKD 26,000</view> -->
          <view class="text-[38rpx] hm-medium-500 leading-[42rpx]">
            <text class="text-[28rpx]">￥</text>
            <text>{{ orderDetail?.realPayPrice }}</text>
          </view>
        </view>
      </view>
    </view>
    <PayBtn
      @onPay="toPay"
      :orderInfo="orderDetail"
      v-if="orderDetail?.orderStatus == 'WAIT_PAY'"
    ></PayBtn>
  </wd-popup>
</template>

<script lang="ts" setup>
//
import { useMessage, useToast } from 'wot-design-uni'
import {
  GetOrderCancel,
  GetOrderDetail,
  QueryOrderDetailDTO,
  PayOrder,
  RefundOrder,
} from '@/service/order/index'
import dayjs, { Dayjs } from 'dayjs'
import { openLocation, downloadByUrl, onSubscribe } from '@/utils'
import { navigateTo } from '@/utils/navigateTo'
import { useHotelDetStore } from '@/store'
import ExclusiveRates from './components/exclusive-rates.vue'
import PayBtn from './components/pay-btn.vue'
const show = ref(false)

const message = useMessage()
const countDownTime = ref<number>()
const orderDetail = ref<QueryOrderDetailDTO>()

// orderStatus
// WAIT_PAY,,待支付
// CONFIRMING,,确认中
// BOOKING,,待入住
// CHECK_IN,,入住中
// CHECK_OUT,,已完成
// CANCEL,,已取消

// payType
// CREDITCARD_PAY,,信用卡担保
// FIRST_NIGHT_PAY,,微信首晚担保
// PRE_PAY,,预付

const title = computed(() => {
  if (!orderDetail.value?.orderStatus) return '订单详情'
  switch (orderDetail.value?.orderStatus) {
    case 'WAIT_PAY':
      return '待支付'
    case 'CONFIRMING':
      return '确认中'
    case 'BOOKING':
      return '待入住'
    case 'CHECK_IN':
      return '入住中'
    case 'CHECK_OUT':
      return '已完成'
    case 'CANCEL':
      return '已取消'
    default:
      return '订单详情'
  }
})
const newQrm = computed(() => {
  const confirmIds = JSON.parse(JSON.stringify(orderDetail.value?.confirmIds))
  if (showMore.value) {
    return confirmIds || []
  } else {
    return confirmIds?.length ? confirmIds.slice(0, 2) : []
  }
})

const cancelText = computed(() => {
  if (cancelObj.value.isCancel === 0) {
    return `${cancelObj.value?.cancelTime}前可取消`
  } else {
    return '不可取消'
  }
})

const cancelObj = computed(() => {
  const rpObj = orderDetail.value?.hotelRatePlanInfo?.ratePlans?.length
    ? orderDetail.value?.hotelRatePlanInfo?.ratePlans[0]
    : { isCancel: 1 }
  return rpObj
})

const showMore = ref(false)
const cancelOrder = () => {
  // 取消订单
  //   showReason.value = true
  message
    .confirm({
      title: '确定取消预订?',
      msg: '已支付金额会按原路返回，如有疑问请联系在线客服',
      cancelButtonText: '不同意',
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
      if (orderDetail?.value?.orderStatus === 'WAIT_PAY') {
        GetOrderCancel({ orderId: query?.orderId }).then((res) => {
          if (res.code === 666) {
            return uni.showToast({
              icon: 'none',
              title: res.errorMsg,
            })
          }
          getOrderDetail()
        })
      } else {
        RefundOrder({ orderId: query?.orderId }).then((res) => {
          if (res.code === 666) {
            return uni.showToast({
              icon: 'none',
              title: res.errorMsg,
            })
          }
          getOrderDetail()
        })
      }
    })
    .catch(() => {})
}

const query = defineProps<{
  orderId: string
}>()

const toast = useToast()
const toPay = async () => {
  // 去支付
  await onSubscribe()
  PayOrder({ orderId: query?.orderId }).then((res) => {
    uni.requestPayment({
      ...res.data,
      package: res.data?.dataPackage,
      success: (res) => {
        toast.show({
          msg: '支付成功',
          opened: () => {
            // uni.navigateBack()
            getOrderDetail()
            // emit('refuseOrder')
          },
        })
      },
      fail: () => {
        toast.show({
          msg: '支付失败',
          opened: () => {
            // uni.reLaunch({ url: '/pages/index/index' })
          },
        })
      },
    } as any)
  })
}

const onAgain = () => {
  // 再次预订
  goDetail()
}
const guestList = ref<any>([])

// 获取订单信息
const getOrderDetail = () => {
  GetOrderDetail({ orderId: query.orderId })
    .then((res) => {
      // console.log('zzzzzzzzzzzzzzz', res.code)
      if (res.code === 401) {
        return uni.reLaunch({ url: '/pages/login/index' })
      }
      orderDetail.value = res.data
      if (orderDetail?.value?.orderStatus === 'WAIT_PAY') {
        //
        calcStartTime(orderDetail.value.payExpireTime)
      }

      guestList.value = groupByRoomNo(orderDetail.value.guestList)

      // console.log('guest[0]?.lastName ', guestList.value)
    })
    .catch(() => {
      console.log('pppppppppppp')
    })
}
const onDownLoad = () => {
  downloadByUrl(orderDetail.value?.confirmation)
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
    groupedData[item.roomNo].push({
      firstName: item.firstName,
      lastName: item.lastName,
      phone: item.phone,
    })
  })

  return groupedData
}

// 计算倒计时开始时间
const calcStartTime = (timeStr: string) => {
  // // 检查日期字符串格式是否符合 iOS 支持的格式，如果不符合，则进行格式调整
  // const formattedDateTimeStr = time.match(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
  //   ? time.replace(' ', 'T')
  //   : time.replace(/-/g, '/')

  // const currentTime = Date.now() // 获取当前时间的时间戳
  // const targetDate = new Date(formattedDateTimeStr).getTime() // 获取目标时间的时间戳
  // const fifteenMinutesInMs = 59 * 60 * 1000

  // // 计算时间差
  // const timeDifference = currentTime - targetDate

  // // 如果时间差小于15分钟，则计算倒计时开始时间
  // countDownTime.value =
  //   timeDifference < fifteenMinutesInMs ? Math.max(fifteenMinutesInMs - timeDifference, 0) : 0

  // console.log('倒计时开始', countDownTime.value)

  // 检查日期字符串格式是否符合 ISO 8601 格式，如果不符合，则进行格式调整
  let formattedDateTimeStr
  if (timeStr.match(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)) {
    // 如果是 YYYY-MM-DD HH:MM:SS 格式，转换为 ISO 8601 格式
    formattedDateTimeStr = timeStr.replace(' ', 'T')
  } else {
    // 如果不是，尝试直接使用原字符串
    formattedDateTimeStr = timeStr
  }

  const currentTime = Date.now() // 获取当前时间的时间戳
  const targetDate = new Date(formattedDateTimeStr).getTime() // 获取目标时间的时间戳

  // 计算时间差
  const timeDifference = targetDate - currentTime
  countDownTime.value = timeDifference > 0 ? timeDifference : 0
}

onMounted(() => {
  getOrderDetail()
})
const onFinish = () => {
  getOrderDetail()
}

const toCopy = (copyVal: string) => {
  uni.setClipboardData({
    data: copyVal, // 要被复制的内容
    success: () => {
      // 复制成功的回调函数
      uni.showToast({
        // 提示
        title: '复制成功',
        icon: 'none',
      })
    },
  })
}
const hotelDetStore = useHotelDetStore()

const goDetail = () => {
  hotelDetStore.setHotelListItemDetails({})
  navigateTo('/pages-sub/hotel-details/index', { id: orderDetail.value?.hotelInfo?.id })
}
const callPhone = (phone: string) => {
  if (!phone) return
  uni.makePhoneCall({
    phoneNumber: phone,
  })
}

const openMap = (longitude: string, latitude: string, address?: string) => {
  if (!longitude || !latitude)
    return uni.showToast({
      // 提示
      title: '暂无经纬度信息，无法定位',
      icon: 'none',
    })
  openLocation(parseFloat(longitude), parseFloat(latitude), address)
}
</script>

<style lang="scss" scoped>
//
.custom-count-down {
  align-items: center;
  justify-content: center;

  width: 50rpx;
  height: 50rpx;
  padding: 2rpx 8rpx;
  font-size: 12px;
  color: #803b00;
  text-align: center;
  background-color: rgba(128, 59, 0, 0.2);
  border-radius: 4rpx;
}

.custom-count-down-colon {
  display: inline-block;
  margin: 0 4px;
  color: #803b00;
}
.btm-box {
  box-shadow: 0rpx -2rpx 20rpx 0rpx rgba(159, 159, 159, 0.1);
}
.dashed-line {
  width: 60rpx;
  height: 2rpx;
  border-top: 1px dashed #999a9f;
}
.dashed-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 96rpx;
  height: 36rpx;
  font-size: 22rpx;
  border: 2rpx solid #2f2f2f;
  border-radius: 167rpx 167rpx 167rpx 167rpx;
}
.qrm-border {
  position: relative;
  //   width: 690rpx;
  //   height: 117rpx;
  font-size: 32rpx;
  color: #2f2f2f;
  background: #ffffff;
  //   border: 2rpx solid;
  /* 设置渐变边框 */
  //   border-image: linear-gradient(
  //       135deg,
  //       rgba(255, 246.0000005364418, 122.00000032782555, 1),
  //       rgba(110.57522177696228, 255, 255, 1)
  //     )
  //     2 2;
  &::before {
    position: absolute;
    top: -2px;
    right: -2px;
    bottom: -2px;
    left: -2px;
    z-index: -1;
    content: '';
    background: linear-gradient(
      135deg,
      rgba(255, 246.0000005364418, 122.00000032782555, 1),
      rgba(110.57522177696228, 255, 255, 1)
    ); /* 渐变背景 */
    border-radius: inherit; /* 继承父元素的圆角 */
  }
}

:deep(.custom-popup) {
  padding-top: 24rpx !important;
  background: #f3f4f8 !important;
  border-top-left-radius: 24rpx !important;
  border-top-right-radius: 24rpx !important;
}
:deep(.wd-message-box__title) {
  // font-size: bold !important;
  font-weight: 700 !important;
}
:deep(.cancel-btn) {
  --wot-button-info-color: #767675 !important;
  --wot-button-info-plain-border-color: #c7c7c7;
  --wot-button-info-plain-normal-color: #767675;
}
</style>
