<!--
 * @Author: Czy
 * @Date: 2024-12-04 14:05:17
 * @FilePath: /luxury-travel/src/App.vue
 *  
-->
<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { getSubMessage } from '@/utils'

onLaunch(() => {
  console.log('App Launch')
})
onShow(() => {
  console.log('App Show')
  getSubMessage()
})
onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
/* stylelint-disable selector-type-no-unknown */
button::after {
  border: none;
}
@font-face {
  font-family: 'HarmonyOS_Sans_Regular';
  font-style: normal;
  font-weight: normal;
  src: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/HarmonyOS_Sans_Regular.ttf')
    format('truetype');
  //  src: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/ALIBABA_PUHUITI_2.0_55_REGULAR_55_REGULAR.TTF')
  // format('truetype');
}
@font-face {
  font-family: 'HarmonyOS_Sans_Medium';
  font-style: normal;
  font-weight: normal;
  src: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/HarmonyOS_Sans_Medium.ttf')
    format('truetype');
}
@font-face {
  font-family: 'HarmonyOS_Sans_Bold';
  font-style: normal;
  font-weight: normal;
  src: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/HarmonyOS_Sans_Bold.ttf')
    format('truetype');
}
page {
  font-family: 'PingFang SC', 'HarmonyOS_Sans_Regular', sans-serif;
  font-size: 28rpx;
  color: #2f2f2f; /* 直接设置字体颜色 */
  background-color: #f7f7f7;
}
swiper,
scroll-view {
  flex: 1;
  height: 100%;
  overflow: hidden;
}

image {
  width: 100%;
  height: 100%;
  vertical-align: middle;
}

// 单行省略，优先使用 unocss: text-ellipsis
.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// 两行省略
.ellipsis-2 {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

// 三行省略
.ellipsis-3 {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}
</style>
