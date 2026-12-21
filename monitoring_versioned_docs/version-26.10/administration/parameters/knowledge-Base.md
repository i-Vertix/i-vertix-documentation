---
id: knowledge-Base
title: Knowledge Base
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

The **Knowledge Base** feature links a MediaWiki wiki to the i-Vertix monitoring interface. It creates links between
hosts, services and their templates on one side and technical procedures stored in the wiki on the other side, so that
operators know what to do when an alert is raised.

Procedures can be attached to templates: all hosts and services that inherit from the template automatically get the
procedure, unless a more specific procedure overrides it.

## Prerequisites

The Knowledge Base requires a **MediaWiki** server (version 1.31) reachable from the monitoring server.
You can [download MediaWiki here](https://www.mediawiki.org/wiki/MediaWiki) and access its
[documentation here](https://www.mediawiki.org/wiki/User_hub).

## Configure the access to the wiki

Before using the Knowledge Base, configure the access to the wiki: navigate to
<Breadcrumb crumbs={["Administration", "Parameters", "Knowledge Base"]} /> and complete the form.

![Knowledge Base options](../../assets/administration/knowledge-base/knowledge-base-options-form.png)

- <ImageCounter num={1} disableMargin /> **Knowledge base url**: the URL of the wiki, for example `https://wiki.domain.net`.
- <ImageCounter num={2} disableMargin /> **Knowledge wiki account (with delete right)**: a wiki account that is allowed to
  create, edit and delete pages.
- <ImageCounter num={3} disableMargin /> **Knowledge wiki account password**: the password of this account.
- <ImageCounter num={4} disableMargin /> **ssl certificate**: check **Ignore ssl certificate** to accept the wiki's
  certificate without validation (for example a self-signed certificate).

Click **Save** to apply your changes.

:::warning

Only use **Ignore ssl certificate** if the wiki uses a self-signed certificate on a trusted network.

:::

## User guide

### Definition

A procedure is basically a technical document that tells operators
what to do when an alert is raised.

There are different types of procedure:

- Describe actions to solve a problem,
- Escalate the issue to another team,
- Open a support ticket,
- Warn users that a specific service is down.

A procedure can be defined for a host or a service.

![Wiki procedure](../../assets/administration/knowledge-base/parameters-wiki-article.png)

### Displayed procedure: template and overload

To avoid a heavy workload caused by the deployment of the procedure, the functionality allows
the administrator to set up a single procedure for hosts/services.

This means that a procedure can be specified for a given host/service, but it can also be specified
for a host/service template.

If a procedure is defined at template level, all children of the template will
have the procedure attached as well, unless overloaded by a specific one. The
mechanism is identical to the template inheritance of the monitoring configuration.

The **Knowledge Base** function is designed to avoid manually adding or updating
the same procedure in the knowledge base several times.

When a user clicks a host procedure:

1. If a specific procedure is defined for this host, its wiki page is displayed.
2. If no specific procedure is defined but the host template has a procedure, the host template wiki page is displayed.
3. If the host template has no procedure defined, the parent templates are checked for a procedure.
4. If no procedure is defined in the whole template tree, a message warns that there is no procedure defined for this host.

The same applies to services.

### Create / Update / Delete a procedure

Navigate to the <Breadcrumb crumbs={["Configuration", "Knowledge Base"]} /> sub-menus (**Hosts**, **Services**,
**Host Templates**, **Service Templates**) to:

- list hosts, services, host templates and service templates with their attached procedures
- create, view, edit and view the history of the procedure of a host, service, host template or service template
- list hosts, services, host templates and service templates without a defined procedure

### Link from monitoring front end

The technical procedure is available in the monitoring interface through a link icon:

![Procedure link in the monitoring interface](../../assets/administration/knowledge-base/parameters-wiki-host-monitoring.png)

By clicking the link icon, the user is redirected to the corresponding procedure.

If the link icon is on the left of a host name, the wiki page containing the
procedure for the host will be displayed.

If the link icon is on the right of a service name, the wiki page containing the
procedure for the service will be displayed.

### Synchronization

A cron job regularly updates hosts, services and hosts/services template
configurations.

For example, if you create a page in the wiki using the usual pattern (e.g.:
`Host:Centreon-Server` or `Service:Centreon-Server Disk-/`), the cron will add
the link to the page in the **URL** field of object's extended information.

### Best practice for deployment

To deploy procedures in the best way, we strongly advise you to use the multi
level inheritance system.

The best practice is to define procedures at template level as much as you can.

Here is an example of a host template configuration tree:

- Linux &gt; Generic-hosts
- Windows &gt; Generic-hosts
- RedHat &gt; Linux
- Debian &gt; Linux
- Active-Directory &gt; Windows
- LDAP &gt; Linux

To set up procedures for the *RedHat* host template, create the procedure as described in
[Create / Update / Delete a procedure](#create--update--delete-a-procedure).

In the template tree, we see that the **RedHat** template inherits from two other
templates: **Linux** and **Generic-hosts**. In this example, all hosts using the
*RedHat* host template will have the new procedure defined attached.

We could set up a procedure at a higher level in the template tree, and it will
impact more hosts.

For example, if we define a procedure for a **Linux** host template, all hosts
using **RedHat**, **Debian** and **LDAP** host templates will have the procedure
attached by inheritance. This is because **Linux** is the parent template.

Service templates behave in the same way.

:::tip[Remove a procedure link]

To delete a procedure link for specific host / service / template, edit the object and empty the **URL** field in **Extended Information** tab.
If the object inherits from any template of a procedure, the empty value will overload and delete the procedure link.

:::
