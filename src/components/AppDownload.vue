<template>
    <div class="app-download">
        <h3 class="download-title">下载我们的APP</h3>
        <p class="download-desc">随时随地，便捷体验</p>

        <div class="download-buttons">
            <a href="#" class="download-btn android" @click.prevent="handleDownload('android')">
                <div class="btn-icon">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                        <path
                            d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-2.86-1.21-6.08-1.21-8.94 0L5.65 5.67c-.19-.28-.54-.37-.83-.22-.3.16-.42.54-.26.85l1.84 3.18C2.92 11.03 1 14.22 1 17.8h22c0-3.58-1.92-6.77-5.4-8.32zM7.43 15.5c-.63 0-1.14-.51-1.14-1.14 0-.63.51-1.14 1.14-1.14.63 0 1.14.51 1.14 1.14 0 .63-.51 1.14-1.14 1.14zm9.14 0c-.63 0-1.14-.51-1.14-1.14 0-.63.51-1.14 1.14-1.14.63 0 1.14.51 1.14 1.14 0 .63-.51 1.14-1.14 1.14z"
                        />
                    </svg>
                </div>
                <div class="btn-text">
                    <span class="platform">Android</span>
                    <span class="action">立即下载</span>
                </div>
            </a>

            <a href="#" class="download-btn ios" @click.prevent="handleDownload('ios')">
                <div class="btn-icon">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                        <path
                            d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
                        />
                    </svg>
                </div>
                <div class="btn-text">
                    <span class="platform">iOS</span>
                    <span class="action">App Store</span>
                </div>
            </a>

            <a href="#" class="download-btn harmony" @click.prevent="handleDownload('harmony')">
                <div class="btn-icon">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                        <path
                            d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 2.18l8 3.6v8.72c0 4.42-3.05 8.58-7 9.83V4.18z"
                        />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                </div>
                <div class="btn-text">
                    <span class="platform">鸿蒙</span>
                    <span class="action">HarmonyOS</span>
                </div>
            </a>
        </div>
    </div>
</template>

<script lang="ts" setup>
    import { message } from 'ant-design-vue'

    const handleDownload = (platform: string) => {
        message.info(
            `正在准备${platform === 'android' ? 'Android' : platform === 'ios' ? 'iOS' : '鸿蒙'}版本下载...`
        )
        // 这里可以添加实际的下载链接
    }
</script>

<style lang="scss" scoped>
    .app-download {
        text-align: center;
        padding: 60px 20px;
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);

        .download-title {
            font-size: 32px;
            font-weight: 700;
            color: #2c3e50;
            margin-bottom: 12px;
        }

        .download-desc {
            font-size: 16px;
            color: #7f8c8d;
            margin-bottom: 40px;
        }

        .download-buttons {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;

            .download-btn {
                display: flex;
                align-items: center;
                padding: 16px 28px;
                border-radius: 12px;
                text-decoration: none;
                transition: all 0.3s;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                min-width: 180px;

                &:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
                }

                &.android {
                    background: linear-gradient(135deg, #3ddc84 0%, #2db872 100%);
                    color: white;
                }

                &.ios {
                    background: linear-gradient(135deg, #000000 0%, #434343 100%);
                    color: white;
                }

                &.harmony {
                    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
                    color: white;
                }

                .btn-icon {
                    margin-right: 12px;
                    display: flex;
                    align-items: center;
                }

                .btn-text {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;

                    .platform {
                        font-size: 18px;
                        font-weight: 600;
                        line-height: 1.2;
                    }

                    .action {
                        font-size: 12px;
                        opacity: 0.9;
                    }
                }
            }
        }
    }

    @media (max-width: 768px) {
        .app-download {
            .download-buttons {
                flex-direction: column;
                align-items: center;

                .download-btn {
                    width: 100%;
                    max-width: 300px;
                }
            }
        }
    }
</style>
