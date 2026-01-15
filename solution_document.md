# Northstar Sales Proposal Agent - Solution Overview

## 1. Executive Summary
The Northstar Sales Agent is a Microsoft 365 Copilot extension designed to automate the proposal generation lifecycle. By orchestrating data across Dynamics 365 (CRM), Outlook, and SharePoint, it reduces proposal drafting time from hours to minutes while ensuring brand consistency and legal compliance.

## 2. Problem Framing
Sales teams currently face:
- **Context Switching**: Manually searching emails and CRM for requirements.
- **Repetitive Drudgery**: Copy-pasting boilerplate content into proposals.
- **Consistency Issues**: Using outdated pricing or messaging.

## 3. The Agentic Solution
Unlike a simple proactive prompt, this Agent:
- **Maintains State**: Remembers the "Project Falcon" context across Outlook and Word.
- **Reasons**: Decides *which* template to use based on deal size ($1.2M -> Enterprise Template).
- **Acts**: Physically generates the document and streams content, rather than just suggesting text.

## 4. Architecture Strategy
- **Frontend**: Adaptive Cards in Outlook/Teams + Copilot Sidecar (React/Next.js).
- **Backend Orchestrator**: 
    - **Semantic Index**: Vector search over SharePoint (Past Proposals).
    - **Graph API**: To fetch CRM opportunities and Emails. 
    - **LLM Chain**: Steps for Plan -> Draft -> Refine.

## 5. Security & Governance
- **Identity**: Runs as the user (Delegated Permissions). Can only see what the user sees.
- **Boundaries**: "Human-in-the-loop" required for final document generation and sending.
- **Data**: No training on customer data. All inference is within the M365 trust boundary.

## 6. Future Extensibility
- **Negotiation**: Agent can parse redlines from returned documents.
- **Approval**: Auto-trigger Power Automate flows for discount approvals.
