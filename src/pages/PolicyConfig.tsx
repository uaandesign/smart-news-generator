import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Statistic,
  Progress,
  Tabs,
  Form,
  Select,
  Input,
  Button,
  Table,
  Tag,
  Switch,
  Space,
  Modal,
  message,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Option } = Select;
const { confirm } = Modal;

interface PolicyData {
  key: string;
  priority: number;
  name: string;
  controlMethod: string;
  targetObject: string;
  eventCount: number;
  status: boolean;
  description?: string;
}

const PolicyConfig: React.FC = () => {
  const [activeTab, setActiveTab] = useState('file-identification');
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // 模拟策略数据
  const [policyData, setPolicyData] = useState<PolicyData[]>([
    {
      key: '1',
      priority: 85,
      name: '内置文件外审计',
      controlMethod: '外发审计',
      targetObject: '企业',
      eventCount: 899,
      status: true,
      description: '监控企业内部文件的外发行为',
    },
    {
      key: '2',
      priority: 90,
      name: '敏感数据保护',
      controlMethod: '阻断',
      targetObject: '全员',
      eventCount: 1205,
      status: true,
      description: '保护敏感数据不被泄露',
    },
    {
      key: '3',
      priority: 75,
      name: '文件上传监控',
      controlMethod: '审计',
      targetObject: '研发部',
      eventCount: 456,
      status: false,
      description: '监控文件上传行为',
    },
  ]);

  // 统计数据
  const totalPolicies = policyData.length;
  const activePolicies = policyData.filter(p => p.status).length;
  const inactivePolicies = totalPolicies - activePolicies;
  const activeRate = totalPolicies > 0 ? Math.round((activePolicies / totalPolicies) * 100) : 0;

  const tabItems = [
    {
      key: 'file-identification',
      label: '文件标识策略',
    },
    {
      key: 'source-approval',
      label: '源泄露检测',
    },
    {
      key: 'system-config',
      label: '系统配置',
    },
    {
      key: 'file-control',
      label: '文件标识管控',
    },
  ];

  const columns: ColumnsType<PolicyData> = [
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (priority: number) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: '#1890ff',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
            }}
          >
            {priority}
          </div>
        </div>
      ),
    },
    {
      title: '策略名称',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: PolicyData) => (
        <div>
          <div style={{ fontWeight: 500 }}>{name}</div>
          {record.description && (
            <div style={{ fontSize: '12px', color: '#666', marginTop: 2 }}>
              {record.description}
            </div>
          )}
        </div>
      ),
    },
    {
      title: '管控方式',
      dataIndex: 'controlMethod',
      key: 'controlMethod',
      render: (method: string) => (
        <Tag color={method === '阻断' ? 'red' : method === '外发审计' ? 'orange' : 'blue'}>
          {method}
        </Tag>
      ),
    },
    {
      title: '生效对象',
      dataIndex: 'targetObject',
      key: 'targetObject',
    },
    {
      title: '事件数量',
      dataIndex: 'eventCount',
      key: 'eventCount',
      render: (count: number) => (
        <span style={{ color: '#1890ff', fontWeight: 500 }}>{count}</span>
      ),
    },
    {
      title: '生效状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: boolean, record: PolicyData) => (
        <Switch
          checked={status}
          onChange={(checked) => handleStatusChange(record.key, checked)}
          checkedChildren="开启"
          unCheckedChildren="关闭"
        />
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record: PolicyData) => (
        <Space size="small">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            style={{ padding: 0 }}
          >
            编辑
          </Button>
          <Button
            type="link"
            icon={<DeleteOutlined />}
            danger
            onClick={() => handleDelete(record)}
            style={{ padding: 0 }}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  const handleStatusChange = (key: string, checked: boolean) => {
    setPolicyData(prev =>
      prev.map(item =>
        item.key === key ? { ...item, status: checked } : item
      )
    );
    message.success(`策略已${checked ? '启用' : '禁用'}`);
  };

  const handleEdit = (record: PolicyData) => {
    message.info(`编辑策略: ${record.name}`);
    // 这里可以打开编辑弹窗或跳转到编辑页面
  };

  const handleDelete = (record: PolicyData) => {
    confirm({
      title: '确认删除',
      icon: <ExclamationCircleOutlined />,
      content: `确定要删除策略 "${record.name}" 吗？`,
      okText: '确认',
      cancelText: '取消',
      onOk() {
        setPolicyData(prev => prev.filter(item => item.key !== record.key));
        message.success('策略删除成功');
      },
    });
  };

  const handleAddPolicy = () => {
    message.info('添加新策略');
    // 这里可以打开添加弹窗或跳转到创建页面
  };

  const handleSearch = () => {
    setLoading(true);
    // 模拟搜索
    setTimeout(() => {
      setLoading(false);
      message.success('搜索完成');
    }, 1000);
  };

  const handleReset = () => {
    form.resetFields();
    message.success('筛选条件已重置');
  };

  return (
    <div>
      {/* 策略概览统计 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="策略总数"
              value={totalPolicies}
              style={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ color: '#666', fontSize: '14px', marginBottom: 8 }}>已开启策略</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                  {activePolicies}
                </div>
              </div>
              <Progress
                type="circle"
                percent={activeRate}
                size={60}
                strokeColor="#52c41a"
                format={() => `${activePolicies}`}
              />
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ color: '#666', fontSize: '14px', marginBottom: 8 }}>未生效策略</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff4d4f' }}>
                  {inactivePolicies}
                </div>
              </div>
              <Progress
                type="circle"
                percent={100 - activeRate}
                size={60}
                strokeColor="#ff4d4f"
                format={() => `${inactivePolicies}`}
              />
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="本月新增策略"
              value={2}
              style={{ color: '#722ed1' }}
              suffix="个"
            />
          </Card>
        </Col>
      </Row>

      {/* 策略配置选项卡 */}
      <Card style={{ marginBottom: 24 }}>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
          tabBarExtraContent={
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAddPolicy}>
              添加策略
            </Button>
          }
        />

        {/* 筛选区域 */}
        <div style={{ marginTop: 16, marginBottom: 16 }}>
          <Form form={form} layout="inline">
            <Form.Item name="status" label="生效状态">
              <Select placeholder="请选择" style={{ width: 120 }} allowClear>
                <Option value="active">已开启</Option>
                <Option value="inactive">未开启</Option>
              </Select>
            </Form.Item>
            <Form.Item name="employee" label="员工">
              <Select placeholder="请选择" style={{ width: 120 }} allowClear>
                <Option value="all">全员</Option>
                <Option value="dev">研发部</Option>
                <Option value="sales">销售部</Option>
              </Select>
            </Form.Item>
            <Form.Item name="department" label="部门">
              <Select placeholder="请选择" style={{ width: 120 }} allowClear>
                <Option value="all">全部</Option>
                <Option value="tech">技术部</Option>
                <Option value="hr">人事部</Option>
              </Select>
            </Form.Item>
            <Form.Item name="keyword">
              <Input placeholder="搜索策略名称" style={{ width: 200 }} />
            </Form.Item>
            <Form.Item>
              <Space>
                <Button
                  type="primary"
                  icon={<SearchOutlined />}
                  onClick={handleSearch}
                  loading={loading}
                >
                  搜索
                </Button>
                <Button onClick={handleReset}>重置</Button>
              </Space>
            </Form.Item>
          </Form>
        </div>

        {/* 策略列表表格 */}
        <Table
          columns={columns}
          dataSource={policyData}
          pagination={{
            total: policyData.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `共 ${total} 条记录，当前显示 ${range[0]}-${range[1]} 条`,
          }}
          scroll={{ x: 800 }}
        />
      </Card>
    </div>
  );
};

export default PolicyConfig;