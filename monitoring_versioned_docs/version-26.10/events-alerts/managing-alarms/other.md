---
id: other
title: Other actions
---

import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

Besides acknowledging problems and planning downtimes, you can act on the real-time behaviour of the monitoring engine:
re-schedule checks immediately, and temporarily enable or disable checks and notifications of a host or service.

:::warning[Real-time changes only]

Enabling or disabling checks and notifications with the actions described on this page does **not** change the
configuration of the object stored in the database. The change is applied to the running monitoring engine only and
is lost when the monitoring engine is restarted (for example after a configuration export with restart).

To change the behaviour permanently, edit the host or service configuration (for example **Active Checks Enabled** or
**Notification Enabled**) and [export the configuration](../../monitoring-resources/export-configuration.mdx).

:::

## Re-schedule checks

By default, checks are executed at regular intervals according to the configuration of the host or service. You can
ask the monitoring engine to run a check immediately, for example to verify that a problem has been fixed without
waiting for the next scheduled check.

There are two types of check:

| Type             | Description                                                                                                                                 |
|------------------|---------------------------------------------------------------------------------------------------------------------------------------------|
| **Check**        | A regular check, placed at the top of the scheduler queue. It is only performed within the configured check period.                         |
| **Forced check** | The check is placed at the top of the scheduler queue and executed even if the current time is outside the check period, or if active checks are disabled for the resource. |

<Tabs queryString="reschedule">
<TabItem value="resources-status" label="Resources Status page">

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Resources Status"]} />.
2. Select one or more resources.
3. Click the **Forced check** button above the list. Use the arrow next to the button to choose between **Check** and **Forced check**.

    ![Resources Status toolbar](../../assets/alerts/resources-status/resources-status-toolbar.png)

    - <ImageCounter num={8} disableMargin /> **Forced check** / **Check**: re-schedules the check of the selected resources.

You can also hover over a single resource and click the check icon that appears on the line (forced check only).
See [Refresh a status](../viewing-events/resources-status.md#refresh-a-status) for details.

</TabItem>
<TabItem value="deprecated" label="Deprecated Status Details pages">

**From the detail page of an object**

1. Open the detail page of the host or service.
2. In the category **Host Commands** (or **Service Commands**), click **Re-schedule the next check for this host / service** or **Re-schedule the next check for this host / service (forced)**.

**From the host or service list**

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (or **Services**).
2. Select the objects you want to check.
3. In the **More actions...** menu, click **Schedule immediate check** or **Schedule immediate check (Forced)**.

</TabItem>
</Tabs>

## Enable or disable checks

You can temporarily enable or disable the active checks of a host or service, for example while a device is being
replaced.

The following actions are available in the deprecated Status Details pages (enable **Use deprecated monitoring
pages** in your user preferences to display them, see [Events consoles](../viewing-events/event-console.md)).

<Tabs queryString="checks">
<TabItem value="details" label="From the detail page of an object">

1. Open the detail page of the host or service.
2. In the **Options** category, the **Active Checks** line shows the current state of the checks.
3. Click the icon to change it:
    - ![Enable](../../assets/managing-alarms/enabled.png) enables the check,
    - ![Disable](../../assets/managing-alarms/disabled.png) disables the check.

</TabItem>
<TabItem value="list" label="From the host or service list">

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (or **Services**).
2. Select the object(s) on which you want to enable or disable the check.
3. In the **More actions...** menu, click:
    - **Hosts: Disable Check** or **Services: Disable Check** to stop the check,
    - **Hosts: Enable Check** or **Services: Enable Check** to enable the check again.

</TabItem>
</Tabs>

## Enable or disable notifications

You can temporarily enable or disable the notifications of a host or service, for example for a resource that is
known to be unstable while a fix is being prepared.

:::tip

For planned maintenance, prefer a [downtime](./downtimes.md): it ends automatically and is visible to all users. For
a known problem, [acknowledge](./acknowledge.md) it instead.

:::

<Tabs queryString="notifications">
<TabItem value="details" label="From the detail page of an object">

1. Open the detail page of the host or service.
2. In the **Options** category, go to the **Notifications** line.
3. Click the icon to change it:
    - ![Enable](../../assets/managing-alarms/enabled.png) enables the notifications,
    - ![Disable](../../assets/managing-alarms/disabled.png) disables the notifications.

</TabItem>
<TabItem value="list" label="From the host or service list">

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (or **Services**).
2. Select the host(s) or service(s) for which you want to enable or disable notifications.
3. In the **More actions...** menu, click:
    - **Hosts: Disable Notification** or **Services: Disable Notification** to stop the notifications,
    - **Hosts: Enable Notification** or **Services: Enable Notification** to enable them again.

</TabItem>
</Tabs>

## Related pages

- [Acknowledging a problem](./acknowledge.md)
- [Planning downtimes](./downtimes.md)
- [Submitting a status](./submit-status.md)
