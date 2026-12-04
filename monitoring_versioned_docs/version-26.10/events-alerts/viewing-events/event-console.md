---
id: event-console
title: Events consoles
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

This chapter presents the legacy interfaces of the <Breadcrumb crumbs={["Monitoring", "Status Details"]} /> menu that
display the status of hosts, services and groups.

:::warning[Deprecated pages]

Most of these interfaces are **deprecated** and replaced by the [Resources Status](resources-status.md) page, which
gathers all their features in a single view. The Resources Status page also offers features that the deprecated pages
do not have: a more powerful search, saved filters, a unified view of hosts and services, and all future enhancements.

For new installations, the deprecated pages are hidden. To display them, enable **Use deprecated monitoring pages** in
your own user preferences, in <Breadcrumb crumbs={["Administration", "Parameters", "My Account"]} />:

![Deprecated pages options](../../assets/alerts/event-console/my-account-deprecated-pages.png)

- <ImageCounter num={1} disableMargin /> **Use deprecated monitoring pages**: displays the deprecated monitoring pages. All links of the monitoring interface then point to these pages instead of the Resources Status page.
- <ImageCounter num={2} disableMargin /> **Use deprecated custom views**: displays the deprecated [custom views](create-custom-view.md).

:::

## Generic actions

By default, the monitoring data displayed on these pages is refreshed automatically (every 15 seconds by default).
The following icons, displayed above the lists, control the refresh:

| Icon                                                    | Description                               |
|---------------------------------------------------------|-------------------------------------------|
| ![Refresh](../../assets/alerts/event-console/refresh.png) | Refreshes the results manually.           |
| ![Pause](../../assets/alerts/event-console/pause.png)     | Pauses the automatic refresh of the data. |
| ![Resume](../../assets/alerts/event-console/resume.png)   | Restarts the automatic refresh.           |

The **More actions...** menu above the lists gives access to the actions on the selected objects (acknowledge, set a
downtime, enable/disable checks and notifications, re-schedule checks, etc.). See
[Managing alarms](../managing-alarms/acknowledge.md) and [Other actions](../managing-alarms/other.md).

## Hosts (deprecated)

:::warning

