# SEO Chart Month Component

A data container component for SEO chart visualization. This component stores month data as data attributes and is used as a child component within the SEOChart slot.

## Features

- Invisible data container component
- Stores month data via data attributes
- Provides data to parent SEOChart component
- Configurable month label, visits count, and color indicator

## Props

- **monthLabel** (Text): Month label with year (e.g., "Jan 2024", "Feb 2024")
- **visits** (Text): Numeric value for visits count
- **isGreen** (Checkbox): Boolean indicating if this month should use green color (true = yellow-green, false = gray)

## Usage

Add multiple SEOChartMonth components inside the SEOChart component's "Month Items" slot. Each component represents one data point on the chart.

## Data Attributes

The component outputs the following data attributes:
- `data-month-label`: Month label string
- `data-month-visits`: Visit count string
- `data-is-green`: Boolean string ("true" or "false")

## Example

```jsx
<SEOChart title="Monthly SEO Visits" interventionMonth="6">
  <SEOChartMonth monthLabel="Jan 2024" visits="1000" isGreen={false} />
  <SEOChartMonth monthLabel="Feb 2024" visits="1200" isGreen={false} />
  <SEOChartMonth monthLabel="Jun 2024" visits="2500" isGreen={true} />
</SEOChart>
```
