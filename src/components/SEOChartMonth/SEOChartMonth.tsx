import React, { ReactNode } from 'react';
import './SEOChartMonth.css';

export type SEOChartMonthProps = {
  monthLabel: string;
  visits: string;
  isGreen: boolean;
  children?: ReactNode;
};

export const SEOChartMonth: React.FC<SEOChartMonthProps> = ({
  monthLabel,
  visits,
  isGreen,
  children
}) => {
  return (
    <div
      className="seo-chart-month-wrapper"
      data-month-label={monthLabel}
      data-month-visits={visits}
      data-is-green={isGreen.toString()}
    >
      {children}
    </div>
  );
};
