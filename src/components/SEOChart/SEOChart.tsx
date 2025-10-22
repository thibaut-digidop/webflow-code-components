import React from 'react';
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area } from 'recharts';

interface SEOChartProps {
  interventionMonth: number;
  monthlyValues: number[];
}

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const SEOChart: React.FC<SEOChartProps> = ({ interventionMonth, monthlyValues }) => {
  const startYear = 2023;

  const data = monthlyValues.map((value, index) => {
    const monthIndex = index % 12;
    const year = startYear + Math.floor(index / 12);
    const isAfterIntervention = index >= interventionMonth - 1;

    return {
      name: `${monthNames[monthIndex]} ${year}`,
      value: value,
      valueBefore: !isAfterIntervention ? value : null,
      valueAfter: isAfterIntervention ? value : null,
      isAfterIntervention
    };
  });

  const maxValue = Math.max(...monthlyValues);
  const yAxisTicks = [0, Math.ceil(maxValue / 5), Math.ceil(maxValue / 4), Math.ceil(maxValue / 3), Math.ceil(maxValue / 2), maxValue];

  const CustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (cx === undefined || cy === undefined) return null;
    return (
      <circle
        cx={cx}
        cy={cy}
        r={4}
        fill="#ffffff"
        stroke={payload.isAfterIntervention ? '#CCFF00' : '#444444'}
        strokeWidth={2}
      />
    );
  };

  return (
    <div className="seo-chart-container">
      <div className="seo-chart-header">
        <h3 className="seo-chart-title">Monthly SEO Visits</h3>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
        >
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2d5016" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#2d5016" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="0" stroke="#222222" vertical={false} />
          <XAxis
            dataKey="name"
            stroke="#ffffff"
            tick={{ fill: '#888888', fontSize: 12 }}
            axisLine={{ stroke: '#222222' }}
          />
          <YAxis
            ticks={yAxisTicks}
            stroke="#ffffff"
            tick={{ fill: '#888888', fontSize: 12 }}
            axisLine={{ stroke: '#222222' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1a1a',
              border: '1px solid #333333',
              borderRadius: '4px',
              color: '#ffffff'
            }}
            formatter={(value: any) => [value, 'Visits']}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="none"
            fill="url(#colorValue)"
            isAnimationActive={true}
            animationDuration={1500}
          />
          <Line
            type="monotone"
            dataKey="valueBefore"
            stroke="#444444"
            strokeWidth={2.5}
            dot={<CustomDot />}
            isAnimationActive={true}
            animationDuration={1500}
            animationEasing="ease-in-out"
            connectNulls={false}
          />
          <Line
            type="monotone"
            dataKey="valueAfter"
            stroke="#CCFF00"
            strokeWidth={2.5}
            dot={<CustomDot />}
            isAnimationActive={true}
            animationDuration={1500}
            animationEasing="ease-in-out"
            connectNulls={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SEOChart;
