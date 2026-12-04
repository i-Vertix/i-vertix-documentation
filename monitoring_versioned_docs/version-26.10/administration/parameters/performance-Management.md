---
id: performance-Management
title: Performance Data Management
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Parameters", "Options"]} />

The **Options** page (**Performance Data Management**) defines where performance data is stored and how long the
different kinds of data are kept in the databases. Setting retention durations limits the size of the databases.

![Performance data management](../../assets/administration/data-management/performance-options-form.png)

## Storage folders

These folders store the RRD files used to draw the performance graphs of the metrics, the status graphs of services
and the statistics graphs of the monitoring engines.

- <ImageCounter num={1} disableMargin /> **Path to RRDTool Database For Metrics**: by default `/var/lib/centreon/metrics/`.
- <ImageCounter num={2} disableMargin /> **Path to RRDTool Database For Status**: by default `/var/lib/centreon/status/`.
- <ImageCounter num={3} disableMargin /> **Path to RRDTool Database For Monitoring Engine Statistics**: by default `/var/lib/centreon/nagios-perf/`.

:::warning

These values were set during the installation process. Changing them is not recommended.

:::

## Retention durations

- <ImageCounter num={4} disableMargin /> **Retention duration for reporting data (Dashboard)**: availability reporting data.
- <ImageCounter num={5} disableMargin /> **Retention duration for logs**: event logs of the monitoring engines.
- <ImageCounter num={6} disableMargin /> **Retention duration for performance data in MySQL database**: performance data stored in the database.
- <ImageCounter num={7} disableMargin /> **Retention duration for performance data in RRDTool databases**: performance data of the graphs (RRD files).
- <ImageCounter num={8} disableMargin /> **Retention duration for downtimes**: downtime data.
- <ImageCounter num={9} disableMargin /> **Retention duration for comments**: comment data.

All durations are expressed in days.

:::info

If you change the retention duration of the RRDTool databases, the new value is only used for newly added services.

:::

## Partitioning retention options

Large tables of the `centreon_storage` database are partitioned by day (see [Database partitioning](../platform-status/databases-DB.md)).

- <ImageCounter num={10} disableMargin /> **Retention duration for partitioning**: how many days of partitions are kept.
- <ImageCounter num={11} disableMargin /> **Forward provisioning**: how many partitions are created in advance, in days.
- <ImageCounter num={12} disableMargin /> **Backup directory for partitioning**: directory used to back up partitions
  (by default `/var/cache/centreon/backup`).

## Audit log activation

- <ImageCounter num={13} disableMargin /> **Enable/Disable audit logs**: enables the logging of configuration changes
  made by users (see [Logging configuration changes](../log-Log.mdx)).
- <ImageCounter num={14} disableMargin /> **Retention duration for audit logs**: how many days audit logs are kept.

Click **Save** to apply your changes.
