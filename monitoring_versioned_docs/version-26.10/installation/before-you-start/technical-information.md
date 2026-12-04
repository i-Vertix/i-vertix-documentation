---
id: technical-information
title: Table of network flows
---

This page lists the network flows that must be allowed by your firewalls so that i-Vertix IT Monitoring can work:
flows from the i-Vertix systems to your IT services, flows between the Central Manager and the Pollers, and the most common monitoring protocols.

:::tip

Use these tables to prepare your firewall rules **before** you install the appliances. Missing rules are the most common reason for Pollers that do not connect or license activations that fail.

:::

## Network flows to integrate the monitoring platform into your IT

### Central server

| From    | To             | Protocol    | Port        | Application                                    |
|---------|----------------|-------------|-------------|------------------------------------------------|
| Central | NTP server     | NTP         | UDP 123     | Synchronization of the system clock            |
| Central | DNS server     | DNS         | UDP 53      | Domain name resolution                         |
| Central | SMTP server    | SMTP        | TCP 25      | Notification via e-mail                        |
| Central | LDAP(S) server | LDAP, LDAPS | TCP 389, 636 | Authentication to access the web interface    |
| Central | Internet       | HTTP, HTTPS | TCP 80, 443 | System updates, license, Plugin Store, push notifications |

### Poller

| From   | To          | Protocol    | Port        | Application                                   |
|--------|-------------|-------------|-------------|-----------------------------------------------|
| Poller | NTP server  | NTP         | UDP 123     | Synchronization of the system clock           |
| Poller | DNS server  | DNS         | UDP 53      | Domain name resolution                        |
| Poller | SMTP server | SMTP        | TCP 25      | Notification via e-mail                       |
| Poller | Internet    | HTTP, HTTPS | TCP 80, 443 | System updates, push notifications, SSL VPN \* |

:::note

\* If you use an **SSL VPN** connection between the Smart Poller and the Central Manager, you do not need to configure any specific firewall rules between them.

:::

## Tables of platform flows (Central/Poller)

| From    | To      | Protocol | Port     | Application                                       |
|---------|---------|----------|----------|---------------------------------------------------|
| Central | Poller  | ZMQ      | TCP 5556 | Export of configuration (Gorgone)                 |
| Central | Poller  | SSH      | TCP 22   | Export of configuration (legacy), NCB, sync job   |
| Poller  | Central | BBDO     | TCP 5669 | Transfer of collected data (Broker)               |

:::info

If the Poller cannot open the BBDO connection to the Central, the direction can be reversed, see
[Reverse Broker communication flow](../attach-a-poller-to-a-central-server.mdx#reverse-broker-communication-flow).

:::

## Monitoring protocols

| From           | To                               | Protocol   | Port       | Application |
|----------------|----------------------------------|------------|------------|-------------|
| Poller         | Network equipment, servers, etc. | SNMP       | UDP 161    | Monitoring  |
| Network device | Poller                           | SNMP trap  | UDP 162    | Monitoring  |
| Poller         | Servers                          | NSClient++ | TCP 8443 (HTTPS) | Monitoring  |

:::note

Other flows may be required depending on what you monitor, for example database ports, APIs or application ports.

:::
