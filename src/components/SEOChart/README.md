# SEO Chart Component

An interactive line chart visualization for displaying monthly SEO visits with a smooth color transition at the intervention point.

## Features

- Single continuous line chart using Recharts
- Smooth SVG gradient color transition from gray to yellow-green at intervention month
- Automatic Y-axis scaling based on data
- Configurable X-axis with month labels
- Smooth animation on load (line draws from left to right)
- Hover tooltip showing month name and visit count
- Dark background theme (#0a0a0a)
- Fully responsive design
- Slot-based data input system

## Props

- **title** (Text): Chart title displayed above the chart (default: "Monthly SEO Visits")
- **interventionMonth** (Variant): Dropdown (1-12) to select when intervention started and color should transition to yellow-green

## Slots

- **Month Items**: Accepts SEOChartMonth child components to populate chart data

## Usage

Add the SEOChart component to your page, then add SEOChartMonth components inside the "Month Items" slot. Each SEOChartMonth represents one data point on the chart.

## Example

```jsx
<SEOChart title="Monthly SEO Visits" interventionMonth="6">
  <SEOChartMonth monthLabel="Jan 2024" visits="1000" isGreen={false} />
  <SEOChartMonth monthLabel="Feb 2024" visits="1200" isGreen={false} />
  <SEOChartMonth monthLabel="Mar 2024" visits="1150" isGreen={false} />
  <SEOChartMonth monthLabel="Apr 2024" visits="1300" isGreen={false} />
  <SEOChartMonth monthLabel="May 2024" visits="1400" isGreen={false} />
  <SEOChartMonth monthLabel="Jun 2024" visits="2500" isGreen={true} />
  <SEOChartMonth monthLabel="Jul 2024" visits="3200" isGreen={true} />
  <SEOChartMonth monthLabel="Aug 2024" visits="3800" isGreen={true} />
  <SEOChartMonth monthLabel="Sep 2024" visits="4200" isGreen={true} />
  <SEOChartMonth monthLabel="Oct 2024" visits="4500" isGreen={true} />
  <SEOChartMonth monthLabel="Nov 2024" visits="5000" isGreen={true} />
  <SEOChartMonth monthLabel="Dec 2024" visits="5500" isGreen={true} />
</SEOChart>
```

## Color Transition

The chart uses an SVG linear gradient to create a smooth color transition:
- Gray (#444444) before intervention month
- Yellow-green (#CCFF00) from intervention month onwards
- Smooth gradient transition at the intervention point

## Responsive Breakpoints

- Desktop: Full padding and 400px height
- Tablet (768px): Reduced padding and 300px height
- Mobile (480px): Minimal padding and 250px height

## Animation

The line chart animates on load with a 2-second drawing animation from left to right, creating a smooth visual effect.
