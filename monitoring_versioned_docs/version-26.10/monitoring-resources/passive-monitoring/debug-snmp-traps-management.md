---
id: debug-snmp-traps-management
title: Debug SNMP Traps management
---

import Breadcrumb from "../../../../src/components/Breadcrumb";

Several components are involved in the processing of SNMP traps (see the [architecture](./enable-snmp-traps.md#architecture)).
When a trap does not change the status of its service, check each component in the order in which the trap goes through
them, as described below.

![Detailed diagram of SNMP trap processing](../../assets/monitoring-resources/passive-monitoring/kcentreontrapd_schema.png)

## 1. Sender settings

Check the configuration of the device or application that sends the trap: the destination IP address or DNS name (it
must be the poller that monitors the host), the SNMP community and the SNMP version.

## 2. Firewall and routing

Check the network firewalls, the local firewall of the poller and any specific routing. If firewalls, port translation
or address translation are in place, make sure the device can reach the poller on **UDP 162**.

Network probes, the debug of network devices (firewalls, routers) or `tcpdump`/Wireshark on the poller help you confirm
that the traps arrive:

```shell
tcpdump -n -i any udp port 162
```

## 3. snmptrapd

Check that the `snmptrapd` process is running and verify its options.

<details>
<summary>Enable the snmptrapd log</summary>

Edit the **/etc/sysconfig/snmptrapd** file and replace the `OPTIONS` line with:

```shell
# snmptrapd command line options
# OPTIONS="-On -d -t -n -p /var/run/snmptrapd.pid"
OPTIONS="-On -Lf /var/log/snmptrapd.log -p /var/run/snmptrapd.pid"
```

Restart the process to apply the change. All received traps are now written to **/var/log/snmptrapd.log**.

:::danger

Disable the log again once you have finished: the log file can grow very quickly.

:::

</details>

If you filter by SNMP community, check the allowed communities in **/etc/snmp/snmptrapd.conf**.

If the traps do not appear in the log, check that the process listens on UDP port 162 for remote devices:

```shell
netstat -ano | grep 162
```

The result must look like:

```shell
udp        0      0 0.0.0.0:162             0.0.0.0:*                           off (0.00/0/0)
```

If not, change the listening port of the process.

## 4. centreontrapdforward

Check that `snmptrapd` forwards the traps to `centreontrapdforward`. The file **/etc/snmp/snmptrapd.conf** must contain:

```shell
traphandle default su -l centreon -c "/usr/share/centreon/bin/centreontrapdforward"
```

If the path is wrong, correct it and restart `snmptrapd`. When it works, files appear in the buffer directory
(by default **/var/spool/centreontrapd/**) when traps are received.

## 5. centreontrapd

The `centreontrapd` daemon links each trap to the passive services of the host sending it, using the IP address or DNS
name of the device. Check that it is running and check its configuration.

<details>
<summary>Enable the debug mode of centreontrapd</summary>

Edit the file **/etc/sysconfig/centreontrapd**:

```shell
vi /etc/sysconfig/centreontrapd
```

Set the **severity** option to **debug**:

```shell
OPTIONS="--logfile=/var/log/centreon/centreontrapd.log --severity=debug --config=/etc/centreon/conf.pm  --config-extra=/etc/centreon/centreontrapd.pm"
```

Restart **centreontrapd**:

```shell
systemctl restart centreontrapd
```

The processing of each trap is now detailed in **/var/log/centreon/centreontrapd.log**.

</details>

:::tip

Most problems at this stage come from a trap database that was not generated after a change, or from a host whose
address does not match the address the trap comes from. See
[Apply the changes](./monitoring-with-snmp-traps.md#apply-the-changes).

:::

## 6. Gorgone

The `gorgoned` daemon must be running to pass the information from `centreontrapd` to the monitoring engine as external
commands. You can enable its debug mode in <Breadcrumb crumbs={["Administration", "Parameters", "Debug"]} /> and restart
the process.

If no external commands reach the monitoring engine, check the path of `$cmdFile` in the **/etc/centreon/conf.pm**
configuration file. On a central server, the path must be **/var/lib/centreon/centcore.cmd**.

## 7. Monitoring engine

The monitoring engine receives the external commands from Gorgone and changes the status and output of the passive
service. Check the engine log, **/var/log/centreon-engine/centengine.log**. You should find lines like:

```shell
[1352838428] EXTERNAL COMMAND: PROCESS_SERVICE_CHECK_RESULT;i-vertix-Server;Traps-SNMP;2;Critical problem
[1352838433] PASSIVE SERVICE CHECK: i-vertix-Server;Traps-SNMP;2;Critical problem
```

:::warning[Clock synchronization]

If only the external command appears, but not the passive check (`PASSIVE SERVICE CHECK`), the clocks of the servers are
probably not synchronized. If the server is late, the command is processed later; if it is ahead, the command is
ignored. Make sure all servers are synchronized with NTP.

:::
