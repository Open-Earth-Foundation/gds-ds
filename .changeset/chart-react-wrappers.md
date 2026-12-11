---
'@open-earth-foundation/gds-charts': minor
---

Add React chart components at `@open-earth-foundation/gds-charts/react` (StackedBarChart, LineChart, ChartDataTable) that render safely on the server: Highcharts loads in the browser only, and the server HTML carries a height-reserving placeholder and the data table. Add `withGdsTheme(options, mode)`, typed as Highcharts `Options`. The Highcharts peer range is now >=12.
