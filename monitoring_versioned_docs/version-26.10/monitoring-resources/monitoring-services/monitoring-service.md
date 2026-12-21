---
id: monitoring-service
title: Monitoring a service
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

A **service** is an indicator observed on a host: the usage of a partition, the memory load, the traffic of an
interface, the response time of a web page, ... Every service is attached to a [host](../monitoring-hosts/monitoring-host.md),
is checked periodically by a [command](../generic-object-actions/commands.md) and has its own status (**OK**,
**Warning**, **Critical**, **Unknown**).

## The service list

The configured services are listed in <Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} />.

![Service list](../../assets/monitoring-resources/services/service-list.png)

- <ImageCounter num={1} disableMargin /> **More actions...**: applies a [generic action](./generic-actions-service.md)
  to the selected services (duplicate, delete, mass change, enable, disable, detach).
- <ImageCounter num={2} disableMargin /> **Add**: [creates a service manually](./create-service-manually.md).
- <ImageCounter num={3} disableMargin /> click the service name to open the service form.
- <ImageCounter num={4} disableMargin /> **Scheduling**: the normal and retry check intervals of the service.
- <ImageCounter num={5} disableMargin /> **Template**: the chain of [service templates](./service-template.md) the
  service inherits from.

Services can also be listed by host group in <Breadcrumb crumbs={["Configuration", "Services", "Services by host group"]} />.

:::tip

This page is about the **configuration** of services. The current status of the monitored services is shown in
<Breadcrumb crumbs={["Monitoring", "Resources Status"]} /> (see [Resources Status](../../events-alerts/viewing-events/resources-status.md)).

:::

## Add services

There are several ways to create services. The automatic ones are recommended:

| Method | Description |
| --- | --- |
| Host templates | When a host is created with [host templates](../monitoring-hosts/host-templates.md) (for example from a [Plugin Pack](../plugin-packs.mdx)) and **Create Services linked to the Template too** is set to **Yes**, the services linked to these templates are created automatically. |
| Host discovery | Hosts created by the [host discovery](../monitoring-hosts/create-host-automatically.md) get their services automatically. |
| Service discovery | The [service discovery](./create-service-automatically.md) finds additional services, such as disks or interfaces, on existing hosts. |
| Manual creation | [Create the service manually](./create-service-manually.md) and select a [service template](./service-template.md) in the **Template** field. |
| Custom command | Create your own check [command](../generic-object-actions/commands.md) (or use an existing one) and use it in a service created manually. |

Whatever the method, the new services are only monitored after you have
[exported the configuration](../export-configuration.mdx) of their poller.

## Manage services

- [Service templates](./service-template.md): define default settings and thresholds shared by many services.
- [Generic actions on services](./generic-actions-service.md): duplicate, mass change, enable/disable, detach or delete
  services.
- [Update services dynamically](./updating-services-dynamically.mdx): change templates, severities or macros of many
  services automatically with rules.
- [Meta services](./meta-service.md): aggregate metrics of several services into one virtual service.
- [Groups](../organizing-hosts-and-services/groups.md), [categories](../organizing-hosts-and-services/categories.md)
  and [dynamic groups](../organizing-hosts-and-services/dynamic-groups.mdx): organize services for views, ACLs and
  reports.
