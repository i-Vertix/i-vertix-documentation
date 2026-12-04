---
id: service-template
title: Using service templates
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Services", "Templates"]} />

A service template is a preset of service settings (check command, macros such as thresholds, scheduling and
notification options) that services inherit from. Using templates has several advantages:

- the definition of services is simpler and faster;
- settings are defined once, without redundancy;
- new resources are integrated quickly;
- templates act as an "indicator catalog" of ready-to-use checks, especially those provided by
  [Plugin Packs](../plugin-packs.mdx);
- templates can inherit from other templates.

## The service template list

Navigate to <Breadcrumb crumbs={["Configuration", "Services", "Templates"]} /> to list the service templates.

![Service template list](../../assets/monitoring-resources/services/service-template-list.png)

- <ImageCounter num={1} disableMargin /> filter the templates by name.
- <ImageCounter num={2} disableMargin /> **Locked elements**: templates provided by Plugin Packs are *locked* and hidden
  by default. Check this box to list them too.
- <ImageCounter num={3} disableMargin /> **Add**: creates a new service template.

## Inheritance

A service or a service template can inherit from **one** service template only (parent-child inheritance). A setting
defined on the child overrides the value of the parent; settings left empty are inherited.

![Service template inheritance](../../assets/service-template/09heritageservice.png)

## Create a service template

1. Navigate to <Breadcrumb crumbs={["Configuration", "Services", "Templates"]} /> and click **Add**.
2. Fill in the form. It is the same form as for [services](./create-service-manually.md), with the differences
   described below.
3. Click **Save**.

![Service template form](../../assets/monitoring-resources/services/service-template-form-general-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Alias**: the name given to the services created from this template through a
  host template (for example `CPU`).
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Name**: the name of the template itself (for example `os-linux-snmp-cpu`).
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Template**: the parent template.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Check Command**: the command used by the services based on this template. The
  custom macros below it define default values, for example the thresholds.

On the **Relations** tab, you link the template to host templates and SNMP traps:

![Service template relations](../../assets/monitoring-resources/services/service-template-form-relations-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Host Templates**: the host templates this service template is linked to.
  A service based on this template is created on every host that uses one of these host templates (see
  [best practice](#best-practice)).
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Service Trap Relation**: the SNMP traps that can change the status of the
  services based on this template.

:::warning[Locked templates]

Templates provided by Plugin Packs are locked. To adapt one, create your own template that inherits from it and
override only the settings you need.

:::

## Best practice

Link your service templates to host templates. When a host is created with these host templates, its services are
generated automatically. This has two advantages:

- the generated services remain individual objects: you can change the settings of one service without affecting the
  other services created from the same template;
- creating new hosts becomes very fast: you only define the host and its host templates.

For example, the host `srvi-web-01` is created with the following templates:

![Host with several templates](../../assets/service-template/host_example.png)

The host automatically gets the following services:

- CPU, Disk, Memory and Uptime from the service templates linked to the host template "Windows SNMP";
- Broken-jobs, hit-ratio, tablespaces and listener from the service templates linked to the host template "DB-MySQL";
- Process and connection from the service templates linked to the host template "Web-Server-Apache".

:::tip[Disable, don't delete]

If some generated services are not needed on a host, **disable** them instead of deleting them. If you delete them,
they are created again the next time the services of the host are regenerated from its templates.

:::

The link between service templates and host templates can be set from both sides: in the **Relations** tab of the
service template (**Host Templates**) or in the **Relations** tab of the host template
(**Linked Service Templates**, see [Host templates](../monitoring-hosts/host-templates.md#link-service-templates)).

:::info[Export the configuration]

Changes to a template affect all the services that use it, but only after you have
[exported the configuration](../export-configuration.mdx) of their pollers.

:::
