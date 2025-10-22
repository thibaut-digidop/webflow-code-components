import { declareComponent } from '@webflow/react';
import { props } from '@webflow/data-types';
import { SEOChartMonth } from './SEOChartMonth';

export default declareComponent(SEOChartMonth, {
  name: 'SEO Chart Month',
  description: 'Data item component for SEO chart - stores month data as data attributes',
  group: 'Data',
  props: {
    monthLabel: props.Text({
      name: 'Month Label',
      defaultValue: 'Jan 2024',
      tooltip: 'Month label with year (e.g., "Jan 2024")',
    }),
    visits: props.Text({
      name: 'Visits',
      defaultValue: '1000',
      tooltip: 'Number of visits for this month',
    }),
    isGreen: props.Boolean({
      name: 'Is Green',
      defaultValue: false,
      tooltip: 'Whether this month should use green color (after intervention)',
    }),
  },
});
