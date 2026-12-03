---
id: acknowledge
title: Acknowledging a problem
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

Acknowledging a problem tells your team (and the monitoring engine) that an incident on a host or service has been
seen and is being handled. While a problem is acknowledged, no further notifications are sent for it, and it
disappears from the list of unhandled problems.

## Concept

When a host or service enters a confirmed (HARD) Not-OK status, the notification process starts and the configured
contacts are notified. If the problem persists, further notifications may follow, depending on the configuration
(notification interval, [escalations](../managing-notifications/escalation.md), etc.).

Acknowledging the incident stops this notification process until the host or service returns to its normal status
(UP or OK).

**Example**: a service checks the health of the disks of a disk array. A disk fails and a notification is sent. A
monitoring operator acknowledges the service and adds a comment saying that a technician is replacing the disk. No
more notifications are sent. Once the disk has been replaced, the service returns to OK and the acknowledgement is
removed automatically.

:::note

An acknowledgement only states that a user has taken the incident into account: it does **not** resolve the incident.
The resource is only back to normal when its check returns an OK (or UP) status again.

:::

When a resource is acknowledged:

- it is no longer displayed by the **Unhandled alerts** filter of the [Resources Status](../viewing-events/resources-status.md) page,
- [notifications](../managing-notifications/how-notifications-works.md) for this resource are stopped,
- its line is highlighted in yellow in the Resources Status page.

Only resources in a Not-OK status (DOWN, UNREACHABLE, WARNING, CRITICAL, UNKNOWN) can be acknowledged, and a resource
that is already acknowledged cannot be acknowledged a second time.

## Acknowledge from the Resources Status page

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Resources Status"]} />.
2. Use one of the following methods:
    - Select one or more resources using the checkboxes, then click the **Acknowledge** button above the list of resources.

        ![Acknowledge selected resources](../../assets/managing-alarms/acknowledge.gif)

    - Hover over the resource you want to acknowledge, then click the **Acknowledge** icon that appears on the line.

        ![Acknowledge a single resource](../../assets/managing-alarms/acknowledge_2.gif)

3. The acknowledgement window opens. Fill in the fields and confirm with **Acknowledge**.

{/* TODO-SCREENSHOT: assets/managing-alarms/acknowledge-dialog.png — Acknowledge dialog of the Resources Status page opened on a host in DOWN status (needs live status data); markers: 1=Comment, 2=Notify, 3=Sticky, 4=Persistent, 5=Acknowledge services attached to host, 6=Acknowledge button */}
![Acknowledge window](../../assets/managing-alarms/acknowledge_popup.png)

- <ImageCounter num={1} disableMargin /> **Comment**: the reason for the acknowledgement (for example "Disk replacement in progress, ticket #1234"). This field is mandatory.
- <ImageCounter num={2} disableMargin /> **Notify**: sends a notification to the contacts linked to the resource to inform them that the incident has been acknowledged. The contact only receives it if the *Acknowledgement* notification type is enabled in its notification options.
- <ImageCounter num={3} disableMargin /> **Sticky**: the acknowledgement is kept when the resource changes from one Not-OK status to another (for example from DOWN to UNREACHABLE, or from WARNING to CRITICAL). If unchecked, any status change removes the acknowledgement and notifications resume.
- <ImageCounter num={4} disableMargin /> **Persistent**: the acknowledgement is kept even if the monitoring engine is restarted. If unchecked, a restart removes the acknowledgement and notifications resume.
- <ImageCounter num={5} disableMargin /> **Acknowledge services attached to host**: only visible when acknowledging a host. All services of the host are acknowledged as well.
- <ImageCounter num={6} disableMargin /> **Acknowledge**: confirms the acknowledgement.

:::tip[Write useful comments]

The comment is visible to all users in the resource details and in the **Timeline**. Mention who is working on the
problem and, if available, the ticket number of your service management tool.

:::

## Remove an acknowledgement (disacknowledge)

To cancel an acknowledgement, so that the resource appears again among the unhandled problems and its notifications
resume:

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Resources Status"]} />.
2. Select the acknowledged resources.
3. Click the **More actions** button (three dots) above the list and select **Disacknowledge**.

![More actions menu](../../assets/alerts/resources-status/resources-status-more-actions-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Disacknowledge**: removes the acknowledgement from the selected resources.

<details>
<summary>Acknowledge from the deprecated Status Details pages</summary>

The deprecated monitoring pages are only available if **Use deprecated monitoring pages** is enabled in your user
preferences (see [Events consoles](../viewing-events/event-console.md)).

**From the host or service list**

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (or **Services**).
2. Select the object(s) you want to acknowledge.
3. In the **More actions...** menu, click **Hosts: Acknowledge** or **Services: Acknowledge**.

The following window appears:

![Acknowledge window of the deprecated pages](../../assets/managing-alarms/set_acknowledge.png)

- **Sticky**, **Notify**, **Persistent** and **Comment**: same meaning as described above.
- **Acknowledge services attached to hosts**: all services linked to the host are acknowledged as well (only visible when acknowledging a host).
- **Force active checks**: sends a command to the monitoring engine to re-check the resource as soon as possible.

**From the detail page of an object**

On the detail page of a host or service, click the icon next to the **Acknowledged** field in the **Options** frame.
The same window as above opens.

**Disacknowledge**

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (or **Services**).
2. Select the objects you want to disacknowledge.
3. In the **More actions...** menu, click **Hosts: Disacknowledge** or **Services: Disacknowledge**.

</details>

## Related pages

- [Planning downtimes](./downtimes.md)
- [Resources Status page](../viewing-events/resources-status.md)
- [How notifications work](../managing-notifications/how-notifications-works.md)
