---
id: graph-template
title: Graph template
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Monitoring", "Performances", "Templates"]} />

Graph templates define the layout of a whole performance graph: the label of the y-axis, the size of the graph,
the limits and the base used to scale the y-axis. A graph template is linked to a service (or service template), so all
graphs of that service share the same layout. The look of the single curves inside the graph is defined with
[curve templates](./chart-curves.md).

## Graph template list

Navigate to <Breadcrumb crumbs={["Monitoring", "Performances", "Templates"]} /> to see all existing graph templates
(for example *CPU*, *Memory*, *Storage* or *Traffic*). The list shows the **Name**, **Description**,
**Base** and **Split Components** of each template.

- Use the **Graph template** search field to filter the list.
- Click **Add** to create a new graph template, or click the name of an existing one to edit it.
- Select one or more templates and use **More actions...** to **Duplicate** or **Delete** them.

## Create or edit a graph template

Click **Add** on the list page. The **Add a Graph Template** form opens.

![Graph template form](../assets/performance-graphs/graph-template-form-annotated.png)

- <ImageCounter num={1} disableMargin /> **Template Name** *(required)*: the name of the graph template.
- <ImageCounter num={2} disableMargin /> **Vertical Label** *(required)*: the legend of the y-axis, i.e. the type of data
  measured (for example `Traffic`, `%` or `Bytes`).
- <ImageCounter num={3} disableMargin /> **Width** *(required)* and <ImageCounter num={4} disableMargin /> **Height** *(required)*:
  size of the graph in pixels. These values are used when the graph is exported as an image.
- <ImageCounter num={5} disableMargin /> **Lower Limit**: the minimum value of the y-axis.
- <ImageCounter num={6} disableMargin /> **Upper Limit**: the maximum value of the y-axis.
- <ImageCounter num={7} disableMargin /> **Size to max**: if checked, the y-axis is automatically scaled to the maximum
  value shown in the selected period.
- <ImageCounter num={8} disableMargin /> **Base**: the calculation base used to scale the y-axis values (`1000` or `1024`).
  Use `1024` for measurements like bytes (1 KB = 1024 Bytes) and `1000` for measurements like volts (1 kV = 1000 Volts).
- <ImageCounter num={9} disableMargin /> **Scale Graph Values**: enables the automatic scaling of the graph and bypasses
  the limit options above.
- <ImageCounter num={10} disableMargin /> **Default Centreon Graph Template**: sets this template as the default graph
  template. Its values are used for all graphs that have no graph template assigned.
- <ImageCounter num={11} disableMargin /> **Comments**: free text to document the graph template.

Click **Save** to store the graph template.

:::note

Regardless of the selected **Base**, base 1024 is always used for the following metric units:

- `B`
- `bytes`
- `bytespersecond`
- `B/s`
- `B/sec`
- `o`
- `octets`

:::

## Use a graph template

A graph template is assigned to a service or, preferably, to a service template so that all services inheriting from it
use the same graph layout.

1. Open the service (<Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} />) or the service template
   (<Breadcrumb crumbs={["Configuration", "Services", "Templates"]} />) you want to edit.
2. Open the <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Extended Info** tab.
3. Select the graph template in the <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Graph Template** field.
4. Save the form.

![Graph Template field on the Extended Info tab](../assets/performance-graphs/service-template-graph-template-annotated-blue.png)

:::tip

Assign graph templates on service templates rather than on single services: the setting is inherited by every service
using the template, which keeps your graphs consistent.

:::

## Related pages

- [Charts management](./charts-management.md)
- [Curves](./chart-curves.md)
- [Virtual metrics](./virtual-metrics.md)
