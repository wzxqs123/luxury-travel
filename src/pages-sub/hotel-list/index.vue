<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '酒店列表',
  },
}
</route>

<template>
  <view class="min-h-[100vh] bg-[#fff]">
    <z-paging
      ref="pagingRef"
      v-model="dataList"
      @query="
        (pageNum, pageSize) => {
          queryList(pageNum, pageSize)
        }
      "
      safe-area-inset-bottom
      class="bg-[#fff]"
      auto-hide-empty-view-when-loading
      :auto-hide-loading-after-first-loaded="false"
    >
      <!-- z-paging默认铺满全屏，此时页面所有view都应放在z-paging标签内，否则会被盖住 -->
      <!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
      <template #top>
        <view class="box-border w-full px-[30rpx] py-[7rpx] bg-[#fff]">
          <view
            class="box-border flex items-center w-full h-[82rpx] px-[20rpx] bg-[#F3F4F8] rounded-[24rpx]"
          >
            <view
              class="box-border flex justify-center items-center w-[120rpx] h-full"
              @click="goAddress"
            >
              <view
                class="pos-relative pr-[18rpx] py-[5rpx] text-[#2F2F2F] text-[28rpx] lh-[40rpx] truncate"
              >
                <text class="hm-medium-500">{{ useSearchStore().cityInfo.cityName }}</text>
                <!-- 图标 -->
                <view class="pos-absolute right-0 bottom-0 w-[14rpx] h-[14rpx] r-b-icon"></view>
              </view>
            </view>
            <!-- 竖线 -->
            <view class="w-[2rpx] h-[36rpx] bg-[#C7C7C7]"></view>

            <!-- 日历 -->
            <hotel-calendar-cell type="col" @handleDateConfirm="handleDateConfirm" />

            <!-- 竖线 -->
            <view class="w-[2rpx] h-[36rpx] bg-[#C7C7C7]"></view>
            <view class="flex items-center ml-[35rpx]" @click="goSearch">
              <image
                src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/color-search.png"
                mode="aspectFit"
                class="w-[34rpx] h-[34rpx] mr-[16rpx]"
              />
              <view class="w-[275rpx] lh-[40rpx] text-[28rpx] text-[#999A9F] truncate">
                {{ searchKeyword || '酒店/关键词/品牌' }}
              </view>
            </view>
          </view>
        </view>

        <view
          :class="[
            { 'menu-one-color': dictMenuTit !== '营销盛惠' },
            { 'menu-two-color': priceSortTit !== '价格排序' },
          ]"
        >
          <wd-drop-menu>
            <!-- <image
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/drop-down-arrow.png"
          mode="aspectFit"
          class="pos-absolute top-0 bottom-0 m-auto left-[245rpx] w-[19rpx] h-[14rpx]"
        /> -->
            <wd-drop-menu-item
              :title="dictMenuTit"
              icon="caret-down-small"
              icon-size="20"
              ref="marketingRef"
              @open="openDictMenu"
            >
              <view
                class="overflow-hidden pos-relative px-[30rpx] pb-[128rpx] rounded-b-[24rpx] border-t border-solid border-t-[#F3F4F8] border-b-none border-x-none"
              >
                <view
                  v-for="dictItem in dictList"
                  :key="dictItem"
                  class="flex justify-between items-center h-[90rpx] border-t border-solid border-t-[#F3F4F8] border-b-none border-x-none first:border-t-none"
                  :class="initDictItemSel.includes(dictItem) ? 'font-bold' : ''"
                  @tap="tapDict(dictItem)"
                >
                  <text class="max-w-[560rpx] text-[26rpx] text-[#2F2F2F] truncate">
                    {{ dictItem }}
                  </text>
                  <image
                    v-if="initDictItemSel.includes(dictItem)"
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/drop-down-tick.png"
                    mode="aspectFit"
                    class="w-[28rpx] h-[28rpx]"
                  />
                </view>

                <view
                  class="pos-absolute bottom-0 left-0 box-border flex justify-between items-center w-full h-[128rpx] px-[30rpx] footer-box"
                >
                  <wd-button
                    size="small"
                    plain
                    :hairline="false"
                    custom-class="!w-[330rpx] !h-[88rpx] !lh-[88rpx] !mx-0 !text-[#767675] !text-[32rpx] !border-[#C7C7C7] !font-bold"
                    @tap="tapReset"
                  >
                    重置
                  </wd-button>
                  <wd-button
                    size="small"
                    :hairline="false"
                    custom-class="!w-[330rpx] !h-[88rpx] !lh-[88rpx] !mx-0 !text-[#2F2F2F] !bg-[#FFD832] !text-[32rpx] !font-bold"
                    @tap="tapConfirm"
                  >
                    查看
                  </wd-button>
                </view>
              </view>
            </wd-drop-menu-item>
            <wd-drop-menu-item
              :title="priceSortTit"
              icon="caret-down-small"
              icon-size="20"
              ref="sortRef"
              @open="openPriceSort"
            >
              <view
                class="overflow-hidden pos-relative px-[30rpx] pb-[128rpx] rounded-b-[24rpx] border-t border-solid border-t-[#F3F4F8] border-b-none border-x-none"
              >
                <view
                  v-for="priceSortItem in priceSortList"
                  :key="priceSortItem.value"
                  class="flex justify-between items-center h-[90rpx] border-t border-solid border-t-[#F3F4F8] border-b-none border-x-none first:border-t-none"
                  @tap="tapPriceSort(priceSortItem.value, priceSortItem.name)"
                >
                  <text class="max-w-[560rpx] text-[26rpx] text-[#2F2F2F] truncate">
                    {{ priceSortItem.name }}
                  </text>
                  <image
                    v-if="priceSortItem.value === initPriceSortItemSel"
                    src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/drop-down-tick.png"
                    mode="aspectFit"
                    class="w-[28rpx] h-[28rpx]"
                  />
                </view>

                <view
                  class="pos-absolute bottom-0 left-0 box-border flex justify-between items-center w-full h-[128rpx] px-[30rpx] footer-box"
                >
                  <wd-button
                    size="small"
                    :hairline="false"
                    custom-class="!w-full !h-[88rpx] !lh-[88rpx] !mx-0 !text-[#2F2F2F] !bg-[#FFD832] !text-[32rpx] !font-bold"
                    @tap="confirmPriceSort"
                  >
                    确认
                  </wd-button>
                </view>
              </view>
            </wd-drop-menu-item>
          </wd-drop-menu>
        </view>
      </template>

      <template #loading>
        <view class="h-full flex items-center justify-center">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/pay-loading.gif"
            mode="scaleToFill"
            class="w-[100rpx] h-[100rpx]"
          />
        </view>
      </template>

      <template #refresher>
        <Refresher></Refresher>
      </template>
      <view class="px-[30rpx] pt-[20rpx] bg-[#fff]">
        <!-- <view
          v-if="showLoading"
          class="w-[full] pt-[20vh] flex-col flex items-center justify-center"
        >
          <wd-loading />
          <view class="text-center text-[#999999] text-[24rpx] mt-[20rpx]">加载中...</view>
        </view> -->

        <HotelItem
          v-for="(item, index) in dataList"
          :key="index"
          :hotelItem="item"
          :priceLoading="priceLoading"
        ></HotelItem>
      </view>

      <template #empty>
        <view class="mt-[-450rpx]">
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/hotel-list-empty.png"
            mode="aspectFit"
            class="w-[280rpx] h-[280rpx]"
          />
          <view class="text-[32rpx] lh-[45rpx] text-[#999A9F] font-bold text-center mt-[70rpx]">
            暂无符合条件内容的酒店
          </view>
        </view>
      </template>

      <template #loadingMoreLoading>
        <LoadingMoreLoading></LoadingMoreLoading>
      </template>
    </z-paging>
  </view>
