---
id: escalation
title: Escalation
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

Notification escalations notify additional (or different) contacts when a problem lasts too long, or change the way
they are notified (for example SMS instead of email). They are typically used when several support levels exist: the
level 1 team is notified first and, if the problem is not solved after a certain number of notifications, the level 2
team is alerted, and so on.

## Definition

When an alert is triggered, a notification is sent to one or more contacts (or contact groups). If the problem
persists, further notifications are sent at regular intervals (the **Notification Interval**).

An escalation defines which contact groups are notified from the *n*-th to the *m*-th notification. Escalations can be
applied to hosts, host groups, services, service groups and meta-services. While an escalation is active for an
object, it **overrides** the normal notification configuration of this object.

**Example**: service A notifies contact group "Level 1" every 5 minutes while it is Not-OK. With an escalation starting
at the 3rd notification, contact group "Level 2" is notified if the service is still Not-OK after the second
notification, and so on.

Escalations allow you to:

- notify different contacts depending on the number of notifications already sent,
- change the notification command (and therefore the channel) over time.

## How escalations work

1. A service (or host) is checked at regular intervals according to its check period.
2. When a problem occurs (Not-OK status), the service goes into a SOFT state.
3. Once **Max Check Attempts** is reached and the problem persists, the state changes from SOFT to HARD. The monitoring
   engine starts counting the notifications sent for this problem.

At each notification and until the service (or host) recovers, the monitoring engine:

1. checks whether an escalation is defined for the object and the **current notification number**,
2. if **no** escalation matches, sends the notification according to the normal notification configuration of the
   object,
3. if an escalation matches, uses the configuration of the escalation (contact groups, interval) to select the
   contacts to be notified. The notification itself is processed like a normal notification.

## Configure an escalation

Navigate to <Breadcrumb crumbs={["Configuration", "Notifications", "Escalations"]} /> and click **Add**.

### Informations tab

![Escalation form](../../assets/managing-notifications/escalation-form.png)

- <ImageCounter num={1} disableMargin /> **Escalation Name**: name of the escalation (mandatory).
- <ImageCounter num={2} disableMargin /> **Alias**: description of the escalation.
- <ImageCounter num={3} disableMargin /> **First Notification**: number of the notification from which the contact groups of this escalation are notified.
- <ImageCounter num={4} disableMargin /> **Last Notification**: number of the last notification sent to the contact groups of this escalation. Use `0` if this is the last level of escalation: the contact groups are then notified until the problem is solved.
- <ImageCounter num={5} disableMargin /> **Notification Interval**: interval between notifications while this escalation is active (in units of 60 seconds).
- <ImageCounter num={6} disableMargin /> **Escalation Period**: the time period during which the escalation is valid.
- <ImageCounter num={7} disableMargin /> **Hosts Escalation Options**: the host statuses for which the escalation is used (**Down**, **Unreachable**, **Recovery**).
- <ImageCounter num={8} disableMargin /> **Services Escalation Options**: the service statuses for which the escalation is used (**Warning**, **Unknown**, **Critical**, **Recovery**).
- <ImageCounter num={9} disableMargin /> **Linked Contact Groups**: the contact groups notified when the escalation is triggered (mandatory).
- <ImageCounter num={10} disableMargin /> **Comments**: an optional comment.
- <ImageCounter num={11} disableMargin /> **Impacted Resources** tab: the objects the escalation applies to (see below).

### Impacted Resources tab

Use the **Impacted Resources** tab to select the objects the escalation applies to.

![Escalation impacted resources](../../assets/managing-notifications/escalation-impacted-resources-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Hosts**: the hosts concerned. Check **Host inheritance to services** to apply the escalation to the services of these hosts as well.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Services by Host**: individual services concerned.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Host Group**: the host groups concerned. Check **Hostgroup inheritance to services** to apply the escalation to the services of the hosts of these groups as well.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Service Group**: the service groups concerned.
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Meta Service**: the meta-services concerned.

Click **Save**.

:::tip[Build escalation levels]

Create one escalation per support level, with consecutive notification ranges. For example: level 2 from notification
3 to 5, level 3 from notification 6 with **Last Notification** set to `0`. The contacts configured on the object itself
remain responsible for notifications 1 and 2.

:::

:::warning[Export the configuration]

Escalations only take effect after you [export the configuration](../../monitoring-resources/export-configuration.mdx)
of the pollers concerned.

:::

## Related pages

- [How notifications work](./how-notifications-works.md)
- [Configuring notification](./configuring-notification.md)
