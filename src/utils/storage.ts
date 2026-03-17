export const setHistoryStorage = (value: string, storageKey: string) => {
  const cityHistory = uni.getStorageSync(storageKey) || []
  const currentIndex = cityHistory.findIndex((item) => item === value)
  if (currentIndex === -1) {
    cityHistory.unshift(value)

    if (cityHistory.length > 20) {
      cityHistory.slice(0, 20)
    }
  } else {
    // 已存在的换位置
    cityHistory.splice(currentIndex, 1)
    cityHistory.unshift(value)
  }

  uni.setStorageSync(storageKey, cityHistory)
}
