---
id: monitoring-Monitoring
title: Monitoring
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Parameters", "Monitoring"]} />

The **Monitoring** page contains general options of the monitoring engine and of the real-time monitoring interface,
such as the plugins directory, the mailer binary and the default options proposed when users acknowledge a problem or
schedule a downtime.

![Monitoring options](../../assets/administration/monitoring/monitoring-options-form.png)

## Monitoring engine

- <ImageCounter num={1} disableMargin /> **Interval Length**: the time unit, in seconds, used to schedule checks and
  notifications (by default `60`: an interval of `5` in a host or service means 5 minutes).
- <ImageCounter num={2} disableMargin /> **Plugins Directory**: the directory where the monitoring plugins are stored
  (by default `/usr/lib64/nagios/plugins/`).

:::warning

Changing the **Interval Length** changes the meaning of all check and notification intervals of your configuration.
Keep the default value unless you know exactly why you need another one.

:::

## Mailer path

- <ImageCounter num={3} disableMargin /> **Directory + Mailer Binary**: path to the executable used to send emails
  (by default `/bin/mail`).

## Tactical overview

- <ImageCounter num={4} disableMargin /> **Maximum number of hosts to show**,
  <ImageCounter num={5} disableMargin /> **Maximum number of services to show** and
  <ImageCounter num={6} disableMargin /> **Page refresh interval**: deprecated fields, kept for compatibility.

## Default acknowledgement settings

These boxes define which options are checked by default when a user
[acknowledges](../../events-alerts/managing-alarms/acknowledge.md) a problem:

- <ImageCounter num={7} disableMargin /> **Sticky**: the acknowledgement stays until the resource returns to an OK/UP status.
- <ImageCounter num={8} disableMargin /> **Notify**: a notification is sent to the contacts of the resource.
- <ImageCounter num={9} disableMargin /> **Persistent**: the acknowledgement is kept after a restart of the monitoring engine.
- <ImageCounter num={10} disableMargin /> **Acknowledge services attached to hosts**: when a host is acknowledged, its services are acknowledged too.
- <ImageCounter num={11} disableMargin /> **Force Active Checks**: forces an active check of the resource when it is acknowledged.

## Default downtime settings

These options are used by default when a user [schedules a downtime](../../events-alerts/managing-alarms/downtimes.md):

- <ImageCounter num={12} disableMargin /> **Fixed**: the downtime starts and ends exactly at the specified times. If
  unchecked, the downtime is flexible and lasts for the specified **Duration**.
- <ImageCounter num={13} disableMargin /> **Set downtimes on services attached to hosts**: when a downtime is set on a
  host, it is also set on its services.
- <ImageCounter num={14} disableMargin /> **Duration**: default duration of a downtime, with its unit (seconds, minutes, hours or days).

Click **Save** to apply your changes.
