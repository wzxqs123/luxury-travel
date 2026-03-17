import { http } from '@/utils/http'
import {
  HotelListQuery,
  HotelListDTO,
  HotelLowestPriceQuery,
  HotelLowestPriceDTO,
  HotelOtaDTO,
  HotelBrandDTO,
  HotelBrandMapPoiDTO,
  HotelBrandListDTO,
} from './hotel-list.d'

// 促销字典列表
export const promotionDictList = () => {
  return http.get<PageResult<string>>(`/yx/query/promotions/select`, {})
}

// 酒店列表
export const hotelList = (params: Partial<HotelListQuery>) => {
  return http.post<PageResult<HotelListDTO>>(`/yx/query/index/search`, params)
}

// 酒店列表-最低价查询
export const hotelLowestPrice = (params: Partial<HotelLowestPriceQuery>) => {
  return http.post<PageResult<HotelLowestPriceDTO>>(
    `/yx/query/hotel/rate/plan/lowest/price`,
    params,
  )
}

// 酒店集团列表
export const getHotelOta = (params: { cityId: string }) => {
  return http.post<PageResult<HotelOtaDTO>>(`/yx/query/group/list`, params)
}

// 酒店品牌列表
export const getHotelBrand = (params: { cityId: string }) => {
  return http.post<PageResult<HotelBrandDTO>>(`/yx/query/brand/list`, params)
}

// 酒店品牌页搜索-地图POI
export const getHotelBrandMapPoi = (params: { region: string; query: string }) => {
  return http.post<PageResult<HotelBrandMapPoiDTO>>(`/yx/query/place/suggestion`, params)
}

// 酒店品牌页搜索-酒店
export const getHotelBrandList = (params: { name: string }) => {
  return http.post<Result<HotelBrandListDTO>>(`/yx/query/index/select/suggest`, params)
}
