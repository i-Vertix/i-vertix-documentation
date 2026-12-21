---
id: fail2ban
title: Fail2ban
---

*Fail2ban* is an intrusion prevention framework that protects servers from brute-force attacks.
It is pre-installed on the Central Manager and the Smart Poller. When an IP address fails to log in too often
(3 failed attempts on the appliance console/SSH), it is blocked for 30 minutes.

Fail2ban organizes its rules in *jails*. The appliances use two jails:

| Jail | Protects |
| ---- | -------- |
| `sshd` | SSH logins to the appliance |
| `centreon` | Logins to the web interface of the monitoring system |

## Unban a blocked IP address

If you or a colleague have been locked out, use the following procedure on the affected system. Run the commands as `admin` with `sudo` (from the console of the hypervisor, or via SSH from another, non-blocked IP address).

1. Check the fail2ban status and the list of jails:

    ```bash
    sudo fail2ban-client status
    ```

    ```text
    Status
    |- Number of jail:      2
    `- Jail list:   centreon, sshd
    ```

2. Check the details of a jail, including the list of banned IP addresses:

    ```bash
    sudo fail2ban-client status sshd
    ```

    ```text
    Status for the jail: sshd
    |- Filter
    |  |- Currently failed: 0
    |  |- Total failed:     52975
    |  `- Journal matches:  _SYSTEMD_UNIT=sshd.service + _COMM=sshd
    `- Actions
       |- Currently banned: 0
       |- Total banned:     11211
       `- Banned IP list: 89.43.23.14
    ```

3. Unban the IP address in the jail that blocked it:

    ```bash
    sudo fail2ban-client set sshd unbanip 89.43.23.14
    ```

    For a web interface lockout use the `centreon` jail instead of `sshd`.

:::warning

Do not disable fail2ban to work around lockouts. Appliances that are reachable over the network are constantly probed by brute-force attacks — the example above shows tens of thousands of failed attempts.

:::
