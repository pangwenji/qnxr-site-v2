import { defineStore } from 'pinia';

export const useStore = defineStore('company', {
    state: () => ({

        companyList: [
            { title: "aftership", url: "", id: 1 },
            { title: "映客", url: "", id: 2 },
            { title: "满帮集团", url: "", id: 3 },
            { title: "比心网络", url: "", id: 4 },
            { title: "有信科技", url: "", id: 5 },
            { title: "乐易网络", url: "", id: 6 },
            { title: "北京鼎石纵横科技", url: "", id: 7 },
            { title: "火线安全", url: "", id: 8 },
            { title: "轻流", url: "", id: 9 },
            { title: "带动热潮", url: "", id: 10 },
        ],
        foreignData: [
            { title: "特斯拉（Tesla）", url: "https://neitui123.com/logo/tesla.png", id: 1 },
            { title: "Microsoft（微软）", url: "https://neitui123.com/logo/microsoft.png", id: 2 },
            { title: "Paypal（贝宝）", url: "https://neitui123.com/logo/paypal.png", id: 3 },
            { title: "Shopee（虾皮）", url: "https://neitui123.com/logo/shopee.png", id: 4 },
            { title: "Siemens（西门子）", url: "https://neitui123.com/logo/siemens.png", id: 5 },
            { title: "Zoom", url: "https://neitui123.com/logo/zoom.png", id: 6 },
            { title: "Coupang（酷澎）", url: "https://neitui123.com/logo/coupang.png", id: 7 },
            { title: "Cisco（思科）", url: "https://neitui123.com/logo/cisco.png", id: 8 },
            { title: "Honeywell（霍尼韦尔）", url: "https://neitui123.com/logo/honeywell.png", id: 9 },
            { title: "CitiBank（花旗银行）", url: "https://neitui123.com/logo/citybank.png", id: 10 },
            { title: "HSBC（汇丰银行）", url: "https://neitui123.com/logo/hsbc.png", id: 10 },
            { title: "AWS（亚马逊云科技）", url: "https://neitui123.com/logo/aws.png", id: 10 },
            { title: "nvidia（英伟达）", url: "	https://neitui123.com/logo/nvidia.png", id: 10 },
            { title: "WeWork", url: "https://neitui123.com/logo/wework.png", id: 10 },
            { title: "Bosch（博世）", url: "https://neitui123.com/logo/bosch.png", id: 10 },
            { title: "Schneider Electric SA（施耐德）", url: "https://neitui123.com/logo/schneider.png", id: 10 },
            { title: "Eaton（伊顿电气）", url: "https://neitui123.com/logo/eaton.png", id: 10 },
            { title: "Ford（福特汽车）", url: "https://neitui123.com/logo/ford.png", id: 10 },

        ],
        intellgentData: [
            { title: "Tineco（添可智能科技）", url: "https://neitui123.com/logo/tineco.png", id: 1 },
            { title: "大疆科技", url: "https://neitui123.com/logo/dajiang.png", id: 1 },
            { title: "Insta360 影石", url: "https://neitui123.com/logo/insta360.png", id: 1 },
            { title: "云鲸智能", url: "https://neitui123.com/logo/yunjing.png", id: 1 },
            { title: "酷赛集团", url: "https://neitui123.com/logo/kusai.png", id: 1 },
            { title: "上海有个机器人有限公司", url: "https://neitui123.com/logo/yogo.png", id: 1 },
        ],
        remove_work: [
            { title: "秘猿科技", url: "	https://neitui123.com/logo/cryptape.png", id: 1 },

        ],
        blockchain: [
            { title: "欧科云链", url: "https://neitui123.com/logo/oukeyunlian.png", id: 1 },
            { title: "寺信（亿锦）", url: "https://neitui123.com/logo/sixin.png", id: 2 },
        ],
        goods: [
            { title: "Unilever（联合利华）", url: "	https://neitui123.com/logo/unilever.png", id: 1 },
        ],
        cigarette: [
            { title: "RELX悦刻-雾芯科技", url: "https://neitui123.com/logo/wuxin.png", id: 1 },
        ],
        semiconductor: [
            { title: "安谋科技", url: "	https://neitui123.com/logo/anmou.png", id: 1 },
            { title: "豪威集团", url: "https://neitui123.com/logo/haowei.png", id: 2 },
        ],
        urgent: [
            { title: "ZOOM", url: "", id: 1 },
            { title: "Lazada", url: "", id: 2 },
            { title: "爱数（招聘Go开发）", url: "", id: 3 },
        ],
        guidance: [
            { title: "前端开发", url: "", id: 1 },
            { title: "Go开发", url: "", id: 2 },
        ]

    }),
    actions: {},
    getters: {}
})