---
id: api-tokens
title: API tokens
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Authentication Tokens"]} />

With an API token, a third-party application can call the monitoring API to perform actions (for example webhooks or
automation scripts) without using a login and a password.

An API token is linked to one [monitoring user](../managing-users-contacts/contacts-users.md) and is valid for a defined
period. API calls are executed with the [rights assigned to this user](../managing-users-contacts/acl.md#granting-rights-to-a-user).
A user can have several tokens.

The **Authentication tokens** page also lists the tokens of the types **Poller** and **CMA** (Centreon monitoring
agent), used by pollers and monitoring agents to authenticate.

## Who can create API tokens?

- [Users or administrators](../managing-users-contacts/acl.md#granting-rights-to-a-user) with access to the
  <Breadcrumb crumbs={["Administration", "Authentication Tokens"]} /> page can create tokens for themselves.
- Administrators can also see the tokens created by other users, create tokens for other users, and disable or delete
  them. The same applies to users with the **Manage API tokens** permission in their
  [action access](../managing-users-contacts/acl.md#administration-and-configuration).

## Creating an API token

1. Navigate to <Breadcrumb crumbs={["Administration", "Authentication Tokens"]} />.
2. Click **Add**. The **Create authentication token** window opens:

   ![Create authentication token](../assets/api/api-tokens-create-dialog.png)

   - <ImageCounter num={1} disableMargin /> **Name**: a name that identifies the token, for example the name of the application using it.
   - <ImageCounter num={2} disableMargin /> **Type**: **API** for API tokens (the other types are **Centreon monitoring agent** and **Poller**).
   - <ImageCounter num={3} disableMargin /> **Duration**: how long the token is valid: **7 days**, **30 days**,
     **60 days**, **90 days**, **1 year**, **Never expire** or **Customize** (choose an expiration date).
   - <ImageCounter num={4} disableMargin /> **User**: the user the token is linked to. The API calls are executed with this user's rights.

3. Click <ImageCounter num={5} disableMargin /> **Generate token** (or <ImageCounter num={6} disableMargin /> **Cancel**
   to close the window without creating a token). A **Token** field appears in the window. Click the eye icon to display the token.
4. Copy the token with the copy button on the right of the field and store it in a safe place.
5. Close the window.

:::warning[The token is displayed only once]

You cannot display the token again after closing the window. If you lose it, create a new token and delete the old one.

:::

:::tip

Prefer tokens with an expiration date and link them to a dedicated user with only the rights the application needs.

:::

## Managing API tokens

![Authentication tokens](../assets/api/api-tokens-list-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Add**: creates a new token.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Refresh**: reloads the list.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Search** and <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Filters**: search the
  tokens and filter the list.
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Add columns**: chooses the columns displayed in the list.

The list shows, for each token, its **Name**, **Type**, **User**, **Creator**, **Creation date** and **Expiration date**.
In the **Actions** and **Enable/Disable** columns, users with the appropriate rights can:

- <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Copy**: available for **Poller** and **CMA** tokens.
- <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Delete** a token.
- <ImageCounter color="#1F5FA8" num={8} disableMargin /> Disable a valid token with the switch. The token can be re-enabled later.

:::danger

Deleting a token cannot be undone: all applications using it immediately lose access to the API. Disable the token
first if you are not sure that it is no longer used.

:::
