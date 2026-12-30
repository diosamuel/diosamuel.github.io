/**
 * DP-700: Microsoft Fabric Data Engineer Associate - Mock Exam
 * 100 Questions - Based on official exam weightings:
 *   Domain 1: Implement and manage an analytics solution (30-35%) - 33 questions
 *   Domain 2: Ingest and transform data (30-35%) - 33 questions
 *   Domain 3: Monitor and optimize an analytics solution (30-35%) - 34 questions
 *
 * Question types:
 *   type: "single"   -> one correct answer from 4 options
 *   type: "multiple" -> two or more correct answers from 5-6 options
 */

const QUESTIONS = [
  {
    id: 1,
    domain: 1,
    category: 5,
    type: "single",
    question: "You have a Fabric workspace named Workspace1 that contains a lakehouse named Lakehouse1 and a user named User1. User1 was removed from Workspace1 and now requires read-only access to the data in Lakehouse1. The solution must follow the principle of least privilege. What should you do?",
    options: [
      "Assign User1 the Contributor workspace role for Workspace1",
      "Assign User1 the Member workspace role for Workspace1",
      "Assign User1 the Viewer workspace role for Workspace1",
      "Configure item permissions for Lakehouse1"
    ],
    answer: [3],
    explanation: "Item-level permissions on Lakehouse1 grant access only to that item, adhering to least privilege. Workspace roles (Viewer, Member, Contributor) grant broader access to all workspace items."
  },
  {
    id: 2,
    domain: 1,
    category: 5,
    type: "multiple",
    question: "Which two Fabric workspace roles allow users to publish notebooks and edit lakehouse data? (Select TWO)",
    options: [
      "Admin",
      "Viewer",
      "Member",
      "Contributor",
      "None - only Admins can edit content"
    ],
    answer: [2, 3],
    explanation: "Admin, Member, and Contributor can all create and edit content. Viewer is read-only. This question asks for the two non-Admin editing roles: Member and Contributor."
  },
  {
    id: 3,
    domain: 1,
    category: 5,
    type: "single",
    question: "Your company wants to use Microsoft Fabric to build lakehouses and data warehouses. You need to purchase the capacity that supports all Fabric workloads. What should you buy?",
    options: [
      "A Power BI Pro license per user",
      "A Power BI Premium P1 capacity",
      "A Fabric capacity (F SKU)",
      "An Azure Data Lake Storage account"
    ],
    answer: [2],
    explanation: "Fabric capacities (F SKUs) power all Fabric workloads. Power BI Premium P SKUs primarily support Power BI items, and Pro is a per-user license for Power BI content only."
  },
  {
    id: 4,
    domain: 1,
    category: 5,
    type: "single",
    question: "Your organization has hundreds of Fabric workspaces spread across business units such as Finance, Sales, and Manufacturing. You need to group the workspaces by business area so domain owners can manage related workspaces centrally. What should you use?",
    options: [
      "Deployment pipelines",
      "Domains",
      "Capacity assignments",
      "Git branches"
    ],
    answer: [1],
    explanation: "Fabric domains group workspaces by business area or organizational structure, allowing delegated domain admins to govern all related workspaces centrally."
  },
  {
    id: 5,
    domain: 1,
    category: 2,
    type: "multiple",
    question: "Which two statements describe OneLake? (Select TWO)",
    options: [
      "OneLake stores one copy of data that all Fabric engines can access",
      "OneLake requires copying data into each analytics engine",
      "OneLake is built on Delta Parquet as its native format",
      "OneLake is a proprietary closed binary format",
      "OneLake only supports Power BI datasets"
    ],
    answer: [0, 2],
    explanation: "OneLake is Fabric's unified, lake-centric storage with a single copy of data accessible by all compute engines. It is built on Delta Parquet, an open format, and is ADLS Gen2-compatible."
  },
  {
    id: 6,
    domain: 1,
    category: 2,
    type: "single",
    question: "Your data scientists keep an extensive dataset in Azure Data Lake Storage Gen2. Analysts in Fabric need to query that data without duplicating or copying it. What should you use?",
    options: [
      "A OneLake shortcut to the ADLS Gen2 location",
      "A Copy activity that runs nightly",
      "A Dataflow Gen2 that imports the data into a lakehouse",
      "A deployment pipeline"
    ],
    answer: [0],
    explanation: "OneLake shortcuts provide a reference to data in ADLS Gen2 (or other sources) without copying it, so Fabric items can query the data in place."
  },
  {
    id: 7,
    domain: 1,
    category: 5,
    type: "single",
    question: "You have a Fabric workspace named Workspace1 that contains a notebook named Notebook1. You need to implement version control for Notebook1 and ensure you can revert it to any previous state. What should you do?",
    options: [
      "Add Notebook1 to a Data Factory pipeline",
      "Connect Workspace1 to a Git repository",
      "Create a deployment pipeline",
      "Create a branch and switch branches in Workspace1"
    ],
    answer: [1],
    explanation: "Connecting the workspace to Git enables commits and versioning. Deployment pipelines move content between stages, branching requires a Git repo first, and Data Factory pipelines do not provide source control."
  },
  {
    id: 8,
    domain: 1,
    category: 5,
    type: "single",
    question: "You have a Fabric workspace named Sales-Dev connected to an Azure DevOps Git repository. A recent notebook change breaks an orchestration process, and a working version exists in the Git commit history. You need to restore the workspace items to a previous committed version. What should you do?",
    options: [
      "Use undo in the notebook in the Fabric workspace, and then commit the changes to Git",
      "Create a deployment pipeline and redeploy the items from the Development stage to the Test stage",
      "Copy the item directory in the Git repository, change the logicalId and display name, and then sync the workspace",
      "Use git revert or git reset in the Git repository to restore a previous commit, and then sync the workspace from source control"
    ],
    answer: [3],
    explanation: "Restoring a previous version requires reverting or resetting the Git repository to an earlier commit, then syncing the workspace from source control. Undo in the workspace does not restore version-controlled history, and deployment pipelines are for environment promotion, not rollback."
  },
  {
    id: 9,
    domain: 1,
    category: 5,
    type: "single",
    question: "You plan to set up deployment pipelines for transitions between development, testing, and production environments. You need to ensure only verified changes are promoted to production. What should you do?",
    options: [
      "Assign one workspace to all stages",
      "Create unique deployment rules for each stage",
      "Deploy content across all stages simultaneously",
      "Use selective deployment for content control"
    ],
    answer: [3],
    explanation: "Selective deployment lets you choose specific content to move between stages, ensuring only tested changes reach production. Deploying across all stages simultaneously bypasses testing and control measures."
  },
  {
    id: 10,
    domain: 1,
    category: 5,
    type: "single",
    question: "You have a Fabric workspace named Workspace1 that contains two datasets named datasetA and datasetB. You create a deployment pipeline named pipeline1 with a development stage and a test stage. You assign Workspace1 to the development stage and assign a new empty workspace named Workspace2 to the test stage. What will occur when Workspace2 is assigned to the test stage?",
    options: [
      "datasetA and datasetB will be copied to Workspace2",
      "No changes will occur",
      "The development stage will be renamed as test",
      "Workspace2 will be deleted and recreated"
    ],
    answer: [1],
    explanation: "Assigning a workspace to a pipeline stage only links the workspace to that stage. Content is copied only when you explicitly run a deployment from one stage to the next."
  },
  {
    id: 11,
    domain: 1,
    category: 5,
    type: "single",
    question: "In a Fabric deployment pipeline, your lakehouse SQL endpoint connection string must point to a different lakehouse in the production stage than in development. What should you configure?",
    options: [
      "A deployment rule",
      "A Git branch",
      "A sensitivity label",
      "A workspace identity"
    ],
    answer: [0],
    explanation: "Deployment rules alter item properties per stage, such as changing a lakehouse connection or a semantic model data source when content is promoted to the target stage."
  },
  {
    id: 12,
    domain: 1,
    category: 2,
    type: "single",
    question: "You have a data warehouse named DB1. You need to use a database project to deploy schema changes to DB1. What should you do?",
    options: [
      "Create a new database project",
      "Create a new database project, export a data-tier application (DAC) from DB1, and import the DAC into the project",
      "Create a new SDK-style project, and import the schema of DB1 into the project",
      "Create a new SDK-style project, export a data-tier application (DAC) from DB1, and import the DAC into the project"
    ],
    answer: [2],
    explanation: "Use an SDK-style SQL database project and import the existing database schema. The DAC approaches and non-SDK projects do not meet the requirement."
  },
  {
    id: 13,
    domain: 1,
    category: 5,
    type: "single",
    question: "Your data warehouse contains a Patients table. You need to ensure only authorized medical personnel can access the MedicalHistory column. What should you use?",
    options: [
      "Column-level security",
      "Dynamic data masking",
      "Row-level security",
      "Workspace roles"
    ],
    answer: [0],
    explanation: "Column-level security controls which users can access specific columns. Dynamic data masking obscures data but does not restrict column access, RLS filters rows, and workspace roles lack column-level granularity."
  },
  {
    id: 14,
    domain: 1,
    category: 5,
    type: "single",
    question: "You have a table named CustomerInfo with columns CustomerID, Name, Address, and CreditCardNumber. Your governance policy requires that CreditCardNumber shows all but the last 4 characters masked. What should you do?",
    options: [
      "ALTER TABLE CustomerInfo ALTER COLUMN CreditCardNumber ADD MASKED WITH (FUNCTION = 'default()')",
      "ALTER TABLE CustomerInfo ALTER COLUMN CreditCardNumber ADD MASKED WITH (FUNCTION = 'partial(0,\"XXXX-XXXX-XXXX-\",4)')",
      "CREATE VIEW MaskedCustomerInfo AS SELECT CustomerID, Name, Address, 'XXXX-XXXX-XXXX-XXXX' AS CreditCardNumber FROM CustomerInfo",
      "CREATE VIEW PublicCustomerInfo AS SELECT CustomerID, Name, Address, CreditCardNumber FROM CustomerInfo"
    ],
    answer: [1],
    explanation: "The partial masking function shows a custom prefix and the last 4 characters, meeting the policy. A default mask would not, and static views neither respond to permissions nor protect the base column."
  },
  {
    id: 15,
    domain: 1,
    category: 5,
    type: "multiple",
    question: "The security team is concerned about unauthorized access to sensitive customer information in your data warehouse. You need to ensure sensitive data is protected and accessible only to authorized users. Which three actions should you perform? (Select THREE)",
    options: [
      "Define dynamic data masking for sensitive columns",
      "Grant UNMASK permission to authorized users",
      "Remove all masking rules from the database",
      "Revoke SELECT permission from all non-privileged users",
      "Test masking with a non-privileged user"
    ],
    answer: [0, 1, 4],
    explanation: "Define masking on sensitive columns, grant UNMASK to authorized users so they can see full values, and verify with a non-privileged test account. Removing rules exposes data, and revoking all SELECT blocks access to everything, not just sensitive fields."
  },
  {
    id: 16,
    domain: 1,
    category: 5,
    type: "single",
    question: "Sales representatives must only see rows in the dbo.FactSales table that belong to their own sales region. What should you use?",
    options: [
      "A row-level security predicate with CREATE SECURITY POLICY",
      "Column-level security",
      "A dynamic data masking function",
      "A sensitivity label"
    ],
    answer: [0],
    explanation: "Row-level security uses a security predicate function bound by CREATE SECURITY POLICY to filter rows per user or group. The other options operate at column/classification level, not row level."
  },
  {
    id: 17,
    domain: 1,
    category: 5,
    type: "single",
    question: "You have a Fabric workspace named Sales-Prod that contains a data warehouse named SalesDW. You grant a Microsoft Entra group named Sales Analysts the Read permission on SalesDW, but users cannot run SELECT queries, and you need to limit them to only the table dbo.FactSales without granting access to all workspace items. What should you do?",
    options: [
      "Assign the Sales Analysts group the Viewer workspace role in Sales-Prod",
      "Create a row-level security (RLS) predicate on dbo.FactSales for the Sales Analysts group",
      "Grant the SELECT permission on dbo.FactSales to the Sales Analysts group by using T-SQL in SalesDW",
      "Apply a sensitivity label to SalesDW and configure Microsoft Purview to allow only the Sales Analysts group"
    ],
    answer: [2],
    explanation: "In a Fabric warehouse, users must have compute-level permissions to query tables. T-SQL GRANT SELECT on dbo.FactSales gives object-level access to that table only. The Viewer role exposes all workspace items, RLS filters rows within a table, and sensitivity labels classify data but do not grant query permission."
  },
  {
    id: 18,
    domain: 1,
    category: 5,
    type: "single",
    question: "Your compliance team requires all reports containing financial data to be tagged so that exported files remain encrypted and access is restricted, wherever the data travels. What should you apply?",
    options: [
      "Sensitivity labels from Microsoft Purview Information Protection",
      "Workspace-level Viewer roles",
      "Row-level security",
      "Item endorsements"
    ],
    answer: [0],
    explanation: "Sensitivity labels (like Highly Confidential) classify and protect Fabric content, persist in exports, and integrate with Microsoft Purview for governance and reporting."
  },
  {
    id: 19,
    domain: 1,
    category: 5,
    type: "single",
    question: "Which workspace role should you assign to a user who must manage workspace access, assign the workspace to a capacity, and manage all content?",
    options: [
      "Viewer",
      "Contributor",
      "Member",
      "Admin"
    ],
    answer: [3],
    explanation: "The Admin role has full control, including adding members, updating license/capacity settings, and managing all workspace content and permissions."
  },
  {
    id: 20,
    domain: 1,
    category: 5,
    type: "single",
    question: "You must grant a colleague access to a single Power BI report in a workspace without giving them access to any other items or the workspace itself. What should you do?",
    options: [
      "Add the colleague to the Viewer workspace role",
      "Share the report item directly with the colleague",
      "Add the colleague to the Contributor workspace role",
      "Publish the report to a separate workspace"
    ],
    answer: [1],
    explanation: "Item-level sharing grants access to a specific item only, following least privilege. Workspace roles always expose all items in the workspace."
  },
  {
    id: 21,
    domain: 1,
    category: 5,
    type: "single",
    question: "Your team is developing a notebook-based ETL solution. Developers must be able to work on notebook changes in isolation and only merge tested changes into the main branch. What should you do?",
    options: [
      "Connect the workspace to a Git repository and have each developer work in a feature branch",
      "Create a separate workspace per developer and copy items between them",
      "Use deployment pipelines to promote individual developer changes",
      "Export notebooks as .ipynb files and email them for review"
    ],
    answer: [0],
    explanation: "Git integration with feature branches gives developers isolated copies of items that can be reviewed and merged into the main branch when tested."
  },
  {
    id: 22,
    domain: 1,
    category: 2,
    type: "single",
    question: "Your data analysts run interactive queries over raw files loaded into a lakehouse. You need a SQL experience that provides schema-on-read querying over the lakehouse's Delta tables. What should you use?",
    options: [
      "The lakehouse SQL analytics endpoint",
      "A Fabric data warehouse",
      "A KQL database",
      "A data pipeline Copy activity"
    ],
    answer: [0],
    explanation: "Every lakehouse includes a read-only SQL analytics endpoint that lets analysts run T-SQL queries over Delta tables. A warehouse is a separate relational store, and KQL targets event/streaming data."
  },
  {
    id: 23,
    domain: 1,
    category: 2,
    type: "single",
    question: "You must prevent shortcut data from leaving your organization's tenant boundary while still allowing analysts to reference partner data hosted in another tenant's ADLS Gen2. Governance requires approval tracking for these connections. Which Fabric feature manages this?",
    options: [
      "External data sharing approvals for shortcuts",
      "Deployment pipelines",
      "Domains",
      "Item endorsements"
    ],
    answer: [0],
    explanation: "Fabric external data sharing (shortcut) approvals allow tenant admins to govern and approve inbound/outbound cross-tenant shortcut access, keeping oversight of data leaving the tenant boundary."
  },
  {
    id: 24,
    domain: 1,
    category: 5,
    type: "single",
    question: "Your Fabric workloads must access an Azure Storage account that blocks public network access. You need connectivity that keeps traffic on the Microsoft backbone with a private endpoint managed by Fabric. What should you use?",
    options: [
      "A managed private endpoint",
      "An on-premises data gateway",
      "A VNet gateway",
      "A VPN connection to the capacity region"
    ],
    answer: [0],
    explanation: "Managed private endpoints provide secure, private connectivity from Fabric workspaces to Azure data services behind firewalls, without managing infrastructure yourself."
  },
  {
    id: 25,
    domain: 1,
    category: 2,
    type: "single",
    question: "Which statement correctly describes the difference between a Fabric lakehouse and a Fabric warehouse?",
    options: [
      "A lakehouse stores data in open Delta Parquet files on OneLake; a warehouse is a SQL-native relational store for warehousing",
      "A lakehouse only supports Spark; a warehouse only supports T-SQL for all operations",
      "A warehouse stores files in a proprietary format; a lakehouse uses SQL Server data files",
      "There is no difference - they are two names for the same item"
    ],
    answer: [0],
    explanation: "A lakehouse is file-based open-format storage (Delta Parquet in OneLake) designed for Spark and open interoperability. A warehouse is a SQL-native, transactional relational warehouse optimized for T-SQL. Both can interoperate in Fabric."
  },
  {
    id: 26,
    domain: 1,
    category: 5,
    type: "multiple",
    question: "Which two statements about Fabric workspace roles are true? (Select TWO)",
    options: [
      "A Viewer can view and interact with reports but cannot edit content",
      "A Contributor can manage workspace access and assign members",
      "A Contributor can create and update items but cannot share them",
      "An Admin is the only role that can add or remove workspace members",
      "A Viewer can publish new notebooks"
    ],
    answer: [0, 2],
    explanation: "Viewers are read-only (view/interact). Contributors can create and edit items but cannot share or manage access. Member/Admin manage sharing and membership (Admin alone controls capacity and membership fully)."
  },
  {
    id: 27,
    domain: 1,
    category: 5,
    type: "single",
    question: "Your organization must ensure that all new Fabric items automatically inherit the sensitivity label of the workspace so downstream exports stay classified. Which capability should you use?",
    options: [
      "Sensitivity label inheritance",
      "Item endorsements",
      "Deployment rules",
      "Certified datasets"
    ],
    answer: [0],
    explanation: "Fabric supports sensitivity label inheritance: downstream and new items inherit labels from their parent or workspace, keeping classification consistent through the analytics lifecycle."
  },
  {
    id: 28,
    domain: 1,
    category: 5,
    type: "single",
    question: "You need a way to tell report consumers that a semantic model has been validated by a central authority, distinct from models only promoted by their creators. What should you configure?",
    options: [
      "Certified endorsement",
      "Promoted endorsement",
      "A sensitivity label",
      "A deployment rule"
    ],
    answer: [0],
    explanation: "Endorsement has two levels: Promoted (creator-endorsed) and Certified (validated by a central quality/authority group with a defined certification process)."
  },
  {
    id: 29,
    domain: 1,
    category: 5,
    type: "single",
    question: "A Fabric Git-connected workspace stores its items in the repository. Where does Git integration place each item's definition by default?",
    options: [
      "Each item is stored in a folder under the workspace directory in the repository",
      "All items are packed into a single JSON manifest file",
      "Items are stored as binary blobs and cannot be reviewed",
      "Only notebooks are stored; all other items stay workspace-only"
    ],
    answer: [0],
    explanation: "Fabric Git integration writes each item into its own folder (with item-metadata.json and definition files) under the repo, enabling standard Git workflows and code review."
  },
  {
    id: 30,
    domain: 1,
    category: 5,
    type: "single",
    question: "Your organization wants development, test, and production environments on separate capacities so production workloads are never throttled by dev experiments. How should you organize the environments?",
    options: [
      "One workspace per environment, each assigned to its own capacity, promoted with deployment pipelines",
      "One workspace assigned to all three deployment stages on a single capacity",
      "One workspace with Git branches only",
      "One capacity shared by all workspaces, with load balanced by domain"
    ],
    answer: [0],
    explanation: "Workspaces map to stages (dev/test/prod), each workspace can be assigned to a distinct capacity, and deployment pipelines promote content between them, isolating compute per environment."
  },
  {
    id: 31,
    domain: 1,
    category: 2,
    type: "single",
    question: "You need to implement a medallion architecture in a single lakehouse by separating raw, validated, and curated data. What should you do?",
    options: [
      "Create bronze, silver, and gold data layers within the lakehouse",
      "Create three separate warehouses",
      "Create one shortcut per layer",
      "Create three capacity domains"
    ],
    answer: [0],
    explanation: "The medallion architecture organizes data in progressive layers - bronze (raw), silver (validated/cleansed), and gold (curated) - commonly implemented as folders/tables within one lakehouse or across lakehouses."
  },
  {
    id: 32,
    domain: 1,
    category: 5,
    type: "single",
    question: "Tenant users are creating lakehouses in My workspaces, which complicates governance. You need to ensure new analytics items are created only in approved workspaces. Which admin approach should you use?",
    options: [
      "Restrict workspace creation and item creation via tenant admin settings",
      "Delete My workspaces for all users",
      "Disable the Fabric trial for the tenant",
      "Set all workspaces to read-only"
    ],
    answer: [0],
    explanation: "Fabric admin portal tenant settings control who can create workspaces, lakehouses, and other items, letting governance steer content into approved, administrable workspaces."
  },
  {
    id: 33,
    domain: 1,
    category: 5,
    type: "single",
    question: "You need to roll back a schema change to your warehouse after a failed deployment, and you manage warehouse schema in source control. What is the recommended practice?",
    options: [
      "Revert the database project commit in Git and redeploy the project",
      "Manually drop and recreate affected tables in the warehouse",
      "Create a new warehouse and copy data into it",
      "Rename the old warehouse and build a new one"
    ],
    answer: [0],
    explanation: "With schema-as-code (SQL database projects), reverting the commit and redeploying restores the prior schema deterministically - no manual DDL reconstruction or data movement needed."
  },
  {
    id: 34,
    domain: 2,
    category: 1,
    type: "single",
    question: "A nightly process must copy raw files to a lakehouse bronze layer, run a Dataflow Gen2 to apply column mappings, and run an Apache Spark transformation to create curated tables. The process must run daily at 01:00, and each step must start only after the previous step succeeds. What should you use?",
    options: [
      "a Data Factory pipeline",
      "an eventstream",
      "a notebook",
      "a semantic model"
    ],
    answer: [0],
    explanation: "A Data Factory pipeline orchestrates multiple Fabric items with scheduled triggers and activity dependencies, so each step runs only after the previous one succeeds. Notebooks run Spark code, eventstreams handle streaming, and semantic models are for reporting."
  },
  {
    id: 35,
    domain: 2,
    category: 1,
    type: "single",
    question: "You have a pipeline in a Fabric workspace. You need to configure the pipeline to run automatically once per day. Which type of trigger should you use?",
    options: [
      "custom events",
      "schedule",
      "storage events",
      "tumbling window"
    ],
    answer: [1],
    explanation: "Schedule triggers run pipelines on a defined daily/hourly cadence. Custom events react to service bus events, storage events react to file creation, and tumbling windows are for fixed contiguous intervals with state."
  },
  {
    id: 36,
    domain: 2,
    category: 1,
    type: "single",
    question: "You have a Data Factory pipeline named IngestSales that must run when a CSV file is created under /sales/daily/ in an Azure Blob Storage container named landing. The pipeline must use the arriving file name during execution. What should you do?",
    options: [
      "Run the pipeline on demand each time a file arrives",
      "Configure failure notifications for a scheduled pipeline run",
      "Create a scheduled run for the pipeline and configure the frequency and time zone",
      "Create a storage event trigger that listens for file-created events and filters on the /sales/daily/ path"
    ],
    answer: [3],
    explanation: "A storage event trigger fires the pipeline automatically on file creation and can scope to a specific path so the file name is available to the run. Schedules and manual runs do not react to file arrival."
  },
  {
    id: 37,
    domain: 2,
    category: 1,
    type: "single",
    question: "You need a pipeline to process files that arrive in fixed, non-overlapping hourly intervals, with reliable catch-up runs for any missed window. Which trigger should you use?",
    options: [
      "Schedule",
      "Tumbling window",
      "Storage event",
      "Custom event"
    ],
    answer: [1],
    explanation: "Tumbling window triggers fire on contiguous, non-overlapping intervals, keep state, and can backfill missed windows - ideal for dependable interval-based processing."
  },
  {
    id: 38,
    domain: 2,
    category: 1,
    type: "single",
    question: "A message arrives on an Azure Service Bus topic whenever a new batch is ready in a partner system. You need the pipeline to run when that message appears. Which trigger should you use?",
    options: [
      "A custom event trigger",
      "A schedule trigger",
      "A tumbling window trigger",
      "A storage event trigger"
    ],
    answer: [0],
    explanation: "Custom event triggers start pipelines in response to custom events delivered to a Service Bus topic/queue from any source, letting external systems signal Fabric pipelines."
  },
  {
    id: 39,
    domain: 2,
    category: 1,
    type: "single",
    question: "You have a pipeline that runs three notebook activities in sequence: ingest_bronze, transform_silver, and load_gold. Each notebook uses a widget named process_date. Operators must run the pipeline for different dates without modifying notebook code. You need to pass the same process_date value to all three notebook activities at runtime. What should you do?",
    options: [
      "In transform_silver, use %run to run ingest_bronze, and in load_gold, use %run to run transform_silver",
      "Create a pipeline variable named process_date, and set each notebook activity notebookPath value to @{variables('process_date')}",
      "In ingest_bronze, use dbutils.notebook.exit(process_date), and in the other notebook activities use @{activity('ingest_bronze').output.runOutput}",
      "Add a pipeline parameter named process_date, and set each notebook activity baseParameters value for process_date to @{pipeline().parameters.process_date}"
    ],
    answer: [3],
    explanation: "A pipeline parameter is the correct way to pass a runtime value into multiple notebook activities; binding each activity's baseParameters to the parameter ensures all notebooks get the same value for that run."
  },
  {
    id: 40,
    domain: 2,
    category: 1,
    type: "single",
    question: "You need to move 200 GB of CSV files from ADLS Gen2 to a lakehouse as quickly as possible with minimal configuration effort. Which approach should you use?",
    options: [
      "A Copy activity in a Data Factory pipeline",
      "A notebook that reads and writes each file one at a time",
      "A Dataflow Gen2 with 50 transformation steps",
      "A KQL database ingestion"
    ],
    answer: [0],
    explanation: "The Copy activity is optimized, scalable bulk data movement between sources and destinations with minimal configuration, ideal for large file transfers into a lakehouse."
  },
  {
    id: 41,
    domain: 2,
    category: 1,
    type: "single",
    question: "Business analysts with no coding experience need to build reusable, low-code transformations from multiple SaaS sources into a lakehouse. Which Fabric item should they use?",
    options: [
      "Dataflow Gen2",
      "A Spark notebook",
      "A data warehouse",
      "An eventstream"
    ],
    answer: [0],
    explanation: "Dataflows Gen2 are built on Power Query, offering familiar low-code, no-code transformations with 200+ connectors, and can write to multiple destinations."
  },
  {
    id: 42,
    domain: 2,
    category: 1,
    type: "multiple",
    question: "A Dataflow Gen2 can ingest and land transformed data to which two destinations? (Select TWO)",
    options: [
      "A lakehouse",
      "A Fabric warehouse",
      "An eventstream source",
      "A KQL database",
      "A deployment pipeline stage"
    ],
    answer: [0, 1],
    explanation: "Dataflow Gen2 supports multiple destinations including lakehouse, warehouse, Azure SQL DB, KQL database, and more. Eventstreams are ingestion sources, not Dataflow destinations, and deployment pipelines are lifecycle items."
  },
  {
    id: 43,
    domain: 2,
    category: 5,
    type: "single",
    question: "You have a Dataflow Gen2 that uses an on-premises data gateway. A refresh fails after running for approximately one hour. What should you do first to troubleshoot?",
    options: [
      "Verify the maximum parameters per pipeline",
      "Verify the maximum queued runs per pipeline",
      "Verify the maximum timeout for pipeline activity runs",
      "Verify the version of the on-premises data gateway"
    ],
    answer: [3],
    explanation: "Gateway version issues commonly cause long-running refresh failures. The other options are pipeline limits, not Dataflow Gen2 refresh-via-gateway issues."
  },
  {
    id: 44,
    domain: 2,
    category: 5,
    type: "single",
    question: "A Dataflow Gen2 over 50 million rows performs slowly during refresh. You need to speed up transformation and staging without rewriting the queries. What should you do?",
    options: [
      "Enable the enhanced compute engine and stage the data to a lakehouse",
      "Reduce the gateway timeout",
      "Split the dataflow into 50 dataflows",
      "Disable staging"
    ],
    answer: [0],
    explanation: "The enhanced compute engine provides faster, scalable staging and transformation for large dataflows, especially when staging into a lakehouse, without changing query logic."
  },
  {
    id: 45,
    domain: 2,
    category: 1,
    type: "single",
    question: "A pipeline failed because a Lookup activity found no data source. You need the pipeline to fail gracefully with a clear error message when this occurs in the future. What should you do?",
    options: [
      "Add a conditional check to handle missing data sources",
      "Add a Fail activity with a custom error message and code",
      "Log errors and continue pipeline execution",
      "Retry the pipeline automatically upon encountering missing data sources"
    ],
    answer: [1],
    explanation: "The Fail activity intentionally stops the pipeline with a custom message and error code, ensuring a clear, controlled failure. Conditional checks or retries do not produce the explicit failure the requirement asks for."
  },
  {
    id: 46,
    domain: 2,
    category: 2,
    type: "single",
    question: "You are designing a lakehouse for a large enterprise. Raw data lands first, is validated and deduplicated, and finally is modeled for reporting. You need to organize data into progressive quality layers. Which architecture should you adopt?",
    options: [
      "Medallion architecture",
      "Hub-and-spoke",
      "Star schema per department",
      "Lambda-free singleton table"
    ],
    answer: [0],
    explanation: "The medallion architecture layers data into bronze (raw), silver (validated), and gold (curated, business-ready), improving data quality progressively."
  },
  {
    id: 47,
    domain: 2,
    category: 1,
    type: "single",
    question: "Your team must ingest 30 CSV files from an FTP server, apply deduplication, and load a warehouse. The logic must be orchestrated so a failure in any file stops the process. Analysts will maintain the transformation logic visually. What should you use?",
    options: [
      "A Dataflow Gen2 invoked from a pipeline",
      "A single Spark notebook for everything",
      "A storage event trigger only",
      "A semantic model refresh"
    ],
    answer: [0],
    explanation: "Dataflow Gen2 gives analysts a visual Power Query experience for transformations like dedup, while a pipeline orchestrates execution, ordering, and failure handling across steps."
  },
  {
    id: 48,
    domain: 2,
    category: 4,
    type: "single",
    question: "IoT devices emit telemetry events continuously. You need to capture and route these events in near real time to both a KQL database and a lakehouse. What should you use?",
    options: [
      "An eventstream",
      "A scheduled Data Factory pipeline",
      "A Dataflow Gen2",
      "A storage event trigger"
    ],
    answer: [0],
    explanation: "Eventstreams ingest, transform, and route real-time events to destinations such as KQL databases (Eventhouses), lakehouses, and activators with sub-second latency."
  },
  {
    id: 49,
    domain: 2,
    category: 4,
    type: "single",
    question: "Security analysts need to query recently streamed network logs using Kusto Query Language. Which Fabric item should you load the events into?",
    options: [
      "A KQL database in an Eventhouse",
      "A Fabric warehouse",
      "A lakehouse SQL endpoint",
      "A semantic model"
    ],
    answer: [0],
    explanation: "KQL databases live in Eventhouses and store streaming/real-time data queried with KQL, ideal for high-volume time-series telemetry analysis."
  },
  {
    id: 50,
    domain: 2,
    category: 3,
    type: "single",
    question: "In a PySpark notebook, you need to save a cleaned DataFrame as a managed Delta table in the lakehouse. Which code should you use?",
    options: [
      "df.write.format('delta').saveAsTable('silver_customers')",
      "df.to_csv('/lakehouse/silver_customers.csv')",
      "df.write.parquetAsTable('silver_customers')",
      "df.export('silver_customers')"
    ],
    answer: [0],
    explanation: "Writing with format('delta').saveAsTable creates a managed Delta table registered in the lakehouse metastore, providing ACID transactions and SQL endpoint access."
  },
  {
    id: 51,
    domain: 2,
    category: 3,
    type: "single",
    question: "Your organization notices delays with Apache Spark jobs due to high demand on shared resources. You need to optimize Spark job execution time by configuring a custom Spark pool. What should you do?",
    options: [
      "Create a custom Spark pool with autoscaling enabled and set the maximum nodes based on peak load",
      "Create a custom Spark pool with static node allocation",
      "Enable static allocation of executors",
      "Use a custom Spark pool with a fixed number of nodes"
    ],
    answer: [0],
    explanation: "Autoscaling with a peak-load maximum lets the pool dynamically adjust resources to demand. Static or fixed allocation cannot adapt, and starter pool node sizes are predefined and cannot be modified."
  },
  {
    id: 52,
    domain: 2,
    category: 3,
    type: "multiple",
    question: "You notice performance issues with Spark jobs due to inefficient resource allocation. You need to optimize the Spark pool configuration to improve performance and reduce costs. Which three actions should you perform? (Select THREE)",
    options: [
      "Configure dynamic allocation for executors",
      "Enable autoscale for node provisioning",
      "Enable fixed resource allocation",
      "Select memory-optimized nodes",
      "Use compute-optimized nodes",
      "Use static node allocation"
    ],
    answer: [0, 1, 3],
    explanation: "Dynamic executor allocation, node autoscaling, and memory-optimized nodes adapt resources to workload and favor data-intensive Spark jobs. Fixed/static allocation lacks flexibility, and compute-optimized nodes are less suitable for data-heavy Spark work."
  },
  {
    id: 53,
    domain: 2,
    category: 3,
    type: "multiple",
    question: "After updating a Spark runtime, jobs fail due to incompatible library versions. Which two actions resolve the compatibility issues? (Select TWO)",
    options: [
      "Adjust Spark executor memory settings",
      "Republish the environment after removing incompatible libraries",
      "Revert to a previous Spark runtime version",
      "Update library versions to match the new Spark runtime",
      "Use an outdated library version"
    ],
    answer: [1, 3],
    explanation: "Remove incompatible libraries, update the rest to match the new runtime, and republish the environment so attached notebooks run with a working configuration. Memory settings and rollbacks do not fix library incompatibility."
  },
  {
    id: 54,
    domain: 2,
    category: 3,
    type: "single",
    question: "Your interactive notebook sessions take long to start on the shared starter pool, and you cannot change its node size. What should you do to get a faster, workload-sized session?",
    options: [
      "Create a custom Spark pool (environment) with the required node size and autoscaling",
      "Resize the starter pool in the admin portal",
      "Increase the notebook timeout",
      "Convert the notebook to a Dataflow Gen2"
    ],
    answer: [0],
    explanation: "Starter pools are predefined and cannot be resized. Creating a custom Spark environment gives you control over node size, autoscaling, libraries, and runtime."
  },
  {
    id: 55,
    domain: 2,
    category: 2,
    type: "single",
    question: "An analyst accidentally overwrote yesterday's data in the Delta table sales.fact_orders. You need to view the data as it existed before the overwrite using SQL. What should you do?",
    options: [
      "Query the table with time travel using AS OF the previous version",
      "Restore the entire lakehouse from a Git commit",
      "Recreate the table from the raw files",
      "Use dbutils.fs.cp to copy the old files back"
    ],
    answer: [0],
    explanation: "Delta Lake time travel lets you query a table's state as of a version or timestamp with AS OF, without restoring files or using Git."
  },
  {
    id: 56,
    domain: 2,
    category: 3,
    type: "single",
    question: "Data written by Spark into a lakehouse Delta table should be optimally sorted and compressed for the fastest Power BI and SQL reads, by default. Which capability does this?",
    options: [
      "V-Order",
      "Hive-style partitioning only",
      "Broadcast joins",
      "KQL caching"
    ],
    answer: [0],
    explanation: "V-Order is Fabric's default Parquet optimization that applies sorting, encoding, and compression for maximum query performance across engines."
  },
  {
    id: 57,
    domain: 2,
    category: 2,
    type: "single",
    question: "You need to store lakehouse data as tables that support ACID transactions, time travel, and concurrency for both Spark and SQL access. What should you use?",
    options: [
      "Delta Lake tables",
      "Unmanaged CSV files",
      "Hive text tables",
      "JSON blobs"
    ],
    answer: [0],
    explanation: "Delta Lake tables (Delta Parquet) provide ACID transactions, schema enforcement, and time travel, and are the native table format for lakehouses in Fabric."
  },
  {
    id: 58,
    domain: 2,
    category: 3,
    type: "single",
    question: "You need to bulk load 1 TB of staged CSV data into a Fabric warehouse table with a single T-SQL statement. What should you use?",
    options: [
      "COPY INTO",
      "SELECT INTO",
      "bcp with row-by-row inserts",
      "CREATE EXTERNAL TABLE"
    ],
    answer: [0],
    explanation: "COPY INTO is the recommended high-throughput T-SQL command for ingesting staged files into a warehouse. SELECT INTO has different semantics, and row-by-row inserts are far too slow."
  },
  {
    id: 59,
    domain: 2,
    category: 5,
    type: "single",
    question: "A warehouse load job transforms and reloads a 500-million-row fact table weekly. You need the load to be minimally logged and to get fresh statistics automatically. What should you do?",
    options: [
      "Use CTAS (CREATE TABLE AS SELECT) into a new table and swap names",
      "Run row-by-row INSERTs in a transaction",
      "Use MERGE for every row",
      "Rebuild all statistics after a slow UPDATE loop"
    ],
    answer: [0],
    explanation: "CTAS is a minimally logged, parallel operation that creates a new table with fresh statistics, the recommended pattern for large-scale data reorganization and loading."
  },
  {
    id: 60,
    domain: 2,
    category: 3,
    type: "single",
    question: "You run a TRY/CATCH T-SQL block containing COMMIT TRANSACTION without a preceding BEGIN TRANSACTION, and users report data is never inserted. You need the code to run successfully inside a transaction while still handling exceptions. What should you do?",
    options: [
      "Add a BEGIN TRANSACTION statement to the TRY block",
      "Move the COMMIT TRANSACTION statement to the CATCH block",
      "Remove the COMMIT TRANSACTION statement",
      "Remove the ROLLBACK TRANSACTION statement"
    ],
    answer: [0],
    explanation: "COMMIT without BEGIN silently fails the transaction. Adding BEGIN TRANSACTION at the start of the TRY block lets the INSERT commit when no error occurs and keeps CATCH/ROLLBACK handling intact."
  },
  {
    id: 61,
    domain: 2,
    category: 5,
    type: "single",
    question: "After loading a large volume of new data with INSERT, warehouse queries become slow and the query plan shows cardinality mismatches. What should you do?",
    options: [
      "Update the statistics on the affected tables",
      "Drop and recreate the warehouse",
      "Disable query caching",
      "Convert the table to Delta format"
    ],
    answer: [0],
    explanation: "Statistics guide the query optimizer; large data changes make them stale, so updating statistics restores accurate plans. Recreating the warehouse or disabling caches does not fix stale statistics."
  },
  {
    id: 62,
    domain: 2,
    category: 3,
    type: "single",
    question: "You maintain utility functions in a notebook named common_transforms and need to call them from several other notebooks without copying code or executing the whole notebook interactively. What should you use?",
    options: [
      "%run for every calling notebook",
      "notebookutils.notebook.reference (mssparkutils) to reference the utility notebook",
      "dbutils.fs.cp of the notebook file",
      "A storage event trigger"
    ],
    answer: [1],
    explanation: "notebookutils.notebook.reference runs another notebook's functions as a library-like call, supporting parameterization and reuse without duplicating code. %run executes a whole notebook inline rather than exposing its functions for selective reuse."
  },
  {
    id: 63,
    domain: 2,
    category: 3,
    type: "single",
    question: "In a notebook, you need to read a CSV from the lakehouse Files section mounted under /Files/sales/daily.csv with headers into a DataFrame. Which code should you use?",
    options: [
      "spark.read.option('header', True).csv('/lakehouse/default/Files/sales/daily.csv')",
      "pd.read_sql('daily.csv')",
      "spark.table('daily.csv')",
      "open('/sales/daily.csv', 'r')"
    ],
    answer: [0],
    explanation: "Files in the default lakehouse are read through the ABFSS-style /lakehouse/default/Files path (or Files API), and spark.read with header option is the standard way to load a CSV into a DataFrame."
  },
  {
    id: 64,
    domain: 2,
    category: 4,
    type: "single",
    question: "Clickstream events must be available for analytics within seconds of being generated, continuously, 24/7. Which ingestion approach fits best?",
    options: [
      "Streaming ingestion with eventstreams and an Eventhouse",
      "A nightly scheduled Copy activity",
      "A weekly Dataflow Gen2 refresh",
      "A tumbling window that fires once per day"
    ],
    answer: [0],
    explanation: "Streaming ingestion through eventstreams into a KQL database/Eventhouse delivers events with sub-second-to-seconds latency for continuous real-time analytics. Batch approaches introduce hours of delay."
  },
  {
    id: 65,
    domain: 2,
    category: 1,
    type: "single",
    question: "You load sales data from an operational database daily, but only rows changed since the last load should be processed. Which pattern should you use?",
    options: [
      "Incremental load using a watermark column (e.g., ModifiedDate) tracked per run",
      "Full truncate-and-reload every day",
      "Streaming ingestion of the whole table",
      "Random sampling of source rows"
    ],
    answer: [0],
    explanation: "Incremental loads track the last processed watermark (datetime/id) and only fetch newer rows, dramatically reducing transfer and processing compared to full reloads."
  },
  {
    id: 66,
    domain: 2,
    category: 2,
    type: "single",
    question: "You are modeling the gold layer of a Fabric warehouse for Power BI reporting. Sales metrics are stored once, with descriptive attributes normalized into separate tables joined by keys. What schema are you building?",
    options: [
      "Star schema with fact and dimension tables",
      "A single flat wide table",
      "A document store",
      "A graph database"
    ],
    answer: [0],
    explanation: "Dimensional modeling organizes data into a star schema: a central fact table of measures and denormalized dimension tables for descriptive context, optimized for BI workloads."
  },
  {
    id: 67,
    domain: 3,
    category: 5,
    type: "single",
    question: "Data pipeline runs fail intermittently, causing delays in data processing. You need to monitor data pipeline runs to identify the root cause of failures. What should you do?",
    options: [
      "Extend timeout settings for pipelines",
      "Retry failed runs without investigation",
      "Use a third-party tool to monitor pipeline runs",
      "Use the Monitoring hub to analyze pipeline run details"
    ],
    answer: [3],
    explanation: "The Monitoring hub provides integrated run details and status for pipelines, dataflows, Spark apps, and more, letting you diagnose failures. Extending timeouts or blind retries ignore the root cause."
  },
  {
    id: 68,
    domain: 3,
    category: 5,
    type: "single",
    question: "Issues with data ingestion processes failing intermittently have delayed data availability for reporting. You need to determine the cause of these failures and monitor ingestion effectively. What should you do?",
    options: [
      "Enable alerts only for non-critical issues",
      "Increase data ingestion frequency",
      "Use a basic logging tool for monitoring",
      "Use the Monitor hub to filter activities by status and start time"
    ],
    answer: [3],
    explanation: "Filtering Monitor hub activities by status and start time reveals failure patterns that point to the root cause. More frequent ingestion compounds the problem and basic logging lacks Fabric-native integration."
  },
  {
    id: 69,
    domain: 3,
    category: 5,
    type: "multiple",
    question: "There are issues with delayed data ingestion and transformation processes in a lakehouse. You need to identify and resolve the causes of these delays to improve efficiency. Which two actions should you perform? (Select TWO)",
    options: [
      "Filter activities by status and start time",
      "Increase data storage capacity",
      "Optimize data transformation processes without diagnosis",
      "Set up alerts for data process delays",
      "Delete old pipeline run history"
    ],
    answer: [0, 3],
    explanation: "Filtering Monitor hub activities identifies which processes are delayed, and alerts give proactive notification when delays occur. Adding storage or optimizing blindly may not address the actual cause."
  },
  {
    id: 70,
    domain: 3,
    category: 5,
    type: "single",
    question: "You have a Fabric workspace that contains a lakehouse. You plan to ingest data into the lakehouse and need to monitor the ingestion process. What should you use?",
    options: [
      "The Monitor hub",
      "The Fabric Capacity Metrics Power BI app",
      "The Real-time hub only",
      "Azure Monitor"
    ],
    answer: [0],
    explanation: "The Monitor hub tracks ingestion and transformation activities across items. The Capacity Metrics app shows capacity/CU usage, not per-item ingestion details."
  },
  {
    id: 71,
    domain: 3,
    category: 5,
    type: "single",
    question: "A pipeline named Pipeline1 runs every morning and loads data into a lakehouse successfully, but the load takes longer than expected. You need to monitor the data transformation process to identify possible performance issues. What should you use?",
    options: [
      "A dataflow",
      "The Monitoring hub",
      "An activator",
      "The OneLake file explorer"
    ],
    answer: [1],
    explanation: "The Monitoring hub surfaces transformation metrics and performance details. Dataflows perform transformations, activators respond to events, and OneLake is storage."
  },
  {
    id: 72,
    domain: 3,
    category: 5,
    type: "single",
    question: "A pipeline runs every 15 minutes, ingesting data and refreshing a Power BI report. Business users require notifications when ingestion is delayed or fails - the alert must trigger automatically when a condition is detected in changing data. What should you use?",
    options: [
      "Activator",
      "Capacity",
      "Monitor hub",
      "OneLake"
    ],
    answer: [0],
    explanation: "Activator (data activator) monitors changing/streaming data and triggers actions such as alerts and workflows when conditions or thresholds are met. The Monitor hub shows operational status but does not create rule-based data alerts."
  },
  {
    id: 73,
    domain: 3,
    category: 5,
    type: "single",
    question: "Your Fabric capacity is nearing its limits and you need to analyze how much each workload (Spark, pipelines, SQL) consumes in Capacity Units over time. What should you use?",
    options: [
      "The Fabric Capacity Metrics Power BI app",
      "The Monitor hub only",
      "Azure Cost Management",
      "A KQL database"
    ],
    answer: [0],
    explanation: "The Microsoft Fabric Capacity Metrics app reports CU consumption per item/workload over time, including throttling and overages, enabling targeted capacity optimization."
  },
  {
    id: 74,
    domain: 3,
    category: 5,
    type: "single",
    question: "Users report that interactive warehouse queries intermittently stall for minutes during heavy nightly Spark loads. Capacity is on an F64 and usage shows near 100% CU. What is happening?",
    options: [
      "The capacity is throttling requests - interactive queries are delayed while queued workloads consume CU",
      "The warehouse is corrupted",
      "Users lack SELECT permission intermittently",
      "The SQL endpoint is offline"
    ],
    answer: [0],
    explanation: "When capacity CU is exhausted, Fabric throttles by delaying/queuing requests rather than failing them, so interactive queries stall behind heavy background loads. Options include separating workloads on different capacities or scaling up."
  },
  {
    id: 75,
    domain: 3,
    category: 3,
    type: "single",
    question: "Query performance on a lakehouse has degraded due to an increasing number of small Parquet files generated during ingestion. You need to reduce the number of small files. What should you do?",
    options: [
      "Apply V-Order for sorting and compression",
      "Increase file size using Delta Lake compaction",
      "Use the Lakehouse API for file management",
      "Use OPTIMIZE to consolidate small files"
    ],
    answer: [3],
    explanation: "The OPTIMIZE command (table maintenance) consolidates many small Parquet files into larger ones, reducing file scan overhead and improving query performance."
  },
  {
    id: 76,
    domain: 3,
    category: 3,
    type: "multiple",
    question: "Query performance on a Delta table has degraded due to small Parquet files. You need to optimize the Delta table to improve query efficiency. Which two actions should you perform? (Select TWO)",
    options: [
      "Apply V-Order for better data sorting and compression",
      "Convert to Hive table format",
      "Increase the number of partitions dramatically",
      "Use the OPTIMIZE command to consolidate files",
      "Disable time travel"
    ],
    answer: [0, 3],
    explanation: "V-Order improves sorting, encoding, and compression for reads, and OPTIMIZE consolidates small files into larger ones. Hive format is unsupported for Delta tables, and excessive partitioning adds overhead."
  },
  {
    id: 77,
    domain: 3,
    category: 3,
    type: "single",
    question: "Spark jobs involving complex transformations and aggregations on Delta format data are slow. You need to enhance performance without modifying the existing codebase. What should you do?",
    options: [
      "Enable adaptive query execution",
      "Enable dynamic allocation",
      "Enable high concurrency mode",
      "Enable the native execution engine"
    ],
    answer: [3],
    explanation: "The native execution engine (available in environment settings) accelerates many Spark operations on Delta data with no code changes. The other settings do not specifically target this workload pattern."
  },
  {
    id: 78,
    domain: 3,
    category: 3,
    type: "single",
    question: "Some lakehouse queries involving user-defined functions (UDFs) do not perform as expected. You need to ensure optimal query performance while maintaining use of UDFs. What should you do?",
    options: [
      "Enable high concurrency mode",
      "Enable query caching",
      "Switch to a different execution engine",
      "Adjust the Spark configuration"
    ],
    answer: [3],
    explanation: "When UDFs are incompatible with the native execution engine, configuring the Spark environment to run those queries with the traditional Spark engine preserves functionality and performance."
  },
  {
    id: 79,
    domain: 3,
    category: 3,
    type: "single",
    question: "Spark jobs start failing across multiple notebooks after a runtime update. The environment shows several outdated library versions. What should you do first?",
    options: [
      "Republish the environment after aligning libraries with the new runtime",
      "Increase executor memory",
      "Restart all notebooks",
      "Move the workspace to another capacity"
    ],
    answer: [0],
    explanation: "Post-runtime-update failures are typically library incompatibilities. Update libraries to match the new runtime, remove incompatible ones, and republish the environment so attached sessions pick up the fix."
  },
  {
    id: 80,
    domain: 3,
    category: 5,
    type: "single",
    question: "Warehouse users complain that specific dashboards are slow. You need to find the exact long-running T-SQL queries and who ran them over the past week. What should you use?",
    options: [
      "Query insights in the Fabric portal",
      "The Capacity Metrics app",
      "The Monitor hub pipelines section",
      "OneLake storage metrics"
    ],
    answer: [0],
    explanation: "Query insights reports the warehouse's executed queries with duration, CPU, status, and user, letting you pinpoint long-running queries for tuning."
  },
  {
    id: 81,
    domain: 3,
    category: 4,
    type: "multiple",
    question: "An eventstream processing real-time data is affected by frequent runtime errors. You need to identify and resolve the errors. Which three actions should you perform? (Select THREE)",
    options: [
      "Check Data insights for event metrics",
      "Disable eventstream data transformation",
      "Filter logs by error severity",
      "Modify data transformation logic without diagnosis",
      "Review Runtime logs for error details"
    ],
    answer: [0, 2, 4],
    explanation: "Runtime logs give detailed error information, Data insights surface event flow metrics, and severity filtering prioritizes critical errors. Blindly changing transformation logic or disabling processing does not address the root cause."
  },
  {
    id: 82,
    domain: 3,
    category: 4,
    type: "single",
    question: "Reports about delayed data availability show your batch pipeline cannot meet near-real-time SLAs. You need to optimize the ingestion process for timely data availability. What should you recommend?",
    options: [
      "Implement data partitioning for faster access",
      "Increase the number of data nodes",
      "Switch to micro-batch processing",
      "Use Spark Structured Streaming for real-time processing"
    ],
    answer: [3],
    explanation: "Spark Structured Streaming processes data continuously as it arrives, directly addressing real-time availability. Micro-batching still introduces delays, and partitioning or nodes alone do not fix ingestion latency."
  },
  {
    id: 83,
    domain: 3,
    category: 3,
    type: "single",
    question: "Many analysts run small interactive Spark sessions on shared capacity, and session startup overhead wastes capacity units. You need to reduce startup cost by sharing a single Spark session among multiple users. What should you enable?",
    options: [
      "High concurrency mode",
      "The native execution engine",
      "Tumbling window triggers",
      "V-Order"
    ],
    answer: [0],
    explanation: "High concurrency mode allows multiple users/sessions to share one running Spark cluster, reducing cold-start overhead and capacity consumption for small interactive workloads."
  },
  {
    id: 84,
    domain: 3,
    category: 3,
    type: "single",
    question: "A Spark job alternates between under-utilized and overloaded executor counts as data volume changes across pipeline stages. Which setting should you adjust?",
    options: [
      "Enable dynamic allocation of executors",
      "Fixed executor count of 8",
      "Disable autoscale",
      "Increase the batch size only"
    ],
    answer: [0],
    explanation: "Dynamic allocation adds and removes executors based on workload, keeping utilization efficient as data volume changes. Fixed counts either starve or waste resources."
  },
  {
    id: 85,
    domain: 3,
    category: 5,
    type: "single",
    question: "You need to understand how much of your capacity's CU was consumed by each item over the last 14 days and which items push usage above 100%. Which feature provides this analysis?",
    options: [
      "The Capacity Metrics app's timepoint and item detail reports",
      "The Monitor hub's pipeline filters",
      "Query insights",
      "The deployment pipeline history"
    ],
    answer: [0],
    explanation: "The Capacity Metrics app provides timepoint point-in-time CU utilization and per-item breakdowns, highlighting items that over-consume capacity."
  },
  {
    id: 86,
    domain: 3,
    category: 5,
    type: "single",
    question: "A Dataflow Gen2 refresh runs for hours and is the longest item in the capacity metrics. Which action typically improves its runtime most?",
    options: [
      "Enable the enhanced compute engine",
      "Reduce the gateway timeout",
      "Split into one dataflow per source table with no staging",
      "Schedule more frequent refreshes"
    ],
    answer: [0],
    explanation: "The enhanced compute engine parallelizes and speeds up Dataflow Gen2 transformations, often the single biggest refresh performance improvement. More frequent refreshes increase load."
  },
  {
    id: 87,
    domain: 3,
    category: 3,
    type: "single",
    question: "Time travel on a frequently updated Delta table takes growing storage because obsolete files are never cleaned. You need to remove files older than 7 days. What should you do?",
    options: [
      "Run VACUUM with a retention of 7 days on the table",
      "Delete the Files folder manually",
      "Drop and recreate the table weekly",
      "Disable Delta logging"
    ],
    answer: [0],
    explanation: "VACUUM removes unreferenced old files beyond the retention threshold, reclaiming storage while preserving time travel within the retention window."
  },
  {
    id: 88,
    domain: 3,
    category: 3,
    type: "single",
    question: "Queries on a yearly-partitioned sales Delta table always filter by Month and SalesRegion. Small-file counts and partition scans are hurting performance. What should you do?",
    options: [
      "Repartition by a composite key aligned to the filter columns (e.g., Year/Month) and run OPTIMIZE",
      "Remove all partitions",
      "Convert to CSV storage",
      "Increase CU capacity only"
    ],
    answer: [0],
    explanation: "Partitioning should align with actual query filters; repartitioning on Year/Month with OPTIMIZE compaction reduces scanned files. Removing partitions or changing format worsens reads."
  },
  {
    id: 89,
    domain: 3,
    category: 1,
    type: "single",
    question: "A flaky API source occasionally fails during a Copy activity. You need the pipeline to attempt the activity again automatically before failing. What should you configure?",
    options: [
      "Activity retry policy (count and interval)",
      "A Fail activity before the Copy",
      "A schedule trigger every 5 minutes",
      "Two parallel copies of the same data"
    ],
    answer: [0],
    explanation: "Retry policy on the activity re-executes it a set number of times with a delay before marking it failed, handling transient source errors automatically."
  },
  {
    id: 90,
    domain: 3,
    category: 5,
    type: "single",
    question: "You need to review a Spark notebook's execution history, including run duration, stage metrics, and logs for a failed run yesterday. Where in the Monitoring hub should you look?",
    options: [
      "Spark applications",
      "Data pipelines runs",
      "Semantic model refreshes",
      "SQL endpoint status"
    ],
    answer: [0],
    explanation: "The Monitor hub's Spark applications section lists notebook/job runs with duration and links to detailed logs, enabling diagnosis of failed or slow Spark executions."
  },
  {
    id: 91,
    domain: 3,
    category: 5,
    type: "single",
    question: "Business users must be emailed automatically whenever a semantic model refresh fails before 08:00 so they can act before trading hours. What should you use?",
    options: [
      "An activator rule on the refresh event that sends an email/Teams action",
      "Ask users to check the Monitor hub every morning",
      "A daily scheduled report of all runs",
      "The Capacity Metrics app"
    ],
    answer: [0],
    explanation: "Activator can monitor events/conditions and trigger automated actions like email or Teams notifications, giving users timely, automated alerting instead of manual checking."
  },
  {
    id: 92,
    domain: 3,
    category: 5,
    type: "single",
    question: "After adding a new team's workloads to your F32 capacity, all Fabric items slow down at month-end. The Capacity Metrics app shows CU at 100% for hours with heavy throttling. What is the most direct remediation?",
    options: [
      "Scale up the capacity or move some workloads to another capacity",
      "Increase all pipeline timeouts",
      "Recreate all lakehouses",
      "Turn off the Monitor hub"
    ],
    answer: [0],
    explanation: "Sustained 100% CU with throttling means the capacity is undersized for the combined workload; scaling up or isolating workloads on separate capacities removes the noisy-neighbor contention."
  },
  {
    id: 93,
    domain: 3,
    category: 3,
    type: "single",
    question: "You want small-file compaction, V-Order maintenance, and old-file cleanup to run automatically on your lakehouse tables without manual notebook runs. What should you implement?",
    options: [
      "A scheduled pipeline that runs OPTIMIZE and VACUUM commands periodically",
      "Manual OPTIMIZE runs after each incident",
      "A report on table file counts",
      "Disable Delta maintenance features"
    ],
    answer: [0],
    explanation: "Automating table maintenance (OPTIMIZE/VACUUM) via a scheduled pipeline keeps tables compacted and storage lean without relying on manual intervention."
  },
  {
    id: 94,
    domain: 3,
    category: 3,
    type: "single",
    question: "Files arrive already V-ordered from an upstream system. Your Spark writes re-sort data, adding cost with no query benefit. What should you do?",
    options: [
      "Disable V-Order on writes via Spark configuration (spark.microsoft.delta.vOrder.enabled = false)",
      "Keep V-Order but add more nodes",
      "Convert upstream files to CSV",
      "Remove all Spark transformations"
    ],
    answer: [0],
    explanation: "When data is already V-ordered, disabling V-Order for writes avoids redundant sorting work. It is controlled by the spark.microsoft.delta.vOrder.enabled Spark configuration."
  },
  {
    id: 95,
    domain: 3,
    category: 4,
    type: "single",
    question: "You need to confirm whether events are flowing through an eventstream, how many were processed, and where drops occur. What should you check?",
    options: [
      "The eventstream's Data insights and Runtime logs",
      "The warehouse statistics",
      "The deployment pipeline history",
      "The Git commit log"
    ],
    answer: [0],
    explanation: "Data insights show event flow metrics (input/processed/dropped), while Runtime logs provide error-level detail - together they pinpoint eventstream processing issues."
  },
  {
    id: 96,
    domain: 3,
    category: 5,
    type: "single",
    question: "Development experiments repeatedly degrade the performance of production reports on a shared capacity. What is the recommended isolation fix?",
    options: [
      "Assign dev workspaces to a separate capacity (or use trial capacity) so they never compete with production CU",
      "Run all workloads in one workspace for fairness",
      "Throttle the production workspace",
      "Increase the number of domains"
    ],
    answer: [0],
    explanation: "Capacity assignment is the isolation boundary in Fabric. Placing dev/test on their own capacity prevents noisy-neighbor CU contention with production workloads."
  },
  {
    id: 97,
    domain: 3,
    category: 5,
    type: "single",
    question: "Your organization's capacity sits idle overnight and on weekends. You need to reduce costs without deleting the capacity's content. What should you do?",
    options: [
      "Pause the capacity when it is not needed (content and data are preserved)",
      "Delete and recreate the capacity each morning",
      "Move all items to My workspace",
      "Disable all scheduled triggers permanently"
    ],
    answer: [0],
    explanation: "Fabric capacities can be paused/resumed - you pay only for resumed time and content/data is retained. Recreating capacities or deleting items is destructive and unnecessary."
  },
  {
    id: 98,
    domain: 3,
    category: 5,
    type: "single",
    question: "You need to investigate a specific Dataflow Gen2 refresh that failed three days ago, including its refresh history and stage durations. Where can you find this?",
    options: [
      "The Monitor hub's dataflows section",
      "The Capacity Metrics app only",
      "The lakehouse SQL endpoint",
      "OneLake file explorer"
    ],
    answer: [0],
    explanation: "The Monitor hub's dataflows area lists refresh runs with status, timing, and links to details, including historical runs - the primary place to troubleshoot refresh failures."
  },
  {
    id: 99,
    domain: 3,
    category: 1,
    type: "single",
    question: "On-call engineers must be notified immediately when a critical pipeline fails, with the error details included in a Teams message. What should you add to the pipeline?",
    options: [
      "An Office 365 Outlook / Teams activity on the pipeline's On-failure path",
      "A second copy of the failing activity",
      "A new schedule trigger",
      "A Fail activity with no message"
    ],
    answer: [0],
    explanation: "Data Factory pipelines in Fabric include Office 365 Outlook and Teams activities; wiring them to the failure path sends automatic notifications with pipeline/error context."
  },
  {
    id: 100,
    domain: 3,
    category: 3,
    type: "single",
    question: "A notebook writes thousands of tiny files per run to a Delta table, degrading reads. You need fewer, larger output files written automatically during Spark writes. What should you do?",
    options: [
      "Enable Optimize Write (and keep V-Order) on the Spark session/environment",
      "Disable V-Order",
      "Write to CSV instead",
      "Increase partition count to one per record"
    ],
    answer: [0],
    explanation: "Optimize Write controls file sizes on write, producing fewer larger files that dramatically reduce small-file problems for downstream reads - a default-on Fabric Spark setting."
  }
];
