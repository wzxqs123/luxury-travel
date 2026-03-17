<template>
  <view class="zero-privacy" :class="[{ 'zero-bottom': position == 'bottom' }]" v-if="showPrivacy">
    <view
      class="zero-privacy-container"
      :style="{ '--color': color, '--bgcolor': bgcolor, '--contenth': contentHeight }"
    >
      <view class="title">
        {{ title }}
      </view>
      <view class="content">
        {{ predesc }}
        <text @click.stop="handleOpenPrivacyContract">
          {{ privacyContractNameCustom || privacyContractName }}
        </text>
        。{{ subdesc }}
      </view>
      <view class="footer">
        <view class="btn disagree-btn" @click="handleRefuse">{{ disagreeBtnText }}</view>
        <button
          id="agree-btn"
          class="btn agree-btn"
          open-type="agreePrivacyAuthorization"
          @agreeprivacyauthorization="handleAgree"
        >
          {{ agreeBtnText }}
        </button>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'zero-privacy',
  emits: ['agree', 'disagree', 'needAuthorization'],
  props: {
    position: {
      type: String,
      default: 'center',
    },
    color: {
      type: String,
      default: '#0396FF',
    },
    bgcolor: {
      type: String,
      default: '#ffffff',
    },
    onNeed: {
      type: Boolean,
      default: true,
    },
    hideTabBar: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: '用户隐私保护提示',
    },
    predesc: {
      type: String,
      default: '在你使用 嗨行奢旅 服务之前，请仔细阅读',
    },
    subdesc: {
      type: String,
      default: '如你同意该指引，请点击“同意”开始使用本小程序。',
    },
    privacyContractNameCustom: {
      type: String,
      default: '',
    },
    agreeBtnText: {
      type: String,
      default: '同意',
    },
    disagreeBtnText: {
      type: String,
      default: '拒绝',
    },
    tips: {
      type: String,
      default: '拒绝将无法使用该功能',
    },
    contentHeight: {
      type: String,
      default: '30vh',
    },
  },
  data() {
    return {
      resolvePrivacyAuthorization: null,
      showPrivacy: false,
      privacyContractName: '', // 小程序协议名称
    }
  },
  methods: {
    open(name) {
      if (this.hideTabBar) {
        uni.hideTabBar({
          success: (res) => {
            // console.log("hideTabBar", res);
          },
          fail: (err) => {
            console.error('hideTabBar', err)
          },
        })
      }
      this.privacyContractName = name
      this.showPrivacy = true
    },
    close() {
      this.showPrivacy = false
      if (this.hideTabBar) {
        uni.showTabBar({
          success: (res) => {
            // console.log("showTabBar", res);
          },
          fail: (err) => {
            console.error('showTabBar', err)
          },
        })
      }
    },
    // 点击同意
    handleAgree() {
      // 需要用户同意隐私授权时
      if (this.onNeed) {
        this.resolvePrivacyAuthorization({
          buttonId: 'agree-btn',
          event: 'agree',
        })
      }
      this.close()
      this.$emit('agree')
    },
    // 点击取消
    handleRefuse() {
      if (this.onNeed) {
        this.resolvePrivacyAuthorization({
          event: 'disagree',
        })
      }
      this.close()
      this.$emit('disagree')
    },
    // 查看隐私协议内容
    handleOpenPrivacyContract() {
      uni.openPrivacyContract({
        success: (res) => {
          // console.log("openPrivacyContract success", res);
        },
        fail: (err) => {
          console.error('openPrivacyContract fail', err)
        },
      })
    },
    // 进入时获取隐私是否需要弹出隐私协议
    checkPrivacySetting() {
      uni.getPrivacySetting({
        success: (res) => {
          console.log('getPrivacySetting状态 false无需弹出', res.needAuthorization)
          // 如果是needAuthorization为false，无需弹出隐私协议
          //   临时取反
          if (res.needAuthorization === false) {
            this.$emit('needAuthorization', false)
            return
          }
          this.$emit('needAuthorization', true)
          if (this.onNeed) {
            uni.onNeedPrivacyAuthorization((resolve) => {
              this.open(res.privacyContractName)
              this.resolvePrivacyAuthorization = resolve
            })
          } else {
            this.open(res.privacyContractName)
          }
        },
        fail: () => {},
        complete: () => {},
      })
    },
  },
  created() {
    this.checkPrivacySetting()
  },
}
</script>

<style lang="scss">
.zero-privacy {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 99999;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  -webkit-justify-content: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  animation: fadeIn 0.2s linear both;
}

.zero-privacy-container {
  width: 580rpx;
  min-height: 400rpx;
  padding: 50rpx;
  font-size: 14px;
  background: var(--bgcolor);
  backdrop-filter: blur(10rpx); //毛玻璃属性
  border-radius: 16px;
  animation: fadeInBig 0.2s 0.2s linear both;

  .title {
    font-size: 36rpx;
    color: #333333;
    text-align: center;
  }

  .content {
    max-height: var(--contenth);
    margin-top: 36rpx;
    margin-bottom: 36rpx;
    overflow: auto;
    line-height: 50rpx;
    color: #595959;
    white-space: pre-wrap;
    text {
      color: var(--color);
    }
  }

  .footer {
    display: flex;
    justify-content: space-between;

    // 重置微信小程序的按钮样式
    button:after {
      border: none;
    }

    .btn {
      min-width: 200rpx;
      padding: 0 10rpx;
      overflow: hidden;
      font-size: 28rpx;
      line-height: 80rpx;
      text-align: center;
      text-overflow: ellipsis;
      word-break: break-all;
      white-space: nowrap;
      border-radius: 24px;
    }

    .disagree-btn {
      color: #666666;
      background-color: #f6f6f6;
    }

    .agree-btn {
      margin: 0;
      line-height: 80rpx;
      color: #2f2f2f;
      background-color: var(--color);
    }
  }
}

.zero-bottom {
  align-items: flex-end;

  .zero-privacy-container {
    width: 100%;
    padding-bottom: calc(env(safe-area-inset-bottom) + 30rpx);
    border-radius: 24px 24px 0 0;
    animation: fadeIn 0.2s linear both;
    animation: fadeInUp 0.2s 0.2s linear both;
  }

  .footer {
    padding: 0 40rpx;

    .btn {
      min-width: 250rpx;
    }
  }
}

@keyframes fadeIn {
  0% {
    opacity: 0.5;
  }

  100% {
    opacity: 1;
  }
}

@keyframes fadeInBig {
  0% {
    opacity: 0;
    transform: scale(0.5);
  }

  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }

  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
</style>
