---
id: configuring-notification
title: Configuring notification
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

This page walks you through the complete configuration needed for a host or service to send notifications: the check
settings that determine when a problem is confirmed, the time periods during which notifications are sent, and the
contacts (and contact groups) that receive them. Read [How notifications work](./how-notifications-works.md) first if
you are not familiar with the notification logic.

The recommended order is:

1. [Check the scheduling options](#step-1-scheduling-options) of the host or service.
2. [Create the time periods](#step-2-time-periods) used for notifications.
3. [Create contact templates](#step-3-contact-templates) holding the notification settings.
4. [Create the contacts](#step-4-contacts--users) who receive the notifications.
5. [Group the contacts](#step-5-contact-groups) into contact groups.
6. [Link the contacts or contact groups](#step-6-link-contacts-to-hosts-and-services) to the hosts and services.

:::tip[Use templates]

Most of the settings below can be defined in host, service and contact **templates**. Objects that use a template
inherit its values, so you only have to configure them once. If a field is left empty on a host or service, the value
of its parent template is used.

:::

## Step 1: Scheduling options

The scheduling options define how often a resource is checked and how many checks are needed to confirm a problem
(and therefore to trigger the first notification).

Navigate to <Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} /> (or <Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} /> for a service) and open the host or service.
The **Scheduling options** section is located at the bottom of the **Host Configuration** tab (**General Information** tab for services).

![Host scheduling options](../../assets/managing-alarms/host-scheduling-options.png)

- <ImageCounter num={1} disableMargin /> **Check Period**: the time period during which the resource is checked.
- <ImageCounter num={2} disableMargin /> **Max Check Attempts**: number of consecutive Not-OK results needed before the status becomes HARD and notifications are sent.
- <ImageCounter num={3} disableMargin /> **Normal Check Interval**: interval between two checks while the resource is OK (in units of 60 seconds).
- <ImageCounter num={4} disableMargin /> **Retry Check Interval**: interval between two checks while a Not-OK status is not yet confirmed (in units of 60 seconds).
- <ImageCounter num={5} disableMargin /> **Active Checks Enabled**: whether the monitoring engine executes the check itself.
- <ImageCounter num={6} disableMargin /> **Passive Checks Enabled**: whether the monitoring engine accepts results sent by external sources.

:::note

With **Max Check Attempts** = 3, **Normal Check Interval** = 5 and **Retry Check Interval** = 1, a problem is confirmed
(and notified) roughly 2 minutes after it was first detected.

:::

## Step 2: Time periods

Time periods define *when* something happens: when checks are executed, and when notifications may be sent (for
example 24x7, or office hours only). Several time periods are available by default.

Navigate to <Breadcrumb crumbs={["Configuration", "Users", "Time Periods"]} /> and click **Add**.

![Add a time period](../../assets/managing-alarms/timeperiod-add-form-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Time Period Name**: a meaningful name, for example `office-hours`.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Alias**: a description of the time period.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Basic Settings**: for each day of the week, the time ranges included in the period, in the format `hh:mm-hh:mm`. Separate several ranges with a comma (for example `08:00-12:00,13:00-18:00`). Leave a day empty to exclude it.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Timeperiod templates**: time periods whose ranges are included in this one.
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Time Range Exceptions** tab: specific days (for example public holidays) whose time ranges override the normal weekly settings.

Click **Save**.

## Step 3: Contact templates

Contact templates hold the notification settings shared by several contacts (which statuses are notified, when, and
how). A preconfigured generic template (`generic-contact_template`) is available; you can edit it or create new ones.

Navigate to <Breadcrumb crumbs={["Configuration", "Users", "Contact Templates"]} /> and click **Add**. The **Add a User Template** form opens.

![Add a contact template](../../assets/managing-alarms/contact-template-add-form-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Alias / Login**: a meaningful name for the template.
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Full Name**: a description of the template.
- <ImageCounter color="#2E7D32" num={3} disableMargin /> **Contact template used**: a parent template from which this template inherits its settings.
- <ImageCounter color="#2E7D32" num={4} disableMargin /> **Enable Notifications**: select **Yes** to enable notifications (**Default** inherits the value of the parent template).
- <ImageCounter color="#2E7D32" num={5} disableMargin /> **Host Notification Options**: the host statuses and events that are notified (**Down**, **Unreachable**, **Recovery**, **Flapping**, **Downtime Scheduled**, or **None**).
- <ImageCounter color="#2E7D32" num={6} disableMargin /> **Host Notification Period**: the time period during which host notifications are sent.
- <ImageCounter color="#2E7D32" num={7} disableMargin /> **Host Notification Commands**: the command(s) used to send host notifications. Preconfigured commands are available for different channels (email, Slack, Teams, Telegram, SMS).
- <ImageCounter color="#2E7D32" num={8} disableMargin /> **Service Notification Options**: the service statuses and events that are notified (**Warning**, **Unknown**, **Critical**, **Recovery**, **Flapping**, **Downtime Scheduled**, or **None**).
- <ImageCounter color="#2E7D32" num={9} disableMargin /> **Service Notification Period**: the time period during which service notifications are sent.
- <ImageCounter color="#2E7D32" num={10} disableMargin /> **Service Notification Commands**: the command(s) used to send service notifications.

Click **Save**. Read more in [Contact templates](../../managing-users-contacts/contact-templates.md).

## Step 4: Contacts / Users

Contacts are the recipients of notifications. A contact can also be a user who logs in to the monitoring interface.

Navigate to <Breadcrumb crumbs={["Configuration", "Users", "Contacts / Users"]} /> and click **Add**. The **Add a User** form opens.

![Add a contact](../../assets/managing-alarms/contact-add-form-purple.png)

- <ImageCounter color="#6A1B9A" num={1} disableMargin /> **Alias / Login** (and **Full Name**): identify the contact.
- <ImageCounter color="#6A1B9A" num={2} disableMargin /> **Email**: the address used by the email notification commands.
- <ImageCounter color="#6A1B9A" num={3} disableMargin /> **Contact template used**: the contact template created in step 3. The contact inherits all notification settings of the template.
- <ImageCounter color="#6A1B9A" num={4} disableMargin /> **Linked to Contact Groups**: the contact groups the contact belongs to.
- <ImageCounter color="#6A1B9A" num={5} disableMargin /> **Enable Notifications**: keep **Default** to use the value of the template.
- <ImageCounter color="#6A1B9A" num={6} disableMargin /> to <ImageCounter color="#6A1B9A" num={11} disableMargin /> **Host / Service notification options, periods and commands**: same meaning as in the contact template. Leave them empty to inherit the values of the template, or fill them in to override them for this contact.

Click **Save**. Read more in [Contacts / Users](../../managing-users-contacts/contacts-users.md).

## Step 5: Contact groups

Contact groups gather the contacts that should receive the same notifications (for example a support team). Linking
groups instead of individual contacts to your resources makes the configuration much easier to maintain.

Navigate to <Breadcrumb crumbs={["Configuration", "Users", "Contact Groups"]} /> and click **Add**. The **Add a Contact Group** form opens.

![Add a contact group](../../assets/managing-alarms/contactgroup-add-form-orange.png)

- <ImageCounter color="#B45309" num={1} disableMargin /> **Contact Group Name**: a meaningful name, for example `network-team`.
- <ImageCounter color="#B45309" num={2} disableMargin /> **Alias**: a description of the group.
- <ImageCounter color="#B45309" num={3} disableMargin /> **Linked Contacts**: the members of the group.
- <ImageCounter color="#B45309" num={4} disableMargin /> **Linked ACL groups**: the ACL groups linked to the contact group. ACL groups grant users rights on the monitoring interface, on hosts and services, on actions, etc. (see [Access control lists](../../managing-users-contacts/acl.md)).
- <ImageCounter color="#B45309" num={5} disableMargin /> **Status**: select **Enabled** to enable the group.
- <ImageCounter color="#B45309" num={6} disableMargin /> **Comments**: an optional comment.

Click **Save**. Read more in [Contact groups](../../managing-users-contacts/contact-groups.md).

## Step 6: Link contacts to hosts and services

Finally, define who is notified for each host or service. Open the host in <Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} /> (or the host template) and go to the **Notification** tab. Services have an equivalent **Notifications** tab.

![Host notification tab](../../assets/managing-alarms/host-notification-tab-teal.png)

- <ImageCounter color="#00796B" num={1} disableMargin /> **Notification** tab of the host form.
- <ImageCounter color="#00796B" num={2} disableMargin /> **Notification Enabled**: enables notifications for this host (**Default** inherits the value of the template).
- <ImageCounter color="#00796B" num={3} disableMargin /> **Linked Contacts**: contacts notified for this host.
- <ImageCounter color="#00796B" num={4} disableMargin /> **Linked Contact Groups**: contact groups notified for this host.
- <ImageCounter color="#00796B" num={5} disableMargin /> **Notification Options**: the host statuses and events that trigger a notification.
- <ImageCounter color="#00796B" num={6} disableMargin /> **Notification Interval**: interval between two notifications while the problem persists (in units of 60 seconds). `0` sends only one notification per problem.
- <ImageCounter color="#00796B" num={7} disableMargin /> **Notification Period**: the time period during which notifications are sent for this host.
- <ImageCounter color="#00796B" num={8} disableMargin /> **First notification delay**: delay before the first notification is sent after the problem is confirmed (in units of 60 seconds).
- <ImageCounter color="#00796B" num={9} disableMargin /> **Recovery notification delay**: delay before a recovery notification is sent (in units of 60 seconds).

Click **Save**.

:::warning[Export the configuration]

Notification settings are only applied after you [export the configuration](../../monitoring-resources/export-configuration.mdx)
of the pollers monitoring the hosts and services concerned.

:::

:::info

A notification is only sent if the status matches the notification options and the notification period of **both**
the host/service and the contact. See [How notifications work](./how-notifications-works.md#conditions-for-sending-a-notification).

:::

## Related pages

- [Email notifications](./notification-types/notification-email.mdx)
- [Escalation](./escalation.md)
- [Dependencies](./dependencies.md)
