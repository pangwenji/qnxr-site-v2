<template>
    <div class="conn">
        <div class="con-box">
            <common :companyList="foreignData" :_hegiht="_hegiht" :title="title" />
        </div>
    </div>
</template>
<script lang="ts">
import { defineComponent } from 'vue';
import { storeToRefs } from 'pinia';
import { useStore } from '../../store/store';
import common from '../../components/common.vue'
//height: 1458px;
export default defineComponent({
    components: {
        common
    },
    setup() {
        const Store = useStore();
        const { foreignData } = storeToRefs(Store);
        return {
            foreignData,
            _hegiht: 1458,
            title: "外企"
        }
    }
})
</script>
<style scoped>
.con-box {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.conn {
    width: 100%;
}
</style>