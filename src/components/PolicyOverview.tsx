import React from 'react'
import DonutChart from './DonutChart'

interface PolicyOverviewProps {
  className?: string
  policyStats?: {
    enabled: number
    disabled: number
    total: number
  }
}

const PolicyOverview: React.FC<PolicyOverviewProps> = ({ className, policyStats }) => {
  // 配置策略数据 - 使用Figma设计中的精确颜色，数据来自props或默认值
  const policyData = [
    { name: '已开启', value: policyStats?.enabled || 12, color: '#165DFF' }, // Figma中的主蓝色
    { name: '未开启', value: policyStats?.disabled || 8, color: '#F2F3F5' }   // Figma中的灰色
  ]

  // 应生效设备数据 - 使用Figma设计中的精确颜色
  const deviceData = [
    { name: '已拉取最新配置', value: 156, color: '#00B42A' }, // Figma中的绿色
    { name: '未拉取最新配置', value: 24, color: '#FF7D00' },  // Figma中的橙色
    { name: '未拉取任何配置', value: 12, color: '#F53F3F' }   // Figma中的红色
  ]

  return (
    <div className={className} style={{
      backgroundColor: '#FFFFFF',
      border: '1px solid #E5E6EB',
      borderRadius: '6px',
      padding: '16px',
      marginBottom: '16px'
    }}>
      {/* 概览标题 */}
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{
          margin: 0,
          fontSize: '14px',
          fontWeight: 600,
          lineHeight: '22px',
          color: '#1D2129',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
        }}>
          概览
        </h3>
      </div>
      
      {/* 图表容器 */}
      <div style={{
        display: 'flex',
        flexDirection: window.innerWidth < 768 ? 'column' : 'row',
        gap: window.innerWidth < 768 ? '24px' : '40px',
        alignItems: 'flex-start'
      }}>
        {/* 配置策略数 */}
        <div style={{ flex: 1 }}>
          <div style={{ marginBottom: '12px' }}>
            <span style={{
              fontSize: '13px',
              fontWeight: 500,
              lineHeight: '20px',
              color: '#4E5969',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
            }}>
              配置策略数
            </span>
          </div>
          <DonutChart
            data={policyData}
            size={120}
            innerRadius={45}
            showLegend={true}
            showTotal={true}
            totalLabel="总计"
          />
        </div>

        {/* 应生效设备数 */}
        <div style={{ flex: 1 }}>
          <div style={{ marginBottom: '12px' }}>
            <span style={{
              fontSize: '13px',
              fontWeight: 500,
              lineHeight: '20px',
              color: '#4E5969',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
            }}>
              应生效设备数
            </span>
          </div>
          <DonutChart
            data={deviceData}
            size={120}
            innerRadius={45}
            showLegend={true}
            showTotal={true}
            totalLabel="总计"
          />
        </div>
      </div>
    </div>
  )
}

export default PolicyOverview