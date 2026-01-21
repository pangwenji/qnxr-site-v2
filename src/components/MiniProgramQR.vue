<template>
    <div class="miniprogram-section">
        <div class="miniprogram-container">
            <div class="miniprogram-content">
                <h3 class="miniprogram-title">微信小程序</h3>
                <p class="miniprogram-desc">扫码体验小程序版本</p>
                <div class="miniprogram-features">
                    <div class="feature-item">
                        <span class="feature-icon">⚡</span>
                        <span class="feature-text">无需下载</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon">🚀</span>
                        <span class="feature-text">即扫即用</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon">💡</span>
                        <span class="feature-text">轻量便捷</span>
                    </div>
                </div>
            </div>

            <div class="miniprogram-qr">
                <div class="qr-wrapper">
                    <div class="qr-placeholder">
                        <svg viewBox="0 0 100 100" width="180" height="180">
                            <rect x="0" y="0" width="100" height="100" fill="#fff" />
                            <!-- 简化的二维码图案 -->
                            <rect x="5" y="5" width="25" height="25" fill="#000" />
                            <rect x="70" y="5" width="25" height="25" fill="#000" />
                            <rect x="5" y="70" width="25" height="25" fill="#000" />
                            <rect x="10" y="10" width="15" height="15" fill="#fff" />
                            <rect x="75" y="10" width="15" height="15" fill="#fff" />
                            <rect x="10" y="75" width="15" height="15" fill="#fff" />
                            <rect x="15" y="15" width="5" height="5" fill="#000" />
                            <rect x="80" y="15" width="5" height="5" fill="#000" />
                            <rect x="15" y="80" width="5" height="5" fill="#000" />
                            <!-- 随机点 -->
                            <rect x="40" y="10" width="5" height="5" fill="#000" />
                            <rect x="50" y="10" width="5" height="5" fill="#000" />
                            <rect x="60" y="15" width="5" height="5" fill="#000" />
                            <rect x="40" y="20" width="5" height="5" fill="#000" />
                            <rect x="55" y="25" width="5" height="5" fill="#000" />
                            <rect x="35" y="35" width="30" height="30" rx="5" fill="#07c160" />
                            <path
                                d="M45 50 L50 55 L60 42"
                                stroke="#fff"
                                stroke-width="3"
                                fill="none"
                                stroke-linecap="round"
                            />
                        </svg>
                    </div>
                    <p class="qr-tip">使用微信扫一扫</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
    // 可以在这里添加实际的小程序二维码URL
</script>

<style lang="scss" scoped>
    .miniprogram-section {
        padding: 80px 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

        .miniprogram-container {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 60px;

            .miniprogram-content {
                flex: 1;
                color: white;

                .miniprogram-title {
                    font-size: 42px;
                    font-weight: 700;
                    margin-bottom: 16px;
                    background: linear-gradient(to right, #fff, #e0e7ff);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .miniprogram-desc {
                    font-size: 18px;
                    margin-bottom: 32px;
                    opacity: 0.9;
                }

                .miniprogram-features {
                    display: flex;
                    gap: 24px;
                    flex-wrap: wrap;

                    .feature-item {
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        padding: 12px 20px;
                        background: rgba(255, 255, 255, 0.15);
                        backdrop-filter: blur(10px);
                        border-radius: 24px;
                        border: 1px solid rgba(255, 255, 255, 0.2);

                        .feature-icon {
                            font-size: 24px;
                        }

                        .feature-text {
                            font-size: 16px;
                            font-weight: 500;
                        }
                    }
                }
            }

            .miniprogram-qr {
                .qr-wrapper {
                    text-align: center;

                    .qr-placeholder {
                        background: white;
                        padding: 20px;
                        border-radius: 20px;
                        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                        display: inline-block;
                        animation: float 3s ease-in-out infinite;
                    }

                    .qr-tip {
                        margin-top: 16px;
                        color: white;
                        font-size: 16px;
                        font-weight: 500;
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
            transform: translateY(-10px);
        }
    }

    @media (max-width: 968px) {
        .miniprogram-section {
            .miniprogram-container {
                flex-direction: column;
                text-align: center;

                .miniprogram-content {
                    .miniprogram-features {
                        justify-content: center;
                    }
                }
            }
        }
    }
</style>
