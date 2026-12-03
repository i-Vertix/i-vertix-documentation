---
id: create-service-manually
title: Creating services manually
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} />

A service is an indicator checked on a host (CPU, memory, a disk partition, an HTTP response time, ...).
This page explains how to create a service by hand and describes every field of the service form, tab by tab.

:::tip

Most of the time you do not create services one by one: they are created automatically from the
[host templates](../monitoring-hosts/host-templates.md) of a host or by the
[service discovery](./create-service-automatically.md). Create a service manually when you need a single, specific
check, and base it on a [service template](./service-template.md) so that you only have to set a few macros.

:::

## Create a service

1. Navigate to <Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} /> and click **Add**.
2. On the **General Information** tab, enter a **Name**, select the **Hosts** and a **Template**.
3. Set the custom macros required by the check (thresholds, partition name, ...).
4. Fill in the other tabs as needed, then click **Save**.
5. [Export the configuration](../export-configuration.mdx) of the poller that monitors the host.

:::info[Export the configuration]

A new or modified service is only monitored after the configuration of its poller has been
[exported](../export-configuration.mdx).

:::

To edit an existing service, click its name in the list. The form has five tabs, described below.

## General Information tab

![Service form - general information](../../assets/monitoring-resources/services/service-form-general-information.png)

### Service Basic Information

- <ImageCounter num={1} disableMargin /> **Name**: the name of the service, as displayed in the monitoring views. It
  must be unique on a host.
