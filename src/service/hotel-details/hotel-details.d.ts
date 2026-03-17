export interface HotelDetailsQuery {
  id: string
  startDate: string
  endDate: string
  num: number
  days: number
}
/**
 * HotelDTO
 */
export interface HotelDetailsDTO {
  /**
   * 日期信息
   */
  date?: DateInfo
  /**
   * 酒店信息
   */
  hotel?: Hotel
  isFavorite?: boolean
  /**
   * 图片数
   */
  mediaCount?: number
  pack?: string[]
  tag?: string[]
  [property: string]: any
}

/**
 * 日期信息
 *
 * DateInfo
 */
export interface DateInfo {
  days?: number
  endDate?: string
  endWeekDate?: string
  num?: number
  startDate?: string
  startWeekDate?: string
  [property: string]: any
}

/**
 * 酒店信息
 *
 * Hotel
 */
export interface Hotel {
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
   * 品牌信息
   */
  brand?: BrandDTO
  brandId?: number
  brandName?: string
  cancelTime?: string
  /**
   * cc邮箱
   */
  ccEmail?: string
  checkinTime?: string
  checkoutTime?: string
  city?: CityDTO
  cityId?: number
  cityName?: string
  code?: string
  domestic?: number
  /**
   * 邮箱
   */
  email?: string
  extra?: string
  /**
   * email
   */
  financialEmail?: string
  globalHotelCode?: string
  gmtCreate?: number
  gmtUpdate?: number
  groupId?: number
  highRateFlag?: boolean
  hotelCommonInterest?: string
  /**
   * 酒店图文详情
   */
  hotelContent?: string
  hotelDesigner?: string
  hotelPackList?: { [key: string]: any }[]
  /**
   * 酒店id
   */
  id?: number
  /**
   * 酒店图片
   */
  image?: string
  imageMaterialId?: string
  interestIds?: string
  interestNames?: string
  interests?: { [key: string]: any }[]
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
  /**
   * 备注
   */
  remark?: string
  roomList?: { [key: string]: any }[]
  sales?: number
  salesVolume?: number
  shortPoint?: string
  showPackPrice?: string
  sort?: number
  star?: number
  status?: number
  subCommissionFlag?: number
  syncStatus?: number
  /**
   * 标签
   */
  tag?: string
  /**
   * 标签
   */
  tagList?: { [key: string]: any }[]
  targetDistance?: number
  /**
   * 联系电话
   */
  telephone?: string
  userTransferFlag?: number
  video?: string
  [property: string]: any
}

/**
 * 品牌信息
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
export interface HotelPicTextDetailsDTO {
  address: string
  checkTime: string
  graphicDetail: string
  hotelId: number
  hotelName: string
  id: number
  otherDetail: string
  petPolicy: string
  phone: string
  remark: string
  roomDetail: string
  thirdExpenses: string
}
export interface HotelImagesListDTO {
  gmtCreate: number
  gmtUpdate: number
  hotelId: number
  id: number
  originalUrl: string
  title: string
  type: number
  url: string
}
export interface HotelRpQuery {
  id: string
  startDate: string
  endDate: string
  num: number
}
/**
 * HotelRatePlanListDTO
 */
export interface HotelRatePlanListDTO {
  /**
   * 便利设施信息
   */
  amenities?: string
  amenitiesList?: AmenitiesList[]
  code?: string
  /**
   * 酒店id
   */
  hotelId?: number
  hotelName?: string
  /**
   * 酒店房型详情
   */
  hotelRoomDetails?: RoomDetail[]
  id?: number
  image?: string
  /**
   * rp名
   */
  name?: string
  nameEn?: string
  /**
   * 操作人
   */
  operator?: string
  /**
   * 价格
   */
  price?: number
  /**
   * 备注
   */
  remark?: string
  status?: number
  isExpanded?: boolean
  [property: string]: any
}

/**
 * com.hixtrip.elegantvoyage.tours.system.common.dto.HotelRatePlanListDTO.RoomDetail
 *
 * RoomDetail
 */
export interface RoomDetail {
  allowAllDeposit?: number
  allowCreditGuarantee?: number
  allowFirstDeposit?: number
  allowPayAll?: number
  avgPriceCny?: number
  basePrice?: number
  booking?: number
  breakfast?: number
  cancelAdvanceDays?: number
  cancelForfeitRate?: number
  /**
   * 取消政策
   */
  cancelPolicy?: string
  /**
   * 取消时间
   */
  cancelTime?: string
  cityTaxPrice?: number
  clientId?: string
  commission?: number
  commissionRate?: number
  commissionRateIncludeDates?: string
  continuousDays?: number
  continuousRate?: number
  continuousShow?: number
  currentPriceCny?: number
  discountDetail?: DiscountDetail
  displayRemark?: string
  earlyBirdAdvanceDays?: number
  firstPriceCny?: number
  foldNum?: number
  foldText?: string
  fullTextEn?: string
  fullTextUpdateTime?: string
  fullTextZh?: string
  /**
   * 担保类型
   */
  guaranteeType?: string
  hasShow?: boolean
  hotelCommissionConfig?: { [key: string]: any }
  id?: number
  /**
   * 权益
   */
  interest?: Interest
  interestId?: number
  interestItemList?: Interest[]
  isCancel?: number
  isContinuous?: number
  isEarlyBird?: number
  isInterest?: number
  isPromotion?: number
  lineThroughAvgPriceCny?: number
  minRoomNums?: number
  /**
   * 名字
   */
  name?: string
  nameEn?: string
  onlySpecialPaymentType?: boolean
  paymentCardList?: { [key: string]: any }[]
  payMoney?: number
  payPrices?: { [key: string]: any }[]
  payText?: string
  planName?: string
  pointsRatio?: number
  priceType?: string
  priceUnit?: string
  promotion?: { [key: string]: any }
  /**
   * 促销信息
   */
  promotionId?: number
  promotionIds?: string
  promotionList?: Promotion[]
  providerId?: number
  rateChannel?: string
  ratePlanType?: string
  /**
   * 调价记录
   */
  rateRangeList?: RateRange[]
  /**
   * roomId
   */
  roomId?: number
  securityId?: number
  sourceAvgPriceCny?: number
  sourceBasePrice?: number
  sourceTaxPrice?: number
  sourceTotalPrice?: number
  sourceTotalPriceCny?: number
  specialPaymentType?: number
  storeExtraPrice?: number
  taxPrice?: number
  taxPriceCny?: number
  text?: string
  textEn?: string
  totalPrice?: number
  totalPriceCny?: number
  totalResortFee?: number
  travelportBase?: string
  [property: string]: any
}

/**
 * DiscountDetail
 */
export interface DiscountDetail {
  couponDiscountAvgPriceCny?: number
  couponDiscountPriceCny?: number
  promotionDiscountAvgPriceCny?: number
  promotionDiscountPriceCny?: number
  [property: string]: any
}

/**
 * 权益
 *
 * Interest
 */
export interface Interest {
  id?: number
  /**
   * 权益名
   */
  name?: string
  show?: boolean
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
  type?: number
  [property: string]: any
}

/**
 * com.hixtrip.elegantvoyage.tours.system.common.dto.HotelRatePlanListDTO.RateRange
 *
 * RateRange
 */
export interface RateRange {
  /**
   * 价格
   */
  amount?: string
  /**
   * 生效日期
   */
  effectiveDate?: string
  /**
   * 失效日期
   */
  expireDate?: string
  [property: string]: any
}
export interface AmenitiesList {
  code: string
  text: string
  value: string
}
