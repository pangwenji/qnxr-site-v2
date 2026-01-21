<template>
    <div class="new-home">
        <!-- 导航栏 -->
        <header class="header">
            <div class="header-container">
                <div class="logo">
                    <img src="../../assets/logo/logo.png" alt="Logo" />
                    <span class="logo-text">青年夏日</span>
                </div>
                <nav class="nav">
                    <a href="#home" class="nav-link">首页</a>
                    <a href="#about" class="nav-link">关于我们</a>
                    <a href="#support" class="nav-link">支持我们</a>
                    <a href="#download" class="nav-link">下载APP</a>
                </nav>
            </div>
        </header>

        <!-- Hero 区域 -->
        <section class="hero" id="home">
            <div class="hero-container">
                <div class="hero-content">
                    <h1 class="hero-title">
                        <span class="title-line">欢迎来到</span>
                        <span class="title-highlight">青年夏日科技</span>
                    </h1>
                    <p class="hero-subtitle">致力于为用户提供优质的技术服务与产品体验</p>
                    <div class="hero-actions">
                        <a-button type="primary" size="large" @click="scrollToSupport">
                            支持我们
                        </a-button>
                        <a-button size="large" @click="scrollToDownload">下载APP</a-button>
                    </div>
                </div>
                <div class="hero-image">
                    <div class="floating-card">
                        <div class="card-icon">🚀</div>
                        <div class="card-text">创新科技</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 关于我们 -->
        <section class="about" id="about">
            <div class="about-container">
                <h2 class="section-title">关于我们</h2>
                <p class="section-subtitle">专注于技术创新与用户体验</p>

                <div class="about-grid">
                    <div class="about-card">
                        <div class="card-icon-wrapper">
                            <span class="card-emoji">💡</span>
                        </div>
                        <h3 class="card-title">创新理念</h3>
                        <p class="card-desc">持续探索前沿技术，为用户带来创新体验</p>
                    </div>

                    <div class="about-card">
                        <div class="card-icon-wrapper">
                            <span class="card-emoji">🎯</span>
                        </div>
                        <h3 class="card-title">专业团队</h3>
                        <p class="card-desc">经验丰富的技术团队，提供专业服务</p>
                    </div>

                    <div class="about-card">
                        <div class="card-icon-wrapper">
                            <span class="card-emoji">🌟</span>
                        </div>
                        <h3 class="card-title">用户至上</h3>
                        <p class="card-desc">以用户需求为核心，打造优质产品</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- 支持我们 / 打赏区域 -->
        <section class="support" id="support">
            <div class="support-container">
                <h2 class="section-title">支持我们</h2>
                <p class="section-subtitle">您的支持是我们前进的动力</p>

                <div class="donation-card">
                    <div class="donation-icon">❤️</div>
                    <h3 class="donation-title">感谢您的慷慨支持</h3>
                    <p class="donation-desc">您的每一份支持都将帮助我们提供更好的服务</p>

                    <div class="amount-input-wrapper">
                        <a-input-number
                            v-model:value="donationAmount"
                            :min="0.01"
                            :max="10000"
                            :step="0.01"
                            :precision="2"
                            size="large"
                            class="amount-input"
                            placeholder="请输入金额"
                        >
                            <template #prefix>¥</template>
                        </a-input-number>
                    </div>

                    <div class="quick-amounts">
                        <a-button
                            v-for="amount in quickAmounts"
                            :key="amount"
                            :type="donationAmount === amount ? 'primary' : 'default'"
                            @click="donationAmount = amount"
                        >
                            ¥{{ amount }}
                        </a-button>
                    </div>

                    <a-button
                        type="primary"
                        size="large"
                        block
                        :disabled="!donationAmount || donationAmount < 0.01"
                        @click="showPaymentModal"
                        class="donate-btn"
                    >
                        立即支付
                    </a-button>
                </div>
            </div>
        </section>

        <!-- 小程序入口 -->
        <MiniProgramQR />

        <!-- APP下载 -->
        <section id="download">
            <AppDownload />
        </section>

        <!-- 页脚 -->
        <footer class="footer">
            <div class="footer-container">
                <div class="footer-content">
                    <div class="footer-section">
                        <h4 class="footer-title">关于我们</h4>
                        <p class="footer-text">广州市青年夏日科技有限公司</p>
                        <p class="footer-text">致力于提供优质的技术服务</p>
                    </div>

                    <div class="footer-section">
                        <h4 class="footer-title">联系方式</h4>
                        <p class="footer-text">邮箱: contact@qnxr.com</p>
                        <p class="footer-text">电话: 400-123-4567</p>
                    </div>

                    <div class="footer-section">
                        <h4 class="footer-title">快速链接</h4>
                        <a href="#home" class="footer-link">首页</a>
                        <a href="#about" class="footer-link">关于我们</a>
                        <a href="#support" class="footer-link">支持我们</a>
                    </div>
                </div>

                <div class="footer-bottom">
                    <p class="copyright">© 2024 广州市青年夏日科技有限公司 版权所有</p>
                </div>
            </div>
        </footer>

        <!-- 支付弹窗 -->
        <PaymentModal
            v-model="paymentModalVisible"
            :amount="donationAmount"
            @success="handlePaymentSuccess"
        />
    </div>
