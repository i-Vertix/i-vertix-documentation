---
id: generic-actions-host
title: Generic actions Host
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} />

The host list offers the same [generic actions](../generic-object-actions/generic-actions.md) as most configuration
lists: add, duplicate, mass change, enable/disable and delete. This page shows where to find them for hosts and what
you should keep in mind.

## The host list

![Host list](../../assets/monitoring-resources/hosts/host-list.png)

- <ImageCounter num={1} disableMargin /> **Filters**: filter the list by **Name**, **Hostgroup**, **Poller**,
  **Template** and **Status**, then click <ImageCounter num={2} disableMargin /> **Search**.
- <ImageCounter num={3} disableMargin /> **More actions...**: applies an action to all selected hosts: **Duplicate**,
  **Delete**, **Mass Change**, **Enable**, **Disable** and **Deploy Service**.
- <ImageCounter num={4} disableMargin /> **Add**: opens an empty [host form](./create-host-manually.md).
- <ImageCounter num={5} disableMargin /> select the hosts the action applies to.
- <ImageCounter num={6} disableMargin /> click the host name to open the host form.
- <ImageCounter num={7} disableMargin /> enables or disables the host directly.
- <ImageCounter num={8} disableMargin /> the number of copies created when you duplicate the host.

## Available actions

| Action | What it does on hosts |
| --- | --- |
| **Add** | Creates a new host, see [Creating hosts manually](./create-host-manually.md). |
| **Duplicate** | Creates copies of the selected hosts, with the same settings (templates, macros, relations, ...). Enter the number of copies in the <ImageCounter num={8} disableMargin /> field first. Change the name and address of each copy afterwards. |
| **Mass Change** | Opens the host form for all selected hosts at once. For list fields you can choose between **Incremental** (add to the existing values) and **Replacement** (overwrite them). |
| **Enable** / **Disable** | A disabled host is kept in the configuration but is not exported to the poller, so it is not monitored. |
| **Deploy Service** | Creates the services defined by the host templates of the selected hosts (the same as **Create Services linked to the Template too** in the host form). |
| **Delete** | Deletes the selected hosts and all their services. |

See [Generic actions](../generic-object-actions/generic-actions.md) for step-by-step instructions.

:::danger[Deleting hosts]

Deleting a host also deletes all the services attached to it, together with their configuration. This cannot be
undone. If you only want to stop monitoring a host temporarily, **disable** it instead.

:::

:::info[Export the configuration]

All these actions change the monitoring configuration. They only take effect after you have
[exported the configuration](../export-configuration.mdx) of the affected pollers.

:::

:::tip

To change the same fields on many hosts regularly (for example severity, timezone, macros or notification settings),
use [host configuration rules](./updating-hosts-dynamically.mdx) instead of repeated mass changes.

:::
