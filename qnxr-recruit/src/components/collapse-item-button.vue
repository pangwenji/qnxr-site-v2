<template>
    <div class="btn">
        <div style="width: 95%;">
            <el-button style="width: 271px; margin-top: 10px;    margin-left: 11px;" v-for="item in arr "
                type="primary">
                {{item.title}}</el-button>
        </div>
    </div>
</template>
<script lang="ts">
import { defineComponent, reactive, toRefs } from 'vue';
export default defineComponent({
    setup() {
        let state = reactive({
            arr: [
                { title: "前端", url: "" },
                { title: "安卓", url: "" },
                { title: "Go", url: "" },
                { title: "算法", url: "" },
                { title: "Java", url: "" },
                { title: "C++", url: "" },
                { title: "IOS", url: "" },
                { title: "产品", url: "" },
                { title: "运营", url: "" },
                { title: "大数据", url: "" },
                { title: "项目", url: "" },
                { title: "设计", url: "" },
                { title: "交互", url: "" },
                { title: "财务", url: "" },
                { title: "数据库", url: "" },
                { title: "行政", url: "" },
                { title: "总监", url: "" },
                { title: "测试", url: "" },
                { title: "分析", url: "" },
                { title: "架构师", url: "" },
                { title: "社招入口", url: "" },
                { title: "校招入口", url: "" },
            ]
        })
        return {
            ...toRefs(state)
        }
    }
})
</script>

<style scoped>
.btn {
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>