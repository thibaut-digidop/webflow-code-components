import React from 'react';
import { declareComponent } from '@webflow/react';
import { props } from '@webflow/data-types';
import SEOChart from './SEOChart';
import './SEOChart.css';

interface SEOChartWebflowProps {
  interventionMonth?: string;
  january?: string;
  february?: string;
  march?: string;
  april?: string;
  may?: string;
  june?: string;
  july?: string;
  august?: string;
  september?: string;
  october?: string;
  november?: string;
  december?: string;
}

const SEOChartWebflow = ({
  interventionMonth = '6',
  january = '1200',
  february = '1300',
  march = '1250',
  april = '1400',
  may = '1500',
  june = '1800',
  july = '2200',
  august = '2800',
  september = '3200',
  october = '3600',
  november = '4000',
  december = '4500'
}: SEOChartWebflowProps) => {
  const parsedInterventionMonth = parseInt(interventionMonth, 10);

  const monthlyValues = [
    parseFloat(january),
    parseFloat(february),
    parseFloat(march),
    parseFloat(april),
    parseFloat(may),
    parseFloat(june),
    parseFloat(july),
    parseFloat(august),
    parseFloat(september),
    parseFloat(october),
    parseFloat(november),
    parseFloat(december)
  ];

  return (
    <SEOChart
      interventionMonth={parsedInterventionMonth}
      monthlyValues={monthlyValues}
    />
  );
};

export default declareComponent(SEOChartWebflow, {
  name: 'SEO Chart',
  description: 'A line chart showing monthly SEO visits with customizable intervention point highlighting growth periods.',
  group: 'Charts',

  props: {
    interventionMonth: props.Variant({
      name: 'Intervention Month',
      options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      defaultValue: '6',
      group: 'Charts',
      tooltip: 'Select the month when intervention started (1-12). Data from this month onwards will be highlighted in yellow-green.'
    }),

    january: props.Text({
      name: 'January',
      defaultValue: '1200',
      group: 'Charts',
      tooltip: 'Number of visits for January'
    }),

    february: props.Text({
      name: 'February',
      defaultValue: '1300',
      group: 'Charts',
      tooltip: 'Number of visits for February'
    }),

    march: props.Text({
      name: 'March',
      defaultValue: '1250',
      group: 'Charts',
      tooltip: 'Number of visits for March'
    }),

    april: props.Text({
      name: 'April',
      defaultValue: '1400',
      group: 'Charts',
      tooltip: 'Number of visits for April'
    }),

    may: props.Text({
      name: 'May',
      defaultValue: '1500',
      group: 'Charts',
      tooltip: 'Number of visits for May'
    }),

    june: props.Text({
      name: 'June',
      defaultValue: '1800',
      group: 'Charts',
      tooltip: 'Number of visits for June'
    }),

    july: props.Text({
      name: 'July',
      defaultValue: '2200',
      group: 'Charts',
      tooltip: 'Number of visits for July'
    }),

    august: props.Text({
      name: 'August',
      defaultValue: '2800',
      group: 'Charts',
      tooltip: 'Number of visits for August'
    }),

    september: props.Text({
      name: 'September',
      defaultValue: '3200',
      group: 'Charts',
      tooltip: 'Number of visits for September'
    }),

    october: props.Text({
      name: 'October',
      defaultValue: '3600',
      group: 'Charts',
      tooltip: 'Number of visits for October'
    }),

    november: props.Text({
      name: 'November',
      defaultValue: '4000',
      group: 'Charts',
      tooltip: 'Number of visits for November'
    }),

    december: props.Text({
      name: 'December',
      defaultValue: '4500',
      group: 'Charts',
      tooltip: 'Number of visits for December'
    })
  },

  options: {
    applyTagSelectors: false,
    ssr: false
  }
});
