---
id: downtimes
title: Planning downtimes
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

A downtime is a period during which notifications for a resource are suspended. Use downtimes for planned maintenance
(reboots, updates, hardware replacement, etc.) so that you do not receive false alerts while you are working on a
host or service.

## Concept

During a downtime, the resource is still checked, but:

- no notifications are sent for it,
- it is no longer displayed by the **Unhandled alerts** filter of the [Resources Status](../viewing-events/resources-status.md) page,
- its line is highlighted in purple in the Resources Status page,
- the time spent in downtime is taken into account when availability data is calculated.

There are two types of downtime:

| Type         | Behaviour                                                                                                                                                                                           |
|--------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Fixed**    | The downtime starts and ends exactly at the planned start and end times.                                                                                                                            |
| **Flexible** | The downtime can start at any moment within the planned time window: it starts as soon as the resource enters a Not-OK status and lasts for the configured **Duration** (in seconds). |

:::warning[Select all affected resources]

When planning a maintenance, select every resource affected by the work (the host *and* its services, or all hosts
behind a device that will be rebooted). Resources that are not in downtime will raise alerts and distort the
availability data.

:::

There are several ways to set a downtime:

- from the **Resources Status** page (recommended),
- from the **Downtimes** page,
- with a **recurrent downtime** for maintenance that repeats regularly,
- from the deprecated Status Details pages.

## Set a downtime from the Resources Status page

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Resources Status"]} />.
2. Use one of the following methods:
    - Select one or more resources using the checkboxes, then click the **Set downtime** button above the list of resources.
    - Hover over the resource, then click the **Set downtime** icon that appears on the line.

        ![Set downtime from the Resources Status page](../../assets/managing-alarms/downtime.gif)

3. The downtime window opens. Fill in the fields and confirm.

{/* TODO-SCREENSHOT: assets/managing-alarms/set-downtime-dialog.png — Set downtime dialog of the Resources Status page opened on a resource (needs live status data); markers: 1=From, 2=To, 3=Fixed, 4=Duration, 5=Comment, 6=option to also set the downtime on the services attached to the host (hosts only), 7=Set downtime button */}
![Set downtime window](../../assets/managing-alarms/set_downtime.png)

- <ImageCounter num={1} disableMargin /> **From**: start date and time of the downtime.
- <ImageCounter num={2} disableMargin /> **To**: end date and time of the downtime. A downtime cannot start or end after December 31, 2099, 11:59 PM.
- <ImageCounter num={3} disableMargin /> **Fixed**: if checked, the downtime is fixed. Otherwise, it is flexible.
- <ImageCounter num={4} disableMargin /> **Duration**: only used for flexible downtimes; defines how long the downtime lasts once it has started.
- <ImageCounter num={5} disableMargin /> **Comment**: explains why the downtime was set. It is displayed in the resource details and in the timeline.
- <ImageCounter num={6} disableMargin /> **Services attached to host** option: only visible for hosts. When enabled, the downtime is also applied to all services of the host.
- <ImageCounter num={7} disableMargin /> **Set downtime**: confirms the downtime.

## Set a downtime from the Downtimes page

The **Downtimes** page lists all current and scheduled downtimes and allows you to create downtimes for whole host
groups, service groups or even all resources of a poller.

Navigate to <Breadcrumb crumbs={["Monitoring", "Downtimes", "Downtimes"]} />.

