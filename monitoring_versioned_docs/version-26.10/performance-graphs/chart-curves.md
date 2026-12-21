---
id: chart-curves
title: Curves
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Monitoring", "Performances", "Curves"]} />

A curve is the graphical representation of one metric (performance data collected by a check) in a performance graph.
A graph can contain several curves. With **curve templates** (also called *data source templates*) you define how a
given metric is drawn: line and area colors, stacking, inversion, the legend and the statistics (minimum, maximum,
average, ...) printed below the graph.

Curve templates are matched by the **metric name**: every graph that contains a metric whose name equals the
*Data Source Name* of a curve template uses that template, unless the template is restricted to specific services.

## Curve template list

Navigate to <Breadcrumb crumbs={["Monitoring", "Performances", "Curves"]} /> to see all existing curve templates.
The monitoring system already ships with curve templates for common metrics (for example CPU, disk or memory metrics).

The list shows, for each curve template, the colors, the **Data Source Name**, the **Legend**, and whether the curve is
**Stacked**, its **Order**, **Transparency**, **Thickness** and **Filling**.

- Use the **Curve** search field at the top to filter the list by name.
- Click **Add** to create a new curve template, or click the name of an existing one to edit it.
- Select one or more curve templates and use the **More actions...** menu to **Duplicate** or **Delete** them.
  The number in the **Options** column defines how many copies are created when duplicating.

## Create or edit a curve template

Click **Add** on the list page. The **Add a Data Source Template** form opens.

![Curve template form](../assets/performance-graphs/curve-form-annotated.png)

### General information

- <ImageCounter num={1} disableMargin /> **Template Name** *(required)*: the name of the curve template.
- <ImageCounter num={2} disableMargin /> **Linked Host Services**: restricts the curve template to one or more
  host/service pairs. If this field is empty, the curve template is applied to **all** services that provide this metric.
- <ImageCounter num={3} disableMargin /> **Data Source Name** *(required)*: the name of the metric that will use this
  definition. It must be the exact name of the metric as returned by the check plugin.
- <ImageCounter num={4} disableMargin /> **List of known metrics**: lists the metrics already collected by your services.
  Select a metric to copy its name into the **Data Source Name** field and avoid typing errors.

### Display optional modifier

- <ImageCounter num={5} disableMargin /> **Stack**: stacks this curve on top of the other stacked curves of the graph.
  Useful to show the share of one metric compared to others (for example the CPU time split into *user*, *system*, *idle*, ...).
- <ImageCounter num={6} disableMargin /> **Order**: when **Stack** is enabled, defines the stacking/display order.
  The smaller the number, the closer the curve is to the x-axis.
- <ImageCounter num={7} disableMargin /> **Invert**: draws the curve with negative values (mirrored on the x-axis).
  Useful to compare incoming and outgoing traffic in the same graph.

### Colors

- <ImageCounter num={8} disableMargin /> **Thickness**: thickness of the curve line, in pixels.
- <ImageCounter num={9} disableMargin /> **Line color**: color of the curve. Choose **Random** to let the system pick a
  color, or **Manual** to enter a hexadecimal color code (or pick one in the color picker).
- <ImageCounter num={10} disableMargin /> **Area color**: three colors used to fill the area below the curve when **Filling**
  is enabled, for the OK, WARNING and CRITICAL status respectively.
- <ImageCounter num={11} disableMargin /> **Transparency**: transparency of the filled area, in percent.
- <ImageCounter num={12} disableMargin /> **Filling**: fills the area below the curve.

:::note

In the monitoring interface, a filled area is drawn with the **line color** and the configured transparency.
The **Area color** and **Transparency** fields are used for **exported** graphs (PNG export).

:::

### Legend

These attributes define the information displayed below the graph:

- <ImageCounter num={13} disableMargin /> **Legend Name**: the label of the curve in the legend below the graph.
- <ImageCounter num={14} disableMargin /> **Display Only The Legend**: hides the curve but keeps its legend visible.
- <ImageCounter num={15} disableMargin /> **Empty Line After This Legend**: number of empty lines inserted after the legend entry.
- <ImageCounter num={16} disableMargin /> **Print Max value**: displays the maximum value reached by the curve.
- <ImageCounter num={17} disableMargin /> **Print Min value**: displays the minimum value reached by the curve.
- <ImageCounter num={18} disableMargin /> **Round the min and max**: rounds the displayed minimum and maximum values.
- <ImageCounter num={19} disableMargin /> **Print Average**: displays the average of all points of the curve.
- <ImageCounter num={20} disableMargin /> **Print Last Value**: displays the last collected value.
- <ImageCounter num={21} disableMargin /> **Print Total Value**: displays the total value (sum of all values of the curve over the selected period).
- <ImageCounter num={22} disableMargin /> **Comments**: free text to document the curve template.

Click **Save** to store the curve template. The new settings are used the next time a graph containing the metric is displayed.

:::tip

Create curve templates only for the metrics you want to highlight. Metrics without a dedicated curve template are still
displayed, using default settings.

:::

## Examples of curves

<details>
<summary>Stacked curves</summary>

Several CPU metrics stacked on top of each other, ordered with the **Order** field:

![Stacked curves](../assets/performance-graphs/02graphempile.png)

</details>

<details>
<summary>Inverted curves</summary>

Incoming traffic drawn above and outgoing traffic drawn below the x-axis (**Invert** enabled on the outgoing metric):

![Inverted curves](../assets/performance-graphs/02graphinverse.png)

</details>

<details>
<summary>Curves with filling</summary>

Curves with **Filling** enabled:

![Curves with filling](../assets/performance-graphs/02graphremplissage.png)

</details>

## Related pages

- [Charts management](./charts-management.md): how to display performance graphs.
- [Graph template](./graph-template.md): define the layout of a whole graph.
- [Virtual metrics](./virtual-metrics.md): compute new curves from existing metrics.
