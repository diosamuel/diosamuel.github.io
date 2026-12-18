# Quiz Sertifikasi DP-700 — Microsoft Fabric Data Engineer \- Pra test

link: [https\://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/practice/assessment?assessment-type=practice\&assessmentId=1704375541\&practice-assessment-type=certification\&source=docs](https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/practice/assessment?assessment-type=practice&assessmentId=1704375541&practice-assessment-type=certification&source=docs)

49 soal. Tanda jawaban:

- `[x]` \= jawaban benar (hijau di dokumen asli)  
- `❌` \= opsi yang ditandai merah (incorrect)  
- Setiap soal disertai jawaban benar dan penjelasannya.

## Question 1

Your organization uses Microsoft Fabric for data engineering.

You notice delays with Apache Spark jobs due to high demand on shared resources.

You need to optimize the **Spark job execution time** by configuring a **custom Spark pool.**

What should you do?

*(Select only one answer.)*

- [x] A. Create a custom Spark pool with autoscaling enabled and set the maximum nodes based on peak load.  
- [ ] B. Create a custom Spark pool with static node allocation.  
- [ ] C. Enable static allocation of executors.  
- [ ] D. Use a custom Spark pool with a fixed number of nodes.

**Jawaban benar: A**

**Explanation:** Creating a custom Spark pool with autoscaling enabled and setting the maximum number of nodes based on expected peak load is effective because it allows the system to dynamically adjust resources according to demand, ensuring efficient job execution. Enabling static allocation of executors or nodes would lead to inefficient resource usage, as it fails to adapt to varying workloads. Increasing the node size of the existing starter pool is not feasible since the node size is predefined and cannot be modified. Using a custom Spark pool with a fixed number of nodes does not address the core issue of resource contention and may result in inefficient resource usage.

## Question 2

Your company uses Microsoft Fabric to manage data engineering workloads.

You notice performance issues with Spark jobs due to inefficient resource allocation.

You need to optimize the Spark pool configuration to improve performance and reduce costs.

Which three actions should you perform? Each correct answer presents part of the solution.

*(Select all answers that apply.)*

- [x] A. Configure dynamic allocation for executors.  
- [x] B. Enable autoscale for node provisioning.  
- [ ] C. Enable fixed resource allocation.  
- [x] D. Select memory-optimized nodes.  
- [ ] E. Use compute-optimized nodes. ❌  
- [ ] F. Use static node allocation.

**Jawaban benar: A, B, D**

**Explanation:** Configuring dynamic allocation for executors optimizes resource usage by adjusting executor processes according to data volume, enhancing performance and efficiency. Enabling autoscale for node provisioning allows the Spark pool to dynamically adjust the number of nodes based on workload demands, optimizing resource usage and cost. Selecting memory-optimized nodes provides better performance for data-intensive operations, which is critical for improving Spark job efficiency. Enabling fixed resource allocation does not address performance issues related to dynamic resource needs and could lead to inefficient resource usage. Using static node allocation lacks flexibility in resource allocation, necessary for handling varying workloads efficiently. Using compute-optimized nodes may seem beneficial for performance but are not ideal for data-intensive Spark jobs compared to memory-optimized nodes.

## Question 3

Your organization uses Microsoft Fabric for data engineering.

You notice Microsoft Spark job failures due to incompatible library versions after updating a Spark runtime.

You need to resolve compatibility issues causing Microsoft Spark job failures.

Which two actions should you perform? Each correct answer presents part of the solution.

*(Select all answers that apply.)*

- [ ] A. Adjust Spark executor memory settings. ❌  
- [x] B. Republish environment after removing incompatible libraries.  
- [ ] C. Revert to a previous Spark runtime version.  
- [x] D. Update library versions to match new Spark runtime.  
- [ ] E. Use an outdated library version.

**Jawaban benar: B, D**

**Explanation:** To resolve compatibility issues causing Microsoft Spark job failures, it is essential to republish the environment after removing incompatible libraries. This ensures only compatible configurations are applied, preventing job failures. Additionally, updating library versions to match new Microsoft Spark runtime requirements is crucial as it aligns libraries with the updated runtime, ensuring all dependencies are met. Using an outdated library version does not resolve compatibility issues, and adjusting Spark executor memory settings does not solve incompatible libraries causing job failures. Reverting to a previous Spark runtime version might seem like a solution, but it does not address the root cause of library compatibility issues after an update.

## Question 4

Your organization uses Microsoft Fabric for analytics solutions.

You plan to set up deployment pipelines for transitions between development, testing, and production environments.

You need to ensure only verified changes are promoted to production.

What should you do?

*(Select only one answer.)*

- [ ] A. Assign one workspace to all stages.  
- [ ] B. Create unique deployment rules for each stage. ❌  
- [ ] C. Deploy content across all stages simultaneously.  
- [x] D. Use selective deployment for content control.

**Jawaban benar: D**

**Explanation:** Assigning one workspace to all stages undermines the separation of environments, which is vital for effective deployment management. Deploying content across all stages simultaneously bypasses necessary testing and control measures, risking untested changes reaching production. Using selective deployment allows specific content movement, ensuring only tested changes reach production, providing control over the deployment process.

## Question 5

You have a Fabric workspace named Workspace1 that contains a notebook named Notebook1.

You need to implement version control for Notebook1. The solution must ensure that you can revert Notebook1 to any previous state.

What should you do?

*(Select only one answer.)*

- [ ] A. Add Notebook1 to an Azure Data Factory pipeline.  
- [x] B. Connect Workspace1 to a Git repository.  
- [ ] C. Create a deployment pipeline.  
- [ ] D. Create a branch and switch branches in Workspace1.

**Jawaban benar: B**

**Explanation:** Connecting the workspace to Git enables commits and versioning; deployment pipelines move content between stages, branching requires a Git repo first, and Data Factory pipelines do not provide source control.

## Question 6

You have a data warehouse named DB1.

You need to use a database project to deploy schema changes to DB1.

What should you do?

*(Select only one answer.)*

- [ ] A. Create a new database project.  
- [ ] B. Create a new database project, export a data-tier application (DAC) from DB1, and import the DAC into the project. ❌  
- [x] C. Create a new SDK-style project, and import the schema of DB1 into the project.  
- [ ] D. Create a new SDK-style project, export a data-tier application (DAC) from DB1, and import the DAC into the project.

**Jawaban benar: C**

**Explanation:** Use an SDK-style SQL Database Project and import the existing database schema; the DAC approaches or non-SDK projects do not meet the requirement.

## Question 7

You have a Fabric workspace named Workspace1 that contains two datasets named datasetA and datasetB.

You plan to use a deployment pipeline in Workspace1.

You create a pipeline named pipeline1 and add a development stage and a test stage. You assign Workspace1 to the Development stage of pipeline1. You create another workspace Workspace2.

What will occur when you assign Workspace2 to the test stage of pipeline1?

*(Select only one answer.)*

- [ ] A. datasetA and datasetB will be copied to Workspace2. ❌  
- [x] B. No changes will occur.  
- [ ] C. The development stage will be renamed as test.  
- [ ] D. Workspace2 will be empty.

**Jawaban benar: B**

**Explanation:** In Microsoft Fabric deployment pipelines, assigning a workspace to a stage (such as Test) does not automatically copy or deploy artifacts from the previous stage. The assignment simply links the target workspace to that stage in the pipeline. Content such as datasetA and datasetB is only copied when you explicitly run a deployment from the Development stage to the Test stage. Therefore, when Workspace2 is assigned to the Test stage, no datasets are transferred and no structural changes occur until a deployment action is performed.

## Question 8

You have a Fabric workspace named Sales-Dev that is connected to an Azure DevOps Git repository. The workspace contains a notebook and a lakehouse.

A recent notebook change breaks an orchestration process. A previous working version exists in the Git commit history.

You need to restore the workspace items to a previous committed version from the Git repository.

What should you do?

*(Select only one answer.)*

- [ ] A. Use undo in the notebook in the Fabric workspace, and then commit the changes to Git.  
- [ ] B. Create a deployment pipeline and redeploy the items from the Development stage to the Test stage.  
- [ ] C. Copy the item directory in the Git repository, change the logicalId and display name, and then sync the workspace.  
- [x] D. Use git revert or git reset in the Git repository to restore the repository to a previous commit, and then sync the workspace from source control.

**Jawaban benar: D**

**Explanation:** Restoring a previous version requires reverting or resetting the Git repository to an earlier commit and then syncing the workspace from source control; Using undo in the workspace does not restore version-controlled history; Deployment pipelines are used for promotion across environments, not rollback; Manually modifying repository files and identifiers is not a supported or reliable recovery method.

> **Objective:** 1.2 Implement lifecycle management in Fabric **Skills tested:** Configure version control  
> 

> - [Best practices for deployment pipelines development stage](https://learn.microsoft.com/fabric/cicd/best-practices-cicd#best-practices-for-deployment-pipelines-development-stage)  
> - [Understand Continuous Integration and Continuous Delivery (CI/CD) Completed](https://learn.microsoft.com/training/modules/implement-cicd-in-fabric/2-understand-cicd)  
> - [Source Control, CI/CD, and ALM for Fabric data agent](https://learn.microsoft.com/fabric/data-science/data-agent-source-control)

## Question 9

You have a table named CustomerInfo table that contains the following columns: CustomerID, Name, Address, and CreditCardNumber.

You have a data governance policy that all Credit Card Numbers must have all but last 4 characters masked.

What should you do?

*(Select only one answer.)*

- [ ] A. ALTER TABLE CustomerInfo ALTER COLUMN CreditCardNumber ADD MASKED WITH (FUNCTION \= 'default()');  
- [x] B. ALTER TABLE CustomerInfo ALTER COLUMN CreditCardNumber ADD MASKED WITH (FUNCTION \= 'partial(0,"XXXX-XXXX-XXXX-",4)');  
- [ ] C. CREATE VIEW MaskedCustomerInfo AS SELECT CustomerID, Name, Address, 'XXXX-XXXX-XXXX-XXXX' AS CreditCardNumber FROM CustomerInfo;  
- [ ] D. CREATE VIEW PublicCustomerInfo AS SELECT CustomerID, Name, Address, CreditCardNumber FROM CustomerInfo;

**Jawaban benar: B**

**Explanation:** The SQL statement to add a partial mask to the CreditCardNumber column effectively complies with the data governance policy by displaying only the last four digits, which is a standard practice for credit card masking. Adding a default mask would not provide the necessary partial masking. Creating a view with static masked values fails to provide dynamic masking based on user permissions, which is necessary for compliance. Creating a view without applying any masking does not protect the data.

## Question 10

Your company is implementing a new data governance strategy using Microsoft Fabric.

The data warehouse contains various tables with sensitive information that must be protected from unauthorized access.

You need to ensure only authorized medical personnel can access the MedicalHistory column in the Patients table.

What should you use?

*(Select only one answer.)*

- [x] A. Column-Level Security  
- [ ] B. Dynamic Data Masking  
- [ ] C. Row-Level Security  
- [ ] D. Workspace Roles

**Jawaban benar: A**

**Explanation:** Column-Level Security is essential for ensuring that only authorized medical personnel can access the 'MedicalHistory' column in the 'Patients' table. It allows for precise control over who can view specific columns, meeting the requirement for protecting sensitive information. Dynamic Data Masking, while useful for obscuring data, does not restrict access to specific columns. Row-Level Security focuses on controlling access to specific rows based on user roles, which does not address the need for column-specific access control. Workspace Roles provide permissions at the workspace level but lack the granularity needed for column-specific restrictions.

## Question 11

Your organization is using Microsoft Fabric to manage a data warehouse containing sensitive financial data, including columns such as AccountNumber, Balance, and TransactionHistory.

You need to ensure that only authorized finance team members can view the TransactionHistory column.

What should you use?

*(Select only one answer.)*

- [x] A. Column-Level Security  
- [ ] B. Sensitivity Label  
- [ ] C. Dynamic Data Masking  
- [ ] D. Row-Level Security

**Jawaban benar: A**

**Explanation:** Column-Level Security is essential for controlling access to specific columns, such as TransactionHistory, ensuring that only authorized users can view sensitive financial data. Dynamic Data Masking obscures sensitive data but does not provide access control to specific columns. Row-Level Security manages permissions at a row level, lacking the necessary granularity for protecting individual columns.

## Question 12

Your organization uses Microsoft Fabric for data warehouse management. The security team is concerned about unauthorized access to sensitive customer information in a database.

You need to ensure sensitive data is protected and accessible only to authorized users.

Which three actions should you perform? Each correct answer presents part of the solution.

*(Select all answers that apply.)*

- [x] A. Define dynamic data masking for sensitive columns.  
- [x] B. Grant UNMASK permission to authorized users.  
- [ ] C. Remove all masking rules from a database.  
- [ ] D. Revoke SELECT permission from non-privileged users. ❌  
- [x] E. Test masking with a non-privileged user.

**Jawaban benar: A, B, E**

**Explanation:** Defining dynamic data masking for sensitive columns ensures that unauthorized users cannot view sensitive information, aligning with the security objective. Granting UNMASK permission to authorized users allows them to access unmasked data, maintaining controlled access. Testing masking with a non-privileged user confirms the effectiveness of the masking rules, ensuring they work as intended. Removing all masking rules would expose sensitive data, contradicting the goal of protecting it. Revoking SELECT permission from non-privileged users is impractical as it restricts access to all data, not just sensitive information.

## Question 13

You have a Fabric workspace named Workspace1 that contains a lakehouse named Lakehouse1 and a user named User1.

User1 is assigned the Contributor workspace role for Workspace1.

You discover that User1 is consuming more resources than expected. You remove User1 from Workspace1. User1 now requires read-only access to the data in Lakehouse1.

You need to ensure that User1 can read the data in Lakehouse1. The solution must follow the principle of least privilege.

What should you do?

*(Select only one answer.)*

- [ ] A. Assign User1 the Contributor workspace role for Workspace1.  
- [ ] B. Assign User1 the Member workspace role for Workspace1.  
- [ ] C. Assign User1 the Viewer workspace role for Workspace1. ❌  
- [x] D. Configure item permissions for Lakehouse1.

**Jawaban benar: D**

**Explanation:** Item-level permissions on Lakehouse1 grant access only to that item, adhering to least privilege; workspace roles (Viewer, Member, Contributor) grant broader access to all workspace items.

## Question 14

You have a Fabric workspace named Sales-Prod that contains a data warehouse named SalesDW.

You have a Microsoft Entra group named Sales Analysts that is not assigned a workspace role.

You grant Sales Analysts the Read permission on SalesDW, but users in the group cannot run SELECT queries.

You need to ensure that the group can query only a table named dbo.FactSales and prevent access to all other tables. The solution must NOT grant access to all the items in the workspace.

What should you do?

*(Select only one answer.)*

- [ ] A. Assign the Sales Analysts group the Viewer workspace role in Sales-Prod.  
- [ ] B. Create a row-level security (RLS) predicate on dbo.FactSales for the Sales Analysts group.  
- [x] C. Grant the SELECT permission on dbo.FactSales to the Sales Analysts group by using T-SQL in SalesDW.  
- [ ] D. Apply a sensitivity label to SalesDW and configure Microsoft Purview to allow only the Sales Analysts group.

**Jawaban benar: C**

**Explanation:** In a Fabric data warehouse, users must have compute-level permissions to query tables. Granting SELECT on dbo.FactSales by using T-SQL provides object-level access to that specific table without granting broader workspace permissions. Adding the group to the Viewer role grants access to all the items in the workspace, violating the requirement. RLS filters rows but does not restrict which tables can be queried. Sensitivity labels classify and protect data but do not enforce table-level query permissions.

> **Objective:** 1.3 Configure security and governance **Skills tested:** Implement row-level, column-level, object-level, and folder/file-level access controls  
> 

> - [Compute permissions](https://learn.microsoft.com/en-us/fabric/security/permission-model#compute-permissions)  
> - [Understand the Fabric security model](https://learn.microsoft.com/en-us/training/modules/secure-data-access-in-fabric/2-understand-fabric-security-model)  
> - [Governance overview and guidance](https://learn.microsoft.com/en-us/fabric/governance/governance-compliance-overview#secure,-protect,-and-comply)

## Question 15

Your company implements a new data analytics solution using Microsoft Fabric.

You need to design an orchestration pattern that minimizes manual intervention and supports dynamic data loading into a lakehouse.

Which approach should you recommend?

*(Select only one answer.)*

- [ ] A. Create individual pipelines for each data source.  
- [x] B. Implement a Data Factory pipeline with parameters and dynamic expressions.  
- [ ] C. Use a single notebook for all ETL activities without parameters.  
- [ ] D. Use a static configuration for data loading.

**Jawaban benar: B**

**Explanation:** Implementing a Data Factory pipeline with parameters and dynamic expressions automates data loading, reduces manual intervention, and supports dynamic data handling. Using a static configuration lacks flexibility, while using a single notebook without parameters lacks flexibility. Creating individual pipelines for each data source increases complexity and maintenance. [https\://learn.microsoft.com/en-us/fabric/data-factory/parameters](https://learn.microsoft.com/en-us/fabric/data-factory/parameters)

## Question 16

You have a pipeline in a Fabric workspace.

You need to configure the pipeline to run automatically once per day.

Which type of trigger should you use?

*(Select only one answer.)*

- [ ] A. custom events  
- [x] B. schedule  
- [ ] C. storage events  
- [ ] D. tumbling window

**Jawaban benar: B**

**Explanation:** Schedule triggers run pipelines on a defined cadence (daily/hourly); custom events trigger on specific events, tumbling windows are interval-based but not simply “once per day”, and storage events react to storage changes.

> **References:**  
> 

> - [Run, schedule, or use events to trigger a pipeline](https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-runs)

## Question 17

You have a Fabric workspace that contains a lakehouse and a warehouse.

A nightly process must:

- Copy raw files to the lakehouse bronze layer.  
- Run a Dataflow Gen2 to apply column mappings.  
- Run an Apache Spark transformation to create curated tables.

The process must run daily at 01:00, and each step must start only after the previous step succeeds.

What should you use?

*(Select only one answer.)*

- [x] A. a Data Factory pipeline  
- [ ] B. an eventstream  
- [ ] C. a notebook  
- [ ] D. a semantic model

**Jawaban benar: A**

**Explanation:** A Data Factory pipeline in Fabric is designed for orchestration scenarios that require scheduling and dependency management across multiple activities, such as copying data, running Dataflow Gen2 transformations, and executing Spark notebooks. Pipelines support scheduled triggers and activity dependencies, ensuring that each step runs only after the previous step succeeds. A notebook can run Spark code but does not orchestrate multiple Fabric item types with built-in scheduling and dependency control. A semantic model is used for analytics and reporting, not orchestration. Eventstreams process streaming events and are not intended for scheduled batch orchestration.

> **Objective:** 1.4 Orchestrate processes **Skills tested:** Choose between a pipeline and a notebook  
> 

> - [Describe Microsoft Fabric Real-Time Intelligence?](https://learn.microsoft.com/en-us/training/modules/orchestrate-processes-in-fabric/2-choose-between-pipeline-notebook)  
> - [Orchestrate processes and data movement with Microsoft Fabric \- Summary](https://learn.microsoft.com/en-us/training/modules/use-data-factory-pipelines-fabric/8-summary)  
> - [Orchestrate processes in Microsoft Fabric](https://learn.microsoft.com/training/modules/orchestrate-processes-in-fabric/)  
> - [Orchestration strategies](https://learn.microsoft.com/fabric/data-factory/decision-guide-data-integration#orchestration-strategies)

## Question 18

You have a Data Factory pipeline in Fabric that runs the following three notebook activities in sequence: ingest\_bronze, transform\_silver, and load\_gold. Each notebook uses a widget named process\_date. The pipeline is triggered on demand.

Operators must be able to run the pipeline for different dates without modifying the notebook code.

You need to pass the same process\_date value to all three notebook activities at runtime.

What should you do?

*(Select only one answer.)*

- [ ] A. In transform\_silver, use %run to run ingest\_bronze, and in load\_gold, use %run to run transform\_silver.  
- [ ] B. Create a pipeline variable named process\_date, and set each notebook activity notebookPath value to @{variables('process\_date')}.  
- [ ] C. In ingest\_bronze, use dbutils.notebook.exit(process\_date), and in the other notebook activities use @{activity('ingest\_bronze').output.runOutput}.  
- [x] D. Add a pipeline parameter named process\_date, and set each notebook activity baseParameters value for process\_date to @{pipeline().parameters.process\_date}.

**Jawaban benar: D**

**Explanation:** A pipeline parameter is the correct way to pass a runtime value into multiple notebook activities. Setting the notebook activity base parameters to the pipeline parameter ensures that each notebook receives the same process\_date value for that run. A pipeline variable cannot be used as a notebook path to pass widget values. Returning a value from one notebook by using dbutils.notebook.exit does not replace passing the input parameter to each notebook. Using %run combines notebook execution logic inside notebooks and does not configure the pipeline to pass a runtime parameter to all activities.

> **Objective:** 1.4 Orchestrate processes **Skills tested:** Implement orchestration patterns with notebooks and pipelines, including parameters and dynamic expressions  
> 

> - [Key pipeline components](https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-overview#key-pipeline-components)  
> - [Passing parameters between notebooks and pipelines](https://learn.microsoft.com/azure/data-factory/transform-data-databricks-notebook#passing-parameters-between-notebooks-and-pipelines)  
> - [Orchestrate notebooks and modularize code in notebooks](https://learn.microsoft.com/azure/databricks/notebooks/notebook-workflows)

## Question 19

You have a Fabric workspace that contains a Data Factory pipeline named IngestSales. The pipeline must run when a CSV file is created in the Azure Blob Storage container named landing under the /sales/daily/ path. The pipeline uses the arriving file name during execution.

You need to configure the pipeline to run automatically when a file is created in that path.

What should you do?

*(Select only one answer.)*

- [ ] A. Run the pipeline on demand each time a file arrives.  
- [ ] B. Configure failure notifications for a scheduled pipeline run.  
- [ ] C. Create a scheduled run for the pipeline and configure the frequency and time zone.  
- [x] D. Create a storage event trigger that listens for file-created events and filters on the /sales/daily/ path.

**Jawaban benar: D**

**Explanation:** A storage event trigger enables a Data Factory pipeline to run automatically when a file creation event occurs in Blob Storage. Filtering the trigger to the /sales/daily/ path ensures that the pipeline runs only when files are created in that location and enables the file name to be used during the pipeline run. Scheduled runs do not react to file arrival events. Manual runs require operator intervention. Failure notifications only alert operators and do not trigger pipeline execution.

> **Objective:** 1.4 Orchestrate processes **Skills tested:** Design and implement schedules and event-based triggers  
> 

> - [Design schedules and event based triggers](https://learn.microsoft.com/en-us/training/modules/orchestrate-processes-in-fabric/3-design-schedules-and-event-based-triggers)  
> - [Event-based pipeline runs](https://learn.microsoft.com/fabric/data-factory/pipeline-runs#event-based-pipeline-runs)  
> - [Orchestrate processes in Microsoft Fabric \- Introduction](https://learn.microsoft.com/en-us/training/modules/orchestrate-processes-in-fabric/1-introduction)  
> - [Orchestrate processes in Microsoft Fabric](https://learn.microsoft.com/training/modules/orchestrate-processes-in-fabric/)

## Question 20

Your organization uses Microsoft Fabric for data engineering tasks.

Recently, there have been issues with data pipeline runs failing intermittently, causing delays in data processing.

You need to monitor data pipeline runs to identify the root cause of failures.

What should you do?

*(Select only one answer.)*

- [ ] A. Extend timeout settings for pipelines.  
- [ ] B. Retry failed runs without investigation.  
- [ ] C. Use a third-party tool to monitor pipeline runs.  
- [x] D. Use the Monitoring hub to analyze pipeline run details.

**Jawaban benar: D**

**Explanation:** Accessing the Monitoring hub to view and analyze data pipeline run details is the correct approach as it provides insights into the failures, allowing for effective troubleshooting. Using a third-party tool might not provide the same level of integration and detail as the built-in Monitoring hub. Extending timeout settings might lead to inefficiencies without addressing the root cause of the failures. Retrying failed runs without investigation does not solve the underlying issues and can result in repeated failures.

## Question 21

Your organization uses Microsoft Fabric to manage and monitor various data activities, including data pipelines, dataflows, and semantic models.

Recently, issues with data ingestion processes failing intermittently have caused delays in data availability for reporting.

You need to determine the cause of these failures and ensure effective monitoring of data ingestion processes to prevent future disruptions.

What should you do?

*(Select only one answer.)*

- [ ] A. Enable alerts only for non-critical issues.  
- [ ] B. Increase data ingestion frequency.  
- [ ] C. Use a basic logging tool for monitoring.  
- [x] D. Use the Monitor hub to filter activities by status and start time.

**Jawaban benar: D**

**Explanation:** Using the Monitor hub to filter activities by status and start time is effective because it helps identify patterns in failures, aiding in diagnosing the root cause. Enabling alerts only for non-critical issues can result in missing critical alerts, making it harder to monitor and address them. Increasing the frequency of data ingestion does not address the root cause and leads to more frequent disruptions. Using a basic logging tool might seem like a viable option, but it lacks the advanced features needed for effective monitoring in complex environments like Microsoft Fabric.

## Question 22

Your organization uses Microsoft Fabric to manage and monitor various data activities, including data pipelines, dataflows, and semantic models. The data is stored in a lakehouse.

Recently, there have been issues with delayed data ingestion and transformation processes.

You need to identify and resolve the causes of these delays to improve data processing efficiency.

Which two actions should you perform? Each correct answer presents part of the solution.

*(Select all answers that apply.)*

- [x] A. Filter activities by status and start time.  
- [ ] B. Increase data storage capacity.  
- [ ] C. Optimize data transformation processes.  
- [x] D. Set up alerts for data process delays.

**Jawaban benar: A, D**

**Explanation:** Setting up alerts for data process delays is crucial as it provides immediate notifications, allowing for proactive management and timely resolution of issues. Filtering activities by status and start time in the Monitor hub enables identification of specific delayed processes, facilitating targeted troubleshooting. Optimizing data transformation processes can improve efficiency but may not address the core issue if the delays are caused by other factors. Increasing data storage capacity without understanding the root cause of delays may not solve the problem and could lead to unnecessary costs.

## Question 23

You have a Fabric workspace named Workspace1.

In Workspace1, you create a lakehouse named Lakehouse1.

You plan to ingest data into Lakehouse1.

You need to monitor the data ingestion process.

What should you use?

*(Select only one answer.)*

- [x] A. Monitor hub  
- [ ] B. the Fabric Capacity Metrics Power BI app  
- [ ] C. Real time monitoring hub  
- [ ] D. Azure Monitor

**Jawaban benar: A**

**Explanation:** Monitor hub tracks ingestion and transformation activities; query insights target data warehouse queries, and capacity metrics focus on capacity usage rather than ingestion details.

## Question 24

You have a Fabric workspace named Workspace1 that contains a data pipeline named Pipeline1.

Pipeline1 runs every morning and loads data into a lakehouse named Lakehouse1.

You discover that Pipeline1 loads data successfully, but the load takes longer than expected.

You need to monitor the data transformation process to identify possible performance issues.

What should you use?

*(Select only one answer.)*

- [ ] A. a dataflow  
- [ ] B. a pipeline  
- [ ] C. an activator  
- [x] D. Monitoring hub

**Jawaban benar: D**

**Explanation:** Monitoring hub surfaces transformation metrics and performance insights; activators automate responses to events, dataflows perform transformations, and pipelines orchestrate tasks but do not provide the dedicated monitoring views.

## Question 25

You have a Fabric workspace that runs a pipeline every 15 minutes. The pipeline runs a Dataflow Gen2 to ingest data, and then triggers a semantic model refresh of a Microsoft Power BI report.

Business users access the report during business hours and require notifications when ingestion is delayed or fails.

You need to configure an alert that triggers automatically when a condition is detected in changing data.

What should you use?

*(Select only one answer.)*

- [x] A. Activator  
- [ ] B. Capacity  
- [ ] C. Monitor hub ❌  
- [ ] D. OneLake

**Jawaban benar: A**

**Explanation:** Activator detects conditions in streaming or changing data and can trigger actions, such as alerts and workflows, when specified thresholds and events occur. This capability is designed for automated responses to data conditions. Monitor hub provides operational monitoring but does not create rule-based alerts on changing data. Capacity tools track capacity performance and utilization rather than ingestion conditions. OneLake is the unified storage layer and does not provide alerting functionality.

> **Objective:** 3.1 Monitor Fabric items **Skills tested:** Configure alerts  
> 

> - [Monitor activities in Microsoft Fabric \- Summary](https://learn.microsoft.com/en-us/training/modules/monitor-fabric-items/7-summary)  
> - [Understand the Fabric Architecture](https://learn.microsoft.com/en-us/training/modules/administer-fabric/2-fabric-architecture)  
> - [5\. Use the monitoring baseline](https://learn.microsoft.com/azure/cloud-adoption-framework/data/governance-security-baselines-fabric-data-lake-unify-data-platform#5-use-the-monitoring-baseline)

## Question 26

You have a Dataflow Gen2 dataflow in Fabric that uses an on-premises data gateway.

You discover that a refresh fails after running for approximately one hour.

You need to troubleshoot the cause of the failure.

What should you do first?

*(Select only one answer.)*

- [ ] A. Verify the maximum parameters per pipeline.  
- [ ] B. Verify the maximum queued runs per pipeline.  
- [ ] C. Verify the maximum timeout for pipeline activity runs. ❌  
- [x] D. Verify the version of the on-premises data gateway.

**Jawaban benar: D**

**Explanation:** Gateway version issues commonly cause long-running refresh failures; pipeline timeouts, queued runs, and parameter limits relate to pipelines, not Dataflows Gen2 refresh via gateway.

## Question 27

Your organization uses Microsoft Fabric to manage data pipelines for processing sales data.

Recently, a pipeline failed during execution, and the error logs indicate a missing data source in one of the Lookup activities.

You need to configure the pipeline to fail gracefully with a clear error message when such issues occur in the future.

What should you do?

*(Select only one answer.)*

- [ ] A. Add a conditional check to handle missing data sources.  
- [x] B. Add a Fail activity with a custom error message and code.  
- [ ] C. Log errors and continue pipeline execution.  
- [ ] D. Retry the pipeline execution automatically upon encountering missing data sources.

**Jawaban benar: B**

**Explanation:** Adding a Fail activity with a custom error message and error code ensures the pipeline fails gracefully, meeting the requirement. Adding a conditional check to handle missing data sources does not ensure the pipeline fails with a clear error message when the data source is missing. Automatically retrying the pipeline does not address the requirement to fail the pipeline with a clear error message. Logging errors without failing the pipeline does not meet the requirement to stop execution with a clear error message.

## Question 28

Your company uses a lakehouse architecture with Microsoft Fabric for large-scale data analytics.

There are reports about delays in data availability for real-time analytics.

You need to optimize the data ingestion process for timely data availability.

What should you recommend?

*(Select only one answer.)*

- [ ] A. Implement data partitioning for faster access.  
- [ ] B. Increase the number of data nodes.  
- [ ] C. Switch to micro-batch processing for real-time analytics.  
- [x] D. Use Spark Structured Streaming for real-time processing.

**Jawaban benar: D**

**Explanation:** Using Spark Structured Streaming to process data in real-time as it arrives is the correct recommendation because it directly addresses the need for real-time data availability. Implementing data partitioning improves access speed but does not solve ingestion delays. Increasing the number of data nodes does not directly optimize the data ingestion process. Switching to micro-batch processing would still introduce delays, not eliminate them.

## Question 29

You have a table named dbo.Customers.

You run the following code.

```sql
BEGIN TRY
INSERT INTO dbo.Customers (FirstName, LastName)
VALUES (N'Jeff', N'Price');
COMMIT TRANSACTION;
END TRY
BEGIN CATCH
SELECT ERROR_NUMBER() AS ErrorNumber, ERROR_MESSAGE() AS ErrorMessage;
ROLLBACK TRANSACTION;
END CATCH;
```

Users report that the code fails to insert data into the Customers table.

You need to ensure that the code runs successfully and in a transaction. The solution must continue to handle exceptions.

What should you do?

*(Select only one answer.)*

- [x] A. Add a BEGIN TRANSACTION statement to the TRY block.  
- [ ] B. Move the COMMIT TRANSACTION statement to the CATCH block.  
- [ ] C. Remove the COMMIT TRANSACTION statement.  
- [ ] D. Remove the ROLLBACK TRANSACTION statement.

**Jawaban benar: A**

**Explanation:** Adding a BEGIN TRANSACTION at the start of the TRY block ensures that the INSERT executes inside an explicit transaction and allows COMMIT TRANSACTION to succeed when no errors occur. The code currently attempts to commit a transaction that was never started, so the insert silently fails. Moving the COMMIT statement to the CATCH block is incorrect because COMMIT should only occur when no exception is thrown, and the CATCH block should handle rollbacks rather than commits. Removing the COMMIT statement would leave an open transaction and violate proper transaction handling, while removing the ROLLBACK would break error handling by preventing cleanup when an exception occurs.

## Question 30

Your company has an eventstream using Microsoft Fabric to process real-time data from various sources.

You notice that frequent runtime errors affect data processing.

You need to ensure smooth data processing by identifying and resolving runtime errors.

Which three actions should be perform? Each correct answer presents part of the solution.

*(Select all answers that apply.)*

- [x] A. Check Data insights for event metrics.  
- [ ] B. Disable eventstream data transformation.  
- [x] C. Filter logs by error severity.  
- [ ] D. Modify data transformation logic. ❌  
- [x] E. Review Runtime logs for error details.

**Jawaban benar: A, C, E**

**Explanation:** Reviewing Runtime logs provides detailed error information, essential for diagnosing issues. Checking Data insights helps identify performance bottlenecks or issues. Filtering logs by severity allows prioritization of critical errors, ensuring they are addressed promptly. Modifying data transformation logic might seem like a way to address errors, but it does not resolve the actual problem. Increasing the eventstream node count does not directly address the root cause of runtime errors.

## Question 31

Your organization uses Microsoft Fabric Lakehouse to manage large datasets for analytics.

You notice that query performance has degraded due to the increasing number of small Parquet files generated during data ingestion.

You need to reduce the number of small files to improve query performance in the Microsoft Fabric Lakehouse tables.

What should you do?

*(Select only one answer.)*

- [ ] A. Apply V-Order for sorting and compression.  
- [ ] B. Increase file size using Delta Lake compaction.  
- [ ] C. Use Lakehouse API for file management.  
- [x] D. Use Optimize to consolidate small files.

**Jawaban benar: D**

**Explanation:** Using the Optimize command in Microsoft Fabric Lakehouse consolidates multiple small Parquet files into larger files, which improves query performance by reducing the number of files that need to be scanned during read operations. Applying V-Order optimizes sorting and compression but does not specifically address the issue of consolidating small files into larger ones. Increasing file size using Delta Lake compaction might seem like a solution but does not directly address the issue of consolidating small files. Using the Lakehouse API for file management might seem like a solution to optimize file sizes, but it does not directly address the issue of consolidating small files for better query performance.

## Question 32

Your company uses Microsoft Fabric's lakehouse architecture to store and process large volumes of data.

You notice that some queries are not performing as expected, particularly those involving user-defined functions (UDFs).

You need to ensure optimal query performance while maintaining use of UDFs.

What should you do?

*(Select only one answer.)*

- [ ] A. Enable high concurrency mode.  
- [ ] B. Enable query caching.  
- [ ] C. Switch to a different execution engine.  
- [x] D. Adjust spark configuration.

**Jawaban benar: D**

**Explanation:** Using traditional Spark engine for queries involving UDFs ensures compatibility and maintains performance due to the native execution engine's lack of support for UDFs. Enabling high concurrency mode might improve overall throughput but does not address the specific performance issues with UDFs. Enabling query caching does not address the compatibility issue with UDFs in the native execution engine. Switching to a different execution engine might seem like a solution, but it does not resolve the compatibility issues with UDFs.

## Question 33

Your company uses Microsoft Fabric to manage large-scale data processing tasks.

You notice performance issues with Spark jobs involving complex transformations and aggregations on Delta format data.

You need to enhance performance of these Spark jobs without modifying the existing codebase.

What should you do?

*(Select only one answer.)*

- [ ] A. Enable adaptive query execution. ❌  
- [ ] B. Enable dynamic allocation.  
- [ ] C. Enable high concurrency mode.  
- [x] D. Enable native execution engine.

**Jawaban benar: D**

**Explanation:** Enabling native execution engine in environment settings optimizes performance for complex Spark jobs without code modifications. Enabling dynamic allocation can lead to resource inefficiencies and does not directly enhance performance for complex transformations and aggregations. Enabling high concurrency mode allows multiple users to share Spark sessions, but it does not directly enhance performance for complex transformations and aggregations. Enabling adaptive query execution is a common consideration for optimizing Spark job performance, but it does not directly address the specific performance issues related to complex transformations and aggregations on Delta format data.

## Question 34

Your company uses Microsoft Fabric Lakehouse to manage large datasets for analytics.

Recently, query performance on a Delta table has degraded due to an increase in small Parquet files.

You need to optimize the Delta table to improve query efficiency.

Which two actions should you perform? Each correct answer presents part of the solution.

*(Select all answers that apply.)*

- [x] A. Apply V-Order for better data sorting and compression.  
- [ ] B. Convert to Hive table format.  
- [ ] C. Increase the number of partitions in the Delta table. ❌  
- [x] D. Use the OPTIMIZE command to consolidate files.

**Jawaban benar: A, D**

**Explanation:** Applying V-Order optimizes sorting, encoding, and compression, enhancing read operations and overall query performance. The Optimize command consolidates multiple small Parquet files into larger ones, improving query performance by reducing the number of files that need to be scanned. Converting to a Hive table format is not supported for Delta tables in Lakehouse and would not improve performance. Increasing the number of partitions might seem beneficial but can lead to increased overhead and slower query times if not managed properly.

## Question 35

You have a large dataset stored in a Microsoft Fabric Lakehouse, including sales transactions from multiple regions.

You need to implement a strategy to support incremental data loads while maintaining data integrity and consistency.

Which two actions should you perform? Each correct answer presents part of the solution.

*(Select all answers that apply.)*

- [x] A. Adopt a medallion architecture for data organization.  
- [ ] B. Load data directly into the dimensional model without transformation.  
- [ ] C. Use Data Factory pipelines for data transformation. ❌  
- [x] D. Use Dataflows Gen2 for data transformation and cleaning.

**Jawaban benar: A, D**

**Explanation:** Adopting a medallion architecture for data organization and using Dataflows Gen2 for data transformation and cleaning are both effective strategies for ensuring high data quality and supporting incremental data loads. A medallion architecture organizes data into layers, allowing for efficient incremental loading and ensuring data quality at each stage of the transformation process. Microsoft Dataflows Gen2, based on Power Query, provide a visual and code-free way to transform and clean data, ensuring high data quality before loading into the dimensional model. Loading data directly into the dimensional model without transformation can lead to inconsistencies and poor data quality, which is not suitable for a dimensional model that requires cleansed and conformed data. Using Data Factory pipelines for data transformation is less efficient compared to the automated solutions provided by Dataflows Gen2 and medallion architecture.

## Question 36

You are implementing a data warehouse solution using Microsoft Fabric.

The data warehouse integrates data from multiple sources, including Microsoft Azure Data Lake Storage Gen2 and Microsoft SQL Server databases.

You need to recommend an ETL process that efficiently transforms and loads the data into dimensional model tables for reporting purposes.

Which three actions should you recommend? Each correct answer presents part of the solution.

*(Select all answers that apply.)*

- [ ] A. Load data directly without staging.  
- [ ] B. Proceed without verifying data quality.  
- [x] C. Stage data before loading.  
- [x] D. Transform data to match the model.  
- [ ] E. Use a basic ETL tool without automation features.  
- [x] F. Use Data Factory pipelines.

**Jawaban benar: C, D, F**

**Explanation:** Using Microsoft Data Factory pipelines to orchestrate the ETL process is essential for managing complex workflows and ensuring efficient data integration. Staging source data in staging tables helps minimize the impact on operational systems and supports data transformation, which is crucial for maintaining data quality. Transforming source data to align with the dimensional model's structure ensures that the data is cleansed and conforms to the required format, supporting accurate reporting. Loading data directly from source systems without staging can lead to data quality issues, making it an incorrect choice. Using a basic ETL tool without automation features is inefficient compared to advanced ETL tools. Proceeding without verifying data quality can result in low-quality data being loaded, leading to inaccurate reports.

## Question 37

You have a Fabric lakehouse named Lakehouse1 that contains a table named Sales. Sales contains the following columns:

- OrderID (INT)  
- OrderDate (DATE)  
- ProductID (INT)  
- Quantity (INT)

You plan to implement incremental loads of new sales records from a CSV file located in the /files/sales/ folder of Lakehouse1.

You need to identify a querying solution for the incremental loads. The solution must minimize maintenance effort.

What should you use?

*(Select only one answer.)*

- [x] A. a notebook  
- [ ] B. a pipeline ❌  
- [ ] C. a stored procedure  
- [ ] D. Auto Loader

**Jawaban benar: A**

**Explanation:** Notebooks provide flexible, code-based incremental load patterns for Fabric lakehouses; Auto Loader is not available in Fabric, stored procedures aren’t a lakehouse querying solution, and pipelines are orchestration—not querying.

## Question 38

You have an Azure Event Hubs namespace that receives high-volume IoT telemetry.

You have a Fabric workspace that contains a Real-Time Intelligence eventhouse and a KQL database.

Raw events must be retained unchanged for audit, while analytics requires a normalized schema with derived columns.

You need to transform the data after it lands in the KQL database, while keeping the raw data available.

What should you do?

*(Select only one answer.)*

- [ ] A. Create an eventstream, configure a derived stream for transformations, and use the derived stream as the only destination.  
- [ ] B. Create an eventstream, apply transformations in the eventstream, and route only the transformed output to the KQL database. ❌  
- [x] C. Ingest data from the namespace directly into a KQL database table, and use KQL update policies to populate a transformed table.  
- [ ] D. Ingest data into a lakehouse table, and use Apache Spark Structured Streaming to write the transformed data to the KQL database.

**Jawaban benar: C**

**Explanation:** Ingesting raw events directly into a KQL table preserves the original data. KQL update policies can automatically populate another table with transformed or normalized data when new records arrive. This pattern keeps the raw dataset for audit, while creating a curated dataset for analytics. Transforming in an eventstream modifies the data before ingestion and does not retain the raw events in the KQL database. Using Spark Structured Streaming through a lakehouse introduces an unnecessary intermediate store and does not meet the requirement to transform data after ingestion into the KQL database. Using a derived stream as the only destination also prevents the raw events from being retained unchanged.

> **Objective:** 2.1 Design and implement loading patterns **Skills tested:** Design and implement a loading pattern for streaming data  
> 

> - [Ingest and transform real-time data](https://learn.microsoft.com/en-us/training/modules/get-started-kusto-fabric/3a-define-real-time-hub)  
> - [Considerations](https://learn.microsoft.com/azure/architecture/example-scenario/monitoring/monitoring-observable-systems-media#considerations)  
> - [Explore Microsoft Fabric Real-Time Intelligence Completed](https://learn.microsoft.com/en-us/training/modules/explore-fundamentals-stream-processing/4-fabric-real-time-intelligence)  
> - [Get started with Real-Time Intelligence in Microsoft Fabric \- Introduction](https://learn.microsoft.com/en-us/training/modules/get-started-kusto-fabric/1-introduction)

## Question 39

You have a Fabric eventhouse that contains a KQL database named DB1.

You ingest data into DB1 from multiple sources.

You need to transform the data during ingestion. The solution must minimize development effort.

What should you use?

*(Select only one answer.)*

- [ ] A. dataflows  
- [x] B. KQL  
- [ ] C. notebooks  
- [ ] D. T-SQL

**Jawaban benar: B**

**Explanation:** KQL supports ingest-time transformations via update policies; T-SQL targets warehouses, notebooks require authoring/orchestration, and dataflows are for batch preparation into lakehouses/warehouses.

## Question 40

Your organization uses Microsoft Fabric to manage data from various sources, including Azure SQL Database.

You must continuously replicate Azure SQL Database data into OneLake in an analytics-ready, queryable format. The replication must occur in near real time and must not require complex ETL pipelines.

What should you do?

*(Select only one answer.)*

- [ ] A. Create a dataflow for continuous data import.  
- [ ] B. Create a dataflow for periodic data import.  
- [x] C. Implement database mirroring.  
- [ ] D. Use pipelines for continuous data import.

**Jawaban benar: C**

**Explanation:** Implementing database mirroring in Microsoft Fabric is the most suitable solution as it ensures continuous data synchronization into OneLake without the need for complex ETL processes. Creating a dataflow for continuous data import might seem plausible but does not offer the seamless integration and automatic mirroring capabilities of Microsoft Fabric. Using Azure Data Factory for continuous data replication is inappropriate in this context as it is designed for batch processing and ETL tasks rather than real-time continuous replication.

## Question 41

You are implementing a new data warehouse solution using Microsoft Fabric.

You need to implement a solution that captures changes in dimension tables over time while preserving historical data.

Which type of Slowly Changing Dimension (SCD) maintains historical data by creating new rows?

*(Select only one answer.)*

- [ ] A. Type 1 Slowly Changing Dimension (SCD)  
- [x] B. Type 2 Slowly Changing Dimension (SCD)  
- [ ] C. Type 3 Slowly Changing Dimension (SCD)  
- [ ] D. Type 4 Slowly Changing Dimension (SCD)

**Jawaban benar: B**

**Explanation:** Type 2 SCD is the most suitable choice for capturing changes in dimension tables over time while preserving historical data. It adds new records for changes, maintaining a full history for a given natural key. Type 4 SCD involves creating a new dimension for changes, which is not suitable for tracking historical changes within the same dimension table. Type 1 SCD overwrites existing data and does not keep history, failing to meet the requirement. Type 3 SCD adds history as a new column, but its scope is limited and not suitable for comprehensive historical tracking.

## Question 42

You use Microsoft Fabric to manage data across warehouses and lakehouses.

You need to integrate data from a warehouse and a lakehouse into a single table for analysis. The solution must minimize development effort.

What should you use?

*(Select only one answer.)*

- [ ] A. Azure Data Factory  
- [x] B. The CREATE TABLE AS SELECT (CTAS) statement.  
- [ ] C. Dataflow Gen2  
- [ ] D. The SELECT INTO statement.

**Jawaban benar: B**

**Explanation:** The CREATE TABLE AS SELECT (CTAS) statement is the best choice for integrating data from a warehouse and a lakehouse into a single table, as it allows the creation of a new table based on combined data. Dataflow Gen2, while useful for data preparation and transformation, does not directly support creating new tables from combined data sources. The SELECT INTO statement can create a new table but is not suitable for integrating data from multiple sources. Azure Data Factory is a data integration service that might seem suitable for integrating data from multiple sources, but it does not directly support creating tables from combined data sources in a warehouse or lakehouse.

## Question 43

You use Microsoft Fabric to manage data across cloud platforms.

You plan to ingest batch data from Azure Blob Storage into a warehouse.

You need to determine the most efficient method to import this data using Microsoft Fabric tools.

What should you use?

*(Select only one answer.)*

- [ ] A. Azure Synapse Analytics.  
- [x] B. COPY statement with Shared Access Signature.  
- [ ] C. Pipeline.  
- [ ] D. Dataflows Gen2.

**Jawaban benar: B**

**Explanation:** The COPY statement with Shared Access Signature efficiently ingests batch data from Azure Blob Storage into a warehouse due to its direct and secure data transfer capabilities. In contrast, a Data Factory pipeline requires manual configuration, making it less efficient. Dataflows Gen2 focus on data preparation and transformation, which does not align with the task of batch data ingestion. Azure Synapse Analytics is not designed for efficient batch data ingestion using Microsoft Fabric tools.

## Question 44

You have a Fabric workspace that ingests 5 TB of sales and customer data daily. The ingestion process performs large scans and aggregations to build fact and dimension tables. The curated model is queried concurrently by hundreds of Microsoft Power BI users.

You need a data store that supports large-scale batch ingestion, high-concurrency analytics, and T-SQL transformations including stored procedures.

Which data store should you use?

*(Select only one answer.)*

- [x] A. data warehouse  
- [ ] B. eventhouse  
- [ ] C. lakehouse  
- [ ] D. SQL database

**Jawaban benar: A**

**Explanation:** A Fabric data warehouse is designed for large-scale analytical workloads with high concurrency and supports T-SQL features such as stored procedures and complex transformations. It is optimized for structured data and star-schema workloads queried by many Power BI users. An eventhouse is optimized for real-time analytics and KQL-based workloads. A lakehouse supports large-scale analytics but primarily uses Apache Spark and SQL endpoints rather than full T-SQL stored procedure capabilities. A SQL database is designed for operational workloads rather than large-scale analytical processing.

> **Objective:** 2.2 Ingest and transform batch data **Skills tested:** Choose an appropriate data store  
> 

> - [Decision tree for analytical store selection in Microsoft Fabric](https://learn.microsoft.com/en-us/azure/architecture/data-guide/technology-choices/fabric-analytical-data-stores#decision-tree-for-analytical-store-selection-in-microsoft-fabric)  
> - [Microsoft Fabric decision guide: Choose between Warehouse and Lakehouse](https://learn.microsoft.com/fabric/fundamentals/decision-guide-lakehouse-warehouse)

## Question 45

Your organization uses Microsoft Fabric to process real-time data from IoT devices.

You need to implement a solution for ingesting and transforming streaming data without writing code.

What should you do?

*(Select only one answer.)*

- [ ] A. Use Azure Event Hubs to ingest and transform the data.  
- [ ] B. Use Azure Stream Analytics to process the data.  
- [ ] C. Use Microsoft Spark Structured Streaming with PySpark scripts.  
- [x] D. Use the eventstreams feature in Microsoft Fabric with enhanced capabilities.

**Jawaban benar: D**

**Explanation:** Using the eventstreams feature in Microsoft Fabric with enhanced capabilities enabled is the correct choice because it provides a no-code solution for ingesting and transforming streaming data, meeting the requirements of the scenario. Using Azure Stream Analytics requires setting up queries, which does not satisfy the no-code requirement. Using Azure Event Hubs requires coding for data transformation, making it unsuitable for the no-code requirement. Using Microsoft Spark Structured Streaming with PySpark scripts also involves coding, making it unsuitable for the no-code requirement.

## Question 46

Your organization uses Microsoft Fabric to process real-time IoT data monitoring environmental conditions. The data includes temperature and humidity readings streamed into a Fabric KQL database.

You need to ensure efficient data ingestion and near real-time querying for reporting.

What should you do?

*(Select only one answer.)*

- [x] A. Implement Spark Structured Streaming to write data to Delta table.  
- [ ] B. Store data in Azure Blob Storage and load periodically into KQL database.  
- [ ] C. Use Azure Data Explorer for data storage and direct querying. ❌  
- [ ] D. Use Azure Stream Analytics for real-time data processing and querying.

**Jawaban benar: A**

**Explanation:** Implementing Spark Structured Streaming to write data to a Delta table is effective because it supports efficient ingestion and near real-time querying of streaming data, aligning with the scenario's requirements. Using Azure Stream Analytics for real-time data processing and querying is not suitable as it does not integrate with Microsoft Fabric's KQL database. Storing data in Azure Blob Storage and loading it periodically fails to meet the real-time processing needs. Using Azure Data Explorer for data storage and direct querying is unsuitable as it is not directly integrated with Microsoft Fabric's KQL database.

## Question 47

Your company is using Microsoft Fabric to manage and analyze large volumes of streaming data from various sources.

You need to implement a solution that filters out invalid data and adds calculated fields before storing it in a lakehouse.

Which three actions should you perform? Each correct answer presents part of the solution.

*(Select all answers that apply.)*

- [x] A. Add calculated columns using Spark SQL expressions.  
- [x] B. Filter out rows with NULL values in critical columns.  
- [ ] C. Use a CSV file for batch processing of the data.  
- [ ] D. Use batch processing for data transformations.  
- [x] E. Use Spark Structured Streaming to read the data stream.

**Jawaban benar: A, B, E**

**Explanation:** Using Microsoft Spark Structured Streaming to read the data stream into a DataFrame is the first step in processing and transforming the data. Filtering out rows with NULL values ensures that only valid data is processed and stored, improving data quality. Adding calculated columns enriches the data stream with additional information, which can be useful for downstream analytics. Using a CSV file for batch processing does not meet the requirement for real-time processing and transformation. Batch processing frameworks are not suitable for real-time data transformations as they do not support continuous data flow.

## Question 48

Your organization is implementing a real-time analytics solution using Microsoft Fabric to process streaming data from IoT devices.

You need to configure a job to ingest streaming data into a table for near real-time querying.

Which three actions should you perform? Each correct answer presents part of the solution.

*(Select all answers that apply.)*

- [x] A. Create a Spark Job Definition with a Python script for Structured Streaming.  
- [x] B. Set the checkpoint location in the streaming job.  
- [ ] C. Store data in a JSON file for later analysis.  
- [ ] D. Use batch processing to ingest data into the lakehouse.  
- [x] E. Use Delta table as a sink for streaming data.

**Jawaban benar: A, B, E**

**Explanation:** Creating a Microsoft Spark Job Definition with a Python script using Microsoft Spark Structured Streaming is essential for processing streaming data and writing it to a Microsoft Delta table. Using the Microsoft Delta table as a sink allows the streaming data to be stored in a structured format, enabling efficient querying and analysis. Setting the checkpoint location is crucial for maintaining the state of the stream processing and ensuring fault tolerance. Batch processing is not suitable for real-time data ingestion as it does not support continuous data flow. Storing data in a JSON file does not support real-time querying and lacks the transactional capabilities of a Microsoft Delta table.

## Question 49

You have a Fabric eventhouse that contains a KQL database. The database stores telemetry in a table named RawTelemetry. The table contains the following columns:

- TimeGenerated (datetime)  
- Message (string)  
- AdditionalContext (dynamic), which contains JSON values of Level (int) and DeviceId (string)

You need to return rows from the last five minutes for DeviceID \= "device1". The result must include only TimeGenerated, Message, Level, and DeviceId.

Which KQL query should you run?

*(Select only one answer.)*

- [ ] A. RawTelemetry \| summarize count() by DeviceId \| where TimeGenerated \> ago(5m) and DeviceId \== "device1" \| project TimeGenerated, Message, Level, DeviceId  
- [x] B. RawTelemetry \| where TimeGenerated \> ago(5m) \| extend Level \= toint(AdditionalContext.Level), DeviceId \= tostring(AdditionalContext.DeviceID) \| where DeviceId \== "device1" \| project TimeGenerated, Message, Level, DeviceId  
- [ ] C. RawTelemetry \| where TimeGenerated \> ago(5m) \| project TimeGenerated, Message \| extend Level \= toint(AdditionalContext.Level), DeviceId \= tostring(AdditionalContext.DeviceID) \| where DeviceId \== "device1"  
- [ ] D. RawTelemetry \| where TimeGenerated between (ago(5m) .. now()) \| extend Level \= toint(AdditionalContext.Level), DeviceId \= tostring(AdditionalContext.DeviceID) \| project TimeGenerated, Message, Level, DeviceId \| where DeviceId \== "device1" \| count

**Jawaban benar: B**

**Explanation:** The correct query filters rows from the last five minutes, extracts the Level and DeviceId values from the dynamic AdditionalContext column, filters for the specified device, and returns only the required columns. The summarize query aggregates results and does not return the required fields. Projecting before extracting values removes the AdditionalContext column needed to compute Level and DeviceId. The final query returns an aggregate count instead of the required rows.

> **Objective:** 2.3 Ingest and transform streaming data **Skills tested:** Process data by using KQL  
> 

> - [Store and query real-time data](https://learn.microsoft.com/en-us/training/modules/get-started-kusto-fabric/4-write-queries-kusto-query-language)  
> - [Special considerations](https://learn.microsoft.com/azure/azure-monitor/data-collection/data-collection-transformations-kql#special-considerations)  
> - [Understand the basic structure of a Kusto query](https://learn.microsoft.com/en-us/training/modules/write-first-query-kusto-query-language/2-understand-basic-structure-kusto-query-language)  
> - [Real-Time Intelligence tutorial part 5: Query streaming data using KQL](https://learn.microsoft.com/fabric/real-time-intelligence/tutorial-5-query-data)