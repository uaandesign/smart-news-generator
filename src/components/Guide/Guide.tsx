import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, SkipForward, HelpCircle, Minimize2, Maximize2, ExternalLink } from 'lucide-react';
import { Button, Progress } from '@arco-design/web-react';
import { useNavigate } from 'react-router-dom';
import { dlpGuideSteps, guideSteps } from './guideConstants';

export interface GuideStep {
  id: string;
  title: string;
  content: string;
  target?: string; // CSS selector
  position?: 'top' | 'bottom' | 'left' | 'right';
  action?: () => void;
}

export interface GuideProps {
  steps: GuideStep[];
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;
  onSkip?: () => void;
  showProgress?: boolean;
  allowSkip?: boolean;
  persistent?: boolean; // 新增：是否为常驻模式
  headerMode?: boolean; // 新增：是否为页头模式
}

export const Guide: React.FC<GuideProps> = ({
  steps,
  isOpen,
  onClose,
  onComplete,
  onSkip,
  showProgress = true,
  allowSkip = true,
  persistent = false,
  headerMode = false
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;

  useEffect(() => {
    if (!isOpen || !currentStepData) {
      setTargetElement(null);
      return;
    }

    // 如果没有目标选择器，直接返回
    if (!currentStepData.target) {
      setTargetElement(null);
      return;
    }

    try {
      const element = document.querySelector(currentStepData.target) as HTMLElement;
      if (element) {
        setTargetElement(element);
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // 执行步骤动作
        if (currentStepData.action) {
          setTimeout(() => {
            currentStepData.action?.();
          }, 500);
        }
      } else {
        // 目标元素不存在时，清空targetElement
        setTargetElement(null);
        console.warn(`Guide: 目标元素未找到: ${currentStepData.target}`);
      }
    } catch (error) {
      console.error('Guide: 查找目标元素时出错:', error);
      setTargetElement(null);
    }
  }, [currentStep, currentStepData, isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && allowSkip) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, allowSkip, onClose]);

  const handleNext = useCallback(() => {
    if (isLastStep) {
      onComplete?.();
      onClose();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  }, [isLastStep, onComplete, onClose]);

  const handlePrevious = useCallback(() => {
    if (!isFirstStep) {
      setCurrentStep(prev => prev - 1);
    }
  }, [isFirstStep]);

  const handleSkip = useCallback(() => {
    if (onSkip) {
      onSkip();
    }
    onClose();
  }, [onSkip, onClose]);

  const handleMinimize = useCallback(() => {
    setIsMinimized(true);
  }, []);

  const handleMaximize = useCallback(() => {
    setIsMinimized(false);
  }, []);

  const handleComplete = useCallback(() => {
    if (onComplete) {
      onComplete();
    }
    onClose();
  }, [onComplete, onClose]);

  const handleStepClick = useCallback((stepIndex: number) => {
    setCurrentStep(stepIndex);
  }, []);

  const getPageRoute = (stepId: string) => {
    const routeMap: { [key: string]: string } = {
        'rule-config': '/rule-config',
        'risk-insight': '/risk-insight'
      };
    return routeMap[stepId] || '/';
  };

  const handleTitleClick = useCallback((stepId: string) => {
    const route = getPageRoute(stepId);
    navigate(route);
  }, [navigate]);

  const getTooltipPosition = () => {
    if (!targetElement || !tooltipRef.current) return {};

    const targetRect = targetElement.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const position = currentStepData.position || 'bottom';
    
    const spacing = 16;
    
    switch (position) {
      case 'top':
        return {
          top: targetRect.top - tooltipRect.height - spacing,
          left: targetRect.left + (targetRect.width - tooltipRect.width) / 2
        };
      case 'bottom':
        return {
          top: targetRect.bottom + spacing,
          left: targetRect.left + (targetRect.width - tooltipRect.width) / 2
        };
      case 'left':
        return {
          top: targetRect.top + (targetRect.height - tooltipRect.height) / 2,
          left: targetRect.left - tooltipRect.width - spacing
        };
      case 'right':
        return {
          top: targetRect.top + (targetRect.height - tooltipRect.height) / 2,
          left: targetRect.right + spacing
        };
      default:
        return {
          top: targetRect.bottom + spacing,
          left: targetRect.left + (targetRect.width - tooltipRect.width) / 2
        };
    }
  };

  if (!isOpen || !currentStepData) return null;

  // 页头模式渲染
  if (headerMode) {
    return (
      <div className="px-6 py-4">
        <div className="mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-sm p-6 border border-blue-100">
            {/* 头部信息 */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <HelpCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 tracking-tight">DLP全链路引导</h3>
                  <p className="text-sm text-gray-600 font-medium">快速配置数据防泄漏系统</p>
                </div>
              </div>
              {allowSkip && (
                <Button
                  size="small"
                  onClick={onClose}
                  style={{ 
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: '#6b7280'
                  }}
                  title="关闭引导"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
            
            {/* 整体流程概览 */}
            <div className="mb-6">
              <div className="flex items-center relative px-10">
                
                {/* 连接线 - 与圆形按钮中心对齐 */}
                <div className="absolute left-16 right-16 h-1 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full z-0" style={{ top: '23px' }} />
                
                {/* 步骤节点 */}
                {steps.map((step, index) => {
                  const isCurrent = index === currentStep;
                  
                  return (
                    <div key={step.id} className="flex flex-col items-center relative z-10" style={{ flex: '1 1 0%' }}>
                      {/* 步骤圆圈 - 优化设计 */}
                      <button
                        onClick={() => handleStepClick(index)}
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 hover:scale-110 cursor-pointer border-3 transform hover:-translate-y-1 ${
                          isCurrent 
                            ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-blue-400 shadow-xl hover:shadow-2xl hover:from-blue-600 hover:to-indigo-700' 
                            : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400 hover:text-blue-600 shadow-md hover:shadow-lg hover:bg-blue-50'
                        }`}
                        title={`跳转到${step.title}`}
                      >
                        {index + 1}
                      </button>
                      
                      {/* 步骤标题 */}
                      <div className="mt-3 text-center max-w-28">
                        <div className={`text-xs font-semibold leading-tight transition-colors duration-300 ${
                          isCurrent ? 'text-blue-700' : 'text-gray-600'
                        }`}>
                          {step.title.replace(/第[一二三四五六]步：/, '')}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* 当前步骤内容 */}
            <div className="space-y-4">
              {/* 步骤信息 */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h4 
                    className="text-xl font-bold text-gray-900 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:scale-105"
                    onClick={() => handleTitleClick(currentStepData.id)}
                    title="点击跳转到对应页面"
                  >
                    {currentStepData.title}
                  </h4>
                  <ExternalLink className="w-5 h-5 text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-110" />
                </div>
                <p className="text-gray-700 leading-relaxed font-normal" style={{ fontSize: '13px' }}>
                  {currentStepData.content}
                </p>
              </div>
              

            </div>
          </div>
        </div>
      </div>
    );
  }

  // 常驻模式下的最小化状态
  if (persistent && isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          type="primary"
          onClick={handleMaximize}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            backgroundColor: '#3b82f6',
            borderColor: '#3b82f6',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
          }}
        >
          <HelpCircle className="w-4 h-4" />
          引导助手
        </Button>
      </div>
    );
  }

  return (
    <>
      {/* 遮罩层 */}
      {!persistent && (
        <div className="guide-overlay" onClick={allowSkip ? onClose : undefined}>
          {/* 高亮目标元素 */}
          {targetElement && (
            <div
              className="guide-highlight"
              style={{
                position: 'absolute',
                top: targetElement.getBoundingClientRect().top - 4,
                left: targetElement.getBoundingClientRect().left - 4,
                width: targetElement.getBoundingClientRect().width + 8,
                height: targetElement.getBoundingClientRect().height + 8,
                border: '2px solid #1890ff',
                borderRadius: '4px',
                backgroundColor: 'rgba(24, 144, 255, 0.1)',
                pointerEvents: 'none',
                zIndex: 1001
              }}
            />
          )}
        </div>
      )}

      {/* 引导提示框 */}
      <div
        ref={tooltipRef}
        className={`guide-tooltip ${persistent ? 'guide-tooltip-persistent' : ''}`}
        style={{
          position: persistent ? 'fixed' : 'absolute',
          ...(persistent ? { bottom: '20px', right: '20px', maxWidth: '360px' } : getTooltipPosition()),
          zIndex: 1002,
          maxWidth: persistent ? '360px' : '320px',
          minWidth: persistent ? '320px' : '280px',
          backgroundColor: 'white',
          border: '1px solid #e8e8e8',
          borderRadius: persistent ? '12px' : '8px',
          boxShadow: persistent ? '0 8px 24px rgba(0, 0, 0, 0.2)' : '0 4px 12px rgba(0, 0, 0, 0.15)',
          padding: '16px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-semibold text-gray-900 m-0">
              {persistent ? 'DLP引导助手' : currentStepData.title}
            </h3>
            {showProgress && (
              <span className="text-sm text-gray-500">
                ({currentStep + 1}/{steps.length})
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {persistent && (
              <Button
                size="mini"
                onClick={handleMinimize}
                style={{ 
                  padding: '4px',
                  height: 'auto',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#6b7280'
                }}
                title="最小化"
              >
                <Minimize2 className="w-4 h-4" />
              </Button>
            )}
            {allowSkip && (
              <Button
                size="mini"
                onClick={onClose}
                style={{ 
                  padding: '4px',
                  height: 'auto',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#6b7280'
                }}
                title="关闭引导"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
          
          {/* 内容 */}
          <div className="mb-4">
            {persistent && (
              <div className="mb-3">
                <h4 className="text-base font-medium text-gray-800 mb-2">
                  {currentStepData.title}
                </h4>
              </div>
            )}
            <p className="text-gray-600 text-sm leading-relaxed m-0">
              {currentStepData.content}
            </p>
          </div>
          
          {/* 进度条 */}
          {showProgress && (
            <div className="mb-4">
              <div className="w-full bg-gray-200 rounded-full h-1">
                <div
                  className="bg-blue-500 h-1 rounded-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                />
              </div>
              <div className="text-xs text-gray-500 text-center mt-2">
                步骤 {currentStep + 1} / {steps.length}
              </div>
            </div>
          )}
          

      </div>
    </>
  );
};

// 引导管理 Hook
export const useGuide = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentGuide, setCurrentGuide] = useState<GuideStep[]>([]);
  const [isPersistent, setIsPersistent] = useState(false);

  const startGuide = (steps: GuideStep[], persistent = false) => {
    setCurrentGuide(steps);
    setIsPersistent(persistent);
    setIsOpen(true);
  };

  const closeGuide = () => {
    setIsOpen(false);
    setCurrentGuide([]);
    setIsPersistent(false);
  };

  return {
    isOpen,
    steps: currentGuide,
    isPersistent,
    startGuide,
    closeGuide
  };
};