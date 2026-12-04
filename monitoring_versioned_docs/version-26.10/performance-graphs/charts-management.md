---
id: charts-management
title: Charts management
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

The monitoring interface generates graphs from the data collected by your checks. Graphs help you to understand how a
resource behaves over time, to spot trends and to compare values with the configured thresholds.

There are two types of graphs:

- **Performance graphs** show the evolution of the metrics (performance data) of a service, for example the filling
  level of a hard disk or the network traffic. The x-axis is always a time period, the y-axis uses the unit of the
  metric (Volts, Bytes, %, ...).
- **Status graphs** (history graphs) show the evolution of the status of a service over time. Their y-axis does not
  vary: only the color shows the status of the object:
  - <span style={{color:'green'}}>Green</span> for OK status
  - <span style={{color:'orange'}}>Orange</span> for WARNING status
  - <span style={{color:'red'}}>Red</span> for CRITICAL status
  - <span style={{color:'grey'}}>Grey</span> for UNKNOWN status

Example of a performance graph:

![Performance graph](../assets/performance-graphs/01perf_graph.png)

:::info

Graphs are only available for services whose check returns performance data. The layout of the graphs can be customized
with [graph templates](./graph-template.md), [curves](./chart-curves.md) and [virtual metrics](./virtual-metrics.md).

:::

## Where to find graphs

There are several ways to display performance graphs:

- In the list of services under <Breadcrumb crumbs={["Monitoring", "Status Details", "Services"]} />, by hovering over the
  graph icon ![graph icon](../assets/performance-graphs/column-chart.png) of a service.
- From the host detail page, by clicking **View graphs for host**.
- From the service detail page.
- From <Breadcrumb crumbs={["Monitoring", "Performances", "Graphs"]} />, to display and compare multiple graphs
  (see [View multiple graphs](#view-multiple-graphs)).

Status graphs are available:

- From the service detail page.
- From <Breadcrumb crumbs={["Monitoring", "Performances", "Graphs"]} />, after selecting a specific service.

## View multiple graphs

Navigate to <Breadcrumb crumbs={["Monitoring", "Performances", "Graphs"]} /> to display up to 18 graphs at the same time.

![Graphs page filters](../assets/performance-graphs/graphs-page-filters-annotated.png)

### Select graphs and period

- <ImageCounter num={1} disableMargin /> **Chart**: select the graphs (services) you want to display. Several graphs can be selected.
- <ImageCounter num={2} disableMargin /> **Period**: select a predefined time window, from **Last 3 hours** up to **Last year**.
- <ImageCounter num={3} disableMargin /> **From** and <ImageCounter num={4} disableMargin /> **To**: define a custom time
  window (date and time) instead of a predefined period.
- <ImageCounter num={5} disableMargin /> **Filter by Host**, <ImageCounter num={6} disableMargin /> **Filter by Hostgroup**
  and <ImageCounter num={7} disableMargin /> **Filter by Servicegroup**: restrict the **Chart** list to the graphs linked to
  the selected resources. Use the red cross next to a filter to clear it.

### Page actions

- <ImageCounter num={8} disableMargin /> **Refresh**: refreshes the data of all displayed graphs manually.
- <ImageCounter num={9} disableMargin /> **Auto refresh**: click the timer icon and select an interval (**None**, **1 minute**,
  **5 minutes**, **15 minutes** or **30 minutes**) to refresh the graphs automatically.
- <ImageCounter num={10} disableMargin /> **Columns**: displays the graphs in 1, 2 or 3 columns.

:::tip

If a graph contains more than 20 metrics, it is not drawn immediately because it may cause performance issues.
Click **Display anyway** to draw it nevertheless, or use **Split chart** to display one graph per metric.

:::

### Graph actions

{/* TODO-SCREENSHOT: assets/performance-graphs/graphs-page-chart-actions-annotated.png — Monitoring > Performances > Graphs with at least one chart containing data selected; markers: 1=remove (X) icon in the chart title, 2=Split chart button, 3=Display multiple periods button, 4=PNG export icon, 5=CSV export icon, 6=<< button (left of the chart), 7=>> button (right of the chart) ; marker color #1F5FA8 (blue) */}
![Graphs page with charts](../assets/performance-graphs/01graph_list.png)

Each displayed graph offers the following actions:

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Remove**: removes the graph from the page.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Split chart**: splits a graph with multiple curves into multiple graphs, each
  containing one curve.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Display multiple periods**: displays the graph over a period of 1 day, 1 week,
  1 month and 1 year.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Export as PNG**: downloads the graph as an image.
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Export as CSV**: downloads the data of the graph as a CSV file.
- <ImageCounter color="#1F5FA8" num={6} disableMargin /> and <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Move in time**: moves the displayed
  period backward (`<<`) or forward (`>>`).

You can also zoom in on a time period by clicking on the graph and selecting a time window with the mouse:

![Zoom in on a graph](../assets/performance-graphs/chart_zoom.gif)

## Related pages

- [Curves](./chart-curves.md)
- [Graph template](./graph-template.md)
- [Virtual metrics](./virtual-metrics.md)
