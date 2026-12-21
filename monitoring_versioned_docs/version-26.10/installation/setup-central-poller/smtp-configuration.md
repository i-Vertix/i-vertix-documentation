---
id: smtp-configuration
title: SMTP Configuration
---

import ImageCounter from "../../../../src/components/ImageCounter";

The appliances send e-mails through a local mail service (*postfix*) that forwards all messages to your mail server (*relay host*).
The relay host is configured from the i-Vertix menu, on both the Central Manager and the Smart Pollers.

:::info[Why configure SMTP on both systems?]

- By default, **notifications about monitored hosts and services are sent by the Smart Pollers**, so every Poller needs a working SMTP configuration.
- The Central Manager runs self-diagnostic procedures and can send alarm notifications about its own state, so SMTP should be configured on the Central Manager as well.

:::

The appliance must be able to reach your mail server on the SMTP port (by default TCP 25), see [Table of network flows](../before-you-start/technical-information.md).

## Open the SMTP settings

1. Log in to the console or via SSH and run the `menu` command.
2. Select option <ImageCounter num={1} disableMargin /> `7) SMTP settings (e-mail)`.

    ![i-Vertix menu](../../assets/setup-startup-central-poller/central-menu-smtp.png)

3. The SMTP menu opens:

    ![SMTP settings](../../assets/setup-startup-central-poller/smtp-menu-blue.png)

    - <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Actual relayhost setting**: the relay host currently configured (empty if none is set)
    - <ImageCounter color="#1F5FA8" num={2} disableMargin /> `1) normal SMTP`
    - <ImageCounter color="#1F5FA8" num={3} disableMargin /> `2) SMTP with authentication`
    - <ImageCounter color="#1F5FA8" num={4} disableMargin /> `3) SMTP with authentication and TLS (O365, AWS SES, ecc)`
    - <ImageCounter color="#1F5FA8" num={5} disableMargin /> `T) Test SMTP settings`, see [Test the configuration](#test-the-configuration)
    - <ImageCounter color="#1F5FA8" num={6} disableMargin /> `0) Return to main menu`

4. Select the SMTP option that matches your mail server. A wizard asks for the values step by step; enter `q` at any step to quit the wizard without changes.

## Available options

| Option | Use case | Values asked by the wizard |
| ------ | -------- | -------------------------- |
| `1) normal SMTP` | Relay without authentication, typically an internal mail server that accepts mails from the appliance's IP address | Relay host, port (default `25`) |
| `2) SMTP with authentication` | Relay that requires a user name and password | Relay host, port (default `25`), user name, password |
| `3) SMTP with authentication and TLS` | Relay that requires authentication over an encrypted connection, for example Microsoft 365 (Office365) or Amazon AWS SES | Relay host, port (default `587`), user name, password |

The relay host can be an IP address or a fully qualified host name. User name and password must have at least 6 characters.
Press `Enter` without a value at the port step to use the default port.

<details>
<summary>1. Normal SMTP – first step of the wizard</summary>

![Normal SMTP](../../assets/setup-startup-central-poller/smtp-normal.png)

</details>

<details>
<summary>2. and 3. SMTP with authentication (and TLS) – first step of the wizard</summary>

![SMTP with authentication](../../assets/setup-startup-central-poller/smtp-auth.png)

</details>

## Apply the settings

After the last value, the wizard shows a summary. The example below shows option `3` for Microsoft 365:

![Apply SMTP settings](../../assets/setup-startup-central-poller/smtp-summary-green.png)

1. <ImageCounter color="#2E7D32" num={1} disableMargin /> Check the settings to be applied. The password is displayed in clear text, so make sure nobody is watching your screen.
2. <ImageCounter color="#2E7D32" num={2} disableMargin /> Type `y` and press `Enter` to apply the settings. The local mail service (*postfix*) is reconfigured and restarted, and the message `i-VERTIX postfix reconfigured and settings applied` is displayed.
    Type `n` or `q` to quit without applying.

## Test the configuration

1. In the SMTP menu type `T` and press `Enter`.

    ![Test SMTP](../../assets/setup-startup-central-poller/smtp-test-purple.png)

2. <ImageCounter color="#6A1B9A" num={1} disableMargin /> Enter the destination e-mail address (or `q` to return to the SMTP menu).
3. Enter a sender e-mail address. If you leave it empty, `test.mail@i-vertix.com` is used.
4. A test e-mail with the subject *i-Vertix SMTP settings verification* is sent. Check the mailbox of the recipient.

:::warning

Use a real e-mail sender and receiver for the test. Many mail servers reject messages from non-existing sender addresses, which makes the test fail even though the relay settings are correct.

:::

:::tip

Notifications only reach your users if their e-mail address is set in their contact configuration in the monitoring interface.

:::
