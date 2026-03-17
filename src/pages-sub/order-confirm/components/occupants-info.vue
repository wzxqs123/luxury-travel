<template>
  <view class="bg-[#fff] rounded-[24rpx] p-[30rpx] mb-[20rpx]">
    <view class="flex justify-between items-center pb-[20rpx]">
      <view class="text-[36rpx] leading-[50rpx] hm-medium-500">入住人信息</view>
      <view class="flex items-center shrink-0">
        <wd-img
          v-if="props.roomNum > 1"
          width="34rpx"
          height="34rpx"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/decrease-active.png"
          mode="aspectFit"
          custom-class="shrink-0"
          @click="handleRemoveRoom"
        />
        <wd-img
          v-else
          width="34rpx"
          height="34rpx"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/decrease.png"
          mode="aspectFit"
          custom-class="shrink-0"
        />
        <view class="text-[30rpx] leading-[42rpx] mx-[30rpx]">{{ props.roomNum }}间</view>
        <wd-img
          v-if="props.roomNum < 5"
          width="34rpx"
          height="34rpx"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/increase-active.png"
          mode="aspectFit"
          custom-class="shrink-0"
          @click="handleAddRoom"
        />
        <wd-img
          v-else
          width="34rpx"
          height="34rpx"
          src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/increase.png"
          mode="aspectFit"
          custom-class="shrink-0"
        />
      </view>
    </view>
    <wd-form ref="form" :model="model">
      <view v-for="(item, index) in props.roomNum" :key="item">
        <view class="flex items-center justify-between mt-[28rpx]">
          <view class="flex items-center text-[30rpx] leading-[45rpx]">房间{{ item }}</view>
          <view
            class="flex items-center"
            @click="
              handleTogglePeople(index, model.nameList[index].length > 1 ? 'decrease' : 'increase')
            "
          >
            <view
              class="mr-[8rpx] text-[#803B00] text-[28rpx] leading-[45rpx]"
              v-if="model.nameList[index].length > 1"
            >
              移除同住人
            </view>
            <view class="mr-[8rpx] text-[#803B00] text-[28rpx] leading-[45rpx]" v-else>
              添加同住人
            </view>
            <wd-img
              width="40rpx"
              height="40rpx"
              src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/luxury-travel/prople-icon.png"
              mode="aspectFit"
              custom-class="shrink-0"
            />
          </view>
        </view>
        <view
          class="border-x-0 border-b-0 border-t-[2rpx] border-solid border-[#F3F4F8] mt-[27rpx]"
        ></view>
        <view v-for="(item2, indx) in model.nameList[index]" :key="indx">
          <view class="flex items-start gap-[30rpx]">
            <view class="flex-1">
              <wd-input
                label-width="60rpx"
                :label="'姓'"
                :maxlength="40"
                custom-class="!px-0"
                :custom-input-class="
                  model.nameList[index][indx].firstNameIsError ? '!bg-[rgba(255,66,34,0.1)]' : ''
                "
                custom-label-class="is-required"
                v-model="model.nameList[index][indx].firstName"
                :prop="`nameList.${index}.${indx}.firstName`"
                @blur="handleBlur(`nameList.${index}.${indx}.firstName`)"
                placeholder="ZHANG"
                :rules="[
                  {
                    required: false,
                    validator: (val) => validatorName(val, index, indx, '姓', 'firstNameIsError'),
                  },
                ]"
              />
            </view>
            <view class="flex-1">
              <wd-input
                label-width="60rpx"
                label="名"
                :maxlength="40"
                custom-class="!px-0"
                :custom-input-class="
                  model.nameList[index][indx].lastNameIsError ? '!bg-[rgba(255,66,34,0.1)]' : ''
                "
                custom-label-class="is-required"
                @blur="handleBlur(`nameList.${index}.${indx}.lastName`)"
                v-model="model.nameList[index][indx].lastName"
                :prop="`nameList.${index}.${indx}.lastName`"
                placeholder="WUJI"
                :rules="[
                  {
                    required: false,
                    validator: (val) => validatorName(val, index, indx, '名', 'lastNameIsError'),
                  },
                ]"
              />
            </view>
          </view>
          <view class="border-x-0 border-b-0 border-t-[2rpx] border-solid border-[#F3F4F8]"></view>
        </view>
      </view>
      <wd-input
        label="手机号"
        label-width="130rpx"
        :minlength="6"
        :maxlength="18"
        custom-class="!px-0"
        :custom-input-class="model.phoneIsError ? '!bg-[rgba(255,66,34,0.1)]' : ''"
        custom-label-class="is-required"
        @blur="handleBlur(`phone`)"
        v-model="model.phone"
        prop="phone"
        type="number"
        placeholder="请输入手机号"
        :rules="[{ required: false, validator: phoneValidator }]"
      ></wd-input>
      <view class="border-x-0 border-b-0 border-t-[2rpx] border-solid border-[#F3F4F8]"></view>
      <wd-input
        label-width="150rpx"
        label="酒店会员号"
        :maxlength="40"
        custom-class="!px-0"
        v-model="model.hotelMembershipNo"
        prop="hotelMembershipNo"
        type="number"
        placeholder="号码无效将导致酒店退单"
      />
    </wd-form>
  </view>
