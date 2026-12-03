---
id: categories
title: Categories and severities
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

Categories let you classify hosts and services, independently of groups. They are used to:

- define user permissions with [ACLs](../../managing-users-contacts/acl.md);
- [filter the view](../../events-alerts/viewing-events/resources-status.md#filtering-events) of the
  **Resources Status** page.

A **severity** is a special category with a level and an icon. In addition to the uses above, severities let you:

- sort the **Resources Status** page by severity, to show the most important alerts first (the severity is displayed in
  the **S** column);
- filter data in the **Host Monitoring** and **Service Monitoring** widgets of
  [custom views](../../events-alerts/viewing-events/create-custom-view.md).

:::tip

Categories can also be assigned automatically with [dynamic categories](./dynamic-groups.mdx).

:::

## Host categories

Navigate to <Breadcrumb crumbs={["Configuration", "Hosts", "Categories"]} /> and click **Add**.

![Host category form](../../assets/monitoring-resources/organizing-hosts-and-services/host-category-form.png)

- <ImageCounter num={1} disableMargin /> **Name** and <ImageCounter num={2} disableMargin /> **Alias**: the name and
  alias of the category.
- <ImageCounter num={3} disableMargin /> **Linked Hosts**: the hosts of the category.
- <ImageCounter num={4} disableMargin /> **Linked Host Template**: all hosts that inherit from these templates belong to
  the category.
- <ImageCounter num={5} disableMargin /> **Severity type**: turns the category into a [severity](#severities). The two
  following fields are only displayed when this box is checked.
- <ImageCounter num={6} disableMargin /> **Level**: the severity level, used to sort resources.
- <ImageCounter num={7} disableMargin /> **Icon**: the icon displayed for the severity.
- <ImageCounter num={8} disableMargin /> **Status**: enables or disables the category.
- <ImageCounter num={9} disableMargin /> **Comments**: a free comment.

## Service categories

Navigate to <Breadcrumb crumbs={["Configuration", "Services", "Categories"]} /> and click **Add**.

![Service category form](../../assets/monitoring-resources/organizing-hosts-and-services/service-category-form-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Name** and <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Description**: the name
  and description of the category.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Linked Templates**: all services that inherit from these service templates
  belong to the category.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Severity type**: turns the category into a [severity](#severities).
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Level** and <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Icon**: the severity
  level and its icon (only displayed for severities).
- <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Status**: enables or disables the category.

Services can also be added to categories from the **Extended Info** tab of the
[service form](../monitoring-services/create-service-manually.md#extended-info-tab).

## Severities

### Create a severity

1. Navigate to <Breadcrumb crumbs={["Configuration", "Hosts", "Categories"]} /> or
   <Breadcrumb crumbs={["Configuration", "Services", "Categories"]} /> and click **Add**.
2. Fill in the name and alias (or description), then check **Severity type**.
3. Define a **Level** (a number used to sort hosts or services on the **Resources Status** page) and an **Icon**
   displayed in the **S** column of the **Resources Status** page.
4. Click **Save**. The severity appears in the list of categories.

### Apply a severity to a host or a service

1. Open the host in <Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} /> or the service in
   <Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} />.
2. On the **Host Extended Infos** tab (hosts) or **Extended Info** tab (services), select the severity in the
   **Host severity** / **Service severity** field.
3. Click **Save**.
4. [Export the configuration](../export-configuration.mdx).

On the **Resources Status** page, the severity icon appears in the **S** column. A tooltip shows the level and the name
of the severity, and clicking the column header sorts the view by severity level.

:::tip

To set the severity of many hosts or services automatically, use
[host configuration rules](../monitoring-hosts/updating-hosts-dynamically.mdx) or
[service configuration rules](../monitoring-services/updating-services-dynamically.mdx).

:::
