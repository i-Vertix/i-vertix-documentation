---
id: timeperiods
title: Time periods
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Users", "Time Periods"]} />

A time period defines time ranges for each day of the week, plus optional exceptions (holidays, special days, ...).
Time periods define **when** the monitoring engine acts. They are used for:

- the execution of checks (**Check Period** of hosts, services and their templates);
- the sending of notifications (**Notification Period** of hosts, services, templates and contacts, and
  **Escalation Period** of [escalations](../../events-alerts/managing-notifications/escalation.md)).

The following time periods exist by default: `24x7` (always), `none` (never), `workhours` and `nonworkhours`.

## Create a time period

1. Navigate to <Breadcrumb crumbs={["Configuration", "Users", "Time Periods"]} /> and click **Add** (or click an
   existing time period to modify it).
2. Fill in the **General Information** tab.
3. If needed, add exceptions on the **Time Range Exceptions** tab.
4. Click **Save**.
5. [Export the configuration](../export-configuration.mdx).

### General Information tab

![Time period - general information](../../assets/monitoring-resources/timeperiods/timeperiod-form-general.png)

- <ImageCounter num={1} disableMargin /> **Time Period Name** and <ImageCounter num={2} disableMargin /> **Alias**: the
  name and the description of the time period.
- **Basic Settings**: for each day of the week, the time ranges during which the time period is active, using the
  [syntax described below](#syntax-of-a-time-range). These definitions apply every week.
  - <ImageCounter num={3} disableMargin /> a day left empty is **not** part of the time period: no checks or
    notifications happen on that day for the objects using this period.
  - <ImageCounter num={4} disableMargin /> for example `09:00-17:00` on working days.
- <ImageCounter num={5} disableMargin /> **Timeperiod templates**: other time periods whose definitions are included
  in this one.

### Time Range Exceptions tab

Exceptions add specific days to the time period. The ranges defined here **override** the regular days of the
**Basic Settings**.

![Time period - exceptions](../../assets/monitoring-resources/timeperiods/timeperiod-form-exceptions-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **+ Add new entry**: adds an exception.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Days**: the day(s) concerned (see the [examples](#exception-examples)).
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Time Range**: the time ranges for these days.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> removes the exception.

:::info

Use the time range `00:00-00:00` to exclude whole days from the time period.

:::

For example, to define a time period covering the times when the offices are closed, you need:

- 18:00 to 07:59 on weekdays and round the clock at weekends, in the **Basic Settings**;
- national holidays and exceptional closure days, as **exceptions**.

## Syntax of a time range

- `:` separates hours from minutes: `HH:MM`.
- `-` defines a continuous range between two times.
- `,` separates two ranges.

| Time range | Meaning |
| --- | --- |
| `00:00-24:00` | All day (apply it to every day for 24 hours a day, 7 days a week) |
| `08:00-12:00,14:00-18:45` | From 08:00 to 12:00 and from 14:00 to 18:45 |
| *(empty)* | Never on this day |

### Exception examples

| Day(s) | Time range | Meaning |
| --- | --- | --- |
| `january 1` | `00:00-24:00` | All day on January 1st, every year |
| `2014-02-10` | `00:00-24:00` | All day on February 10, 2014 |
| `july 1 - august 1` | `00:00-24:00` | All day, every day from July 1 to August 1, every year |
| `november 30` | `08:00-19:00` | From 08:00 to 19:00 every November 30 |
| `day 1 - 20` | `00:00-24:00` | All day from the 1st to the 20th of every month |
| `saturday -1` | `08:00-12:00,14:00-18:45` | The last Saturday of every month, during opening hours |
| `monday -2` | `00:00-24:00` | All day on the second to last Monday of every month |
| `june 6 - june 21` | `00:00-00:00` | Never, every day from June 6 to June 21 |
| `june 12` | `00:00-08:00,18:00-24:00` | Every June 12, except between 08:00 and 18:00 |

:::note

Time periods are evaluated in the timezone of the host (see the **Timezone** field of the
[host form](../monitoring-hosts/create-host-manually.md#host-basic-information)).

:::