</template>

<script lang="ts" setup>
import { promotionDictList, hotelList, hotelLowestPrice } from '@/service/hotel-list/hotel-list'
import { HotelListDTO, EnumType } from '@/service/hotel-list/hotel-list.d'
import HotelItem from './components/hotel-item/index.vue'
import { useSearchStore, useUserStore, useHotelDetStore } from '@/store'
import dayjs from 'dayjs'
import { navigateTo } from '@/utils/navigateTo'
import Refresher from '@/components/refresher/index.vue'
import LoadingMoreLoading from '@/components/loading-more-loading/index.vue'

const userStore = useUserStore()
const hotelDetStore = useHotelDetStore()
const isLogined = userStore?.isLogined
const dictMenuTit = ref('营销盛惠')
const marketingRef = ref()
const sortRef = ref()
const dictList = ref<string[]>([])
const dictItemSel = ref<string[]>([])
const initDictItemSel = ref<string[]>([]) // 展开菜单时初始化选中的列表

const priceSortTit = ref('价格排序')
const priceSortList = ref([
  {
    name: '按低价优先排序',
    value: 'price_asc',
  },
  {
    name: '按高价优先排序',
    value: 'price_desc',
  },
])
const priceSortItemSel = ref('')
const priceSortItemSelName = ref('')
const initPriceSortItemSel = ref('')

const pagingRef = ref(null)
const dataList = ref<HotelListDTO[]>([])
const showLoading = ref(false)
const priceLoading = ref(false)

