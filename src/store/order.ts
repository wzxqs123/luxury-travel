/*
 * @Author: Czy
 * @Date: 2024-12-18 15:49:45
 * @FilePath: /luxury-travel/src/store/order.ts
 *
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { MessageDto } from '@/service/order/index.d'
export const useOrderStore = defineStore(
  'order',
  () => {
    const orderMarker = ref<string>('') // 订单确认页备注
    const showSubMessage = ref<boolean>(false)
    const subMessageData = ref<MessageDto>({
      message: '',
      orderId: '',
      title: '',
    })
    return {
      orderMarker,
      showSubMessage,
      subMessageData,
    }
  },
  {
    persist: false,
  },
)
