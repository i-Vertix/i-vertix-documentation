---
id: first-web-access
title: First access to Web console
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

Once the license is activated, the web interface of the Central Manager is available. This page explains how to log in for the first time
and how to replace the default password of the web `admin` user.

## First access to the web console

Open your browser (see [Compatibility](./before-you-start/compatibility.md)) and enter the IP address or host name of the Central Manager
you configured during the [network configuration](./setup-central-poller/network-configuration.mdx), for example `https://192.168.1.10/centreon`.

:::note

The Smart Poller does not have a web user interface. All Pollers are managed from the web interface of the Central Manager.

:::

Log in with the default credentials:

![i-Vertix web login](../assets/installation/web-access/login-page.png)

- <ImageCounter num={1} disableMargin /> **Alias**: `admin`
- <ImageCounter num={2} disableMargin /> **Password**: `ChangeMe$2024`
- <ImageCounter num={3} disableMargin /> Click `Connect`.

:::warning[Change the default password]

The default web credentials are publicly documented. Change the password of the **admin** account immediately after the first login, as described below.

:::

:::note

The web credentials are independent of the console/SSH credentials of the appliance (user `admin`, password `changeme`).
Changing one does not change the other — see [How to modify the password](./setup-central-poller/password-modification.md) for the console password.

:::

## Change the web admin password

1. Click the <ImageCounter color="#1F5FA8" num={1} disableMargin /> user icon in the top right corner of the page and select <ImageCounter color="#1F5FA8" num={2} disableMargin /> `Edit profile`.

    ![User menu - Edit profile](../assets/quick-start/user-menu-edit-profile-blue.png)

    Alternatively, navigate to <Breadcrumb crumbs={["Administration", "Parameters", "My Account"]} />.

2. In the *Password Management* section, fill in:

    ![My Account - Password Management](../assets/quick-start/my-account-password-green.png)

    - <ImageCounter color="#2E7D32" num={1} disableMargin /> **Current password**: the password you are currently logged in with,
    - <ImageCounter color="#2E7D32" num={2} disableMargin /> **Password**: the new password,
    - <ImageCounter color="#2E7D32" num={3} disableMargin /> **Confirm Password**: the new password again.

3. Save the form.

:::tip

Use a long, unique password and store it in your password manager. The password policy (length, complexity, expiration) can be adjusted by an administrator in
<Breadcrumb crumbs={["Administration", "Authentication"]} />.

:::

## Reset your password when expired

If you have not changed your password before it expires, you will be redirected after login to a dedicated page where you can update it:

![Password expired](../assets/configuring-smart-poller/password_expired.png)

Fill in your current password, define a new one and then click **Reset Password**.