const searchKeyword = computed(() => {
  if (useSearchStore().cityInfo.type === EnumType.BRAND) {
    return useSearchStore()
      .cityInfo.brands.map((item) => item.name)
      .join(',')
  }
  if (useSearchStore().cityInfo.type === EnumType.ADDRESS) {
    return useSearchStore().cityInfo.address
  }
  return ''
})

// 获取促销字典列表
const promotionDict = () => {
  promotionDictList().then((res) => {
    dictList.value = ['全部', ...res.rows]
  })
}
const tapDict = (dictItem: string) => {
  const index = initDictItemSel.value.indexOf(dictItem)
  const isAll = dictItem === '全部'
  // 勾选的子项是全部的详情下的操作
  if (isAll && index !== -1) {
    initDictItemSel.value = []
    return
  } else if (isAll && index === -1) {
    initDictItemSel.value = [...dictList.value]
    return
  }
  // 否则，判断是否已经存在，存在就删除，不存在就添加
  if (index === -1) {
    initDictItemSel.value.push(dictItem)
  } else {
    initDictItemSel.value.splice(index, 1)
  }
  // 全部选中时，全部取消
  if (
    initDictItemSel.value.length === dictList.value.length - 1 &&
    !initDictItemSel.value.includes('全部')
  ) {
    initDictItemSel.value = [...dictList.value]
  } else {
    initDictItemSel.value = initDictItemSel.value.filter((item) => item !== '全部')
  }
}
const tapReset = () => {
  initDictItemSel.value = []
}
const tapConfirm = () => {
  dictItemSel.value = initDictItemSel.value
  if (dictItemSel.value.length === 0 || dictItemSel.value.length === dictList.value.length) {
    dictMenuTit.value = '营销盛惠'
  } else {
    dictMenuTit.value = dictItemSel.value.join(' ')
  }
  handleClose()
  pagingRef?.value?.reload()
}
const openDictMenu = () => {
  initDictItemSel.value = [...dictItemSel.value]
}

const tapPriceSort = (value: string, name: string) => {
  if (initPriceSortItemSel.value === value) {
    initPriceSortItemSel.value = ''
    priceSortItemSelName.value = '价格排序'
  } else {
    initPriceSortItemSel.value = value
    priceSortItemSelName.value = name
  }
}
// 确认价格排序
const confirmPriceSort = () => {
  handleClose()
  if (isLogined) {
    priceSortItemSel.value = initPriceSortItemSel.value
    priceSortTit.value = priceSortItemSelName.value
    // 将对已有数据进行价格排序
    if (priceSortItemSel.value === 'price_asc') {
      dataList.value.sort((a, b) => {
        // 如果 a 是 undefined，返回 1 表示 a 应该排在 b 之后
        if (a.hotelPrice?.minPrice === undefined) return 1

        // 如果 b 是 undefined，返回 -1 表示 b 应该排在 a 之后
        if (b.hotelPrice?.minPrice === undefined) return -1

        return a.hotelPrice?.minPrice - b.hotelPrice?.minPrice
      })
    } else {
      dataList.value.sort((a, b) => (b.hotelPrice?.minPrice ?? 0) - (a.hotelPrice?.minPrice ?? 0))
    }
  } else {
    uni.navigateTo({ url: '/pages/login/index' })
  }
}
const openPriceSort = () => {
  initPriceSortItemSel.value = JSON.parse(JSON.stringify(priceSortItemSel.value))
  priceSortItemSelName.value = JSON.parse(JSON.stringify(priceSortTit.value))
}

const handleClose = () => {
  marketingRef.value.close()
  sortRef.value.close()
}

const handlingTags = (promotions: any[]) => {
  const newObj = {
    enjoyAfter: [],
    enjoyCustomized: [],
  }
  promotions.forEach((item) => {
    if (item.type === 1) {
      newObj.enjoyCustomized.push(promotionsTagName(item?.name))
    } else if (item.type === 2) {
      newObj.enjoyAfter.push(promotionsTagName(item?.name))
    }
  })
  return newObj
}
const promotionsTagName = (name: string) => {
  const parts = name.split('（')
  return parts[0].trim()
}

