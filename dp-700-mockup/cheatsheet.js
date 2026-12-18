/**
 * DP-700 (Microsoft Fabric Data Engineer Associate) Cheatsheet
 * Quick Reference, Tips & Tricks - aligned to the official study guide
 * and the practice assessment case patterns (Spark, ETL, Fabric services)
 */

const CHEATSHEET = {
  examFacts: [
    { label: "Exam Code", value: "DP-700" },
    { label: "Certification", value: "Fabric Data Engineer Associate" },
    { label: "Duration", value: "~100 minutes" },
    { label: "Question Types", value: "Multiple choice, multiple select, scenario-based" },
    { label: "Passing Score", value: "700 / 1000 (scaled)" },
    { label: "Cost", value: "USD $165 (varies by region)" },
    { label: "Prerequisite", value: "None (hands-on Fabric experience expected)" },
    { label: "Validity", value: "1 year (free online renewal)" }
  ],
  domainWeight: [
    { domain: "Domain 1: Implement and manage an analytics solution", weight: "30-35%", tip: "Master workspace roles, item permissions, RLS/CLS/DDM, Git + deployment pipelines, and OneLake/shortcuts" },
    { domain: "Domain 2: Ingest and transform data", weight: "30-35%", tip: "Know WHEN to pick pipelines vs Dataflow Gen2 vs notebooks vs eventstreams, plus triggers, parameters, Delta/Spark, and T-SQL loading" },
    { domain: "Domain 3: Monitor and optimize an analytics solution", weight: "30-35%", tip: "Monitor hub, Capacity Metrics app, Activator, and the Spark/Delta optimization toolkit (OPTIMIZE, V-Order, pools)" }
  ],
  fabricWorkloads: [
    { workload: "Data Engineering", use: "Lakehouses, Spark notebooks, environments/pools, and data pipelines" },
    { workload: "Data Factory", use: "Pipelines, Dataflows Gen2, Copy activities, and on-prem gateways for ingestion & orchestration" },
    { workload: "Data Warehouse", use: "SQL-native enterprise warehousing with T-SQL, CTAS, and statistics" },
    { workload: "Real-Time Intelligence", use: "Eventstreams, Eventhouses/KQL databases, and Activator for streaming analytics" },
    { workload: "Data Science", use: "Notebooks, experiments, and models for training and scoring" },
    { workload: "Power BI", use: "Semantic models, reports, and Direct Lake over OneLake" },
    { workload: "Data Activator", use: "Rule-based alerts and automated actions on changing/streaming data" }
  ],
  workspaceRoles: [
    { role: "Admin", capabilities: "Full control: update/delete workspace, add/remove members, assign capacity, manage all items and sharing" },
    { role: "Member", capabilities: "Add members (not Admins), create/edit/share items, run pipelines and notebooks" },
    { role: "Contributor", capabilities: "Create and edit items, run notebooks/pipelines - CANNOT share items or manage members" },
    { role: "Viewer", capabilities: "Read and interact only (view reports, query SQL endpoints) - no edit, no share, no create" },
    { role: "Item permissions", capabilities: "Granular per-item sharing (e.g., one lakehouse) - the answer whenever 'least privilege' or 'without access to other items' appears" }
  ],
  securityFeatures: [
    { feature: "Row-Level Security (RLS)", useWhen: "Users must see only THEIR rows (region, department)", how: "CREATE SECURITY POLICY + predicate function; filter rows per user/group" },
    { feature: "Column-Level Security (CLS)", useWhen: "Only authorized users may access a sensitive COLUMN", how: "GRANT-based; other columns stay visible to everyone" },
    { feature: "Dynamic Data Masking (DDM)", useWhen: "Everyone queries the table, but unauthorized users see masked values", how: "ADD MASKED WITH (FUNCTION = 'partial/default/email()'); GRANT UNMASK to reveal" },
    { feature: "Object-level GRANT (T-SQL)", useWhen: "Group must query only ONE table (e.g., dbo.FactSales)", how: "GRANT SELECT ON dbo.FactSales - compute permission required, not just workspace role" },
    { feature: "Sensitivity Labels", useWhen: "Classify + protect data that travels (exports, downloads)", how: "Microsoft Purview labels; inherit downstream; persist outside Fabric" },
    { feature: "Managed Private Endpoints", useWhen: "Source blocks public access (firewalled Azure storage/SQL)", how: "Fabric-managed private connectivity over the Microsoft backbone" }
  ],
  itemComparison: [
    { item: "Lakehouse", format: "Delta Parquet files on OneLake", access: "Spark, SQL endpoint (read-only), Direct Lake", bestFor: "Open-format, medallion, Spark + BI on one copy" },
    { item: "Warehouse", format: "SQL-native relational store", access: "Full T-SQL (DDL/DML), query editor, query insights", bestFor: "Classic dimensional warehousing and reporting" },
    { item: "SQL Analytics Endpoint", format: "Read layer over lakehouse Delta tables", access: "T-SQL SELECT only", bestFor: "Analysts querying lakehouse data without Spark" },
    { item: "Eventhouse / KQL DB", format: "Streaming-optimized tables", access: "Kusto Query Language", bestFor: "Real-time telemetry, logs, clickstreams" },
    { item: "Semantic Model", format: "Power BI model (import/Direct Lake)", access: "Power BI reports, XMLA", bestFor: "Business-ready reporting layer over gold data" }
  ],
  ingestionDecision: [
    { tool: "Pipeline Copy activity", useWhen: "High-volume bulk file/table movement, minimal config, scale matters" },
    { tool: "Dataflow Gen2", useWhen: "Low-code Power Query transformations, business analysts, 30+ sources, multiple destinations" },
    { tool: "Data Factory pipeline (orchestration)", useWhen: "Multi-step dependencies, scheduled/event-driven runs, invoking notebooks + dataflows in sequence" },
    { tool: "Spark notebook", useWhen: "Complex transformations, UDFs, Delta time travel, code-first engineering" },
    { tool: "Eventstream", useWhen: "Continuous near-real-time events (IoT, clickstream) into KQL/lakehouse" },
    { tool: "Mirroring / CDC", useWhen: "Keep an analytics copy of an operational DB continuously current" },
    { tool: "OneLake shortcut", useWhen: "Reference data in place (ADLS/S3/other lakehouse) - zero copy" }
  ],
  triggers: [
    { trigger: "Schedule", useWhen: "Fixed cadence - 'run once per day / nightly at 01:00'" },
    { trigger: "Tumbling window", useWhen: "Fixed, contiguous, non-overlapping intervals with state and backfill of missed windows" },
    { trigger: "Storage event", useWhen: "Pipeline must fire when a file is CREATED under a specific path; run uses the file name" },
    { trigger: "Custom event", useWhen: "External system signals readiness via a Service Bus message" }
  ],
  pipelineActivities: [
    { activity: "Copy", use: "Bulk data movement between source and destination" },
    { activity: "Notebook", use: "Run Spark notebooks; pass values via baseParameters bound to pipeline parameters" },
    { activity: "Dataflow", use: "Run a Dataflow Gen2 as a pipeline step" },
    { activity: "Lookup", use: "Retrieve a dataset/list for iteration or validation (e.g., file lists)" },
    { activity: "ForEach", use: "Iterate a child activity over a Lookup result" },
    { activity: "If Condition / Switch", use: "Branch logic on activity outputs" },
    { activity: "Fail", use: "Deliberately fail with a CUSTOM error message and code - the answer for 'fail gracefully with a clear error'" },
    { activity: "Office 365 Outlook / Teams", use: "Notify on-call engineers on the On-failure path" },
    { activity: "Set Variable / Append Variable", use: "Pass state within one pipeline run (NOT across notebook parameters)" }
  ],
  sparkPoolConfig: [
    { setting: "Autoscaling (nodes)", why: "Custom pool adapts node count to demand; set max based on PEAK load - the standard answer for shared-resource contention", note: "Starter pools are predefined - cannot resize" },
    { setting: "Dynamic executor allocation", why: "Executors scale with workload - the fix for inefficient/inflexible resource allocation", note: "Preferred over static/fixed allocation in scenario answers" },
    { setting: "Memory-optimized nodes", why: "Best for data-intensive Spark jobs (transformations, aggregations)", note: "Preferred over compute-optimized for data-heavy work" },
    { setting: "High concurrency mode", why: "Share one running session across users - fewer cold starts, lower CU cost", note: "For small interactive analyst workloads" },
    { setting: "Native execution engine", why: "Faster Spark-on-Delta without code changes; UDF-heavy queries fall back to traditional Spark", note: "Enable in environment settings" },
    { setting: "Environments + libraries", why: "Custom runtimes, libraries, Spark configs; REPUBLISH after changes for them to apply", note: "Incompatible libraries after runtime update: remove, update, republish" }
  ],
  deltaOptimization: [
    { technique: "OPTIMIZE", whatItDoes: "Consolidates small Parquet files into larger ones", whenToUse: "Query degradation from many small files; schedule via pipeline for table maintenance" },
    { technique: "V-Order", whatItDoes: "Parquet sorting/encoding/compression for maximum read performance", whenToUse: "On by default; disable (spark.microsoft.delta.vOrder.enabled = false) when input is already V-ordered" },
    { technique: "Optimize Write", whatItDoes: "Controls output file size during Spark writes", whenToUse: "Prevents small-file problems at write time; default-on" },
    { technique: "VACUUM", whatItDoes: "Deletes obsolete files past retention", whenToUse: "Reclaim storage after heavy updates while keeping time travel within retention" },
    { technique: "Time Travel (AS OF)", whatItDoes: "Query previous table versions/timestamps", whenToUse: "Audit accidental overwrites; restore logic without Git" },
    { technique: "Partitioning", whatItDoes: "Physically splits data by key columns", whenToUse: "Align partitions to real query filters (Year/Month); too many partitions = overhead" },
    { technique: "Structured Streaming", whatItDoes: "Continuous processing as data arrives", whenToUse: "Batch pipeline cannot meet real-time SLAs" }
  ],
  monitoringTools: [
    { tool: "Monitoring hub", answers: "WHY did my pipeline/dataflow/Spark run fail or run slow? (run history, status, start-time filters)" },
    { tool: "Capacity Metrics app", answers: "How much CU does each item consume, and are we throttling? (timepoint, per-item utilization, overages)" },
    { tool: "Query insights", answers: "Which warehouse T-SQL queries are long-running, and who ran them?" },
    { tool: "Activator", answers: "How do I ALERT/act automatically when data conditions change (ingestion delayed, refresh failed)?" },
    { tool: "Eventstream Data insights + Runtime logs", answers: "Are events flowing, how many dropped, and what errors occurred?" },
    { tool: "Spark applications view", answers: "Notebook/job execution history with duration and logs" }
  ],
  lifecycleTools: [
    { tool: "Git integration", useWhen: "Version control, branching, review, rollback to a previous commit; each item lands in its own repo folder" },
    { tool: "Deployment pipelines", useWhen: "Promote content Dev -> Test -> Prod; assign one workspace per stage; SELECTIVE deployment ensures only verified changes move" },
    { tool: "Deployment rules", useWhen: "Connection strings/parameters must differ per stage (e.g., dev vs prod lakehouse)" },
    { tool: "SQL database projects", useWhen: "Schema-as-code for the warehouse: SDK-style project, import schema, deploy changes, revert by commit" }
  ],
  medallion: [
    { layer: "Bronze", desc: "Raw, as-landed data (files + raw tables). Landing zone for every source." },
    { layer: "Silver", desc: "Validated, deduplicated, conformed. Cleaned with Dataflow Gen2 or Spark." },
    { layer: "Gold", desc: "Curated, business-ready. Dimensional models (star schemas) for BI and downstream consumption." }
  ],
  sqlPatterns: [
    { pattern: "COPY INTO", use: "High-throughput bulk load of staged files into warehouse tables" },
    { pattern: "CTAS", use: "Minimally logged, parallel load/rebuild that generates fresh statistics - preferred over INSERT loops" },
    { pattern: "BEGIN TRANSACTION in TRY", use: "COMMIT without BEGIN silently fails; open the transaction inside TRY, ROLLBACK in CATCH" },
    { pattern: "UPDATE STATISTICS", use: "After large inserts, stale stats cause bad plans - refresh them (CTAS avoids this)" },
    { pattern: "GRANT SELECT ON object", use: "Object-level access for groups that must query only specific tables" }
  ],
  tips: [
    { category: "Exam Strategy", tip: "Answer as the FABRIC-idiomatic choice: prefer built-in items (shortcuts, Monitor hub, deployment rules) over manual workarounds." },
    { category: "Exam Strategy", tip: "Read the constraint sentence twice - 'least privilege', 'without granting access to other items', 'without modifying code' almost always decides the answer." },
    { category: "Exam Strategy", tip: "'Without modifying the codebase' for Spark performance -> native execution engine. 'UDF compatibility problem' -> adjust Spark configuration." },
    { category: "Roles & Permissions", tip: "Least privilege for ONE item -> item permissions, never a workspace role. Workspace roles always cover ALL items." },
    { category: "Roles & Permissions", tip: "Viewer role grants READ on everything in the workspace - not a least-privilege answer for one lakehouse." },
    { category: "Roles & Permissions", tip: "Warehouse querying needs COMPUTE permission (T-SQL GRANT) - workspace Read alone cannot run SELECT." },
    { category: "Security", tip: "Mask credit cards: partial(0,'XXXX-XXXX-XXXX-',4). default() masks everything; views are not real masking." },
    { category: "Security", tip: "DDM three-step answer: define masks -> GRANT UNMASK to authorized users -> test with a non-privileged user." },
    { category: "Security", tip: "RLS filters ROWS (CREATE SECURITY POLICY). CLS hides COLUMNS. Choose by the unit of restriction in the question." },
    { category: "Lifecycle", tip: "Assigning a workspace to a deployment stage copies NOTHING - content moves only when you deploy between stages." },
    { category: "Lifecycle", tip: "Rollback a broken workspace change: git revert/reset to the good commit, then SYNC the workspace - not undo, not deployment pipelines." },
    { category: "Lifecycle", tip: "Selective deployment = only verified changes reach production. 'Deploy all stages simultaneously' is always wrong." },
    { category: "Lifecycle", tip: "Warehouse schema changes: SDK-style SQL database project; import the schema; deploy from Git." },
    { category: "Orchestration", tip: "Daily at a set time -> Schedule. Contiguous hourly windows with backfill -> Tumbling window. File created in a path -> Storage event. Service Bus -> Custom event." },
    { category: "Orchestration", tip: "Pass the same value to several notebook activities -> pipeline PARAMETER + baseParameters = @{pipeline().parameters.xxx}." },
    { category: "Orchestration", tip: "%run chains notebooks inside each other; notebookutils.notebook.reference reuses functions; parameters flow via the pipeline, not dbutils.notebook.exit." },
    { category: "Orchestration", tip: "'Fail gracefully with a clear error message' -> add a Fail activity with custom message + code." },
    { category: "Dataflow Gen2", tip: "Slow refresh first lever: enhanced compute engine (with lakehouse staging). Gateway refresh failing after ~1 hour: CHECK THE GATEWAY VERSION first." },
    { category: "Dataflow Gen2", tip: "Dataflows Gen2 = low-code Power Query for analysts; pipelines = orchestration. Combine them: pipeline runs the dataflow." },
    { category: "Spark", tip: "Spark job delays from shared resources -> custom pool with AUTOSCALING, max nodes at peak load. Starter pool cannot be resized." },
    { category: "Spark", tip: "Pool optimization trio: dynamic executor allocation + node autoscale + memory-optimized nodes. Static/fixed allocation is always the wrong option." },
    { category: "Spark", tip: "Job failures after runtime update = library incompatibility: remove incompatible libs, update versions, REPUBLISH the environment." },
    { category: "Spark", tip: "Small files slow queries -> OPTIMIZE (compaction). Write-side prevention -> Optimize Write. Already-V-ordered input -> disable V-Order via spark.microsoft.delta.vOrder.enabled." },
    { category: "Delta", tip: "Time travel with AS OF shows historical versions. VACUUM cleans old files beyond retention - it does not break time travel within the window." },
    { category: "Warehouse", tip: "Bulk load files -> COPY INTO. Large weekly rebuild -> CTAS (minimally logged + fresh stats). Stale plans after big INSERT -> UPDATE STATISTICS." },
    { category: "T-SQL Traps", tip: "COMMIT TRANSACTION without BEGIN TRANSACTION fails silently - the insert never happens. Open the transaction in the TRY block." },
    { category: "Monitoring", tip: "Root cause of failed/slow runs -> Monitoring hub with status + start-time filters. It is almost always the answer over third-party tools or retries." },
    { category: "Monitoring", tip: "Alert on a CONDITION IN DATA (delayed ingestion) -> Activator. Monitor hub shows status but does not create data-driven alerts." },
    { category: "Monitoring", tip: "CU consumption, throttling, noisy neighbors -> Capacity Metrics app. Interactive queries stalling at 100% CU = throttling, not corruption." },
    { category: "Capacity", tip: "Isolate environments by assigning dev/test/prod workspaces to SEPARATE capacities. Pause capacity to save cost - content is preserved." },
    { category: "Real-Time", tip: "Seconds-latency requirement -> eventstream/Eventhouse (KQL) or Spark Structured Streaming. Nightly Copy activity fails real-time SLAs." },
    { category: "Real-Time", tip: "Eventstream troubleshooting trio: Data insights (metrics) + filter logs by severity + Runtime logs (error details)." },
    { category: "OneLake", tip: "Shortcuts are zero-copy references - 'without duplicating or copying data' is the shortcut signal phrase." },
    { category: "Medallion", tip: "Bronze = raw landing, Silver = validated/cleaned, Gold = curated star schema for BI." },
    { category: "Common Traps", tip: "'Increase capacity/storage/timouts' as a FIRST answer is usually a distractor - diagnose with Monitor hub/Capacity metrics first." },
    { category: "Common Traps", tip: "Reverting runtime versions or retrying failures treats symptoms; fixing libraries/configs and republishing treats causes." },
    { category: "Common Traps", tip: "Static anything (static nodes, fixed executors, static config) loses to dynamic/autoscaling options in optimization scenarios." }
  ]
};

if (typeof window !== 'undefined') {
  window.CHEATSHEET = CHEATSHEET;
}
