---
id: websso-WEBSSO
title: Configuring a Web SSO connection
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Authentication"]} />

Web SSO authentication relies on the Apache web server: depending on its configuration, Apache authenticates the user
before allowing access to the monitoring web interface, and passes the user's login to the interface in an HTTP header.
Many Apache modules allow authentication via OIDC, SAMLv2, TLS, Kerberos and other protocols.

:::info

Users must already exist in the monitoring configuration to access the interface: Web SSO does not create users
automatically. [Create them manually](../../managing-users-contacts/create-users-manually.md) or import them from
[LDAP](./ldap.mdx).

:::

## Configure Web SSO authentication

Navigate to <Breadcrumb crumbs={["Administration", "Authentication"]} /> and open the **Web SSO configuration** tab.

![Web SSO configuration](../../assets/administration/authentication/websso-configuration-form.png)

### Activation

- <ImageCounter num={1} disableMargin /> **Enable Web SSO authentication**: enables or disables Web SSO authentication.
- <ImageCounter num={2} disableMargin /> **Authentication mode**:
  - **Web SSO only**: users can only log in through Web SSO.
  - **Mixed**: users can also log in with their local credentials.

:::tip[Keep access to the local admin account]

While you set up the configuration, use the **Mixed** mode. This way you keep access to the local `admin` account in
case of a misconfiguration.

:::

### Identity provider

- <ImageCounter num={3} disableMargin /> **Login header attribute name** (mandatory): which variable of the HTTP headers
  contains the user's login, for example `REMOTE_USER` or `HTTP_AUTH_USER`.
- <ImageCounter num={4} disableMargin /> **Pattern match login (regex)**: a regular expression to search for in the
  login value. For instance, `/@.*/` matches the domain part of an email address.
- <ImageCounter num={5} disableMargin /> **Pattern replace login (regex)**: the string that replaces the text matched by
  **Pattern match login (regex)**. Leave it empty to delete the matched text (for example to turn `john@example.com` into `john`).

### Client addresses

If you leave both fields empty, all IP addresses are allowed to access the monitoring interface.

- <ImageCounter num={6} disableMargin /> **Trusted client addresses**: if you enter IP addresses here, only these
  addresses are allowed to access the monitoring interface; all others are blocked.
- <ImageCounter num={7} disableMargin /> **Blacklist client addresses**: these IP addresses are blocked; all others are allowed.

Click **Save** to apply the configuration.

## Configure the Apache web server

Configure the Apache module that authenticates users against your identity provider. Then modify the monitoring
configuration of Apache so that only authenticated users can access the interface.

1. Edit **/etc/httpd/conf.d/10-centreon.conf** and search for the following block:

   ```apache
       Header set X-Frame-Options: "sameorigin"
       Header always edit Set-Cookie ^(.*)$ $1;HttpOnly;SameSite=Strict
       ServerSignature Off
       TraceEnable Off

       Alias ${base_uri}/api ${install_dir}
       Alias ${base_uri} ${install_dir}/www/
   ```

2. Replace it with:

   ```apache
       Header set X-Frame-Options: "sameorigin"
       Header always edit Set-Cookie ^(.*)$ $1;HttpOnly;SameSite=Strict
       ServerSignature Off
       TraceEnable Off

       RequestHeader set X-Forwarded-Proto "http" early

       Alias ${base_uri}/api ${install_dir}
       Alias ${base_uri} ${install_dir}/www/

       <Location ${base_uri}>
           AuthType openid-connect
           Require valid-user
       </Location>
   ```

   :::note

   In this example, the Apache module used is **mod_auth_openidc**, which is why the authentication type is **openid-connect**.

   :::

3. Validate the Apache configuration:

   ```shell
   /opt/rh/httpd24/root/usr/sbin/httpd -t
   ```

4. Restart the Apache web server:

   ```shell
   systemctl restart httpd24-httpd
   ```

5. Rebuild the cache:

   ```shell
   sudo -u apache /usr/share/centreon/bin/console cache:clear
   ```

:::warning

A syntax error in the Apache configuration prevents the web server from starting, which makes the monitoring interface
unreachable. Always validate the configuration (step 3) before restarting Apache.

:::

## Configure your identity provider (IdP)

Register the monitoring application in your IdP and authorize the following **redirect URI** to forward connected
users to the monitoring interface:

```shell
{protocol}://{server}:{port}/centreon/websso
```

Replace `{protocol}`, `{server}` and `{port}` with the URI used to access your monitoring server.
For example: `https://monitoring.domain.net/centreon/websso`
