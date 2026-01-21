<template>
    <a-modal
        v-model:visible="visible"
        title="选择支付方式"
        :footer="null"
        @cancel="handleCancel"
        width="400px"
    >
        <div class="payment-modal">
            <div class="amount-display">
                <p class="label">支付金额</p>
                <p class="amount">¥{{ amount }}</p>
            </div>

            <div class="payment-methods">
                <div
                    class="payment-method"
                    :class="{ active: selectedMethod === 'alipay' }"
                    @click="selectMethod('alipay')"
                >
                    <div class="method-icon alipay-icon">
                        <svg viewBox="0 0 1024 1024" width="48" height="48">
                            <path
                                d="M1024 701.9v162.8c0 88.3-71.7 160-160 160H160c-88.3 0-160-71.7-160-160V159.3c0-88.3 71.7-160 160-160h704c88.3 0 160 71.7 160 160v542.6z"
                                fill="#009FE8"
                            />
                            <path
                                d="M1024 701.9c-80.7-52.4-351.9-222.7-432.6-272.8-11.7-7.3-24.4-10.9-37.1-10.9-12.7 0-25.4 3.6-37.1 10.9-80.7 50.1-351.9 220.4-432.6 272.8V159.3c0-88.3 71.7-160 160-160h704c88.3 0 160 71.7 160 160v542.6z"
                                fill="#FFFFFF"
                                opacity=".1"
                            />
                            <path
                                d="M512 551.4c-12.7 0-25.4-3.6-37.1-10.9L85.3 270.1v592.6c0 88.3 71.7 160 160 160h533.4c88.3 0 160-71.7 160-160V270.1L549.1 540.5c-11.7 7.3-24.4 10.9-37.1 10.9z"
                                fill="#FFFFFF"
                            />
                        </svg>
                    </div>
                    <div class="method-info">
                        <p class="method-name">支付宝</p>
                        <p class="method-desc">扫码支付</p>
                    </div>
                    <div class="method-check" v-if="selectedMethod === 'alipay'">✓</div>
                </div>

                <div
                    class="payment-method"
                    :class="{ active: selectedMethod === 'wechat' }"
                    @click="selectMethod('wechat')"
                >
                    <div class="method-icon wechat-icon">
                        <svg viewBox="0 0 1024 1024" width="48" height="48">
                            <path
                                d="M1024 512c0 282.8-229.2 512-512 512S0 794.8 0 512 229.2 0 512 0s512 229.2 512 512z"
                                fill="#09BB07"
                            />
                            <path
                                d="M690.1 417.8c-12.7 0-25.2 1.1-37.4 3.1 33.4-155.7-135.8-238.9-254.2-184.6-52.6 24.1-93.5 67.8-115.7 123.1-22.2 55.3-21.8 116.3 1.2 171.2 39.8 94.9 146.4 143.8 245.5 112.5 18.5-5.8 36.1-14.3 52.3-25.1l99.4 49.7-24.9-99.6c58.4-37.1 95.5-101.5 95.5-173.8 0-4.5-0.2-9-0.5-13.4-19.5 22.9-48.3 36.9-61.2 36.9z"
                                fill="#FFFFFF"
                            />
                        </svg>
                    </div>
                    <div class="method-info">
                        <p class="method-name">微信支付</p>
                        <p class="method-desc">扫码支付</p>
                    </div>
                    <div class="method-check" v-if="selectedMethod === 'wechat'">✓</div>
                </div>
            </div>

            <a-button
                type="primary"
                block
                size="large"
                :loading="loading"
                @click="handlePay"
                :disabled="!selectedMethod"
            >
                确认支付
            </a-button>
        </div>
    </a-modal>

    <!-- 二维码展示弹窗 -->
    <a-modal
        v-model:visible="qrVisible"
        :title="qrTitle"
        :footer="null"
        @cancel="handleQrCancel"
        width="400px"
    >
        <div class="qr-modal">
            <div class="qr-container">
                <img v-if="qrCodeUrl" :src="qrCodeUrl" alt="支付二维码" class="qr-image" />
                <a-spin v-else size="large" />
            </div>
            <p class="qr-tip">
                请使用{{ selectedMethod === 'alipay' ? '支付宝' : '微信' }}扫码支付
            </p>
            <p class="qr-amount">支付金额：¥{{ amount }}</p>
        </div>
    </a-modal>
</template>

