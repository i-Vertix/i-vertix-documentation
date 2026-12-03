---
id: how-notifications-works
title: How notifications work
---

Notifications inform the right people, through the right channel (email, SMS, chat, etc.), when a host or service
has a problem and when it recovers. This page explains when a notification is triggered; the
[Configuring notification](./configuring-notification.md) page explains how to set it up.

## From check to notification

1. The monitoring engine checks hosts and services at every check interval. For **passive** services, it waits for
   incoming results instead (SNMP traps, submitted results, etc.).
2. When a problem is detected, the host or service goes into a **SOFT** Not-OK status: the problem still has to be
   confirmed. The engine now re-checks the resource at the (usually shorter) **Retry Check Interval**.
3. If the resource is still in a Not-OK status after the number of checks defined in **Max Check Attempts**, it goes
   into a **HARD** Not-OK status: the problem is confirmed and notifications can be triggered.
4. While the problem persists, further notifications are sent according to the **Notification Interval**, and
   [escalations](./escalation.md) may notify additional contacts.
5. When the resource recovers, a **recovery** notification is sent (if the contacts are configured to receive it).

See [Possible statuses of a resource](../viewing-events/concepts.md#status-types) for a detailed example of SOFT and
HARD states.

:::note

**Max Check Attempts** only applies to Not-OK statuses. An OK (or UP) status is always HARD immediately.

:::

## Conditions for sending a notification

A notification is sent, using the configured notification command, only if **all** of the following conditions are met:

1. Notifications are enabled globally on the monitoring engine and on the host or service.
2. At least one contact (directly or through a contact group) is linked to the host or service.
3. The new status matches the **notification options** of the host or service *and* of the contact (for example
   *Critical* and *Recovery*).
4. The current time is within the **notification period** of the host or service *and* of the contact.
5. The resource is not [acknowledged](../managing-alarms/acknowledge.md), not in a
   [downtime](../managing-alarms/downtimes.md), not [flapping](./flapping.md), and not suppressed by a
   [dependency](./dependencies.md).

:::tip[Check who will be notified]

The **Notification** tab of the resource details panel on the
[Resources Status](../viewing-events/resources-status.md#notification-tab) page shows whether notifications are enabled
for a resource and lists the contacts and contact groups that will be notified.

:::

## Related pages

- [Configuring notification](./configuring-notification.md)
- [Escalation](./escalation.md)
- [Dependencies](./dependencies.md)
- [Flapping](./flapping.md)
- [Email notifications](./notification-types/notification-email.mdx)
