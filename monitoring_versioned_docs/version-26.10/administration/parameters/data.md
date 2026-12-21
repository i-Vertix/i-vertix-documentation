---
id: data
title: Data
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Parameters", "Data"]} />

The **Data** page lists all graph configurations (one line per service that collects performance data). From this page
you can rebuild the RRD files of the performance graphs, for example when the RRD files are corrupted or after a
[database restore](./backup-Backup.md#restore-the-central-server). You can also delete, hide or lock graphs.

## Overview of the page

{/* TODO-SCREENSHOT: assets/administration/backup/data-page-annotated.png — Data page with several services listed (needs collected performance data); markers: 1=Hosts filter, 2=Services filter, 3=Pollers filter, 4=More actions... select, 5=Metrics column, 6=Rebuild Waiting column */}
![Data management](../../assets/administration/backup/data-management.png)

- <ImageCounter num={1} disableMargin /> **Hosts**, <ImageCounter num={2} disableMargin /> **Services** and
  <ImageCounter num={3} disableMargin /> **Pollers**: filters to find the graphs of specific resources.
- <ImageCounter num={4} disableMargin /> **More actions...**: actions applied to the selected lines (see below).
- The list shows, for each service, the **Host**, the **Service**, the number of **Metrics** and whether the graph is
  waiting to be rebuilt (<ImageCounter num={6} disableMargin /> **Rebuild Waiting**), marked for deletion (**Delete**),
  **Hidden** or **Locked**. The <ImageCounter num={5} disableMargin /> **Metrics** column shows how many metrics the
  service collects.

The **More actions...** menu offers the following actions:

| Action                                  | Description                                                    |
| --------------------------------------- | -------------------------------------------------------------- |
| Rebuild RRD Database                    | Rebuilds the RRD files of the selected services from the data stored in the database |
| Stop rebuilding RRD Databases           | Cancels a pending rebuild                                       |
| Delete graphs                           | Deletes the graphs of the selected services                     |
| Hide graphs of selected Services        | Hides the graphs of the selected services                       |
| Stop hiding graphs of selected Services | Displays the graphs again                                       |
| Lock Services                           | Locks the selected services                                     |
| Unlock Services                         | Unlocks the selected services                                   |

:::danger

**Delete graphs** deletes performance data. This cannot be undone.

:::

## Rebuild the performance graphs

Once your monitoring platform is restored and working properly, you can rebuild the RRD files to restore the
performance graphs:

1. Navigate to <Breadcrumb crumbs={["Administration", "Parameters", "Data"]} />.
2. Filter the list by host and/or service, for example on the host whose graphs you want to restore.

   ![Data filtered by host](../../assets/administration/backup/data-host-filtered.png)

3. Select the services whose graphs you want to rebuild (for example **Ping**).
4. In the **More actions...** menu, select **Rebuild RRD Database**.

![Rebuild RRD database](../../assets/administration/backup/rrd-rebuild.gif)

:::warning[Rebuilding takes time]

The rebuild runs in the background and its duration depends on the amount of data. We recommend testing with one or
two services first; if it works well, rebuild the other services.

:::

:::info

The RRD files can only be rebuilt from the performance data still stored in the database, see the retention durations
in [Performance Data Management](./performance-Management.md).

:::