</template>

<script setup lang="ts">
import { isMobile } from '@/utils/validator'
const props = defineProps<{
  roomNum: number
}>()

const emit = defineEmits<{
  (e: 'updateRoomNum', value: number): void
}>()

const model = reactive<{
  phone: string
  phoneIsError: boolean
  hotelMembershipNo: string
  nameList: any
}>({
  phone: '',
  phoneIsError: false,
  hotelMembershipNo: '',
  nameList: [
    [
      {
        firstName: '',
        lastName: '',
        firstNameIsError: false,
        lastNameIsError: false,
      },
    ],
  ],
})

const validatorName = (
  val: string,
  index: number,
  indx: number,
  name: string,
  variableName: string,
) => {
  if (!val) {
    model.nameList[index][indx][variableName] = true
    return Promise.reject(new Error(`请输入${name}`))
  }
  const userNameArr = []
  let currentName = ''
  model.nameList.forEach((room, roomIndex) => {
    room.forEach((item, itemIndex) => {
      if (roomIndex === index && itemIndex === indx) {
        currentName = item.firstName + item.lastName
      } else {
        userNameArr.push(item.firstName + item.lastName)
      }
    })
  })
  if (userNameArr.includes(currentName)) {
    model.nameList[index][indx][variableName] = true
    return Promise.reject(new Error('入住人姓名不可重复'))
  }
  model.nameList[index][indx][variableName] = false
  return Promise.resolve()
}
const phoneValidator = (val) => {
  if (!val) {
    model.phoneIsError = true
    return Promise.reject(new Error(`手机号码不得为空`))
  }
  const result = isMobile(val)
  if (!result) {
    model.phoneIsError = true
    return Promise.reject(new Error('请输入正确的手机号'))
  }
  model.phoneIsError = false
  return Promise.resolve()
}

const handleBlur = (prop: string) => {
  form.value!.validate(prop)
}

const handleAddRoom = () => {
  emit('updateRoomNum', props.roomNum + 1)
  model.nameList.push([
    {
      firstName: '',
      lastName: '',
    },
  ])
}
const handleRemoveRoom = () => {
  emit('updateRoomNum', props.roomNum - 1)
  model.nameList.pop()
}

const handleTogglePeople = (index: number, type: string) => {
  if (type === 'increase') {
    model.nameList[index].push({
      firstName: '',
      lastName: '',
    })
  } else {
    model.nameList[index].pop()
  }
}

const form = ref()

const handleSubmit = () => {
  return new Promise((resolve, reject) => {
    form.value
      .validate()
      .then(({ valid, errors }) => {
        if (valid) {
          resolve(model)
        } else {
          resolve(false)
        }
      })
      .catch((error) => {
        reject(error)
      })
  })
}

defineExpose({
  handleSubmit,
})
</script>
<style lang="scss" scoped></style>
