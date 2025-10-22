import { declareComponent } from '@webflow/react';
import { props } from '@webflow/data-types';
import { SEOChart } from './SEOChart';

export default declareComponent(SEOChart, {
  name: 'SEO Chart',
  description: 'Interactive line chart visualization for monthly SEO visits with color transition at intervention point',
  group: 'Data Visualization',
  props: {
    title: props.Text({
      name: 'Chart Title',
      defaultValue: 'Monthly SEO Visits',
      tooltip: 'Title displayed above the chart',
    }),
    interventionMonth: props.Variant({
      name: 'Intervention Month',
      defaultValue: '6',
      options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      tooltip: 'Month when intervention started (color changes from gray to yellow-green)',
    }),
    children: props.Slot({
      name: 'Month Items',
      tooltip: 'Add SEOChartMonth components here to populate chart data',
    }),
  },
});
