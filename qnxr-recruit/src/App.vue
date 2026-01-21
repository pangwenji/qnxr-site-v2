
<template>
	<div class="container">
		<div class="container-header">
			<div class="top-text">
				<p style="margin: 0;">「内推找工作，就找</p>
				<p class="myname"><span class="name">万能的内推君</span>」</p>
			</div>
		</div>
		<div class="container-box">
			<div class="tips-header">
				<span class="process">内推流程</span>
			</div>
			<div class="tips-header-images">
				<div class="qrcode-img">
					<img width="177px" height="177px" src="https://neitui123.com/img/qrcode.25d2d89.jpg" alt="">
					<div class="qrcode-text">欢迎关注我们的公众号</div>
				</div>
			</div>
			<div class="tips-main">
				<div class="tips-body">
					<div class="serial-number">1
						<div class="number-banner"></div>
					</div>
					<div class="serial-text">
						滑动网页到底部，找到目标公司和岗位，将岗位截图。
					</div>
				</div>
				<div class="tips-body">
					<div class="serial-number">2
						<div class="number-banner"></div>
					</div>
					<div class="serial-text">
						将岗位截图和您的简历发送给我们的服务号（微信：<span class="text">neituijun1,</span> 或
						<span class="text">neituijun2</span>），我们会将您的简历内推到对应公司。
					</div>
				</div>
			</div>
			<div class="attention-text">
				<div class="tips-text-header">注意事项：</div>
				<p class="tips-text-body">1. 上面的服务微信加一个即可，不需重复添加。。</p>
				<p class="tips-text-body">2. 内推全流程不收费，完全免费。</p>
				<p class="tips-text-body">3. 内推君保证，不会将您的简历乱投或泄露。</p>
				<p class="tips-text-body">4. 您可随时私信我们（微信：<span class="text">neituijun1,</span>或 <span
						class="text">neituijun2</span>）查询面试进度。</p>
				<p class="tips-text-body">5. 除了下面名单中的公司，还有更多的公司我们还在拓展中，敬请期待。</p>
			</div>
			<router-view />
			<div class="footer">
				<div class="container-footer">
					<div><img class="footer-image" src="https://neitui123.com/img/qrcode.25d2d89.jpg" alt=""></div>
					<div>欢迎关注我们的公众号</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">

</script>

<style scoped>
.main-item {
	width: 100%;
	height: 250px;
	background: #ffff;
}

.main-content {
	width: 100%;
	height: 250px;
	background: #4993f4;
	display: flex;
	justify-content: center;
	align-items: center;
}

.footer-image {
	width: 177px;
	height: 177px;
}

.footer {
	width: 100%;
	height: 264.4px;
	background-color: #4993f4;
	justify-content: center;
	display: flex;
}

.container-footer {
	width: 1489.2px;
	height: 239.4px;
	background: #fff;
	justify-content: center;
	display: flex;
	align-items: center;
	flex-direction: column;
}

.attention-text {
	width: 1489.2px;
	height: 185.8px;
	color: #333333;
	background: #fff;
}

.tips-text-body {
	font-size: 12px;
	color: #333;
	margin-bottom: 8px;
	line-height: 20px;
	font-weight: 400;
	width: 1459.2px;
	height: 20px;
	font-size: 12px;
	margin: 0px 0px 8px;
	padding-left: 21px;
}

.tips-text-header {
	font-size: 14px;
	color: #333;
	font-weight: 600;
	margin-bottom: 10px;
	margin-top: 6px;
	text-align: center;
	width: 1459.2px;
	height: 19.2px;
	margin: 6px 0px 10px;
}

.text {
	color: #ee3737;
	font-size: 14px;
	font-weight: bold;
}

.serial-text {
	margin-left: 14px;
	font-size: 14px;
	margin-top: 4px;
}

.number-banner {
	width: 20px;
	height: 20px;
	background: #ffc359;
	opacity: .27;
	border-radius: 10px;
	position: absolute;
	bottom: 8px;
	left: 5px;
}

.serial-number {
	font-size: 32px;
	font-weight: 600;
	color: #f8ca11;
	position: relative
}

.tips-body {
	display: flex;
	align-items: center;
}

.tips-main {
	width: 1459.2px;
	height: 81.8px;
	padding: 15px;
	color: #333333;
	font-size: 12px;
	background: #fff;
}

.qrcode-text {
	width: 180px;
	height: 19.2px;
	color: #333333;
	margin: 14px 0px 0px;
	font-size: 14px;
	display: flex;
	justify-content: center;
	align-items: center;
}

.qrcode-img {
	width: 179px;
	height: 183px;
	border: 1px dashed #000;
}

.tips-header-images {
	width: 1489.2px;
	height: 249.2px;
	background: #fff;
	display: flex;
	justify-content: center;
	align-items: center;
}

.process {
	width: 88px;
	height: 36.2px;
	color: #333333;
	font-size: 22px;
}

.container {
	width: 100%;
	box-sizing: border-box;
	margin: 0;
}

.container-header {
	width: 100%;
	height: 224px;
	background: #4993f4 url(//www.neitui123.com/img/desc.8374613.png) no-repeat;
	background-size: contain;
	display: flex;
	align-items: center;
	padding-left: 6px;
}

.top-text {
	font-size: 21px;
	font-weight: 600;
	color: #fff;
}

.myname {
	margin-top: 9px;
	text-align: center;
	margin-left: 18px;
	font-size: 30px;
}

.name {
	color: #ffed00;
	font-weight: bolder;
}

.container-box {
	height: 100%;
	width: 100%;
	background: #4993f4;
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
}

.tips-header {
	width: 1489.2px;
	height: 38.6px;
	padding: 28px 0px 0px;
	background: #fff;
	text-align: center;
	border-radius: 10px 10px 0px 0px;
}
</style>
