---
id: rrdtool-RRDTool
title: RRDTool
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Parameters", "RRDTool"]} />

RRDTool is used to store performance data in RRD files and to draw the performance graphs. This page defines where the
RRDTool binary is located.

![RRDTool options](../../assets/administration/rrdtool/rrdtool-options-form.png)

- <ImageCounter num={1} disableMargin /> **Directory + RRDTOOL Binary**: path to the RRDTool binary.
- <ImageCounter num={2} disableMargin /> **RRDTool Version**: the version of RRDTool detected on the server (read-only).

Click **Save** to apply your changes.

:::info

The storage folders and the retention of the RRD files are defined in [Performance Data Management](./performance-Management.md).

:::
