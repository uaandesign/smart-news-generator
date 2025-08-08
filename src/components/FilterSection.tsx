import React from 'react';
import { Input, Select, Space } from '@arco-design/web-react';

const { Option } = Select;

interface FilterItem {
  type: 'search' | 'select';
  label: string;
  placeholder: string;
  value?: any;
  onChange?: (value: any) => void;
  options?: { value: string; label: string }[];
  width?: number;
  mode?: 'multiple' | undefined;
}

interface FilterSectionProps {
  filters: FilterItem[];
  actions?: React.ReactNode;
  style?: React.CSSProperties;
}

const FilterSection: React.FC<FilterSectionProps> = ({ filters, actions, style }) => {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      border: '1px solid #E5E6EB',
      borderRadius: '6px',
      padding: '16px',
      marginBottom: '16px',
      ...style
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flex: 1
        }}>
          {filters.map((filter, index) => (
            <div key={index} style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px'
            }}>
              <label style={{
                fontSize: '12px',
                fontWeight: 500,
                lineHeight: '20px',
                color: '#4E5969',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
              }}>
                {filter.label}
              </label>
              <div>
                {filter.type === 'search' ? (
                  <Input.Search
                    placeholder={filter.placeholder}
                    value={filter.value}
                    onChange={filter.onChange}
                    allowClear
                    size="default"
                    style={{ 
                      width: filter.width || 240,
                      height: '32px',
                      borderRadius: '6px',
                      border: '1px solid #E5E6EB',
                      fontSize: '14px'
                    }}
                  />
                ) : (
                  <Select
                    placeholder={filter.placeholder}
                    value={filter.value}
                    onChange={filter.onChange}
                    mode={filter.mode}
                    allowClear
                    size="default"
                    showSearch
                    style={{ 
                      width: filter.width || 200,
                      height: '32px',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  >
                    {filter.options?.map(option => (
                      <Option key={option.value} value={option.value}>
                        {option.label}
                      </Option>
                    ))}
                  </Select>
                )}
              </div>
            </div>
          ))}
        </div>
        {actions && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterSection;
export type { FilterItem, FilterSectionProps };