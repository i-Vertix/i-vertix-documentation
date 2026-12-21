---
id: bi-requirements
title: Requirements
---

Before you set up i-Vertix Business Intelligence, make sure the following requirements are met.
The i-Vertix BI system runs on its own dedicated machine and communicates with the monitoring central server
and the monitoring database.

## Checklist

- A valid **i-Vertix BI license**. Contact the [i-Vertix Sales Team](mailto:sales@i-vertix.com) for further information.
- A **virtualization environment** to run the pre-configured i-Vertix BI instance, which is delivered in OVA format
  (contact [support@i-vertix.com](mailto:support@i-vertix.com) if you need another format).
- **Hardware resources** for the i-Vertix BI instance, sized according to your monitoring system (see below).
- **Network connectivity** between the i-Vertix BI instance, the monitoring central server and the monitoring database (see below).
- **i-Vertix Store credentials** configured on the monitoring system, to install report templates from the
  [Report Store](./bi-report-store.mdx).
- **Administrator access** to the monitoring interface and **root access** to the monitoring database server, required
  during the [setup](./bi-setup.mdx).

## Dedicated i-Vertix BI machine

i-Vertix BI runs on its own instance to prevent its resource consumption from impacting the central monitoring system.
Some tasks of i-Vertix BI, in particular the daily ETL job that loads the monitoring data into the data warehouse and the
generation of reports, are very resource-intensive. Plan the hardware of the i-Vertix BI system accordingly.

The main sizing factor is the size of the monitoring system itself: how many hosts and services are monitored and how much
data is generated every day.

### Hardware requirements

The required computing resources (CPU and RAM) depend on the amount of data generated daily by the monitoring checks (services).

The required storage depends on:

- the amount of monitoring data loaded into the data warehouse,
- the number of generated reports,
- the configured [retention](./bi-settings.mdx#retention) of performance data, state event data and generated reports.

The table below helps you find the recommended hardware resources for the i-Vertix BI instance based on the number of hosts
monitored by your monitoring system.

|         | 1.000 Hosts | 2.500 Hosts | 5.000 Hosts | 10.000 Hosts |
| ------- | ----------- | ----------- | ----------- | ------------ |
| CPU     | 4 Cores     | 4 Cores     | 6 Cores     | 8 Cores      |
| RAM     | 8 GB        | 8 GB        | 12 GB       | 16 GB        |
| Storage | 250 GB      | 350 GB      | 500 GB      | 750 GB       |

:::tip

If you monitor many services per host, collect a lot of metrics, or plan long retention periods, choose the next larger
size. You can also reduce the amount of data loaded into the data warehouse by
[excluding pollers and host groups](./bi-settings.mdx#filter) that are not relevant for reporting.

:::

:::warning

Monitor the free disk space of the i-Vertix BI instance (the *i-Vertix Business Intelligence Server* plugin pack does this
for you). If the disk runs full, reports can no longer be generated.

:::

## Network requirements

<details>
<summary>Network flows</summary>

| Source                             | Destination                  | Protocol / Port   | Description                                                                         |
| ---------------------------------- | ---------------------------- | ----------------- | ----------------------------------------------------------------------------------- |
| Administrator workstation          | i-Vertix BI instance         | SSH, TCP 22       | Administration of the i-Vertix BI instance                                          |
| Monitoring central server          | i-Vertix BI instance         | HTTPS, TCP 3000   | Access to the i-Vertix BI REST API used by the monitoring module                   |
| i-Vertix BI instance               | Monitoring database server   | MySQL, TCP 3306 (default) | ETL job: reads the monitoring data using a dedicated database user          |
| Monitoring poller (central by default) | i-Vertix BI instance     | Database port of the BI instance | Monitoring of the BI database using a read-only database user      |

</details>

:::note

The i-Vertix BI instance needs to reach the monitoring database using the IP address you configure during the
[setup](./bi-setup.mdx#3rd-step-monitoring-database-connection). In a
[remote database architecture](../../installation/before-you-start/architecture.mdx#dbms), this is the IP address of the
remote database server.

:::