// 分页请求数据
const queryList = (pageNum, pageSize) => {
  showLoading.value = true

  let promotionTags = ''
  if (dictItemSel.value.length === 0 || dictItemSel.value.length === dictList.value.length) {
    promotionTags = ''
  } else {
    promotionTags = dictItemSel.value.join(',')
  }
  let brandId: string | undefined
  let landmark: string | undefined
  if (useSearchStore().cityInfo.type === EnumType.BRAND) {
    // 品牌
    brandId = useSearchStore()
      .cityInfo.brands.map((item) => item.id)
      .join(',')
  }
  if (useSearchStore().cityInfo.type === EnumType.ADDRESS) {
    // 地址
    landmark = useSearchStore().cityInfo.lng + '_' + useSearchStore().cityInfo.lat
  }
  hotelList({
    page: pageNum,
    cityId: useSearchStore().cityInfo.cityId + '',
    startDate: useSearchStore().hotelDateRange.arrivalDate,
    endDate: useSearchStore().hotelDateRange.departureDate,
    days: dayjs(useSearchStore().hotelDateRange.departureDate).diff(
      dayjs(useSearchStore().hotelDateRange.arrivalDate),
      'day',
    ),
    num: hotelDetStore.hotelPeopleNum,
    promotionTags,
    brandId,
    landmark,
  })
    .then((res) => {
      // 将请求结果通过complete传给z-paging处理，同时也代表请求结束，这一行必须调用
      // eslint-disable-next-line array-callback-return
      res.rows.map((item) => {
        item.enjoyAfter = handlingTags(item.promotions).enjoyAfter || [] // 确认后享
        item.enjoyCustomized = handlingTags(item.promotions).enjoyCustomized || [] // 订立享
      })

      pagingRef.value.complete(res.rows)

      if (isLogined) {
        priceLoading.value = true
        hotelLowestPrice({
          brandCodes: res.rows.map((item) => item.brand.code).join(','),
          hotelIds: res.rows.map((item) => item.id).join(','),
          startDate: useSearchStore().hotelDateRange.arrivalDate,
          endDate: useSearchStore().hotelDateRange.departureDate,
          num: hotelDetStore.hotelPeopleNum + '',
        })
          .then((resPrice) => {
            const ids = resPrice.rows.map((item) => item.id)
            dataList.value.forEach((dataItem) => {
              const dataListIndex = ids.indexOf(dataItem.id)
              dataItem.loadPrice = true
              if (dataListIndex !== -1) {
                dataItem.hotelPrice = resPrice.rows[dataListIndex]
              }
            })
          })
          .finally(() => {
            priceLoading.value = false
          })
      }
    })
    .catch(() => {
      // 如果请求失败写paging.value.complete(false);
      // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
      // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
      pagingRef.value.complete(false)
      uni.$emit('z-paging-error-emit')
    })
    .finally(() => {
      showLoading.value = false
    })
}
const handleDateConfirm = () => {
  pagingRef?.value?.reload()
}
// 跳转城市选择页
const goAddress = () => {
  navigateTo('/pages/location-select/index')
}
const goSearch = () => {
  navigateTo('/pages-sub/search/index')
}
watch([() => useSearchStore().cityInfo.cityName, searchKeyword], () => {
  pagingRef?.value?.reload()
})
onLoad(() => {
  promotionDict()
})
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
.r-b-icon {
  background: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/arrow-right-bottom.png')
    0 0 no-repeat;
  background-size: contain;
}
:deep(.wd-drop-menu__item) {
  .wd-drop-menu__item-title {
    .wd-drop-menu__item-title-text {
      max-width: 180rpx;
      color: #999a9f;
    }
    .wd-drop-menu__arrow {
      color: #767675;
      transform: scale(1) !important;
    }
  }
  &.is-active {
    .wd-drop-menu__item-title {
      .wd-drop-menu__item-title-text {
        font-weight: bold;
        color: #803b00;
      }
      .wd-drop-menu__arrow {
        color: #803b00;
        transform: scale(1) !important;
      }
      &::after {
        opacity: 0 !important;
      }
    }
  }
}
:deep(.wd-popup-wrapper) {
  .wd-popup {
    border-bottom-right-radius: 24rpx;
    border-bottom-left-radius: 24rpx;
  }
}
.footer-box {
  box-shadow: 0rpx -2rpx 20rpx 0rpx rgba(159, 159, 159, 0.1);
}
.menu-one-color {
  :deep(.wd-drop-menu__item) {
    &:nth-child(1) {
      .wd-drop-menu__item-title {
        .wd-drop-menu__item-title-text {
          color: #803b00;
        }
        .wd-drop-menu__arrow {
          color: #803b00;
          transform: scale(1) !important;
        }
      }
    }
  }
}
.menu-two-color {
  :deep(.wd-drop-menu__item) {
    &:nth-child(2) {
      .wd-drop-menu__item-title {
        .wd-drop-menu__item-title-text {
          color: #803b00;
        }
        .wd-drop-menu__arrow {
          color: #803b00;
          transform: scale(1) !important;
        }
      }
    }
  }
}
</style>
