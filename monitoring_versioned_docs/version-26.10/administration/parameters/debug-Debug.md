---
id: debug-Debug
title: Debug
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Parameters", "Debug"]} />

This page enables debug logging for several components of the monitoring platform. Use it temporarily to troubleshoot
problems such as failed logins, LDAP imports or configuration exports.

![Debug options](../../assets/administration/debug/debug-options-form.png)

- <ImageCounter num={1} disableMargin /> **Logs Directory**: the directory where the debug logs are written.
- <ImageCounter num={2} disableMargin /> **Authentication debug**: logs authentications to the web interface (local,
  LDAP, [OpenID Connect](../authentication/openid-OPENID.mdx), [SAML](../authentication/saml.mdx), ...).
- <ImageCounter num={3} disableMargin /> **Monitoring Engine Import debug**: logs debugging information of the monitoring engine (scheduler) import.
- <ImageCounter num={4} disableMargin /> **RRDTool debug**: logs debugging information of the RRDTool graph engine.
- <ImageCounter num={5} disableMargin /> **LDAP User Import debug**: logs debugging information of the [LDAP](../authentication/ldap.mdx) user import.
- <ImageCounter num={6} disableMargin /> **SQL debug**: logs the SQL requests executed by the web interface.
- <ImageCounter num={7} disableMargin /> **Centreon Gorgone debug**: logs debugging information of the Gorgone process.
- <ImageCounter num={8} disableMargin /> **Centreontrapd debug**: logs debugging information of the Centreontrapd (SNMP traps) process.

Click **Save** to apply your changes.

:::warning

Debug logs, especially **SQL debug**, can grow very quickly and may contain sensitive information. Disable debug
options again once your troubleshooting is finished.

:::
