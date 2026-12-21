---
id: bi-overview
title: Introduction
---

The i-Vertix IT Monitoring Business Intelligence module (also known as *i-Vertix Business Intelligence* or *i-Vertix BI*
for short) brings powerful reporting capabilities to the monitoring solution. It is designed to help business users make
critical decisions and to facilitate the management of an IT environment: i-Vertix BI analyzes the events and performance
counters collected by the monitoring and gives you full visibility of your infrastructure and application activity
through scheduled, ready-to-share reports.

:::info

i-Vertix IT Monitoring Business Intelligence is an additional add-on. Contact the
[i-Vertix Sales Team](mailto:sales@i-vertix.com) for further information.

:::

## Report categories

i-Vertix BI offers a comprehensive suite of advanced reports that cover:

| Category                         | Purpose                                                          |
| -------------------------------- | ---------------------------------------------------------------- |
| **Availability & Events**        | Track and report on system availability and significant events   |
| **Service Level Agreement (SLA)**| Monitor compliance with service level agreements                 |
| **Performance**                  | Analyze system performance metrics                               |
| **Capacity**                     | Assess the capacity and utilization of IT resources              |
| **Network**                      | Monitor and report on network performance and issues             |
| **Virtualization**               | Track virtual environments and resource allocation               |
| **Storage**                      | Manage and optimize storage resources                            |
| **Green IT**                     | Report on energy consumption and sustainability initiatives      |
| **Capacity Planning**            | Forecast future resource needs and plan accordingly              |
| **Predictive Trending**          | Analyze trends to predict future performance and issues          |

The available reports are delivered as *report templates* through the [Report Store](./bi-report-store.mdx).

## Key features

- **Report Store**: install and update report templates with one click, like plugin packs in the Plugin Store.
- **Automated report scheduling and delivery**: generate reports daily, weekly, monthly or on a custom schedule and send
  them automatically by email.
- **Data warehouse**: consolidate and analyze large volumes of monitoring data efficiently, with configurable retention.
- **Custom branding**: personalize reports with your own logos and themes to maintain your corporate branding.
- **Multiple output formats**: generate reports as PDF, Excel, Word, PowerPoint and HTML5, to meet different presentation needs.
- **Report history**: access and review previously generated reports for trend analysis and compliance checks.
- **MSP ready**: access groups on report jobs and logos let Managed Service Providers deliver dedicated reports
  to each of their customers.
- **Third-party BI tool integration**: integrate with other Business Intelligence tools for a more comprehensive data
  analysis and reporting ecosystem.

## Main components

The i-Vertix BI solution consists of two main components:

1. **i-Vertix BI monitoring module**: installed on the monitoring central server. It is used to configure the BI system,
   to manage and schedule report jobs, to install report templates and to access the generated reports.
2. **i-Vertix BI instance**: a separate server running in parallel with the monitoring server. It holds the
   **data warehouse** and provides the **reporting engine** and the **i-Vertix BI REST API** used by the monitoring module.

## How it works

1. **Data collection**: the monitoring stores the results of all checks (status events and performance data) in the
   monitoring database, as usual.
2. **ETL job**: once a day, the ETL job (*Extract, Transform, Load*) on the i-Vertix BI instance reads the data of the
   previous day from the monitoring database, aggregates it (hourly, daily, monthly) and loads it into the data warehouse.
   You define which time periods, pollers and host groups are taken into account in the
   [BI settings](./bi-settings.mdx#filter).
3. **Report jobs**: a report job combines a report template with parameters (for example the host groups to include),
   a schedule and receivers. See [Report jobs](./bi-job.mdx).
4. **Report generation**: at the scheduled time (or when executed manually), the reporting engine builds the report from the
   data warehouse in all selected output formats.
5. **Delivery**: the reports are available for download in the monitoring interface and are sent to the configured
   receivers by email. See [Accessing reports](./bi-viewing-reports.mdx).

:::note

Reports are built from the data warehouse, not from the live monitoring data. Data of the current day is only available
in reports after the next ETL job has run.

:::

## Getting started

Follow these pages in order to set up i-Vertix BI:

1. [Requirements](./bi-requirements.md): size the i-Vertix BI instance.
2. [Setup](./bi-setup.mdx): prepare the BI instance and connect it to the monitoring.
3. [Install report templates](./bi-report-store.mdx): install the reports you need from the Report Store.
4. [Report jobs](./bi-job.mdx): create and schedule your first report job.
5. [Accessing reports](./bi-viewing-reports.mdx): download generated reports and check their history.

The [Advanced settings](./bi-settings.mdx) and [Troubleshooting & FAQ](./bi-troubleshooting.mdx) pages help you to
operate the system.
