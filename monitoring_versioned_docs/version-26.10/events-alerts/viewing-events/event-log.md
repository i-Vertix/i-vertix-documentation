---
id: event-log
title: Event Logs
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Monitoring", "Event Logs", "Event Logs"]} />

The event logs record everything the monitoring engine reports about your resources. Use them to:

- view the status and state changes of the monitored hosts and services over time,
- see which notifications were sent, and to whom,
- analyze what happened during an incident, after the fact.

## Filter the event logs

The filter area at the top of the page defines which events are displayed.

![Event logs filters](../../assets/alerts/event-log/event-logs-filters.png)

- <ImageCounter num={1} disableMargin /> **Host Groups**: display the events of the hosts belonging to the selected host groups.
- <ImageCounter num={2} disableMargin /> **Service Groups**: display the events of the services belonging to the selected service groups.
- <ImageCounter num={3} disableMargin /> **Hosts**: display the events of the selected hosts.
- <ImageCounter num={4} disableMargin /> **Services**: display the events of the selected services.
- <ImageCounter num={5} disableMargin /> **Message Type**: the types of events to display:
    - **Alerts**: status changes of hosts and services,
    - **Hard Only**: only status changes in HARD state (confirmed problems, see [Status types](concepts.md#status-types)),
    - **Notifications**: notifications sent to contacts.
- <ImageCounter num={6} disableMargin /> **Status**: the host statuses (**Up**, **Down**, **Unreachable**) and service statuses (**Ok**, **Warning**, **Critical**, **Unknown**) to display.
- <ImageCounter num={7} disableMargin /> **Output**: display only events whose output contains the entered text.
- <ImageCounter num={8} disableMargin /> **From**: start date and time of the period to display.
- <ImageCounter num={9} disableMargin /> **To**: end date and time of the period to display.
- <ImageCounter num={10} disableMargin /> **Log Period**: select a predefined period (for example the last 24 hours) instead of entering dates.
- <ImageCounter num={11} disableMargin /> **Apply period**: applies the selected period.

:::tip

To quickly display the logs of a single resource, open its details panel on the [Resources Status](resources-status.md)
page and use the logs shortcut: the Event Logs page opens pre-filtered for this resource.

:::

## Export the event logs

You can export the displayed events in CSV or XML format using the export buttons located above the list, on the right:

{/* TODO-SCREENSHOT: assets/alerts/event-log/event-logs-list.png — Event Logs page with a list of events (needs live status/log data) showing the result list and the export buttons above it; markers: 1=CSV export, 2=XML export ; marker color #1F5FA8 (blue) */}
![Event logs export buttons](../../assets/alerts/event-log/event_logs_export.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **CSV**: exports the displayed events as a CSV file.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **XML**: exports the displayed events as an XML file.

## Related pages

- [Resources Status page](resources-status.md)
- [Possible statuses of a resource](concepts.md)
