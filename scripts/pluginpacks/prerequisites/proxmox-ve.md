The plugin pack reads its data through the Proxmox VE API. To monitor Proxmox VE (and to use the
[Proxmox VE cloud discovery](/monitoring/monitoring-resources/discovery/common-discovery#proxmox-virtual-environment)),
you need a dedicated user with read-only privileges.

### Create the role

1. Log in to the Proxmox VE web interface
2. Navigate to **Datacenter** > **Permissions** > **Roles** and click `Create`
3. Choose a name for the role (e.g. *i-Vertix-Monitoring*) and select these privileges:

| Privilege | Description |
|-----------|-------------|
| `VM.Monitor` | Access to the virtual machine monitor (Proxmox VE 8 and older only, see below) |
| `VM.Audit` | View the configuration and status of the virtual machines |
| `Datastore.Audit` | View the storages and their usage |
| `Sys.Audit` | View the node status and its configuration |
| `Sys.Syslog` | Read the system log of the nodes |

:::note

Proxmox VE 9 no longer knows the privilege `VM.Monitor`: leave it out there, its read access is covered by `Sys.Audit`.

:::

### Create the user

1. Navigate to **Datacenter** > **Permissions** > **Users** and click `Add`
2. Enter a user name (e.g. *monitoring*), select the realm *Proxmox VE authentication server* (`pve`) and set a password
3. Navigate to **Datacenter** > **Permissions**, click `Add` > `User Permission`
4. Select the path `/`, the new user and the new role, keep `Propagate` enabled and click `Add`

Set the user and its password in the host macros `API-USERNAME` and `API-PASSWORD` of the Proxmox VE host, and the realm
of the user in `REALM` (default `pam`: set `pve` for a user of the *Proxmox VE authentication server*).

For the discovery, [create the *Proxmox VE credential*](/monitoring/monitoring-resources/discovery/common-discovery#configuration-parameters)
with the same user in the discovery wizard.
