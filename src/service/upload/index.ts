/*
 * @Author: Czy
 * @Date: 2024-08-23 09:52:11
 * @FilePath: /luxury-travel/src/service/upload/index.ts
 *
 */
import { http } from '@/utils/http'
import { UploadParams } from './index.d'

// 图片上传
export const getUploadUrl = (params: UploadParams) => {
  return http.get<Result<any>>('/upload/app/infra/platform/file/getputurl', {
    bucketName: 'hx-lynx-loki-log-trunk',
    ...params,
  })
}
