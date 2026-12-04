---
id: glossary
title: Glossary of i-Vertix IT Monitoring
---

This glossary explains the terms used throughout the i-Vertix IT Monitoring documentation, in alphabetical order.

## ACL

Access Control Lists allow you to grant rights to i-Vertix users. You can grant users rights on:

- the menus of the monitoring interface,
- the [resources](#resource) users have access to,
- the actions that can be performed in the monitoring interface.

**See also**: [Granting rights to i-Vertix users (ACL)](./managing-users-contacts/acl.md).

## Acknowledgement

When a user acknowledges a resource, they notify their teams that they are aware of the incident and that they will take action to resolve it.

When a resource is acknowledged, [notifications](#notification) are stopped, and the resource is highlighted in yellow in the monitoring screens.

Acknowledging a resource does not mean that the incident is over: it is over when the resource returns to the status **OK** or **UP**.

**See also**: [Acknowledging a problem](./events-alerts/managing-alarms/acknowledge.md).

## Architecture: simple VS distributed

- **Simple architecture**: architecture that consists entirely of a [Central Manager](#central-manager).
- **Distributed architecture**: architecture consisting of a [Central Manager](#central-manager), and of one or more [remote servers](#remote-server) and [Smart Pollers](#smart-poller). Remote servers and pollers allow you to distribute the monitoring load, for security, geographical or historical reasons.

**See also**: [Architectures](./installation/before-you-start/architecture.mdx).

## BBDO

Broker Binary Data Object: communication protocol used to transfer monitoring data from [remote servers](#remote-server) and [Smart Pollers](#smart-poller) to the [Central Manager](#central-manager).

## Broker

The Broker (`centreon-broker`) is the software component that receives the monitoring data collected by the [monitoring engines](#monitoring-engine).
By default, the Broker then redistributes this data to the MariaDB and RRD databases.

## Broker reverse mode

Advanced configuration of the [Broker](#broker) that reverses the direction of connection for Broker communications. It switches the "client" and "server" roles to adapt to particular network configurations.
For example, this mode is used by the i-Vertix Maps module to subscribe to the real-time flow of Broker events.

## Central Manager

The Central Manager is the main i-Vertix server, from which you monitor your resources. The Central Manager allows you to:

- configure the monitoring of your whole infrastructure,
- monitor resources,
- see, in its web interface, what all your i-Vertix servers monitor (Central Manager, [remote servers](#remote-server) and [Smart Pollers](#smart-poller)).

## Downtime

A downtime is a time period during which [notifications](#notification) are disabled for a resource. Downtimes are used during planned maintenance operations, to avoid getting unnecessary alerts.

**See also**: [Planning a downtime](./events-alerts/managing-alarms/downtimes.md).

## Engine

See [**Monitoring engine**](#monitoring-engine).

## FQDN

Fully Qualified Domain Name: hostname and domain name of a server. Example: `demo.i-vertix.com` (hostname: `demo`, domain name: `i-vertix.com`).

## Gorgone

Gorgone (`gorgoned`) is the software component that allows the [Central Manager](#central-manager) to send information to the [remote servers](#remote-server) and the [Smart Pollers](#smart-poller).
Among other things, Gorgone deploys the configuration to the [monitoring engines](#monitoring-engine).

## Graphs

Graphs are generated from the [metrics](#metric) of [services](#service), using [RRD files](#rrd-files). They show how these metrics evolve over time.

**See also**: [Graph templates](./performance-graphs/graph-template.md) and the other topics in this section.

## Host

A host is a device that has an IP address or an FQDN, for example a server, a network device, a website, a printer, a virtual environment or a cloud instance.
Host monitoring is the process of tracking and analyzing the performance and availability of such a device. A host can have one or more associated [services](#service).

A host can have one of the following [statuses](#status): UP, DOWN, UNREACHABLE.

**See also**: [Monitoring a host](./quick-start-guide/monitoring-the-first-host.mdx) and the other topics in this section.

## Inheritance

Principle according to which a parameter of a [template](#template) is applied to the resource that inherits from this template.

## LVM

LVM (Logical Volume Manager): i-Vertix recommends using this partitioning system when you install your host system. It allows you to resize partitions while the system is running and to use LVM snapshots for backups.

## LVM snapshot

Feature of LVM that allows you to take a snapshot of a file system. i-Vertix uses this process to back up databases.

**See also**: [Backup](./administration/parameters/backup-Backup.md).

## Metric

A metric (or performance data) is part of a [service](#service). Metrics allow you to display graphs and to define thresholds according to which you receive notifications. These thresholds determine the [status](#status) of the service to which the metric belongs.

If a service has multiple metrics, the service takes the status of the metric that is outside its thresholds with the highest criticality.

You can see all metrics attached to a service in the details panel of the service.

## Monitoring action

Any action in the interface that affects your real-time monitoring. For instance, [acknowledging a resource](#acknowledgement), [planning a downtime](#downtime), forcing a check, etc.

## Monitoring engine

The monitoring engine (`centreon-engine`) is the software component that schedules checks, executes them, and [notifies](#notification) users if an incident occurs.
A monitoring engine is present on [Smart Pollers](#smart-poller), [remote servers](#remote-server) and the [Central Manager](#central-manager).

## MySQL Dump

Backup of a MySQL/MariaDB database in a text file.

## NetFlow Analyzer

The NetFlow Analyzer (also called **NTA**, Network Traffic Analyzer) is the central system of the *i-Vertix IT Monitoring NetFlow module*. It receives the flows collected by the [NetFlow collectors](#netflow-collector), then processes, aggregates and stores them.

**See also**: [NetFlow introduction](./netflow/netflow-overview.md#main-components).

## NetFlow collector

A NetFlow collector receives the flows sent by network devices (switches, routers, firewalls) and forwards them to the [NetFlow Analyzer](#netflow-analyzer). It is installed on a [Smart Poller](#smart-poller).

**See also**: [Add NetFlow collectors](./netflow/netflow-setup.mdx#add-netflow-collectors).

## Notification

Message or alert that is sent to inform someone of a particular event or incident. Notifications can be sent through various channels, such as email, text message, Teams, etc. You can configure notifications for various [statuses](#status).

**See also**: [How notifications work](./events-alerts/managing-notifications/how-notifications-works.md) and the other topics in this section.

## Performance data

See [**Metric**](#metric).

## Plugin

A plugin is a monitoring probe, i.e. a binary executable or a script that is called by the [monitoring engine](#monitoring-engine) to carry out a check on a [host](#host) or [service](#service). The plugin determines which status is sent to the monitoring engine, based on the checks it makes and on the thresholds defined in the configuration of the host or service.

## Plugin Pack

The term "Plugin Pack" refers to a [plugin](#plugin) and the corresponding pack.

A pack contains the configuration of the plugin in i-Vertix (commands, [templates](#template), thresholds), as well as the data required by the automatic discovery feature.

**See also**: [Plugin Packs](./monitoring-resources/plugin-packs.mdx).

## Pull mode

Advanced configuration of [Gorgone](#gorgone) that reverses the direction of [ZMQ](#zmq) flows. The communication is initiated by the pollers and remote servers and is directed to the central server. This mode is commonly used by MSPs.

## Recurring downtime

Recurring downtimes are [downtimes](#downtime) that occur regularly.

**See also**: [Recurrent downtimes](./events-alerts/managing-alarms/downtimes.md#recurrent-downtimes).

## Remote server

i-Vertix server used in a [distributed architecture](#architecture-simple-vs-distributed). A remote server is attached to a central server. [Smart Pollers](#smart-poller) can be attached to a remote server.

- A remote server monitors [resources](#resource). It has a [monitoring engine](#monitoring-engine).
- It has a graphical interface, but no configuration menus.
- The resources it monitors are displayed in its interface, and in the interface of the central server it is attached to.

## Resource

Object monitored by an i-Vertix platform ([hosts](#host), [services](#service), meta services).

## Retention files

Retention files belong to the [Broker](#broker). These files store the monitoring data that could not be inserted into the database.
For instance, if a communication problem occurs between the Engine and the Broker, the data is not lost: the Broker stores it in a file (whose name includes the term "queue").
The Broker reads this file later and inserts the data into the databases to avoid data loss.

## Retention period

Time period, in days, during which you want to keep the data in your RRD and MariaDB databases.

## RRD files

An RRD file contains the data of a [metric](#metric). RRD files are used to build performance [graphs](#graphs). Without RRD files, graphs cannot be displayed.
Because of the way RRD works, the data displayed in the graphs shows a trend rather than the exact data that was measured.

## Scheduler

See [**Monitoring engine**](#monitoring-engine).

## Service

A service is attached to a [host](#host). It is a check point on this host, that can relate to:

- the status of a component: is the power supply connected? Is my instance started?
- the performance of a component: is my website accessible in less than 0.5s? How much of the memory is used on my server?

A service can consist of one or several [metrics](#metric).

A service can have one of the following [statuses](#status): OK, WARNING, CRITICAL, UNKNOWN.

**See also**: [Monitoring a service](./quick-start-guide/monitoring-the-first-host.mdx) and the other topics in this section.

## Smart Poller

i-Vertix server used in a [distributed architecture](#architecture-simple-vs-distributed). A Smart Poller can be attached to a [remote server](#remote-server) or directly to a [Central Manager](#central-manager).

- A Smart Poller monitors [resources](#resource). It has a [monitoring engine](#monitoring-engine).
- A Smart Poller has no graphical interface: the resources it monitors are displayed in the interface of the Central Manager and of the remote server it is attached to.
- A Smart Poller can send notifications even if there is no communication with the Central Manager and the remote servers.

"Poller" is also used to refer to the monitoring engine that is present on a Central Manager, a remote server and a Smart Poller.

## State

Indicates how a problem is being handled: unhandled, acknowledged or in downtime.

## Status

Indicates:

- the availability of a [host](#host) (UP, DOWN, UNREACHABLE),
- the availability or performance of a [service](#service) (OK, WARNING, CRITICAL, UNKNOWN).

PENDING is not a status: a resource is "pending" when it has just been created and has not been checked yet.

**See also**: [Possible statuses of a resource](./events-alerts/managing-notifications/how-notifications-works.md).

## Status type

Indicates whether a change in [status](#status) is confirmed (HARD) or not confirmed (SOFT). For instance, when a status becomes HARD, notifications are triggered.

**See also**: [Status types](./events-alerts/managing-notifications/how-notifications-works.md).

## Template

A template is the skeleton of a [resource](#resource): preconfigured monitoring settings (checks, thresholds, notification rules, graphs) that can be assigned to one or more hosts, services or contacts.
The parameters defined on the template are applied to every resource that [inherits](#inheritance) from it.

**See also**:

- [Using host templates](./monitoring-resources/monitoring-hosts/host-templates.md)
- [Using service templates](./monitoring-resources/monitoring-services/service-template.md)
- [Using contact templates](./managing-users-contacts/contact-templates.md)

## Time period

A time period is a predefined list of time intervals used to schedule the monitoring of your IT infrastructure and services. It defines when the [monitoring engine](#monitoring-engine) is active for a given function. Use time periods to define:

- when check commands are executed, i.e. the time period during which resources are monitored,
- when [notifications](#notification) are sent.

**See also**: [Time periods](./monitoring-resources/generic-object-actions/timeperiods.md).

## Widget

A widget is a configurable visual element that provides a specific function and can be placed on a dashboard or on a map. Widgets can be used for a variety of purposes, such as displaying information, controlling devices or applications, or providing access to features or settings.

**See also**: [Custom views](./events-alerts/viewing-events/create-custom-view.md).

## ZMQ

ZeroMQ is a networking library that works like a concurrency framework: it provides fast, scalable sockets for transmitting atomic messages over various transports, N-to-N connections with different patterns, and an asynchronous I/O model. See [zeromq.org](https://zeromq.org/).

ZMQ is the protocol used by [Gorgone](#gorgone) to communicate from the [Central Manager](#central-manager) to the [remote servers](#remote-server) and the [Smart Pollers](#smart-poller) in a [distributed architecture](#architecture-simple-vs-distributed).
