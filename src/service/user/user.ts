/*
 * @Author: Czy
 * @Date: 2024-08-19 16:21:39
 * @FilePath: /luxury-travel/src/service/user/user.ts
 *
 */
import { http } from '@/utils/http'
import {
  BaseInfoRes,
  TicketAdvanceType,
  TicketAdvanceRes,
  AuthStatus,
  ReverseGeocodingDTO,
  UserInfoUpdateType,
  TravelCatDiscountDTO,
} from './user.d'

export type { BaseInfoRes, TravelCatDiscountDTO }

// 小程序登录
export const IdaasLogin = (params: {
  appid?: string
  platform: string
  code?: string
  loginType: string // MINI_PROGRAM登录  MINI_PROGRAM_PHONE_DECRYPT解密手机号
  ubp?: string
  openId?: string
  encryptedPhone?: string
}) => {
  return http.post<any>('/idass/doLogin', params)
}

// 解密手机号
export const DecryptPhoneNumber = (params: { openId: string; code: string }) => {
  return http.post<Result<any>>('/idass/command/miniProgram/wechat/getPhoneNumber', params)
}

// 通过idaasToken获取内部系统的token
export const GetAccessToken = (accessToken: string) => {
  return http.post<Result<any>>(`/noApp/common/uaa/auth/login/mini-app`, {
    scope: 'userinfo',
    accessToken,
    appid: import.meta.env.VITE_WX_APPID,
  })
}
// 退出登录
export const Logout = () => {
  return http.get<Result<any>>('/common/uaa/auth/logout')
}

// 获取登录用户信息(idaas)
export const GetAppUserInfo = () => {
  return http.get<Result<any>>('/query/user/info')
}
// 查询授权账号状态信息
export const getAuthStatus = () => {
  return http.get<Result<AuthStatus>>('/query/auxiliary-channel/authorization/callback')
}

// 获取或创建用户业务信息
export const CreateTravelCat = () => {
  return http.post<Result<BaseInfoRes>>('/command/bikecat/cat/save')
}

// 同意用户协议
export const Reservation = (params: { file: string }) => {
  return http.post<Result<any>>('/command/bikecat/cat/agreeReservation', params)
}

// 更新用户信息(idaas)
export const updateUserInfo = (params: UserInfoUpdateType) => {
  return http.post<Result<boolean>>('/update/user/info', params)
}

// 当前位置-逆地址解析
export const ReverseGeocoding = (params: { latitude: number; longitude: number }) => {
  return http.post<Result<ReverseGeocodingDTO>>('/yx/query/reverseGeocoding', params)
}
