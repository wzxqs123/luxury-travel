<!--
 * @Author: Czy
 * @Date: 2024-09-19 18:29:18
 * @FilePath: /luxury-travel/src/pages/set-up/index.vue
 *  
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '设置',
  },
}
</route>

<template>
  <view class="bg-white h-screen w-full box-border">
    <view class="!bg-red">
      <wd-cell-group custom-class="mt-[20rpx] ">
        <!-- <wd-cell title="头像" value="内容" is-link> -->
        <!-- <view class="custom-text">
            <image
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/avatar.png"
              class="w-[60rpx] h-[60rpx] rounded-[50%]"
            ></image>
          </view> -->

        <!-- </wd-cell> -->

        <view class="relative">
          <button
            class="absolute top-0 left-0 z-99 bg-transparent w-full h-[102rpx]"
            open-type="chooseAvatar"
            @chooseavatar="onChooseAvatar"
          ></button>
          <wd-cell title="头像" value="内容" is-link>
            <view class="custom-text">
              <image
                :src="userInfo?.profilePhoto"
                class="w-[60rpx] h-[60rpx] rounded-[50%]"
              ></image>
            </view>
          </wd-cell>
        </view>
        <wd-cell
          title="昵称"
          :value="userInfo?.nickname"
          is-link
          @click="() => (nickNamePopup = true)"
        ></wd-cell>
        <wd-cell title="性别" :value="gender" is-link @click="() => (setPopupFlg = true)"></wd-cell>

        <!-- <wd-cell title="隐私协议" is-link to="/pages-sub/privacy-agreement/index"></wd-cell> -->
        <wd-cell title="用户服务协议" is-link to="/pages-sub/user-agreement/index"></wd-cell>
      </wd-cell-group>
    </view>
    <view class="fixed bottom-10 w-full text-center">
      <wd-button
        type="info"
        size="large"
        block
        hairline
        plain
        custom-class="!h-90rpx !w-[690rpx] !border-[1px] border-solid border-[red]  !bg-opacity-10 !color-[#767675]"
        @click="onLogout"
      >
        退出登录
      </wd-button>
    </view>

    <wd-action-sheet
      v-model="nickNamePopup"
      title="修改昵称"
      @close="() => (nickNamePopup = false)"
    >
      <view class="flex flex-col pb-[150rpx] flex-items-center">
        <wd-form ref="formRef" :model="form">
          <wd-cell-group border>
            <wd-input
              label-width="100px"
              prop="nickName"
              v-model="form.nickName"
              placeholder="请输入昵称"
              no-border
              :rules="[{ required: true, validator: validatorNickName, message: '请输入正确昵称' }]"
            />
          </wd-cell-group>
        </wd-form>
        <view class="font-size-[12px] w-full pl-[100rpx] mt-[10rpx] text-[#9E9E9E] box-border">
          请设置您的昵称(2-16字符)
        </view>
        <view class="mt-[40rpx]">
          <wd-button
            plain
            hairline
            custom-class=" !h-80rpx !w-[200rpx] mr-[40rpx]  !text-[#767675]"
            type="info"
            @click="() => (nickNamePopup = false)"
          >
            重置
          </wd-button>

          <wd-button custom-class="!h-80rpx !w-[200rpx] " @click="nickNameChange">确定</wd-button>
        </view>
      </view>
    </wd-action-sheet>

    <wd-action-sheet
      v-model="setPopupFlg"
      :actions="genderList"
      @close="handleClose"
      @select="genderChange"
      title="请选择您的性别"
    />
  </view>
</template>

<script lang="ts" setup>
import { useMessage, useToast } from 'wot-design-uni'
import { useUserStore } from '@/store'
import { GetAppUserInfo, updateUserInfo } from '@/service/user/user'
import { UserInfoType, GenderType } from '@/service/user/user.d'
import { getUploadUrl } from '@/service/upload'

const nickNamePopup = ref<boolean>(false) // 昵称设置
const form = ref<Record<string, any>>({ nickName: '' })
const userInfo = ref<UserInfoType | Record<string, any>>({})
const toast = useToast()
const message = useMessage()
const formRef = ref()
const regex = /^.{2,16}$/

const validatorNickName = (val) => {
  return regex.test(val)
}
const genderList = ref<any>([
  { name: '男', value: GenderType.MAN },
  { name: '女', value: GenderType.WOMAN },
])
const gender = computed(() => {
  switch (userInfo.value?.gender) {
    case GenderType.MAN:
      return '男'
    case GenderType.WOMAN:
      return '女'
    default:
      return '未知'
  }
})
const setPopupFlg = ref<boolean>(false) // 性别设置

const nickNameChange = () => {
  formRef.value
    .validate()
    .then(({ valid }) => {
      if (valid) {
        updateUserInfo({
          nickName: form.value?.nickName || '',
        }).then((res) => {
          toast.success('修改昵称成功')
          nickNamePopup.value = false
          getUserInfoData()
        })
      }
    })
    .catch((err) => {
      console.log('校验失败', err)
    })
}

const getUserInfoData = () => {
  GetAppUserInfo().then((res) => {
    userInfo.value = res.data || {}
    form.value.nickName = res.data?.nickname || ''
  })
}

onShow(() => {
  getUserInfoData()
})

const { logout } = useUserStore()

const popRef = ref(null)
// 退出登录
const onLogout = () => {
  message
    .confirm({
      msg: '',
      title: '确定退出账号？',
    })
    .then(() => {
      logout()
    })
  // console.log('ZWWWASDASDW./买了;吗')
  // alert(1)
  // popRef.value?.showPopup()
}
onMounted(() => {
  console.log('xxxx')
  // 拨打电话
  //   uni.makePhoneCall({
  //   phoneNumber: '10086',
  // })
})

const handleClose = () => {
  setPopupFlg.value = false
}
const genderChange = ({ item }) => {
  console.log('zzzzzzz', item)

  updateUserInfo({
    gender: item.value,
  }).then((res) => {
    toast.success('修改性别成功')
    getUserInfoData()
  })
}

const onChooseAvatar = (e) => {
  const { avatarUrl } = e.detail

  const splitPathArr = avatarUrl.split('/')
  const len = splitPathArr.length
  const filename = splitPathArr[len - 1]
  getUploadUrl({
    httpMethod: 'PUT',
    contentType: 'image',
    key: filename,
  }).then((res) => {
    uni.getFileSystemManager().readFile({
      filePath: avatarUrl,
      success: ({ data: fileRaw }) => {
        uni.request({
          method: 'PUT',
          url: res.data,
          data: fileRaw,
          header: {
            'Content-Type': 'image',
          },
          success: () => {
            const imgUrl = res.data.substring(0, res.data.indexOf('?'))
            updateUserInfo({
              avatar: imgUrl,
            }).then(() => {
              userInfo.value.profilePhoto = imgUrl
              toast.success('修改头像成功')
            })
          },
        })
      },
    })
  })
}
</script>

<style lang="scss" scoped>
::v-deep .wd-action-sheet {
  margin: 0px !important;
}
::v-deep .wd-popup {
  padding-bottom: 0 !important;
}
::v-deep .wd-input__inner {
  width: 600rpx !important;
  height: 40px !important;
  padding-left: 10px !important;
  border: 1px solid #d7d7d7 !important;
  border-radius: 50px !important;
}
</style>