</template>

<script lang="ts" setup>
    import { ref } from 'vue'
    import { message } from 'ant-design-vue'
    import PaymentModal from '@/components/PaymentModal.vue'
    import AppDownload from '@/components/AppDownload.vue'
    import MiniProgramQR from '@/components/MiniProgramQR.vue'

    const donationAmount = ref<number>(1)
    const quickAmounts = [0.01, 0.1, 1, 2, 3]
    const paymentModalVisible = ref(false)

    const showPaymentModal = () => {
        if (!donationAmount.value || donationAmount.value < 0.01) {
            message.warning('请输入有效的金额（最低0.01元）')
            return
        }
        paymentModalVisible.value = true
    }

    const handlePaymentSuccess = () => {
        message.success('感谢您的支持！')
        donationAmount.value = 1
    }

    const scrollToSupport = () => {
        document.getElementById('support')?.scrollIntoView({ behavior: 'smooth' })
    }

    const scrollToDownload = () => {
        document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })
    }
</script>

<style lang="scss" scoped>
    .new-home {
        min-height: 100vh;
        background: #fff;
    }

    // 导航栏
    .header {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        z-index: 1000;

        .header-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 16px 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;

            .logo {
                display: flex;
                align-items: center;
                gap: 12px;

                img {
                    height: 36px;
                }

                .logo-text {
                    font-size: 20px;
                    font-weight: 700;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
            }

            .nav {
                display: flex;
                gap: 32px;

                .nav-link {
                    color: #333;
                    text-decoration: none;
                    font-weight: 500;
                    transition: color 0.3s;

                    &:hover {
                        color: #667eea;
                    }
                }
            }
        }
    }

    // Hero 区域
    .hero {
        padding: 120px 24px 80px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;

        .hero-container {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 60px;

            .hero-content {
                flex: 1;

                .hero-title {
                    font-size: 56px;
                    font-weight: 800;
                    line-height: 1.2;
                    margin-bottom: 24px;

                    .title-line {
                        display: block;
                        font-size: 32px;
                        opacity: 0.9;
                    }

                    .title-highlight {
                        display: block;
                        background: linear-gradient(to right, #fff, #e0e7ff);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        background-clip: text;
                    }
                }

                .hero-subtitle {
                    font-size: 20px;
                    opacity: 0.9;
                    margin-bottom: 32px;
                    line-height: 1.6;
                }

                .hero-actions {
                    display: flex;
                    gap: 16px;

                    :deep(.ant-btn) {
                        height: 48px;
                        padding: 0 32px;
                        font-size: 16px;
                        font-weight: 600;
                        border-radius: 24px;
                    }

                    :deep(.ant-btn-primary) {
                        background: white;
                        color: #667eea;
                        border: none;

                        &:hover {
                            background: #f0f0f0;
                        }
                    }

                    :deep(.ant-btn-default) {
                        background: transparent;
                        color: white;
                        border: 2px solid white;

                        &:hover {
                            background: rgba(255, 255, 255, 0.1);
                        }
                    }
                }
            }

            .hero-image {
                flex: 1;
                display: flex;
                justify-content: center;

                .floating-card {
                    background: rgba(255, 255, 255, 0.15);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 24px;
                    padding: 60px;
                    text-align: center;
                    animation: float 3s ease-in-out infinite;

                    .card-icon {
                        font-size: 120px;
                        margin-bottom: 20px;
                    }

                    .card-text {
                        font-size: 24px;
                        font-weight: 600;
                    }
                }
            }
        }
    }

    @keyframes float {
        0%,
        100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-20px);
        }
    }

    // 关于我们
    .about {
        padding: 80px 24px;
        background: #f8f9fa;

        .about-container {
            max-width: 1200px;
            margin: 0 auto;
            text-align: center;

            .about-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 32px;
                margin-top: 48px;

                .about-card {
                    background: white;
                    padding: 40px 32px;
                    border-radius: 16px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
                    transition:
                        transform 0.3s,
                        box-shadow 0.3s;

                    &:hover {
                        transform: translateY(-8px);
                        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
                    }

                    .card-icon-wrapper {
                        margin-bottom: 20px;

                        .card-emoji {
                            font-size: 64px;
                        }
                    }

                    .card-title {
                        font-size: 24px;
                        font-weight: 700;
                        color: #333;
                        margin-bottom: 12px;
                    }

                    .card-desc {
                        font-size: 16px;
                        color: #666;
                        line-height: 1.6;
                    }
                }
            }
        }
    }

    // 支持我们
    .support {
        padding: 80px 24px;
        background: white;

        .support-container {
            max-width: 600px;
            margin: 0 auto;
            text-align: center;

            .donation-card {
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                padding: 48px 40px;
                border-radius: 24px;
                box-shadow: 0 20px 60px rgba(245, 87, 108, 0.3);
                margin-top: 48px;

                .donation-icon {
                    font-size: 72px;
                    margin-bottom: 20px;
                    animation: heartbeat 1.5s ease-in-out infinite;
                }

                .donation-title {
                    font-size: 28px;
                    font-weight: 700;
                    color: white;
                    margin-bottom: 12px;
                }

                .donation-desc {
                    font-size: 16px;
                    color: rgba(255, 255, 255, 0.9);
                    margin-bottom: 32px;
                }

                .amount-input-wrapper {
                    margin-bottom: 20px;

                    :deep(.amount-input) {
                        width: 100%;

                        .ant-input-number-input {
                            height: 56px;
                            font-size: 24px;
                            font-weight: 600;
                            text-align: center;
                        }
                    }
                }

                .quick-amounts {
                    display: flex;
                    gap: 12px;
                    justify-content: center;
                    margin-bottom: 24px;
                    flex-wrap: wrap;

                    :deep(.ant-btn) {
                        background: rgba(255, 255, 255, 0.2);
                        border: 1px solid rgba(255, 255, 255, 0.3);
                        color: white;
                        font-weight: 600;

                        &:hover {
                            background: rgba(255, 255, 255, 0.3);
                        }

                        &.ant-btn-primary {
                            background: white;
                            color: #f5576c;
                            border: none;
                        }
                    }
                }

                .donate-btn {
                    height: 56px;
                    font-size: 18px;
                    font-weight: 700;
                    border-radius: 28px;
                    background: white;
                    color: #f5576c;
                    border: none;

                    &:hover:not(:disabled) {
                        background: #f0f0f0;
                    }
                }
            }
        }
    }

    @keyframes heartbeat {
        0%,
        100% {
            transform: scale(1);
        }
        25% {
            transform: scale(1.1);
        }
        50% {
            transform: scale(1);
        }
    }

    // 通用样式
    .section-title {
        font-size: 42px;
        font-weight: 700;
        color: #2c3e50;
        margin-bottom: 12px;
    }

    .section-subtitle {
        font-size: 18px;
        color: #7f8c8d;
        margin-bottom: 24px;
    }

    // 页脚
    .footer {
        background: #2c3e50;
        color: white;
        padding: 60px 24px 24px;

        .footer-container {
            max-width: 1200px;
            margin: 0 auto;

            .footer-content {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 40px;
                margin-bottom: 40px;

                .footer-section {
                    .footer-title {
                        font-size: 18px;
                        font-weight: 700;
                        margin-bottom: 16px;
                    }

                    .footer-text {
                        color: rgba(255, 255, 255, 0.7);
                        margin-bottom: 8px;
                        line-height: 1.6;
                    }

                    .footer-link {
                        display: block;
                        color: rgba(255, 255, 255, 0.7);
                        text-decoration: none;
                        margin-bottom: 8px;
                        transition: color 0.3s;

                        &:hover {
                            color: white;
                        }
                    }
                }
            }

            .footer-bottom {
                border-top: 1px solid rgba(255, 255, 255, 0.1);
                padding-top: 24px;
                text-align: center;

                .copyright {
                    color: rgba(255, 255, 255, 0.6);
                    font-size: 14px;
                }
            }
        }
    }

    // 响应式
    @media (max-width: 968px) {
        .header {
            .header-container {
                .nav {
                    display: none;
                }
            }
        }

        .hero {
            .hero-container {
                flex-direction: column;
                text-align: center;

                .hero-content {
                    .hero-title {
                        font-size: 40px;
                    }

                    .hero-actions {
                        justify-content: center;
                    }
                }
            }
        }
    }
</style>
