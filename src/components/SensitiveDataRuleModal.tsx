import React from 'react';
import { X } from 'lucide-react';

interface SensitiveDataRuleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SensitiveDataRuleModal: React.FC<SensitiveDataRuleModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: '#1e293b',
        borderRadius: '12px',
        border: '1px solid #334155',
        width: '90%',
        maxWidth: '600px',
        maxHeight: '80vh',
        overflow: 'auto'
      }}>
        {/* 模态框头部 */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 24px',
          borderBottom: '1px solid #334155'
        }}>
          <h2 style={{
            color: '#f1f5f9',
            fontSize: '18px',
            fontWeight: '600',
            margin: 0
          }}>
            敏感数据规则配置
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* 模态框内容 */}
        <div style={{
          padding: '40px 24px',
          textAlign: 'center'
        }}>
          <div style={{
            color: '#94a3b8',
            fontSize: '16px',
            marginBottom: '8px'
          }}>
            暂无配置内容
          </div>
          <div style={{
            color: '#64748b',
            fontSize: '14px'
          }}>
            敏感数据规则配置功能正在开发中
          </div>
        </div>
      </div>
    </div>
  );
};

export default SensitiveDataRuleModal;