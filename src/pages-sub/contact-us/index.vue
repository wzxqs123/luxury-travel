<!--
 * @Author: Czy
 * @Date: 2024-12-18 14:56:06
 * @FilePath: /luxury-travel/src/pages-sub/contact-us/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '嗨行奢旅',
  },
}
</route>

<template>
  <fly-navbar title="嗨行奢旅" returnButColorClass="text-[#000]" textColor="#000" />
  <view class="w-full h-[100vh] consultant-bac">
    <view class="consultant-qrcode-wrap">
      <image
        :show-menu-by-longpress="true"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/contact-qrcode.png"
        mode="scaleToFill"
        class="consultant-qrcode"
      />
    </view>
  </view>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.consultant-bac {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/consultant-bac.png')
    0 0 no-repeat;
  // background-color: #5bb4e8;
  // background-image: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/consultant-bac.png');
  // background-repeat: no-repeat;
  // background-position: center;
  // background-size: 750rpx 1624rpx;
  background-size: 100% 100%;
}
.consultant-qrcode-wrap {
  position: relative;
  top: 548rpx;
  left: 0;
  width: 100vw;
  text-align: center;
  .consultant-qrcode {
    width: 410rpx;
    height: 410rpx;
  }
}
</style>
