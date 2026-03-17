<template>
  <view v-show="cityHistory.length > 0" class="px-[30rpx] mb-[22rpx]">
    <view class="py-[24rpx] flex justify-between items-center box-border">
      <text class="text-[#9e9e9e] text-[28rpx] leading-[39rpx]">历史搜索</text>
      <image
        class="w-[32rpx] h-[32rpx]"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/delete-bin-line.png"
        mode="scaleToFill"
        @click="handleDelete"
      />
    </view>
    <view class="max-h-[206rpx] overflow-hidden">
      <view
        v-for="item in cityHistory"
        :key="item"
        class="history-city-item"
        @click="handleClick(item)"
      >
        {{ item }}
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
const emit = defineEmits<{
  (e: 'select', value: string): void
}>()

const props = defineProps<{
  storageKey: string
}>()

const cityHistory = ref<string[]>([])

watch(
  () => props.storageKey,
  (value) => {
    console.log(value)
    if (value) {
      cityHistory.value = uni.getStorageSync(value) || []
    }
  },
  {
    immediate: true,
  },
)

const handleDelete = () => {
  uni.removeStorageSync(props.storageKey)
  cityHistory.value = uni.getStorageSync(props.storageKey) || []
}

const handleClick = (item) => {
  emit('select', item)
}
</script>

<style lang="scss" scoped>
.history-city-item {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10rpx 16rpx;
  margin-right: 18rpx;
  margin-bottom: 24rpx;
  font-size: 26rpx;
  line-height: 28rpx;
  color: #767675;
  background-color: #f3f4f8;
  border-radius: 10rpx;
}
</style>
