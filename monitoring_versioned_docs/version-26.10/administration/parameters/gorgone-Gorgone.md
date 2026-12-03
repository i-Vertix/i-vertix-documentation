---
id: gorgone-Gorgone
title: Gorgone
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Parameters", "Gorgone"]} />

**Gorgone** (`gorgoned`) is the daemon that the monitoring interface uses to communicate with the pollers: it deploys
the configuration, restarts the monitoring engines, collects statistics and executes actions. This page defines how the
web interface connects to the Gorgone API.

![Gorgone options](../../assets/administration/gorgone/gorgone-options-form.png)

## Common options

- <ImageCounter num={1} disableMargin /> **Enable Broker statistics collection**: enables the retrieval of statistics from
  Centreon Broker (displayed in [Broker Statistics](../platform-status/platform-Status.md#broker-statistics)).
- <ImageCounter num={2} disableMargin /> **Timeout value for Gorgone commands**: global timeout, in seconds, for the
  commands run by Gorgone.
- <ImageCounter num={3} disableMargin /> **Illegal characters for Gorgone commands**: characters that are removed from
  the commands forwarded by the process.

## API options

- <ImageCounter num={4} disableMargin /> **IP address or hostname**: address used to communicate with the Gorgone API
  (by default `127.0.0.1`).
- <ImageCounter num={5} disableMargin /> **Port**: port of the Gorgone API (by default `8085`).
- <ImageCounter num={6} disableMargin /> **Username** and <ImageCounter num={7} disableMargin /> **Password**: credentials
  used to connect to the Gorgone API, if authentication is enabled on the API.
- <ImageCounter num={8} disableMargin /> **Use SSL/TLS**: use SSL/TLS to communicate with the Gorgone API.
- <ImageCounter num={9} disableMargin /> **Allow self signed certificate**: accept self-signed certificates for the SSL/TLS connection.

:::warning

Wrong API settings break the communication between the interface and Gorgone: configuration export, poller restarts
and other actions will fail. Only change these values if you changed the Gorgone API configuration accordingly.

:::

Click **Save** to apply your changes.
