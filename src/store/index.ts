/*
 * @Author: Czy
 * @Date: 2024-12-04 14:05:17
 * @FilePath: /luxury-travel/src/store/index.ts
 *
 */
import { createPinia } from 'pinia'
import { createPersistedState } from 'pinia-plugin-persistedstate' // 数据持久化

const store = createPinia()
store.use(
  createPersistedState({
    storage: {
      getItem: uni.getStorageSync,
      setItem: uni.setStorageSync,
    },
  }),
)

export default store

// 模块统一导出
export * from './user'
export * from './search'
export * from './sys'
export * from './hotel-det'
export * from './order'
