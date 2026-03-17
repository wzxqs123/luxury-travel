/*
 * @Author: Czy
 * @Date: 2024-12-11 14:23:50
 * @FilePath: /luxury-travel/src/service/city-search/city-search.d.ts
 *
 */
export interface HotAreaDictRes {
  name: string
  value: string
}

export interface HotCityListRes {
  name: string
  id: number
}
/**
 * CitySelectDTO
 */
export interface CitySelectDTO {
  hotelList?: Hotel[] | null
  list?: CityDTO[] | null
  [property: string]: any
}

/**
 * com.hixtrip.elegantvoyage.tours.system.common.dto.CitySelectDTO.Hotel
 *
 * Hotel
 */
export interface Hotel {
  code?: null | string
  globalHotelCode?: null | string
  /**
   * 酒店id
   */
  id?: number | null
  latitude?: null | string
  longitude?: null | string
  /**
   * 酒店名
   */
  name?: null | string
  nameEn?: null | string
  platform?: null | string
  sales?: number | null
  sort?: number | null
  /**
   * 状态
   */
  status?: number | null
  [property: string]: any
}

/**
 * CityDTO
 */
export interface CityDTO {
  childIds?: { [key: string]: any }[] | null
  code?: null | string
  extra?: null | string
  gmtCreate?: number | null
  gmtUpdate?: number | null
  hotArea?: null | string
  hotAreaName?: null | string
  /**
   * 酒店数
   */
  hotelCount?: number | null
  /**
   * 城市id
   */
  id?: number | null
  image?: null | string
  latitude?: null | string
  level?: number | null
  longitude?: null | string
  /**
   * 城市名
   */
  name?: null | string
  nameEn?: null | string
  /**
   * 订单数
   */
  orderCount?: number | null
  path?: null | string
  pathName?: null | string
  pathNameEn?: null | string
  pid?: number | null
  sort?: number | null
  utc?: null | string
  [property: string]: any
}