This interface is **deprecated** and replaced by the [events list](resources-status.md#events-list) of the Resources Status page.

:::

Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> to view the status of hosts.

![Hosts status](../../assets/alerts/event-console/04unhandledproblems.png)

### Columns

| Column                  | Description                                                                                            |
|-------------------------|--------------------------------------------------------------------------------------------------------|
| **S**                   | Severity level of the host.                                                                            |
| **Hosts**               | Name of the host, followed by icons (see below).                                                      |
| **Status**              | Status of the host.                                                                                    |
| **IP Address**          | IP address of the host.                                                                                |
| **Last Check**          | Date and time of the last check.                                                                       |
| **Duration**            | Time since the host has been in its current status.                                                    |
| **Hard State Duration** | Time since the host has been in its current HARD state (not displayed when viewing all hosts).         |
| **Tries**               | Number of check attempts made before confirming the state.                                             |
| **Status information**  | Message explaining the status of the host.                                                             |

Icons next to the host name:

- ![Notifications disabled](../../assets/alerts/event-console/nonotifications.png) notifications are disabled for this host,
- ![Performance graphs](../../assets/alerts/event-console/graphperformances.png) displays all performance graphs of this host,
- ![URL](../../assets/alerts/event-console/url_link.png) opens the URL configured for this host.

:::note

The **S** (severity) column and the associated filter only appear if at least one of the displayed objects has a severity level.

:::

### Filters

| Filter          | Description                                                                                                                                                  |
|-----------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Host Status** | **Unhandled Problems**: hosts with a problem that is neither acknowledged nor in downtime. **Host Problems**: all hosts with a problem. **All**: all hosts. |
| **Host**        | Filters by host name (SQL LIKE search).                                                                                                                      |
| **Status**      | Filters by status of the hosts.                                                                                                                              |
| **Severity**    | Filters by severity.                                                                                                                                         |
| **Poller**      | Displays only the hosts monitored by the selected poller.                                                                                                    |
| **Hostgroup**   | Displays only the hosts of the selected host group.                                                                                                          |

:::tip

The search in text fields only starts after at least 3 characters have been entered.

:::

## Host details (deprecated)

:::warning

This interface is **deprecated** and replaced by the [host panel](resources-status.md#host-panel) of the Resources Status page.

:::

Click the name of a host to open its details page. Four tabs are available:

- **Service Status**: list of the services of the host and their status,
- **Performances**: performance graphs of each service,
- **Host Informations**: host details,
- **Comments**: comments on the host.

![Host details](../../assets/alerts/event-console/04hostdetail.png)

<details>
<summary>Host details reference</summary>

**Status details**

| Attribute                       | Description                                              |
|---------------------------------|----------------------------------------------------------|
| **Host Status**                 | Status of the host.                                      |
| **Status information**          | Status information of the host.                          |
| **Performance Data**            | Performance data returned by the check.                  |
| **Poller Name**                 | Name of the poller monitoring the host.                  |
| **Current Attempt**             | Number of attempts before status validation.             |
| **State Type**                  | Type of state (SOFT or HARD).                            |
| **Last Check**                  | Date and time of the last check.                         |
| **Next Check**                  | Date and time of the next scheduled check.               |
| **Last State Change**           | When the status of the host last changed.                |
| **Current State Duration**      | Since when the host is in its current state.             |
| **Last Notification**           | Date and time of the last notification sent.             |
| **Next Notification**           | Date and time of the next notification.                  |
| **Current Notification Number** | Number of notifications sent.                            |
| **Is This Host Flapping?**      | Whether the host is [flapping](../managing-notifications/flapping.md). |
| **In Scheduled Downtime?**      | Whether the host is in a scheduled downtime.             |
| **Timezone**                    | Timezone of the host.                                    |

**Options**

The options enable or disable properties of the host in real time:

- **Active Checks**: active checks of the host,
- **Passive Checks**: passive checks of the host,
- **Notifications**: notifications of the host,
- **Obsess Over Host**: execution of the obsess over host command,
- **Event Handler**: automated reactions (event handler) of the host,
- **Flap Detection**: flapping detection of the host.

**Links**

The **Links** container displays the host groups and categories the host belongs to.

**Notifications**

The **Notifications** container displays the contacts and contact groups linked to the host that will receive notifications.

</details>

## Host groups

Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Hostgroups Summary"]} /> to view the status of host groups.

![Host groups summary](../../assets/alerts/event-console/04hostgroup.png)

| Column              | Description                                                                         |
|---------------------|-------------------------------------------------------------------------------------|
| **Host Group**      | Name of the host group.                                                             |
| **Hosts Status**    | Number of hosts of the group in UP, DOWN, UNREACHABLE or PENDING status.            |
| **Services Status** | Number of services of the group in OK, WARNING, CRITICAL or PENDING status.         |

Filters:

- **Hostgroup**: filters by host group name (SQL LIKE search).
- **Poller**: displays only the hosts monitored by the selected poller.

## Services (deprecated)

:::warning

This interface is **deprecated** and replaced by the [events list](resources-status.md#events-list) of the Resources Status page.

:::

Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Services"]} /> to view the status of services.

![Services status](../../assets/alerts/event-console/04servicelist.png)

### Columns

| Column                  | Description                                                    |
|-------------------------|----------------------------------------------------------------|
| **S**                   | Severity level of the service.                                 |
| **Hosts**               | Name of the host.                                              |
| **Services**            | Name of the service, followed by icons (see below).           |
| **Status**              | Status of the service.                                         |
| **Duration**            | Duration of the current status.                                |
| **Hard State Duration** | Duration of the confirmed (HARD) Not-OK status.                |
| **Last Check**          | Date and time of the last check.                               |
| **Tries**               | Number of attempts before status validation.                   |
| **Status information**  | Message explaining the status of the service.                  |

Icons next to the service name:

- ![Notifications disabled](../../assets/alerts/event-console/nonotifications.png) notifications are disabled for this service,
- ![Performance graph](../../assets/alerts/event-console/graphperformances.png) displays the performance graph of this service,
- ![URL](../../assets/alerts/event-console/url_link.png) opens the URL configured for this service.

:::note

The **S** (severity) column and the associated filter only appear if at least one of the displayed objects has a
severity level. The **Hard State Duration** column is not displayed when **All** is selected in the **Service Status** filter.

:::

### Filters

| Filter             | Description                                                                                                                                                      |
|--------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Service Status** | **Unhandled Problems**: services with a problem that is neither acknowledged nor in downtime. **Service Problems**: all services with a problem. **All**: all services. |
| **Status**         | Filters by status of the services.                                                                                                                               |
| **Severity**       | Filters by severity.                                                                                                                                             |
| **Poller**         | Displays only the services monitored by the selected poller.                                                                                                     |
| **Host**           | Filters by host name (SQL LIKE search).                                                                                                                          |
| **Service**        | Filters by service name (SQL LIKE search).                                                                                                                       |
| **Hostgroup**      | Displays only the services of the hosts of the selected host group.                                                                                              |
| **Servicegroup**   | Displays only the services of the selected service group.                                                                                                        |
| **Output**         | Filters by the output of the check.                                                                                                                              |

## Services Grid

Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Services Grid"]} /> to view all services sorted by host.

Select **Details** in the **Display** filter to view all services of each host with their status:

![Services grid details](../../assets/alerts/event-console/04servicelistbyhostdetail.png)

Select **Summary** to view the number of services of each host by status:

![Services grid summary](../../assets/alerts/event-console/04servicelistbyhost.png)

## Services by Hostgroup

Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Services by Hostgroup"]} /> to view all services sorted by host group.

Select **Details** in the **Display** filter to view all services with their status:

![Services by host group details](../../assets/alerts/event-console/04servicelistbyhostgroupdetail.png)

Select **Summary** to view the number of services of each host group by status:

![Services by host group summary](../../assets/alerts/event-console/04servicelistbyhostgroup.png)

## Services by Servicegroup

Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Services by Servicegroup"]} /> to view all services sorted by service group.

Select **Details** in the **Display** filter to view all services with their status:

![Services by service group details](../../assets/alerts/event-console/04servicelistbyservicegroupdetail.png)

Select **Summary** to view the number of services of each service group by status:

![Services by service group summary](../../assets/alerts/event-console/04servicelistbyservicegroup.png)

## Service details (deprecated)

:::warning

This interface is **deprecated** and replaced by the [service panel](resources-status.md#service-panel) of the Resources Status page.

:::

Click a service to open its details page:

![Service details](../../assets/alerts/event-console/04servicedetail.png)

<details>
<summary>Service details reference</summary>

**Status details**

| Attribute                        | Description                                                                                 |
|----------------------------------|---------------------------------------------------------------------------------------------|
| **Service Status**               | Status of the service.                                                                      |
| **Status information**           | Status information of the service.                                                          |
| **Extended status information**  | Long output of the service.                                                                 |
| **Performance Data**             | Performance data returned by the check.                                                     |
| **Current Attempt**              | Number of attempts before status validation.                                                |
| **State Type**                   | Type of state (SOFT or HARD).                                                               |
| **Last Check Type**              | Whether the last check was active or passive.                                               |
| **Last Check**                   | Date and time of the last check.                                                            |
| **Next Scheduled Active Check**  | Date and time of the next scheduled check.                                                  |
| **Latency**                      | Delay in seconds between the scheduled and the actual execution of the check.               |
| **Check Duration**               | Execution time of the check.                                                                |
| **Last State Change**            | When the status of the service last changed.                                                |
| **Current State Duration**       | Since when the service is in its current state.                                             |
| **Last Service Notification**    | Date and time of the last notification sent.                                                |
| **Current Notification Number**  | Number of notifications sent.                                                               |
| **Is This Service Flapping?**    | Whether the service is [flapping](../managing-notifications/flapping.md).                   |
| **Percent State Change**         | Percentage of state change (used for flap detection).                                       |
| **In Scheduled Downtime?**       | Whether the service is in a scheduled downtime.                                             |
| **Last Update**                  | Date and time of the last update of the information.                                        |
| **Executed Check Command Line**  | The executed command line (depending on your ACL rights). Passwords are replaced by `***`. |

**Detailed graph and status graph**

The **Detailed Graph** and **Status Graph** display the performance graphs and the status history chart of the service.

**Host and service shortcuts**

- **View host status page**: opens the host details page.
- **Configure host**: opens the configuration page of the host.
- **View logs for host**: opens the event logs of the host.
- **View report for host**: opens the availability report of the host.
- **View graphs for host**: opens all performance graphs of the services of the host.
- **Configure service**: opens the configuration page of the service.
- **View logs for service**: opens the event logs of the service.
- **View report for service**: opens the availability report of the service.

**Service commands**

- **Re-schedule the next check for this service**: re-schedules the next check of the service.
- **Re-schedule the next check for this service (forced)**: re-schedules the next check of the service, even outside its check period.
- **Schedule downtime for this service**: schedules a [downtime](../managing-alarms/downtimes.md) for the service.
- **Add a comment for this service**: adds a comment to the service.

**Options**

The options enable or disable properties of the service in real time:

- **Active Checks**: active checks of the service,
- **Passive Checks**: passive checks of the service,
- **Notifications**: notifications of the service,
- **Event Handler**: automated reactions (event handler) of the service,
- **Flap Detection**: flapping detection of the service,
- **Obsess Over Service**: execution of the obsess over service command.

**Links**

The **Links** container displays the host groups, service groups and service categories the service is linked to.

**Notifications**

The **Notifications** container displays the contacts and contact groups that will receive notifications for the service.

</details>

## Related pages

- [Resources Status page](resources-status.md)
- [Event Logs](event-log.md)
