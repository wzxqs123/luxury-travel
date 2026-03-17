/*
 * @Author: Czy
 * @Date: 2024-12-11 11:54:53
 * @FilePath: /luxury-travel/src/service/hotel-details/hotel-details.ts
 *
 */
import { http } from '@/utils/http'
import {
  HotelDetailsQuery,
  HotelDetailsDTO,
  HotelPicTextDetailsDTO,
  HotelImagesListDTO,
  HotelRpQuery,
  HotelRatePlanListDTO,
} from './hotel-details.d'

// 酒店详情
export const hotelDetails = (params: HotelDetailsQuery) => {
  return http.post<Result<HotelDetailsDTO>>(`/yx/query/hotel`, params)
}

// 酒店详情-图文详情
export const hotelPicTextDetails = (params: { hotelId: string }) => {
  return http.post<Result<HotelPicTextDetailsDTO>>(`/yx/query/hotel/detail`, params)
}

// 酒店图片列表
export const hotelImagesList = (params: { id: string }) => {
  return http.post<PageResult<HotelImagesListDTO>>(`/yx/query/hotel/images`, params)
}

// 房型列表
export const hotelRpList = (params: HotelRpQuery) => {
  return http.post<PageResult<HotelRatePlanListDTO>>(`/yx/query/hotel/rate/plan/list`, params)
}
