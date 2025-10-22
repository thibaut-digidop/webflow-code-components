# SEO Chart

A line chart component that visualizes monthly SEO visits with intervention point highlighting to showcase growth periods.

## Features

- **Intervention point highlighting** - Months before intervention in gray, after in yellow-green
- **Smooth animations** - Line draws from left to right on load
- **Responsive design** - Adapts to different screen sizes
- **Interactive tooltips** - Hover to view exact visit counts
- **Customizable data** - 12 configurable monthly values
- **Gradient fill** - Visual depth with dark green gradient under the curve

## Props

### Data Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `interventionMonth` | string | '6' | Month when intervention started (1-12). Data from this month onwards highlighted in yellow-green |
| `january` | string | '1200' | Number of visits for January |
| `february` | string | '1300' | Number of visits for February |
| `march` | string | '1250' | Number of visits for March |
| `april` | string | '1400' | Number of visits for April |
| `may` | string | '1500' | Number of visits for May |
| `june` | string | '1800' | Number of visits for June |
| `july` | string | '2200' | Number of visits for July |
| `august` | string | '2800' | Number of visits for August |
| `september` | string | '3200' | Number of visits for September |
| `october` | string | '3600' | Number of visits for October |
| `november` | string | '4000' | Number of visits for November |
| `december` | string | '4500' | Number of visits for December |

## Webflow Setup

1. **Add SEO Chart component** to canvas
2. **Configure intervention month** - Select month (1-12) when your SEO efforts began
3. **Enter monthly values** - Input visit counts for each month
4. Component will automatically:
   - Generate month labels (Jan 2023, Feb 2023, etc.)
   - Color months before intervention in gray (#444)
   - Color months from intervention onwards in yellow-green (#CCFF00)
   - Animate the line on load

## Usage

```tsx
import SEOChart from './components/SEOChart';

<SEOChart
  interventionMonth="6"
  january="1200"
  february="1300"
  march="1250"
  april="1400"
  may="1500"
  june="1800"
  july="2200"
  august="2800"
  september="3200"
  october="3600"
  november="4000"
  december="4500"
/>
```

## Styling Approach

The component uses a fixed design optimized for SEO reporting:

- **Background**: Black (#0a0a0a) for professional appearance
- **Grid**: Subtle horizontal lines (#222) for readability
- **Line colors**: Gray (#444) before intervention, yellow-green (#CCFF00) after
- **Points**: White circles with colored stroke
- **Fill**: Dark green gradient (#2d5016) at 50% opacity
- **Title**: Small white text "Monthly SEO Visits" at top right

## Technical Notes

- Built with Recharts library for smooth animations
- SSR disabled (requires browser APIs)
- Responsive breakpoints at 768px and 480px
- Shadow DOM isolated (styles don't leak)
- Canvas-based rendering for performance
- Date labels auto-generated from start year (2023)
- Y-axis scales automatically based on data
