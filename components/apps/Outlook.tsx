"use client"

import React, { useState } from "react"
import { Mail, Search, Paperclip, Star, MoreHorizontal, Reply, ReplyAll, Forward, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/Toast"

export function OutlookView({ onOpenCopilot }: { onOpenCopilot: () => void }) {
    const { showToast } = useToast()
    const [activeId, setActiveId] = useState("1")

    const handleSearch = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            showToast("Searching emails...", "info")
        }
    }

    const handleReply = () => showToast("Opened reply draft", "info")

    return (
        <div className="flex h-full bg-white text-sm">
            {/* Sidebar - Email List */}
            <div className="w-[300px] border-r border-gray-200 flex flex-col">
                <div className="p-3 border-b border-gray-100">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search"
                            onKeyDown={handleSearch}
                            className="w-full pl-9 pr-3 py-2 bg-gray-100 rounded-md border-none focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <EmailItem
                        id="1"
                        sender="Claire (Acme Corp)"
                        subject="RFP: Project Falcon Proposal"
                        preview="Hi team, we are excited to invite Northstar..."
                        time="10:42 AM"
                        active={activeId === "1"}
                        onClick={() => setActiveId("1")}
                    />
                    <EmailItem
                        id="2"
                        sender="Internal: Sales Ops"
                        subject="Q1 Pipeline Review"
                        preview="Please update your opportunities by Friday..."
                        time="Yesterday"
                        active={activeId === "2"}
                        onClick={() => {
                            setActiveId("2")
                            showToast("Previewing email: Q1 Pipeline Review", "info")
                        }}
                    />
                    <EmailItem
                        id="3"
                        sender="Microsoft Viva"
                        subject="Your daily briefing"
                        preview="You have 3 meetings today..."
                        time="Yesterday"
                        active={activeId === "3"}
                        onClick={() => {
                            setActiveId("3")
                            showToast("Previewing email: Daily Briefing", "info")
                        }}
                    />
                </div>
            </div>

            {/* Main Content - Reading Pane */}
            <div className="flex-1 flex flex-col">
                {activeId === "1" ? (
                    <>
                        {/* Email Header */}
                        <div className="p-6 pb-4 border-b border-gray-100">
                            <h1 className="text-xl font-semibold text-gray-900 mb-4">RFP: Project Falcon Proposal</h1>
                            <div className="flex items-start justify-between">
                                <div className="flex gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-base">
                                        C
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-900">Claire Johnson &lt;claire@acmecorp.com&gt;</div>
                                        <div className="text-gray-500 text-xs">To: You; Sarah Smith</div>
                                    </div>
                                </div>
                                <div className="flex gap-2 text-gray-400">
                                    <Reply className="w-4 h-4 hover:text-gray-600 cursor-pointer" onClick={handleReply} />
                                    <ReplyAll className="w-4 h-4 hover:text-gray-600 cursor-pointer" onClick={handleReply} />
                                    <Forward className="w-4 h-4 hover:text-gray-600 cursor-pointer" onClick={handleReply} />
                                    <MoreHorizontal className="w-4 h-4 hover:text-gray-600 cursor-pointer" />
                                </div>
                            </div>
                        </div>

                        {/* Email Body */}
                        <div className="flex-1 p-6 overflow-y-auto font-sans text-gray-800 leading-relaxed space-y-4">
                            <p>Hi team,</p>
                            <p>We are excited to invite Northstar Enterprises to submit a proposal for <strong>Project Falcon</strong>. We are looking for a comprehensive solution to modernize our logistics infrastructure.</p>
                            <p><strong>Key Requirements:</strong></p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Cloud-native architecture</li>
                                <li>Real-time fleet tracking</li>
                                <li>Integration with our existing ERP (SAP)</li>
                                <li>Timeline: Q3 launch</li>
                            </ul>
                            <p>Please send over a preliminary proposal and pricing estimate by next Tuesday.</p>
                            <p>Best,<br />Claire</p>

                            <div className="mt-8 pt-4 border-t border-gray-100">
                                <div className="flex gap-2">
                                    <button
                                        onClick={onOpenCopilot}
                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-md hover:shadow-lg transition-all text-xs font-semibold"
                                    >
                                        <Sparkles className="w-3 h-3" />
                                        Draft with Copilot
                                    </button>
                                    <button onClick={handleReply} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-all text-xs font-medium">
                                        Reply
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                        <Mail className="w-16 h-16 mb-4 opacity-20" />
                        <p>Select an email to read</p>
                    </div>
                )}
            </div>
        </div>
    )
}

function EmailItem({ id, sender, subject, preview, time, active, onClick }: any) {
    return (
        <div onClick={onClick} className={cn("p-4 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors", active && "bg-blue-50/50 border-l-4 border-l-blue-600")}>
            <div className="flex justify-between mb-1">
                <span className={cn("font-semibold truncate pr-2", active ? "text-gray-900" : "text-gray-700")}>{sender}</span>
                <span className="text-xs text-gray-400 shrink-0">{time}</span>
            </div>
            <div className="text-xs font-medium text-gray-800 truncate mb-1">{subject}</div>
            <div className="text-xs text-gray-500 truncate">{preview}</div>
        </div>
    )
}
