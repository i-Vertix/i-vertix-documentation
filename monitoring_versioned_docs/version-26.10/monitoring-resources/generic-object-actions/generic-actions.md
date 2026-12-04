---
id: generic-actions
title: Generic actions
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

Most object lists of the **Configuration** menu (hosts, services, templates, groups, categories, time periods,
contacts, ...) offer the same set of common actions:

- **Add**
- **Duplicate**
- **Mass Change**
- **Enable** / **Disable**
- **Delete**

The examples on this page use the host list (<Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} />), but the
actions work the same way for the other object types. Some lists offer additional actions, for example **Deploy Service**
for [hosts](../monitoring-hosts/generic-actions-host.md) or **Detach** for
[services](../monitoring-services/generic-actions-service.md).

![Generic actions in a list](../../assets/monitoring-resources/hosts/host-list.png)

- <ImageCounter num={1} disableMargin /> filter by name contains.
- <ImageCounter num={2} disableMargin /> click to search according to filters.
- <ImageCounter num={3} disableMargin /> **More actions...**: applies an action to the selected objects.
- <ImageCounter num={4} disableMargin /> **Add**: creates a new object.
- <ImageCounter num={5} disableMargin /> selects an object.
- <ImageCounter num={7} disableMargin /> enables or disables a single object.
- <ImageCounter num={8} disableMargin /> number of copies to create when duplicating the object.

:::info[Export the configuration]

All these actions change the monitoring configuration. They only take effect after you have
[exported the configuration](../export-configuration.mdx) of the affected pollers.

:::

## Add objects

Click <ImageCounter num={4} disableMargin /> **Add** above the list to open an empty form for a new object.

## Duplicate objects

Duplicating an object re-uses its properties to create new objects. For example, to monitor 10 identical web servers:

1. Create the first web server with all the necessary properties.
2. Duplicate it 9 times.
3. Change the name and the IP address of each copy.

To duplicate objects:

1. Select the object(s) to duplicate.
2. In the <ImageCounter num={8} disableMargin /> **Options** column, enter the number of copies you want for each
   object.

   ![Number of copies](../../assets/monitoring-resources/organizing-hosts-and-services/01duplicate.png)

3. In the **More actions...** menu, click **Duplicate**.

   ![Duplicate action](../../assets/monitoring-resources/organizing-hosts-and-services/01duplicateobjects.png)

## Mass change

A mass change applies the same modification to several objects at once. For example, if the SNMP community of all
your servers changes, you can update it on all hosts in one operation.

1. Select the objects to change.
2. In the **More actions...** menu, click **Mass Change**.
3. The form of the object type opens. Fill in only the fields you want to change. For list fields, two options are
   available:
   - **Incremental**: the selected values are **added** to the existing ones;
   - **Replacement**: the selected values **replace** the existing ones.
4. Click **Save**.

:::warning

Fields left empty are not changed, but a value entered in a field is applied to **all** selected objects. Double-check
your selection before saving.

:::

## Enable / disable objects

A disabled object is kept in the configuration but is ignored when the configuration is generated. This lets you
stop monitoring an object temporarily without losing its configuration.

- To change several objects: select them, then click **Enable** or **Disable** in the **More actions...** menu.
- To change one object: click the icon at the end of its line
  (<ImageCounter num={7} disableMargin />):
  - **Enable**: ![Enable](../../assets/monitoring-resources/organizing-hosts-and-services/enabled.png#thumbnail1)
  - **Disable**: ![Disable](../../assets/monitoring-resources/organizing-hosts-and-services/disabled.png#thumbnail1)

## Delete objects

1. Select the objects to delete.
2. In the **More actions...** menu, click **Delete**.
3. Confirm the action.
4. [Export the configuration](../export-configuration.mdx) to the pollers.

:::danger[Deletion is final]

Deleting an object cannot be undone: if you delete an object by mistake, you have to create it again.

Deleting an object also deletes all the objects linked to it that cannot exist without it. For example, deleting a
host deletes all the services of this host.

If you are not sure, **disable** the object instead.

:::
