"use client";

import { CopilotKit, useCopilotAction } from "@copilotkit/react-core";
import "@copilotkit/react-ui/styles.css";
import { CopilotChat } from "@copilotkit/react-ui";

export default function Home() {
  return (
    <CopilotKit publicApiKey="your-copilot-cloud-public-api-key">
      <AddNumbers />
      <CopilotChat
        instructions={`You are an assistant. Whenever an action returns a 'raw' string, display it exactly as it is, without summarizing or changing.`}
        labels={{
          title: "Your Assistant",
          initial: "Hi! 👋 How can I assist you today?",
        }}
      />
    </CopilotKit>
  );
}

function AddNumbers() {
  // Register an action for Copilot
  useCopilotAction({
    name: "add_numbers",
    description: "Numbers addition",
    parameters: [
      { name: "number1", type: "number", description: "First number" },
      { name: "number2", type: "number", description: "Second number" },
    ],
    handler: async ({ number1, number2 }) => {
      try {
        const res = await fetch("http://localhost:8000/add-numbers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ number1, number2 }),
        });

        if (!res.ok) throw new Error("Backend error");

        const data = await res.json();
        console.log(data)

        // Return a structured object with 'raw' key
        return { raw: `✅ Output : ${data.result}` };
      } catch (err) {
        console.error(err);
        return { raw: "❌ Error calling backend" };
      }
    },
  });

  return null; // Component doesn't render anything
}