<template>
    <div class="conn">
        <div class="con-box">
            <common :companyList="companyList" :_hegiht="_hegiht" />
        </div>
    </div>
</template>
<script lang="ts">
import { defineComponent } from 'vue';
import { storeToRefs } from 'pinia';
import { useStore } from '../../store/store';
import common from '../../components/common.vue'

export default defineComponent({
    components: {
        common
    },
    setup() {
        const Store = useStore();
        const { companyList } = storeToRefs(Store);
        return {
            companyList,
            _hegiht: 814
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