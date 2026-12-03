---
id: meta-service
title: Creating Meta Services
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Services", "Meta Services"]} />

A meta service is a virtual service that aggregates metrics of several services with a mathematical operation.
It behaves like a regular service: it has thresholds, a status, notifications and a performance graph.

For example, you can compute the total WAN traffic of your company by summing, in one meta service, the traffic metrics
of all the services monitoring your WAN links individually.

## Concepts

### Calculation types

| Type | Result |
| --- | --- |
| **Average** | The average of the selected metrics |
| **Sum** | The sum of the selected metrics |
| **Min** | The minimum of the selected metrics |
| **Max** | The maximum of the selected metrics |

### Data source types

The result of the calculation is a metric that is stored and drawn as a performance graph. Select the data source type
that matches the nature of the value (**GAUGE** by default):

| Type | Use it for |
| --- | --- |
| **GAUGE** | Instantaneous values (temperature, humidity, CPU usage, ...) |
| **COUNTER** | Ever-increasing counters: the rate is computed from the previous value |
| **DERIVE** | The derivative of the value between two measurements, for example the rate of people entering or leaving a room |
| **ABSOLUTE** | Counters that are reset when they are read, typically fast counters that tend to overflow |

More information on the [RRDtool website](https://oss.oetiker.ch/rrdtool/doc/rrdcreate.en.html).

## Create a meta service

1. Navigate to <Breadcrumb crumbs={["Configuration", "Services", "Meta Services"]} /> and click **Add**.
2. Fill in the form described below and click **Save**.
3. If you chose the **Service List** selection mode, [select the metrics](#select-the-metrics-manually).
4. [Export the configuration](../export-configuration.mdx) of the central server.

![Meta service form](../../assets/monitoring-resources/monitoring-basics/meta-service-form.png)

### General Information

- <ImageCounter num={1} disableMargin /> **Name**: the name of the meta service displayed in the interface.
- <ImageCounter num={2} disableMargin /> **Output format string (printf-style)**: the output message of the meta
  service. `%d` is replaced by the calculated value, for example `Total WAN traffic: %d bps`
  (see [printf format](https://en.wikipedia.org/wiki/Printf_format_string)).
- <ImageCounter num={3} disableMargin /> **Warning Level** and <ImageCounter num={4} disableMargin /> **Critical Level**:
  the WARNING and CRITICAL thresholds applied to the calculated value.
- <ImageCounter num={5} disableMargin /> **Calculation Type**: see [calculation types](#calculation-types).
- <ImageCounter num={6} disableMargin /> **Data Source Type**: see [data source types](#data-source-types).
- <ImageCounter num={7} disableMargin /> **Selection Mode**: how the metrics used in the calculation are selected:
  - **Service List**: you select the services and metrics manually after saving (see
    [below](#select-the-metrics-manually));
  - **SQL matching**: the services are selected automatically with an SQL `LIKE` expression on the service name:
    - <ImageCounter num={8} disableMargin /> **SQL LIKE-clause expression**: the expression to search for, for example
      `%WAN%`;
    - <ImageCounter num={9} disableMargin /> **Metric**: the metric of the matching services used in the calculation.

### Meta Service State

- <ImageCounter num={10} disableMargin /> **Check Period**: the time period during which the meta service is checked.
- <ImageCounter num={11} disableMargin /> **Max Check Attempts**: the number of checks before a non-OK status is
  confirmed and notifications are sent.
- <ImageCounter num={12} disableMargin /> **Normal Check Interval** and <ImageCounter num={13} disableMargin />
  **Retry Check Interval**: the check intervals, in minutes, while the status is OK and while a non-OK status is being
  confirmed.

### Notification

- <ImageCounter num={14} disableMargin /> **Notification Enabled**: enables the notifications.
- <ImageCounter num={15} disableMargin /> **Implied Contacts** and <ImageCounter num={16} disableMargin />
  **Linked Contact Groups**: who is notified.
- <ImageCounter num={17} disableMargin /> **Notification Interval**: the delay, in minutes, between two notifications.
- <ImageCounter num={18} disableMargin /> **Notification Period**: the time period during which notifications are sent.
- <ImageCounter num={19} disableMargin /> **Notification Type**: the statuses that trigger a notification.

### Additional Information

- <ImageCounter num={20} disableMargin /> **Geo coordinates**: the position of the meta service on geographic maps
  (`Latitude,Longitude`).
- <ImageCounter num={21} disableMargin /> **Graph Template**: the graph template used to draw the meta service.
- <ImageCounter num={22} disableMargin /> **Status**: enables or disables the meta service.
- <ImageCounter num={23} disableMargin /> **Comments**: a free comment.

## Select the metrics manually

If you chose the **Service List** selection mode:

1. In the list of meta services, click the following icon on the line of your meta service to manage the metrics used
   in the calculation (called *indicators*):
   ![Indicators icon](../../assets/monitoring-resources/monitoring-basics/flechedirection.png)
2. Click **Add**.

   ![Meta service indicators](../../assets/monitoring-resources/monitoring-basics/metaservicesindicators.png)

   - **Host**: the host of the service to add.
   - **Service**: the service (first list) and the metric of this service (second list).
   - **Status** and **Comment**: enable or disable the indicator and comment on it.
3. Repeat the operation until you have added all the indicators needed for the calculation.

:::info[Export the configuration]

A meta service is handled like a regular service: it is only computed after you have
[exported the configuration](../export-configuration.mdx).

:::
