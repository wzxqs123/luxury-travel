/*
 * @Author: Czy
 * @Date: 2024-09-22 15:58:31
 * @FilePath: /luxury-travel/src/service/order/index.ts
 *
 */
import { http } from '@/utils/http'
import {
  QueryOrderDetailDTO,
  OrderPayDTO,
  OrderStatus,
  QueryMyOrderPageDTO,
  RpPriceRes,
  RpPriceQuery,
  CreateOrderQuery,
  MessageDto,
} from './index.d'
export type { QueryOrderDetailDTO, OrderPayDTO, OrderStatus, QueryMyOrderPageDTO }
// 订单详情
export const GetOrderDetail = (params: { orderId: string }) => {
  return http.post<Result<QueryOrderDetailDTO>>('/query/order/detail', params)
}

// 取消订单
export const GetOrderCancel = (params: { orderId: string; reason?: string }) => {
  return http.post<Result<boolean>>('/command/order/cancel', params)
}

// 支付订单
export const PayOrder = (params: { orderId: string }) => {
  return http.post<Result<OrderPayDTO>>('/command/order/pay', params)
}

// 支付订单
export const RefundOrder = (params: { orderId: string; remark?: string }) => {
  return http.post<Result<OrderPayDTO>>('/command/order/refund', params)
}

// 我的订单
export const getOrderPage = (params: Page & { orderStatus?: OrderStatus }) => {
  return http.post<PageResult<QueryMyOrderPageDTO>>('/query/my/order/page', params)
}

// 查询rp价格
export const getRpPrice = (params: RpPriceQuery) => {
  return http.post<Result<RpPriceRes>>(`/yx/query/hotel/rp/price`, params)
}

// 查询rp价格-priceCheck计算
export const getPriceCheck = (params: { priceCheck: RpPriceRes; roomNum: number }) => {
  return http.post<Result<RpPriceRes>>(`/yx/query/hotel/rp/price/calculate`, params)
}

// 创建订单
export const createOrder = (params: CreateOrderQuery) => {
  return http.post<Result<string>>(`/command/order/create`, params)
}

export const pollingMessage = () => {
  return http.get<Result<MessageDto>>(`/query/order/global/message`)
}
