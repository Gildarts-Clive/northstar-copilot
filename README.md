# Northstar Sales Proposal Agent 🤖✨

![Project Status](https://img.shields.io/badge/Status-Prototype-blue)
![Tech Stack](https://img.shields.io/badge/Stack-Next.js_15_|_Tailwind_v4_|_Framer_Motion-black)

> A "vibe-coded", high-fidelity prototype demonstrating the future of Agentic AI within Microsoft 365 Copilot.

## 🌟 Overview

The **Northstar Sales Proposal Agent** is a concept application that reimagines how enterprise sales teams interact with AI. Instead of a simple chatbot, this project simulates an **Agentic Workflow** where the AI actively orchestrates tasks across multiple applications—gathering context from CRM, analyzing emails in Outlook, and autonomously drafting complex proposals in Word.

This project was built to demonstrate:
- **Agentic Behavior**: Proactive reasoning, planning, and tool execution.
- **Cross-App Orchestration**: Seamless context switching between Outlook, CRM, and Word.
- **"Vibe-Coded" UX**: A premium, glassmorphic interface with fluid animations that build user trust.

## 🚀 Features

- **🧠 Transparent Reasoning**: Visual "Thought Chains" show the agent's internal logic (e.g., "Analyzing CRM data...", "Selecting Enterprise Template").
- **🔄 Multi-App Simulation**:
  - **Outlook**: Interactive email triage and trigger points.
  - **CRM**: Dashboard with interactive metric cards (Click-to-drill-down).
  - **Word**: Real-time document streaming with rich formatting generation.
- **✨ Visual Polish**:
  - Glassmorphic sidebars and overlays.
  - Fluid layout transitions using `framer-motion`.
  - Responsive, interactive toolbar buttons.
  - "Breathing" agent states to indicate processing.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript

## 📸 Screenshots

*(Add your screenshots here)*

| Outlook Context | Reasoning Chain | CRM Drill-down |
|:---:|:---:|:---:|
| Agent detects RFP in Outlook | Visualizing decision steps | Gathering deal context |

## 🏃‍♂️ Getting Started

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/northstar-agent.git
    cd northstar-agent
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open the app**
    Navigate to `http://localhost:3000` (or `http://localhost:3001` if 3000 is taken).

## 🎮 The Scenario ("Project Falcon")

To see the agent in action, follow this script:

1.  **Inbound Demand**: You start in **Outlook**. An email from "Claire at Acme Corp" arrives requesting a proposal.
2.  **Trigger**: Click the **"Draft with Copilot"** button.
3.  **Reasoning**: Watch the Agent sidebar. It will:
    - Analyze the email intent.
    - navigate to **CRM** to check the "Project Falcon" opportunity value ($1.2M).
    - Select the "Enterprise Scale" template based on the deal size.
4.  **Drafting**: The Agent automatically switches to **Word** and streams the proposal text.
5.  **Refinement**: (Simulated) actively format the document using the toolbar buttons.

## 📂 Project Structure

```
├── app/                  # Next.js App Router
├── components/
│   ├── apps/             # Simulated App Views (Outlook, CRM, Word)
│   ├── copilot/          # The Agent Interface & Sidebar
│   └── ui/               # Shared UI components (Toast, etc.)
├── lib/                  # Utilities (Tailwind merge)
└── public/               # Static assets
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

*Built with ❤️ by Ambar Kumar*
