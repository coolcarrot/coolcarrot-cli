#!/bin/bash
# NPM 发布脚本

echo "🚀 开始发布 coolcarrot-cli 到 NPM"
echo ""

# 1. 登录 npm
echo "Step 1: 登录 npm"
npm adduser
# 输入:
# Username: coolcarrot
# Password: [你的密码]
# Email: [你的邮箱]

echo ""
echo "Step 2: 检查登录状态"
npm whoami

echo ""
echo "Step 3: 构建项目"
npm run build

echo ""
echo "Step 4: 发布到 NPM"
npm publish --access=public

echo ""
echo "✅ 发布完成！"
echo "安装命令: npm install -g @coolcarrot/opencli-coolcarrot"
