---
id: password-modification
title: How to modify the password
---

import ImageCounter from "../../../../src/components/ImageCounter";

The appliances are delivered with the default console/SSH credentials `admin` / `changeme`.
Replace this password on the Central Manager and on every Smart Poller right after the [first login](./first-login.md).

:::note

This procedure changes the password of the **system user `admin`** used for the console and SSH.
The password of the **web interface** user is changed in the web interface, see [First access to Web console](../first-web-access.md#change-the-web-admin-password).

:::

## Change the console/SSH password

1. Log in to the system (hypervisor console or SSH).
2. Open the i-Vertix menu with the `menu` command, if it is not already displayed.

    ![i-Vertix menu](../../assets/setup-startup-central-poller/central-menu-passwords.png)

3. Select the password option:
    - Central Manager: <ImageCounter num={1} disableMargin /> `11) Set i-Vertix system passwords`
    - Smart Poller: `10) i-Vertix Poller passwords`

    ![Password prompts](../../assets/setup-startup-central-poller/password-prompts-blue.png)

4. <ImageCounter color="#1F5FA8" num={1} disableMargin /> Type the new password for the **SSH user admin** (minimum 6 characters) and press `Enter`. The input is not displayed.
5. <ImageCounter color="#1F5FA8" num={2} disableMargin /> Retype the new password to confirm it and press `Enter`.

    The message `Password for user admin successfully changed` confirms the change. If the two entries do not match or the password is shorter than 6 characters, an error is shown and both prompts are displayed again.

:::note

If the Samba user `i-vertix` exists on the appliance, the menu then asks for a new password for this **SMB user** in the same way.

:::

:::tip

Use a strong password that is considerably longer than the minimum of 6 characters, and store it in your password manager.

:::

:::warning

Make sure you do not lose the new password. After 3 failed login attempts your IP address is blocked for 30 minutes by [fail2ban](../fail2ban.md).

:::
