export enum EnumType {
  ADDRESS = 'Address', // 地址
  BRAND = 'Brand', // 品牌
  NONE = 'None', // 空
}

export interface HotelListQuery {
  page: number
  cityId: string
  brandId: string
  startDate: string
  endDate: string
  days: number
  num: number
  promotionTags: string
  landmark: string
}
/**
 * HotelListDTO
 */
export interface HotelListDTO {
  accountName?: string
  accountNo?: string
  accountType?: string
  /**
   * 地址
   */
  address?: string
  addressEn?: string
  allowAllDeposit?: number
  allowCreditGuarantee?: number
  allowFirstDeposit?: number
  allowPayAll?: number
  autoConfirm?: number
  bankCode?: string
  /**
   * 品牌
   */
  brand?: BrandDTO
  brandId?: number
  brandName?: string
  cancelTime?: string
  ccEmail?: string
  checkinTime?: string
  checkoutTime?: string
  /**
   * 城市
   */
  city?: CityDTO
  cityId?: number
  cityName?: string
  code?: string
  domestic?: number
  email?: string
  extra?: string
  financialEmail?: string
  globalHotelCode?: string
  gmtCreate?: number
  gmtUpdate?: number
  groupId?: number
  highRateFlag?: boolean
  hotelCommonInterest?: string
  hotelContent?: string
  hotelDesigner?: string
  hotelPackList?: { [key: string]: any }[]
  /**
   * 酒店id
   */
  id?: number
  /**
   * 图片
   */
  image?: string
  imageMaterialId?: string
  interestIds?: string
  interestNames?: string
  /**
   * 权益
   */
  interests?: Interest[]
  isEnableDetails?: number
  latitude?: string
  longitude?: string
  lowestHotelPackPrice?: number
  /**
   * 酒店名
   */
  name?: string
  nameEn?: string
  /**
   * 开业时间
   */
  openingTime?: string
  packList?: { [key: string]: any }[]
  platform?: string
  poiAreaNameList?: { [key: string]: any }[]
  /**
   * 促销信息
   */
  promotionIds?: string
  promotionNames?: string
  promotions?: Promotion[]
  remark?: string
  roomList?: { [key: string]: any }[]
  sales?: number
  salesVolume?: number
  shortPoint?: string
  showPackPrice?: string
  sort?: number
  /**
   * 星际
   */
  star?: number
  /**
   * 状态
   */
  status?: number
  subCommissionFlag?: number
  syncStatus?: number
  tag?: string
  tagList?: { [key: string]: any }[]
  targetDistance?: number
  /**
   * 联系电话
   */
  telephone?: string
  userTransferFlag?: number
  /**
   * 酒店视频
   */
  video?: string
  hotelPrice?: HotelLowestPriceDTO
  [property: string]: any
}

/**
 * 品牌
 *
 * BrandDTO
 */
export interface BrandDTO {
  code?: string
  /**
   * 平台名
   */
  commendPlatform?: string
  gmtCreate?: number
  gmtUpdate?: number
  /**
   * 集团id
   */
  groupId?: number
  /**
   * 集团名
   */
  groupName?: string
  /**
   * 品牌id
   */
  id?: number
  /**
   * 品牌图片
   */
  image?: string
  /**
   * 品牌logo
   */
  logo?: string
  /**
   * 品牌名称
   */
  name?: string
  /**
   * 品牌英文名称
   */
  nameEn?: string
  sort?: number
  /**
   * 状态
   */
  status?: number
  text?: string
  [property: string]: any
}

/**
 * 城市
 *
 * CityDTO
 */
export interface CityDTO {
  childIds?: { [key: string]: any }[]
  code?: string
  extra?: string
  gmtCreate?: number
  gmtUpdate?: number
  hotArea?: string
  hotAreaName?: string
  /**
   * 酒店数
   */
  hotelCount?: number
  /**
   * 城市id
   */
  id?: number
  image?: string
  latitude?: string
  level?: number
  longitude?: string
  /**
   * 城市名
   */
  name?: string
  nameEn?: string
  /**
   * 订单数
   */
  orderCount?: number
  path?: string
  pathName?: string
  pathNameEn?: string
  pid?: number
  sort?: number
  utc?: string
  [property: string]: any
}

/**
 * com.hixtrip.elegantvoyage.tours.system.common.dto.HotelRatePlanListDTO.Interest
 *
 * Interest
 */
export interface Interest {
  gmtCreate?: number
  gmtUpdate?: number
  id?: number
  /**
   * 权益名
   */
  name?: string
  platform?: string
  sort?: number
  status?: number
  /**
   * 标签 如100美元通用
   */
  tag?: string
  /**
   * 描述文本
   */
  text?: string
  [property: string]: any
}

/**
 * com.hixtrip.elegantvoyage.tours.system.common.dto.HotelRatePlanListDTO.Promotion
 *
 * Promotion
 */
export interface Promotion {
  checkInDay?: number
  directions?: string
  disabledDate?: string
  discountCourtesy?: string
  endTime?: number
  filterExcludeDates?: string
  gmtCreate?: number
  gmtUpdate?: number
  hotelId?: number
  hotelImage?: string
  hotelName?: string
  id?: number
  /**
   * 促销名
   */
  name?: string
  priceType?: string
  promotionDetail?: { [key: string]: any }
  promotionUpList?: { [key: string]: any }[]
  /**
   * 备注
   */
  remark?: string
  roomRequirements?: string
  sort?: number
  startTime?: number
  status?: number
  /**
   * 促销标签
   */
  tag?: string
  text?: string
  type?: number
  [property: string]: any
}
export interface HotelLowestPriceQuery {
  hotelIds: string
  brandCodes: string
  startDate: string
  endDate: string
  num: string
}
export interface HotelLowestPriceDTO {
  channelType: string
  hotelCode: string
  id: number
  initMinPrice: number
  initPriceUnit: string
  minPrice: number
}
export interface HotelOtaDTO {
  id: number
  name: string
  nameEn: string
  logo: string
}
export interface HotelBrandDTO {
  id: number
  name: string
  /**
   * 集团id
   */
  groupId: number
  groupName: string
  nameEn: string
}

export interface HotelBrandMapPoiDTO {
  name: string // 厦门厦鼓邮轮中心亚朵酒
  location: {
    lat: number
    lng: number
  }
  uid: string
  province: string
  city: string // 厦门市
  district: string
  cityid: string // 194
  address: string // 厦门市-思明区-湖滨北路15号外贸大厦B座
  adcode: string // 350203
}

export interface HotelEsList {
  code: string
  globalHotelCode: string
  id: string
  latitude: string
  longitude: string
  name: string
  nameEn: string
  platform: string
  status: number
}

export interface HotelBrandListDTO {
  hotelEsEnList: HotelEsList[]
  hotelEsList: HotelEsList[]
}
