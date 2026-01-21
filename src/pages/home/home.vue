<template>
    <!-- 顶部-->
    <div class="home-main">
        <div>
            <Header />
        </div>
        <div class="home-main-content">
            <div class="top">
                <div class="top-title">
                    <h1 class="text">深度学习&HPC模型管理平台</h1>
                </div>
                <div class="top-subTile">
                    深度学习模型管理平台，为您提供深度学习模型管理、模型训练、模型评估、模型应用等一系列服务。
                </div>
                <div class="top-btn">
                    <a-button type="primary">演示系统</a-button>
                </div>
            </div>
            <div class="bottom">
                <div class="bottom-images">
                    <a-image src="../../../src/assets/image/hero-image.png" />
                </div>
            </div>
            <div class="calculate">
                <div class="calculate-title">
                    <div class="calculate-title-product">
                        <span class="text">认识我们的产品</span>
                    </div>
                    <div class="calculate-title-component">
                        <span class="text">兼容HPC超算组件支持</span>
                    </div>
                    <div class="calculate-title-content">
                        <span class="text">
                            拥有可视化平台，集成 web
                            shell、文件管理、作业提交、可视化应用等一站式服务
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <div class="verious-icon">
            <div class="version-icon-top">
                <div class="ctx">
                    <span class="ctx-span" @click="isShowImage('saas')">
                        <SvgIcon style="width: 20px; height: 20px" name="saas"></SvgIcon>
                        <p class="text">Ai平台</p>
                    </span>
                    <span class="ctx-span" @click="isShowImage('business')">
                        <SvgIcon style="width: 32px; height: 20px" name="buisness"></SvgIcon>
                        <p class="text">区块链交易</p>
                    </span>
                    <span class="ctx-span" @click="isShowImage('software')">
                        <SvgIcon style="width: 20px; height: 20px" name="sofeware"></SvgIcon>
                        <p class="text">模型与数据</p>
                    </span>
                    <span class="ctx-span" @click="isShowImage('mobile')">
                        <SvgIcon style="width: 20px; height: 20px" name="mobileApp"></SvgIcon>
                        <p class="text">移动端训练</p>
                    </span>
                </div>
            </div>
            <div class="version-icon-bottom">
                <div v-if="saas" class="ctg">
                    <img class="ctg-svg" src="../../assets/image/about-image.png" alt="" />
                </div>
                <div v-if="buisness" class="ctg">
                    <img class="ctg-svg" src="../../assets/image/hero-image.png" alt="" />
                </div>
                <div v-if="sofeware" class="ctg">
                    <img class="ctg-svg" src="../../assets/image/about-image.png" alt="" />
                </div>
                <div v-if="mobileApp" class="ctg">
                    <img class="ctg-svg" src="../../assets/image/hero-image.png" alt="" />
                </div>
            </div>
        </div>
        <div class="mian-feature">
            <div class="mian-feature-title">
                <div>
                    <span class="software">我们的核心功能</span>
                </div>
                <div>
                    <span class="saasfeature">SaaS 特性</span>
                </div>
                <div>
                    <span class="message-form">
                        平台面向人工智能研究中的数据处理、算法开发、模型训练、算力管理和推理应用等各个流程的技术难点，研发了包括一站式算法开发平台、高性能分布式深度学习框架、先进算法模型库、视觉模型炼知平台、数据可视化分析平台等一系列平台及工具
                    </span>
                </div>
            </div>
            <div class="card">
                <div class="card-row">
                    <div class="row-image">
                        <SvgIcon name="download"></SvgIcon>
                    </div>
                    <div class="row-title">SaaS 专注</div>
                    <div class="row-text">
                        模型高效分布式训练、数据处理和可视分析、模型炼知和轻量化等技术上形成独特优势，目前已在产学研等各领域近千家单位及个人提供AI应用赋能
                    </div>
                </div>
                <div class="card-row">
                    <div class="row-image">
                        <SvgIcon name="develpoer"></SvgIcon>
                    </div>
                    <div class="row-title">开发者友好</div>
                    <div class="row-text">
                        新增自动机器学习、新增预训练模型、新增创建自定义数据集生成版本、数据功能（数据管理）；
                        、数据可视平台开源。
                    </div>
                </div>
                <div class="card-row">
                    <div class="row-image">
                        <SvgIcon name="essential"></SvgIcon>
                    </div>
                    <div class="row-title">效率组件</div>
                    <div class="row-text">
                        新增远程连接、支持本地环境开发；新增资源占用监控功能；新增图像语义、文本分类、分词等多种标注工具；预置12种先进模型优化算法；支持CV和NLP模型量化、蒸馏、剪枝；
                        兼容多框架，支持训练过程实时可视化。
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-row">
                    <div class="row-image">
                        <SvgIcon name="customize"></SvgIcon>
                    </div>
                    <div class="row-title">轻松自定义</div>
                    <div class="row-text">
                        新增多个计算机视觉领域的算法和算子；深度学习框架、数据管理、训练管理等模块性能优化。
                    </div>
                </div>
                <div class="card-row">
                    <div class="row-image">
                        <SvgIcon name="design"></SvgIcon>
                    </div>
                    <div class="row-title">高质量模型</div>
                    <div class="row-text">
                        新增模型炼知及重组功能； 框架更新（兼容性、多设备适 配、Global算子支持等）；
                        天枢命令行升级，提升数据集导 入性能。
                    </div>
                </div>
                <div class="card-row">
                    <div class="row-image">
                        <SvgIcon name="updates"></SvgIcon>
                    </div>
                    <div class="row-title">最新功能</div>
                    <div class="row-text">
                        新增点云场景、标注服务（数据 管理模块）； 训练管理、镜像管理、数据管理
                        功能优化；
                    </div>
                </div>
            </div>
        </div>

        <!-- Testimonials -->
        <div class="testimoial">
            <div class="testimoial-top">
                <span class="testimoial-top-title">致谢</span>
                <span class="testimoial-top-context">来自客户的评价</span>
                <span class="testimoial-top-con">
                    平台面向人工智能研究中的数据处理、算法开发、模型训练、算力管理和推理应用等各个流程的技术难点，研发了包括一站式算法开发平台、高性能分布式深度学习框架、先进算法模型库、视觉模型炼知平台、数据可视化分析平台等一系列平台及工具
                </span>
            </div>
            <div class="testimoial-bottom">
                <div class="testimoial-bottom-cart">
                    <div class="testimoial-bottom-box">
                        <div class="testimoial-bottom-box-content">
                            <div class="testimoial-row-top">
                                <div class="avator">
                                    <div class="avator-right">
                                        <img
                                            width="50"
                                            height="50"
                                            src="../../assets/image/author-01.png"
                                            alt=""
                                        />
                                    </div>
                                    <div class="username-content">
                                        <span class="title">杭州客户</span>
                                        <span class="subTitle">汪先生</span>
                                    </div>
                                </div>
                                <div class="row-right">
                                    <div class="start-content">
                                        <span v-for="item in 5" class="start-item">
                                            <SvgIcon
                                                style="width: 18px; height: 16px; color: #fbb040"
                                                name="start"
                                            ></SvgIcon>
                                        </span>
                                    </div>
                                    <div class="start-text">客户评价</div>
                                </div>
                            </div>
                            <div class="testimoial-row-bottom">
                                <span>很好的深度学习平台</span>
                            </div>
                        </div>
                    </div>
                    <div class="testimoial-bottom-box">
                        <div class="testimoial-bottom-box-content">
                            <div class="testimoial-row-top">
                                <div class="avator">
                                    <div class="avator-right">
                                        <img
                                            width="50"
                                            height="50"
                                            src="../../assets/image/author-01.png"
                                            alt=""
                                        />
                                    </div>
                                    <div class="username-content">
                                        <span class="title">洪先生</span>
                                        <span class="subTitle">Ai工程师</span>
                                    </div>
                                </div>
                                <div class="row-right">
                                    <div class="start-content">
                                        <span v-for="item in 5" class="start-item">
                                            <SvgIcon
                                                style="width: 18px; height: 16px; color: #fbb040"
                                                name="start"
                                            ></SvgIcon>
                                        </span>
                                    </div>
                                    <div class="start-text">客户评价</div>
                                </div>
                            </div>
                            <div class="testimoial-row-bottom">
                                <span>很好的深度学习平台</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="testimoial-bottom-cart">
                    <div class="testimoial-bottom-box">
                        <div class="testimoial-bottom-box-content">
                            <div class="testimoial-row-top">
                                <div class="avator">
                                    <div class="avator-right">
                                        <img
                                            width="50"
                                            height="50"
                                            src="../../assets/image/author-01.png"
                                            alt=""
                                        />
                                    </div>
                                    <div class="username-content">
                                        <span class="title">包先生</span>
                                        <span class="subTitle">研究大数据的学生</span>
                                    </div>
                                </div>
                                <div class="row-right">
                                    <div class="start-content">
                                        <span v-for="item in 5" class="start-item">
                                            <SvgIcon
                                                style="width: 18px; height: 16px; color: #fbb040"
                                                name="start"
                                            ></SvgIcon>
                                        </span>
                                    </div>
                                    <div class="start-text">客户评价</div>
                                </div>
                            </div>
                            <div class="testimoial-row-bottom">
                                <span>提供了很完善的数据和训练方向</span>
                            </div>
                        </div>
                    </div>
                    <div class="testimoial-bottom-box">
                        <div class="testimoial-bottom-box-content">
                            <div class="testimoial-row-top">
                                <div class="avator">
                                    <div class="avator-right">
                                        <img
                                            width="50"
                                            height="50"
                                            src="../../assets/image/author-01.png"
                                            alt=""
                                        />
                                    </div>
                                    <div class="username-content">
                                        <span class="title">企业客户李先生</span>
                                        <span class="subTitle">客户评价</span>
                                    </div>
                                </div>
                                <div class="row-right">
                                    <div class="start-content">
                                        <span v-for="item in 5" class="start-item">
                                            <SvgIcon
                                                style="width: 18px; height: 16px; color: #fbb040"
                                                name="start"
                                            ></SvgIcon>
                                        </span>
                                    </div>
                                    <div class="start-text">客户评价</div>
                                </div>
                            </div>
                            <div class="testimoial-row-bottom">
                                <span>非常完善精准的企业级平台</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- Affordable Pricing -->
        <div class="affordablepricing">
            <div class="affordablepricing-top">
                <span class="title">价格实惠</span>
                <span class="subTitle">定价</span>
                <span class="content">
                    平台面向人工智能研究中的数据处理、算法开发、模型训练、算力管理和推理应用等各个流程的技术难点，研发了包括一站式算法开发平台、高性能分布式深度学习框架、先进算法模型库、视觉模型炼知平台、数据可视化分析平台等一系列平台及工具
                </span>
            </div>
            <div class="affordablepricing-bottom">
                <div class="box">
                    <div class="box-item">
                        <div class="box-item-content">
                            <div class="top">
                                <div class="title">
                                    <span class="moneny">$49</span>
                                    <span class="unit">/月</span>
                                </div>
                                <div class="text">
                                    <span class="context">深度学习平台</span>
                                </div>
                            </div>
                            <div class="bottom">
                                <p class="text">所有UI组件</p>
                                <p class="text">无限制项目数量</p>
                                <p class="text">商业版授权</p>
                                <p class="text">技术支持</p>
                                <p class="text">免费更换模型</p>
                                <p class="text">免费训练时长</p>
                            </div>
                            <div class="buttom">
                                <a-button
                                    type="primary"
                                    style="width: 336px; height: 45px; background-color: #4a6cf7"
                                >
                                    马上购买
                                </a-button>
                            </div>
                        </div>
                    </div>
                    <div class="box-svg">
                        <SvgIcon
                            style="width: 37px; height: 154px; float: right"
                            name="react"
                        ></SvgIcon>
                    </div>
                </div>

                <div class="box">
                    <div class="box-item">
                        <div class="box-item-content">
                            <div class="top">
                                <div class="title">
                                    <span class="moneny">$49</span>
                                    <span class="unit">/月</span>
                                </div>
                                <div class="text">
                                    <span class="context">深度学习平台</span>
                                </div>
                            </div>
                            <div class="bottom">
                                <p class="text">所有UI组件</p>
                                <p class="text">无限制项目数量</p>
                                <p class="text">商业版授权</p>
                                <p class="text">技术支持</p>
                                <p class="text">免费更换模型</p>
                                <p class="text">免费训练时长</p>
                            </div>
                            <div class="buttom">
                                <a-button
                                    type="primary"
                                    style="width: 336px; height: 45px; background-color: #4a6cf7"
                                >
                                    马上购买上
                                </a-button>
                            </div>
                        </div>
                    </div>
                    <div class="box-svg">
                        <SvgIcon
                            style="width: 37px; height: 154px; float: right"
                            name="react"
                        ></SvgIcon>
                    </div>
                </div>

                <div class="box">
                    <div class="box-item">
                        <div class="box-item-content">
                            <div class="top">
                                <div class="title">
                                    <span class="moneny">$49</span>
                                    <span class="unit">/月</span>
                                </div>
                                <div class="text">
                                    <span class="context">深度学习平台</span>
                                </div>
                            </div>
                            <div class="bottom">
                                <p class="text">所有UI组件</p>
                                <p class="text">无限制项目数量</p>
                                <p class="text">商业版授权</p>
                                <p class="text">技术支持</p>
                                <p class="text">免费更换模型</p>
                                <p class="text">免费训练时长</p>
                            </div>
                            <div class="buttom">
                                <a-button
                                    type="primary"
                                    style="width: 336px; height: 45px; background-color: #4a6cf7"
                                >
                                    马上购买上
                                </a-button>
                            </div>
                        </div>
                    </div>
                    <div class="box-svg">
                        <SvgIcon
                            style="width: 37px; height: 154px; float: right"
                            name="react"
                        ></SvgIcon>
                    </div>
                </div>
            </div>
        </div>
        <div class="brand">
            <div class="brand-content">
                <span class="text">
                    <SvgIcon style="width: 160px; height: 41.6px" name="uideck"></SvgIcon>
                </span>
                <span class="text">
                    <SvgIcon style="width: 160px; height: 41.6px" name="tailgrids"></SvgIcon>
                </span>
                <span class="text">
                    <SvgIcon style="width: 160px; height: 41.6px" name="lineicons"></SvgIcon>
                </span>
                <span class="text">
                    <SvgIcon style="width: 160px; height: 41.6px" name="ayroui"></SvgIcon>
                </span>
                <span class="text">
                    <SvgIcon style="width: 160px; height: 41.6px" name="plainadmin"></SvgIcon>
                </span>
            </div>
        </div>
        <div class="blog">
            <div class="content">
                <p class="updates">深度学习模型管理平台</p>
                <p class="from">优势</p>
                <p class="item">
                    平台面向人工智能研究中的数据处理、算法开发、模型训练、算力管理和推理应用等各个流程的技术难点，研发了包括一站式算法开发平台、高性能分布式深度学习框架、先进算法模型库、视觉模型炼知平台、数据可视化分析平台等一系列平台及工具
                </p>
            </div>
            <div class="pirture">
                <div class="item">
                    <div class="top">
                        <img
                            width="383.99px"
                            height="230.39px"
                            src="../../assets/image/blog-01.jpg"
                            alt=""
                        />
                    </div>
                    <div class="middle">
                        <div class="btn">Computer</div>
                        <div class="title">现代化web UI 组件</div>
                        <div class="ctx">非常美观雅致</div>
                    </div>
                    <div class="bottom">
                        <div class="bottom-left">
                            <div style="margin-right: 5px">
                                <img src="../../assets/image/author-011.png" alt="" />
                            </div>
                            <div class="tip">
                                <p class="username">By 北京李小姐</p>
                                <p class="desc">图形设计师</p>
                            </div>
                        </div>
                        <div class="bottom-right">
                            <p
                                style="
                                    margin: 0px;
                                    padding: 0px;
                                    font-size: 14px;
                                    font-weight: 500;
                                    color: #090e34;
                                "
                            >
                                Date
                            </p>
                            <p style="margin: 0px; padding: 0px; color: #959cb1; font-size: 12px">
                                9.15 2022
                            </p>
                        </div>
                    </div>
                </div>

                <div class="item">
                    <div class="top">
                        <img
                            width="383.99px"
                            height="230.39px"
                            src="../../assets/image/blog-01.jpg"
                            alt=""
                        />
                    </div>
                    <div class="middle">
                        <div class="btn">设置理念</div>
                        <div class="title">模型训练</div>
                        <div class="ctx">提升设计技能的极致体验</div>
                    </div>
                    <div class="bottom">
                        <div class="bottom-left">
                            <div style="margin-right: 5px">
                                <img src="../../assets/image/author-011.png" alt="" />
                            </div>
                            <div class="tip">
                                <p class="username">深圳陈小姐</p>
                                <p class="desc">产品经理</p>
                            </div>
                        </div>
                        <div class="bottom-right">
                            <p
                                style="
                                    margin: 0px;
                                    padding: 0px;
                                    font-size: 14px;
                                    font-weight: 500;
                                    color: #090e34;
                                "
                            >
                                日期
                            </p>
                            <p style="margin: 0px; padding: 0px; color: #959cb1; font-size: 12px">
                                9.17 2022
                            </p>
                        </div>
                    </div>
                </div>

                <div class="item">
                    <div class="top">
                        <img
                            width="383.99px"
                            height="230.39px"
                            src="../../assets/image/blog-01.jpg"
                            alt=""
                        />
                    </div>
                    <div class="middle">
                        <div class="btn">开发</div>
                        <div class="title">更快，便宜的训练体验</div>
                        <div class="ctx">非常快速的训练过程，可视化</div>
                    </div>
                    <div class="bottom">
                        <div class="bottom-left">
                            <div style="margin-right: 5px">
                                <img src="../../assets/image/author-011.png" alt="" />
                            </div>
                            <div class="tip">
                                <p class="username">南京 郝先生</p>
                                <p class="desc">App Developer</p>
                            </div>
                        </div>
                        <div class="bottom-right">
                            <p
                                style="
                                    margin: 0px;
                                    padding: 0px;
                                    font-size: 14px;
                                    font-weight: 500;
                                    color: #090e34;
                                "
                            >
                                Date
                            </p>
                            <p style="margin: 0px; padding: 0px; color: #959cb1; font-size: 12px">
                                9.15, 2022
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div style="display: flex; justify-content: center; align-items: center">
            <div class="contact">
                <div class="title">
                    <p class="top">需要帮助?</p>
                    <div class="middle">联系我们</div>
                    <p class="bottom">
                        平台面向人工智能研究中的数据处理、算法开发、模型训练、算力管理和推理应用等各个流程的技术难点，研发了包括一站式算法开发平台、高性能分布式深度学习框架、先进算法模型库、视觉模型炼知平台、数据可视化分析平台等一系列平台及工具
                    </p>
                </div>
                <div class="contact-bottom">
                    <div class="items">
                        <div class="row">
                            <div class="firstname">
                                <p>
                                    姓名
                                    <span style="color: red">*</span>
                                </p>
                                <a-input class="input" placeholder="Basic usage" />
                            </div>
                            <div class="firstname">
                                <p>
                                    电子邮箱
                                    <span style="color: red">*</span>
                                </p>
                                <a-input class="input" placeholder="Basic usage" />
                            </div>
                        </div>
                        <div class="row">
                            <div class="firstname">
                                <p>
                                    手机号码
                                    <span style="color: red">*</span>
                                </p>
                                <a-input class="input" placeholder="Basic usage" />
                            </div>
                            <div class="firstname">
                                <!-- <p>First Name <span class="start">*</span></p> -->
                                <!-- <a-input class="input" placeholder="Basic usage" /> -->
                            </div>
                        </div>
                    </div>
                    <div class="row-text">
                        <p>
                            申请信息
                            <span style="color: red">*</span>
                        </p>
                        <a-textarea
                            style="width: 737px; height: 60px"
                            placeholder="请输入你的申请信息"
                        />
                    </div>
                    <div class="summit">
                        <a-button
                            style="
                                width: 193.5px;
                                height: 56px;
                                font-weight: 500;
                                font-size: 1rem;
                                margin-top: 20px;
                            "
                            type="primary"
                        >
                            提交
                        </a-button>
                    </div>
                </div>
            </div>
        </div>
        <div class="bottom-blue">
            <div class="svg">
                <SvgIcon style="width: 1170px; height: 162.5px" name="updateemail"></SvgIcon>
                <div class="svg-content">
                    <div class="left">
                        <span class="text">想获取最新的Demo?</span>
                    </div>
                    <div class="right">
                        <div class="lft">
                            <a-input class="lft-input" placeholder="输入你的邮箱" />
                        </div>
                        <div class="rig">
                            <span>发送</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="box-bottom">
            <div class="left">
                <div>
                    <img width="43.44px" height="36px" src="../../assets/logo/logo.png" alt="" />
                </div>
                <div class="text">广州市青年夏日科技有限公司版权所有 2022网页模板</div>
            </div>
            <div class="left">
                <p class="link">快速入口</p>
                <div class="left-middle">
                    <span class="txt">联系方式</span>
                    <span class="txt">关于我们</span>
                    <span class="txt">疑问咨询</span>
                    <span class="txt">技术支持</span>
                </div>
            </div>
            <div class="right-text-svg">
                <p class="link">关注我们</p>
                <div class="right-text-svg-contact">
                    <span style="flex: 1">
                        <SvgIcon
                            style="width: 9px; height: 18px; color: #959cb1"
                            class="svgicon"
                            name="facebook"
                        ></SvgIcon>
                    </span>
                    <span style="flex: 1">
                        <SvgIcon
                            style="width: 17.5px; height: 13.3px; color: #959cb1"
                            name="feiqiu"
                        ></SvgIcon>
                    </span>
                    <span style="flex: 1">
                        <SvgIcon
                            style="width: 13.33px; height: 22; color: #959cb1"
                            name="play"
                        ></SvgIcon>
                    </span>
                    <span style="flex: 1">
                        <SvgIcon
                            style="width: 15.42px; height: 15.42px; color: #959cb1"
                            name="in"
                        ></SvgIcon>
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
    import { defineComponent, reactive, onMounted, toRefs } from 'vue'
    import Header from './components/header/header.vue'
    export default defineComponent({
        components: { Header },
        setup() {
            const state = reactive({
                saas: true,
                buisness: false,
                sofeware: false,
                mobileApp: false,
            })
            const isShowImage = (type: string) => {
                console.log(type)
                switch (type) {
                    case 'saas':
                        state.saas = true
                        state.buisness = false
                        state.sofeware = false
                        state.mobileApp = false
                        break
                    case 'business':
                        state.saas = false
                        state.buisness = true
                        state.sofeware = false
                        state.mobileApp = false
                        break
                    case 'software':
                        console.log('是否道理')
                        state.saas = false
                        state.buisness = false
                        state.sofeware = true
                        state.mobileApp = false
                        break
                    case 'mobile':
                        state.saas = false
                        state.buisness = false
                        state.sofeware = false
                        state.mobileApp = true
                        break
                    default:
                }
            }
            return {
                ...toRefs(state),
                isShowImage,
            }
        },
    })
</script>

<style lang="scss" scoped>
    @import '@/styles/home/home.scss';
</style>
