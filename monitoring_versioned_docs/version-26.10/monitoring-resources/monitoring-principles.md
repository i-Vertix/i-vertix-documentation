---
id: monitoring-principles
title: Monitoring principles
---

This page introduces the basic objects of the monitoring and how they work together. Each concept links to the page
that describes it in detail.

## Hosts, services and commands

- A [**host**](./monitoring-hosts/monitoring-host.md) is any device with an IP address that you want to monitor, for
  example a physical server, a virtual machine, a temperature sensor, an IP camera or a printer.
- A [**service**](./monitoring-services/monitoring-service.md) is an indicator that you want to monitor on a host, for
  example CPU utilization, temperature, motion detection, bandwidth utilization, disk space or disk I/O.
- Each indicator is collected by a **monitoring plugin**, run periodically by the monitoring engine (Centreon Engine)
  of a poller.
- To run, a plugin needs arguments that define, for example, which host to connect to and with which protocol. The
  plugin and its arguments form a [**command**](./generic-object-actions/commands.md). The values specific to each host
  or service are passed to the command through [**macros**](./generic-object-actions/macros.md).

To monitor a host, you configure the host and its services with the commands that measure the desired indicators, then
you [export the configuration](./export-configuration.mdx) to the monitoring engine so that these commands are run
periodically.

## Statuses and notifications

Once hosts and services are monitored, they have a [status](../events-alerts/viewing-events/concepts.md) (**UP**,
**DOWN**, **OK**, **WARNING**, **CRITICAL**, ...). You can follow their changes on the
[Resources Status](../events-alerts/viewing-events/resources-status.md) page.

When a problem occurs (a status that is not OK or UP), [contacts](../managing-users-contacts/contacts-users.md) can
receive [notifications](../events-alerts/managing-notifications/configuring-notification.md) during defined
[time periods](./generic-object-actions/timeperiods.md).

## Tools that make monitoring easier

- [Host templates](./monitoring-hosts/host-templates.md) and [service templates](./monitoring-services/service-template.md)
  define default settings and speed up the creation of hosts and services.
- [Plugin Packs](./plugin-packs.mdx) provide ready-to-use host and service templates, commands and discovery rules. You
  only need to apply the templates of a Plugin Pack to a host to monitor it.
- The [host and service discovery](./discovery/description.mdx) finds new hosts and services and adds them to the
  monitored resources automatically.
- [Groups](./organizing-hosts-and-services/groups.md) and [categories](./organizing-hosts-and-services/categories.md)
  organize the monitored resources, and [configuration rules](./monitoring-hosts/updating-hosts-dynamically.mdx) keep
  their settings up to date automatically.
- The [Monitoring Troubleshooter](./troubleshooting.mdx) helps you test checks, SNMP requests and network commands
  directly from the interface.
