---
id: concepts
title: Possible statuses of a resource
---

import Breadcrumb from "../../../../src/components/Breadcrumb";

Every monitored resource has a **status**: it shows the availability of a host, and the availability or performance
of a service. Each status has a precise meaning. In addition, a resource can be in a particular **state**
(acknowledged, in downtime, flapping) and its status has a **type** (SOFT or HARD).

- The statuses and states of resources are displayed on the <Breadcrumb crumbs={["Monitoring", "Resources Status"]} /> page (see [Resources Status page](resources-status.md)). You can filter this page according to statuses, states and status types.
- Some statuses are determined according to user-defined thresholds (for example the warning and critical thresholds of a service).

## Statuses

### Host status

The table below summarizes all the possible statuses for a host.

| Status                                             | Description                                                                                   |
|----------------------------------------------------|-----------------------------------------------------------------------------------------------|
| <span style={{color:'#88b917'}}>UP</span>          | The host is available and reachable                                                           |
| <span style={{color:'#e00b3d'}}>DOWN</span>        | The host is unavailable                                                                       |
| <span style={{color:'#818185'}}>UNREACHABLE</span> | The host is unreachable: it [depends](../../events-alerts/managing-notifications/dependencies.md) on a host whose status is **DOWN**  |
| <span style={{color:'#2ad1d4'}}>PENDING</span>     | The host has just been created and has not been checked yet by the monitoring engine          |

### Service status

The table below summarizes all the possible statuses for a service.

| Status                                          | Description                                                               |
|-------------------------------------------------|---------------------------------------------------------------------------|
| <span style={{color:'#88b917'}}>OK</span>       | The service presents no problem                                           |
| <span style={{color:'#ff9a13'}}>WARNING</span>  | The service has reached the warning threshold                             |
| <span style={{color:'#e00b3d'}}>CRITICAL</span> | The service has reached the critical threshold                            |
| <span style={{color:'#bcbdc0'}}>UNKNOWN</span>  | The status of the service cannot be checked (e.g.: SNMP agent down, etc.) |
| <span style={{color:'#2ad1d4'}}>PENDING</span>  | The service has just been created and has not been checked yet by the monitoring engine |

## States

In addition to their status, resources can be in several states:

* [Acknowledged](../../events-alerts/managing-alarms/acknowledge.md): the incident on the service or host has been taken into account by a user. Acknowledged resources have a yellow background.
* [In downtime](../../events-alerts/managing-alarms/downtimes.md): notifications are temporarily stopped. A downtime can be [planned in advance](../../events-alerts/managing-alarms/downtimes.md#recurrent-downtimes) to avoid receiving alerts during maintenance periods, or be set following an incident. Resources in downtime have a purple background.
* [Flapping](../../events-alerts/managing-notifications/flapping.md): indicates that the status change percentage of
  the resource is very high. This percentage is calculated by the monitoring engine. Flapping resources have the
  following icon in their **Details** panel: ![Flapping icon](../../assets/alerts/concepts/flapping_icon.png)

## Status types

The status of a resource can have one of these 2 types:

* **SOFT**: an incident has just been detected and still has to be confirmed.
* **HARD**: the status of the incident is confirmed. Once the status is confirmed, the [notification process](../managing-notifications/how-notifications-works.md) starts (sending of an email, SMS, etc.).

You can filter the view on the [Resources Status](resources-status.md) page according to the status type.

### Explanation

An incident (Not-OK status) is confirmed as soon as the configured number of check attempts has been reached. The
configuration of a resource (host or service) defines a normal check interval, a number of attempts needed to confirm
a Not-OK status (**Max Check Attempts**), and a retry check interval used while the problem is not yet confirmed. As
soon as the first incident is detected, the status type is SOFT until the problem is confirmed and becomes HARD, which
triggers the notification process. See [Configuring notification](../managing-notifications/configuring-notification.md#step-1-scheduling-options)
for where these settings are configured.

**Example**: a service has the following check settings:

* Max check attempts: 3
* Normal check interval: 5 minutes
* Retry check interval: 1 minute

Consider the following scenario:

![SOFT and HARD states](../../assets/alerts/concepts/soft_hard_states.png)

| Time | Check attempt | Status   | Status type | State change | Note                                                                                                                                                                                                          |
|------|---------------|----------|-------|--------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| t+0  | 1/3           | OK       | HARD  | No           | Initial state of the service                                                                                                                                                                                  |
| t+5  | 1/3           | CRITICAL | SOFT  | Yes          | First detection of a non-OK state. Event handlers execute.                                                                                                                                                    |
| t+6  | 2/3           | WARNING  | SOFT  | Yes          | Service continues to be in a non-OK state. Event handlers execute.                                                                                                                                            |
| t+7  | 3/3           | CRITICAL | HARD  | Yes          | Max check attempts has been reached, so service goes into a HARD state. Event handlers execute and a problem notification is sent out. Check # is reset to 1 immediately after this happens.                  |
| t+12 | 3/3           | WARNING  | HARD  | Yes          | Service changes to a HARD WARNING state. Event handlers execute and a problem notification is sent out.                                                                                                       |
| t+17 | 3/3           | WARNING  | HARD  | No           | Service stabilizes in a HARD problem state. Depending on what the notification interval for the service is, another notification might be sent out.                                                           |
| t+22 | 1/3           | OK       | HARD  | Yes          | Service experiences a HARD recovery. Event handlers execute and a recovery notification is sent out.                                                                                                          |
| t+27 | 1/3           | OK       | HARD  | No           | Service is still OK.                                                                                                                                                                                          |
| t+32 | 1/3           | UNKNOWN  | SOFT  | Yes          | Service is detected as changing to a SOFT non-OK state. Event handlers execute.                                                                                                                               |
| t+33 | 2/3           | OK       | SOFT  | Yes          | Service experiences a SOFT recovery. Event handlers execute, but notifications are not sent, as this wasn't a "real" problem. State type is set HARD and check # is reset to 1 immediately after this happens. |
| t+34 | 1/3           | OK       | HARD  | No           | Service stabilizes in an OK state. |
