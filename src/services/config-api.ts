// 配置管理API服务

// 更新.env文件中的Figma Token
export const updateFigmaToken = async (token: string): Promise<boolean> => {
  try {
    // 读取当前.env文件内容
    const response = await fetch('http://localhost:3001/api/config/env', {
      method: 'GET'
    });
    
    if (!response.ok) {
      throw new Error('无法读取配置文件');
    }
    
    const currentEnv = await response.text();
    
    // 更新VITE_FIGMA_ACCESS_TOKEN
    const updatedEnv = currentEnv.replace(
      /VITE_FIGMA_ACCESS_TOKEN=.*/,
      `VITE_FIGMA_ACCESS_TOKEN=${token}`
    );
    
    // 保存更新后的内容
    const updateResponse = await fetch('http://localhost:3001/api/config/env', {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain'
      },
      body: updatedEnv
    });
    
    return updateResponse.ok;
  } catch (error) {
    console.error('更新Token失败:', error);
    return false;
  }
};

// 验证Figma Token
export const validateFigmaToken = async (token: string): Promise<boolean> => {
  try {
    const response = await fetch('https://api.figma.com/v1/me', {
      headers: {
        'X-Figma-Token': token
      }
    });
    return response.ok;
  } catch (error) {
    console.error('Token验证失败:', error);
    return false;
  }
};

// 获取当前配置状态
export const getConfigStatus = async (): Promise<{
  hasValidToken: boolean;
  tokenPreview?: string;
}> => {
  try {
    const response = await fetch('http://localhost:3001/api/config/status');
    if (!response.ok) {
      return { hasValidToken: false };
    }
    return await response.json();
  } catch (error) {
    console.error('获取配置状态失败:', error);
    return { hasValidToken: false };
  }
};

// 保存生成的组件到文件
export const saveGeneratedComponent = async (
  component: string,
  filePath: string = 'src/pages/FileOutboundPolicyCreate.tsx'
): Promise<boolean> => {
  try {
    const response = await fetch('http://localhost:3001/api/files/save', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        filePath,
        content: component
      })
    });
    
    return response.ok;
  } catch (error) {
    console.error('保存组件失败:', error);
    return false;
  }
};