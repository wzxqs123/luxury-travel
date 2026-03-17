export interface RecordList {
  date: string
  /**
   * 税费变动
   */
  taxChange: number
  /**
   * 价格变动(房费)
   */
  priceChange: number
}
/**
 * QueryOrderDetailDTO
 */
export interface QueryOrderDetailDTO {
  /**
   * 房费变更记录
   */
  recordList: RecordList[]
  /**
   * 预订时间
   */
  bookTime?: null | string
  /**
   * 取消原因
   */
  cancelReason?: null | string
  /**
   * 入住日期
   */
  checkIn?: null | string
  /**
   * 离店日期
   */
  checkOut?: null | string
  /**
   * 确认号
   */
  confirmIds?: string[] | null
  /**
   * 信用卡过期时间yyyy-MM
   */
  creditCardExpirationDate?: null | string
  /**
   * 信用卡号
   */
  creditCardNo?: null | string
  /**
   * 顾客备注
   */
  customerRemark?: null | string
  /**
   * 担保金 元
   */
  earnestMoney?: number | null
  /**
   * 入住人信息
   */
  guestList?: Guest[] | null
  /**
   * 酒店信息
   */
  hotelInfo?: HotelInfoSnapshot
  /**
   * 酒店会员号
   */
  hotelMembershipNo?: null | string
  /**
   * 酒店rp信息
   */
  hotelRatePlanInfo?: HotelRatePlanSnapshot
  orderId?: null | string
  orderNo?: null | string
  prompt?: {
    promptText: string
    money: null | string
  }
  /**
   * 订单状态
   * 待支付,确认中,待入住,入住中,已完成,已取消
   */
  orderStatus?: OrderStatus
  /**
   * 支付过期时间
   */
  payExpireTime?: null | string
  /**
   * 支付时间
   */
  payTime?: null | string
  /**
   * 支付方式
   */
  payType?: PayType
  /**
   * 联系电话
   */
  phone?: null | string
  /**
   * 预付金额 元
   */
  prePayPrice?: number | null
  /**
   * 价格检查
   */
  priceCheck?: PriceCheckSnapshot
  /**
   * rp优惠
   */
  promotions?: PromotionSnapshot[] | null
  /**
   * 实付金额 元
   */
  realPayPrice?: number | null
  /**
   * 房间数
   */
  roomNum?: number | null
  [property: string]: any
}

/**
 * com.hixtrip.elegantvoyage.tours.system.client.order.req.OrderCreateReq.Guest
 *
 * Guest
 */
export interface Guest {
  /**
   * 名
   */
  firstName?: null | string
  /**
   * 姓
   */
  lastName?: null | string
  /**
   * 联系电话
   */
  phone?: null | string
  /**
   * 房间号
   */
  roomNo?: number | null
  [property: string]: any
}

/**
 * 酒店信息
 *
 * HotelInfoSnapshot
 */
export interface HotelInfoSnapshot {
  /**
   * 地址
   */
  address?: null | string
  addressEn?: null | string
  bankCode?: null | string
  /**
   * 品牌id
   */
  brandId?: number | null
  brandName?: null | string
  brandNameEn?: null | string
  /**
   * 城市id
   */
  cityId?: number | null
  cityName?: null | string
  cityNameEn?: null | string
  /**
   * 酒店code
   */
  code?: null | string
  globalHotelCode?: null | string
  /**
   * 集团id
   */
  groupId?: number | null
  groupName?: null | string
  groupNameEn?: null | string
  /**
   * 酒店描述
   */
  hotelContent?: null | string
  /**
   * 酒店id
   */
  id?: number | null
  /**
   * 酒店图片
   */
  image?: null | string
  latitude?: null | string
  longitude?: null | string
  /**
   * 酒店名
   */
  name?: null | string
  nameEn?: null | string
  /**
   * 开业时间
   */
  openingTime?: null | string
  /**
   * 备注
   */
  remark?: null | string
  /**
   * 星级
   */
  star?: number | null
  /**
   * 状态
   */
  status?: number | null
  /**
   * 标签
   */
  tag?: null | string
  tagList?: { [key: string]: any }[] | null
  /**
   * 联系电话
   */
  telephone?: null | string
  [property: string]: any
}

/**
 * 酒店rp信息
 *
 * HotelRatePlanSnapshot
 */
export interface HotelRatePlanSnapshot {
  code?: null | string
  /**
   * 酒店id
   */
  hotelId?: number | null
  hotelName?: null | string
  /**
   * 房型id
   */
  id?: number | null
  /**
   * 房型名
   */
  name?: null | string
  nameEn?: null | string
  /**
   * 价格
   */
  price?: number | null
  /**
   * rp列表
   */
  ratePlans?: RatePlanItem[] | null
  /**
   * 备注
   */
  remark?: null | string
  /**
   * 房型名
   */
  roomName?: null | string
  roomNameEn?: null | string
  /**
   * 状态
   */
  status?: number | null
  [property: string]: any
}

/**
 *
 * com.hixtrip.elegantvoyage.tours.system.common.snapshot.HotelRatePlanSnapshot.RatePlanItem
 *
 * RatePlanItem
 */
