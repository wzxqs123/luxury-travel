/*
 * @Author: Czy
 * @Date: 2024-09-19 18:29:18
 * @FilePath: /luxury-travel/src/store/search.ts
 *
 */
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

import dayjs from 'dayjs'
import { ReverseGeocodingDTO } from '@/service/user/user.d'
import { useSysStore } from '@/store/sys'
import { ReverseGeocoding } from '@/service/user/user'
import { CitySelect } from '@/service/city-search/city-search'
import { EnumType } from '@/service/hotel-list/hotel-list.d'

/**
 * type 是 EnumType.NONE 时，表示没有选择，数据是空
 * type 是 EnumType.ADDRESS 时，表示当前选择的是地址，酒店搜索关键字选择CityInfo的address字段
 * type 是 EnumType.BRAND 时，表示当前选择的是品牌，酒店搜索关键字选择CityInfo的brands字段
 */
interface CityInfo {
  areaId: string
  areaName: string
  cityId: number
  cityName: string
  address?: string
  type: EnumType
  brands?: { id: number; name: string }[]
  lng?: number // 经度
  lat?: number // 纬度
}

export const useSearchStore = defineStore(
  'search',
  () => {
    const baseCityInfo = {
      areaId: '',
      areaName: '',
      cityId: 5739,
      cityName: '北京市',
      type: EnumType.NONE,
      address: '',
      lng: 116.40700084629,
      lat: 39.904599874118,
      brands: [],
    }
    // 定位信息
    const cityInfo = ref<CityInfo>(baseCityInfo)

    // 定位信息
    const locationData = ref<ReverseGeocodingDTO>({
      name: '北京',
    })

    const resetCityInfo = () => {
      cityInfo.value = baseCityInfo
    }

    const hotelDateRange = ref({
      arrivalDate: dayjs().format('YYYY-MM-DD'),
      departureDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
    })
    const setHotelDateRange = (val: { arrivalDate: string; departureDate: string }) => {
      Object.assign(hotelDateRange.value, val)
    }

    const getFuzzyLocation = (onlyReturn?: boolean) => {
      return new Promise<{ cityId: number; cityName: string }>((resolve) => {
        uni.getFuzzyLocation({
          type: 'wgs84',
          success: (res) => {
            // const amapKey = '8954b00d470c027251aeb0d7c58db47a' // 替换为你的高德地图API Key
            // const url = `https://restapi.amap.com/v3/geocode/regeo?key=${amapKey}&location=${res.longitude},${res.latitude}`

            ReverseGeocoding({ latitude: res.latitude, longitude: res.longitude }).then((res) => {
              console.log('逆地址解析', res)

              CitySelect({ name: removeCitySuffix(res.data.city) }).then((addressRes) => {
                const addressInfo = addressRes.data.list || []
                if (addressInfo.length > 0) {
                  if (!onlyReturn) {
                    cityInfo.value.cityId = addressInfo[0].id
                    cityInfo.value.cityName = addressInfo[0].name
                  }
                  resolve({
                    cityId: addressInfo[0].id,
                    cityName: addressInfo[0].name,
                  })
                }
              })
            })
          },
          fail: (err) => {
            console.error('获取位置失败：', err)
            uni.showToast({
              icon: 'none',
              title: `获取定位失败,请打开手机定位权限`,
            })
          },
        })
      })
    }

    const fetchUserLocation = (onlyReturn?: boolean) => {
      // 检查授权状态

      return new Promise<{ cityId: number; cityName: string }>((resolve, reject) => {
        uni.getSetting({
          success: (res) => {
            if (!res.authSetting['scope.userFuzzyLocation']) {
              // 未授权，请求授权
              uni.authorize({
                scope: 'scope.userFuzzyLocation',
                success: (res) => {
                  // 授权成功，获取位置
                  getFuzzyLocation(onlyReturn).then((res) => {
                    resolve(res)
                  })
                },
                fail: () => {
                  // 打开授权弹窗
                  useSysStore().authorizationPopup = true
                  reject(new Error('用户拒绝授权'))
                },
              })
            } else {
              // 已授权，直接获取位置
              // console.log('3333')
              getFuzzyLocation(onlyReturn).then((res) => {
                resolve(res)
              })
            }
          },
          fail: (err) => {
            console.log('err', err)
            reject(new Error('获取设置失败'))
          },
        })
      })
    }
    const removeCitySuffix = (cityName: string) => {
      // 检查城市名中是否包含“市”字
      if (cityName && cityName.includes('市')) {
        // 去掉“市”字
        return cityName.replace('市', '')
      }
      // 如果不包含“市”字，直接返回原城市名
      return cityName
    }
    watch(
      () => cityInfo.value.cityName,
      () => {
        cityInfo.value.type = EnumType.NONE
        cityInfo.value.brands = []
        cityInfo.value.address = ''
      },
    )

    return {
      hotelDateRange,
      setHotelDateRange,
      cityInfo,
      resetCityInfo,
      fetchUserLocation,
      getFuzzyLocation,
      locationData,
    }
  },
  {
    persist: false,
  },
)
