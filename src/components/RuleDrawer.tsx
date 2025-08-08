import React, { useState, useEffect } from 'react'
import {
  Drawer,
  Form,
  Input,
  Select,
  Button,
  Space,
  Typography,
  Divider,
  Card,
  Tag,
  Tree,
  Dropdown,
  Modal,
  InputNumber,
  Radio,
  Switch,
  Alert,
  Message
} from '@arco-design/web-react'
import {
  IconPlus,
  IconDelete,
  IconDown,
  IconRight,
  IconFile,
  IconFilter,
  IconImage,
  IconRobot,
  IconTag,
  IconClose,
  IconMove as IconDragDotVertical,
  IconFolder,
  IconCopy
} from '@/components/Icon'

const { Title, Text } = Typography
const { Option } = Select
const FormItem = Form.Item
const TreeNode = Tree.Node

// 条件类型
type ConditionType = 'file_content' | 'file_name' | 'file_source' | 'file_type' | 'ai_drawing' | 'file_size'

// 子容器类型
interface SubContainer {
  id: string
  type: 'keywords' | 'dictionary' | 'regex'
  label: string
  operator: 'match_any' | 'match_all' | 'match_part' | 'not_contain_any'
  items: string[]
}

// 条件组类型
interface ConditionGroup {
  id: string
  type: ConditionType
  label: string
  subContainers: SubContainer[]
  subLogic: 'AND' | 'OR' // 子容器之间的逻辑关系
  // 其他条件类型的特定属性
  value?: any // 用于文件大小、文件类型等简单条件
}

// 规则容器类型
interface RuleContainer {
  id: string
  conditions: ConditionGroup[]
  conditionLogic: 'AND' | 'OR' // 条件之间的逻辑关系
}

// 分类分级数据
interface Classification {
  id: string
  name: string
  level: string
  description: string
}

interface RuleDrawerProps {
  visible: boolean
  onClose: () => void
  onSave: (values: any) => void
  editingRule?: any
  classifications: Classification[]
  isBuiltIn?: boolean
}

