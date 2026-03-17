import { defineStore } from 'pinia'
import { ref } from 'vue'

import {
  HotelImagesListDTO,
  HotelRatePlanListDTO,
  RoomDetail,
} from '@/service/hotel-details/hotel-details.d'
import { HotelListDTO } from '@/service/hotel-list/hotel-list.d'

export const useHotelDetStore = defineStore(
  'hotel-detail',
  () => {
    const hotelListItemDetails = ref<HotelListDTO>({}) // 酒店列表点击的单个详情
    // 酒店详情banner图列表
    const bannerImgList = ref<HotelImagesListDTO[]>([])
    const hotelRoomDetails = ref<HotelRatePlanListDTO>({}) // 顶层RP对像
    const hotelRpDetails = ref<RoomDetail>({}) // 选中的酒店详情RP
    const hotelPeopleNum = ref<number>(1) // 默认入住人数(几人/间)

    const setBannerImgList = (val: HotelImagesListDTO[]) => {
      bannerImgList.value = [...val]
    }
    const setHotelListItemDetails = (val: HotelListDTO) => {
      hotelListItemDetails.value = { ...val }
    }
    const setHotelRpDetails = (val: RoomDetail) => {
      hotelRpDetails.value = { ...val }
    }
    const setHotelRoomDetails = (val: HotelRatePlanListDTO) => {
      hotelRoomDetails.value = { ...val }
    }

    return {
      hotelListItemDetails,
      bannerImgList,
      hotelPeopleNum,
      hotelRpDetails,
      hotelRoomDetails,
      setBannerImgList,
      setHotelListItemDetails,
      setHotelRpDetails,
      setHotelRoomDetails,
    }
  },
  {
    persist: false,
  },
)
