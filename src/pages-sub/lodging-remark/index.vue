<!--
 * @Author: Czy
 * @Date: 2024-12-24 09:58:42
 * @FilePath: /luxury-travel/src/pages-sub/lodging-remark/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '住宿备注',
  },
}
</route>

<template>
  <view class="pt-[53rpx] px-[30rpx] h-[100vh] bg-[#fff] box-border">
    <wd-form ref="form" :model="model">
      <wd-textarea
        custom-class="custom-textarea"
        v-model="model.remark"
        placeholder="您可备注入住环境、服务等要求"
        :maxlength="100"
        show-word-limit
      />
    </wd-form>
  </view>
  <view class="p-[30rpx] fixed bottom-0 left-0 right-0 box-border custom-btn">
    <wd-button block size="large" @click="handleSubmit">确定</wd-button>
    <wd-gap safe-area-bottom height="0"></wd-gap>
  </view>
</template>

<script lang="ts" setup>
import { useOrderStore } from '@/store/order'

const model = reactive<{
  remark: string
}>({
  remark: '',
})

const form = ref()

const handleSubmit = () => {
  if (model.remark) {
    // 调用接口
    useOrderStore().orderMarker = model.remark
  }
  setTimeout(() => {
    uni.navigateBack()
  }, 500)
}

onShow(() => {
  model.remark = useOrderStore().orderMarker
})
</script>

<style lang="scss" scoped>
:deep(.custom-textarea) {
  padding: 0 30rpx;
  background-color: #f3f4f8 !important;
  border-radius: 24rpx !important;
  .wd-textarea__value {
    background-color: #f3f4f8 !important;
  }
  .wd-textarea__count {
    color: #c7c7c7 !important;
    background-color: #f3f4f8 !important;
    .wd-textarea__count-current {
      color: #c7c7c7 !important;
    }
  }
  .wd-textarea__inner {
    font-size: 30rpx;
    line-height: 42rpx;
    color: #2f2f2f;
    background-color: #f3f4f8;
  }
}
.custom-btn {
  box-shadow: 0rpx -2rpx 20rpx 0rpx rgba(159, 159, 159, 0.16);
}
</style>
