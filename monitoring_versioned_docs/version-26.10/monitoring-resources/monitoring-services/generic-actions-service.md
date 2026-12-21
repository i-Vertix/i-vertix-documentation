---
id: generic-actions-service
title: Generic actions Service
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} />

The service lists (<Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} />,
<Breadcrumb crumbs={["Configuration", "Services", "Services by host group"]} /> and
<Breadcrumb crumbs={["Configuration", "Services", "Templates"]} />) offer the same
[generic actions](../generic-object-actions/generic-actions.md) as most configuration lists.

![Service list](../../assets/monitoring-resources/services/service-list.png)

Select one or more services, then choose an action in the <ImageCounter num={1} disableMargin /> **More actions...**
menu. Use <ImageCounter num={2} disableMargin /> **Add** to [create a new service](./create-service-manually.md).

## Available actions

| Action | What it does on services |
| --- | --- |
| **Duplicate** | Creates copies of the selected services on the same host(s). Enter the number of copies in the **Options** column first, then rename the copies. |
| **Mass Change** | Opens the service form for all selected services at once, for example to change thresholds, the check period or the contacts of many services. For list fields you can choose between **Incremental** and **Replacement**. |
| **Enable** / **Disable** | A disabled service is kept in the configuration but is not monitored. Prefer disabling over deleting for services created from host templates. |
| **Detach** | Splits a service that is linked to several hosts into one independent service per host (see [Detach a service](./create-service-manually.md#detach-a-service)). |
| **Delete** | Deletes the selected services. |

See [Generic actions](../generic-object-actions/generic-actions.md) for step-by-step instructions.

:::warning[Deleting services created from templates]

Services created from host templates are created again the next time the services of the host are regenerated from its
templates. To stop monitoring such a service permanently, **disable** it instead of deleting it.

:::

:::info[Export the configuration]

All these actions only take effect after you have [exported the configuration](../export-configuration.mdx) of the
affected pollers.

:::

:::tip

To change the template, severity or macros of many services regularly, use
[service configuration rules](./updating-services-dynamically.mdx) instead of repeated mass changes.

:::
