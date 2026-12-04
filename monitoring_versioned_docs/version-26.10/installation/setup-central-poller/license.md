---
id: license
title: License activation
hide_table_of_contents: true
---

import ImageCounter from "../../../../src/components/ImageCounter";

The i-Vertix license is bound to the unique identifier (UUID) of the Central Manager virtual machine.
Activating it is a two-step process: you send the UUID to i-Vertix support, then you download the license on the Central Manager.

:::warning

The Central Manager must have Internet access (TCP 80 and 443) to download the license.
If no Internet access is available, ask [i-Vertix support](mailto:support@i-vertix.com) for an offline procedure.

:::

## Step 1: Obtain the UUID

1. Log in to the Central Manager console or via SSH (see [First CLI login](./first-login.md)).
2. Run the `menu` command if the i-Vertix menu is not already displayed.

    ![i-Vertix menu](../../assets/setup-startup-central-poller/central-menu.png)

3. Choose `9) i-Vertix license management`.

    ![License management](../../assets/setup-startup-central-poller/menu-license.png)

    The license management shows the license status, the company, the e-mail address and the <ImageCounter num={1} disableMargin /> **UUID** of the VM, and offers the following options:

    | Option | Description |
    | ------ | ----------- |
    | `1` | See detailed license informations |
    | `2` | Create a new license key request |
    | `3` | <ImageCounter num={2} disableMargin /> Download license key informations |
    | `0` | Return to main menu |

4. Copy the <ImageCounter color="#1F5FA8" num={1} disableMargin /> **UUID** associated with the VM.

## Step 2: Request the license

Send an e-mail to i-Vertix technical support at [support@i-vertix.com](mailto:support@i-vertix.com) with:

- **Subject**: `License request`
- **Body**:
    - the UUID,
    - your company name,
    - the e-mail address of the person/team the license is associated with.

```text
UUID=df604d56-1dca-ed6f-851b-c84a680aec78
Company name=Example GmbH
E-mail=monitoring@example.com
```

## Step 3: Download and activate the license

You will receive an e-mail from i-Vertix support confirming the license activation. The e-mail also contains the credentials for the Plugin Store.

1. Log in to the Central Manager console or via SSH and run the `menu` command.
2. Select `9) i-Vertix license management`.
3. Select <ImageCounter color="#1F5FA8" num={2} disableMargin /> `3) Download license key informations` (see the screenshot in Step 1).
   The system downloads and installs the license; some command output is displayed. Press `Enter` when it is finished.
4. Type `0` to go back to the main menu.
5. Check that the <ImageCounter color="#1F5FA8" num={1} disableMargin /> license status in the menu header has changed from `License [ INVALID ]` to `License [ VALID ]`.

    ![License status VALID](../../assets/setup-startup-central-poller/central-menu-license-valid-blue.png)

6. Select `2) Reboot i-Vertix` so that all services are restarted with the new license.

:::tip

You can download the license again at any time with option `3) Download license key informations`, for example after a license renewal.

:::

The system is now ready. Proceed with the [first access to the web console](../first-web-access.md).

:::note[Plugin Store access]

The license does not configure the access to the Plugin Store automatically.
Enter the Plugin Store credentials received with the license as described in [Authenticate the Plugin Store](../../quick-start-guide/plugin-store-configuration.mdx).
If you have not received them, contact [i-Vertix support](mailto:support@i-vertix.com).

:::
