The plugin pack connects to the SQL Server instance with a dedicated monitoring login (host macros
`MSSQL-USERNAME` and `MSSQL-PASSWORD`). The login does not need `sysadmin` rights and gets no access to table data:
it only reads performance counters, the list of databases and a few tables of `msdb`.

The setup script creates this login and grants exactly the permissions the checks need.

* Supported versions: Microsoft SQL Server **2014** (12.x) to **2025**; 2022 and later get the narrower permission
  `VIEW SERVER PERFORMANCE STATE`, see [Granted permissions](#granted-permissions)
* Run it as `sysadmin` (e.g. in SQL Server Management Studio or with `sqlcmd`)
* It can be run again at any time, e.g. after changing its options or after an upgrade of SQL Server: existing logins,
  users, roles and permissions are kept

:::tip

Use a Windows (domain) login whenever possible: no password is stored in SQL Server, and password policies and lockouts
are handled by the domain.

:::

### Create the monitoring login

1. Download the script [ivertix_mssql_monitoring_login.sql](../assets/scripts/ivertix_mssql_monitoring_login.sql)
   (or copy it from [below](#setup-script))
2. Adapt the variables of the *settings* block at the top of the script (see [Options](#options))
3. Run the script as `sysadmin` on the SQL Server instance, e.g.

   ```shell
   sqlcmd -S <server>\<instance> -E -i ivertix_mssql_monitoring_login.sql
   ```

4. Check the result: the script prints every step and ends with a list of the permissions granted to the login and
   its role
5. Set the host macros of the SQL Server host in i-Vertix:
   * `MSSQL-USERNAME`: the login, for a Windows login in the form `DOMAIN\user`
   * `MSSQL-PASSWORD`: its password
   * `MSSQL-PORT`: the TCP port of the instance (default `1433`)

On an *Always On availability group*, run the script on every replica: logins and server permissions are not
replicated.

### Options

| Variable | Default | Description |
|----------|---------|-------------|
| `@login` | `DOMAIN\monitoring-user` | Login to create or to use. A name with a backslash (`DOMAIN\user`) creates a Windows login, any other name a SQL login |
| `@password` | `NULL` | Password of a SQL login (required for a SQL login, ignored for a Windows login). The password policy of Windows applies (`CHECK_POLICY = ON`) |
| `@role` | `iVertix` | Name of the server role and of the database roles in `msdb` and `master` that get the permissions |
| `@mode_tables` | `0` | `1`: also grant `VIEW ANY DEFINITION`, needed by the service template [MS SQL Tables](#database-mssql-tables) |
| `@underlying_disk` | `0` | `1`: also grant `EXECUTE` on `master.sys.xp_fixeddrives`, needed by [MS SQL Databases size](#database-mssql-databases-size) with the option `--check-underlying-disk` |
| `@cleanup_legacy` | `0` | `1`: remove the permissions, roles and users created by the previous setup script (2020), see [Migrate from the previous script](#migrate-from-the-previous-script) |

:::warning

The service template *MS SQL Databases size* uses `--check-underlying-disk` by default (macro `EXTENDED-OPTIONS`).
Either run the script with `@underlying_disk = 1`, or remove the option from the macro of the services.

:::

### Granted permissions

The permissions are granted to roles, the login is made a member of them.

| Permission | Granted to | Needed by |
|------------|------------|-----------|
| `VIEW SERVER PERFORMANCE STATE` (SQL Server 2022 and later) | Server role | Cache hitratio, Dead locks, Locks wait, Page Life Expectancy, Transactions, Blocked processes, Connected users |
| `VIEW SERVER STATE` (SQL Server 2014 – 2019) | Server role | The same checks: older versions do not have `VIEW SERVER PERFORMANCE STATE` |
| `VIEW ANY DATABASE` | Server role | Backup age, service discovery (list of databases). Usually already granted to `public` |
| `CONNECT ANY DATABASE` | Server role | Databases size, Tables: access to every database, also to databases created later, without a user in each database |
| `VIEW ANY DEFINITION` | Server role | Tables (only with `@mode_tables = 1`) |
| `SELECT` on `dbo.sysjobs`, `dbo.sysjobhistory` | Role in `msdb` | Failed jobs |
| `SELECT` on `dbo.backupset` | Role in `msdb` | Backup age |
| `EXECUTE` on `sys.xp_fixeddrives` | Role in `master` | Databases size with `--check-underlying-disk` (only with `@underlying_disk = 1`) |

*MS SQL Connection time* needs no permission besides the login. The services *MS SQL custom SQL* and *MS SQL collection*
run your own statements: grant the login read access to the objects they query.

The script no longer grants `ALTER TRACE`, `EXECUTE` on whole databases, `VIEW DATABASE STATE` or `VIEW DEFINITION`
per database, and no `VIEW SERVER STATE` on SQL Server 2022 and later.

:::info[SQL Server 2014 – 2019]

`VIEW SERVER PERFORMANCE STATE` exists since SQL Server 2022, so on older versions the script grants
`VIEW SERVER STATE` instead. It is wider: besides the performance counters, the login can also see the sessions, the
statements and the query plans of other users (still no table data). After an upgrade to SQL Server 2022 or later, run
the script again: it grants `VIEW SERVER PERFORMANCE STATE` and revokes `VIEW SERVER STATE`.

SQL Server 2012 and older are not supported: they have no `CONNECT ANY DATABASE`, the script stops with an error.

:::

### Migrate from the previous script

The setup script of 2020 granted wider permissions (`ALTER TRACE`, `VIEW SERVER STATE`) and created a role and a user
for the monitoring login in every database, including `model`, so every database created since then has them as well.

Run the new script once with `@cleanup_legacy = 1` to remove them:

* `ALTER TRACE` and `VIEW SERVER STATE` are revoked from the login
* In every database except `master`, `tempdb` and `msdb`: the permissions `EXECUTE`, `VIEW DATABASE STATE` and
  `VIEW DEFINITION` are revoked from the role named like `@role`, the login is removed from it, the role is dropped
  once it has no members left, and the database user of the login is dropped
* Offline and read-only databases and secondary replicas of an availability group are skipped (secondaries get the
  change from the primary); a database that cannot be cleaned up is reported and the script continues

:::warning

The cleanup drops the database user of the monitoring login in every user database. Do not use it if the login has
other tasks in these databases.

:::

### Setup script

```sql title="ivertix_mssql_monitoring_login.sql"
/*******************************************************************
  i-Vertix monitoring login for Microsoft SQL Server 2014 - 2025
  (replaces the setup script from 2020)

  Run as sysadmin. The script is idempotent: it can be run again,
  e.g. after changing the options below or after an upgrade of
  SQL Server to 2022 or later.

  Permissions given (read-only, no access to table data):

    server role [iVertix]
      VIEW SERVER PERFORMANCE STATE  sys.dm_os_performance_counters, sysprocesses
        (SQL Server 2022 and later)  (cache-hitratio, dead-locks, locks-waits,
                                     page-life-expectancy, transactions,
                                     blocked-processes, connected-users)
      VIEW SERVER STATE              the same on SQL Server 2014 - 2019, which
        (SQL Server 2014 - 2019)     have no VIEW SERVER PERFORMANCE STATE; also
                                     shows the statements and query plans of
                                     other sessions
      VIEW ANY DATABASE              sys.databases (list-databases, backup-age;
                                     normally already granted to public)
      CONNECT ANY DATABASE           USE <database> without a user in every
                                     database, new databases included
                                     (databases-size, tables)
      VIEW ANY DEFINITION            optional, only for mode tables
                                     (@mode_tables = 1)

    msdb database role [iVertix]
      SELECT ON dbo.sysjobs, dbo.sysjobhistory   (failed-jobs)
      SELECT ON dbo.backupset                    (backup-age)

    master database role [iVertix]
      EXECUTE ON sys.xp_fixeddrives  optional, only for databases-size
                                     --check-underlying-disk
                                     (@underlying_disk = 1)

  Not given any more: ALTER TRACE, GRANT EXECUTE (database wide),
  VIEW DATABASE STATE, VIEW DEFINITION per database, and
  VIEW SERVER STATE on SQL Server 2022 and later.

  It is strongly recommended to use Windows authentication.
*******************************************************************/
SET NOCOUNT ON;

/*************************** settings *****************************/
DECLARE @login           sysname       = N'DOMAIN\monitoring-user'; -- Windows login (DOMAIN\user) or SQL login
DECLARE @password        nvarchar(128) = NULL;      -- only for a SQL login
DECLARE @role            sysname       = N'iVertix';
DECLARE @mode_tables     bit           = 0;         -- 1: mode tables is used (VIEW ANY DEFINITION)
DECLARE @underlying_disk bit           = 0;         -- 1: databases-size --check-underlying-disk is used (xp_fixeddrives)
DECLARE @cleanup_legacy  bit           = 0;         -- 1: remove the grants, roles and users of the 2020 script
/*********** NO NEED TO CHANGE ANYTHING BELOW THIS LINE ************/

DECLARE @qlogin  nvarchar(258) = QUOTENAME(@login);
DECLARE @qrole   nvarchar(258) = QUOTENAME(@role);
DECLARE @sql     nvarchar(max);
DECLARE @exec    nvarchar(400);
DECLARE @db      sysname;
DECLARE @user    sysname;
DECLARE @grants  nvarchar(max);
DECLARE @major   int           = ISNULL(CAST(SERVERPROPERTY('ProductMajorVersion') AS int), 0); -- NULL before 2012
-- VIEW SERVER PERFORMANCE STATE exists since SQL Server 2022 (16.x), older versions need VIEW SERVER STATE
DECLARE @state   nvarchar(40)  = CASE WHEN @major >= 16 THEN N'VIEW SERVER PERFORMANCE STATE' ELSE N'VIEW SERVER STATE' END;

IF @major < 12
BEGIN
    RAISERROR(N'SQL Server 2014 (12.x) or later is required for CONNECT ANY DATABASE.', 16, 1);
    RETURN;
END;
IF @major < 16
    PRINT N'SQL Server ' + CAST(SERVERPROPERTY('ProductVersion') AS nvarchar(40))
        + N': VIEW SERVER STATE is granted, VIEW SERVER PERFORMANCE STATE needs SQL Server 2022 or later.';

/* 1. login */
IF NOT EXISTS (SELECT 1 FROM sys.server_principals WHERE name = @login)
BEGIN
    IF CHARINDEX(N'\', @login) > 0
        SET @sql = N'CREATE LOGIN ' + @qlogin + N' FROM WINDOWS WITH DEFAULT_DATABASE = [master], DEFAULT_LANGUAGE = [us_english];';
    ELSE
    BEGIN
        IF ISNULL(@password, N'') = N''
        BEGIN
            RAISERROR(N'@password is required for a SQL login.', 16, 1);
            RETURN;
        END;
        SET @sql = N'CREATE LOGIN ' + @qlogin + N' WITH PASSWORD = ' + QUOTENAME(@password, N'''')
                 + N', CHECK_POLICY = ON, DEFAULT_DATABASE = [master], DEFAULT_LANGUAGE = [us_english];';
    END;
    EXEC master.sys.sp_executesql @sql;
    PRINT N'Login ' + @qlogin + N' created.';
END
ELSE
    PRINT N'Login ' + @qlogin + N' already exists.';

/* 2. server role and server permissions (must run in master) */
SET @sql = N'IF NOT EXISTS (SELECT 1 FROM sys.server_principals WHERE name = @r AND type = ''R'')
    CREATE SERVER ROLE ' + @qrole + N';
GRANT ' + @state + N' TO ' + @qrole + N';'
    -- after an upgrade to SQL Server 2022 or later: replace the wider VIEW SERVER STATE of an earlier run
    + CASE WHEN @major >= 16 THEN N'
REVOKE VIEW SERVER STATE FROM ' + @qrole + N';' ELSE N'' END + N'
GRANT VIEW ANY DATABASE TO ' + @qrole + N';
GRANT CONNECT ANY DATABASE TO ' + @qrole + N';'
    + CASE WHEN @mode_tables = 1 THEN N'
GRANT VIEW ANY DEFINITION TO ' + @qrole + N';' ELSE N'' END + N'
IF NOT EXISTS (
    SELECT 1 FROM sys.server_role_members rm
    JOIN sys.server_principals r ON r.principal_id = rm.role_principal_id
    JOIN sys.server_principals m ON m.principal_id = rm.member_principal_id
    WHERE r.name = @r AND m.name = @l
)
    ALTER SERVER ROLE ' + @qrole + N' ADD MEMBER ' + @qlogin + N';';
EXEC master.sys.sp_executesql @sql, N'@l sysname, @r sysname', @l = @login, @r = @role;
PRINT N'Server role ' + @qrole + N' granted (' + @state + N') and ' + @qlogin + N' added.';

/* 3. database role in msdb (and master for xp_fixeddrives) */
DECLARE @targets TABLE (db sysname, grants nvarchar(max));
INSERT @targets VALUES (N'msdb', N'GRANT SELECT ON dbo.sysjobs TO {role};
GRANT SELECT ON dbo.sysjobhistory TO {role};
GRANT SELECT ON dbo.backupset TO {role};');
IF @underlying_disk = 1
    INSERT @targets VALUES (N'master', N'GRANT EXECUTE ON sys.xp_fixeddrives TO {role};');

DECLARE targets CURSOR LOCAL FAST_FORWARD FOR SELECT db, grants FROM @targets;
OPEN targets;
FETCH NEXT FROM targets INTO @db, @grants;
WHILE @@FETCH_STATUS = 0
BEGIN
    SET @exec = QUOTENAME(@db) + N'.sys.sp_executesql';

    -- reuse an existing user mapped to the login, whatever its name
    SET @user = NULL;
    EXEC @exec N'SELECT @u = name FROM sys.database_principals WHERE sid = SUSER_SID(@l);',
               N'@l sysname, @u sysname OUTPUT', @l = @login, @u = @user OUTPUT;
    IF @user IS NULL
    BEGIN
        SET @user = @login;
        SET @sql = N'CREATE USER ' + QUOTENAME(@user) + N' FOR LOGIN ' + @qlogin + N';';
        EXEC @exec @sql;
    END;

    SET @sql = N'IF DATABASE_PRINCIPAL_ID(@r) IS NULL
    CREATE ROLE ' + @qrole + N';
' + REPLACE(@grants, N'{role}', @qrole) + N'
IF NOT EXISTS (
    SELECT 1 FROM sys.database_role_members
    WHERE role_principal_id = DATABASE_PRINCIPAL_ID(@r) AND member_principal_id = DATABASE_PRINCIPAL_ID(@u)
)
    ALTER ROLE ' + @qrole + N' ADD MEMBER ' + QUOTENAME(@user) + N';';
    EXEC @exec @sql, N'@r sysname, @u sysname', @r = @role, @u = @user;
    PRINT N'Database ' + QUOTENAME(@db) + N': role ' + @qrole + N' granted, user ' + QUOTENAME(@user) + N' added.';

    FETCH NEXT FROM targets INTO @db, @grants;
END;
CLOSE targets;
DEALLOCATE targets;

/* 4. optional: remove what the 2020 script created */
IF @cleanup_legacy = 1
BEGIN
    SET @sql = N'REVOKE ALTER TRACE FROM ' + @qlogin + N';
REVOKE VIEW SERVER STATE FROM ' + @qlogin + N';';
    EXEC master.sys.sp_executesql @sql;
    PRINT N'Legacy server permissions ALTER TRACE and VIEW SERVER STATE revoked.';

    -- per database: role with EXECUTE / VIEW DATABASE STATE / VIEW DEFINITION and the user
    -- (the 2020 script also put both into model, so every database created since then has them)
    SET @sql = N'DECLARE @user sysname = (SELECT name FROM sys.database_principals WHERE sid = SUSER_SID(@l));
DECLARE @stmt nvarchar(max);
IF EXISTS (SELECT 1 FROM sys.database_principals WHERE name = @r AND type = ''R'')
BEGIN
    SET @stmt = N''REVOKE EXECUTE, VIEW DATABASE STATE, VIEW DEFINITION FROM '' + QUOTENAME(@r) + N'';'';
    IF @user IS NOT NULL AND EXISTS (
        SELECT 1 FROM sys.database_role_members
        WHERE role_principal_id = DATABASE_PRINCIPAL_ID(@r) AND member_principal_id = DATABASE_PRINCIPAL_ID(@user)
    )
        SET @stmt += N'' ALTER ROLE '' + QUOTENAME(@r) + N'' DROP MEMBER '' + QUOTENAME(@user) + N'';'';
    EXEC (@stmt);
    IF NOT EXISTS (SELECT 1 FROM sys.database_role_members WHERE role_principal_id = DATABASE_PRINCIPAL_ID(@r))
    BEGIN
        SET @stmt = N''DROP ROLE '' + QUOTENAME(@r) + N'';'';
        EXEC (@stmt);
    END;
END;
IF @user IS NOT NULL AND @user <> N''dbo''
BEGIN
    SET @stmt = N''DROP USER '' + QUOTENAME(@user) + N'';'';
    EXEC (@stmt);
END;';

    DECLARE dbs CURSOR LOCAL FAST_FORWARD FOR
        SELECT name FROM sys.databases
        WHERE name NOT IN (N'master', N'tempdb', N'msdb')
          AND state = 0
          AND is_read_only = 0
          AND ISNULL(sys.fn_hadr_is_primary_replica(name), 1) = 1   -- AG secondaries get it from the primary
        ORDER BY name;
    OPEN dbs;
    FETCH NEXT FROM dbs INTO @db;
    WHILE @@FETCH_STATUS = 0
    BEGIN
        SET @exec = QUOTENAME(@db) + N'.sys.sp_executesql';
        BEGIN TRY
            EXEC @exec @sql, N'@l sysname, @r sysname', @l = @login, @r = @role;
            PRINT N'Database ' + QUOTENAME(@db) + N': legacy role and user removed (if present).';
        END TRY
        BEGIN CATCH
            PRINT N'Database ' + QUOTENAME(@db) + N': cleanup failed: ' + ERROR_MESSAGE();
        END CATCH;
        FETCH NEXT FROM dbs INTO @db;
    END;
    CLOSE dbs;
    DEALLOCATE dbs;
END;

/* 5. summary */
SELECT N'server' AS scope, pr.name AS principal, pe.permission_name, pe.state_desc
FROM sys.server_permissions pe
JOIN sys.server_principals pr ON pr.principal_id = pe.grantee_principal_id
WHERE pr.name IN (@login, @role)
UNION ALL
SELECT N'msdb', pr.name, pe.permission_name + ISNULL(N' ON ' + OBJECT_NAME(pe.major_id, DB_ID(N'msdb')), N''), pe.state_desc
FROM msdb.sys.database_permissions pe
JOIN msdb.sys.database_principals pr ON pr.principal_id = pe.grantee_principal_id
WHERE pr.name = @role
UNION ALL
SELECT N'master', pr.name, pe.permission_name + ISNULL(N' ON ' + OBJECT_NAME(pe.major_id, DB_ID(N'master')), N''), pe.state_desc
FROM master.sys.database_permissions pe
JOIN master.sys.database_principals pr ON pr.principal_id = pe.grantee_principal_id
WHERE pr.name = @role
ORDER BY 1, 2, 3;

PRINT N'Done.';
```
