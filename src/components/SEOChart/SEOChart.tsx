import React, { ReactNode, useEffect, useRef, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import './SEOChart.css';

export type SEOChartProps = {
  title: string;
  interventionMonth: string;
  children?: ReactNode;
};

type ChartDataPoint = {
  monthLabel: string;
  visits: number;
  isGreen: boolean;
};

export const SEOChart: React.FC<SEOChartProps> = ({
  title,
  interventionMonth,
  children,
}) => {
  const slotRef = useRef<HTMLDivElement>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    if (!slotRef.current) return;

    const elements = slotRef.current.querySelectorAll('[data-month-label]');
    const data: ChartDataPoint[] = [];

    elements.forEach((element) => {
      const monthLabel = element.getAttribute('data-month-label') || '';
      const visits = parseInt(element.getAttribute('data-month-visits') || '0', 10);
      const isGreen = element.getAttribute('data-is-green') === 'true';

      data.push({ monthLabel, visits, isGreen });
    });

    setChartData(data);

    setTimeout(() => {
      setIsAnimated(true);
    }, 100);
  }, [children]);

  const interventionIndex = parseInt(interventionMonth, 10) - 1;

  const gradientId = 'colorGradient';

  const maxVisits = Math.max(...chartData.map(d => d.visits), 0);
  const yAxisDomain = [0, Math.ceil(maxVisits * 1.1)];

  return (
    <div className="seo-chart-container">
      <h2 className="seo-chart-title">{title}</h2>
      <div className="seo-chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                {chartData.map((_, index) => {
                  const position = (index / (chartData.length - 1)) * 100;
                  const color = index < interventionIndex ? '#444444' : '#CCFF00';
                  return <stop key={index} offset={`${position}%`} stopColor={color} />;
                })}
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#222222" />
            <XAxis
              dataKey="monthLabel"
              stroke="#888888"
              tick={{ fill: '#888888', fontSize: 12 }}
            />
            <YAxis
              stroke="#888888"
              tick={{ fill: '#888888', fontSize: 12 }}
              domain={yAxisDomain}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #333333',
                borderRadius: '4px',
                color: '#ffffff',
              }}
              labelStyle={{ color: '#CCFF00' }}
            />
            <Line
              type="monotone"
              dataKey="visits"
              stroke={`url(#${gradientId})`}
              strokeWidth={3}
              dot={{ fill: '#CCFF00', r: 4 }}
              animationDuration={2000}
              animationBegin={0}
              isAnimationActive={isAnimated}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div ref={slotRef} className="seo-chart-slot">
        {children}
      </div>
    </div>
  );
};
