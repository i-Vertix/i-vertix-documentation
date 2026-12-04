---
id: backup-Backup
title: Backup
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

The built-in backup of the i-Vertix central server saves the monitoring databases and the configuration files of the
central server on a daily basis. Optionally, backups can be copied to a remote server via SCP. This page explains how
the backup works, how to configure it and how to restore a central server from a backup.

## How it works

### Daily execution

The backup script is executed daily by a cron job located in **/etc/cron.d/centreon**:

```text
##########################
# Cron for i-vertix-Backup
30 3 * * * root /usr/share/centreon/cron/centreon-backup.pl >> /var/log/centreon/centreon-backup.log 2>&1
```

Every day at 3:30 AM, the backup script checks whether a backup is planned for the current day.

### Backup types

There are two types of backup: database backup and configuration files backup.

#### Database backup

The database backup covers the **centreon** and **centreon_storage** databases. Two methods are available:

- **Dump**: the `mysqldump` command is used to back up the databases. Be careful, `mysqldump` can take a long time on
  large databases.
- **LVM Snapshot**: a binary copy of the MariaDB files is made. You need a dedicated logical volume for MariaDB
  (i.e. `/var/lib/mysql`) and 1 GB of free space in its volume group.

Backup file names:

- `YYYY-MM-DD-centreon.sql.gz`
- `YYYY-MM-DD-centreon_storage.sql.gz`

#### Configuration files backup

All configuration files of the central server can be saved: MariaDB, Apache, PHP, SNMP, centreon and centreon-broker.

Backup file names:

- `YYYY-MM-DD-centreon-engine.tar.gz` (centreon-engine configuration files)
- `YYYY-MM-DD-central.tar.gz` (other configuration files)

## Configuration

Navigate to <Breadcrumb crumbs={["Administration", "Parameters", "Backup"]} />.

![Backup options](../../assets/administration/backup/backup-options-form.png)

### General options

- <ImageCounter num={1} disableMargin /> **Backup enabled**: enables or disables the backup.
- <ImageCounter num={2} disableMargin /> **Backup directory**: directory where the backups are stored (by default `/var/cache/centreon/backup`).
- <ImageCounter num={3} disableMargin /> **Temporary directory**: directory used during the backup process (by default `/tmp/backup`).

:::warning

The **Temporary directory** cannot be a sub-folder of the **Backup directory**.

:::

### Database options

