import { http } from '@/utils/http'
import { HotAreaDictRes, CitySelectDTO, HotCityListRes } from './city-search.d'

// 获取热门区域字典
export const GetHotAreaDict = () => {
  return http.get<PageResult<HotAreaDictRes>>('/yx/query/hotArea/select')
}

// 获取热门城市列表
export const GetHotCityList = (params: { hotArea: string }) => {
  return http.post<PageResult<HotCityListRes>>('/yx/query/city/hotArea', params)
}

// 搜索城市
export const CitySelect = (params: { name: string }) => {
  return http.post<Result<CitySelectDTO>>(`/yx/query/city/select`, params)
}
