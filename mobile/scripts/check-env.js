/**
 * 检查环境变量配置
 */

const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env');
const envExamplePath = path.join(__dirname, '..', '.env.example');

console.log('🔍 检查环境变量配置...\n');

// 检查 .env 文件是否存在
if (!fs.existsSync(envPath)) {
  console.log('❌ .env 文件不存在！');
  console.log('\n📝 请执行以下步骤：');
  console.log('  1. 复制 .env.example 为 .env');
  console.log('  2. 在 .env 文件中填入你的 Supabase 配置');
  console.log('\n  命令: cp .env.example .env');
  process.exit(1);
}

console.log('✅ .env 文件存在');

// 读取 .env 文件
const envContent = fs.readFileSync(envPath, 'utf8');
const envLines = envContent.split('\n');

// 检查必需的变量
const requiredVars = [
  'EXPO_PUBLIC_SUPABASE_URL',
  'EXPO_PUBLIC_SUPABASE_ANON_KEY',
];

const missingVars = [];
const foundVars = [];

requiredVars.forEach(varName => {
  const found = envLines.some(line => {
    const trimmed = line.trim();
    return trimmed.startsWith(varName + '=') && trimmed.split('=')[1]?.trim();
  });
  
  if (found) {
    foundVars.push(varName);
  } else {
    missingVars.push(varName);
  }
});

console.log('\n📋 环境变量检查结果：');
foundVars.forEach(varName => {
  console.log(`  ✅ ${varName}`);
});

if (missingVars.length > 0) {
  console.log('\n❌ 缺少以下环境变量：');
  missingVars.forEach(varName => {
    console.log(`  - ${varName}`);
  });
  console.log('\n📝 请在 .env 文件中配置这些变量');
  process.exit(1);
}

console.log('\n✅ 所有必需的环境变量都已配置！');
console.log('\n💡 提示：修改 .env 后需要重启开发服务器才能生效');

