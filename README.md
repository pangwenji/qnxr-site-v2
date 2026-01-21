# 青年夏日官网前端项目

## 开发环境

### 安装依赖

```bash
npm install --global yarn
```

### WSL 环境启动（推荐）

```bash
wsl -d WSL2-ubuntu2004-cuda
cd /mnt/e/0000qnxr_py_program/qnxr-website-svc/qnxr-site/
rm -rf node_modules package-lock.json
npm install
yarn run dev --host 0.0.0.0
```

### Windows 环境启动

```bash
cd E:\0000qnxr_py_program\qnxr-website-svc\qnxr-site
npm install
npm run dev
```

访问：http://localhost:5173

## 生产环境

- 后端 API 地址：https://2dshuziren2.qnxr.ltd
- 前端部署地址：https://www.qnxr.ltd

## 打包部署

```bash
# 清理并重新安装依赖
rm -rf node_modules package-lock.json
npm install

# 打包（会自动使用 .env.production 配置）
npm run build

# 部署到服务器
mkdir -p /home/luyanjie/qnxrh5/
cp -r dist/* /home/luyanjie/qnxrh5/
```

## 环境变量说明

项目使用环境变量来区分开发和生产环境的 API 地址：

- **`.env.development`**: 开发环境配置（使用 Vite 代理，相对路径）
  ```
  VITE_API_BASE_URL=
  ```

- **`.env.production`**: 生产环境配置（直接访问后端 API，完整 URL）
  ```
  VITE_API_BASE_URL=https://2dshuziren2.qnxr.ltd
  ```

### 工作原理

- **开发环境**：`VITE_API_BASE_URL` 为空，使用相对路径（如 `/alipay/xxx`），Vite 代理会将请求转发到后端
- **生产环境**：`VITE_API_BASE_URL` 为完整 URL，直接访问后端 API（如 `https://2dshuziren2.qnxr.ltd/alipay/xxx`）

## 注意事项

1. **跨平台问题**：如果在 Windows 和 WSL 之间切换，需要删除 `node_modules` 并重新安装依赖
2. **后端路径**：后端控制器路径已统一为小写 `/alipay`（不是 `/aliPay`）
3. **CORS 配置**：生产环境需要确保后端配置了正确的 CORS 策略
