<template>
    <div class="contanier">
        <div class="box">
            <div class="left">
                <a-image :width="200" :src="logo" />
            </div>
            <div class="main">
                <div class="home">首页</div>
                <div class="about">关于</div>
                <div class="product">产品特点</div>
                <div class="price">定价</div>
                <div class="technology">技术支持</div>
                <div class="more">
                    <a-dropdown>
                        <a class="ant-dropdown-link" @click.prevent>
                            更多
                            <DownOutlined />
                        </a>
                        <template #overlay>
                            <a-menu>
                                <a-menu-item>
                                    <a href="javascript:;" class="a-menu-item">关于公司</a>
                                </a-menu-item>
                                <a-menu-item>
                                    <a href="javascript:;">联系方式</a>
                                </a-menu-item>
                                <a-menu-item>
                                    <a href="javascript:;">登录</a>
                                </a-menu-item>
                                <a-menu-item>
                                    <a href="javascript:;">注册</a>
                                </a-menu-item>
                            </a-menu>
                        </template>
                    </a-dropdown>
                </div>
            </div>
            <div class="rigth">
                <div class="rigth-content">
                    <div class="sigin">登录</div>
                    <div class="register">注册</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
    import { defineComponent } from 'vue'
    import { DownOutlined } from '@ant-design/icons-vue'
    import logo from '@/assets/logo/logo.png'
    export default defineComponent({
        name: 'Header',
        components: { DownOutlined },
        setup() {
            return {
                logo,
            }
        },
    })
</script>

<style lang="scss" scoped>
    @import '@/styles/home/home.scss';
</style>
