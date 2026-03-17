import { http } from '@/utils/http'
import { BannerImagesRes } from './index.d'

// 分页查询首页轮播图
export const GetBannerImages = (params: { pageNum: number; pageSize: number }) => {
  return http.post<PageResult<BannerImagesRes>>('/yx/query/banner/images', params)
}