- <ImageCounter num={2} disableMargin /> **Hosts**: the host(s) the service is attached to. We recommend linking a
  service to only one host (see [Detach a service](#detach-a-service)).
- <ImageCounter num={3} disableMargin /> **Template**: the [service template](./service-template.md) the service
  inherits from. The icons next to the field let you view and edit the selected template.

### Service Check Options

- <ImageCounter num={4} disableMargin /> **Check Command**: the [command](../generic-object-actions/commands.md) used
  to check the service. Leave it empty to inherit it from the template. The info icon next to the field shows the
  command line.
- **Custom macros**: the service macros used by the check command, for example thresholds
  (see [Macros](../generic-object-actions/macros.md#custom-macros)).
  - <ImageCounter num={5} disableMargin /> **+ Add a new entry** adds a new macro.
  - <ImageCounter num={6} disableMargin /> **Name** and <ImageCounter num={7} disableMargin /> **Value** of the macro.
    Orange macros are inherited from a template, green ones are required by the command. The icons at the end of each
    line work as in the [host form](../monitoring-hosts/create-host-manually.md#host-check-options-and-scheduling)
    (password, reset to template value, description, reorder, delete).
- <ImageCounter num={8} disableMargin /> **Args**: the arguments of the check command. The number of arguments depends
  on the selected command; with templates from Plugin Packs, macros are used instead and the table stays empty.

### Service Scheduling Options

- <ImageCounter num={9} disableMargin /> **Check Period**: the [time period](../generic-object-actions/timeperiods.md)
  during which the service is checked.
- <ImageCounter num={10} disableMargin /> **Max Check Attempts**: the number of checks performed before a non-OK status
  is confirmed (hard state). The notification process starts once the status is confirmed.
- <ImageCounter num={11} disableMargin /> **Normal Check Interval**: the interval between two checks while the service
  is OK, in minutes.
- <ImageCounter num={12} disableMargin /> **Retry Check Interval**: the interval between checks while a non-OK status is
  not yet confirmed, in minutes.
- <ImageCounter num={13} disableMargin /> **Active Checks Enabled** and <ImageCounter num={14} disableMargin />
  **Passive Checks Enabled**: enable or disable active and passive checks.
- <ImageCounter num={15} disableMargin /> **Is Volatile**: a volatile service raises an alert (and a notification) for
  every non-OK result, not only on status changes. This is typically used for passive services such as
  [SNMP traps](../passive-monitoring/monitoring-with-snmp-traps.md).

:::note

For all **Yes / No / Default** options, **Default** means that the value is inherited from the service template.

:::

## Notifications tab

![Service form - notifications](../../assets/monitoring-resources/services/service-form-notifications-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Notification Enabled**: enables or disables notifications for the service.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Inherit only contacts/contacts group from host**: when set to **Yes**, the
  service uses the contacts and contact groups of its host (and host templates) and the two following fields are
  ignored.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Implied Contacts**: the contacts that receive the notifications.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Implied Contact Groups**: the contact groups whose members receive the
  notifications.
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Notification Interval**: the delay, in minutes, between two notifications
  while the service stays in a non-OK status. With `0`, only one notification is sent per status change.
- <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Notification Period**: the
  [time period](../generic-object-actions/timeperiods.md) during which notifications are sent.
- <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Notification Type**: the statuses and events that trigger a notification
  (**Warning**, **Unknown**, **Critical**, **Recovery**, **Flapping**, **Downtime Scheduled**, or **None**).
- <ImageCounter color="#1F5FA8" num={8} disableMargin /> **First notification delay**: the delay, in minutes, before the first
  notification is sent once a non-OK status is confirmed.
- <ImageCounter color="#1F5FA8" num={9} disableMargin /> **Recovery notification delay**: the delay, in minutes, before a recovery
  notification is sent when the service goes back to OK.

<details>
<summary>Contact inheritance options</summary>

If the **Vertical inheritance only** option is enabled in
<Breadcrumb crumbs={["Administration", "Parameters", "Centreon UI"]} />, two extra checkboxes appear next to the
contact lists:

- **Contact additive inheritance**: the contacts of this service are added to the contacts defined in the parent
  template instead of replacing them.
- **Contact group additive inheritance**: the same for contact groups.

</details>

## Relations tab

![Service form - relations](../../assets/monitoring-resources/services/service-form-relations-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Service groups**: the
  [service groups](../organizing-hosts-and-services/groups.md) the service belongs to.
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Service Trap Relation**: the SNMP trap definitions that can change the
  status of this service (see [Monitoring with SNMP traps](../passive-monitoring/monitoring-with-snmp-traps.md)).

## Data Processing tab

![Service form - data processing](../../assets/monitoring-resources/services/service-form-data-processing-purple.png)

- <ImageCounter color="#6A1B9A" num={1} disableMargin /> **Obsess Over Service**: when enabled, the engine runs the global "obsessive
  compulsive" command after each check of the service (used for distributed setups).
- <ImageCounter color="#6A1B9A" num={2} disableMargin /> **Acknowledgement timeout**: the duration, in minutes, after which an
  acknowledgement on this service is removed automatically.
- <ImageCounter color="#6A1B9A" num={3} disableMargin /> **Check Freshness**: enables the freshness check of passive results.
- <ImageCounter color="#6A1B9A" num={4} disableMargin /> **Freshness Threshold**: in seconds. If no result is received during this
  period, the engine runs the active check command.
- <ImageCounter color="#6A1B9A" num={5} disableMargin /> **Flap Detection Enabled**: enables the detection of flapping.
- <ImageCounter color="#6A1B9A" num={6} disableMargin /> **Low Flap Threshold** and <ImageCounter color="#6A1B9A" num={7} disableMargin />
  **High Flap Threshold**: the thresholds, in percent of status changes, used to detect flapping.
- <ImageCounter color="#6A1B9A" num={8} disableMargin /> **Retain Status Information** and <ImageCounter color="#6A1B9A" num={9} disableMargin />
  **Retain Non Status Information**: keep status and non-status information across restarts of the engine.
- <ImageCounter color="#6A1B9A" num={10} disableMargin /> **Stalking Options**: the statuses for which every change in the output is
  logged, even if the status does not change.
- <ImageCounter color="#6A1B9A" num={11} disableMargin /> **Event Handler Enabled**: enables the event handler.
- <ImageCounter color="#6A1B9A" num={12} disableMargin /> **Event Handler**: the command run when the status of the service changes.
- <ImageCounter color="#6A1B9A" num={13} disableMargin /> **Args**: the arguments of the event handler command.

## Extended Info tab

![Service form - extended info](../../assets/monitoring-resources/services/service-form-extended-info-orange.png)

- <ImageCounter color="#B45309" num={1} disableMargin /> **Graph Template**: the graph template used to display the performance data of
  the service.
- <ImageCounter color="#B45309" num={2} disableMargin /> **Service Categories**: the
  [service categories](../organizing-hosts-and-services/categories.md) the service belongs to.
- <ImageCounter color="#B45309" num={3} disableMargin /> **Note URL**: a URL giving more information about the service.
- <ImageCounter color="#B45309" num={4} disableMargin /> **Note**: an optional note.
- <ImageCounter color="#B45309" num={5} disableMargin /> **Action URL**: a URL to an action related to the service.
- <ImageCounter color="#B45309" num={6} disableMargin /> **Icon** and <ImageCounter color="#B45309" num={7} disableMargin /> **Alt icon**: the icon of
  the service and the text displayed if the icon cannot be shown.
- <ImageCounter color="#B45309" num={8} disableMargin /> **Service severity**: the
  [severity](../organizing-hosts-and-services/categories.md#severities) of the service.
- <ImageCounter color="#B45309" num={9} disableMargin /> **Geographic coordinates**: used by the geographic maps, in the form
  `Latitude,Longitude` (for example `52.37,4.89` for Amsterdam).
- <ImageCounter color="#B45309" num={10} disableMargin /> **Enable/disable resource**: a disabled service is kept in the configuration
  but is not monitored.
- <ImageCounter color="#B45309" num={11} disableMargin /> **Comments**: a free comment.

## Detach a service

A service can be linked to several hosts. In that case it is one single object: changing it changes it for all hosts,
and you cannot adapt it for one host only. To get an independent copy of the service for each host:

1. In <Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} />, select the service linked to several
   hosts.
2. In the **More actions...** menu, click **Detach** and confirm.

There is now one service per host, which you can modify independently.

## Related pages

- [Service templates](./service-template.md)
- [Creating services automatically](./create-service-automatically.md)
- [Generic actions on services](./generic-actions-service.md)
- [Update services dynamically](./updating-services-dynamically.mdx)
- [Meta services](./meta-service.md)
