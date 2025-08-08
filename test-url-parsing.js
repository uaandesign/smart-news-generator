// 测试Figma URL解析功能
const testUrl = 'https://www.figma.com/design/pAFL1zPFlNGUrhxilhjaxP/feilianAImcpTestLink?node-id=1-55879&t=KUcEJsMX1IMoBzL0-1'

console.log('测试URL:', testUrl)

// 测试当前的正则表达式
const currentRegex = /figma\.com\/(?:file|design)\/([a-zA-Z0-9_-]+)/
const currentMatch = testUrl.match(currentRegex)

console.log('当前正则表达式:', currentRegex)
console.log('当前匹配结果:', currentMatch)

if (currentMatch) {
  console.log('提取的文件ID:', currentMatch[1])
} else {
  console.log('❌ 当前正则表达式无法匹配URL')
}

// 测试改进的正则表达式
const improvedRegex = /figma\.com\/(?:file|design|proto)\/([a-zA-Z0-9_-]+)/
const improvedMatch = testUrl.match(improvedRegex)

console.log('\n改进的正则表达式:', improvedRegex)
console.log('改进的匹配结果:', improvedMatch)

if (improvedMatch) {
  console.log('✅ 提取的文件ID:', improvedMatch[1])
} else {
  console.log('❌ 改进的正则表达式仍无法匹配URL')
}

// 测试更宽松的正则表达式
const relaxedRegex = /figma\.com\/(?:file|design|proto)\/([^/?]+)/
const relaxedMatch = testUrl.match(relaxedRegex)

console.log('\n更宽松的正则表达式:', relaxedRegex)
console.log('更宽松的匹配结果:', relaxedMatch)

if (relaxedMatch) {
  console.log('✅ 提取的文件ID:', relaxedMatch[1])
} else {
  console.log('❌ 更宽松的正则表达式仍无法匹配URL')
}

// 手动分析URL结构
console.log('\n手动分析URL结构:')
const urlParts = testUrl.split('/')
console.log('URL分段:', urlParts)

const designIndex = urlParts.findIndex(part => part === 'design')
if (designIndex !== -1 && urlParts[designIndex + 1]) {
  console.log('✅ 手动提取的文件ID:', urlParts[designIndex + 1])
} else {
  console.log('❌ 手动提取失败')
}