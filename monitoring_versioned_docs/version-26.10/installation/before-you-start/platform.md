---
id: platform
title: Elements of i-Vertix platform
---

Depending on your needs, your platform can consist of several elements: a [Central Manager](#central-manager), one or several [remote servers](#remote-server), and one or several [Smart Pollers](#smart-poller).

- If you are only monitoring a few resources, you only need a Central Manager.
- If you are monitoring a large number of resources, spread the load across a [distributed architecture](#distributed-architecture).

## Central Manager

The Central Manager is the main console of i-Vertix IT Monitoring. Using its web interface you can:

- configure the monitoring of your whole infrastructure,
- monitor resources,
- see what all your i-Vertix servers monitor (Central Manager, [remote servers](#remote-server) and [Smart Pollers](#smart-poller)).

## Remote server

A remote server is attached to a Central Manager. Smart Pollers can be attached to a remote server.

- A remote server monitors resources. It has a monitoring engine.
- It has a graphical interface, but no configuration menus.
- The resources it monitors are displayed in its own interface and in the interface of the Central Manager it is attached to.

## Smart Poller

A Smart Poller can be attached to a [remote server](#remote-server) or directly to a [Central Manager](#central-manager).

- A Smart Poller monitors resources. It has a monitoring engine.
- A Smart Poller has no graphical interface: the resources it monitors are displayed in the interface of the Central Manager and of the remote server it is attached to.
- Smart Pollers are added to the Central Manager as described in [How to attach a Smart Poller to the Central Management](../attach-a-poller-to-a-central-server.mdx).

## Distributed architecture

![Distributed architecture](../../assets/before-you-start/architecture.png)

## Next steps

- [Architectures](./architecture.mdx): which architecture fits your environment.
- [Prerequisites](./prerequisites.mdx): hardware resources for each element.
- [Compatibility](./compatibility.md): supported platforms and browsers.
- [Table of network flows](./technical-information.md): ports to open between the elements.
