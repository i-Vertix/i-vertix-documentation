---
id: platform-Status
title: Platform statistics
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

The <Breadcrumb crumbs={["Administration", "Platform Status"]} /> menu shows the health of the i-Vertix monitoring
platform: the state of the Centreon Broker components, the performance of the monitoring engines and the
[state of the databases](./databases-DB.md). Use these pages to check that data flows correctly between the pollers
and the central server.

## Broker Statistics

Navigate to <Breadcrumb crumbs={["Administration", "Platform Status", "Broker Statistics"]} /> and select the desired poller.

![Broker statistics](../../assets/administration/platform-status/broker-statistics-page.png)

- <ImageCounter num={1} disableMargin /> **Poller**: the poller whose Broker statistics are displayed.
- <ImageCounter num={2} disableMargin /> Each Broker instance of the poller (for example `central-broker-master` and
  `central-rrd-master` on the central server) is displayed in its own block, with the time of the **Last update** of the statistics.
- <ImageCounter num={3} disableMargin /> **Modules**: the Broker modules and whether they are loaded.
- <ImageCounter num={4} disableMargin /> Each input and output of the Broker instance is displayed with its statistics:
  - <ImageCounter num={5} disableMargin /> **State**: for example **LISTENING** for an input waiting for connections or
    **CONNECTED** for an output connected to its peer.
  - **Status**, **Last event at**, **Last connection attempt** and **Last connection success**.
  - **Event processing speed**: number of events processed per second.
  - <ImageCounter num={6} disableMargin /> **Queued events**: number of events waiting to be processed.
  - **Input accepted events type** / **Output accepted events type**: the types of events handled by the input or output.

:::tip

A growing number of **Queued events** or an output that is not **CONNECTED** indicates that data is not being
processed (for example the database or the central Broker cannot be reached).

:::

:::info

Broker statistics are retrieved by Gorgone. The collection must be enabled with **Enable Broker statistics collection**
in [Gorgone](../parameters/gorgone-Gorgone.md).

:::

## Engine Statistics

Navigate to <Breadcrumb crumbs={["Administration", "Platform Status", "Engine Statistics"]} />, select the
desired **Poller** and the **Period** (from **Last 3 hours** to **Last year**). The page displays performance graphs of
the monitoring engine:

{/* TODO-SCREENSHOT: assets/administration/platform-status/engine-statistics-page.png — Engine Statistics page with graph data (test system shows "There's no data"); markers: 1=Poller select, 2=Period select, 3=Host Check Execution Time graph ; marker color #1F5FA8 (blue) */}
![Engine statistics](../../assets/administration/platform-status/statistics-engine.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Poller** and <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Period**: the poller
  and the time range of the graphs.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> The graphs show:

| Graph                                          | Description                                                    |
| ---------------------------------------------- | -------------------------------------------------------------- |
| Host / Service Check Execution Time            | Minimum, maximum and average execution time of the checks      |
| Hosts / Services Actively Checked              | Number of resources checked in the last minute, 5, 15 minutes and hour |
| Host / Service check latency                   | Minimum, maximum and average delay between the scheduled and the actual check time |
| Host status / Service status                   | Number of resources per status                                 |
| Commands in buffer                             | Usage of the external command buffer                           |

:::tip

A high check latency means that the poller cannot execute all checks in time. Consider adding resources to the poller
or distributing the monitoring across more pollers.

:::
