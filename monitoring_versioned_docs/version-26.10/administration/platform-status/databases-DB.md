---
id: databases-DB
title: Database partitioning
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Platform Status", "Databases"]} />

The largest tables of the `centreon_storage` database (performance data and logs) are partitioned: each partition
contains the data of one day. Partitions are created in advance and old partitions are removed according to the
retention defined in [Performance Data Management](../parameters/performance-Management.md#partitioning-retention-options).

## Monitoring of the partitioning

:::tip

The **i-Vertix Database** Plugin Pack checks that enough partitions have been created in advance. We recommend
installing and deploying it on the central server.

:::

You can also view the partitioned tables, the size of each partition and general information about the databases:
navigate to <Breadcrumb crumbs={["Administration", "Platform Status", "Databases"]} />.

![Databases](../../assets/administration/platform-status/databases-page.png)

- <ImageCounter num={1} disableMargin /> **Partitioning Properties**: select the partitioned table: `data_bin`,
  `logs`, `log_archive_host` or `log_archive_service`.
- <ImageCounter num={2} disableMargin /> The list of partitions of the selected table, with their **Partition name**,
  **Creation time**, **Number of entries**, **Data size**, **Index size** and **Total size**. The `pmax` partition
  collects data that does not fit in any other partition.
- <ImageCounter num={3} disableMargin /> **Database Engine**: the database engine and its version (for example MariaDB).
- <ImageCounter num={4} disableMargin /> **Centreon Databases Statistics**: data size, index size, number of entries
  and free space of the `centreon` and `centreon_storage` databases.

:::warning

If no partition exists for the coming days, new data ends up in the `pmax` partition. Check regularly that partitions
are created in advance (see **Forward provisioning** in
[Performance Data Management](../parameters/performance-Management.md#partitioning-retention-options)).

:::
