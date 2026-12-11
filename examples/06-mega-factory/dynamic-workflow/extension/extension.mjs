// Copilot extension entry point. Registers the factory-inspection dynamic workflow.
import { defineWorkflow, joinSession } from "@microsoft/copilot-sdk/extension";
import { meta, run } from "./workflow.mjs";

const factoryInspection = defineWorkflow({ meta, run });

await joinSession({ workflows: [factoryInspection] });