export interface RatePlanItem {
  /**
   * 平均价(RMB)
   */
  avgPriceCny?: number | null
  /**
   * 底价
   */
  basePrice?: number | null
  /**
   * 早餐数
   */
  breakfast?: number | null
  /**
   * 取消政策
   */
  cancelPolicy?: null | string
  /**
   * 取消时间
   */
  cancelTime?: null | string
  /**
   * 佣金
   */
  commission?: number | null
  commissionRate?: number | null
  commissionRateIncludeDates?: null | string
  /**
   * 首晚担保价(RMB)
   */
  firstPriceCny?: number | null
  /**
   * 担保类型
   */
  guaranteeType?: null | string
  /**
   * rpId
   */
  id?: number | null
  /**
   * 最小房间数
   */
  minRoomNums?: number | null
  /**
   * 名字
   */
  name?: null | string
  nameEn?: null | string
  /**
   * 价格类型
   */
  priceType?: null | string
  /**
   * 价格单位
   */
  priceUnit?: null | string
  /**
   * roomId
   */
  roomId?: number | null
  /**
   * 税费
   */
  taxPrice?: number | null
  taxPriceCny?: number | null
  /**
   * 总价
   */
  totalPrice?: number | null
  totalPriceCny?: number | null
  [property: string]: any
}

/**
 * 支付方式
 */
export enum PayType {
  CreditcardPay = 'CREDITCARD_PAY',
  FirstNightPay = 'FIRST_NIGHT_PAY',
  PrePay = 'PRE_PAY',
}
export enum PayTypeName {
  CREDITCARD_PAY = '信用卡担保',
  FIRST_NIGHT_PAY = '微信首晚担保',
  PRE_PAY = '预付',
}

/**
 * 价格检查
 *
 * PriceCheckSnapshot
 */
export interface PriceCheckSnapshot {
  /**
   * 首夜担保价格?(RMB)
   */
  firstPriceCny?: number | null
  /**
   * 价格列表
   */
  priceList?: RpPriceItem[] | null
  /**
   * 价格单位
   */
  priceUnit?: null | string
  /**
   * 税费以及服务费
   */
  taxPrice?: number | null
  /**
   * 税费以及服务费(RMB价格)
   */
  taxPriceCny?: number | null
  /**
   * 总价
   */
  totalPrice?: number | null
  /**
   * 总价(RMB价格)
   */
  totalPriceCny?: number | null
  [property: string]: any
}

/**
 * com.hixtrip.elegantvoyage.tours.system.common.snapshot.PriceCheckSnapshot.RpPriceItem
 *
 * RpPriceItem
 */
export interface RpPriceItem {
  /**
   * 金额
   */
  amount?: null | string
  /**
   * 日期
   */
  date?: null | string
  [property: string]: any
}

/**
 * 优惠快照
 *
 * PromotionSnapshot
 */
export interface PromotionSnapshot {
  /**
   * 说明指南
   */
  directions?: null | string
  /**
   * 不可用日期
   */
  disabledDate?: null | string
  /**
   * 结束时间(毫秒级时间戳)
   */
  endTime?: number | null
  /**
   * 酒店id
   */
  hotelId?: number | null
  hotelName?: null | string
  /**
   * 促销id
   */
  id?: number | null
  /**
   * 促销名
   */
  name?: null | string
  /**
   * 限定价格类型
   */
  priceType?: null | string
  /**
   * 备注
   */
  remark?: null | string
  /**
   * 限定房型类型
   */
  roomRequirements?: null | string
  /**
   * 开始时间(毫秒级时间戳)
   */
  startTime?: number | null
  /**
   * 状态
   */
  status?: number | null
  /**
   * 促销标签
   */
  tag?: null | string
  /**
   * 类型
   */
  type?: number | null
  [property: string]: any
}

/**
 * OrderPayDTO
 */
export interface OrderPayDTO {
  /**
   * 小程序 appId
   */
  appId?: null | string
  /**
   * 订单详情扩展字符串
   */
  dataPackage?: null | string
  /**
   * 是否开启代订
   */
  isProxyBooking?: boolean | null
  /**
   * 随机字符串
   */
  nonceStr?: null | string
  /**
   * 订单编码
   */
  orderCode?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 签名
   */
  paySign?: null | string
  /**
   * 签名方式
   */
  signType?: null | string
  /**
   * 时间戳
   */
  timeStamp?: null | string
  [property: string]: any
}

/**
 * QueryMyOrderPageDTO
 */
