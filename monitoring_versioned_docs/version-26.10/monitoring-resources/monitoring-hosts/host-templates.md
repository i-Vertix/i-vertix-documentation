---
id: host-templates
title: Using host templates
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Hosts", "Templates"]} />

A host template is a preset of host settings: check command, macros, scheduling and notification options, and the
service templates that should be created on every host using it. Applying a template to a host lets the host inherit
all these settings, so you only have to define what is specific to the host (name, address, credentials).

Templates from [Plugin Packs](../plugin-packs.mdx) make monitoring easy: they provide ready-to-use
[commands](../generic-object-actions/commands.md), macros and service templates for a given technology. You only need to
apply them to a host.

## The host template list

Navigate to <Breadcrumb crumbs={["Configuration", "Hosts", "Templates"]} /> to list the host templates.

![Host template list](../../assets/monitoring-resources/hosts/host-template-list.png)

- <ImageCounter num={1} disableMargin /> filter the templates by name.
- <ImageCounter num={2} disableMargin /> **Locked elements**: templates provided by Plugin Packs are *locked* (read-only)
  and hidden by default. Check this box to list them too.
- <ImageCounter num={3} disableMargin /> **Add**: creates a new host template.
- <ImageCounter num={4} disableMargin /> **Linked Services Templates**: the number of service templates linked to the
  template. Their services are created on hosts that use the template.

## Inheritance

A host or a host template can inherit from one or more host templates. Two kinds of inheritance are combined:

- **Parent-child inheritance**: a template can itself inherit from another template, on as many levels as needed. If a
  child redefines a setting, it overrides the value of its parents; otherwise the value of the parent is used.
- **Associative inheritance**: several templates can be applied to the same host to add up their settings (for
  example an operating system template plus an application template). If the same setting is defined in several
  templates, the template placed **higher** in the list of templates of the host takes precedence.

![Host template inheritance](../../assets/host-templates/09hostmodels.png)

:::tip

Keep your templates small and focused (one template per operating system, one per application, ...) and combine them on
the hosts. This is exactly how Plugin Pack templates are designed.

:::

## Create a host template

1. Navigate to <Breadcrumb crumbs={["Configuration", "Hosts", "Templates"]} /> and click **Add**.
2. Fill in the form. It is the same form as for [hosts](./create-host-manually.md), with a few differences listed below.
3. Click **Save**.

![Host template form](../../assets/monitoring-resources/hosts/host-template-form-general-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Name** and <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Alias** are mandatory.
  There is no address and no monitoring server: these are always defined on the host.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Templates**: the parent templates of this template.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Check Command**: the command used to check the availability of the hosts
  using this template.
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Custom macros**: the macros used by the commands of the template and of its
  service templates. Set default values here; they can be overridden on each host.

### Link service templates

The **Relations** tab of a host template defines which services are created on the hosts that use it.

![Host template relations](../../assets/monitoring-resources/hosts/host-template-form-relations-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Linked Service Templates**: for each service template listed here, a service
  is created on the host when **Create Services linked to the Template too** is set to **Yes** in the host form (or
  with the **Deploy Service** action in the host list).
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Host Categories**: the categories the template belongs to.

See [Service templates](../monitoring-services/service-template.md#best-practice) for best practices on linking service
templates to host templates.

:::warning[Locked templates]

Templates provided by Plugin Packs are locked and maintained through the [Plugin Store updates](../plugin-packs.mdx#updatingupgrading-the-plugin-store).
To adapt them, create your own template that inherits from the Plugin Pack template and override the settings you need.

:::

:::info[Export the configuration]

Changes to a template affect all the hosts that use it, but only after you have
[exported the configuration](../export-configuration.mdx) of their pollers.

:::
