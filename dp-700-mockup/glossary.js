/**
 * DP-700 (Microsoft Fabric Data Engineer Associate) Glossary
 * Categorized list of in-scope Fabric services, items, and concepts
 */

const GLOSSARY = [
  {
    category: "Core Platform",
    icon: "M4 4h16v16H4z",
    color: "#3ddc97",
    services: [
      { name: "Microsoft Fabric", desc: "A unified SaaS analytics platform that brings data engineering, data warehouse, data integration, real-time analytics, Data Science, and Power BI into a single tenant-shared environment with one capacity billing model." },
      { name: "Workspace", desc: "The container and collaboration boundary for Fabric items. Roles (Admin, Member, Contributor, Viewer) control access; workspaces are assigned to capacities and can be attached to Git repos and deployment pipeline stages." },
      { name: "Capacity (F SKU)", desc: "The compute/billing unit that powers Fabric workloads, measured in Capacity Units (CU). F SKUs replace separate per-service clusters; capacity can be shared, scaled, paused, and is the isolation boundary between environments." },
      { name: "OneLake", desc: "Fabric's unified, lake-centric storage - one copy of all organizational data, built on Delta Parquet, ADLS Gen2-compatible, accessible by every Fabric engine via shortcuts and ABFSS-style paths." },
      { name: "Shortcuts", desc: "References (pointers, not copies) to data in OneLake, ADLS Gen2, S3, Google Cloud Storage, or other lakehouses. Enable zero-copy sharing of data across workspaces and engines." },
      { name: "Domains", desc: "Organizational groupings of related workspaces (e.g., Finance, Sales) that enable delegated governance: domain admins manage related workspaces centrally, filtering the portal experience per business area." },
      { name: "Deployment Pipelines", desc: "Fabric's CI/CD item for promoting content across Development, Test, and Production stages. Assign a workspace per stage, use selective deployment, and define deployment rules (e.g., changing connections per stage)." },
      { name: "Git Integration", desc: "Connects workspaces to Azure DevOps or GitHub for source control of Fabric items. Each item is stored in its own folder (item-metadata.json + definition), enabling branches, commits, pull requests, and version rollback." },
      { name: "Admin Portal / Tenant Settings", desc: "Central administration for governance: who can create workspaces and item types, Git and deployment policies, export/sharing controls, and OneLake/external data sharing approvals." }
    ]
  },
  {
    category: "Data Engineering",
    icon: "M9 4h6v4H9zM4 9h16v11H4z",
    color: "#4aa3e8",
    services: [
      { name: "Lakehouse", desc: "A Fabric item combining a data lake (Files) with a relational metastore of Delta tables (Tables), medallion-architecture friendly, accessed by Spark, the SQL analytics endpoint, and other engines." },
      { name: "Data Warehouse", desc: "A SQL-native, transactional relational warehouse for classic enterprise warehousing: T-SQL DDL/DML, CTAS, COPY INTO, statistics, concurrency, and full SQL query experience separate from a lakehouse." },
      { name: "SQL Analytics Endpoint", desc: "The auto-generated, read-only SQL endpoint over a lakehouse's Delta tables. Lets analysts run T-SQL queries and build models on file-based data without Spark." },
      { name: "Apache Spark Notebooks", desc: "Interactive PySpark/Scala/Spark SQL code environments for data engineering and data science, running on Spark pools with notebook widgets, %run, and notebookutils.notebook.reference for code reuse." },
      { name: "Spark Environments / Pools", desc: "Custom Spark compute attached to workspaces: choose node size (memory-optimized etc.), autoscaling, dynamic executor allocation, runtime versions, and libraries; must be published for changes to take effect. Starter pools are predefined and not resizable." },
      { name: "Data Factory (Pipelines)", desc: "Cloud-scale orchestration: Copy activities, Dataflow and Notebook activities, control flow (ForEach, If Condition, Lookup, Fail), parameters/variables, and schedule, tumbling window, storage event, and custom event triggers." },
      { name: "Dataflows Gen2", desc: "Power Query-based, low-code ETL with 200+ connectors, staging with the enhanced compute engine, incremental refresh, and multiple destinations (lakehouse, warehouse, KQL, Azure SQL DB) in one dataflow." },
      { name: "Copy Activity", desc: "The high-throughput bulk data movement activity in pipelines - the recommended tool for moving large file/table volumes into a lakehouse or warehouse with minimal configuration." },
      { name: "Data Pipeline Triggers", desc: "Schedule (fixed cadence, e.g., daily at 01:00), Tumbling window (contiguous, stateful intervals with backfill), Storage event (fires on file created under a path, exposing the file name), and Custom event (Service Bus driven)." },
      { name: "On-premises Data Gateway", desc: "The bridge that lets Dataflows Gen2 and pipelines reach on-premises/private network sources securely. Gateway version issues are a common cause of long-running refresh failures." }
    ]
  },
  {
    category: "Real-Time Intelligence",
    icon: "M13 2L4 14h6l-1 8 9-12h-6z",
    color: "#2dd4bf",
    services: [
      { name: "Eventstream", desc: "Real-time ingestion and routing: connects sources (Azure Event Hubs, IoT, sample data) to destinations (Eventhouses, lakehouses, KQL/Reflex/Activator) with in-stream transformations and derived streams." },
      { name: "Eventhouse", desc: "The real-time analytics database infrastructure hosting KQL databases, optimized for high-volume, streaming, time-series data." },
      { name: "KQL Database", desc: "Stores streaming/real-time data queried with Kusto Query Language - the engine of choice for sub-second telemetry, logs, and clickstream analytics in Fabric." },
      { name: "Activator (Data Activator)", desc: "A no-code rules engine that monitors changing/streaming data and triggers actions automatically - alerts, Teams messages, Power Automate flows, or even writing back - when conditions or thresholds are met." },
      { name: "Real-Time Hub", desc: "The central Fabric experience to discover, manage, and monitor all real-time data streams and events flowing through the tenant." },
      { name: "Spark Structured Streaming", desc: "Spark's streaming API for processing data continuously as it arrives (micro-batch or continuous), used in notebooks for near-real-time lakehouse ingestion." },
      { name: "Mirroring / CDC", desc: "Near-real-time replication of operational database data (Azure SQL, Snowflake, Cosmos DB, etc.) into OneLake as Delta tables, keeping analytics copies continuously current." }
    ]
  },
  {
    category: "Security & Governance",
    icon: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z",
    color: "#4caf50",
    services: [
      { name: "Workspace Roles", desc: "Admin (full control incl. membership/capacity), Member (manage/share), Contributor (create/edit, no sharing), Viewer (read/interact only). Coarse-grained: they apply to ALL items in the workspace." },
      { name: "Item Permissions", desc: "Granular, per-item sharing that follows least privilege - grant one user access to a single lakehouse, report, or warehouse without exposing the workspace." },
      { name: "Row-Level Security (RLS)", desc: "T-SQL security predicates bound with CREATE SECURITY POLICY that filter table rows per user/group (e.g., each rep sees only their region)." },
      { name: "Column-Level Security (CLS)", desc: "GRANT-based control that hides entire columns (e.g., MedicalHistory, CreditCardNumber) from unauthorized users while keeping other columns visible." },
      { name: "Dynamic Data Masking (DDM)", desc: "Masks column values in query results (default(), email(), partial()) for unauthorized users; GRANT UNMASK reveals the real data. Example: partial(0,'XXXX-XXXX-XXXX-',4) for credit cards." },
      { name: "Sensitivity Labels", desc: "Microsoft Purview Information Protection labels (e.g., Highly Confidential) that classify and protect Fabric items, inherit downstream, and persist in exports for encryption and DLP." },
      { name: "Compute vs Workspace Permissions", desc: "Warehouse querying requires compute-level (T-SQL GRANT) permissions in addition to workspace/item access - a Viewer with only item Read still cannot SELECT without GRANT." },
      { name: "Managed Private Endpoints", desc: "Fabric-managed private connectivity to Azure data services behind firewalls, keeping traffic on the Microsoft backbone without public internet exposure." },
      { name: "External Data Sharing Approvals", desc: "Tenant admin control over inbound/outbound cross-tenant OneLake shortcuts, with approval workflows governing data leaving the organizational boundary." },
      { name: "Endorsement", desc: "Certifies trust: Promoted (creator-endorsed) and Certified (validated by a central authority) badges on semantic models and items, plus the endorsement governance process." }
    ]
  },
  {
    category: "Monitoring & Optimization",
    icon: "M3 12h4l3-8 4 16 3-8h4",
    color: "#f59e0b",
    services: [
      { name: "Monitoring Hub", desc: "The central Fabric operations surface: run history and status for pipelines, dataflows, Spark applications, eventstreams, semantic model refreshes - filter by status and start time to find failures and slow runs." },
      { name: "Capacity Metrics App", desc: "The Microsoft Fabric Capacity Metrics Power BI app: CU consumption per item/workload over time, utilization timepoints, overage, and throttling analysis for capacity rightsizing." },
      { name: "Query Insights", desc: "Warehouse monitoring that lists executed T-SQL queries with duration, CPU, status, and user - the place to find long-running or slow dashboard queries." },
      { name: "Alerts & Notifications", desc: "Activator rules for data-driven alerts; pipeline Office 365 Outlook / Teams activities on failure paths; Monitor hub for operational visibility - combine monitoring with automated notification." },
      { name: "OPTIMIZE (Table Maintenance)", desc: "Delta Lake compaction that consolidates many small Parquet files into larger ones - the primary fix for small-file query degradation. Schedule it via pipelines for automated maintenance." },
      { name: "V-Order", desc: "Fabric's default Parquet layout optimization (sorting, encoding, compression) that maximizes read performance across engines; disable via spark.microsoft.delta.vOrder.enabled when data is already V-ordered." },
      { name: "Optimize Write", desc: "Spark setting that controls output file sizes on write, producing fewer and larger files to prevent small-file problems - default-on in Fabric Spark sessions." },
      { name: "VACUUM", desc: "Removes obsolete Delta files beyond the retention window, reclaiming OneLake storage after heavy updates/inserts while preserving time travel within retention." },
      { name: "Delta Time Travel", desc: "Query a table AS OF a previous version or timestamp to see historical data or audit accidental changes - an ACID benefit of the Delta format." },
      { name: "Native Execution Engine", desc: "Environment setting that accelerates Spark queries/transformations on Delta data without code changes; UDF-heavy queries may need the traditional Spark engine instead." },
      { name: "High Concurrency Mode", desc: "Shares one running Spark session across multiple users/sessions, reducing cold-start overhead and CU cost for small interactive workloads." },
      { name: "Dynamic Allocation & Autoscale", desc: "Spark pool settings that add/remove executors and nodes based on workload - the fix for inefficient resource allocation and shared-resource contention (vs static/fixed allocation)." },
      { name: "Enhanced Compute Engine (Dataflow)", desc: "Dataflow Gen2 setting that parallelizes and speeds up transformations, especially with lakehouse staging - the first lever for slow large dataflow refreshes." },
      { name: "Throttling / Smoothing", desc: "When capacity CUs are exhausted, Fabric delays and queues requests rather than failing them - symptoms are stalled interactive queries. Remedies: scale up, separate workloads, or isolate noisy neighbors." }
    ]
  },
  {
    category: "Data Modeling & BI",
    icon: "M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z",
    color: "#a78bfa",
    services: [
      { name: "Semantic Model", desc: "The Power BI data model (tables, relationships, measures) that reports consume; supports incremental refresh, refresh scheduling, and endorsement." },
      { name: "Star Schema", desc: "Dimensional modeling pattern for the gold layer: a central fact table of measures surrounded by denormalized dimension tables - the standard shape for BI reporting." },
      { name: "Medallion Architecture", desc: "Progressive data quality layers: Bronze (raw, as-landed), Silver (validated, deduplicated), Gold (curated, business-ready) - commonly implemented as lakehouse layers." },
      { name: "Incremental Refresh / Watermark", desc: "Load only rows changed since the last run by tracking a watermark column (ModifiedDate / last ID), dramatically reducing transfer and processing versus full reloads." },
      { name: "Direct Lake", desc: "Power BI storage mode that queries lakehouse Delta tables directly with near-in-memory performance without import duplication." }
    ]
  },
  {
    category: "SQL & Warehouse Patterns",
    icon: "M8 4h8v2H8zM4 8h16v12H4z",
    color: "#5ae8ae",
    services: [
      { name: "COPY INTO", desc: "The recommended high-throughput T-SQL bulk-load command for ingesting staged files (CSV/Parquet) into warehouse tables." },
      { name: "CTAS (CREATE TABLE AS SELECT)", desc: "Minimally logged, parallel load/reorganization pattern that also builds fresh statistics - preferred over row-by-row INSERT for large weekly rebuilds." },
      { name: "TRY/CATCH & Transactions", desc: "T-SQL error handling: BEGIN TRANSACTION in the TRY block, COMMIT on success, ROLLBACK in CATCH - remember COMMIT without a preceding BEGIN silently fails." },
      { name: "Statistics", desc: "Warehouse query-planner metadata. Stale statistics after large inserts cause slow plans - update them; CTAS regenerates automatically." },
      { name: "SQL Database Projects", desc: "SDK-style database projects in VS Code/Visual Studio manage warehouse schema as code: import the schema, commit to Git, and deploy changes with revert-by-commit rollback." }
    ]
  }
];

if (typeof window !== 'undefined') {
  window.GLOSSARY = GLOSSARY;
}