<script lang="ts" setup>
    import { ref, computed } from 'vue'
    import { message } from 'ant-design-vue'

    const props = defineProps<{
        modelValue: boolean
        amount: number
    }>()

    const emit = defineEmits(['update:modelValue', 'success'])

    const visible = computed({
        get: () => props.modelValue,
        set: (val) => emit('update:modelValue', val),
    })

    const selectedMethod = ref<'alipay' | 'wechat' | null>(null)
    const loading = ref(false)
    const qrVisible = ref(false)
    const qrCodeUrl = ref('')

    const qrTitle = computed(() => {
        return selectedMethod.value === 'alipay' ? '支付宝扫码支付' : '微信扫码支付'
    })

    const selectMethod = (method: 'alipay' | 'wechat') => {
        selectedMethod.value = method
    }

    const handleCancel = () => {
        visible.value = false
        selectedMethod.value = null
    }

    const handleQrCancel = () => {
        qrVisible.value = false
        qrCodeUrl.value = ''
    }

    // 获取 API 基础 URL（生产环境使用完整 URL，开发环境使用代理）
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

    const handlePay = async () => {
        if (!selectedMethod.value) {
            message.warning('请选择支付方式')
            return
        }

        loading.value = true

        try {
            if (selectedMethod.value === 'alipay') {
                // 调用支付宝支付接口
                const response = await fetch(
                    `${API_BASE_URL}/aliPay/tradePreCreatePay?subject=打赏&total_amount=${props.amount}&body=感谢您的支持`
                )

                // 支付宝接口直接返回二维码URL字符串
                const qrUrl = await response.text()
                const cleanUrl = qrUrl.replace(/^"|"$/g, '') // 去除首尾的引号

                console.log('支付宝返回的 URL:', cleanUrl) // 调试日志

                if (cleanUrl && cleanUrl.startsWith('http')) {
                    // 使用二维码生成服务将URL转换为二维码图片
                    qrCodeUrl.value = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(cleanUrl)}`
                    visible.value = false
                    qrVisible.value = true
                } else {
                    message.error('生成支付二维码失败：返回的URL格式不正确')
                    console.error('无效的二维码 URL:', cleanUrl)
                }
            } else if (selectedMethod.value === 'wechat') {
                // 调用微信支付接口 - 使用模式二
                const response = await fetch(
                    `${API_BASE_URL}/wxPay/scanCode2?total_fee=${props.amount * 100}`
                )
                const data = await response.json()

                // 微信接口现在直接返回二维码URL
                if (data.code === 0 && data.data) {
                    // 使用在线二维码生成服务
                    qrCodeUrl.value = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(data.data)}`
                    visible.value = false
                    qrVisible.value = true
                } else {
                    message.error('生成支付二维码失败：' + (data.message || '未知错误'))
                }
            }
        } catch (error) {
            console.error('支付请求失败:', error)
            message.error('支付请求失败，请稍后重试')
        } finally {
            loading.value = false
        }
    }
</script>

<style lang="scss" scoped>
    .payment-modal {
        padding: 20px 0;

        .amount-display {
            text-align: center;
            margin-bottom: 30px;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 12px;

            .label {
                color: rgba(255, 255, 255, 0.8);
                font-size: 14px;
                margin-bottom: 8px;
            }

            .amount {
                color: #fff;
                font-size: 36px;
                font-weight: bold;
                margin: 0;
            }
        }

        .payment-methods {
            margin-bottom: 24px;

            .payment-method {
                display: flex;
                align-items: center;
                padding: 16px;
                border: 2px solid #e8e8e8;
                border-radius: 8px;
                margin-bottom: 12px;
                cursor: pointer;
                transition: all 0.3s;
                position: relative;

                &:hover {
                    border-color: #1890ff;
                    box-shadow: 0 2px 8px rgba(24, 144, 255, 0.2);
                }

                &.active {
                    border-color: #1890ff;
                    background: #f0f7ff;
                }

                .method-icon {
                    width: 48px;
                    height: 48px;
                    margin-right: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .method-info {
                    flex: 1;

                    .method-name {
                        font-size: 16px;
                        font-weight: 500;
                        margin: 0 0 4px 0;
                        color: #333;
                    }

                    .method-desc {
                        font-size: 12px;
                        color: #999;
                        margin: 0;
                    }
                }

                .method-check {
                    width: 24px;
                    height: 24px;
                    background: #1890ff;
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 14px;
                }
            }
        }
    }

    .qr-modal {
        text-align: center;
        padding: 20px 0;

        .qr-container {
            width: 280px;
            height: 280px;
            margin: 0 auto 20px;
            border: 1px solid #e8e8e8;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #fafafa;

            .qr-image {
                max-width: 100%;
                max-height: 100%;
            }
        }

        .qr-tip {
            font-size: 16px;
            color: #666;
            margin-bottom: 8px;
        }

        .qr-amount {
            font-size: 24px;
            font-weight: bold;
            color: #ff4d4f;
            margin: 0;
        }
    }
</style>