const RuleDrawer: React.FC<RuleDrawerProps> = ({
  visible,
  onClose,
  onSave,
  editingRule,
  classifications,
  isBuiltIn = false
}) => {
  const [form] = Form.useForm()
  const [drawerWidth, setDrawerWidth] = useState(900)
  const [ruleContainers, setRuleContainers] = useState<RuleContainer[]>([])
  const [isResizing, setIsResizing] = useState(false)

  // 运算符选项
  const operatorOptions = [
    { value: 'match_any', label: '匹配任一' },
    { value: 'match_all', label: '匹配全部' },
    { value: 'match_part', label: '匹配部分' },
    { value: 'not_contain_any', label: '不包含任一' }
  ]

  // 条件类型选项
  const conditionTypeOptions = [
    { value: 'file_content', label: '文件内容', icon: <IconFile /> },
    { value: 'file_name', label: '文件名称', icon: <IconTag /> },
    { value: 'file_source', label: '文件来源', icon: <IconFolder /> },
    { value: 'file_type', label: '文件类型', icon: <IconFilter /> },
    { value: 'ai_drawing', label: 'AI图纸识别', icon: <IconRobot /> },
    { value: 'file_size', label: '文件大小', icon: <IconImage /> }
  ]

  // 子容器类型
  const subContainerTypes = [
    { value: 'keywords', label: '关键词', icon: <IconTag /> },
    { value: 'dictionary', label: '字典', icon: <IconFolder /> },
    { value: 'regex', label: '正则表达式', icon: <IconFilter /> }
  ]

  // 预设关键词选项
  const keywordOptions = [
    '简历', '工资单', '合同', '协议', '财务报告', '预算', '成本分析',
    '战略规划', '采购', '合作', '意向书', '知识产权', '税务', '身份证',
    '银行卡', '信用卡', '手机号', '邮箱地址'
  ]

  // 预设字典选项
  const dictionaryOptions = [
    '敏感词字典', '个人信息字典', '财务术语字典', '法律术语字典',
    '技术术语字典', '医疗术语字典', '教育术语字典'
  ]

  // 预设正则表达式选项
  const regexOptions = [
    { label: '身份证号', value: '/(\\d{15}|\\d{18}|\\d{17}[xX])/' },
    { label: '手机号码', value: '/1[3-9]\\d{9}/' },
    { label: '邮箱地址', value: '/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}/' },
    { label: '银行卡号', value: '/\\d{16,19}/' },
    { label: 'IP地址', value: '/\\b(?:[0-9]{1,3}\\.){3}[0-9]{1,3}\\b/' }
  ]

  // 处理抽屉宽度调整
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isBuiltIn) return // 内置规则不允许调整
    setIsResizing(true)
    const startX = e.clientX
    const startWidth = drawerWidth

    const handleMouseMove = (e: MouseEvent) => {
      const newWidth = startWidth - (e.clientX - startX)
      const clampedWidth = Math.max(740, Math.min(1090, newWidth))
      setDrawerWidth(clampedWidth)
    }

    const handleMouseUp = () => {
      setIsResizing(false)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  // 添加规则容器
  const handleAddContainer = () => {
    if (isBuiltIn) {
      Message.warning('内置规则不允许修改')
      return
    }
    
    const newContainer: RuleContainer = {
      id: Date.now().toString(),
      conditions: [],
      conditionLogic: 'AND'
    }
    
    setRuleContainers([...ruleContainers, newContainer])
    Message.success('已添加新的规则容器')
  }

  // 删除规则容器
  const handleDeleteContainer = (containerId: string) => {
    if (isBuiltIn) {
      Message.warning('内置规则不允许修改')
      return
    }
    
    setRuleContainers(ruleContainers.filter(container => container.id !== containerId))
    Message.success('已删除规则容器')
  }

  // 复制规则容器
  const handleCopyContainer = (container: RuleContainer) => {
    if (isBuiltIn) {
      Message.warning('内置规则不允许修改')
      return
    }
    
    const copiedContainer: RuleContainer = {
      ...container,
      id: Date.now().toString(),
      conditions: container.conditions.map(condition => ({
        ...condition,
        id: Date.now().toString() + Math.random()
      }))
    }
    
    setRuleContainers([...ruleContainers, copiedContainer])
    Message.success('已复制规则容器')
  }

  // 获取已添加的条件类型
  const getAddedConditionTypes = (containerId: string) => {
    const container = ruleContainers.find(c => c.id === containerId)
    return container ? container.conditions.map(c => c.type) : []
  }

  // 添加条件
  const handleAddCondition = (containerId: string, conditionType: ConditionType) => {
    if (isBuiltIn) {
      Message.warning('内置规则不允许修改')
      return
    }
    
    const addedTypes = getAddedConditionTypes(containerId)
    if (addedTypes.includes(conditionType)) {
      Message.warning('该条件类型已存在，每种类型只能添加一次')
      return
    }
    
    const newCondition: ConditionGroup = {
      id: Date.now().toString(),
      type: conditionType,
      label: conditionTypeOptions.find(t => t.value === conditionType)?.label || '',
      subContainers: [],
      subLogic: 'OR',
      value: conditionType === 'file_size' ? { min: 0, max: 100, unit: 'MB' } : undefined
    }
    
    setRuleContainers(ruleContainers.map(container => 
      container.id === containerId 
        ? { ...container, conditions: [...container.conditions, newCondition] }
        : container
    ))
  }

  // 删除条件
  const handleDeleteCondition = (containerId: string, conditionId: string) => {
    if (isBuiltIn) {
      Message.warning('内置规则不允许修改')
      return
    }
    
    setRuleContainers(ruleContainers.map(container => 
      container.id === containerId 
        ? { ...container, conditions: container.conditions.filter(c => c.id !== conditionId) }
        : container
    ))
  }

  // 更新条件
  const handleUpdateCondition = (containerId: string, conditionId: string, field: string, value: any) => {
    if (isBuiltIn) {
      Message.warning('内置规则不允许修改')
      return
    }
    
    setRuleContainers(ruleContainers.map(container => 
      container.id === containerId 
        ? {
            ...container,
            conditions: container.conditions.map(condition => 
              condition.id === conditionId ? { ...condition, [field]: value } : condition
            )
          }
        : container
    ))
  }

  // 添加子容器
  const handleAddSubContainer = (containerId: string, conditionId: string, subType: 'keywords' | 'dictionary' | 'regex') => {
    if (isBuiltIn) {
      Message.warning('内置规则不允许修改')
      return
    }
    
    const newSubContainer: SubContainer = {
      id: Date.now().toString(),
      type: subType,
      label: subContainerTypes.find(t => t.value === subType)?.label || '',
      operator: 'match_any',
      items: []
    }
    
    setRuleContainers(ruleContainers.map(container => 
      container.id === containerId 
        ? {
            ...container,
            conditions: container.conditions.map(condition => 
              condition.id === conditionId 
                ? { ...condition, subContainers: [...condition.subContainers, newSubContainer] }
                : condition
            )
          }
        : container
    ))
  }

  // 删除子容器
  const handleDeleteSubContainer = (containerId: string, conditionId: string, subContainerId: string) => {
    if (isBuiltIn) {
      Message.warning('内置规则不允许修改')
      return
    }
    
    setRuleContainers(ruleContainers.map(container => 
      container.id === containerId 
        ? {
            ...container,
            conditions: container.conditions.map(condition => 
              condition.id === conditionId 
                ? { ...condition, subContainers: condition.subContainers.filter(sub => sub.id !== subContainerId) }
                : condition
            )
          }
        : container
    ))
  }

  // 更新子容器
  const handleUpdateSubContainer = (containerId: string, conditionId: string, subContainerId: string, field: string, value: any) => {
    if (isBuiltIn) {
      Message.warning('内置规则不允许修改')
      return
    }
    
    setRuleContainers(ruleContainers.map(container => 
      container.id === containerId 
        ? {
            ...container,
            conditions: container.conditions.map(condition => 
              condition.id === conditionId 
                ? {
                    ...condition,
                    subContainers: condition.subContainers.map(sub => 
                      sub.id === subContainerId ? { ...sub, [field]: value } : sub
                    )
                  }
                : condition
            )
          }
        : container
    ))
  }

  // 渲染子容器内容
  const renderSubContainerContent = (container: RuleContainer, condition: ConditionGroup, subContainer: SubContainer) => {
    switch (subContainer.type) {
      case 'keywords':
        return (
          <div style={{ padding: '12px', border: '1px solid #e8f0fe', borderRadius: '6px', backgroundColor: '#fafbfc' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <Text style={{ fontSize: '12px', fontWeight: 'bold' }}>关键词</Text>
              <Button
                size="mini"
                type="text"
                icon={<IconDelete />}
                onClick={() => handleDeleteSubContainer(container.id, condition.id, subContainer.id)}
                disabled={isBuiltIn}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <Select
                size="small"
                value={subContainer.operator}
                onChange={(value) => handleUpdateSubContainer(container.id, condition.id, subContainer.id, 'operator', value)}
                style={{ width: '120px' }}
                disabled={isBuiltIn}
              >
                {operatorOptions.map(op => (
                  <Option key={op.value} value={op.value}>{op.label}</Option>
                ))}
              </Select>
            </div>
            <Select
              mode="multiple"
              size="small"
              placeholder="请选择或输入关键词"
              style={{ width: '100%' }}
              value={subContainer.items}
              onChange={(value) => handleUpdateSubContainer(container.id, condition.id, subContainer.id, 'items', value)}
              disabled={isBuiltIn}
              allowCreate
            >
              {keywordOptions.map(keyword => (
                <Option key={keyword} value={keyword}>{keyword}</Option>
              ))}
            </Select>
          </div>
        )
      case 'dictionary':
        return (
          <div style={{ padding: '12px', border: '1px solid #e8f0fe', borderRadius: '6px', backgroundColor: '#fafbfc' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <Text style={{ fontSize: '12px', fontWeight: 'bold' }}>字典</Text>
              <Button
                size="mini"
                type="text"
                icon={<IconDelete />}
                onClick={() => handleDeleteSubContainer(container.id, condition.id, subContainer.id)}
                disabled={isBuiltIn}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <Select
                size="small"
                value={subContainer.operator}
                onChange={(value) => handleUpdateSubContainer(container.id, condition.id, subContainer.id, 'operator', value)}
                style={{ width: '120px' }}
                disabled={isBuiltIn}
              >
                {operatorOptions.map(op => (
                  <Option key={op.value} value={op.value}>{op.label}</Option>
                ))}
              </Select>
            </div>
            <Select
              mode="multiple"
              size="small"
              placeholder="请选择字典"
              style={{ width: '100%' }}
              value={subContainer.items}
              onChange={(value) => handleUpdateSubContainer(container.id, condition.id, subContainer.id, 'items', value)}
              disabled={isBuiltIn}
            >
              {dictionaryOptions.map(dict => (
                <Option key={dict} value={dict}>{dict}</Option>
              ))}
            </Select>
          </div>
        )
      case 'regex':
        return (
          <div style={{ padding: '12px', border: '1px solid #e8f0fe', borderRadius: '6px', backgroundColor: '#fafbfc' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <Text style={{ fontSize: '12px', fontWeight: 'bold' }}>正则表达式</Text>
              <Button
                size="mini"
                type="text"
                icon={<IconDelete />}
                onClick={() => handleDeleteSubContainer(container.id, condition.id, subContainer.id)}
                disabled={isBuiltIn}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <Select
                size="small"
                value={subContainer.operator}
                onChange={(value) => handleUpdateSubContainer(container.id, condition.id, subContainer.id, 'operator', value)}
                style={{ width: '120px' }}
                disabled={isBuiltIn}
              >
                {operatorOptions.map(op => (
                  <Option key={op.value} value={op.value}>{op.label}</Option>
                ))}
              </Select>
            </div>
            <Select
              mode="multiple"
              size="small"
              placeholder="请选择预设正则或输入自定义正则"
              style={{ width: '100%' }}
              value={subContainer.items}
              onChange={(value) => handleUpdateSubContainer(container.id, condition.id, subContainer.id, 'items', value)}
              disabled={isBuiltIn}
              allowCreate
            >
              {regexOptions.map(regex => (
                <Option key={regex.value} value={regex.value}>{regex.label}</Option>
              ))}
            </Select>
          </div>
        )
      default:
        return null
    }
  }

  // 渲染条件内容
  const renderConditionContent = (container: RuleContainer, condition: ConditionGroup) => {
    switch (condition.type) {
      case 'file_content':
      case 'file_name':
        return (
          <div style={{ padding: '16px' }}>
            {/* 子容器列表 */}
            {condition.subContainers.map((subContainer, subIndex) => (
              <div key={subContainer.id} style={{ marginBottom: '12px' }}>
                {subIndex > 0 && (
                  <div style={{ textAlign: 'center', margin: '8px 0' }}>
                    <Button
                      size="mini"
                      type={condition.subLogic === 'AND' ? 'primary' : 'secondary'}
                      onClick={() => handleUpdateCondition(container.id, condition.id, 'subLogic', condition.subLogic === 'AND' ? 'OR' : 'AND')}
                      disabled={isBuiltIn}
                    >
                      {condition.subLogic}
                    </Button>
                  </div>
                )}
                {renderSubContainerContent(container, condition, subContainer)}
              </div>
            ))}
            
            {/* 添加子容器按钮 */}
            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              {subContainerTypes.map(subType => (
                <Button
                  key={subType.value}
                  size="small"
                  type="outline"
                  icon={subType.icon}
                  onClick={() => handleAddSubContainer(container.id, condition.id, subType.value as any)}
                  disabled={isBuiltIn}
                >
                  添加{subType.label}
                </Button>
              ))}
            </div>
          </div>
        )
      case 'file_source':
        return (
          <div style={{ padding: '16px' }}>
            <Select
              placeholder="请选择文件来源"
              style={{ width: '100%' }}
              value={condition.value}
              onChange={(value) => handleUpdateCondition(container.id, condition.id, 'value', value)}
              disabled={isBuiltIn}
            >
              <Option value="upload">用户上传</Option>
              <Option value="system">系统生成</Option>
              <Option value="import">导入文件</Option>
            </Select>
          </div>
        )
      case 'file_type':
        return (
          <div style={{ padding: '16px' }}>
            <Select
              mode="multiple"
              placeholder="请选择文件类型"
              style={{ width: '100%' }}
              value={condition.value}
              onChange={(value) => handleUpdateCondition(container.id, condition.id, 'value', value)}
              disabled={isBuiltIn}
            >
              <Option value="pdf">PDF</Option>
              <Option value="doc">Word文档</Option>
              <Option value="xls">Excel表格</Option>
              <Option value="ppt">PowerPoint</Option>
              <Option value="txt">文本文件</Option>
              <Option value="image">图片文件</Option>
            </Select>
          </div>
        )
      case 'ai_drawing':
        return (
          <div style={{ padding: '16px' }}>
            <Select
              placeholder="请选择AI识别类型"
              style={{ width: '100%' }}
              value={condition.value}
              onChange={(value) => handleUpdateCondition(container.id, condition.id, 'value', value)}
              disabled={isBuiltIn}
            >
              <Option value="technical_drawing">技术图纸</Option>
              <Option value="architectural_plan">建筑图纸</Option>
              <Option value="circuit_diagram">电路图</Option>
              <Option value="flowchart">流程图</Option>
            </Select>
          </div>
        )
      case 'file_size':
        return (
          <div style={{ padding: '16px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Input
                size="small"
                placeholder="最小值"
                value={condition.value?.min || ''}
                onChange={(value) => handleUpdateCondition(container.id, condition.id, 'value', { ...condition.value, min: value })}
                disabled={isBuiltIn}
                style={{ width: '80px' }}
              />
              <Text>-</Text>
              <Input
                size="small"
                placeholder="最大值"
                value={condition.value?.max || ''}
                onChange={(value) => handleUpdateCondition(container.id, condition.id, 'value', { ...condition.value, max: value })}
                disabled={isBuiltIn}
                style={{ width: '80px' }}
              />
              <Select
                size="small"
                value={condition.value?.unit || 'MB'}
                onChange={(value) => handleUpdateCondition(container.id, condition.id, 'value', { ...condition.value, unit: value })}
                disabled={isBuiltIn}
                style={{ width: '60px' }}
              >
                <Option value="KB">KB</Option>
                <Option value="MB">MB</Option>
                <Option value="GB">GB</Option>
              </Select>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  // 渲染规则容器
  const renderRuleContainers = () => {
    if (ruleContainers.length === 0) {
      return (
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          <Text>暂无规则容器，点击"添加容器"开始配置</Text>
        </div>
      )
    }

    return (
      <div style={{ 
        padding: '20px', 
        border: '1px solid #e8f0fe', 
        borderRadius: '12px', 
        backgroundColor: '#f8fafb',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}>
        {ruleContainers.map((container, containerIndex) => (
          <div key={container.id} style={{ marginBottom: containerIndex < ruleContainers.length - 1 ? '12px' : 0 }}>
            {/* 大规则容器 */}
            <Card
              size="small"
              style={{ 
                backgroundColor: '#fff',
                border: '1px solid #e1e8ed',
                borderRadius: '8px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                transition: 'all 0.3s ease',
                overflow: 'hidden'
              }}
              hoverable
              title={
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Text style={{ fontWeight: 'bold' }}>规则容器 {containerIndex + 1}</Text>
                  
                  {/* 条件逻辑选择 */}
                  {container.conditions.length > 1 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Text style={{ fontSize: '12px' }}>条件关系:</Text>
                      <Button
                        size="mini"
                        type={container.conditionLogic === 'AND' ? 'primary' : 'secondary'}
                        onClick={() => setRuleContainers(ruleContainers.map(c => 
                          c.id === container.id 
                            ? { ...c, conditionLogic: c.conditionLogic === 'AND' ? 'OR' : 'AND' }
                            : c
                        ))}
                        disabled={isBuiltIn}
                      >
                        {container.conditionLogic}
                      </Button>
                    </div>
                  )}
                  
                  {/* 添加条件下拉菜单 */}
                  {!isBuiltIn && (
                    <Dropdown
                      droplist={
                        <div style={{ padding: '8px 0' }}>
                          {conditionTypeOptions.map(type => {
                            const isAdded = getAddedConditionTypes(container.id).includes(type.value as ConditionType)
                            return (
                              <div
                                key={type.value}
                                style={{
                                  padding: '8px 16px',
                                  cursor: isAdded ? 'not-allowed' : 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '8px',
                                  borderRadius: '4px',
                                  transition: 'background-color 0.2s',
                                  opacity: isAdded ? 0.5 : 1
                                }}
                                onMouseEnter={(e) => {
                                  if (!isAdded) {
                                    e.currentTarget.style.backgroundColor = '#f5f5f5'
                                  }
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor = 'transparent'
                                }}
                                onClick={() => {
                                  if (!isAdded) {
                                    handleAddCondition(container.id, type.value as ConditionType)
                                  }
                                }}
                              >
                                {type.icon}
                                <Text>{type.label}</Text>
                                {isAdded && <Text style={{ fontSize: '10px', color: '#999' }}>(已添加)</Text>}
                              </div>
                            )
                          })}
                        </div>
                      }
                      trigger="click"
                      position="bottom"
                    >
                      <Button
                        type="text"
                        size="small"
                        icon={<IconPlus />}
                        style={{ color: '#666', backgroundColor: '#f5f5f5' }}
                      >
                        添加条件
                        <IconDown style={{ marginLeft: '4px', fontSize: '12px' }} />
                      </Button>
                    </Dropdown>
                  )}
                </div>
              }
              extra={!isBuiltIn ? (
                <Space>
                  <Button
                    type="text"
                    size="small"
                    icon={<IconCopy />}
                    onClick={() => handleCopyContainer(container)}
                    style={{ color: '#1890ff' }}
                  >
                    复制内容
                  </Button>
                  <Button
                    type="text"
                    size="small"
                    status="danger"
                    icon={<IconDelete />}
                    onClick={() => handleDeleteContainer(container.id)}
                  >
                    删除
                  </Button>
                </Space>
              ) : null}
            >
              {/* 条件列表 */}
              {container.conditions.length > 0 ? (
                <div style={{ padding: '8px' }}>
                  {container.conditions.map((condition, conditionIndex) => (
                    <div key={condition.id} style={{ marginBottom: conditionIndex < container.conditions.length - 1 ? '12px' : 0 }}>
                      {/* 条件容器 */}
                      <Card
                        size="small"
                        style={{
                          backgroundColor: '#f8fafb',
                          border: '1px solid #e1e8ed',
                          borderRadius: '6px',
                          marginLeft: '8px',
                          marginBottom: '4px',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
                          transition: 'all 0.2s ease'
                        }}
                        hoverable
                        title={
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              {conditionTypeOptions.find(t => t.value === condition.type)?.icon}
                              <Text style={{ fontWeight: 500, fontSize: '13px' }}>{condition.label}</Text>
                            </div>
                          </div>
                        }
                        extra={!isBuiltIn ? (
                          <Button
                            type="text"
                            size="small"
                            status="danger"
                            icon={<IconDelete />}
                            onClick={() => handleDeleteCondition(container.id, condition.id)}
                          />
                        ) : null}
                      >
                        {renderConditionContent(container, condition)}
                      </Card>
                      
                      {/* 条件之间的逻辑连接符 */}
                      {conditionIndex < container.conditions.length - 1 && (
                        <div style={{ textAlign: 'center', margin: '8px 0', marginLeft: '8px' }}>
                          <Button
                            size="mini"
                            type="text"
                            style={{
                              padding: '4px 12px',
                              backgroundColor: container.conditionLogic === 'AND' ? '#e6f7ff' : '#fff2e8',
                              border: `1px solid ${container.conditionLogic === 'AND' ? '#91d5ff' : '#ffd591'}`,
                              borderRadius: '12px',
                              fontSize: '12px',
                              fontWeight: 600,
                              color: container.conditionLogic === 'AND' ? '#1890ff' : '#fa8c16',
                              minWidth: '50px',
                              height: '24px'
                            }}
                            onClick={() => !isBuiltIn && setRuleContainers(ruleContainers.map(c => 
                              c.id === container.id 
                                ? { ...c, conditionLogic: c.conditionLogic === 'AND' ? 'OR' : 'AND' }
                                : c
                            ))}
                            disabled={isBuiltIn}
                          >
                            {container.conditionLogic}
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{
                  textAlign: 'center',
                  padding: '40px',
                  color: '#999',
                  border: '1px dashed #d9d9d9',
                  borderRadius: '8px',
                  margin: '16px',
                  backgroundColor: '#fafafa'
                }}>
                  <Text>暂无条件，点击"添加条件"开始配置</Text>
                </div>
              )}
            </Card>
            
            {/* 容器之间的逻辑连接符 */}
            {containerIndex < ruleContainers.length - 1 && (
              <div style={{ textAlign: 'center', margin: '4px 0' }}>
                <Button
                  size="small"
                  type="text"
                  style={{
                    padding: '2px 8px',
                    backgroundColor: '#e6f7ff',
                    border: '1px solid #91d5ff',
                    borderRadius: '12px',
                    fontSize: '10px',
                    fontWeight: 600,
                    color: '#1890ff',
                    minWidth: '40px',
                    height: '20px'
                  }}
                  disabled
                >
                  AND
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    )
  }

  // 保存规则
  const handleSave = () => {
    form.validate().then((values) => {
      const ruleData = {
        ...values,
        ruleContainers: ruleContainers,
        id: editingRule?.id || Date.now().toString(),
        isBuiltIn: editingRule?.isBuiltIn || false
      }
      onSave(ruleData)
    }).catch((error) => {
      console.error('表单验证失败:', error)
    })
  }

  // 初始化表单数据
  useEffect(() => {
    if (visible) {
      if (editingRule) {
        form.setFieldsValue({
          name: editingRule.name,
          classification: editingRule.classification,
          description: editingRule.description
        })
        setRuleContainers(editingRule.ruleContainers || [])
      } else {
        // 清空抽屉内容
        form.resetFields()
        setRuleContainers([])
      }
    }
  }, [visible, editingRule, form])

  return (
    <>
      <Drawer
        width={drawerWidth}
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Text style={{ fontSize: '16px', fontWeight: 600 }}>
              {editingRule ? '编辑规则' : '新建规则'}
            </Text>
            {isBuiltIn && (
              <Tag color="orange" size="small">内置规则</Tag>
            )}
          </div>
        }
        visible={visible}
        onCancel={onClose}
        footer={
          <div style={{ textAlign: 'right' }}>
            <Space>
              <Button onClick={onClose}>取消</Button>
              {!isBuiltIn && (
                <Button type="primary" onClick={handleSave}>
                  保存
                </Button>
              )}
            </Space>
          </div>
        }
      >
        {/* 宽度调整手柄 */}
        {!isBuiltIn && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '4px',
              cursor: 'col-resize',
              backgroundColor: isResizing ? '#1890ff' : 'transparent',
              zIndex: 1000
            }}
            onMouseDown={handleMouseDown}
          />
        )}

        <div style={{ padding: '24px' }}>
          {isBuiltIn && (
            <Alert
              type="warning"
              content="内置规则仅供查看，不支持编辑"
              style={{ marginBottom: '16px' }}
            />
          )}

          <Form form={form} layout="vertical">
            <FormItem
              label="规则名称"
              field="name"
              rules={[{ required: true, message: '请输入规则名称' }]}
            >
              <Input
                placeholder="请输入规则名称"
                disabled={isBuiltIn}
              />
            </FormItem>

            <FormItem
              label="分类分级"
              field="classification"
              rules={[{ required: true, message: '请选择分类分级' }]}
            >
              <Select
                placeholder="请选择分类分级"
                disabled={isBuiltIn}
                showSearch
                filterOption={(inputValue, option) =>
                  option?.props?.children?.toString().toLowerCase().includes(inputValue.toLowerCase())
                }
              >
                {classifications.map(cls => (
                  <Option key={cls.id} value={cls.id}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Text>{cls.name}</Text>
                      <Tag size="small" color="blue">{cls.level}</Tag>
                    </div>
                  </Option>
                ))}
              </Select>
            </FormItem>

            <FormItem label="规则描述" field="description">
              <Input.TextArea
                placeholder="请输入规则描述"
                rows={3}
                disabled={isBuiltIn}
              />
            </FormItem>
          </Form>

          <Divider />

          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <Title heading={6} style={{ margin: 0 }}>规则</Title>
            </div>
            {renderRuleContainers()}
            {!isBuiltIn && (
              <div style={{ textAlign: 'center', marginTop: '16px' }}>
                <Button
                  type="outline"
                  size="small"
                  icon={<IconPlus />}
                  onClick={handleAddContainer}
                  style={{ 
                    backgroundColor: '#f5f5f5',
                    borderColor: '#d9d9d9',
                    color: '#666'
                  }}
                >添加容器</Button>
              </div>
            )}
          </div>
        </div>
      </Drawer>


    </>
  )
}



export default RuleDrawer