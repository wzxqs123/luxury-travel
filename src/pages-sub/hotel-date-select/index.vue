<!--
 * @Author: Czy
 * @Date: 2024-10-18 17:55:51
 * @FilePath: /luxury-travel/src/pages-sub/hotel-date-select/index.vue
 *  
-->
<route lang="json5" type="page">
{
  style: { navigationBarTitleText: '日期选择' },
}
</route>

<template>
  <wd-calendar-view
    :show-panel-title="false"
    type="daterange"
    allow-same-day
    :min-date="dayjs().valueOf()"
    :formatter="formatter"
    v-model="calendarValue"
    @change="handleChange"
    :max-range="90"
  />
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { useSearchStore } from '@/store'
// import { GetHotelDetail } from '@/service/hotel/hotel'
const { setHotelDateRange } = useSearchStore()
const query = defineProps<{
  hotelId?: string
}>()
const calendarValue = ref([])
const priceDateList = ref([])
const formatter = ref()
function handleChange({ value }) {
  console.log(value)

  if (value[1]) {
    if (dayjs(value[0]).isSame(dayjs(value[1]), 'day')) {
      return uni.showToast({
        icon: 'none',
        title: '不可选择同一日期',
      })
    }
    setHotelDateRange({
      arrivalDate: dayjs(value[0]).format('YYYY-MM-DD'),
      departureDate: dayjs(value[1]).format('YYYY-MM-DD'),
    })
    uni.navigateBack()
  }
}

// watch(
//   () => calendarValue.value[0],
//   (newVal, oldVal) => {
//     // 当第一个元素变化时，这个回调函数会被调用
//     if (newVal !== oldVal) {
//       console.log(
//         `第一个元素从 ${dayjs(oldVal).format('YYYY-MM-DD')} 变化到 ${dayjs(newVal).format('YYYY-MM-DD')}`,
//       )
//     }
//   },
//   {
//     deep: true,
//   },
// )

onLoad(() => {
  // const { hotelDateRange } = useSearchStore()
  // const { arrivalDate, departureDate } = hotelDateRange || {}
  // calendarValue.value = [dayjs(arrivalDate).valueOf(), dayjs(departureDate).valueOf()]
})
</script>

<style lang="scss" scoped>
:deep(.wd-calendar-view) {
  height: 100vh;
  .wd-month-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
}
</style>
