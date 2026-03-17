/*
 * @Author: Czy
 * @Date: 2024-12-04 14:05:17
 * @FilePath: /luxury-travel/src/store/user.ts
 *
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { CreateTravelCat, BaseInfoRes, Logout } from '@/service/user/user'

const initState = { nickname: '', avatar: '' }

export const useUserStore = defineStore(
  'user',
  () => {
    const userInfo = ref<IUserInfo>({})
    const travelCatInfo = ref<any>({
      bizAccountCode: '',
      id: '',
      ticketReservation: undefined,
      userId: '',
    }) // 用户信息
    const setUserInfo = (val: IUserInfo) => {
      Object.assign(userInfo.value, val)
    }

    const clearUserInfo = () => {
      userInfo.value = { ...initState }
    }
    // 一般没有reset需求，不需要的可以删除
    const reset = () => {
      userInfo.value = { ...initState }
    }
    const isLogined = computed(() => !!userInfo.value?.token)
    const updateBaseInfoData = async () => {
      const res = await CreateTravelCat()
      if (Object.keys(res.data).length > 0) {
        setBaseInfoList(res.data)
      }
    }
    const setBaseInfoList = (val: any) => {
      Object.assign(travelCatInfo.value, val)
    }
    const logout = async () => {
      const res = await Logout()
      clearUserInfo()

      uni.showToast({
        icon: 'none',
        title: '退出成功，请重新登录',
        success: () => {
          uni.reLaunch({ url: '/pages/index/index' })
        },
      })
    }

    // 判断是否登录 如果没登录跳转登录页
    const judgeLogin = (callback?: () => void) => {
      if (!isLogined.value) {
        return uni.navigateTo({ url: '/pages/login/index' })
      } else {
        callback?.()
      }
    }

    return {
      userInfo,
      setUserInfo,
      clearUserInfo,
      isLogined,
      reset,
      updateBaseInfoData,
      logout,
      judgeLogin,
    }
  },
  {
    persist: true,
  },
)
