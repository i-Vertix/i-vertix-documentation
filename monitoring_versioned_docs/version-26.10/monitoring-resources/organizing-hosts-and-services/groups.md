---
id: groups
title: Groups
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

Host groups and service groups are containers that gather objects sharing a common property, for example:

- the same hardware (Dell, HP, IBM servers, ...), the same logical identity (network equipment) or the same location
  (Europe, Asia, a branch office, ...);
- the same application (a CMS, an ERP, ...) or the same business activity (payroll, ...).

Groups are used to:

- configure [ACLs](../../managing-users-contacts/acl.md) and give a set of users access to a set of resources;
- display availability reports per group (for example a "Paris agency" report);
- filter the monitoring views on a group of objects;
- browse performance graphs group by group.

:::tip

Group hosts by functional level (for example Linux servers, Windows servers, network devices, ...) and services by
application (payroll application, ERP, ...).

To assign hosts and services to groups automatically, use [dynamic groups](./dynamic-groups.mdx).

:::

## Host groups

Navigate to <Breadcrumb crumbs={["Configuration", "Hosts", "Host Groups"]} /> and click **Add** (or
**Add host group** when no group exists yet). Click a group in the list to modify it.

![Host group form](../../assets/monitoring-resources/organizing-hosts-and-services/hostgroup-form.png)

- <ImageCounter num={1} disableMargin /> **Name** (mandatory) and <ImageCounter num={2} disableMargin /> **Alias**: the
  name and description of the host group.
- <ImageCounter num={3} disableMargin /> **Select hosts**: the members of the group.
- <ImageCounter num={4} disableMargin /> **Geographic coordinates for MAP**: the position of the group on geographic
  maps, in the form `Latitude,Longitude` (for example `52.37,4.89` for Amsterdam).
- <ImageCounter num={5} disableMargin /> **Icon**: the icon of the group.
- <ImageCounter num={6} disableMargin /> **Comments**: a free comment.

Click **Save** to create the group. The list of host groups shows the number of enabled and disabled hosts of each
group and lets you duplicate, delete, enable or disable groups.

:::note

Hosts can also be added to groups from the **Relations** tab of the
[host form](../monitoring-hosts/create-host-manually.md#relations-tab).

:::

## Service groups

Navigate to <Breadcrumb crumbs={["Configuration", "Services", "Service Groups"]} /> and click **Add**.

![Service group form](../../assets/monitoring-resources/organizing-hosts-and-services/servicegroup-form-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Name** and <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Description**: the name
  and description of the service group.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Linked Host Services**: the services (host / service pairs) of the group.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Linked Host Group Services**: services linked to host groups that are part of
  the group.
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Linked Service Templates**: all services based on these service templates
  are part of the group.
- <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Geo coordinates**: the position of the group on geographic maps, in the form
  `Latitude,Longitude` (for example `41.53,12.32` for Rome).
- <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Status**: enables or disables the service group.
- <ImageCounter color="#1F5FA8" num={8} disableMargin /> **Comments**: a free comment.

:::info[Export the configuration]

Group changes are taken into account by the monitoring after you have
[exported the configuration](../export-configuration.mdx).

:::
