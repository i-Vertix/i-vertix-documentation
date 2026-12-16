The plugin pack reads its data through the Proxmox Backup Server API. It needs a dedicated user with the built-in role
**Audit** (read-only: `Sys.Audit` and `Datastore.Audit`), and preferably an API token of this user.

### Create the user

1. Log in to the Proxmox Backup Server web interface
2. Navigate to **Configuration** > **Access Control** > **User Management** and click `Add`
3. Enter a user name (e.g. *monitoring*), keep the realm *Proxmox Backup authentication server* (`pbs`), set a password and click `Add`

### Create the API token (recommended)

1. Navigate to **Configuration** > **Access Control** > **API Token** and click `Add`
2. Select the new user, enter a token name (e.g. *i-vertix*) and click `Add`
3. Copy and temporarily store the *Token ID* (e.g. `monitoring@pbs!i-vertix`) and the *Secret* (it is only shown once)

### Assign the permissions

A new API token has no permissions. Its permissions are also limited to those of its user, so both need the role:

1. Navigate to **Configuration** > **Access Control** > **Permissions** and click `Add` > `User Permission`
2. Select the path `/`, the new user and the role **Audit**, keep `Propagate` enabled and click `Add`
3. Click `Add` > `API Token Permission` and assign the same path and role to the new API token

| Privilege | Needed for |
|-----------|------------|
| `Sys.Audit` | Node usage, services, disks and all tasks (without it, only the tasks of the user itself are listed) |
| `Datastore.Audit` | Datastore usage and garbage collection, backup snapshots of all owners |

### Set the host macros

Set the API token in the host macros `API-TOKEN-ID` and `API-TOKEN-SECRET` of the Proxmox Backup Server host.
Without an API token, set the user and its password in `API-USERNAME` and `API-PASSWORD` instead: the plugin then logs in
with a ticket and keeps it in a cache file. A user without a realm gets the realm of the macro `REALM` (default `pbs`).
