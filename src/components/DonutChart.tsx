import React from 'react'

interface DonutChartData {
  name: string
  value: number
  color: string
}

interface DonutChartProps {
  data: DonutChartData[]
  size?: number
  innerRadius?: number
  showLegend?: boolean
  showTotal?: boolean
  totalLabel?: string
}

const DonutChart: React.FC<DonutChartProps> = ({ 
  data, 
  size = 120, 
  innerRadius = 45,
  showLegend = true,
  showTotal = true,
  totalLabel = '总计'
}) => {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  const outerRadius = size / 2 - 2
  const center = size / 2
  
  // 计算每个扇形的路径
  let currentAngle = 0
  const segments = data.map(item => {
    const percentage = item.value / total
    const angle = percentage * 2 * Math.PI
    const startAngle = currentAngle
    const endAngle = currentAngle + angle
    currentAngle = endAngle
    
    // 计算路径坐标
    const x1 = center + outerRadius * Math.cos(startAngle)
    const y1 = center + outerRadius * Math.sin(startAngle)
    const x2 = center + outerRadius * Math.cos(endAngle)
    const y2 = center + outerRadius * Math.sin(endAngle)
    const x3 = center + innerRadius * Math.cos(endAngle)
    const y3 = center + innerRadius * Math.sin(endAngle)
    const x4 = center + innerRadius * Math.cos(startAngle)
    const y4 = center + innerRadius * Math.sin(startAngle)
    
    const largeArcFlag = angle > Math.PI ? 1 : 0
    
    const pathData = [
      `M ${x1} ${y1}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}`,
      'Z'
    ].join(' ')
    
    return {
      ...item,
      percentage,
      pathData
    }
  })

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      {/* 环形图 */}
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          {segments.map((segment, index) => (
            <path
              key={index}
              d={segment.pathData}
              fill={segment.color}
              style={{
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </svg>
        
        {/* 中心文字 */}
        {showTotal && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center'
          }}>
            <div style={{ 
              fontSize: '18px', 
              fontWeight: 600, 
              lineHeight: '26px',
              color: '#1D2129',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
            }}>
              {total}
            </div>
            <div style={{ 
              fontSize: '12px', 
              lineHeight: '20px',
              color: '#86909C',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
            }}>
              {totalLabel}
            </div>
          </div>
        )}
      </div>
      
      {/* 图例 */}
      {showLegend && (
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '8px',
          minWidth: '120px'
        }}>
          {data.map((item, index) => (
            <div key={index} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              gap: '8px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: item.color,
                  flexShrink: 0
                }} />
                <span style={{ 
                  fontSize: '12px', 
                  lineHeight: '20px',
                  color: '#4E5969',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
                }}>
                  {item.name}
                </span>
              </div>
              <span style={{ 
                fontSize: '12px', 
                fontWeight: 500, 
                lineHeight: '20px',
                color: '#1D2129',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
              }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DonutChart