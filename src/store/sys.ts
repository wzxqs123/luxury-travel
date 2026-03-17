import { openLocation } from './../utils/index'
/*
 * @Author: Czy
 * @Date: 2024-09-18 13:44:22
 * @FilePath: /luxury-travel/src/store/sys.ts
 *
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useSearchStore } from '@/store'
export const useSysStore = defineStore(
  'sys',
  () => {
    const searchKeyWord = ref<string>('北京故宫博物馆') // 搜索框文字
    const setKeyWord = (val?: string) => {
      searchKeyWord.value = val || '北京故宫博物馆'
    }
    const fabPosition = ref<any>({ x: '1rpx', y: '360rpx', isLeftColl: false, isRightColl: false })

    const isShowTabbar = ref<boolean>(true) // 是否显示tabbar

    const authorizationPopup = ref<boolean>(false)
    const extUrl = ref<string>('')
    return {
      searchKeyWord,
      setKeyWord,
      isShowTabbar,
      authorizationPopup,
      fabPosition,
      extUrl,
    }
  },
  {
    persist: false,
  },
)