export interface QueryMyOrderPageDTO {
  /**
   * 房间数
   */
  numrooms: number
  /**
   * 预订时间
   */
  bookTime?: null | string
  /**
   * 取消截止日期
   */
  cancelCutoffDate?: null | string
  /**
   * 入住日期
   */
  checkIn?: null | string
  /**
   * 离店日期
   */
  checkOut?: null | string
  /**
   * 确认单
   */
  confirmation?: string
  /**
   * 确认号
   */
  confirmIds?: string[] | null
  /**
   * 担保金 元
   */
  earnestMoney?: number | null
  /**
   * 入住人信息
   */
  guestList?: Guest[] | null
  hotelId?: null | string
  /**
   * 酒店会员号
   */
  hotelMembershipNo?: null | string
  hotelName?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 订单状态
   */
  orderStatus?: OrderStatus
  /**
   * 支付过期时间
   */
  payExpireTime?: null | string
  /**
   * 支付时间
   */
  payTime?: null | string
  /**
   * 支付方式
   */
  payType?: PayType
  /**
   * 联系电话
   */
  phone?: null | string
  /**
   * 预付金额 元
   */
  prePayPrice?: number | null
  /**
   * 实付金额 元
   */
  realPayPrice?: number | null
  /**
   * 房型图片
   */
  roomImage?: null | string
  /**
   * 房型名
   */
  roomName?: null | string
  /**
   * rp名
   */
  rpName?: null | string
  /**
   * 总价
   */
  totalPrice?: number | null
  [property: string]: any
}

/**
 * 订单状态
 */
export enum OrderStatus {
  Booking = 'BOOKING',
  Cancel = 'CANCEL',
  CheckIn = 'CHECK_IN',
  CheckOut = 'CHECK_OUT',
  Confirming = 'CONFIRMING',
  WaitPay = 'WAIT_PAY',
}

export enum OrderStatusName {
  BOOKING = '待入住',
  CANCEL = '已取消',
  CHECK_IN = '入住中',
  CHECK_OUT = '已完成',
  CONFIRMING = '确认中',
  WAIT_PAY = '待支付',
}
export interface RpPriceQuery {
  hotelId: string
  roomId: string
  rpId: string
  startDate: string
  endDate: string
  num: number
}
export interface PriceList {
  /**
   * 具体的间夜
   */
  nightDate: string
  /**
   * 本地货币类型
   */
  localCurrency: string
  /**
   * 本地货币价格(房费)
   */
  localCurrencyPrice: number
  /**
   * 支付货币类型，一般为CNY(房费)
   */
  payCurrency: string
  /**
   * 支付货币价格(房费)
   */
  payCurrencyPrice: number
  /**
   * 税费和服务费 以支付货币计
   */
  taxPrice: number
}
export interface RpPriceRes {
  /**
   * 价格列表
   */
  priceList: PriceList[]
  /**
   * 首晚房费
   */
  firstNightPrice: number
  /**
   * 首晚税费和服务费
   */
  firstNightTaxPrice: number
  /**
   * 本地货币总价(房费)
   */
  totalLocalCurrencyPrice: number
  /**
   * 支付货币总价(房费)
   */
  totalPayCurrencyPrice: number
  /**
   * 总的税费和服务费
   */
  totalTaxPrice: number
  /**
   * 总的税费和服务费(RMB)
   */
  totalTaxPriceCny: number
  /**
   * 总价
   */
  totalPrice: number
  /**
   * 总价; 房费+税费和服务费(RMB)
   */
  totalPriceCny: number
  creditcardPayMoney: number
  firstNightPayMoney: number
  /**
   * 实际支付价格
   */
  realPayPrice: number
}
export interface CreateOrderQuery {
  hotelId: string
  roomId: string
  rpId: string
  checkIn: string
  checkOut: string
  roomNum: number
  guestList: {
    roomNo: string
    firstName: string
    lastName: string
    phone: string
  }[]
  phone: string
  hotelMembershipNo: string
  customerRemark: string
  priceCheck: RpPriceRes
  payType: string
  creditCardNo: string
  creditCardExpirationDate: string
}

export interface MessageDto {
  /**
   * 取消通知
   */
  cancelMessage?: CancelMessage
  /**
   * 担保金退回通知
   */
  earnestMessage?: EarnestMessage
  /**
   * 房费退改通知
   */
  roomPricaChangeMessage?: RoomPricaChangeMessage
  [property: string]: any
}

/**
 * 取消通知
 *
 * CancelMessage
 */
export interface CancelMessage {
  /**
   * 消息
   */
  message?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 预定时间(订单创建时间)
   */
  reservationTime?: null | string
  /**
   * 标题
   */
  title?: null | string
  [property: string]: any
}

/**
 * 担保金退回通知
 *
 * EarnestMessage
 */
export interface EarnestMessage {
  /**
   * 消息
   */
  message?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 预定时间(订单创建时间)
   */
  reservationTime?: null | string
  /**
   * 标题
   */
  title?: null | string
  [property: string]: any
}

/**
 * 房费退改通知
 *
 * RoomPricaChangeMessage
 */
export interface RoomPricaChangeMessage {
  /**
   * 退费明细
   */
  detailList?: Detail[] | null
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 预定时间(订单创建时间)
   */
  reservationTime?: null | string
  /**
   * 标题
   */
  title?: null | string
  [property: string]: any
}

/**
 *
 * com.hixtrip.elegantvoyage.tours.system.client.notification.dto.GlobalOrderNotificationDTO.RoomPricaChangeMessage.Detail
 *
 * Detail
 */
export interface Detail {
  /**
   * 消息
   */
  message?: null | string
  /**
   * 每晚时间
   */
  nightTime?: null | string
  [property: string]: any
}