- <ImageCounter num={4} disableMargin /> **Backup database centreon**: backs up the `centreon` (configuration) database.
- <ImageCounter num={5} disableMargin /> **Backup database centreon_storage**: backs up the `centreon_storage` (real-time and performance data) database.
- <ImageCounter num={6} disableMargin /> **Backup type**: **Dump** or **LVM Snapshot** (see [Backup types](#backup-types)).
- <ImageCounter num={7} disableMargin /> **Full backup**: the days of the week on which a full backup is made.
- <ImageCounter num={8} disableMargin /> **Partial backup**: the days of the week on which a partial backup is made (only available with **LVM Snapshot**).
- <ImageCounter num={9} disableMargin /> **Backup retention**: how many days backups are kept.

### Configuration files options

- <ImageCounter num={10} disableMargin /> **Backup configuration files**: enables the backup of the configuration files.
- <ImageCounter num={11} disableMargin /> **MySQL configuration file path**: path of the MariaDB configuration file.

### Export options

- <ImageCounter num={12} disableMargin /> **SCP export enabled**: copies the backups to a remote server via SCP.
- <ImageCounter num={13} disableMargin /> **Remote user**: user used for the SCP export.
- <ImageCounter num={14} disableMargin /> **Remote host**: remote host of the SCP export.
- <ImageCounter num={15} disableMargin /> **Remote directory**: directory on the remote host where the backups are copied.

Click **Save** to apply your changes.

:::tip

Keep a copy of your backups outside of the central server (for example with the SCP export). A backup stored only on
the server it protects is lost together with the server.

:::

## Restore the central server

The restore process is divided into two main steps:

1. Reinstall the i-Vertix platform following the installation documentation. Do not forget to update the system.
2. Restore the configuration files and the databases as described below.

:::danger[Destructive operation]

Restoring the databases drops the existing `centreon` and `centreon_storage` databases. Only restore on a freshly
reinstalled server with the **same i-Vertix version** as the backup.

:::

### Configuration files restore

Before restoring the databases, restore the configuration files:

```shell
cd /var/cache/centreon/backup/
tar -xvf YYYY-MM-DD-central.tar.gz
cd central/etc/centreon/
cp -r * /etc/centreon/
```

### Databases restore

Once the server has been reinstalled (**same i-Vertix version**), recreate the databases with the following commands:

```sql
DROP DATABASE centreon;
DROP DATABASE centreon_storage;
CREATE DATABASE centreon;
CREATE DATABASE centreon_storage;
```

Then unzip the dumps and load them into the newly created databases:

```shell
cd /var/cache/centreon/backup/
gzip -d YYYY-MM-DD-centreon.sql.gz
mysql centreon < YYYY-MM-DD-centreon.sql
gzip -d YYYY-MM-DD-centreon_storage.sql.gz
mysql centreon_storage < YYYY-MM-DD-centreon_storage.sql
```

This may take a while due to the size of the `centreon_storage` database.

:::info

The database password is stored in the configuration files restored previously, for example in the
`$mysql_passwd` field of `/etc/centreon/conf.pm`. If no password is defined for the MariaDB `root` user, you can
connect to the database with the `mysql` command only.

:::

### SSH keys restore

This step restores the SSH keys of the **centreon** and **centreon-engine** users in a distributed environment.
The restoration must be done manually: extract the archive into a temporary directory and move the files one by one
to their location:

```shell
cd /var/cache/centreon/backup/
tar -xvf YYYY-MM-DD-centreon-engine.tar.gz
cd central/ssh/
mkdir -p /var/spool/centreon/.ssh/
chmod 700 /var/spool/centreon/.ssh/
cp -p id_rsa /var/spool/centreon/.ssh/
cp -p id_rsa.pub /var/spool/centreon/.ssh/
```

Connection test from central to poller:

```shell
su - centreon
ssh <poller_ip_address>
```

Answer `yes` to the question to add the poller's SSH fingerprint on the central server.

:::note

These operations are only required in a distributed environment (central server with pollers).

:::

### Plugins restore

The plugins are saved in the `YYYY-MM-DD-centreon-engine.tar.gz` archive. The restoration must be done manually:
extract the archive into a temporary directory and move the files to their location. On each poller, run:

```shell
cd /var/cache/centreon/backup/
tar -xvf YYYY-MM-DD-centreon-engine.tar.gz
cd central/plugins
cp -pRf * /usr/lib64/nagios/plugins/
```

### Init script restore

Some checks (for example Oracle or SAP) require environment variables to be added to the init script of the
monitoring engine. If you changed this init script, restore it: extract the archive into a temporary directory and move
the files to their location:

```shell
cd /var/backup
tar -xvf YYYY-MM-DD-centreon-engine.tar.gz
cd backup
cp init_d_centengine /etc/init.d/centengine
```

### Monitoring agent restore

If you use NRPE or NSCA agents, reinstall them and restore their configuration:

```shell
cd /var/backup
tar -xvf YYYY-MM-DD-centreon-engine.tar.gz
cd backup/etc
cp nrpe.cfg /etc/centreon-engine/
cp nsca.cfg /etc/centreon-engine/
```

:::note

This step is only required if you use these monitoring agents.

:::

### Generate the monitoring engine configuration

As a last step, export the configuration of the central server and the pollers from the monitoring interface
(<Breadcrumb crumbs={["Configuration", "Pollers"]} />, **Export configuration**).

### Graphs rebuild

Once your monitoring platform is restored and working, rebuild the RRD files to restore all performance graphs, as
described in [Data](./data.md).

:::tip[Done]

Your server is now restored.

:::