---
id: monitoring-host
title: Monitoring Host
---

import Breadcrumb from "../../../../src/components/Breadcrumb";

A **host** is any device with an IP address or DNS name that you want to monitor: a physical or virtual server, a
switch, a firewall, a printer, a UPS, a cloud resource, ... Each host is monitored by one poller and carries the
[services](../monitoring-services/monitoring-service.md) that check its individual indicators.

The configured hosts are listed in <Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} />.

:::tip

This page is about the **configuration** of hosts. The current status of the monitored hosts is shown in
<Breadcrumb crumbs={["Monitoring", "Resources Status"]} /> (see [Resources Status](../../events-alerts/viewing-events/resources-status.md)).

:::

## Requirements

Before you add hosts and start monitoring them, make sure that:

- the devices are configured so that they can be queried by the monitoring (SNMP agent enabled, SSH/WinRM access,
  API access, ...) and that the monitoring protocols are allowed on any firewall between the poller and the devices;
- you have all the **required credentials**:

  | Device type | Required credentials |
  | --- | --- |
  | Network devices | SNMP communities or SNMP v3 users (also required for Host Discovery and Network Discovery) |
  | Linux systems | SNMP communities and/or SSH credentials |
  | Windows systems | SNMP communities and/or WinRM credentials, or the i-Vertix agent |
  | VMware | A read-only vCenter user |
  | Cisco Meraki | An API token |

- the [Plugin Packs](../plugin-packs.mdx) needed to monitor your IT environment are installed.

## Add hosts

There are two ways to add hosts to the monitoring:

| Method | When to use it |
| --- | --- |
| [Create hosts automatically](./create-host-automatically.md) | Recommended to onboard many devices at once: the [discovery](../discovery/description.mdx) finds the devices, applies the right templates and creates the hosts and their services. |
| [Create hosts manually](./create-host-manually.md) | For single hosts or devices that cannot be discovered. Apply [host templates](./host-templates.md) to inherit the checks and settings. |

Whatever the method, the new hosts are only monitored after you have
[exported the configuration](../export-configuration.mdx) of their poller.

## Manage hosts

- [Host templates](./host-templates.md): define default settings and services shared by many hosts.
- [Generic actions on hosts](./generic-actions-host.md): duplicate, mass change, enable/disable or delete hosts.
- [Update hosts dynamically](./updating-hosts-dynamically.mdx): set fields such as timezone, severity, macros or
  notification settings automatically with rules.
- [Groups](../organizing-hosts-and-services/groups.md), [categories](../organizing-hosts-and-services/categories.md)
  and [dynamic groups](../organizing-hosts-and-services/dynamic-groups.mdx): organize hosts for views, ACLs and
  reports.
