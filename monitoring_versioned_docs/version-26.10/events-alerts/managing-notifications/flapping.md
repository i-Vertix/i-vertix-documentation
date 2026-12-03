---
id: flapping
title: Flapping
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

A host or service is **flapping** when it changes state too frequently, which results in a storm of problem and
recovery notifications. Flapping can indicate configuration problems (for example thresholds set too low),
troublesome services, or real network problems. The monitoring engine (centreon-engine) can optionally detect
flapping resources and suppress their notifications until they are stable again.

## How flap detection works

Whenever the monitoring engine checks a host or service, it determines whether the resource has started or stopped
flapping. To do so, it:

1. stores the results of the last 21 checks of the host or service,
2. analyzes these results to determine where state changes (transitions) occur,
3. uses the state transitions to calculate a **percent state change** value (a measure of change) for the resource,
4. compares the percent state change with a **low** and a **high** flapping threshold.

A host or service **starts flapping** when its percent state change exceeds the high flapping threshold for the first
time. It **stops flapping** when its percent state change goes below the low flapping threshold (assuming it was
flapping before).

While a resource is flapping, its notifications are suppressed. Flapping resources are identified by a specific icon
in the **Details** tab of the [Resources Status](../viewing-events/resources-status.md) page (see
[Possible statuses of a resource](../viewing-events/concepts.md#states)).

<details>
<summary>Example: calculating the percent state change</summary>

The image below shows a chronological history of service states from the most recent 21 service checks. OK states
are shown in green, WARNING states in yellow, CRITICAL states in red, and UNKNOWN states in orange.

![State transitions](../../assets/managing-notifications/statetransitions.png)

The historical check results are examined to determine where state changes occur. A state change occurs when a state
is different from the state that immediately precedes it chronologically. Since the results of the last 21 checks are
kept, there can be at most 20 state changes. In this example there are 7 state changes, indicated by blue arrows.

The flap detection logic uses the state changes to determine an overall percent state change for the service. This is
a measure of volatility: services that never change state have a 0% state change value, while services that change
state each time they are checked have a 100% state change. Most services are somewhere in between.

When calculating the percent state change, the flap detection algorithm gives more weight to recent state changes than
to older ones: the newest possible state change carries 50% more weight than the oldest possible state change. The
image below shows how recent state changes are given more weight than older ones.

![Weighted state transitions](../../assets/managing-notifications/statetransitions2.png)

In this example, there are 7 state changes (at t3, t4, t5, t9, t12, t16 and t19). Without any weighting, this would give
a total state change of 35%:

(7 observed state changes / 20 possible state changes) \* 100 = 35%

Since newer state changes weigh more than older ones, the actual calculated percent state change will be slightly
less than 35% in this example. Let's say that the weighted percent state change is 31%. This value is then compared
with the flapping thresholds:

- If the service was **not** flapping before and 31% is equal to or greater than the high flap threshold, the monitoring
  engine considers that the service has just **started** flapping.
- If the service **was** flapping and 31% is less than the low flap threshold, the monitoring engine considers that
  the service has just **stopped** flapping.

If neither condition is met, nothing changes: the service is either still not flapping, or still flapping.

</details>

## Configuration

### Enable flap detection on the monitoring engine

Flap detection must first be enabled on the monitoring engine of each poller. Navigate to
<Breadcrumb crumbs={["Configuration", "Pollers", "Engine configuration"]} />, open the engine configuration of the
poller and go to the **Check Options** tab. The settings are located in the **Flapping Options** section:

![Engine flapping options](../../assets/managing-notifications/flapping-engine-options.png)

- <ImageCounter num={1} disableMargin /> **Flap Detection Option**: select **Yes** to enable flap detection on this monitoring engine.
- <ImageCounter num={2} disableMargin /> **Low Service Flap Threshold**: percent state change below which a flapping service stops flapping (preconfigured value: `25.0`).
- <ImageCounter num={3} disableMargin /> **High Service Flap Threshold**: percent state change above which a service starts flapping (preconfigured value: `50.0`).
- <ImageCounter num={4} disableMargin /> **Low Host Flap Threshold**: same as above, for hosts (preconfigured value: `25.0`).
- <ImageCounter num={5} disableMargin /> **High Host Flap Threshold**: same as above, for hosts (preconfigured value: `50.0`).

You can keep the preconfigured thresholds or adapt them to your needs.

:::warning[Export the configuration]

Changes to the engine configuration, hosts and services only take effect after you
[export the configuration](../../monitoring-resources/export-configuration.mdx) of the pollers concerned.

:::

### Flap detection for hosts

When flap detection is enabled on a monitoring engine, it applies to all resources monitored by this engine. You can
disable or enable it, and adapt the thresholds, for individual hosts.

Open the host in <Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} /> and go to the **Data Processing** tab:

![Host flapping options](../../assets/managing-notifications/flapping-host-options-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Data Processing** tab of the host form.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Flap Detection Enabled**: **Yes**, **No**, or **Default** (inherits the value of the template).
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Low Flap Threshold**: low flapping threshold for this host, in %. Leave empty to use the engine (or template) value.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **High Flap Threshold**: high flapping threshold for this host, in %. Leave empty to use the engine (or template) value.

### Flap detection for services

Open the service in <Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} /> and go to the **Data Processing** tab:

![Service flapping options](../../assets/managing-notifications/flapping-service-options-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Data Processing** tab of the service form.
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Flap Detection Enabled**: **Yes**, **No**, or **Default** (inherits the value of the template).
- <ImageCounter color="#2E7D32" num={3} disableMargin /> **Low Flap Threshold**: low flapping threshold for this service, in %.
- <ImageCounter color="#2E7D32" num={4} disableMargin /> **High Flap Threshold**: high flapping threshold for this service, in %.

:::tip

Configure flap detection in host and service **templates** rather than on individual objects: all objects using the
template inherit the settings.

:::

## Related pages

- [How notifications work](./how-notifications-works.md)
- [Possible statuses of a resource](../viewing-events/concepts.md)
