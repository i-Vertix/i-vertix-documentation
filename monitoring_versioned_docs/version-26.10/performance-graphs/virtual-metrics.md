---
id: virtual-metrics
title: Virtual metrics
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Monitoring", "Performances", "Virtual Metrics"]} />

Virtual metrics are additional curves that are **calculated** from the metrics of a service instead of being collected
by a check. Use them to display values that the check plugin does not provide directly, for example a unit conversion
(bytes to bits), the sum of two metrics or a 95th percentile line.

## How virtual metrics are calculated

The calculation is written in RPN (Reverse Polish Notation), the language used by RRDtool. In RPN, the operands are
written first, followed by the operator: `a,b,+` means `a + b`, and `traffic_in,8,*` means `traffic_in × 8`.

Two types of definitions are available:

- **CDEF**: creates a new series of points from one or more series of data. The calculation is applied **to each point**
  of the period covered by the graph, so the result is again a curve (for example multiplying each value by 8 to convert
  bytes into bits).
- **VDEF**: aggregates a whole series of data into **a single value** (with a time component), for example the maximum,
  the average or a percentile of the curve. The result can be used in other virtual metrics or printed in the graph.

:::note

For more information on the RPN notation and the available functions, refer to the
[official RRDtool documentation](https://oss.oetiker.ch/rrdtool/doc/rrdgraph_rpn.en.html).

:::

## Virtual metric list

Navigate to <Breadcrumb crumbs={["Monitoring", "Performances", "Virtual Metrics"]} /> to see all virtual metrics,
grouped by host and service. The list shows the **Name**, **Unit**, **Function** (RPN formula), **Data Count**,
**DEF Type**, whether the metric is **Hidden** and its **Status**.

- Use the **Virtual metrics** search field to filter the list.
- Click **Add** to create a new virtual metric, or click the name of an existing one to edit it.
- Select one or more virtual metrics and use **More actions...** to **Duplicate** or **Delete** them.

## Create or edit a virtual metric

Click **Add** on the list page. The **Add a Virtual Metric** form opens.

![Virtual metric form](../assets/performance-graphs/virtual-metric-form-annotated.png)

### General information

- <ImageCounter num={1} disableMargin /> **Metric Name** *(required)*: name of the virtual metric. This name is displayed
  in the graph legend and can be used in the RPN function of other virtual metrics.
- <ImageCounter num={2} disableMargin /> **Linked Host Services** *(required)*: the host/service whose metrics are used
  for the calculation. The virtual metric is displayed in the graph of this service.
- <ImageCounter num={3} disableMargin /> **DEF Type**: `CDEF` or `VDEF` (see [How virtual metrics are calculated](#how-virtual-metrics-are-calculated)).

### RPN function

- <ImageCounter num={4} disableMargin /> **RPN (Reverse Polish Notation) Function** *(required)*: the formula used to
  calculate the virtual metric.
- <ImageCounter num={5} disableMargin /> **List of known metrics**: lists the metrics of the selected service. Select a
  metric to insert its name into the RPN function.

:::warning[Limitations]

- Do not mix metrics of different services (sources): it is not possible to add together the metrics of different services.
  However, you can use other virtual metrics of the same service in the formula.
- Only aggregation functions work in **VDEF** RPN expressions.

:::

- <ImageCounter num={6} disableMargin /> **Metric Unit**: unit of the calculated values (for example `Bits/s`).
- <ImageCounter num={7} disableMargin /> **Warning Threshold**: warning threshold drawn in the graph.
- <ImageCounter num={8} disableMargin /> **Critical Threshold**: critical threshold drawn in the graph.

### Options

- <ImageCounter num={9} disableMargin /> **Hidden Graph And Legend**: hides the curve and its legend. Useful for intermediate
  results (typically a VDEF) that are only used to calculate another virtual metric.
- <ImageCounter num={10} disableMargin /> **Comments**: free text to document the virtual metric.

Click **Save** to store the virtual metric.

## Example: 95th percentile of interface traffic

The following configuration displays the 95th percentile of the incoming and outgoing traffic of a network interface as
horizontal lines in the traffic graph.

1. Create two hidden **VDEF** virtual metrics that calculate the 95th percentile of each traffic metric:

   ```text
   95_percentil_in_vdef   (VDEF, hidden)   traffic_in,95,PERCENT
   95_percentil_out_vdef  (VDEF, hidden)   traffic_out,95,PERCENT
   ```

2. Create two visible **CDEF** virtual metrics that turn the single percentile value into a curve:

   ```text
   95_perc_in    (CDEF)   traffic_in,95_percentil_in_vdef,+,traffic_in,-
   95_perc_out   (CDEF)   traffic_out,95_percentil_out_vdef,+,traffic_out,-
   ```

   Adding the percentile to each point and subtracting the point again results in a constant line at the percentile value.

Configuration in the virtual metric list:

![Virtual metric configuration example](../assets/performance-graphs/02virtualmetric_conf.png)

Result in the performance graph:

![Virtual metric example graph](../assets/performance-graphs/02virtualmetric_example.png)

## Related pages

- [Charts management](./charts-management.md)
- [Curves](./chart-curves.md)
- [Graph template](./graph-template.md)
