<template>
    <div class="home-main">
        <div class="classification">
            <div class="row" v-for="item in btnTitle">
                <div class="row-btn">
                    <el-button type="primary" class="btn" @click="goToPage(item.letfT)">{{item.letfT}}</el-button>
                </div>
                <div class="row-btn">
                    <el-button type="primary" class="btn" @click="goToPage(item.midTitle)">{{item.midTitle}}</el-button>
                </div>
                <div class="row-btn">
                    <el-button type="primary" class="btn" @click="goToPage(item.rightTitle)"
                        v-if="item.rightTitle !== ''">{{item.rightTitle}}</el-button>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts">
import { defineComponent, reactive, toRefs } from 'vue';
import { useRouter } from 'vue-router';
export default defineComponent({
    setup() {
        const router = useRouter();
        let state = reactive({
            btnTitle: [
                { letfT: "公司直招", midTitle: "外企", rightTitle: "电子商务" },
                { letfT: "智能制造", midTitle: "远程办公", rightTitle: "区块链" },
                { letfT: "快速消费品", midTitle: "电子烟", rightTitle: "半导体" },
                { letfT: "急招岗位", midTitle: "面试辅导", rightTitle: "" }

            ]
        })

        let goToPage = (type: string) => {
            console.log(type)
            switch (type) {
                case '公司直招':
                    router.push({ name: 'company' })
                    break;
                case '外企':
                    router.push({ name: 'foreign-enterprise' })
                    break;
                case '电子商务':
                    router.push({ name: 'Internet-company' })
                    break;
                case '智能制造':
                    router.push({ name: 'Intelligent-manufacturing' })
                    break;
                case '远程办公':
                    router.push({ name: 'remote-office' })
                    break;
                case '区块链':
                    router.push({ name: 'blockchain' })
                    break;
                case '快速消费品':
                    router.push({ name: 'consumer-goods' })
                    break;
                case '电子烟':
                    router.push({ name: 'electronic-cigarette' })
                    break;
                case '半导体':
                    router.push({ name: 'semiconductor' })
                    break;
                case '急招岗位':
                    router.push({ name: 'urgent-positions' })
                    break;
                case '面试辅导':
                    router.push({ name: 'Interview-guidance' })
                    break;
            }
        }
        return {
            ...toRefs(state),
            goToPage
        }
    }
})
</script>
<style scoped>
.row-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
}

.row {
    background: 'red';
    width: 100%;
    height: 45px;
    display: flex;
    margin-bottom: 20px;
}

.btn {
    width: 446px;
    height: 45px;
}

.el-row {
    margin-bottom: 20px;
}

.el-row:last-child {
    margin-bottom: 0;
}

.el-col {
    border-radius: 4px;
}

.item {
    width: 437.75px;
    height: 40px;
    margin: 0px 10px 15px 0px;
    display: inline-block;
}

.home-main {
    width: 100%;
    height: 277px;
    background: #4993f4;
    display: flex;
    justify-content: center;
    align-items: center;
}

.classification {
    width: 98%;
    height: 277px;
    background: #fff;
}
</style>