![Downtimes list](../../assets/managing-alarms/downtimes-list-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Filters**: filter the list by **Host Name**, **Service**, **Output** or **Author**, then click **Search**.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Display Finished Downtimes**: also lists downtimes that are already over.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Display Recurring Downtimes**: also lists downtimes created by [recurrent downtimes](#recurrent-downtimes).
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Add a downtime**: opens the form to create a new downtime.

Click **Add a downtime**. The following form opens:

![Add a downtime form](../../assets/managing-alarms/downtime-add-form-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Downtime type**: the type of object the downtime applies to: **Host**, **Services**, **Hostgroup**, **Servicegroup** or **Poller** (all resources monitored by the selected poller).
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Hosts** (or **Services**, **Hostgroups**, ...): the objects concerned by the downtime. The label of this field depends on the selected downtime type.
- <ImageCounter color="#2E7D32" num={3} disableMargin /> **Fixed**: if checked, the downtime is fixed. Otherwise, it is flexible.
- <ImageCounter color="#2E7D32" num={4} disableMargin /> **Duration**: length of a flexible downtime, with its unit.
- <ImageCounter color="#2E7D32" num={5} disableMargin /> **Start Time**: start date and time of the downtime.
- <ImageCounter color="#2E7D32" num={6} disableMargin /> **End Time**: end date and time of the downtime. A downtime cannot start or end after December 31, 2099, 11:59 PM.
- <ImageCounter color="#2E7D32" num={7} disableMargin /> **Set downtime for hosts services**: if **Yes**, the downtime also applies to the services of the selected hosts.
- <ImageCounter color="#2E7D32" num={8} disableMargin /> **Comments**: explains why the downtime was set. This field is mandatory.

:::note

The start and end times are interpreted in the timezone configured in your user settings (as indicated in the form).

:::

Click **Save** to schedule the downtime.

## Recurrent downtimes

A recurrent downtime is a downtime that repeats automatically according to a schedule, for example every night or
on the first Sunday of each month.

**Example**: a backup of all virtual machines runs every day from 20:00 to midnight and saturates their CPUs. To avoid
receiving CPU alerts every evening, create a recurrent downtime from 20:00 to 24:00 on the services concerned.

:::note

Downtime periods are taken into account in the calculation of the availability ratio of the resources.

:::

### Create a recurrent downtime

Navigate to <Breadcrumb crumbs={["Monitoring", "Downtimes", "Recurrent downtimes"]} /> and click **Add**.

#### Downtime Configuration tab

![Recurrent downtime form](../../assets/managing-alarms/recurrent-downtime-form-purple.png)

- <ImageCounter color="#6A1B9A" num={1} disableMargin /> **Name**: name of the recurrent downtime (mandatory).
- <ImageCounter color="#6A1B9A" num={2} disableMargin /> **Alias**: description of the recurrent downtime.
- <ImageCounter color="#6A1B9A" num={3} disableMargin /> **Enable**: enables or disables the recurrent downtime.
- <ImageCounter color="#6A1B9A" num={4} disableMargin /> **Add new period**: adds a period to the recurrent downtime. You can combine several periods within the same recurrent downtime; each period gets its own tab (**Period 1**, **Period 2**, ...) that can be removed with the red cross.
- <ImageCounter color="#6A1B9A" num={5} disableMargin /> **Period type**: how the days of the period are defined:
    - **Weekly basis**: select days of the week,
    - **Monthly basis**: select days of the month,
    - **Specific date**: select specific dates.
- <ImageCounter color="#6A1B9A" num={6} disableMargin /> **Days**: the day(s) concerned. The available choices depend on the period type.
- <ImageCounter color="#6A1B9A" num={7} disableMargin /> **Time period**: start and end time of the downtime, in the format `HH:MM` - `HH:MM`.
- <ImageCounter color="#6A1B9A" num={8} disableMargin /> **Downtime type**: **Fixed** or **Flexible**. For a flexible downtime, enter the duration and its unit.

#### Relations tab

Use the **Relations** tab to select the resources concerned by the recurrent downtime.

![Recurrent downtime relations](../../assets/managing-alarms/recurrent-downtime-relations-orange.png)

- <ImageCounter color="#B45309" num={1} disableMargin /> **Linked with Hosts**: the host(s) concerned by the recurrent downtime.
- <ImageCounter color="#B45309" num={2} disableMargin /> **Linked with Host Groups**: all hosts belonging to the selected host groups are concerned.
- <ImageCounter color="#B45309" num={3} disableMargin /> **Linked with Services**: the service(s) concerned by the recurrent downtime.
- <ImageCounter color="#B45309" num={4} disableMargin /> **Linked with Service Groups**: all services belonging to the selected service groups are concerned.

Click **Save** to create the recurrent downtime.

:::tip[Use groups]

Linking recurrent downtimes to host groups or service groups instead of individual objects means that new hosts or
services added to these groups automatically inherit the maintenance window.

:::

<details>
<summary>Set a downtime from the deprecated Status Details pages</summary>

The deprecated monitoring pages are only available if **Use deprecated monitoring pages** is enabled in your user
preferences (see [Events consoles](../viewing-events/event-console.md)).

**From the host or service list**

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (or **Services**).
2. Select the object(s) on which you want to set a downtime.
3. In the **More actions...** menu, click **Hosts: Set Downtime** or **Services: Set Downtime**.

**From the detail page of an object**

In the **Commands** category of the detail page of a host or service, click **Schedule downtime for this host/service**.

In both cases the following window appears:

![Downtime window of the deprecated pages](../../assets/managing-alarms/downtime_popup.png)

- **Host Name**: the host concerned by the downtime.
- **Service**: the service concerned by the downtime.
- **Fixed**: if checked, the downtime is fixed. Otherwise, it is flexible.
- **Duration**: length of a flexible downtime.
- **Start Time** and **End Time**: beginning and end of the downtime (not later than December 31, 2099, 11:59 PM).
- **Comments**: why the downtime is defined.

</details>

## Related pages

- [Acknowledging a problem](./acknowledge.md)
- [Resources Status page](../viewing-events/resources-status.md)
