# Social OS v3 - 部署指南

## 方案一：Docker 部署（推荐）

```bash
# 1. 在服务器上克隆/上传项目
# 2. 进入 deploy 目录
cd deploy

# 3. 构建并启动
docker compose up -d

# 访问 http://服务器IP:4000
```

## 方案二：直接 Node 部署

```bash
# 1. 安装 Node.js 20+
# 2. 安装后端依赖
cd backend
npm install --production

# 3. 构建前端（本地构建后上传）
cd frontend
npm install
npm run build

# 4. 启动
PORT=4000 node backend/index.js

# 推荐使用 PM2 进程管理
npm install -g pm2
pm2 start backend/index.js --name social-os --env PORT=4000
pm2 save
pm2 startup
```

## 域名配置（阿里云DNS）

1. 登录阿里云 DNS 控制台
2. 添加 A 记录：
   - 记录类型：`A`
   - 主机记录：`@`（根域名）和 `www`
   - 记录值：你的服务器公网 IP
3. 等待 DNS 生效（5-10分钟）

## 如果你有服务器 Nginx（端口 80/443）

参考 `nginx/social-os.conf`，配置反向代理后可通过 `http://we-aigo.cn` 直接访问。

如果要启用 HTTPS（推荐），可用 Let's Encrypt:
```bash
apt install certbot python3-certbot-nginx
certbot --nginx -d we-aigo.cn -d www.we-aigo.cn
```

## 目录结构说明

```
social-os/
├── backend/          # Node.js 后端（API + WebSocket）
├── frontend/build/   # 构建好的前端静态文件
├── deploy/           # 部署配置
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── nginx/
└── README.md
```
