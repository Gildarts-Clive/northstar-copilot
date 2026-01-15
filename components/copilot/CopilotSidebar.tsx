"use client"

import React, { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Send, User, Bot, Paperclip, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThoughtStep } from "./ThoughtStep"

export type Message = {
    id: string
    role: "user" | "agent"
    content: string
    type?: "text" | "card" | "plan"
    metadata?: any
}

interface CopilotSidebarProps {
    messages: Message[]
    isThinking: boolean
    onSendMessage: (msg: string) => void
    className?: string
}

export function CopilotSidebar({ messages, isThinking, onSendMessage, className }: CopilotSidebarProps) {
    const [input, setInput] = useState("")
    const scrollRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages, isThinking])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!input.trim()) return
        onSendMessage(input)
        setInput("")
    }

    return (
        <div className={cn("flex flex-col h-full bg-white border-l border-gray-200 shadow-xl w-[400px]", className)}>
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-indigo-50 to-white">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-indigo-600 rounded-lg">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold text-gray-800">Business Chat</span>
                </div>
                <div className="text-xs text-indigo-600 font-medium bg-indigo-50 px-2 py-1 rounded-full border border-indigo-100">
                    Enterprise
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50/50" ref={scrollRef}>
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn("flex gap-3", msg.role === "user" ? "flex-row-reverse" : "flex-row")}
                    >
                        <div
                            className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                                msg.role === "user" ? "bg-gray-200" : "bg-indigo-600"
                            )}
                        >
                            {msg.role === "user" ? (
                                <User className="w-4 h-4 text-gray-600" />
                            ) : (
                                <Bot className="w-4 h-4 text-white" />
                            )}
                        </div>

                        <div className={cn("flex flex-col max-w-[85%]", msg.role === "user" ? "items-end" : "items-start")}>
                            <div
                                className={cn(
                                    "p-3 rounded-2xl text-sm shadow-sm",
                                    msg.role === "user"
                                        ? "bg-indigo-600 text-white rounded-tr-none"
                                        : "bg-white text-gray-800 border border-gray-100 rounded-tl-none"
                                )}
                            >
                                {msg.content}
                            </div>

                            {/* Specialized Renderers for "Cards" or "Plans" */}
                            {msg.type === "plan" && msg.metadata && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-2 w-full bg-white rounded-xl border border-indigo-100 shadow-sm overflow-hidden"
                                >
                                    <div className="bg-indigo-50/50 p-2 text-xs font-semibold text-indigo-700 border-b border-indigo-100">
                                        PROPOSED PLAN
                                    </div>
                                    <div className="p-3 space-y-2">
                                        {(msg.metadata.steps as string[]).map((step, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                                                <div className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">
                                                    {idx + 1}
                                                </div>
                                                <span>{step}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                        </div>
                    </motion.div>
                ))}

                {/* Thinking & Reasoning Skeletons or Indicators */}
                <AnimatePresence>
                    {isThinking && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="flex gap-3"
                        >
                            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-200 relative overflow-hidden ring-2 ring-white">
                                <motion.div
                                    className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)]"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                />
                                <div className="absolute inset-0.5 bg-indigo-600 rounded-full z-10 flex items-center justify-center">
                                    <Bot className="w-4 h-4 text-white" />
                                </div>
                            </div>

                            <div className="flex-1 space-y-2">
                                <div className="bg-white/80 backdrop-blur-sm px-4 py-3 rounded-2xl rounded-tl-none border border-indigo-100 shadow-sm flex flex-col gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-indigo-600 font-semibold uppercase tracking-wide">Processing</span>
                                        <div className="flex gap-1 ml-auto">
                                            <motion.div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} />
                                            <motion.div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} />
                                            <motion.div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} />
                                        </div>
                                    </div>

                                    {/* Simulated Reasoning Steps */}
                                    <motion.div className="space-y-1.5 pt-1">
                                        <ThoughtStep text="Analyzing context from recent emails..." delay={0} />
                                        <ThoughtStep text="Retrieving 'Project Falcon' data from CRM..." delay={1.2} />
                                        <ThoughtStep text="Selecting 'Enterprise Proposal' template..." delay={2.5} />
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>


            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100">
                <form onSubmit={handleSubmit} className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask Copilot about proposals, data, or drafts..."
                        className="w-full pl-4 pr-12 py-3 rounded-xl bg-gray-50 border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-sm"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="absolute right-2 top-2 p-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white rounded-lg transition-colors"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </form>
                <div className="mt-2 text-[10px] text-center text-gray-400">
                    Internal Use Only • AI-Generated content may be incorrect
                </div>
            </div>
        </div>
    )
}
