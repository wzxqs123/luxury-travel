<template>
  <view
    class="border-1 border-solid border-[#767675] rounded-[24rpx] py-[28rpx] px-[30rpx] mb-[20rpx]"
  >
    <view class="flex items-center justify-between" @click="handleClick">
      <view class="flex items-baseline">
        <view class="text-[30rpx] leading-[45rpx] hm-bold-2">信用卡担保</view>
        <view
          class="text-[22rpx] leading-[33rpx] text-[#999A9F] ml-[10rpx]"
          v-if="props.payType === '1'"
        >
          酒店支持以下信用卡
        </view>
      </view>
      <view
        class="border-1 border-solid border-[#999A9F] rounded-full w-[28rpx] h-[28rpx] shrink-0"
        v-if="props.payType !== '1'"
      ></view>
      <wd-img
        v-else
        width="28rpx"
        height="28rpx"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/drop-down-tick.png"
        mode="aspectFit"
        custom-class="shrink-0"
      />
    </view>
    <view v-if="payType === '1'" class="mt-[25rpx]">
      <view
        class="grid grid-cols-3 justify-items-center gap-x-[50rpx] gap-y-[20rpx] bg-[#FAFAFA] rounded-[12rpx] py-[10rpx] px-[20rpx] mb-[14rpx]"
      >
        <view class="w-[130rpx] h-[75rpx] rounded-[8rpx] relative">
          <wd-img
            width="28rpx"
            height="28rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/drop-down-tick.png"
            mode="aspectFit"
            custom-class="!absolute right-0 bottom-0 translate-y-1/3 translate-x-1/2 !z-9"
            v-if="currentCar === '1'"
          />
          <wd-img
            width="130rpx"
            height="75rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/master.png"
            mode="aspectFill"
            custom-class="rounded-[8rpx]"
          />
        </view>
        <view class="w-[130rpx] h-[75rpx] rounded-[8rpx] relative">
          <wd-img
            width="28rpx"
            height="28rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/drop-down-tick.png"
            mode="aspectFit"
            custom-class="!absolute right-0 bottom-0 translate-y-1/3 translate-x-1/2 !z-9"
            v-if="currentCar === '2'"
          />
          <wd-img
            width="130rpx"
            height="75rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/visa.png"
            mode="aspectFill"
            custom-class="rounded-[8rpx]"
          />
        </view>
        <view class="w-[130rpx] h-[75rpx] rounded-[8rpx] relative">
          <wd-img
            width="28rpx"
            height="28rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/drop-down-tick.png"
            mode="aspectFit"
            custom-class="!absolute right-0 bottom-0 translate-y-1/3 translate-x-1/2 !z-9"
            v-if="currentCar === '3'"
          />
          <wd-img
            width="130rpx"
            height="75rpx"
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/express.png"
            mode="aspectFill"
            custom-class="rounded-[8rpx]"
          />
        </view>
      </view>
      <view>
        <wd-form ref="form" :model="model">
          <wd-input
            label="卡号"
            label-width="110rpx"
            :maxlength="16"
            prop="creditCardNo"
            v-model="model.creditCardNo"
            placeholder="请输入卡号"
            @blur="handleBlur(`creditCardNo`)"
            :rules="[{ required: false, validator: validatorCard }]"
            custom-class="!px-0"
            :custom-input-class="modelIsError.creditCardNo ? '!bg-[rgba(255,66,34,0.1)]' : ''"
            custom-label-class="is-required"
            placeholderClass="!text-[#999A9F]"
          />
          <view class="border-x-0 border-b-0 border-t-[2rpx] border-solid border-[#F3F4F8]"></view>
          <wd-datetime-picker
            label-width="130rpx"
            type="year-month"
            prop="creditCardExpirationDate"
            v-model="model.creditCardExpirationDate"
            label="有效期"
            placeholder="年/月"
            :rules="[{ required: false, validator: validatorCardDate }]"
            @confirm="handleBlur(`creditCardExpirationDate`)"
            custom-cell-class="!px-0"
            :custom-value-class="
              modelIsError.creditCardExpirationDate ? '!bg-[rgba(255,66,34,0.1)]' : ''
            "
            custom-label-class="is-required"
          />
        </wd-form>
      </view>
      <view class="border-x-0 border-b-0 border-t-[2rpx] border-solid border-[#F3F4F8]"></view>
      <view class="text-[#999A9F] text-[22rpx] leading-[40rpx] mt-[20rpx]">
        <view>
          1.信用卡信息以
          <text class="text-[#FF4222]">加密直接</text>
          提交酒店，酒店进行预授权或扣除房费，嗨行奢旅不储存信用卡信息。
        </view>
        <view>
          2.如需
          <text class="text-[#FF4222]">发票</text>
          ，在入住完成后请向酒店索取。
        </view>
        <view>
          3.如持有该酒店
          <text class="text-[#FF4222]">会员卡</text>
          ，在入住完成后请出示给酒店。
        </view>
        <view>
          4.预订该房间表示您同意
          <text class="text-[#FF4222]">取消政策</text>
          。
        </view>
        <view>5.酒店可能会要求提前预付锁房，如不预付订单会取消。</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'

const props = defineProps<{
  payType: string
}>()

const emit = defineEmits<{
  (e: 'click', value: string): void
}>()

const model = reactive<{
  creditCardNo: string
  creditCardExpirationDate: string
}>({
  creditCardNo: '',
  creditCardExpirationDate: '',
})
const modelIsError = ref<{
  creditCardNo: boolean
  creditCardExpirationDate: boolean
}>({
  creditCardNo: false,
  creditCardExpirationDate: false,
})

const currentCar = ref('') // 1:万事达, 2:visa, 3.美国运通

const form = ref()

const handleBlur = (prop: string) => {
  form.value!.validate(prop)
}

const validatorCard = (val: string) => {
  if (!val) {
    modelIsError.value.creditCardNo = true
    return Promise.reject(new Error('请输入卡号'))
  }
  if (/^5[1-5]\d{14}$/.test(val)) {
    currentCar.value = '1'
    modelIsError.value.creditCardNo = false
    return Promise.resolve()
  }
  if (/^4\d{15}$/.test(val)) {
    currentCar.value = '2'
    modelIsError.value.creditCardNo = false
    return Promise.resolve()
  }
  if (/^(34|37)\d{13}$/.test(val)) {
    currentCar.value = '3'
    modelIsError.value.creditCardNo = false
    return Promise.resolve()
  }
  modelIsError.value.creditCardNo = true
  return Promise.reject(new Error('不支持该信用卡'))
}
const validatorCardDate = (val: string) => {
  if (!val) {
    modelIsError.value.creditCardExpirationDate = true
    return Promise.reject(new Error('请选择有效期'))
  }
  modelIsError.value.creditCardExpirationDate = false
  return Promise.resolve()
}

const handleClick = () => {
  emit('click', '1')
}

const handleSubmit = () => {
  return new Promise((resolve, reject) => {
    form.value
      .validate()
      .then(({ valid, errors }) => {
        if (valid) {
          resolve({
            ...model,
            creditCardExpirationDate: dayjs(model.creditCardExpirationDate).format('YYYY-MM'),
          })
        } else {
          resolve(false)
        }
      })
      .catch((error) => {
        reject(error)
      })
  })
}

defineExpose({
  handleSubmit,
})
</script>
<script lang="ts">
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>
<style scoped lang="scss">
:deep(.wd-picker__placeholder) {
  color: #999a9f;
}
</style>
