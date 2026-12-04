---
id: resources-status
title: Resources Status page
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Monitoring", "Resources Status"]} />

The **Resources Status** page is your main view to track events and statuses of your resources, analyze them, and
quickly handle them. It mixes hosts, services and meta-services in a single list, with a unified way to search, filter
and act on events.

## Page overview

![Resources Status toolbar](../../assets/alerts/resources-status/resources-status-toolbar.png)

- <ImageCounter num={1} disableMargin /> **Search bar**: displays the criteria currently applied, as text. Type free text or [search criteria](#search-bar) to filter the list.
- <ImageCounter num={2} disableMargin /> **Filter options**: opens the [search options](#search-criteria) to build a filter with dropdown lists and checkboxes.
- <ImageCounter num={3} disableMargin /> **Search help**: displays help on the search bar syntax.
- <ImageCounter num={4} disableMargin /> **Manage filters**: [saves the current filter](#save-your-filter) or edits your saved filters.
- <ImageCounter num={5} disableMargin /> **Filter**: selects a [predefined](#predefined-filters) or saved filter.
- <ImageCounter num={6} disableMargin /> **Acknowledge**: [acknowledges](#acknowledge-an-event) the selected resources.
- <ImageCounter num={7} disableMargin /> **Set downtime**: sets a [downtime](#set-a-planned-downtime) on the selected resources.
- <ImageCounter num={8} disableMargin /> **Forced check**: [re-checks](#refresh-a-status) the selected resources. Use the arrow next to the button to choose between **Check** and **Forced check**.
- <ImageCounter num={9} disableMargin /> **More actions**: further actions on the selected resources (**Disacknowledge**, **Submit a status**, **Add a comment**).
- <ImageCounter num={10} disableMargin /> **Refresh**: refreshes the list immediately.
- <ImageCounter num={11} disableMargin /> **Disable autorefresh**: pauses the automatic refresh of the list. Click again to resume it.
- <ImageCounter num={12} disableMargin /> **Display view**: [All, View by host or View by service](#view-by-host-or-by-service).
- <ImageCounter num={13} disableMargin /> **Export**: exports the list as a CSV file.
- <ImageCounter num={14} disableMargin /> **Compact / extended view**: changes the [height of the lines](#compact-or-extended-view).
- <ImageCounter num={15} disableMargin /> **Add columns**: selects the columns displayed in the list.
- <ImageCounter num={16} disableMargin /> **Pagination**: number of lines per page and navigation between pages.

## Events list

The events list is a condensed and efficient view of all alerts and of the status of all resources monitored by
i-Vertix IT Monitoring. Each line shows the **Status**, the **Resource** (host, service or meta-service name), its
**Parent** (the host of a service), the **Duration** of the current status, the **Last check**, the **Information**
(output of the check) and the number of **Tries**.

{/* TODO-SCREENSHOT: assets/alerts/resources-status/resources-status-listing-annotated.png — Resources Status page with filter "All" showing hosts and services in various statuses (needs live status data), including one acknowledged (yellow) and one in downtime (purple) line; markers: 1=Status column, 2=Resource column, 3=Parent column, 4=Duration column, 5=Last check column, 6=Information column, 7=Tries column ; marker color #1F5FA8 (blue) */}
![Events list](../../assets/alerts/resources-status/resources-status-listing.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Status**: current status of the resource (see [Possible statuses of a resource](concepts.md)).
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Resource**: name of the host, service or meta-service.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Parent**: the host of a service.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Duration**: time since the resource has been in its current status.
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Last check**: date and time of the last check.
- <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Information**: output of the last check.
- <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Tries**: current check attempt and maximum number of attempts (for example `1/3`). A problem is confirmed (HARD) when the maximum number of attempts is reached.

You can add or remove columns using the **Add columns** button, and sort the list by clicking the header of a column.

![Sort and select columns](../../assets/alerts/resources-status/resources-status-listing-order.gif)

The background color of a line shows the state of the resource: **yellow** for acknowledged resources, **purple** for
resources in downtime.

### View by host or by service

Use the **Display view** buttons above the list of resources to define how the list is displayed:

- **All**: all types of resources (hosts, services, meta-services) in the same list.
- **View by host**: displays all hosts. For each host, a summary of the status of its services is displayed in the **Services** column. Click the arrow on the left of the summary to expand the line and display all services of the host. Meta-services are not included in this view.
- **View by service**: lists all services and shows the host they are attached to in the **Host** column.

### Compact or extended view

Use the dedicated button above the list to change the height of the lines and improve the readability of the table:

- Compact view mode ![Compact view](../../assets/alerts/resources-status/compact-icon.png)
- Extended view mode ![Extended view](../../assets/alerts/resources-status/extended-icon.png)

## Take actions on events

Actions can be applied to a single resource (buttons that appear when hovering over its line) or to several resources
at once (select the lines with the checkboxes, then use the buttons above the list). Use the **Shift** key to select
several adjacent lines.

### Acknowledge an event

When one or more alerts are visible, [acknowledge](../managing-alarms/acknowledge.md) them to tell your team that the
problem is being handled:

- hover over the line and click the **Acknowledge** button that appears, or
- select several lines and click the **Acknowledge** button above the list.

Only resources in a Not-OK status can be acknowledged, and a resource that is already acknowledged cannot be
acknowledged again.

When a resource is acknowledged:

- the alert is no longer displayed by the **Unhandled alerts** filter,
- [notifications](../managing-notifications/how-notifications-works.md) for this resource are stopped,
- the line of the resource is highlighted in yellow.

To cancel an acknowledgement, select the resource and choose **Disacknowledge** in the **More actions** menu. The
event is included again in the unhandled alerts and its notifications resume.

![Acknowledge resources](../../assets/alerts/resources-status/resources-status-acknowledgement.gif)

### Set a planned downtime

When a maintenance is planned on one or several resources, set a [planned downtime](../managing-alarms/downtimes.md) on them:

- hover over the line and click the **Set downtime** button that appears, or
- select several lines and click the **Set downtime** button above the list.

When a resource is in downtime, the alert is no longer displayed by the **Unhandled alerts** filter and notifications
for this resource are stopped. The line of the resource is highlighted in purple.

![Set a downtime](../../assets/alerts/resources-status/resources-status-downtime.gif)

### Refresh a status

In many situations you need to quickly re-check one or several resources to refresh their status. Two types of check
are available:

- **Check**: a regular check, only performed within the configured check period.
- **Forced check**: a check performed at any time, within or outside the configured check period.

Check your resources in two ways:

- hover over the line and click the check button that appears (**Forced check** only), or
- select one or several lines and click the **Check** or **Forced check** button above the list (use the arrow next to the button to switch between both).

![Check resources](../../assets/alerts/resources-status/resources-status-check.gif)

### More actions

The **More actions** menu (three dots) contains further actions on the selected resources:

![More actions menu](../../assets/alerts/resources-status/resources-status-more-actions-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Disacknowledge**: removes the acknowledgement of the selected resources.
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Submit a status**: submits a result (status, output and performance data) for a passive service. Only available when a single passive service is selected. See [Submitting a status](../managing-alarms/submit-status.md).
- <ImageCounter color="#2E7D32" num={3} disableMargin /> **Add a comment**: adds a comment to the selected resources. Comments are displayed in the **Timeline** of the resource.

## Filtering events

All filters are combined with an AND criterion: the results match all criteria.

### Predefined filters

When you open the **Resources Status** page, the default filter is **Unhandled alerts**. This filter shows all
confirmed problems that are not yet handled, so you can focus on the most relevant alerts. Select another filter in the
**Filter** dropdown list on the right of the search bar:

| Filter               | Resources displayed                                                                                                                                                    |
|----------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Unhandled alerts** | Resources in **Warning**, **Critical**, **Unknown** or **Down** status, in a HARD state, that are neither acknowledged nor in downtime (`state:unhandled status:warning,down,critical,unknown status_type:hard`). |
| **All alerts**       | Resources in a problem status, whether or not they are acknowledged or in downtime.                                                                                   |
| **All**              | All resources.                                                                                                                                                         |

Your [saved filters](#save-your-filter) are also listed in this dropdown list.

### Search criteria

You can filter the list of resources according to a number of predefined criteria using the **Filter options** button
(<ImageCounter num={2} /> in the [page overview](#page-overview)).

![Filter options](../../assets/alerts/resources-status/resources-status-filter-options-purple.png)

- <ImageCounter color="#6A1B9A" num={1} disableMargin /> **Show more filters**: displays additional criteria (see below).
- <ImageCounter color="#6A1B9A" num={2} disableMargin /> **Host**: select one or more hosts, and check the host statuses to display (**Up**, **Down**, **Unreachable**, **Pending**).
- <ImageCounter color="#6A1B9A" num={3} disableMargin /> **Host group**: display only the resources of the selected host groups.
- <ImageCounter color="#6A1B9A" num={4} disableMargin /> **Service**: select one or more services, and check the service statuses to display (**Ok**, **Warning**, **Critical**, **Unknown**, **Pending**).
- <ImageCounter color="#6A1B9A" num={5} disableMargin /> **Service group**: display only the services of the selected service groups.
- <ImageCounter color="#6A1B9A" num={6} disableMargin /> **Monitoring server**: display only the resources monitored by the selected pollers.
- <ImageCounter color="#6A1B9A" num={7} disableMargin /> **Type**: display only **Host**, **Service** and/or **Meta-Service** resources.
- <ImageCounter color="#6A1B9A" num={8} disableMargin /> **State**: whether the problem is **Unhandled**, **Acknowledged**, **In downtime** or **Flapping**.
- <ImageCounter color="#6A1B9A" num={9} disableMargin /> **Clear**: resets the criteria.
- <ImageCounter color="#6A1B9A" num={10} disableMargin /> **Save as**: saves the criteria as a new filter. The **Update** button next to it updates the currently selected saved filter.
- <ImageCounter color="#6A1B9A" num={12} disableMargin /> **Search**: applies the criteria.

<details>
<summary>Additional criteria (Show more filters)</summary>

- **Host category**
- **Host severity**
- **Service category**
- **Service severity**
- **Information**: search in the output of the check.
- [**Status type**](concepts.md#status-types): **Hard** or **Soft**.

</details>

### Search bar

If you type text into the search bar, by default the search is performed on the following fields:

- name of the host,
- alias of the host,
- address or FQDN of the host,
- name of the service.

For instance, if you type "rta", all resources containing "rta" in one of the above fields are displayed (for example a
meta-service called **Ping-RTA-Average**).

:::note

The fields used by the free text search can be configured in the [Administration > Parameters > Centreon UI](../../administration/parameters/centreon-UI.md) page, as indicated in the search help.

:::

You can perform a much more specific search using the [search language](#search-language-criteria), which allows you
to search only in one or several fields.

<a id="cql-criteria"></a>

#### Search language criteria

<details>
<summary>List of search criteria</summary>

| Criterion                  | Description                                                                                                                  |
|----------------------------|------------------------------------------------------------------------------------------------------------------------------|
| **alias**                  | Search for hosts according to their alias.                                                                                   |
| **fqdn**                   | Search for hosts according to their IP address or FQDN.                                                                      |
| **host_group**             | Search for hosts that belong to a host group.                                                                                |
| **host_category**          | Search for hosts that belong to a category.                                                                                  |
| **host_severity**          | Search for hosts according to the name of their severity.                                                                    |
| **host_severity_level**    | Search for hosts according to the level of their severity.                                                                   |
| **h.name**                 | Search for resources according to the name of the host displayed in the **Resource** column (hosts) or **Parent** column (services). |
| **h.alias**                | Search for resources according to the alias of a host or the alias of a service's parent.                                     |
| **h.address**              | Search for resources according to the FQDN/IP address of the host or of a service's parent.                                  |
| **information**            | Search only in the **Information** column.                                                                                   |
| **monitoring_server**      | Search for all the resources monitored by the selected poller.                                                               |
| **name**                   | Search for hosts only on the name of the host, as displayed in the **Resource** column.                                      |
| **parent_name**            | Search for services according to their parent's name.                                                                        |
| **parent_alias**           | Search for services according to their parent's alias.                                                                       |
| **state**                  | Search for resources in a non-OK or non-UP state, according to whether they are unhandled, acknowledged or in downtime.       |
| **status**                 | Search for resources according to their [status](concepts.md).                                                               |
| **status_type**            | Search for resources according to their [status type](concepts.md#status-types).                                             |
| **service_category**       | Search for services according to the category they belong to.                                                                |
| **service_group**          | Search for services that belong to a service group.                                                                          |
| **service_severity**       | Search for services according to the name of their severity.                                                                 |
| **service_severity_level** | Search for services according to the level of their severity.                                                                |
| **s.description**          | Search only in the name of the service (shown in the **Resource** column).                                                   |
| **type**                   | Display only hosts, services or meta-services.                                                                               |

</details>

#### Using the search bar

The search bar shows all applied criteria as text. Autocomplete helps you enter search terms:

1. Start typing the criterion you want. For instance, type "h": the search bar suggests all criteria starting with "h"
   (**host_group**, **h.name**, **h.alias**, **h.address**). Select the criterion using the **Up** and **Down** arrows,
   then press **Tab** or **Enter** to confirm. A colon separates a criterion from its values (for example **h.name:linux**).

2. Depending on the criterion, autocomplete suggests possible values (for example **host**, **service** and
   **metaservice** for the **type** criterion). Select a value using the **Up** and **Down** arrows, then press **Tab**
   or **Enter**. You can set several values for a criterion, separated by commas: the values are combined with an OR
   criterion. For example, **type:service,metaservice** retrieves all services and meta-services.

    ![Autocomplete in the search bar](../../assets/alerts/resources-status/search_tab.gif)

3. Separate search criteria with spaces. Criteria are combined with an AND criterion: results match all criteria.

4. Once you have entered all your search criteria, type a space or press **Esc** to exit autocomplete, then press **Enter**.

:::info[Regular expressions]

- You can use regular expressions. Wildcards are not supported: a search pattern starting with `*` is not valid.
- You cannot perform a pattern-based search on a field that has a finite number of values (host groups, status, etc.).
  For these fields, use the [filter options](#search-criteria).

:::

**Example**: `s.description:ping h.name:linux` displays all services whose name contains "ping", for all hosts whose
name contains "linux".

![Search example](../../assets/alerts/resources-status/search_ping_linux.gif)

### Save your filter

You may create complex filters that combine many criteria and even regular expressions, and want to reuse them later.

Use the **Manage filters** button (gear icon, <ImageCounter num={4} /> in the [page overview](#page-overview)) to:

- save your current search as a new filter,
- update the current saved filter with the criteria currently applied,
- edit your filters: rename, re-order or delete them.

As soon as a filter is saved, it can be selected in the **Filter** dropdown list.

![Save a filter](../../assets/alerts/resources-status/resources-status-filters-custom.gif)

Click **Edit filters** to manage your existing filters (rename, re-order and delete):

![Edit filters](../../assets/alerts/resources-status/resources-status-edit-filters.gif)

## Detail panel

Click a line to open a detail panel on the right side of the page. It displays the main information about the
resource. The panel can be resized. Its content depends on the type of resource.

If an acknowledgement or a downtime is set on the resource, it is displayed in the panel and the header of the panel
is colored accordingly.

### Host panel

{/* TODO-SCREENSHOT: assets/alerts/resources-status/resources-status-panel-host.png — detail panel of a host with live status data, Details tab selected; markers: 1=Details tab, 2=Services tab, 3=Timeline tab, 4=Graph tab, 5=Notification tab, 6=shortcuts to configuration/logs/report ; marker color #00796B (teal) */}
![Host panel](../../assets/alerts/resources-status/resources-status-panel-host.gif)

- <ImageCounter color="#00796B" num={1} disableMargin /> **Details** tab: detailed information about the current status of the host. You can drag and drop the tiles to rearrange them.
- <ImageCounter color="#00796B" num={2} disableMargin /> **Services** tab: the services of the host and their current status (or their graphs, if the corresponding mode is selected).
- <ImageCounter color="#00796B" num={3} disableMargin /> **Timeline** tab: the [timeline](#timeline-tab) of the events of the host.
- <ImageCounter color="#00796B" num={4} disableMargin /> **Graph** tab: the graphs of the services of the host.
- <ImageCounter color="#00796B" num={5} disableMargin /> **Notification** tab: whether [notifications](#notification-tab) are enabled for the host, and the contacts and contact groups that will be notified.
- <ImageCounter color="#00796B" num={6} disableMargin /> **Shortcuts**: links to the configuration, logs and report of the host.

### Service panel

{/* TODO-SCREENSHOT: assets/alerts/resources-status/resources-status-panel-service.png — detail panel of a service with live status data and performance data, Details tab selected; markers: 1=Details tab, 2=Timeline tab, 3=Graph tab, 4=Notification tab, 5=shortcuts, 6=parent host link */}
![Service panel](../../assets/alerts/resources-status/resources-status-panel-service.gif)

- <ImageCounter num={1} disableMargin /> **Details** tab: detailed information about the current status of the service. You can drag and drop the tiles to rearrange them.
- <ImageCounter num={2} disableMargin /> **Timeline** tab: the [timeline](#timeline-tab) of the events of the service.
- <ImageCounter num={3} disableMargin /> **Graph** tab: a [graph](#graph-tab) with one curve per metric collected by the service.
- <ImageCounter num={4} disableMargin /> **Notification** tab: whether [notifications](#notification-tab) are enabled for the service, and the contacts and contact groups that will be notified.
- <ImageCounter num={5} disableMargin /> **Shortcuts**: links to the configuration, logs and reports of the service and of its host.
- <ImageCounter num={6} disableMargin /> **Parent host**: displayed below the name of the service. Click it to open the panel of the host.

### Timeline tab

The **Timeline** tab shows an antichronological list of the events of the host or service (status alerts,
notifications sent, downtimes, acknowledgements, comments). Use the **Event** list to display only the types of
event you want. You can export the full list of events in CSV format.

![Timeline tab](../../assets/alerts/resources-status/timeline.png)

### Graph tab

The **Graph** tab displays how the metrics of the selected resource evolve over time.

Hovering over the curves displays the precise time under the title of the graph and the values of each metric at that
point in time in the legend. When the pointer is not over the curves, the legend displays the **Min**, **Max** and
**Average** values of each metric.

![Graph values](../../assets/alerts/resources-status/resources-status-values.png)

<details>
<summary>Select metrics</summary>

Use the legend to display or hide metrics:

- Click a legend item to display only the corresponding metric.
- Click the legend of the displayed metric again to display all metrics.

![Select a single metric](../../assets/alerts/resources-status/resources-status-graph-select-only-metric.gif)

You can also toggle individual metrics by **Ctrl**+clicking (or **Cmd**+clicking on Mac) the corresponding item of the legend:

![Toggle metrics](../../assets/alerts/resources-status/resources-status-graph-toggle-legends.gif)

</details>

<details>
<summary>Change the displayed period</summary>

Graphs display the evolution of metrics over a given period. You can define this period in several ways:

- select a preconfigured period in the header of the graph: **Last Day**, **Last 7 Days**, **Last 31 Days**,
- use the date and time pickers for the start and end of the period (they are updated whenever the displayed period changes),
- use the `[<]` and `[>]` buttons that appear when hovering over the border of the graph to move backward or forward in time by half of the current period,
- select a period within the graph to zoom in on it.

![Select a period](../../assets/alerts/resources-status/resources-status-graph-time-selection.gif)

</details>

<details>
<summary>Display events and add comments</summary>

The **Display events** toggle (available under the **gear** button) displays timeline events (downtimes,
acknowledgements, comments) directly on the graph, as annotations:

![Display events on the graph](../../assets/alerts/resources-status/resources-status-graph-display-events.gif)

To add a comment directly on the graph, left-click at the time you want to comment and select **Add a comment** in the
tooltip that appears:

![Add a comment on the graph](../../assets/alerts/resources-status/resources-status-graph-add-comment.gif)

To delete a comment, navigate to <Breadcrumb crumbs={["Monitoring", "Downtimes", "Comments"]} />.

</details>

<details>
<summary>Export the graph</summary>

Click **Export** to export a snapshot of the graph as an image. The snapshot includes the timeline events if the
**Display events** toggle is enabled. Only the selected metrics are exported.

![Export the graph](../../assets/alerts/resources-status/resources-status-graph-export-to-png.gif)

You can also export the data of the graph as a CSV file. This includes all metrics.

</details>

To display a bigger version of the graph, click **Go to performance page** in the top right corner of the graph.

![Go to performance page](../../assets/alerts/resources-status/graph-open.png)

The graph opens on the <Breadcrumb crumbs={["Monitoring", "Performances", "Graphs"]} /> page, where you can filter it more precisely.

![Performance page](../../assets/alerts/resources-status/graph-open2.png)

### Notification tab

The **Notification** tab shows whether notifications are enabled for the selected resource. The recipients of the
notifications are listed in the **Contacts** and **Contact groups** sections.

To configure the recipients, click the **gear icon** of the **Contacts** or **Contact groups** section.

![Notification tab](../../assets/alerts/resources-status/notification_tab.png)

See [Configuring notification](../managing-notifications/configuring-notification.md) for details.

## Related pages

- [Possible statuses of a resource](concepts.md)
- [Acknowledging a problem](../managing-alarms/acknowledge.md)
- [Planning downtimes](../managing-alarms/downtimes.md)
- [Event Logs](event-log.md)
