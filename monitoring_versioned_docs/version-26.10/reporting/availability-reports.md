---
id: availability-reports
title: Availability reports
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

Availability reports show how much time hosts and services spent in each status (UP, DOWN, OK, WARNING, CRITICAL, ...)
during a selected period. Use them to check service levels, to find resources with recurring problems, or to export
availability figures as CSV for further processing.

Availability reports are built from the status history of the monitoring engine and are available directly in the
monitoring interface, without additional modules. For advanced, scheduled reports (PDF, Excel, ...), see
[i-Vertix Business Intelligence](./business-intelligence/bi-overview.md).

The following reports are available under <Breadcrumb crumbs={["Reporting", "Availability"]} />:

| Report         | Menu                                                                 | Shows                                                         |
| -------------- | -------------------------------------------------------------------- | ------------------------------------------------------------- |
| Hosts          | <Breadcrumb crumbs={["Reporting", "Availability", "Hosts"]} />          | Availability of one host and of all its services              |
| Services       | <Breadcrumb crumbs={["Reporting", "Availability", "Services"]} />       | Availability of one service                                   |
| Host Groups    | <Breadcrumb crumbs={["Reporting", "Availability", "Host Groups"]} />    | Availability of a host group and of each of its hosts         |
| Service Groups | <Breadcrumb crumbs={["Reporting", "Availability", "Service Groups"]} /> | Availability of a service group and of each of its services   |

## Select the object and the reporting period

All availability reports share the same selection bar. The example below shows the host report:

![Availability report selection bar](../assets/reporting/availability-host-filters-annotated.png)

1. <ImageCounter num={1} disableMargin /> Select the object to report on (**Host**, **Host Group** or **Service Group**,
   depending on the report).
2. Choose the reporting period:
   - <ImageCounter num={2} disableMargin /> **Reporting Period**: select a predefined period: **Yesterday**, **This Week**,
     **Last 7 Days**, **This Month**, **Last 30 Days**, **Last Month**, **This Year** or **Last Year**.
   - <ImageCounter num={3} disableMargin /> **From** ... **to**: alternatively, select the custom option and enter a
     start and end date.
3. <ImageCounter num={4} disableMargin /> Click **Apply period** to calculate the report.
4. <ImageCounter num={5} disableMargin /> Click the **Export CSV** icon to download the report data as a CSV file.

## Host report

Navigate to <Breadcrumb crumbs={["Reporting", "Availability", "Hosts"]} /> and select a host from the **Host** list in the upper left.

![Host availability report](../assets/reporting/host_availability_example1-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> The selected **reporting period**.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> The **Host state** table shows, for each status (**UP**, **DOWN**, **UNREACHABLE**,
  **SCHEDULED DOWNTIME**, **UNDETERMINED**), the **Duration**, the share of the **Total Time**, the **Mean Time** and the
  number of **Alerts**. The pie chart on the left visualizes the same distribution.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> The **State Breakdowns For Host Services** table shows the availability of each
  service of the host (OK, Warning, Critical, Unknown, Scheduled downtime, Undetermined), in percent and number of alerts,
  with the average of all services on the last line.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> The **timeline** gives a quick and intuitive overview of the status of the host over time.

:::note

**UNDETERMINED** is the time for which no status information is available, for example because the host was not yet
monitored or the monitoring engine was not running.

:::

### Timeline

![Host timeline](../assets/reporting/host_timeline.png)

Click on a day in the timeline to display the details for that day:

![Host timeline tooltip](../assets/reporting/host_tooltip.png)

## Service report

Click the name of a service in the **State Breakdowns For Host Services** table of a host report (or in a service group
report) to open the availability report of this service. The report is displayed under
<Breadcrumb crumbs={["Reporting", "Availability", "Services"]} /> and shows the **Service state** table (**OK**, **Warning**,
**Critical**, **Unknown**, **Scheduled downtime**, **Undetermined**) and the timeline of the service. Use the **Service**
list to switch to another service of the same host.

## Host group and service group reports

- <Breadcrumb crumbs={["Reporting", "Availability", "Host Groups"]} />: select a **Host Group** to display the
  **Hosts group state** table (status distribution of all hosts of the group) and the state breakdown of each host.
- <Breadcrumb crumbs={["Reporting", "Availability", "Service Groups"]} />: select a **Service Group** to display the
  status distribution of all services of the group and the state breakdown of each service.

## Export the report as CSV

The **Export CSV** icon in the upper right corner exports the data of the current report as a CSV file.

![CSV export icon](../assets/reporting/host_csv_icon.png)

:::tip

Use the CSV export to process availability figures in a spreadsheet or to attach them to a monthly report.
For automated, scheduled reports, use [i-Vertix Business Intelligence](./business-intelligence/bi-overview.md).

:::
