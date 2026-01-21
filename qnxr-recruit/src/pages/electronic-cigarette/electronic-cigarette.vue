<template>
    <div class="conn">
        <div class="con-box">
            <common :companyList="cigarette" :_hegiht="_hegiht" :title="title" />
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
        const { cigarette } = storeToRefs(Store);
        return {
            cigarette,
            _hegiht: 75,
            title: "电子烟"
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