const DP700_QUESTIONS = [
  {
    "id": 1,
    "number": 1,
    "type": "single",
    "tags": [
      "Case Study"
    ],
    "prompt": "This is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\nTo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\nAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\nTo start the case study -\nTo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions.\nClicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\nOverview. Company Overview -\nContoso, Ltd. is an online retail company that wants to modernize its analytics platform by moving to Fabric. The company plans to begin using Fabric for marketing analytics.\nOverview. IT Structure -\nThe company’s IT department has a team of data analysts and a team of data engineers that use analytics systems.\nThe data engineers perform the ingestion, transformation, and loading of data. They prefer to use Python or SQL to transform the data.\nThe data analysts query data and create semantic models and reports. They are qualified to write queries in Power Query and T-SQL.\nExisting Environment. Fabric -\nContoso has an F64 capacity named Cap1. All Fabric users are allowed to create items. Contoso has two workspaces named WorkspaceA and WorkspaceB that currently use Pro license mode.\nExisting Environment. Source Systems\nContoso has a point of sale (POS) system named POS1 that uses an instance of SQL Server on Azure Virtual Machines in the same Microsoft Entra tenant as Fabric. The host virtual machine is on a private virtual network that has public access blocked. POS1 contains all the sales transactions that were processed on the company’s website.\nThe company has a software as a service (SaaS) online marketing app named MAR1. MAR1 has seven entities. The entities contain data that relates to email open rates and interaction rates, as well as website interactions. The data can be exported from MAR1 by calling REST APIs. Each entity has a different endpoint.\nContoso has been using MAR1 for one year. Data from prior years is stored in Parquet files in an Amazon Simple Storage Service (Amazon S3) bucket. There are 12 files that range in size from 300 MB to 900 MB and relate to email interactions.\nExisting Environment. Product Data\nPOS1 contains a product list and related data. The data comes from the following three tables:\nProducts -\nProductCategories -\nProductSubcategories -\nIn the data, products are related to product subcategories, and subcategories are related to product categories.\nExisting Environment. Azure -\nContoso has a Microsoft Entra tenant that has the following mail-enabled security groups: DataAnalysts: Contains the data analysts DataEngineers: Contains the data engineers Contoso has an Azure subscription.\nThe company has an existing Azure DevOps organization and creates a new project for repositories that relate to Fabric.\nExisting Environment. User Problems\nThe VP of marketing at Contoso requires analysis on the effectiveness of different types of email content. It typically takes a week to manually compile and analyze the data. Contoso wants to reduce the time to less than one day by using Fabric.\nThe data engineering team has successfully exported data from MAR1. The team experiences transient connectivity errors, which causes the data exports to fail.\n\nRequirements. Planned Changes -\nContoso plans to create the following two lakehouses:\nLakehouse1: Will store both raw and cleansed data from the sources\nLakehouse2: Will serve data in a dimensional model to users for analytical queries Additional items will be added to facilitate data ingestion and transformation. Contoso plans to use Azure Repos for source control in Fabric.\nRequirements. Technical Requirements\nThe new lakehouses must follow a medallion architecture by using the following three layers: bronze, silver, and gold. There will be extensive data cleansing required to populate the MAR1 data in the silver layer, including deduplication, the handling of missing values, and the standardizing of capitalization. Each layer must be fully populated before moving on to the next layer. If any step in populating the lakehouses fails, an email must be sent to the data engineers.\nData imports must run simultaneously, when possible.\nThe use of email data from the Amazon S3 bucket must meet the following requirements: Minimize egress costs associated with cross-cloud data access.\nPrevent saving a copy of the raw data in the lakehouses.\nItems that relate to data ingestion must meet the following requirements:\nThe items must be source controlled alongside other workspace items.\nIngested data must land in the bronze layer of Lakehouse1 in the Delta format. No changes other than changes to the file formats must be implemented before the data lands in the bronze layer.\nDevelopment effort must be minimized and a built-in connection must be used to import the source data. In the event of a connectivity error, the ingestion processes must attempt the connection again. Lakehouses, data pipelines, and notebooks must be stored in WorkspaceA. Semantic models, reports, and dataflows must be stored in WorkspaceB.\nOnce a week, old files that are no longer referenced by a Delta table log must be removed.\nRequirements. Data Transformation\nIn the POS1 product data, ProductID values are unique. The product dimension in the gold layer must include only active products from product list. Active products are identified by an IsActive value of 1. Some product categories and subcategories are NOT assigned to any product. They are NOT analytically relevant and must be omitted from the product dimension in the gold layer.\nRequirements. Data Security -\nSecurity in Fabric must meet the following requirements:\nThe data engineers must have read and write access to all the lakehouses, including the underlying files. The data analysts must only have read access to the Delta tables in the gold layer. The data analysts must NOT have access to the data in the bronze and silver layers. The data engineers must be able to commit changes to source control in WorkspaceA. You need to ensure that the data analysts can access the gold layer lakehouse. What should you do?",
    "questionImages": [],
    "options": [
      "Add the DataAnalyst group to the Viewer role for WorkspaceA.",
      "Share the lakehouse with the DataAnalysts group and grant the Build reports on the default semantic model permission.",
      "Share the lakehouse with the DataAnalysts group and grant the Read all SQL Endpoint data permission.",
      "Share the lakehouse with the DataAnalysts group and grant the Read all Apache Spark permission."
    ],
    "answerText": "C",
    "answerLetters": [
      2
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "C: Share the lakehouse with the DataAnalysts group and grant the Read all data permission.This approach ensures that data analysts have the necessary read access to the Delta tables in the gold layer, aligning with the requirement that they should not have access to data in the bronze and silver layers.\n\nBy granting Read all SQL Endpoint data permission, the analysts get the necessary and sufficient access to query the gold layer data while adhering to the principle of least privilege.\n\nWhy other options are incorrect:\n\nOption A (Viewer role for WorkspaceA): Granting a workspace-level Viewer role gives the group read access to all items in the workspace (reports, dashboards, notebooks, etc.), which might be over-permissioning if they only need to query lakehouse data.\n\nOption B (Build reports permission): This is ideal if the analysts only need to build Power BI reports on top of the predefined default semantic model, but it restricts them from writing raw SQL queries against the underlying tables.\n\nOption D (Read all Apache Spark permission): This allows users to read the data using Spark engines (like notebooks), which is typically reserved for data engineers or data scientists rather than standard data analysts who primarily use SQL.",
    "sourcePages": [
      4,
      5,
      6
    ],
    "category": 5
  },
  {
    "id": 2,
    "number": 2,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace.\nYou have semi-structured data.\nYou need to read the data by using T-SQL, KQL, and Apache Spark. The data will only be written by using Spark.\nWhat should you use to store the data?",
    "questionImages": [],
    "options": [
      "a lakehouse",
      "an eventhouse",
      "a datamart",
      "a warehouse"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "B. an eventhouse .\n\n- T-SQL, KQL and Spark can be used on Eventhouse\n\n- T-SQL & Spark can be used on Lakehouse\n\nAn eventhouse suggests the focus is on storing event-based or streaming data. While the data itself is semi-structured and written using Apache Spark, the choice of an eventhouse aligns with scenarios where real-time ingestion and analysis of data streams are required. Additionally, an eventhouse is optimized for applications handling high-frequency data events, making it suitable for Spark-based write operations and enabling the integration of T-SQL, KQL, and Spark query capabilities.\n\nWhy the Other Options are Incorrect\n\nStorage TypeWhy it doesn't fit the requirementsB. EventhousePrimarily designed for real-time streaming data and log analytics using KQL. While it can interact with Spark and T-SQL, it is not the primary storage solution when the data must be natively written using Spark and queried heavily via traditional T-SQL.C. DatamartA legacy Power BI feature meant for small-scale, relational data entry that relies on Power Query and an Azure SQL Database backend, not Spark engines.D. WarehouseFabric Synapse Data Warehouses are optimized for T-SQL centric workloads (both reading and writing). A Warehouse does not support direct Spark writes to its managed tables; data must be written using T-SQL commands.",
    "sourcePages": [
      6
    ],
    "category": 4
  },
  {
    "id": 3,
    "number": 3,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a warehouse named Warehouse1.\nYou have an on-premises Microsoft SQL Server database named Database1 that is accessed by using an on-premises data gateway.\nYou need to copy data from Database1 to Warehouse1.\nWhich item should you use?",
    "questionImages": [],
    "options": [
      "a Dataflow Gen1 dataflow",
      "a data pipeline",
      "a KQL queryset",
      "a notebook"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "B: a data pipeline.\n\nThe pipeline in Fabric works same way as pipeline in Data Factory. It supports the use of self-hosted Integrated Runtime (IR) which is used to establish connection between a private network (on-prem) and Azure cloud.\n\nA data pipeline is the most suitable tool for moving data between different sources and destinations. In this case, you need to copy data from your on-premises Microsoft SQL Server database (Database1) to your Fabric warehouse (Warehouse1). A data pipeline can efficiently handle this task by allowing you to define and manage the data transfer process.\n\nWhy the Other Options are Incorrect\n\nA. a Dataflow Gen1 dataflow: Dataflow Gen1 is a legacy Power BI asset type. Even if the question meant Dataflow Gen2 (which is the Fabric standard), dataflows are intended for ETL/light transformations and are significantly slower than pipelines for large-scale hybrid ingestion.\nC. a KQL queryset: A KQL queryset is used exclusively to write and execute Kusto Query Language queries against an Eventhouse or KQL database. It cannot ingest or copy data between external SQL servers and a Fabric warehouse.\nD. a notebook: While a Spark notebook can connect to an on-premises SQL Server, it requires complex network configuration (such as VNet injection or private endpoints) to bypass or interact with an on-premises gateway. It is not the out-of-the-box or primary tool for this specific hybrid copying task.",
    "sourcePages": [
      7
    ],
    "category": 1
  },
  {
    "id": 4,
    "number": 4,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a warehouse named Warehouse1.\nYou have an on-premises Microsoft SQL Server database named Database1 that is accessed by using an on-premises data gateway.\nYou need to copy data from Database1 to Warehouse1.\nWhich item should you use?",
    "questionImages": [],
    "options": [
      "an Apache Spark job definition",
      "a data pipeline",
      "a Dataflow Gen1 dataflow",
      "an eventstream"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "B: a data pipeline.\n\nA data pipeline is specifically designed for orchestrating and automating data movement tasks between different sources and destinations. Here’s why a data pipeline is the best choice for copying data from your on-premises Microsoft SQL Server database (Database1) to your Fabric warehouse (Warehouse1)\n\nData pipelines in Microsoft Fabric are designed to facilitate the movement and transformation of data between various sources and destinations. In this scenario, a data pipeline can be configured to copy data from the on-premises SQL Server database to the Fabric warehouse, utilizing the on-premises data gateway for secure connectivity.\n\nWhy the Other Options are Incorrect\n\nA. an Apache Spark job definition: Spark job definitions are used to run compiled Java, Scala, or Python code for big data processing. They cannot out-of-the-box utilize an on-premises data gateway for secure hybrid connections.\nC. a Dataflow Gen1 dataflow: As noted previously, Dataflow Gen1 is a Power BI legacy item. Even Dataflow Gen2 is less efficient for a direct, high-volume raw copy operation compared to a pipeline.\nD. an eventstream: Fabric Eventstreams are designed for real-time streaming data ingestion (such as IoT telemetry, logs, or clickstream events) rather than pulling batch tables out of a traditional on- premises relational database.",
    "sourcePages": [
      7,
      8
    ],
    "category": 1
  },
  {
    "id": 5,
    "number": 5,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric F32 capacity that contains a workspace. The workspace contains a warehouse named DW1 that is modelled by using MD5 hash surrogate keys.\nDW1 contains a single fact table that has grown from 200 million rows to 500 million rows during the past year.\nYou have Microsoft Power BI reports that are based on Direct Lake. The reports show year-over-year values.\nUsers report that the performance of some of the reports has degraded over time and some visuals show errors.\nYou need to resolve the performance issues. The solution must meet the following requirements: Provide the best query performance.\nMinimize operational costs.\nWhich should you do?",
    "questionImages": [],
    "options": [
      "Change the MD5 hash to SHA256.",
      "Increase the capacity.",
      "Enable V-Order.",
      "Modify the surrogate keys to use a different data type.",
      "Create views."
    ],
    "answerText": "C",
    "answerLetters": [
      2
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "C. Enable V-Order\n\nWhy Enable V-Order is correct\n\nYour scenario highlights:\n\nLarge fact table growth (200M → 500M rows)\n\nDirect Lake Power BI reports\n\nPerformance degradation and visual errors\n\nRequirement for:\n\n✔ Best query performance\n\n✔ Minimal operational cost\n\nV-Order:\n\nOptimizes the physical layout of Delta tables.\n\nImproves columnar compression and scan efficiency.\n\nSignificantly boosts Direct Lake query performance.\n\nRequires no additional capacity cost.\n\nSo it directly addresses performance while keeping costs low.",
    "sourcePages": [
      8,
      9
    ],
    "category": 5
  },
  {
    "id": 6,
    "number": 6,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You have a Fabric workspace that contains a warehouse named DW1. DW1 contains the following tables and columns.\n\nYou need to create an output that presents the summarized values of all the order quantities by year and product. The results must include a summary of the order quantities at the year level for all the products. How should you complete the code? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q06_q1.png",
      "assets/q06_q2.png"
    ],
    "options": [],
    "answerText": "Box1 -> SELECT YEAR || Box2 -> ROLLUP(YEAR(SO.ModifiedDATE), P.Name)",
    "answerLetters": [],
    "answerImages": [],
    "explanationImages": [
      "assets/q06_e1.png",
      "assets/q06_e2.png"
    ],
    "explanation": "Key Details:\n\nThe use of ROLLUP ensures compliance with the requirement for summarized values at different grouping levels.\nSUM(SO.OrderQty) calculates the total order quantities.",
    "sourcePages": [
      9,
      10,
      11,
      12
    ],
    "category": 3
  },
  {
    "id": 7,
    "number": 7,
    "type": "multiple",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a lakehouse named Lakehouse1. Data is ingested into Lakehouse1 as one flat table. The table contains the following columns.\n\nYou plan to load the data into a dimensional model and implement a star schema. From the original flat table, you create two tables named FactSales and DimProduct. You will track changes in DimProduct. You need to prepare the data.\nWhich three columns should you include in the DimProduct table? Each correct answer presents part of the solution.\nNOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q07_q1.png"
    ],
    "options": [
      "Date",
      "ProductName",
      "ProductColor",
      "TransactionID",
      "SalesAmount",
      "ProductID"
    ],
    "answerText": "BCF",
    "answerLetters": [
      1,
      2,
      5
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "B. ProductName: This attribute describes the product and is crucial for understanding and analyzing the data related to each product.\n\nC. ProductColor: This attribute provides additional information about the product, which can be useful for analysis, reporting, and segmentation.\n\nF. ProductID: This is the unique identifier for each product and serves as the primary key for the DimProduct table. It's essential for establishing the relationship between the FactSales table and the DimProduct table.\n\nWhy the Other options are incorrect:\n\nA. Date: Belongs in its own dedicated DimDate or DimCalendar dimension table to allow slicing sales records by year, month, or quarter.\n\nD. TransactionID: This is a transactional grain indicator that stays inside the FactSales table (or serves as a degenerate dimension within the fact table) to identify individual sales events.\nE. SalesAmount: This is a numerical measurement/metric that represents the core business activity. It belongs strictly in the FactSales table so it can be aggregated (summed, averaged, etc.).",
    "sourcePages": [
      12,
      13
    ],
    "category": 2
  },
  {
    "id": 8,
    "number": 8,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains a notebook named Notebook1. In Workspace1, you create a new notebook named Notebook2.\nYou need to ensure that you can attach Notebook2 to the same Apache Spark session as Notebook1. What should you do?",
    "questionImages": [],
    "options": [
      "Enable high concurrency for notebooks.",
      "Enable dynamic allocation for the Spark pool.",
      "Change the runtime version.",
      "Increase the number of executors."
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "A.Enable high concurrency for notebooks: High concurrency allows multiple notebooks to share the same Apache Spark session. This setting ensures that different notebooks can run simultaneously within the same session, facilitating collaboration and efficient resource usage.\n\nWhy the Other Options are Incorrect\n\nB. Enable dynamic allocation for the Spark pool: This feature dynamically scales the number of Spark executors up or down based on the workload volume. It does not allow separate notebooks to share the same session memory space.\nC. Change the runtime version: Changing the Fabric Spark runtime (e.g., upgrading from Spark 3.4 to 3.5) changes the underlying library versions, but it has no impact on session sharing or isolation boundaries.\nD. Increase the number of executors: This adds more computing horsepower to a specific cluster instance but does not merge isolated sessions or allow cross-notebook resource sharing.",
    "sourcePages": [
      13
    ],
    "category": 3
  },
  {
    "id": 9,
    "number": 9,
    "type": "multiple",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains a lakehouse named Lakehouse1. Lakehouse1 contains the following tables:\nOrders -\nCustomer -\nEmployee -\nThe Employee table contains Personally Identifiable Information (PII).\nA data engineer is building a workflow that requires writing data to the Customer table, however, the user does NOT have the elevated permissions required to view the contents of the Employee table. You need to ensure that the data engineer can write data to the Customer table without reading data from the Employee table.\nWhich three actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.",
    "questionImages": [],
    "options": [
      "Share Lakehouse1 with the data engineer.",
      "Assign the data engineer the Contributor role for Workspace2.",
      "Assign the data engineer the Viewer role for Workspace2.",
      "Assign the data engineer the Contributor role for Workspace1.",
      "Migrate the Employee table from Lakehouse1 to Lakehouse2.",
      "Create a new workspace named Workspace2 that contains a new lakehouse named Lakehouse2.",
      "Assign the data engineer the Viewer role for Workspace1."
    ],
    "answerText": "DEF",
    "answerLetters": [
      3,
      4,
      5
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "D. Assign the data engineer the Contributor role for Workspace1:\n\nAssigning the Contributor role to the data engineer for Workspace1 grants them the necessary permissions to write data to the Customer table in Lakehouse1. However, since the data engineer does not have elevated permissions to view the Employee table, they won't be able to access its content.\n\nE. Migrate the Employee table from Lakehouse1 to Lakehouse2:\n\nMoving the Employee table, which contains Personally Identifiable Information (PII), to a separate Lakehouse2 helps ensure that the data engineer cannot accidentally or intentionally access it. This action keeps sensitive data segregated from the data engineer's operational environment.\n\nF. Create a new workspace named Workspace2 that contains a new lakehouse named\nLakehouse2:\n\nBy creating a new workspace and lakehouse for the Employee table, you further isolate the sensitive data. The data engineer can still perform their tasks in Workspace1 without accessing Workspace2, ensuring secure data handling and compliance with privacy requirements.",
    "sourcePages": [
      13,
      14
    ],
    "category": 5
  },
  {
    "id": 10,
    "number": 10,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric warehouse named DW1. DW1 contains a table that stores sales data and is used by multiple sales representatives.\nYou plan to implement row-level security (RLS).\nYou need to ensure that the sales representatives can see only their respective data. Which warehouse object do you require to implement RLS?",
    "questionImages": [],
    "options": [
      "STORED PROCEDURE",
      "CONSTRAINT",
      "SCHEMA",
      "FUNCTION"
    ],
    "answerText": "D",
    "answerLetters": [
      3
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "To implement Row-Level Security (RLS) in a Fabric warehouse like DW1, need to use a FUNCTION to define the filtering logic. Specifically, a user-defined function (UDF) is created and associated with the\n\nRLS policy to determine which rows each user can access.\n\nWhy the Other Options are Incorrect\n\nA. STORED PROCEDURE: Stored procedures can contain query logic and parameters, but they cannot be bound to tables natively as automatic, transparent row-filtering security predicates.\nB. CONSTRAINT: Constraints (like Primary Key, Foreign Key, or Check constraints) enforce data integrity and business rules at the schema level. They do not evaluate who is executing a query to filter data at runtime.\nC. SCHEMA: Schemas are logical containers used to organize database objects and manage permissions at the object level (e.g., granting read access to an entire schema), but they do not filter rows dynamically inside a specific table.\n\nReference:\n\nhttps://learn.microsoft.com/en-us/fabric/data-warehouse/tutorial-row-level-security#2-define-security- policies",
    "sourcePages": [
      14,
      15
    ],
    "category": 5
  },
  {
    "id": 11,
    "number": 11,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You have a Fabric workspace named Workspace1_DEV that contains the following items: 10 reports\nFour notebooks -\nThree lakehouses -\nTwo data pipelines -\nTwo Dataflow Gen1 dataflows -\nThree Dataflow Gen2 dataflows -\nFive semantic models that each has a scheduled refresh policy You create a deployment pipeline named Pipeline1 to move items from Workspace1_DEV to a new workspace named Workspace1_TEST.\nYou deploy all the items from Workspace1_DEV to Workspace1_TEST.\nFor each of the following statements, select Yes if the statement is true. Otherwise, select No. NOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q11_q1.png"
    ],
    "options": [],
    "answerText": "No/Yes/No",
    "answerLetters": [],
    "answerImages": [],
    "explanationImages": [
      "assets/q11_e1.png"
    ],
    "explanation": "1. Data from the semantic models will be deployed to the target stage.\n\nAnswer: No Semantic models are only deployed to the target stage in the form of metadata. The deployment process does not copy actual data; instead, only the structural and configuration metadata (e.g., model schema and measures) is deployed. The target stage will require a refresh to fetch the data into the semantic models.\nReference: Microsoft Learn - Item Properties Copied During Deployment\n\n2.The Dataflow Gen1 dataflows will be deployed to the target stage.\n\nAnswer: Yes Dataflow Gen1 objects are included in the deployment pipeline and are fully deployed to the target stage, including their configurations. This ensures that Dataflow Gen1 pipelines can run in the target environment. The deployment process supports this functionality without requiring a manual configuration.\n\n3.The scheduled refresh policies will be deployed to the target stage.\n\nAnswer: No The deployment process does not copy or deploy refresh schedules for datasets, semantic models, or other items. Although metadata for the items is deployed, refresh schedules must be manually recreated or configured in the target stage. This limitation is highlighted in Microsoft's documentation.\nReference: Microsoft Learn - Item Properties Copied During Deployment",
    "sourcePages": [
      15,
      16
    ],
    "category": 5
  },
  {
    "id": 12,
    "number": 12,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric deployment pipeline that uses three workspaces named Dev, Test, and Prod. You need to deploy an eventhouse as part of the deployment process.\nWhat should you use to add the eventhouse to the deployment process?",
    "questionImages": [],
    "options": [
      "GitHub Actions",
      "a deployment pipeline",
      "an Azure DevOps pipeline"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "B. a deployment pipeline\n\nMicrosoft Fabric deployment pipelines are designed for managing the deployment of resources (including eventhouses) across different environments (e.g., Dev, Test, Prod). You use a deployment pipeline to automate and control the deployment process across workspaces, ensuring that the eventhouse (along with other resources) is deployed correctly through the stages of your workflow.\n\nGitHub Actions and Azure DevOps pipelines could also be used for deployment, but the Fabric deployment pipeline is specifically built for this use case within Microsoft Fabric and integrates directly with the workspace and stage management.\n\nGet started with deployment pipelines\n\nhttps://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/get-started-with-deployment- pipelines?tabs=from-fabric%2Cnew-ui",
    "sourcePages": [
      16,
      17
    ],
    "category": 5
  },
  {
    "id": 13,
    "number": 13,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains a warehouse named Warehouse1. You plan to deploy Warehouse1 to a new workspace named Workspace2.\nAs part of the deployment process, you need to verify whether Warehouse1 contains invalid references. The solution must minimize development effort.\nWhat should you use?",
    "questionImages": [],
    "options": [
      "a database project",
      "a deployment pipeline",
      "a Python script",
      "a T-SQL script"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Microsoft Fabric's deployment pipelines provide a built-in mechanism to manage and validate the deployment of artifacts like warehouses. When you use a deployment pipeline to move Warehouse1 from one workspace (Workspace1) to another (Workspace2), the pipeline automatically checks for issues such as invalid references or missing dependencies during the deployment process.",
    "sourcePages": [
      17
    ],
    "category": 5
  },
  {
    "id": 14,
    "number": 14,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a Real-Time Intelligence solution and an eventhouse. Users report that from OneLake file explorer, they cannot see the data from the eventhouse. You enable OneLake availability for the eventhouse.\nWhat will be copied to OneLake?",
    "questionImages": [],
    "options": [
      "only data added to new databases that are added to the eventhouse",
      "only the existing data in the eventhouse",
      "no data",
      "both new data and existing data in the eventhouse",
      "only new data added to the eventhouse"
    ],
    "answerText": "E",
    "answerLetters": [
      4
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "E. only new data added to the eventhouse.\n\nWhy this is the Correct Solution\n\nIn Microsoft Fabric, when you toggle OneLake availability to Enabled at the database or eventhouse level, the default behaviour is forward-looking:\n\nDefault Dynamic Behavior: By default, it automatically sets up streaming synchronization for all new data and tables ingested into the eventhouse from that moment onwards.\nHistorical Backfill Requirement: Any existing/historical data currently sitting inside the eventhouse is not copied to OneLake automatically unless you explicitly select the additional \"Apply to existing tables\" checkbox during the activation step to trigger a historic backfill.\n\nWhy the Other Options are Incorrect\n\nA, B, and D: These are incorrect because existing data is ignored by the base activation process, and the option acts at the database/table level rather than automatically expanding to entirely new databases that might be added to the eventhouse container later.\n\nC. no data: Incorrect because the sync engine immediately starts tracking and copying delta parquet format changes for new incoming data",
    "sourcePages": [
      17,
      18
    ],
    "category": 4
  },
  {
    "id": 15,
    "number": 15,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1.\nYou plan to integrate Workspace1 with Azure DevOps.\nYou will use a Fabric deployment pipeline named deployPipeline1 to deploy items from Workspace1 to higher environment workspaces as part of a medallion architecture. You will run deployPipeline1 by using an API call from an Azure DevOps pipeline.\nYou need to configure API authentication between Azure DevOps and Fabric.\nWhich type of authentication should you use?",
    "questionImages": [],
    "options": [
      "service principal",
      "Microsoft Entra username and password",
      "managed private endpoint",
      "workspace identity"
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "A. service principal.\n\nService Principal: A service principal is a security identity used by applications, services, and automation tools to access specific Azure resources. It provides a secure way to authenticate and authorize API calls between Azure DevOps and Fabric. By using a service principal, you can grant the necessary permissions to deployPipeline1 to interact with the Fabric workspace (Workspace1) and deploy items to higher environments. This approach ensures secure and managed access without relying on individual user credentials.\n\nWhy the Other Options are Incorrect\n\nB. Microsoft Entra username and password: Using raw user credentials (known as non- interactive service accounts) violates security best practices, breaks multi-factor authentication (MFA) requirements, and is highly prone to failing if passwords expire.\nC. managed private endpoint: A managed private endpoint is a networking component used to secure the network pathway between Fabric and other cloud services (like Azure SQL or Key Vault). It does not provide an authentication identity or pass credentials.\nD. workspace identity: Workspace Identity is a Fabric-managed feature that allows items within a Fabric workspace (like data pipelines or notebooks) to securely authenticate to other external resources (like Azure Data Lake Store Gen2). It cannot be used by an external tool like Azure DevOps to log into Fabric.",
    "sourcePages": [
      18,
      19
    ],
    "category": 5
  },
  {
    "id": 16,
    "number": 16,
    "type": "single",
    "tags": [],
    "prompt": "You have a Google Cloud Storage (GCS) container named storage1 that contains the files shown in the following table.\n\nYou have a Fabric workspace named Workspace1 that has the cache for shortcuts enabled. Workspace1 contains a lakehouse named Lakehouse1. Lakehouse1 has the shortcuts shown in the following table.\n\nYou need to read data from all the shortcuts.\nWhich shortcuts will retrieve data from the cache?",
    "questionImages": [
      "assets/q16_q1.png",
      "assets/q16_q2.png"
    ],
    "options": [
      "Stores only",
      "Products only",
      "Stores and Products only",
      "Products, Stores, and Trips",
      "Trips only",
      "Products and Trips only"
    ],
    "answerText": "C",
    "answerLetters": [
      2
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "C. Stores and Products only.\n\nBoth are master/reference data, so they retrieve from the cache.\n\nShortcut caching can be used to reduce egress costs associated with cross-cloud data access. As files are read through an external shortcut, the files are stored in a cache for the Fabric workspace. Subsequent read requests are served from cache rather than the remote storage provider. Cached files have a retention period of 24 hours.\n\nhttps://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts#caching",
    "sourcePages": [
      19,
      20
    ],
    "category": 2
  },
  {
    "id": 17,
    "number": 17,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains an Apache Spark job definition named Job1.\nYou have an Azure SQL database named Source1 that has public internet access disabled. You need to ensure that Job1 can access the data in Source1.\nWhat should you create?",
    "questionImages": [],
    "options": [
      "an on-premises data gateway",
      "a managed private endpoint",
      "an integration runtime",
      "a data management gateway"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "B. a managed private endpoint.\n\nManaged Private Endpoint: This allows secure and private communication between Azure services without exposing data to the public internet. By creating a managed private endpoint, you can establish a direct connection between the Apache Spark job in Workspace1 and the Azure SQL database (Source1) while keeping public internet access disabled. This approach ensures that data transfer happens securely within the Azure network.\n\nTo ensure that Job1 can access the data in Source1, you need to create a managed private endpoint. This will allow the Spark job to securely connect to the Azure SQL database without requiring public internet access.",
    "sourcePages": [
      20
    ],
    "category": 5
  },
  {
    "id": 18,
    "number": 18,
    "type": "single",
    "tags": [],
    "prompt": "You have an Azure Data Lake Storage Gen2 account named storage1 and an Amazon S3 bucket named storage2.\nYou have the Delta Parquet files shown in the following table.\n\nYou have a Fabric workspace named Workspace1 that has the cache for shortcuts enabled. Workspace1 contains a lakehouse named Lakehouse1. Lakehouse1 has the following shortcuts: A shortcut to ProductFile aliased as Products A shortcut to StoreFile aliased as Stores A shortcut to TripsFile aliased as Trips The data from which shortcuts will be retrieved from the cache?",
    "questionImages": [
      "assets/q18_q1.png"
    ],
    "options": [
      "Trips and Stores only",
      "Products and Store only",
      "Stores only",
      "Products only",
      "Products, Stores, and Trips"
    ],
    "answerText": "C",
    "answerLetters": [
      2
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Because according to the current Microsoft Fabric shortcut caching rules:\n\nShortcut caching is only supported for GCS, S3, and S3-compatible storage —\n\nADLS Gen2 is not included in the caching support list.\n\n→ This excludes ProductFile (even though it’s small, it’s on ADLS Gen2).\n\nFiles over 1 GB are not cached —\n\n→ This excludes TripsFile (2 GB, S3).\n\nStoreFile is on S3 (supported) and is 25 MB (<1 GB) —\n\n→ Eligible for caching.\n\nResult: Only StoreFile meets the criteria, so the correct choice is C. Stores only.",
    "sourcePages": [
      20,
      21
    ],
    "category": 2
  },
  {
    "id": 19,
    "number": 19,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You have a Fabric workspace named Workspace1 that contains the items shown in the following table.\n\nFor Model1, the Keep your Direct Lake data up to date option is disabled.\nYou need to configure the execution of the items to meet the following requirements: Notebook1 must execute every weekday at 8:00 AM.\nNotebook2 must execute when a file is saved to an Azure Blob Storage container. Model1 must refresh when Notebook1 has executed successfully.\nHow should you orchestrate each item? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q19_q1.png",
      "assets/q19_q2.png"
    ],
    "options": [],
    "answerText": "Box1 ->2 || Box2 -> 3 || Box3 -> 2 || Box4 -> 1",
    "answerLetters": [],
    "answerImages": [],
    "explanationImages": [
      "assets/q19_e1.png",
      "assets/q19_e2.png"
    ],
    "explanation": "",
    "sourcePages": [
      21,
      22,
      23
    ],
    "category": 1
  },
  {
    "id": 20,
    "number": 20,
    "type": "single",
    "tags": [],
    "prompt": "Your company has a sales department that uses two Fabric workspaces named Workspace1 and Workspace2.\nThe company decides to implement a domain strategy to organize the workspaces. You need to ensure that a user can perform the following tasks:\nCreate a new domain for the sales department.\nCreate two subdomains: one for the east region and one for the west region.\nAssign Workspace1 to the east region subdomain.\nAssign Workspace2 to the west region subdomain.\nThe solution must follow the principle of least privilege.\nWhich role should you assign to the user?",
    "questionImages": [],
    "options": [
      "workspace Admin",
      "domain admin",
      "domain contributor",
      "Fabric admin"
    ],
    "answerText": "D",
    "answerLetters": [
      3
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Fabric Admin: Possesses the highest level of permissions within the Fabric environment, enabling the creation of domains and subdomains, as well as the assignment of resources to those subdomains.\n\nWhy the Other Options are Incorrect\n\nA. workspace Admin: This role only gives administrative control over a single specific workspace. It provides zero permissions to create domains, subdomains, or manage tenant-wide organizational boundaries.\nB. domain admin: A Domain Admin can manage an existing domain (such as creating subdomains or assigning workspaces to it). However, because the user must first create the new top-level domain, they cannot use this role to kick off the process.\nC. domain contributor: This is a lower-level role inside an existing domain that allows users to assign workspaces to that domain, but lacks permissions to create domains or subdomains.",
    "sourcePages": [
      24
    ],
    "category": 5
  },
  {
    "id": 21,
    "number": 21,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains a warehouse named DW1 and a data pipeline named Pipeline1.\nYou plan to add a user named User3 to Workspace1.\nYou need to ensure that User3 can perform the following actions:\nView all the items in Workspace1.\nUpdate the tables in DW1.\nThe solution must follow the principle of least privilege.\nYou already assigned the appropriate object-level permissions to DW1.\nWhich workspace role should you assign to User3?",
    "questionImages": [],
    "options": [
      "Admin",
      "Member",
      "Viewer",
      "Contributor"
    ],
    "answerText": "D",
    "answerLetters": [
      3
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "D. Contributor is the correct answer.\n\nRequirements:\n\n✔ View all items in the workspace\n\n✔ Update tables in DW1\n\n✔ Least privilege\n\n✔ Object-level permissions on DW1 already assigned",
    "sourcePages": [
      24,
      25
    ],
    "category": 5
  },
  {
    "id": 22,
    "number": 22,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric capacity that contains a workspace named Workspace1. Workspace1 contains a lakehouse named Lakehouse1, a data pipeline, a notebook, and several Microsoft Power BI reports. A user named User1 wants to use SQL to analyze the data in Lakehouse1.\nYou need to configure access for User1. The solution must meet the following requirements: Provide User1 with read access to the table data in Lakehouse1.\nPrevent User1 from using Apache Spark to query the underlying files in Lakehouse1. Prevent User1 from accessing other items in Workspace1.\nWhat should you do?",
    "questionImages": [],
    "options": [
      "Share Lakehouse1 with User1 directly and select Read all SQL endpoint data.",
      "Assign User1 the Viewer role for Workspace1. Share Lakehouse1 with User1 and select Read all SQL endpoint data.",
      "Share Lakehouse1 with User1 directly and select Build reports on the default semantic model.",
      "Assign User1 the Member role for Workspace1. Share Lakehouse1 with User1 and select Read all SQL endpoint data."
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "A. Share Lakehouse1 with User1 directly and select Read all SQL endpoint data.\n\nShare Lakehouse1 with User1 directly and select Read all SQL endpoint data: This approach grants User1 read access specifically to the table data in Lakehouse1 through the SQL endpoint, without giving them broader permissions in Workspace1 or access to other items. By directly sharing Lakehouse1 and selecting the \"Read all SQL endpoint data\" option, you ensure User1 can use SQL to analyze the data while preventing them from using Apache Spark to query the underlying files.",
    "sourcePages": [
      25
    ],
    "category": 5
  },
  {
    "id": 23,
    "number": 23,
    "type": "dragdrop",
    "tags": [
      "DRAG DROP"
    ],
    "prompt": "You are implementing the following data entities in a Fabric environment:\n\nEntity1: Available in a lakehouse and contains data that will be used as a core organization entity\nEntity2: Available in a semantic model and contains data that meets organizational standards\nEntity3: Available in a Microsoft Power BI report and contains data that is ready for sharing and reuse\nEntity4: Available in a Power BI dashboard and contains approved data for executive-level decision making Your company requires that specific governance processes be implemented for the data. You need to apply endorsement badges to the entities based on each entity’s use case. Which badge should you apply to each entity? To answer, drag the appropriate badges the correct entities. Each badge may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\nNOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q23_q1.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q23_a1.png"
    ],
    "explanationImages": [],
    "explanation": "1.Master Data.\n\nRefers to authoritative data that is central to business operations, often stored in a master data\n\nmanagement system.\n\nThis is typically well-maintained and used across multiple departments.\n\nAssigned to Entity1, as it represents centralized and validated business data.\n\n2.Certified.\n\nIndicates that an entity (such as a dataset or report) is officially validated by an authority in the organization.\n\nTypically used for trusted and critical business data.\n\nAssigned to Entity2 because this entity meets the highest quality standards.\n\n3.Promoted.\n\nIndicates that an entity is recommended for use but is not fully certified.\n\nThis badge is usually given when an item is considered useful but has not gone through a formal approval process.\n\nAssigned to Entity3, which signifies that it is endorsed for use but not yet fully certified.\n\n4. Cannot be Endorsed.\n\nIndicates that an entity does not qualify for endorsement (either promoted or certified).\n\nThis could be due to low-quality data, lack of validation, or experimental datasets.\n\nAssigned to Entity4, meaning it has not met the standards for endorsement.",
    "sourcePages": [
      25,
      26,
      27
    ],
    "category": 5
  },
  {
    "id": 24,
    "number": 24,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You have three users named User1, User2, and User3.\nYou have the Fabric workspaces shown in the following table.\n\nYou have a security group named Group1 that contains User1 and User3.\nThe Fabric admin creates the domains shown in the following table.\n\nUser1 creates a new workspace named Workspace3.\nYou add Group1 to the default domain of Domain1.\nFor each of the following statements, select Yes if the statement is true. Otherwise, select No. NOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q24_q1.png",
      "assets/q24_q2.png",
      "assets/q24_q3.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q24_a1.png"
    ],
    "explanationImages": [],
    "explanation": "User3 has Viewer role access to Workspace3.\n\nNo\n\nUser3 has Domain Contributor access to Domain1.\n\nThe \"Yes\" option is selected, meaning User3 has Domain Contributor permissions in Domain1.\n\nThe Domain Contributor role typically allows managing content within a domain but does not grant full admin rights.\n\nUser2 has Contributor role access to Workspace3.\n\nThe \"No\" option is selected, meaning User2 does NOT have Contributor access to Workspace3.\n\nThe Contributor role would allow editing content in the workspace, but since \"No\" is selected, User2 lacks these permissions.",
    "sourcePages": [
      27,
      28
    ],
    "category": 5
  },
  {
    "id": 25,
    "number": 25,
    "type": "single",
    "tags": [],
    "prompt": "You have two Fabric workspaces named Workspace1 and Workspace2.\nYou have a Fabric deployment pipeline named deployPipeline1 that deploys items from Workspace1 to Workspace2. DeployPipeline1 contains all the items in Workspace1.\nYou recently modified the items in Workspaces1.\nThe workspaces currently contain the items shown in the following table.\n\nItems in Workspace1 that have the same name as items in Workspace2 are currently paired. You need to ensure that the items in Workspace1 overwrite the corresponding items in Workspace2. The solution must minimize effort.\nWhat should you do?",
    "questionImages": [
      "assets/q25_q1.png"
    ],
    "options": [
      "Delete all the items in Workspace2, and then run deployPipeline1.",
      "Rename each item in Workspace2 to have the same name as the items in Workspace1.",
      "Back up the items in Workspace2, and then run deployPipeline1.",
      "Run deployPipeline1 without modifying the items in Workspace2."
    ],
    "answerText": "D",
    "answerLetters": [
      3
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "D. Run deployPipeline1 without modifying the items in Workspace2.\n\nWhen items in Workspace1 and Workspace2 are paired and you run the deployment pipeline (deployPipeline1), the pipeline will automatically update the paired items in Workspace2 with the changes made in Workspace1. This means that the modifications in Workspace1 will overwrite the corresponding items in Workspace2 without requiring any additional steps.",
    "sourcePages": [
      29
    ],
    "category": 5
  },
  {
    "id": 26,
    "number": 26,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains a data pipeline named Pipeline1 and a lakehouse named Lakehouse1.\nYou have a deployment pipeline named deployPipeline1 that deploys Workspace1 to Workspace2. You restructure Workspace1 by adding a folder named Folder1 and moving Pipeline1 to Folder1. You use deployPipeline1 to deploy Workspace1 to Workspace2.\n\nWhat occurs to Workspace2?",
    "questionImages": [],
    "options": [
      "Folder1 is created, Pipeline1 moves to Folder1, and Lakehouse1 is deployed.",
      "Only Pipeline1 and Lakehouse1 are deployed.",
      "Folder1 is created, and Pipeline1 and Lakehouse1 move to Folder1.",
      "Only Folder1 is created and Pipeline1 moves to Folder1."
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "A. Folder1 is created, Pipeline1 moves to Folder1, and Lakehouse1 is deployed.\n\nFolder1 is created: The deployment pipeline will replicate the structure of Workspace1 in Workspace2, including the creation of Folder1.\n\nPipeline1 moves to Folder1: Since Pipeline1 was moved to Folder1 in Workspace1, it will be deployed to Folder1 in Workspace2.\n\nLakehouse1 is deployed: Lakehouse1 is part of Workspace1 and will be deployed to Workspace2 as part of the deployment process.",
    "sourcePages": [
      29,
      30
    ],
    "category": 5
  },
  {
    "id": 27,
    "number": 27,
    "type": "dragdrop",
    "tags": [
      "DRAG DROP"
    ],
    "prompt": "Your company has a team of developers. The team creates Python libraries of reusable code that is used to transform data.\nYou create a Fabric workspace name Workspace1 that will be used to develop extract, transform, and load (ETL) solutions by using notebooks.\nYou need to ensure that the libraries are available by default to new notebooks in Workspace1. Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.",
    "questionImages": [
      "assets/q27_q1.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q27_a1.png"
    ],
    "explanationImages": [],
    "explanation": "Create an environment: Matches with \"Create an environment.\"\n\nThis action involves defining an environment where libraries, dependencies, and configurations are managed.\n\nInstall the libraries :Matches with \"Install the libraries.\"\n\nInstalling libraries involves setting up necessary packages required for development and execution.\n\nSet the default environment :Matches with \"Set the default environment.\"\n\nThis action defines a specific environment as the default for execution.",
    "sourcePages": [
      30,
      31
    ],
    "category": 3
  },
  {
    "id": 28,
    "number": 28,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a lakehouse and a notebook named Notebook1. Notebook1 reads data into a DataFrame from a table named Table1 and applies transformation logic. The data from the DataFrame is then written to a new Delta table named Table2 by using a merge operation. You need to consolidate the underlying Parquet files in Table1.\nWhich command should you run?",
    "questionImages": [],
    "options": [
      "VACUUM",
      "BROADCAST",
      "OPTIMIZE",
      "CACHE"
    ],
    "answerText": "C",
    "answerLetters": [
      2
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "OPTIMIZE: This command is used to compact small files into larger ones and optimize the layout of data in a Delta table. By running the OPTIMIZE command on Table1, you can consolidate the Parquet files and improve the performance of read and write operations on the table. To consolidate the underlying Parquet files in Table1, you should run the OPTIMIZE command.",
    "sourcePages": [
      31
    ],
    "category": 3
  },
  {
    "id": 29,
    "number": 29,
    "type": "single",
    "tags": [],
    "prompt": "You have five Fabric workspaces.\nYou are monitoring the execution of items by using Monitoring hub.\nYou need to identify in which workspace a specific item runs.\nWhich column should you view in Monitoring hub?",
    "questionImages": [],
    "options": [
      "Start time",
      "Capacity",
      "Activity name",
      "Submitter",
      "Item type",
      "Job type",
      "Location"
    ],
    "answerText": "G",
    "answerLetters": [
      6
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "The Location shows the Workspace.\n\nLocation: This column displays the workspace where the item is being executed, helping you pinpoint the exact workspace of the item.\n\nReference:\n\nhttps://learn.microsoft.com/en-us/training/modules/monitor-fabric-items/3-use-monitor-hub",
    "sourcePages": [
      32
    ],
    "category": 5
  },
  {
    "id": 30,
    "number": 30,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a warehouse named DW1. DW1 is loaded by using a notebook named Notebook1.\nYou need to identify which version of Delta was used when Notebook1 was executed. What should you use?",
    "questionImages": [],
    "options": [
      "Real-Time hub",
      "OneLake data hub",
      "the Admin monitoring workspace",
      "Fabric Monitor",
      "the Microsoft Fabric Capacity Metrics app"
    ],
    "answerText": "D",
    "answerLetters": [
      3
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "D. Fabric Monitor.\n\nFabric Monitor: This tool provides detailed monitoring and logging capabilities for various components within a Fabric workspace, including notebooks and data processing tasks. By using Fabric Monitor, you can track and analyze the execution details of Notebook1, including the version of\n\nDelta used during its execution. This information is crucial for debugging, auditing, and ensuring compatibility across different versions of Delta.",
    "sourcePages": [
      32,
      33
    ],
    "category": 5
  },
  {
    "id": 31,
    "number": 31,
    "type": "dragdrop",
    "tags": [
      "DRAG DROP"
    ],
    "prompt": "You have a Fabric workspace that contains a warehouse named Warehouse1.\nIn Warehouse1, you create a table named DimCustomer by running the following statement.\n\nYou need to set the Customerkey column as a primary key of the DimCustomer table. Which three code segments should you run in sequence? To answer, move the appropriate code segments from the list of code segments to the answer area and arrange them in the correct order.",
    "questionImages": [
      "assets/q31_q1.png",
      "assets/q31_q2.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q31_a1.png"
    ],
    "explanationImages": [],
    "explanation": "ALTER TABLE dbo.DimCustomer.\n\nThis is necessary to modify the structure of an existing table.\n\nSince adding or dropping a primary key constraint requires modifying a table, this statement is\n\ncorrect.\n\nADD CONSTRAINT PK_DimCustomer PRIMARY KEY NONCLUSTERED (CustomerKey)\n\nThis statement is used to define a primary key on the CustomerKey column.\n\nIt specifies a NONCLUSTERED primary key, meaning the physical ordering of data is not changed, and a separate index structure is created.\n\nThis selection aligns with the requirement of having a nonclustered primary key.\n\nNOT ENFORCED\n\nIn some data warehousing scenarios, constraints might not be enforced to allow better query performance and faster data ingestion.\n\nIf the system does not enforce referential integrity (e.g., in Azure Synapse Analytics), this would be applicable.",
    "sourcePages": [
      33,
      34
    ],
    "category": 2
  },
  {
    "id": 32,
    "number": 32,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a semantic model named Model1.\nYou need to dynamically execute and monitor the refresh progress of Model1.\nWhat should you use?",
    "questionImages": [],
    "options": [
      "dynamic management views in Microsoft SQL Server Management Studio (SSMS)",
      "Monitoring hub",
      "dynamic management views in Azure Data Studio",
      "a semantic link in a notebook"
    ],
    "answerText": "D",
    "answerLetters": [
      3
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "D. a semantic link in a notebook.\n\nSemantic link in a notebook: This approach allows you to dynamically execute operations and monitor the refresh progress of the semantic model (Model1) within the interactive and flexible environment of a notebook. By using a semantic link, you can write custom scripts to trigger the refresh process and track its progress in real-time. This method provides a high degree of control and visibility over the operations on your semantic model.",
    "sourcePages": [
      34
    ],
    "category": 5
  },
  {
    "id": 33,
    "number": 33,
    "type": "single",
    "tags": [],
    "prompt": "Note: This question is part of a series of questions that present the same scenario. Each question in the\nseries contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\nAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\nYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\nBikepointID -\nStreet -\n\nNeighbourhood -\nNo_Bikes -\nNo_Empty_Docks -\nTimestamp -\nYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\nSolution: You use the following code segment:\n\nDoes this meet the goal?",
    "questionImages": [
      "assets/q33_q1.png"
    ],
    "options": [
      "Yes",
      "No"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "B. No\n\nIf you want, you can paste the exact code segment and I’ll point out precisely which line breaks the requirement.",
    "sourcePages": [
      34,
      35
    ],
    "category": 4
  },
  {
    "id": 34,
    "number": 34,
    "type": "single",
    "tags": [],
    "prompt": "Note: This question is part of a series of questions that present the same scenario. Each question in the\nseries contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\nAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\nYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\nBikepointID -\nStreet -\nNeighbourhood -\nNo_Bikes -\nNo_Empty_Docks -\nTimestamp -\nYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\nSolution: You use the following code segment:\n\nDoes this meet the goal?",
    "questionImages": [
      "assets/q34_q1.png"
    ],
    "options": [
      "Yes",
      "No"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "The default sorting order in KQL is descending (desc), not ascending (asc).\n\nThe solution does not explicitly specify asc in the order by clause, so the results will be sorted in descending order by default.\n\nThe requirement is to sort the data by No_Bikes in ascending order, which is not achieved without explicitly specifying asc.\n\nWhy other answers are not correct:\n\nA. Yes: This would be incorrect because the solution fails to meet the requirement of sorting in ascending order due to the default descending behavior in KQL.\n\nImportant Tip:\n\nAlways explicitly specify the sorting order (asc or desc) in KQL to avoid confusion, especially since its default behavior differs from SQL.",
    "sourcePages": [
      35,
      36
    ],
    "category": 4
  },
  {
    "id": 35,
    "number": 35,
    "type": "single",
    "tags": [],
    "prompt": "Note: This question is part of a series of questions that present the same scenario. Each question in the\nseries contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\nAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\nYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\nBikepointID -\nStreet -\nNeighbourhood -\nNo_Bikes -\nNo_Empty_Docks -\nTimestamp -\nYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\nSolution: You use the following code segment:\n\nDoes this meet the goal?",
    "questionImages": [
      "assets/q35_q1.png"
    ],
    "options": [
      "Yes",
      "No"
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "The sort and order operators are equivalent.\n\nThe provided code segment correctly filters the data for the neighborhood \"Sands End\" where the number of bikes (No_Bikes) is at least 15. It then explicitly sorts the results by No_Bikes in ascending order using sort by No_Bikes asc and projects the required columns (BikepointID, Street, Neighbourhood, No_Bikes, No_Empty_Docks, Timestamp). This meets all the stated goals of the problem.\n\nWhy other answers are not correct:\n\nB. No: This would be incorrect because the solution explicitly specifies asc in the sort by clause, ensuring the data is ordered by No_Bikes in ascending order as required.\n\nImportant Tip:\n\nAlways ensure that the sorting order is explicitly specified in KQL to match the requirements, as the default behavior might differ from other query languages like SQL.\n\nReference:\n\nhttps://learn.microsoft.com/en-us/kusto/query/sort-operator?view=microsoft-fabric",
    "sourcePages": [
      36,
      37
    ],
    "category": 4
  },
  {
    "id": 36,
    "number": 36,
    "type": "single",
    "tags": [],
    "prompt": "Note: This question is part of a series of questions that present the same scenario. Each question in the\nseries contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\nAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\nYou have a Fabric eventstream that loads data into a table named Bike_Location in a KQL database. The table contains the following columns:\nBikepointID -\nStreet -\nNeighbourhood -\nNo_Bikes -\nNo_Empty_Docks -\nTimestamp -\nYou need to apply transformation and filter logic to prepare the data for consumption. The solution must return data for a neighbourhood named Sands End when No_Bikes is at least 15. The results must be ordered by No_Bikes in ascending order.\nSolution: You use the following code segment:\n\nDoes this meet the goal?",
    "questionImages": [
      "assets/q36_q1.png"
    ],
    "options": [
      "Yes",
      "No"
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "You can use SQL code directly without any additional \"--\" now (checked in Fabric). Also, it is case insensitive to the column and table names, order by sorts ascending by default. SQL By default shows ASC order.",
    "sourcePages": [
      37,
      38
    ],
    "category": 4
  },
  {
    "id": 37,
    "number": 37,
    "type": "single",
    "tags": [
      "Case Study"
    ],
    "prompt": "This is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\nTo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\nAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\nTo start the case study -\nTo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\nOverview -\nLitware, Inc. is a publishing company that has an online bookstore and several retail bookstores worldwide. Litware also manages an online advertising business for the authors it represents.\nExisting Environment. Fabric Environment\nLitware has a Fabric workspace named Workspace1. High concurrency is enabled for Workspace1. The company has a data engineering team that uses Python for data processing.\nExisting Environment. Data Processing\nThe retail bookstores send sales data at the end of each business day, while the online bookstore constantly provides logs and sales data to a central enterprise resource planning (ERP) system. Litware implements a medallion architecture by using the following three layers: bronze, silver, and gold. The sales data is ingested from the ERP system as Parquet files that land in the Files folder in a lakehouse. Notebooks are used to transform the files in a Delta table for the bronze and silver layers. The gold layer is in a warehouse that has V-Order disabled.\nLitware has image files of book covers in Azure Blob Storage. The files are loaded into the Files folder.\nExisting Environment. Sales Data\nMonth-end sales data is processed on the first calendar day of each month. Data that is older than one month never changes.\nIn the source system, the sales data refreshes every six hours starting at midnight each day. The sales data is captured in a Dataflow Gen1 dataflow. When the dataflow runs, new and historical data is captured. The dataflow captures the following fields of the source:\n•Sales Date\n•Author\n•Price\n•Units\n•SKU A table named AuthorSales stores the sales data that relates to each author. The table contains a column named AuthorEmail. Authors authenticate to a guest Fabric tenant by using their email address.\nExisting Environment. Security Groups\nLitware has the following security groups:\n•Sales\n•Fabric Admins\n•Streaming Admins\nExisting Environment. Performance Issues\nBusiness users perform ad-hoc queries against the warehouse. The business users indicate that reports against the warehouse sometimes run for two hours and fail to load as expected. Upon further investigation, the data engineering team receives the following error message when the reports fail to load: “The SQL query failed while running.” The data engineering team wants to debug the issue and find queries that cause more than one failure.\n\nWhen the authors have new book releases, there is often an increase in sales activity. This increase slows the data ingestion process.\nThe company’s sales team reports that during the last month, the sales data has NOT been up-to-date when they arrive at work in the morning.\nRequirements. Planned Changes -\nLitware recently signed a contract to receive book reviews. The provider of the reviews exposes the data in Amazon Simple Storage Service (Amazon S3) buckets.\nLitware plans to manage Search Engine Optimization (SEO) for the authors. The SEO data will be streamed from a REST API.\nRequirements. Version Control -\nLitware plans to implement a version control solution in Fabric that will use GitHub integration and follow the principle of least privilege.\nRequirements. Governance Requirements\nTo control data platform costs, the data platform must use only Fabric services and items. Additional Azure resources must NOT be provisioned.\nRequirements. Data Requirements -\nLitware identifies the following data requirements:\n•Process the SEO data in near-real-time (NRT).\n•Make the book reviews available in the lakehouse without making a copy of the data.\n•When a new book cover image arrives in the Files folder, process the image as soon as possible. You need to ensure that processes for the bronze and silver layers run in isolation. How should you configure the Apache Spark settings?",
    "questionImages": [],
    "options": [
      "Disable high concurrency.",
      "Create a custom pool.",
      "Modify the number of executors.",
      "Set the default environment."
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "B. Create a custom pool.\n\nWhile disabling high concurrency (Option A) might seem like it isolates processes, it's not the recommended approach for managing isolation in layered architectures like bronze and silver. By creating a custom pool (Option B), you can allocate dedicated resources to each layer, ensuring they run independently without interfering with one another. Custom pools give you fine-grained control over resource allocation, making them the ideal solution for this scenario.",
    "sourcePages": [
      38,
      39
    ],
    "category": 3
  },
  {
    "id": 38,
    "number": 38,
    "type": "dragdrop",
    "tags": [
      "DRAG DROP",
      "Case Study"
    ],
    "prompt": "This is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\nTo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\nAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\nTo start the case study\n\n- To display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\nOverview\n- Litware, Inc. is a publishing company that has an online bookstore and several retail bookstores worldwide. Litware also manages an online advertising business for the authors it represents.\nExisting Environment. Fabric Environment\nLitware has a Fabric workspace named Workspace1. High concurrency is enabled for Workspace1. The company has a data engineering team that uses Python for data processing.\nExisting Environment. Data Processing\nThe retail bookstores send sales data at the end of each business day, while the online bookstore constantly provides logs and sales data to a central enterprise resource planning (ERP) system. Litware implements a medallion architecture by using the following three layers: bronze, silver, and gold. The sales data is ingested from the ERP system as Parquet files that land in the Files folder in a lakehouse. Notebooks are used to transform the files in a Delta table for the bronze and silver layers. The gold layer is in a warehouse that has V-Order disabled.\nLitware has image files of book covers in Azure Blob Storage. The files are loaded into the Files folder.\nExisting Environment. Sales Data\nMonth-end sales data is processed on the first calendar day of each month. Data that is older than one month never changes.\nIn the source system, the sales data refreshes every six hours starting at midnight each day. The sales data is captured in a Dataflow Gen1 dataflow. When the dataflow runs, new and historical data is captured. The dataflow captures the following fields of the source:\n•Sales Date\n•Author\n•Price\n•Units\n•SKU A table named AuthorSales stores the sales data that relates to each author. The table contains a column named AuthorEmail. Authors authenticate to a guest Fabric tenant by using their email address.\nExisting Environment. Security Groups\nLitware has the following security groups:\n•Sales\n•Fabric Admins\n•Streaming Admins\nExisting Environment. Performance Issues\nBusiness users perform ad-hoc queries against the warehouse. The business users indicate that reports against the warehouse sometimes run for two hours and fail to load as expected. Upon further investigation, the data engineering team receives the following error message when the reports fail to load: “The SQL query failed while running.” The data engineering team wants to debug the issue and find queries that cause more than one failure. When the authors have new book releases, there is often an increase in sales activity. This increase slows the data ingestion process.\nThe company’s sales team reports that during the last month, the sales data has NOT been up-to-date when they arrive at work in the morning.\nRequirements. Planned Changes\n- Litware recently signed a contract to receive book reviews. The provider of the reviews exposes the data in Amazon Simple Storage Service (Amazon S3) buckets.\nLitware plans to manage Search Engine Optimization (SEO) for the authors. The SEO data will be streamed from a REST API.\nRequirements. Version Control\n- Litware plans to implement a version control solution in Fabric that will use GitHub integration and follow the principle of least privilege.\nRequirements. Governance Requirements\nTo control data platform costs, the data platform must use only Fabric services and items. Additional Azure resources must NOT be provisioned.\nRequirements. Data Requirements\nLitware identifies the following data requirements:\n•Process the SEO data in near-real-time (NRT).\n\n•Make the book reviews available in the lakehouse without making a copy of the data.\n•When a new book cover image arrives in the Files folder, process the image as soon as possible. You need to ensure that the authors can see only their respective sales data.\nHow should you complete the statement? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\nNOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q38_q1.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q38_a1.png"
    ],
    "explanationImages": [],
    "explanation": "SCHEMABINDING: Ensures the function is bound to the schema of the referenced objects. Required for RLS functions.\n\nUSER_NAME() returns the SQL Server login or database user name.\n\nAuthorSales: The RLS policy is applied to the AuthorSales table.",
    "sourcePages": [
      39,
      40,
      41,
      42
    ],
    "category": 5
  },
  {
    "id": 39,
    "number": 39,
    "type": "single",
    "tags": [],
    "prompt": "Note: This question is part of a series of questions that present the same scenario. Each question in the\nseries contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\nAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\nYou have an Azure key vault named KeyVault1 that contains secrets.\nYou have a Fabric workspace named Workspace1. Workspace contains a notebook named Notebook1 that performs the following tasks:\n•Loads stage data to the target tables in a lakehouse\n•Triggers the refresh of a semantic model You plan to add functionality to Notebook1 that will use the Fabric API to monitor the semantic model refreshes.\nYou need to retrieve the registered application ID and secret from KeyVault1 to generate the authentication token.\nSolution: You use the following code segment:\nUse notebookutils.credentials.getSecret and specify the key vault URL and key vault secret. Does this meet the goal?",
    "questionImages": [],
    "options": [
      "Yes",
      "No"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "The method notebookutils.credentials.getSecret() in Microsoft Fabric does not accept a Key Vault URL. Instead, it requires the name of a linked service (which securely points to the Key Vault) and the name of the secret.",
    "sourcePages": [
      42
    ],
    "category": 5
  },
  {
    "id": 40,
    "number": 40,
    "type": "single",
    "tags": [],
    "prompt": "Note: This question is part of a series of questions that present the same scenario. Each question in the\nseries contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\nAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\nYou have an Azure key vault named KeyVault1 that contains secrets.\nYou have a Fabric workspace named Workspace1. Workspace contains a notebook named Notebook1 that performs the following tasks:\n•Loads stage data to the target tables in a lakehouse\n•Triggers the refresh of a semantic model You plan to add functionality to Notebook1 that will use the Fabric API to monitor the semantic model refreshes.\nYou need to retrieve the registered application ID and secret from KeyVault1 to generate the authentication token.\nSolution: You use the following code segment:\nUse notebookutils.credentials.putSecret and specify the key vault URL and key vault secret. Does this meet the goal?",
    "questionImages": [],
    "options": [
      "Yes",
      "No"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "You need to retrieve the registered application ID and secret from KeyVault1 to generate the authentication token. The function notebookutils.credentials.putSecret is used to store a secret into a secret scope — not retrieve it.",
    "sourcePages": [
      42,
      43
    ],
    "category": 5
  },
  {
    "id": 41,
    "number": 41,
    "type": "single",
    "tags": [],
    "prompt": "Note: This question is part of a series of questions that present the same scenario. Each question in the\nseries contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\nAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\nYou have an Azure key vault named KeyVault1 that contains secrets.\nYou have a Fabric workspace named Workspace1. Workspace contains a notebook named Notebook1 that performs the following tasks:\n•Loads stage data to the target tables in a lakehouse\n•Triggers the refresh of a semantic model You plan to add functionality to Notebook1 that will use the Fabric API to monitor the semantic model refreshes.\nYou need to retrieve the registered application ID and secret from KeyVault1 to generate the authentication token.\nSolution: You use the following code segment:\nUse notebookutils.credentials.getSecret and specify the key vault URL and the name of a linked service. Does this meet the goal?",
    "questionImages": [],
    "options": [
      "Yes",
      "No"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "No, this solution does not meet the goal. The notebookutils.credentials.getSecret method requires the key vault URL and the name of the secret, not the name of a linked service.",
    "sourcePages": [
      43
    ],
    "category": 5
  },
  {
    "id": 42,
    "number": 42,
    "type": "dragdrop",
    "tags": [
      "DRAG DROP"
    ],
    "prompt": "You have two Fabric notebooks named Load_Salesperson and Load_Orders that read data from Parquet files in a lakehouse. Load_Salesperson writes to a Delta table named dim_salesperson. Load_Orders writes to a Delta table named fact_orders and is dependent on the successful execution of Load_Salesperson. You need to implement a pattern to dynamically execute Load_Salesperson and Load_Orders in the appropriate order by using a notebook.\nHow should you complete the code? To answer, drag the appropriate values the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.\nNOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q42_q1.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q42_a1.png"
    ],
    "explanationImages": [],
    "explanation": "activities: to list the activities.\n\ndependencies: to make sure the order and dependency of running.\n\nrun Multiple: there are 2 notebooks to be executed.",
    "sourcePages": [
      43,
      44,
      45
    ],
    "category": 3
  },
  {
    "id": 43,
    "number": 43,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You have a Fabric workspace named Workspace1 that contains a warehouse named Warehouse2. A team of data analysts has Viewer role access to Workspace1.\nYou create a table by running the following statement.\n\nYou need to ensure that the team can view only the first two characters and the last four characters of the CreditCard attribute.\nHow should you complete the statement? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q43_q1.png",
      "assets/q43_q2.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q43_a1.png"
    ],
    "explanationImages": [],
    "explanation": "ALTER TABLE- to modify the tabel\n\nALTER COLUMN - to modify the column\n\nPARTIAL(prefix padding, padding string, suffix padding) - to expose first and last n characters, adding custom padding 'xxx' of a text field",
    "sourcePages": [
      45,
      46,
      47
    ],
    "category": 5
  },
  {
    "id": 44,
    "number": 44,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You are building a data orchestration pattern by using a Fabric data pipeline named Dynamic Data Copy as shown in the exhibit. (Click the Exhibit tab.)\n\nDynamic Data Copy does NOT use parametrization.\nYou need to configure the ForEach activity to receive the list of tables to be copied. How should you complete the pipeline expression? To answer, select the appropriate options in the answer area.\nNOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q44_q1.png",
      "assets/q44_q2.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q44_a1.png"
    ],
    "explanationImages": [],
    "explanation": "Lookup Schema and Table.\n\nA lookup activity is typically used to retrieve (or \"look up\") data from a data source (like a database) — for example, fetching a list of tables, schemas, or specific records.\n\noutput.value.\n\nThe lookup operation usually returns results inside the value property. This is where the actual data retrieved by the lookup is stored — typically an array or object that can then be used by other activities (like a ForEach loop or a copy activity).",
    "sourcePages": [
      47,
      48
    ],
    "category": 1
  },
  {
    "id": 45,
    "number": 45,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You have a Fabric workspace that contains a warehouse named Warehouse1. Warehouse1 contains a table named DimCustomers. DimCustomers contains the following columns:\n•CustomerName\n•CustomerID\n•BirthDate\n•EmailAddress You need to configure security to meet the following requirements:\n•BirthDate in DimCustomer must be masked and display 1900-01-01.\n•EmailAddress in DimCustomer must be masked and display only the first leading character and the last five characters.\nHow should you complete the statement? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q45_q1.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q45_a1.png"
    ],
    "explanationImages": [],
    "explanation": "default() replaces the actual value with a fixed masking value based on the column’s data type:\n\nFor date, it typically shows: 1900-01-01\n\nFor int, it shows: 0\n\nFor string, it shows: XXXX or an equivalent placeholder\n\n'partial(1,\"@\",5)')\n\nApplies the partial() masking function to the EmailAddress column.\n\npartial(prefix, padding, suffix):\n\nprefix = 1: Show the first 1 character.\n\npadding = \"@\": Replace the middle characters with @.\n\nsuffix = 5: Show the last 5 characters.",
    "sourcePages": [
      49,
      50
    ],
    "category": 5
  },
  {
    "id": 46,
    "number": 46,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains the following items:\n•A Microsoft Power BI report named Report1\n•A Power BI dashboard named Dashboard1\n•A semantic model named Model1\n•A lakehouse name Lakehouse1 Your company requires that specific governance processes be implemented for the items. Which items can you endorse in Fabric?",
    "questionImages": [],
    "options": [
      "Lakehouse1, Model1, and Dashboard1 only",
      "Lakehouse1, Model1, Report1 and Dashboard1",
      "Report1 and Dashboard1 only",
      "Model1, Report1, and Dashboard1 only",
      "Lakehouse1, Model1, and Report1 only"
    ],
    "answerText": "E",
    "answerLetters": [
      4
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "E. Lakehouse1, Model1, and Report1 only.\n\nIn Microsoft Fabric, endorsement is supported for specific types of items to help users identify trusted, governed data assets.\n\nAs of now, you can endorse the following items:\n\nLakehouse – a trusted data storage and queryable layer\n\nSemantic model (Model) – used for Power BI reports\n\nReport – visual representation layer",
    "sourcePages": [
      50,
      51
    ],
    "category": 5
  },
  {
    "id": 47,
    "number": 47,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1.\nYour company acquires GitHub licenses.\nYou need to configure source control for Workpace1 to use GitHub. The solution must follow the principle of least privilege.\nWhich permissions do you require to ensure that you can commit code to GitHub?",
    "questionImages": [],
    "options": [
      "Actions (Read and write) and Contents (Read and write)",
      "Actions (Read and write) only",
      "Contents (Read and write) only",
      "Contents (Read) and Commit statuses (Read and write)"
    ],
    "answerText": "C",
    "answerLetters": [
      2
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "C. Contents (Read and write) only.\n\nTo commit code to GitHub while adhering to the principle of least privilege, you need permissions limited to Contents (Read and write) to access and update the repository's content. This ensures you can perform the required actions without granting unnecessary permissions like Actions, which are not needed for committing code.",
    "sourcePages": [
      51
    ],
    "category": 5
  },
  {
    "id": 48,
    "number": 48,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1.\nYou plan to configure Git integration for Workspace1 by using an Azure DevOps Git repository.\n\nAn Azure DevOps admin creates the required artifacts to support the integration of Workspace1. Which details do you require to perform the integration?",
    "questionImages": [],
    "options": [
      "the organization, project, Git repository, and branch",
      "the personal access token (PAT) for Git authentication and the Git repository URL",
      "the project, Git repository, branch, and Git folder",
      "the Git repository URL and the Git folder"
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "A. the organization, project, Git repository, and branch.\n\nTo configure Git integration for a Microsoft Fabric workspace with an Azure DevOps Git repository, you need to provide details about the organization, project, Git repository, and branch2. These details ensure that the workspace is correctly linked to the desired repository and branch for version control and collaboration.",
    "sourcePages": [
      51,
      52
    ],
    "category": 5
  },
  {
    "id": 49,
    "number": 49,
    "type": "multiple",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a lakehouse and a semantic model named Model1. You use a notebook named Notebook1 to ingest and transform data from an external data source. You need to execute Notebook1 as part of a data pipeline named Pipeline1. The process must meet the following requirements:\n•Run daily at 07:00 AM UTC.\n•Attempt to retry Notebook1 twice if the notebook fails.\n•After Notebook1 executes successfully, refresh Model1.\nWhich three actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.",
    "questionImages": [],
    "options": [
      "Place the Semantic model refresh activity after the Notebook activity and link the activities by using the On success condition.",
      "From the Schedule settings of Pipeline1, set the time zone to UTC.",
      "Set the Retry setting of the Notebook activity to 2.",
      "From the Schedule settings of Notebook1, set the time zone to UTC.",
      "Set the Retry setting of the Semantic model refresh activity to 2.",
      "Place the Semantic model refresh activity after the Notebook activity and link the activities by using an On completion condition."
    ],
    "answerText": "ABC",
    "answerLetters": [
      0,
      1,
      2
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "A. Place the Semantic model refresh activity after the Notebook activity and link the activities by using the On success condition. B. From the Schedule settings of Pipeline1, set the time zone to UTC.\nC. Set the Retry setting of the Notebook activity to 2.\n\nA - On Success condition: Ensures proper sequencing. The semantic model refresh activity will only run if the Notebook activity is successful.\n\nB - Time zone setting for Pipeline1: By configuring the time zone to UTC, the scheduling of the\n\npipeline becomes consistent and clear across global teams or systems.\n\nC - Retry setting for Notebook: Setting a retry count helps ensure robustness, as transient failures can automatically trigger retries to avoid manual intervention.",
    "sourcePages": [
      52,
      53
    ],
    "category": 1
  },
  {
    "id": 50,
    "number": 50,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a lakehouse named Lakehouse1.\nYou plan to create a data pipeline named Pipeline1 to ingest data into Lakehouse1. You will use a parameter named param1 to pass an external value into Pipeline1. The param1 parameter has a data type of int.\nYou need to ensure that the pipeline expression returns param1 as an int value. How should you specify the parameter value?",
    "questionImages": [],
    "options": [
      "\"@pipeline().parameters.param1\"",
      "\"@ pipeline().parameters.param1 \"",
      "\"@ pipeline().parameters.[param1] \"",
      "\"@@ pipeline().parameters.param1 \""
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "A. \"@pipeline().parameters.param1\"\n\nYou're working with a Microsoft Fabric data pipeline and want to pass a parameter (param1) of type int into the pipeline and ensure it's properly evaluated inside an expression.\n\nThis is a string that tells the pipeline engine to evaluate the parameter expression at runtime. The @ prefix outside the quotes is used by the pipeline expression language to distinguish dynamic content from static text.",
    "sourcePages": [
      53
    ],
    "category": 1
  },
  {
    "id": 51,
    "number": 51,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains a lakehouse named Lakehouse1. Workspace1 contains the following items:\n•A Dataflow Gen2 dataflow that copies data from an on-premises Microsoft SQL Server database to Lakehouse1\n•A notebook that transforms files and loads the data to Lakehouse1\n•A data pipeline that loads a CSV file to Lakehouse1 You need to develop an orchestration solution in Fabric that will load each item one after the other. The solution must be scheduled to run every 15 minutes.\nWhich type of item should you use?",
    "questionImages": [],
    "options": [
      "notebook",
      "warehouse",
      "Dataflow Gen2 dataflow",
      "data pipeline"
    ],
    "answerText": "D",
    "answerLetters": [
      3
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "D. data pipeline.\n\nA data pipeline is designed for orchestrating and scheduling workflows in Fabric. It enables you to load items sequentially (one after the other) and can be set to run on a defined schedule, such as every 15 minutes. This makes it the ideal choice for your requirement.",
    "sourcePages": [
      53,
      54
    ],
    "category": 1
  },
  {
    "id": 52,
    "number": 52,
    "type": "multiple",
    "tags": [],
    "prompt": "You are building a Fabric notebook named MasterNotebook1 in a workspace. MasterNotebook1 contains the following code.\n\nYou need to ensure that the notebooks are executed in the following sequence:\n1. Notebook_03\n2. Notebook_01\n3. Notebook_02 Which two actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q52_q1.png"
    ],
    "options": [
      "Move the declaration of Notebook_02 to the bottom of the Directed Acyclic Graph (DAG) definition.",
      "Add dependencies to the execution of Notebook_03.",
      "Split the Directed Acyclic Graph (DAG) definition into three separate definitions.",
      "Add dependencies to the execution of Notebook_02.",
      "Change the concurrency to 3.",
      "Move the declaration of Notebook_03 to the top of the Directed Acyclic Graph (DAG) definition."
    ],
    "answerText": "DF",
    "answerLetters": [
      3,
      5
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "D. Add dependencies to the execution of Notebook_02: Adding dependencies ensures that Notebook_02 runs in the proper order within the Directed Acyclic Graph (DAG), maintaining task execution logic and avoiding conflicts.\n\nF. Move the declaration of Notebook_03 to the top of the Directed Acyclic Graph (DAG) definition: Reordering the declaration of Notebook_03 ensures it aligns with the intended flow of execution within the DAG, helping maintain the logical sequencing of tasks.",
    "sourcePages": [
      54,
      55
    ],
    "category": 3
  },
  {
    "id": 53,
    "number": 53,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a data pipeline named Pipeline1 as shown in the exhibit. (Click the Exhibit tab.)\n\nWhat will occur the next time Pipeline1 runs?",
    "questionImages": [
      "assets/q53_q1.png"
    ],
    "options": [
      "Copy_kdi will run first, and then Execute procedure1 will run.",
      "Execute procedure1 will run first, and then Copy_kdi will run.",
      "Execute procedure1 will run and Copy_kdi will be skipped.",
      "Copy_kdi will run and Execute procedure1 will be skipped.",
      "Both activities will run simultaneously.",
      "Both activities will be skipped."
    ],
    "answerText": "D",
    "answerLetters": [
      3
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "D. Copy_kdi will run and Execute procedure1 will be skipped .\n\nCopy_kdi is set to run, and Execute procedure1 will be skipped under certain conditions or because of pipeline configuration, perhaps based on dependencies, conditions, or a failure in a prior step.",
    "sourcePages": [
      55,
      56
    ],
    "category": 1
  },
  {
    "id": 54,
    "number": 54,
    "type": "multiple",
    "tags": [
      "Case Study"
    ],
    "prompt": "This is a case study. Case studies are not timed separately. You can use as much exam time as you would like to complete each case. However, there may be additional case studies and sections on this exam. You must manage your time to ensure that you are able to complete all questions included on this exam in the time provided.\nTo answer the questions included in a case study, you will need to reference information that is provided in the case study. Case studies might contain exhibits and other resources that provide more information about the scenario that is described in the case study. Each question is independent of the other questions in this case study.\nAt the end of this case study, a review screen will appear. This screen allows you to review your answers and to make changes before you move to the next section of the exam. After you begin a new section, you cannot return to this section.\nTo start the case study -\nTo display the first question in this case study, click the Next button. Use the buttons in the left pane to explore the content of the case study before you answer the questions. Clicking these buttons displays information such as business requirements, existing environment, and problem statements. If the case study has an All Information tab, note that the information displayed is identical to the information displayed on the subsequent tabs. When you are ready to answer a question, click the Question button to return to the question.\nOverview. Company Overview -\nContoso, Ltd. is an online retail company that wants to modernize its analytics platform by moving to Fabric. The company plans to begin using Fabric for marketing analytics.\nOverview. IT Structure -\nThe company’s IT department has a team of data analysts and a team of data engineers that use analytics systems.\n\nThe data engineers perform the ingestion, transformation, and loading of data. They prefer to use Python or SQL to transform the data.\nThe data analysts query data and create semantic models and reports. They are qualified to write queries in Power Query and T-SQL.\nExisting Environment. Fabric -\nContoso has an F64 capacity named Cap1. All Fabric users are allowed to create items. Contoso has two workspaces named WorkspaceA and WorkspaceB that currently use Pro license mode.\nExisting Environment. Source Systems\nContoso has a point of sale (POS) system named POS1 that uses an instance of SQL Server on Azure Virtual Machines in the same Microsoft Entra tenant as Fabric. The host virtual machine is on a private virtual network that has public access blocked. POS1 contains all the sales transactions that were processed on the company’s website.\nThe company has a software as a service (SaaS) online marketing app named MAR1. MAR1 has seven entities. The entities contain data that relates to email open rates and interaction rates, as well as website interactions. The data can be exported from MAR1 by calling REST APIs. Each entity has a different endpoint.\nContoso has been using MAR1 for one year. Data from prior years is stored in Parquet files in an Amazon Simple Storage Service (Amazon S3) bucket. There are 12 files that range in size from 300 MB to 900 MB and relate to email interactions.\nExisting Environment. Product Data\nPOS1 contains a product list and related data. The data comes from the following three tables:\n•Products\n•ProductCategories\n•ProductSubcategories In the data, products are related to product subcategories, and subcategories are related to product categories.\nExisting Environment. Azure -\nContoso has a Microsoft Entra tenant that has the following mail-enabled security groups:\n•DataAnalysts: Contains the data analysts\n•DataEngineers: Contains the data engineers Contoso has an Azure subscription.\nThe company has an existing Azure DevOps organization and creates a new project for repositories that relate to Fabric.\nExisting Environment. User Problems\nThe VP of marketing at Contoso requires analysis on the effectiveness of different types of email content. It typically takes a week to manually compile and analyze the data. Contoso wants to reduce the time to less than one day by using Fabric.\nThe data engineering team has successfully exported data from MAR1. The team experiences transient connectivity errors, which causes the data exports to fail.\nRequirements. Planned Changes -\nContoso plans to create the following two lakehouses:\n•Lakehouse1: Will store both raw and cleansed data from the sources\n•Lakehouse2: Will serve data in a dimensional model to users for analytical queries Additional items will be added to facilitate data ingestion and transformation. Contoso plans to use Azure Repos for source control in Fabric.\nRequirements. Technical Requirements\nThe new lakehouses must follow a medallion architecture by using the following three layers: bronze, silver, and gold. There will be extensive data cleansing required to populate the MAR1 data in the silver layer, including deduplication, the handling of missing values, and the standardizing of capitalization. Each layer must be fully populated before moving on to the next layer. If any step in populating the lakehouses fails, an email must be sent to the data engineers.\nData imports must run simultaneously, when possible.\nThe use of email data from the Amazon S3 bucket must meet the following requirements:\n•Minimize egress costs associated with cross-cloud data access.\n•Prevent saving a copy of the raw data in the lakehouses.\nItems that relate to data ingestion must meet the following requirements:\n•The items must be source controlled alongside other workspace items.\n•Ingested data must land in the bronze layer of Lakehouse1 in the Delta format.\n•No changes other than changes to the file formats must be implemented before the data lands in the bronze layer.\n•Development effort must be minimized and a built-in connection must be used to import the source data.\n•In the event of a connectivity error, the ingestion processes must attempt the connection again. Lakehouses, data pipelines, and notebooks must be stored in WorkspaceA. Semantic models, reports, and dataflows must be stored in WorkspaceB.\nOnce a week, old files that are no longer referenced by a Delta table log must be removed.\n\nRequirements. Data Transformation\nIn the POS1 product data, ProductID values are unique. The product dimension in the gold layer must include only active products from product list. Active products are identified by an IsActive value of 1. Some product categories and subcategories are NOT assigned to any product. They are NOT analytically relevant and must be omitted from the product dimension in the gold layer.\nRequirements. Data Security -\nSecurity in Fabric must meet the following requirements:\n•The data engineers must have read and write access to all the lakehouses, including the underlying files.\n•The data analysts must only have read access to the Delta tables in the gold layer.\n•The data analysts must NOT have access to the data in the bronze and silver layers.\n•The data engineers must be able to commit changes to source control in WorkspaceA. You need to ensure that WorkspaceA can be configured for source control.\nWhich two actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.",
    "questionImages": [],
    "options": [
      "From Tenant setting, set Users can synchronize workspace items with their Git repositories to Enabled.",
      "From Tenant setting, set Users can sync workspace items with GitHub repositories to Enabled.",
      "Configure WorkspaceA to use a Premium Per User (PPU) license.",
      "Assign WorkspaceA to Cap1."
    ],
    "answerText": "AD",
    "answerLetters": [
      0,
      3
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "A. From Tenant setting, set Users can synchronize workspace items with their Git repositories to Enabled.\n\nThis setting enables Git integration for workspaces at the tenant level.\n\nWithout enabling this, users cannot link a workspace to a Git repo.\n\nD. Assign WorkspaceA to Cap1.\n\nCap1 refers to a deployment pipeline capacity, typically a Premium capacity.\n\nWorkspaces must be assigned to a capacity that supports Git integration, not just shared or PPU.\n\nGit integration requires Premium capacity (P SKUs or Embedded A SKUs), not just PPU.",
    "sourcePages": [
      56,
      57,
      58
    ],
    "category": 5
  },
  {
    "id": 55,
    "number": 55,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You have a Fabric workspace that contains a warehouse named Warehouse1. Warehouse1 contains a table named Customer. Customer contains the following data.\n\nYou have an internal Microsoft Entra user named User1 that has an email address of [email protected]. You need to provide User1 with access to the Customer table. The solution must prevent User1 from accessing the CreditCard column.\nHow should you complete the statement? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q55_q1.png",
      "assets/q55_q2.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q55_a1.png"
    ],
    "explanationImages": [],
    "explanation": "GRANT: SELECT.\n\nThe SELECT permission allows a user to query data from a table or view.\n\nIn this case, the permission is being granted on the Customers table.\n\nThis includes the columns: CustomerID, FirstName, LastName, Phone.\n\nTO: [User1].\n\nThis is the correct syntax for referencing a database principal (like a user or database role) when:\n\nThe user name contains special characters\n\nOr to avoid confusion with reserved keywords\n\nThe square brackets [] are T-SQL delimiters to ensure the identifier is treated literally.",
    "sourcePages": [
      58,
      59,
      60
    ],
    "category": 5
  },
  {
    "id": 56,
    "number": 56,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric deployment pipeline that uses three workspaces named Dev, Test, and Prod. You need to deploy an Eventhouse as part of the deployment process.\nWhat should you use to add the Eventhouse to the deployment process?",
    "questionImages": [],
    "options": [
      "an Azure DevOps pipeline",
      "an eventstream",
      "GitHub Actions"
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "A. an Azure DevOps pipeline.\n\nIn Microsoft Microsoft Fabric, Eventhouses currently aren't supported directly in Fabric deployment pipelines, so to include them in a Dev → Test → Prod deployment workflow, you use an external CI/CD orchestration tool such as Azure DevOps.\n\nAzure DevOps pipelines can automate deployment of Eventhouse resources across environments.\n\nEventstreams are for real-time data ingestion and routing, not deployment orchestration.\n\nGitHub Actions can also automate deployments generally, but the standard Microsoft guidance for Fabric deployment pipeline integration questions is Azure DevOps pipeline.",
    "sourcePages": [
      60,
      61
    ],
    "category": 5
  },
  {
    "id": 57,
    "number": 57,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric warehouse named DW1. DW1 contains a table that stores sales data and is used by multiple sales representatives.\nYou plan to implement row-level security (RLS).\nYou need to ensure that the sales representatives can see only their respective data. Which warehouse object do you require to implement RLS?",
    "questionImages": [],
    "options": [
      "TRIGGER",
      "SCHEMA",
      "FUNCTION",
      "DATABASE ROLE"
    ],
    "answerText": "C",
    "answerLetters": [
      2
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "C. FUNCTION\n\nTo implement Row-Level Security (RLS) in a Microsoft Fabric Warehouse (or Synapse/Data Warehouse- like environment), a user-defined function (UDF) is typically required.\n\nThis function acts as a predicate (a filter condition) that defines which rows a user can access based on their identity.",
    "sourcePages": [
      61
    ],
    "category": 5
  },
  {
    "id": 58,
    "number": 58,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric warehouse named DW1. DW1 contains a table that stores sales data and is used by multiple sales representatives.\nYou plan to implement row-level security (RLS).\nYou need to ensure that the sales representatives can see only their respective data. Which warehouse object do you require to implement RLS?",
    "questionImages": [],
    "options": [
      "SECURITY POLICY",
      "TABLE",
      "TRIGGER",
      "STORED PROCEDURE"
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "A. SECURITY POLICY.\n\nYou then create a SECURITY POLICY that binds this function to a specific table and column, which enforces the row-level filtering.To implement Row-Level Security (RLS) in a warehouse in Microsoft Fabric (or Azure Synapse / SQL-based warehouses in general.\n\nTo implement Row-Level Security (RLS) in a Fabric warehouse (Microsoft Fabric / Synapse / Azure SQL-based systems), you require a Security Policy.\n\n1. Security Policy allows you to apply filters on rows in a table based on the executing user's identity.\n2. It uses predicate functions (e.g., inline table-valued functions) to determine which rows are visible to each user.\n3. The policy is then bound to the table to enforce the row-level logic.",
    "sourcePages": [
      61,
      62
    ],
    "category": 5
  },
  {
    "id": 59,
    "number": 59,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric F32 capacity that contains a workspace. The workspace contains a warehouse named DW1 that is modelled by using MD5 hash surrogate keys.\nDW1 contains a single fact table that has grown from 200 million rows to 500 million rows during the past year.\nYou have Microsoft Power BI reports that are based on Direct Lake. The reports show year-over-year values.\nUsers report that the performance of some of the reports has degraded over time and some visuals show errors.\nYou need to resolve the performance issues. The solution must meet the following requirements:\n•Provide the best query performance.\n•Minimize operational costs.\nWhich should you do?",
    "questionImages": [],
    "options": [
      "Create views.",
      "Modify the surrogate keys to use a different data type.",
      "Change the MD5 hash to SHA256.",
      "Increase the capacity.",
      "Disable V-Order on the warehouse."
    ],
    "answerText": "D",
    "answerLetters": [
      3
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Increase the capacity.\n\nFabric F32 capacity\n\nFact table grew from 200M → 500M rows\n\nDirect Lake reports now show:\n\nPerformance degradation\n\nVisual errors\n\nThis strongly indicates a resource bottleneck (memory/compute pressure).\n\nDirect Lake relies heavily on:\n\nIn-memory processing\n\nCapacity resources for query execution\n\nWhen datasets grow significantly:\n\nQueries may exceed memory limits\n\nVisuals can fail due to capacity constraints\n\nIncreasing capacity:\n\nProvides more memory and compute\n\nImproves query parallelism\n\nResolves Direct Lake visual errors\n\nDelivers the best performance improvement",
    "sourcePages": [
      62,
      63
    ],
    "category": 5
  },
  {
    "id": 60,
    "number": 60,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains a warehouse named Warehouse1. You plan to deploy Warehouse 1 to a new workspace named Workspace2.\nAs part of the deployment process, you need to verify whether Warehouse1 contains invalid references. The solution must minimize development effort and provide detailed information about the invalid references.\nWhat should you use?",
    "questionImages": [],
    "options": [
      "a dbt project",
      "a deployment pipeline",
      "a Python script",
      "a database project"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "B. a deployment pipeline.\n\nIt’s the purpose-built solution in Microsoft Fabric for deployment, validation, and environment management.",
    "sourcePages": [
      63
    ],
    "category": 5
  },
  {
    "id": 61,
    "number": 61,
    "type": "dragdrop",
    "tags": [
      "DRAG DROP"
    ],
    "prompt": "In the Development workspace, you build a new feature named Feature1.\nYou need to deploy Feature1 to the Test workspace. The solution must ensure that only a pipeline is deployed.\nWhich four actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.",
    "questionImages": [
      "assets/q61_q1.png",
      "assets/q61_q2.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q61_a1.png"
    ],
    "explanationImages": [],
    "explanation": "1. Select pipeline1\n\nYou first open the deployment pipeline that controls movement of content between environments.\n\nPipelines typically contain stages such as Development → Test → Production.\n\nSelecting the correct pipeline ensures you are working with the right set of workspaces and artifacts.\n\nPurpose: Choose the pipeline that manages the deployment flow.\n\n2. Select the Test stage\n\nIn deployment pipelines, you always deploy into a target stage.\n\nHere, Test is the destination where content will be promoted.\n\nThe Test workspace is usually used for:\n\nValidation\n\nQA testing\n\nPre-production checks\n\nPurpose: Identify where the items will be deployed.\n\n3. From Deploy from, select Development\n\nDeployment pipelines move content from one stage to the next.\n\nThis option defines the source environment.\n\nYou are promoting content from:\n\nDevelopment → Test\n\nPurpose: Specify the origin of the artifacts being deployed.\n\n4. Select Deploy\n\nExecutes the deployment operation.\n\nFabric then:\n\nCompares artifacts between stages\n\nMoves or updates items\n\nApplies deployment rules/configurations if defined",
    "sourcePages": [
      64,
      65,
      66
    ],
    "category": 5
  },
  {
    "id": 62,
    "number": 62,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You have a Fabric tenant that is linked to a Microsoft Entra tenant. The Microsoft Entra tenant contains a user named User1 and two groups named Group1 and Group2.\nThe Fabric tenant contains the workspaces shown in the following table.\n\nYou need to meet the following access requirements:\n•User1 must have read access to the following:\n•The operations department reports\n•The HR department warehouse and reports\n•The legal department warehouse and reports\n•User1 must be able to create new items in Workspace2.\n•Group1 must have access to the finance department warehouse and reports.\n•Group1 must be able to add new users to the finance department workspace.\n•Group2 must have access to only the HR warehouse and the legal warehouse.\nThe solution must follow the principle of least privilege.\nWhat should you do? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q62_q1.png",
      "assets/q62_q2.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q62_a1.png"
    ],
    "explanationImages": [],
    "explanation": "To Group1 Assign the Admin role for Workspace1\n\nWhy it is correct: The scenario requires Group1 to be able to add new users to the finance\ndepartment workspace (Workspace1). In Microsoft Fabric, the ability to manage user permissions and add or remove members from a workspace requires either the Member or Admin role. Since Member is omitted from the choices for Group1, assigning the Admin role is the correct selection to fulfill this administrative requirement.\n\nTo Group2 Configure only item security for Workspace2\n\nWhy it is correct: The rule states that Group2 must have access only to specific warehouses (the HR\nand Legal warehouses) and explicitly not to other workspace artifacts like reports. Assigning any standard workspace-level security role (such as Viewer or Contributor) automatically propagates read permissions across all items inside that workspace container. To enforce the principle of least privilege, you must bypass workspace-level roles entirely and configure item-level security directly on the specific data items.\n\nTo User1 Assign the Contributor role for Workspace2 and the Viewer role for Workspace4\n\nWhy it is correct: User1 requires the ability to create new items in the operations workspace\n(Workspace2), which maps directly to the capabilities of the Contributor role (Viewer cannot write/create, and Member/Admin would overgrant management rights). At the same time, User1 only needs read-only access to the operational reports inside Workspace4, which corresponds to the Viewer role.",
    "sourcePages": [
      66,
      67,
      68
    ],
    "category": 5
  },
  {
    "id": 63,
    "number": 63,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that is connected to a GitHub repository named repo1. Workspace1 contains the items shown in the following table.\n\nYou modify Semanticmodel1, Semanticmodel2, and Report2.\nYou need to commit the changes to repo1.\nWhat is the minimum number of commits you should perform?",
    "questionImages": [
      "assets/q63_q1.png"
    ],
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "B. 2.\n\nIn Microsoft Fabric Git integration, you can select and commit changed artifacts from your workspace directly back to your synchronized repository. However, there are dependency and structural constraints regarding how items are bundled within a single commit:\n\n1. Paired Artifact Grouping: A Power BI report and its corresponding upstream semantic model (e.g., Report2 and Semanticmodel2) share a direct lineage and are recognized as a single interdependent logical component. Therefore, they can be selected and securely pushed together in one single Git commit (Commit 1).\n2. Independent Artifact Isolation: An independent semantic model (Semanticmodel1) that does not share a combined lineage with the report cannot be bundled into that same multi-item commit group. It is processed as a separate operational structural change, requiring its own independent commit (Commit 2).",
    "sourcePages": [
      69
    ],
    "category": 5
  },
  {
    "id": 64,
    "number": 64,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a lakehouse named Lakehouse1. Lakehouse1 contains a table named Table1.\nYou need to ensure that a user named User1 can view only specific rows in Table1. What should you do first?",
    "questionImages": [],
    "options": [
      "Create a security predicate.",
      "Create a function.",
      "Create a security policy.",
      "Grant User1 the SELECT permission for Table1."
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Technical Justification for Correct Answer: B - Create a Function\n\nTo ensure User1 can view only specific rows in Table1 within the Microsoft Fabric workspace's Lakehouse1, the most appropriate first step is to Create a Function. Here's why:\n\nB - Create a Function: This is the correct first step because creating a function (likely an inline table-valued function or a similar data filtering function in the context of Microsoft Fabric) allows you to encapsulate the logic for filtering specific rows in Table1 based on conditions (e.g., user ID, data classification, etc.). This function can then be used to dynamically determine the visible rows for User1. Without the function, there would be no logic to apply the row-level filtering.\nWhy Not the Others as the First Step:\nA - Create a Security Predicate: While security predicates are crucial for defining conditions in security policies, they are typically used in conjunction with security policies. Creating a predicate without a policy or a function to apply the logic is premature.\nC - Create a Security Policy: A security policy (e.g., dynamic data masking or row-level security policy) is indeed necessary to enforce the access control. However, the policy would rely on a function to determine which rows User1 can view, making the creation of the function a prerequisite.\nD - Grant User1 the SELECT Permission for Table1: Granting SELECT permission without any filtering mechanism in place would allow User1 to view all rows in Table1, which contradicts the requirement. This step might be necessary later but only after implementing the row-level filtering logic.\n\nLogical Sequence for Implementation:\n\n1. Create a Function (B) - To encapsulate the row-filtering logic.\n2. Create a Security Predicate (A) - Optionally, to define the filtering condition if not fully encapsulated by the function.\n3. Create a Security Policy (C) - To enforce the row-level security using the function.\n4. Grant User1 the SELECT Permission with the Applied Security Policy (an implied next step after D, with the policy in place).\n\nReferences\n\nMicrosoft Documentation: Row-Level Security in Azure SQL Database (Although focused on Azure SQL Database, the concepts of row-level security and the use of functions/predicates/policies are relevant to understanding data access control in Microsoft platforms.) Microsoft Fabric Documentation: Security and Access Control (Please note, as of my last update, direct, detailed Microsoft Fabric documentation might not be fully publicly available due to its beta status. The link provided is to the release plan, and you should search within Microsoft's official channels for the most current Fabric security documentation.)",
    "sourcePages": [
      69,
      70
    ],
    "category": 5
  },
  {
    "id": 65,
    "number": 65,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains a lakehouse.\n\nYou have a Microsoft Entra tenant that contains a user named User1.\nYou need to ensure that User1 can create items in Workspace1. The solution must follow the principle of least privilege.\nWhich workspace role should you assign to User1?",
    "questionImages": [],
    "options": [
      "Member",
      "Contributor",
      "Admin",
      "Viewer"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Technical Justification for Correct Answer B (Contributor)\n\nWhy B (Contributor) is the Best Choice:Assigning the Contributor role to User1 in Workspace1\nis the most appropriate choice for enabling the creation of items while adhering to the principle of least privilege. This role grants User1 the necessary permissions to create new items within the lakehouse, such as datasets, pipelines, or notebooks, without elevating their privileges beyond what is required for the task. The Contributor role provides read, write, and execute permissions on the workspace resources but does not grant administrative or ownership rights, thereby minimizing the attack surface and aligning with the principle of least privilege.\n\nWhy Other Options are Less Suitable:\n\nA. Member: This role typically provides basic read access and the ability to be assigned to more specific permissions within the workspace, but it does not inherently grant the ability to create new items. Assigning Member would not meet the requirement of enabling User1 to create items.\n\nC. Admin: Assigning the Admin role would violate the principle of least privilege, as it grants full control over the workspace, including the ability to manage other users' permissions, delete resources, and perform all administrative tasks. This is far beyond the scope of what is needed for User1 to create items.\n\nD. Viewer: The Viewer role is the most restrictive, providing only read access to the workspace and its contents. It does not allow for the creation or modification of items, making it unsuitable for the given requirement.\n\nCorrect Answer Justification Summary:\n\nRequirement Met: Contributor allows User1 to create items.\nLeast Privilege Principle: Successfully applied by not over-privileging User1 with Admin or unnecessarily restrictive with Member/Viewer.\n\nReferences\n\n1. Microsoft Fabric Workspace Roles Documentation: https://learn.microsoft.com/en- us/fabric/concepts/workspace-roles (Hypothetical link - as Fabric is mentioned as beta and actual link may vary)\n2. Microsoft Entra (Azure AD) Role Assignment Best Practices:\nhttps://learn.microsoft.com/en-us/azure/active-directory/fundamentals/active-directory- privileged-identity-management-configuration#best-practices",
    "sourcePages": [
      70,
      71
    ],
    "category": 5
  },
  {
    "id": 66,
    "number": 66,
    "type": "single",
    "tags": [],
    "prompt": "Note: This question is part of a series of questions that present the same scenario. Each question in the\nseries contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.\nAfter you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.\nYou have an Azure key vault named KeyVault1 that contains secrets.\nYou have a Fabric workspace named Workspace1. Workspace contains a notebook named Notebook1 that performs the following tasks:\n•Loads stage data to the target tables in a lakehouse\n•Triggers the refresh of a semantic model You plan to add functionality to Notebook1 that will use the Fabric API to monitor the semantic model refreshes.\nYou need to retrieve the registered application ID and secret from KeyVault1 to generate the authentication token.\nSolution: You use the following code segment:\nUse notebookutils.credentials.putSecret and specify the key vault URL and the name of a linked service. Does this meet the goal?",
    "questionImages": [],
    "options": [
      "Yes",
      "No"
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Technical Justification for Correct Answer: B. No\n\nThe provided solution does not meet the goal of retrieving the registered application ID and secret from KeyVault1 to generate the authentication token for using the Fabric API in Notebook1. Here's why the suggested solution is less suitable and why other implied options might also be less fitting:\n\nWhy the Provided Solution (A. Yes) is Incorrect (Thus, B. No is Correct):\n\nnotebookutils.credentials.putSecret: This method is used to store a secret in the notebook's credentials store, not to retrieve a secret from an Azure Key Vault. The name suggests putting (storing) a secret, not getting (retrieving) one.\nSpecifying the Key Vault URL and Linked Service Name: While specifying these might be part of a process involving Key Vault, the method mentioned does not fetch secrets from Key Vault based on a linked service or URL directly in the context of generating an authentication token for Fabric API usage.\n\nImplicit Reasons Other Unlisted Options Might Be Less Suitable (if they existed):\n\nDirect Key Vault SDK Approach:\nMight be more suitable but would require more complex code, handling authentication (e.g., using managed identities), and error handling, which the question's simple solution does not address. Using Azure Identity and Key Vault Libraries Directly in the Notebook:\nWould be more appropriate for retrieving secrets but involves more steps (installing libraries, authenticating, then retrieving the secret) than the simplistic and incorrect notebookutils.credentials.putSecret approach.\n\nCorrect Approach (Not Listed but for Educational Purposes):\n\nTo achieve the goal, one should:\n\nAuthenticate with Azure (e.g., using a Managed Identity)\n\nUse Azure Key Vault's SDK to retrieve the secret Generate the authentication token for the Fabric API\n\nExample of a Correct Approach in Pseudocode (for educational context, not part of the question's options):\n\n# 1. Authenticate (assuming Managed Identity)identity = AzureIdentity.authenticate()# 2.\n\nReferences\n\nAzure Key Vault Python SDK Documentation Azure Identity Library for Python",
    "sourcePages": [
      72,
      73
    ],
    "category": 5
  },
  {
    "id": 67,
    "number": 67,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that uses version control. Workspace1 and Azure DevOps are integrated.\nIn Azure DevOps, developers create a branch named Branch1 to test extract, transform, and load (ETL) updates.\nYou need to connect Workspace1 to Branch1. The solution must ensure that all the existing content in Branch1 is available in Workspace1.\nWhat should you do?",
    "questionImages": [],
    "options": [
      "From Workspace1, select Source control, and then select Sync.",
      "From Workspace1, select Source control, select Current branch, select Branch1, and then select Commit.",
      "From Azure DevOps, merge the contents of the main branch into Branch1.",
      "From Workspace1, select Source control, and then select Branch out to new workspace."
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Technical Justification for Correct Option (A)\n\nTo connect Workspace1 to Branch1 while ensuring all existing content in Branch1 is available in Workspace1, the most appropriate action is A. From Workspace1, select Source control, and then select Sync. Here's why:\n\nOption A (Correct): Selecting \"Sync\" from the Source control section of Workspace1 will synchronize the workspace with the latest updates from the integrated Azure DevOps repository. Since the requirement is to make all existing content in Branch1 available in Workspace1, syncing ensures that Workspace1 pulls in the changes from Branch1 without overwriting the branch's content. This action assumes Branch1 is already set as the active or target branch in the workspace's source control configuration, or the sync process will align the workspace with the specified branch's state.\nWhy Not Option B:\nB. From Workspace1, select Source control, select Current branch, select Branch1, and then select Commit. This option is less suitable because selecting Branch1 and then committing does not inherently pull the existing content of Branch1 into Workspace1. It prepares the workspace to commit changes to Branch1 but does not sync the branch's content into the workspace. The initial step should be to fetch or sync the content, not prepare for a commit.\nWhy Not Option C:\nC. From Azure DevOps, merge the contents of the main branch into Branch1. This option is\n\nirrelevant to the goal of connecting Workspace1 to Branch1 to access its content. Merging the main branch into Branch1 would update Branch1 with main's content, potentially overwriting or altering the ETL updates being tested in Branch1, which is not the requirement.\nWhy Not Option D:\nD. From Workspace1, select Source control, and then select Branch out to new workspace. This option is counterproductive as it creates a new workspace based on a new branch, rather than connecting the existing Workspace1 to the existing Branch1 to access its content.\n\nRationale Summary in Bullet Points:\n\nRequirement Fulfillment:\nA directly fulfills the need by synchronizing Workspace1 with Branch1's content. B, C, and D either do not fulfill or misinterpret the requirement.\nImpact on Data Integrity:\nA safely syncs without overwriting Branch1's content.\nC could alter Branch1's state unnecessarily.\nD creates redundancy rather than integrating existing resources.\nOperational Efficiency:\nA is a straightforward, single-step process to achieve the goal.\nB, C, and D involve either unnecessary steps or actions unrelated to the primary objective.\n\nReferences\n\nMicrosoft Fabric - Source Control Integration Azure DevOps - Git Branching and Merging",
    "sourcePages": [
      73,
      74
    ],
    "category": 5
  },
  {
    "id": 68,
    "number": 68,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You have a Fabric workspace.\nYou plan to deploy two Apache Spark environments that will each contain one of the following notebooks:\n•Notebook1: A data ingestion notebook that will run as a scheduled Spark job\n•Notebook2: An ad hoc notebook for interactive data analysis that will be used by a team of analysts and data scientists You need to configure the Spark environments to meet the following requirements:\n•For the environment that contains Notebook1, minimize compute costs.\n•For the environment that contains Notebook2, support multiple concurrent users. What should you use for each environment? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.",
    "questionImages": [
      "assets/q68_q1.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q68_a1.png"
    ],
    "explanationImages": [],
    "explanation": "Environment for Notebook1 A starter pool\n\nWhy it is correct: Notebook1 acts as a scheduled batch ingestion job where the top priority is to\nminimize compute costs. In Microsoft Fabric, Starter Pools are pre-warmed clusters that initialize in under 5 seconds. They carry zero idle allocation billing costs because nodes dynamically spin up exactly when the schedule triggers and terminate immediately upon execution completion, offering the most cost-efficient execution pipeline for solitary ingestion tasks.\n\nEnvironment for Notebook2 A custom Spark pool that has multiple nodes and high concurrency mode enabled\n\nWhy it is correct: Notebook2 is designed for an interactive ad-hoc environment to be shared\nsimultaneously by a team of data analysts and scientists with a requirement to support multiple concurrent users.\n\nEnabling High Concurrency Mode allows multiple separate user notebooks to share the same underlying active Spark session and executors seamlessly. Combining high concurrency with a multi- node custom Spark pool guarantees that sufficient distributed compute resources are pooled to process parallel interactive queries efficiently without hitting concurrency execution bottlenecks.",
    "sourcePages": [
      74,
      75
    ],
    "category": 3
  },
  {
    "id": 69,
    "number": 69,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace named Workspace1 that contains a lakehouse named Lakehouse1. You perform the following actions:\n•Connect Workspace1 to a Git repository and select the main branch.\n•Create a new branch named feature1 and modify Lakehouse1.\n•Merge the changes from feature1 into the main branch.\nYou need to ensure that the changes are available in Workspace1. The solution must minimize changes to Workspace1.\nWhat should you do?",
    "questionImages": [],
    "options": [
      "Disconnect Workspace1 from the Git repository and reconnect Workspace1 to the main branch.",
      "From Workspace1, select Source control, and then select Updates.",
      "From Workspace1, select Source control, and then select Commit.",
      "Switch Workspace1 to the feature1 branch and refresh the workspace."
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Technical Justification for Correct Answer B\n\nScenario Recap: After merging changes from feature1 into the main branch in the Git repository\nconnected to Fabric's Workspace1, the goal is to ensure these changes are reflected in Workspace1 with minimal alterations to the workspace.\n\nCorrect Answer: B. From Workspace1, select Source control, and then select Updates.\n\nWhy B is Best:\nMinimal Changes: Selecting \"Updates\" from the Source control menu in Workspace1 directly fetches and applies the latest changes from the connected Git repository's main branch without requiring manual reconfiguration of the workspace's Git connection or switching branches. Efficiency & Accuracy: This action ensures Workspace1 is updated to reflect the merged state of main accurately, leveraging Fabric's integration capabilities to synchronize the workspace with the Git repository seamlessly.\nNo Unnecessary Actions: No need to disconnect/reconnect, commit unrelated changes, or temporarily switch to another branch, making it the most straightforward and appropriate choice.\n\nWhy Other Options are Less Suitable\n\nA. Disconnect and Reconnect to Main Branch Unnecessary Complexity: Disconnecting and reconnecting accomplishes the same as simply updating but introduces unnecessary steps and potential for configuration errors. Risk of Misconfiguration: Increases the chance of accidentally selecting a wrong branch or misconfiguring the Git connection.\nC. Commit from Workspace1 Irrelevant to Updating: Committing is for pushing changes from the workspace to the repository, not for pulling updates from the repository to the workspace.\nCould Introduce Unwanted Changes: If used incorrectly in this context, might mistakenly commit unrelated local changes.\nD. Switch to feature1 Branch and Refresh Incorrect Branch Focus: The changes are now in main, so switching to feature1 is misguided and would not achieve the goal of reflecting the merged state in main.\nRefresh Would Still Be Needed, But on the Wrong Branch: Even after refreshing, the workspace would reflect outdated or incorrect state regarding the main branch's current status.",
    "sourcePages": [
      75,
      76
    ],
    "category": 5
  },
  {
    "id": 70,
    "number": 70,
    "type": "hotspot",
    "tags": [
      "HOTSPOT"
    ],
    "prompt": "You have a Fabric warehouse named Warehouse1 that contains a table named Table1. Table1 contains the following columns that store string values:\n•FirstName\n•Phone\n•Email You have two Microsoft Entra security groups named Group1 and Group2. The members of both groups can query Table1 and see full values for FirstName, Phone, and Email.\nYou need to configure Table1 to meet the following requirements:\n•The members of Group1 must see masked values for Phone, showing only the last three characters of each phone number.\n•The Group1 members must see unmasked values for FirstName.\n•The members of Group2 must see unmasked values for all the columns.\n•The solution must use Fabric warehouse-supported permissions and T-SQL.\nWhat should you configure? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point",
    "questionImages": [
      "assets/q70_q1.png"
    ],
    "options": [],
    "answerText": "",
    "answerLetters": [],
    "answerImages": [
      "assets/q70_a1.png"
    ],
    "explanationImages": [],
    "explanation": "Select default() if the requirement asks to fully mask the field depending on the data type (e.g., changing text strings to XXXX or numeric values to 0).\nUNMASK at the database scope To allow a security group or user account to view raw, unmasked data across every single column and table in the system, you must grant the UNMASK privilege at the database level.",
    "sourcePages": [
      76,
      77
    ],
    "category": 5
  },
  {
    "id": 71,
    "number": 71,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a mirrored Azure SQL database named DB1 in OneLake. You need to ensure that users can access updated data and build and view reports interactively. The solution must minimize the load on DB1.\nWhat should you do?",
    "questionImages": [],
    "options": [
      "From Microsoft Power BI, configure a dataflow to extract the data from the Fabric mirrored lakehouse and load the data into a dataset.",
      "Use a semantic model in Direct Lake storage mode that is connected to the Fabric mirrored lakehouse.",
      "Create a Microsoft Power BI report in DirectQuery storage mode to connect to DB1.",
      "Use Import storage mode to load the data from the Fabric mirrored lakehouse into a Microsoft Power BI dataset."
    ],
    "answerText": "B",
    "answerLetters": [
      1
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Correct Answer: B\n\nTechnical Justification:\n\nOption B (Direct Lake on Mirrored Lakehouse) is the optimal solution. Direct Lake storage mode enables the Power BI semantic model to query Parquet files directly from the Fabric Lakehouse in OneLake without caching data into the VertiPaq engine. Because DB1 is already mirrored into OneLake via Fabric Database Mirroring, the data is kept in near real-time synchronization automatically by the Fabric platform. This architecture provides interactive query performance comparable to Import mode, ensures updated data visibility as the mirror applies changes, and completely eliminates query load on the source Azure SQL database (DB1) since all read operations target the OneLake copy.\nOption A (Dataflow to Dataset) introduces latency and operational overhead. Dataflows require scheduled refreshes to move data from the Lakehouse into a Power BI dataset (Import mode). This prevents access to \"updated data\" in real-time, adds ETL complexity, and consumes additional capacity resources for the refresh operations.\nOption C (DirectQuery to DB1) violates the load minimization requirement. DirectQuery executes every user interaction (filter, slice, visual render) as a T-SQL query against the live Azure SQL database (DB1). This directly increases CPU, IO, and connection load on the production source system, which the requirement explicitly forbids.\nOption D (Import Mode from Lakehouse) fails the \"updated data\" requirement. Import mode requires a full or incremental dataset refresh to pick up changes from the Lakehouse. This creates a staleness window where reports do not reflect the latest mirrored data, preventing truly interactive access to updated data.\n\nReferences:\n\nDirect Lake mode in Power BI Mirror Azure SQL Database in Microsoft Fabric",
    "sourcePages": [
      78
    ],
    "category": 2
  },
  {
    "id": 72,
    "number": 72,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric warehouse named Warehouse1 that contains a table named Table1. Table1 has a column named EmailAddress. All users have access to Warehouse1.\n\nYou need to configure dynamic data masking for the EmailAddress column. The solution must meet the following requirements:\n\n• The solution must NOT change the data in Warehouse1.\n• The solution must NOT require changes to the queries that access Table1.\n• The solution must NOT require changes to the security or permissions granted to Warehouse1.\n\nWhat should you use?",
    "questionImages": [],
    "options": [
      "a Data Control Language (DCL) statement",
      "a dynamic management view (DMV)",
      "a Data Definition Language (DDL) statement",
      "a Data Manipulation Language (DML) statement"
    ],
    "answerText": "C",
    "answerLetters": [
      2
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Technical Justification\n\nCorrect Option (C): Data Definition Language (DDL) statement. Dynamic Data Masking (DDM)\nis a schema-level metadata configuration applied to a table column definition. In Microsoft Fabric Warehouse (and Azure SQL), this is implemented using the ALTER TABLE ... ALTER COLUMN ... ADD MASKED WITH (FUNCTION = ...) syntax, which is a DDL operation. DDL modifies the structure or metadata of the database object (the mask definition) without altering the underlying physical data stored on disk. Because the mask is applied transparently by the query engine at runtime based on user permissions (UNMASK permission), existing queries require no modification, and standard security principals/roles remain unchanged—only the metadata defining the masking rule is added.\nOption A (DCL): Data Control Language statements (GRANT, DENY, REVOKE) manage permissions on securables. While GRANT UNMASK is a DCL statement used to bypass masking, DCL cannot create or define the masking rule itself on the column.\nOption B (DMV): Dynamic Management Views are read-only system views (sys.dm_*) used for monitoring server/instance health, performance, and state. They expose metadata but cannot be used to configure or alter database schema objects like masking rules.\nOption D (DML): Data Manipulation Language statements (INSERT, UPDATE, DELETE, MERGE) modify the actual data rows stored in tables. The requirement explicitly states the solution must not change the data in Warehouse1; DDM obfuscates data on-the-fly during retrieval without persisting masked values.\n\nReferences\n\nDynamic Data Masking in Microsoft Fabric Warehouse ALTER TABLE (Transact-SQL) - ADD MASKED clause",
    "sourcePages": [
      78,
      79
    ],
    "category": 5
  },
  {
    "id": 73,
    "number": 73,
    "type": "single",
    "tags": [],
    "prompt": "You have a Fabric workspace that contains a lakehouse named lakehouse1.\n\nYou plan to use Apache Spark to process the data in Lakehouse1.\n\nYou need to configure the workspace to ensure that users can share Spark cluster resources across notebooks. The solution must ensure that variables and code execution in one notebook remain isolated from those in other notebooks.\n\nWhat should you do?",
    "questionImages": [],
    "options": [
      "Enable high concurrency mode.",
      "Modify the environment settings for each notebook.",
      "Enable autoscaling for the Spark pool.",
      "Enable the native execution engine."
    ],
    "answerText": "A",
    "answerLetters": [
      0
    ],
    "answerImages": [],
    "explanationImages": [],
    "explanation": "Technical Justification\n\nCorrect Option: A. Enable high concurrency mode.\nHigh Concurrency mode in Microsoft Fabric Spark compute is specifically designed to allow multiple users and notebooks to share a single Spark session (cluster resources) simultaneously while maintaining strict isolation. When enabled, the Spark session uses a shared resource pool with fair scheduling, but it enforces session isolation at the kernel level. This means each notebook attached to the session receives its own isolated execution context: variables, function definitions, temporary views, and Spark configurations defined in one notebook are not visible or accessible to others. This architecture optimizes resource utilization (cost efficiency) by avoiding the overhead of spinning up dedicated clusters per notebook, while satisfying the security and stability requirement for logical isolation.\n\nWhy other options are less suitable:\n\nB. Modify the environment settings for each notebook.\nEnvironment settings (libraries, environment variables, Docker images) control the software dependencies available to a notebook, not the runtime isolation or resource sharing behavior of the underlying Spark cluster. Configuring environments does not enable cluster sharing; notebooks would still require separate cluster attachments or sessions unless High Concurrency is enabled at the compute level.\n\nC. Enable autoscaling for the Spark pool.\nAutoscaling dynamically adjusts the number of worker nodes based on workload demand (scale up/down). While it optimizes resource allocation for a single running session or pool, it does not facilitate multiple notebooks sharing the same active Spark session/context. Without High Concurrency, each notebook typically initiates a distinct Spark application/session; autoscaling merely resizes the infrastructure for those independent applications.\n\nD. Enable the native execution engine.\nThe Native Execution Engine (often referring to the Photon engine or similar vectorized runtimes) is a performance optimization for query execution speed (vectorized processing, C++ backend). It improves throughput for analytical workloads but has no bearing on multi-tenancy, session sharing, or variable isolation between concurrent notebook users.\n\nReferences\n\n1. Configure High Concurrency for Spark in Microsoft Fabric\n2. Apache Spark session isolation in Fabric High Concurrency",
    "sourcePages": [
      79,
      80
    ],
    "category": 3
  }
];
