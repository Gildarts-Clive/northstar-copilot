"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CopilotSidebar, Message } from "@/components/copilot/CopilotSidebar"
import { OutlookView } from "@/components/apps/Outlook"
import { CRMView } from "@/components/apps/CRM"
import { WordView } from "@/components/apps/Word"
import { LayoutGrid, Mail, FileText, Users, Database, Globe } from "lucide-react"

type ViewState = 'outlook' | 'crm' | 'word' | 'teams'

import { ToastProvider, useToast } from "@/components/ui/Toast"

function AgentPageContent() {
  const [currentView, setCurrentView] = useState<ViewState>('outlook')
  const [isThinking, setIsThinking] = useState(false)
  const { showToast } = useToast()

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'agent',
      content: 'Good morning! I noticed an important RFP from Acme Corp has just arrived. I can help you prepare a response.'
    }
  ])
  const [docContent, setDocContent] = useState("")
  const [isGeneratingDoc, setIsGeneratingDoc] = useState(false)

  // Simulation Step Tracker
  const [simStep, setSimStep] = useState(0)

  const handleSendMessage = async (text: string) => {
    // Add user message
    const newMsg: Message = { id: Date.now().toString(), role: 'user', content: text }
    setMessages(prev => [...prev, newMsg])

    // Simulate Agent Delay & Logic
    setIsThinking(true)

    // Simple narrative state machine based on text input or step
    setTimeout(() => {
      handleAgentResponse(text)
    }, 1500)
  }

  const handleAgentResponse = (userText: string) => {
    setIsThinking(false)
    const text = userText.toLowerCase()

    // Step 1: User agrees to start (from Outlook)
    if (simStep === 0 && (text.includes("draft") || text.includes("yes") || text.includes("start"))) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'agent',
        content: "I'll start by gathering context. I'm checking the CRM for 'Project Falcon' details and analyzing previous emails with Claire to match our solution capabilities.",
        type: 'text'
      }])

      // Auto-navigate to CRM to show "research"
      setTimeout(() => {
        setCurrentView('crm')
        showToast("Agent navigating to CRM Context...", "info")
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: Date.now().toString(),
            role: 'agent',
            content: "I've found the opportunity details. It's a $1.2M pipeline deal for Logistics Modernization. I'll structure the proposal with our 'Enterprise Scale' template.",
            type: 'plan',
            metadata: {
              steps: [
                "Executive Summary (aligned to Annual Report goals)",
                "Solution Architecture (Cloud-native logistics)",
                "Pricing (Enterprise Tier)",
                "Case Studies (Manufacturing sector)"
              ]
            }
          }])
          setSimStep(1)
        }, 2000)
      }, 1500)
    }
    // Step 2: User confirms plan
    else if (simStep === 1) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'agent',
        content: "Understood. I'm generating the first draft in Word now."
      }])

      setTimeout(() => {
        setCurrentView('word')
        showToast("Agent created new Proposal Draft", "success")
        setIsGeneratingDoc(true)
        // Stream content simulation
        streamDocContent()
        setSimStep(2)
      }, 1000)
    }
    // Step 3: User modifications
    else if (simStep === 2) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'agent',
        content: "Good point. I'll add the 'Global Logistics' case study and update the pricing table to include the volume discount."
      }])
      setIsGeneratingDoc(true)
      setTimeout(() => {
        setDocContent(prev => prev + "\n\n## Relevant Case Studies\n\n**Global Logistics Inc.**\nNorthstar helped Global Logistics reduce fleet downtime by 40% using our Predictive Maintenance suite...\n")
        setIsGeneratingDoc(false)
        showToast("Draft updated with new content", "success")
        setSimStep(3)
      }, 2000)
    }
    else {
      // Fallback
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'agent',
        content: "I can help you with that. Just let me know if you want to update the draft or check other records."
      }])
    }
  }

  const streamDocContent = () => {
    const fullText = `PROPOSAL FOR ACME CORP\nPROJECT FALCON\n\n1. EXECUTIVE SUMMARY\nAcme Corp is seeking to modernize its logistics infrastructure to support Q3 expansion goals. Northstar Enterprises proposes a cloud-native solution...\n\n2. PROPOSED SOLUTION\n- Real-time Fleet Tracking\n- SAP ERP Integration\n- Predictive Analytics Module\n\n3. INVESTMENT\nTotal First Year Investment: $1.2M\nIncludes: Implementation, Licenses, and 24/7 Support.`

    let cursor = 0
    const interval = setInterval(() => {
      if (cursor > fullText.length) {
        clearInterval(interval)
        setIsGeneratingDoc(false)
        return
      }
      setDocContent(fullText.substring(0, cursor))
      cursor += 5
    }, 50)
  }

  // Handle "Draft with Copilot" button from Outlook
  const onOutlookDraft = () => {
    handleSendMessage("Yes, please draft a proposal for this.")
  }

  const handleNavClick = (view: ViewState) => {
    if (view === 'teams') {
      showToast("Microsoft Teams view is not available in this demo", "error")
      return
    }
    setCurrentView(view)
  }

  return (
    <div className="flex h-screen w-screen bg-gray-100 overflow-hidden font-sans text-gray-900">
      {/* App Sidebar (M365 Style) */}
      <div className="w-16 bg-[#1a1a1a] flex flex-col items-center py-4 gap-6 shrink-0 z-50">
        <div className="grid grid-cols-3 gap-0.5 mb-4 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => showToast("App Launcher clicked", "info")}>
          {[...Array(9)].map((_, i) => <div key={i} className="w-1 h-1 bg-white rounded-full" />)}
        </div>
        <NavIcon icon={<Mail />} active={currentView === 'outlook'} onClick={() => handleNavClick('outlook')} />
        <NavIcon icon={<Database />} active={currentView === 'crm'} onClick={() => handleNavClick('crm')} />
        <NavIcon icon={<FileText />} active={currentView === 'word'} onClick={() => handleNavClick('word')} />
        <NavIcon icon={<Users />} active={currentView === 'teams'} onClick={() => handleNavClick('teams')} />
      </div>

      {/* Main App Area */}
      <div className="flex-1 flex relative">
        {/* The "App" View */}
        <div className="flex-1 relative overflow-hidden bg-white">
          <AnimatePresence mode="wait">
            {currentView === 'outlook' && (
              <motion.div key="outlook" className="h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <OutlookView onOpenCopilot={onOutlookDraft} />
              </motion.div>
            )}
            {currentView === 'crm' && (
              <motion.div key="crm" className="h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <CRMView />
              </motion.div>
            )}
            {currentView === 'word' && (
              <motion.div key="word" className="h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <WordView content={docContent} isGenerating={isGeneratingDoc} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Copilot Sidebar (Persistent) */}
        <CopilotSidebar
          messages={messages}
          isThinking={isThinking}
          onSendMessage={handleSendMessage}
          className="border-l border-gray-200"
        />
      </div>
    </div>
  )
}

export default function AgentPage() {
  return (
    <ToastProvider>
      <AgentPageContent />
    </ToastProvider>
  )
}

function NavIcon({ icon, active, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`p-3 rounded-lg transition-all ${active ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}
    >
      {React.cloneElement(icon, { size: 20 })}
    </button>
  )
}
