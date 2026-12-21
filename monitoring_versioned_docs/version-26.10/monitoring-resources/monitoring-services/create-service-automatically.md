---
id: create-service-automatically
title: Creating services automatically
---

import Breadcrumb from "../../../../src/components/Breadcrumb";

In most cases you do not need to create services one by one. i-Vertix creates them automatically from host templates,
during host discovery, or with the service discovery.

## From host templates

Each [host template](../monitoring-hosts/host-templates.md) can be linked to service templates (in the **Relations**
tab of the host template). When a host uses this host template, a service is created for each linked service template:

- in the [host form](../monitoring-hosts/create-host-manually.md#host-basic-information), when **Create Services linked
  to the Template too** is set to **Yes** on save;
- in the host list, with the **Deploy Service** action of the **More actions...** menu (see
  [Generic actions on hosts](../monitoring-hosts/generic-actions-host.md)).

Host templates installed with [Plugin Packs](../plugin-packs.mdx) are already linked to the service templates of the
most common checks of their technology.

## During host discovery

Hosts created by the [host discovery](../monitoring-hosts/create-host-automatically.md) receive their host templates,
and therefore their services, automatically. Most host discoveries also discover additional services out-of-the-box.

## With the service discovery

The [service discovery](../discovery/service-discovery.mdx) finds additional services on hosts that are already
monitored, for example every disk, network interface or process of a host. It is especially useful for indicators that
differ from one host to another and cannot be part of a template.

The service discovery can be used in two ways:

| Mode | Menu | Description |
| --- | --- | --- |
| Manual discovery | <Breadcrumb crumbs={["Configuration", "Services", "Manual Discovery"]} /> | Scan one host, review the discovered services and select the ones to create. |
| Auto Discovery Service Jobs | <Breadcrumb crumbs={["Configuration", "Services", "Auto Discovery Service Jobs"]} /> | Run discoveries periodically on many hosts and keep their services up to date. |

See [Service discovery](../discovery/service-discovery.mdx) for the complete procedure.

:::info[Export the configuration]

Whatever the method, the new services are only monitored after you have
[exported the configuration](../export-configuration.mdx) of their poller.

:::

## Related pages

- [Creating services manually](./create-service-manually.md)
- [Service templates](./service-template.md)
- [Update services dynamically](./updating-services-dynamically.mdx)
