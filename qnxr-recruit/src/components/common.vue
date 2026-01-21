<template>
    <div style="background: #fff;width: 98%;text-align: center;">
        <span style="position: absolute;left: 19px;color: aqua;cursor: pointer;" @click="goBack">《首页</span>
        <span style="font-size: 22px; font-weight: 500;color: #333;">{{title}}</span>
    </div>
    <div class="mian" :style="{height:_height+'px'}">
        <el-collapse v-model="activeName" accordion>
            <el-collapse-item v-for="item in arr" title="Consistency" :name="item.id" @click="choose(item.id)">
                <template #title>
                    <el-image style="height: 60px; width: 60px;" :src="item.url" />
                    <span class="subTitle"> {{item.title}}</span>
                </template>
                <collapseItemIitle />
                <collapse-item-button />
            </el-collapse-item>
        </el-collapse>
    </div>
</template>
<script lang="ts">
import collapseItemIitle from './collapse-item-title.vue';
import collapseItemButton from './collapse-item-button.vue';
import { defineComponent, toRefs, reactive } from 'vue';
import { useRouter } from 'vue-router';
export default defineComponent({
    components: {
        collapseItemIitle,
        collapseItemButton
    },
    props: ['companyList', '_hegiht', 'title'],
    setup(props, ctx) {
        let arr = JSON.parse(JSON.stringify(props.companyList))
        const router = useRouter();
        let state = reactive({
            _height: props._hegiht,
            activeName: null,
            title: props.title
        })
        const choose = (num: number) => {
            state._height = state.activeName ? 1217 : props._hegiht
        }
        const goBack = () => {
            router.push({ name: 'home' })
        }
        return {
            ...toRefs(state),
            choose,
            goBack,
            arr,
        }
    }
})
</script>
<style scoped>
.subTitle {
    width: 350px;
    height: 80px;
    color: #000000;
    font-size: 13px;
    margin: 0px 0px 0px 15px;
    display: flex;
    justify-items: center;
    align-items: center;
}

.mian {
    width: 98%;
    /* height: 1217px; */
    background: #fff;
}

/deep/ .el-collapse-item__header {
    height: 80px;
}
</style>