"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline, Image as ImageIcon, Share2, Printer, Download } from "lucide-react"
import { useToast } from "@/components/ui/Toast"

interface WordViewProps {
    content?: string
    isGenerating?: boolean
}

export function WordView({ content = "", isGenerating = false }: WordViewProps) {
    const { showToast } = useToast()

    // Formatting States
    const [isBold, setIsBold] = useState(false)
    const [isItalic, setIsItalic] = useState(false)
    const [isUnderline, setIsUnderline] = useState(false)
    const [align, setAlign] = useState<'left' | 'center' | 'right'>('left')

    // Dialog/Sharing States
    const [isSharing, setIsSharing] = useState(false)

    const handleFormat = (type: string) => {
        if (type === 'bold') {
            setIsBold(!isBold)
            showToast(!isBold ? "Bold formatting applied" : "Bold formatting removed", "info")
        }
        if (type === 'italic') {
            setIsItalic(!isItalic)
            showToast(!isItalic ? "Italic formatting applied" : "Italic formatting removed", "info")
        }
        if (type === 'underline') {
            setIsUnderline(!isUnderline)
            showToast(!isUnderline ? "Underline formatting applied" : "Underline formatting removed", "info")
        }
    }

    const handleShare = () => {
        setIsSharing(true)
        showToast("Generating sharing link...", "info")
        setTimeout(() => {
            setIsSharing(false)
            showToast("Document shared with 'Project Falcon' team", "success")
        }, 1500)
    }

    return (
        <div className="flex flex-col h-full bg-[#f3f2f1]">
            {/* Ribbon / Toolbar */}
            <div className="bg-white px-4 py-2 flex items-center gap-4 shadow-sm z-10">
                <div className="w-8 h-8 bg-[#2b579a] rounded flex items-center justify-center text-white font-bold text-lg">W</div>
                <div className="h-6 w-px bg-gray-300 mx-2" />

                {/* Formatting Group */}
                <div className="flex gap-1">
                    <ToolbarBtn
                        icon={<Bold className="w-4 h-4" />}
                        active={isBold}
                        onClick={() => handleFormat('bold')}
                        tooltip="Bold (Ctrl+B)"
                    />
                    <ToolbarBtn
                        icon={<Italic className="w-4 h-4" />}
                        active={isItalic}
                        onClick={() => handleFormat('italic')}
                        tooltip="Italic (Ctrl+I)"
                    />
                    <ToolbarBtn
                        icon={<Underline className="w-4 h-4" />}
                        active={isUnderline}
                        onClick={() => handleFormat('underline')}
                        tooltip="Underline (Ctrl+U)"
                    />
                </div>

                <div className="h-6 w-px bg-gray-300 mx-2" />

                {/* Alignment Group */}
                <div className="flex gap-1">
                    <ToolbarBtn
                        icon={<AlignLeft className="w-4 h-4" />}
                        active={align === 'left'}
                        onClick={() => { setAlign('left'); showToast("Align Left", "info") }}
                    />
                    <ToolbarBtn
                        icon={<AlignCenter className="w-4 h-4" />}
                        active={align === 'center'}
                        onClick={() => { setAlign('center'); showToast("Align Center", "info") }}
                    />
                </div>

                <div className="h-6 w-px bg-gray-300 mx-2" />

                {/* Insert Group */}
                <div className="flex gap-1">
                    <ToolbarBtn
                        icon={<ImageIcon className="w-4 h-4" />}
                        onClick={() => showToast("Opening Image Library...", "info")}
                        tooltip="Insert Image"
                    />
                </div>

                <div className="ml-auto flex gap-2">
                    <button
                        onClick={handleShare}
                        disabled={isSharing}
                        className={cn(
                            "flex items-center gap-2 px-3 py-1.5 bg-[#2b579a] text-white rounded-md text-sm transition-all shadow-sm",
                            isSharing ? "opacity-70 cursor-wait" : "hover:bg-[#204073]"
                        )}
                    >
                        <Share2 className={cn("w-4 h-4", isSharing && "animate-spin")} />
                        {isSharing ? "Sharing..." : "Share"}
                    </button>
                </div>
            </div>

            {/* Document Area */}
            <div className="flex-1 overflow-y-auto p-8 flex justify-center">
                <motion.div
                    className="w-[816px] min-h-[1056px] bg-white shadow-lg p-16 text-gray-800 leading-relaxed font-serif relative transition-all duration-300"
                    layout
                >
                    {content ? (
                        <div className="space-y-6">
                            {/* Simulated Document Header */}
                            <div className="text-right border-b pb-4 mb-8">
                                <img src="https://ui-avatars.com/api/?name=Northstar+Enterprises&background=0D8ABC&color=fff" alt="Logo" className="w-12 h-12 ml-auto mb-2 rounded" />
                                <h2 className="text-2xl font-bold text-gray-900">Northstar Enterprises</h2>
                                <p className="text-sm text-gray-500">123 Innovation Drive, Tech City, CA</p>
                            </div>

                            {/* Content Rendering w/ Styles */}
                            <div className={cn(
                                "prose prose-slate max-w-none transition-all",
                                isBold && "font-bold", // Applying styles globally for demo purposes or we could apply to specific blocks if we tracked selection
                                isItalic && "italic",
                                align === 'center' ? "text-center" : align === 'right' ? "text-right" : "text-left"
                            )}>
                                {content.split('\n').map((line, i) => {
                                    if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold text-gray-900 mb-4">{line.replace('# ', '')}</h1>
                                    if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-semibold text-indigo-700 mt-6 mb-2 border-b border-gray-200 pb-1">{line.replace('## ', '')}</h2>
                                    if (line.startsWith('- ')) return <li key={i} className="list-disc ml-5 text-gray-700">{line.replace('- ', '')}</li>
                                    if (line.startsWith('**')) return <p key={i} className="font-semibold text-gray-800">{line.replace(/\*\*/g, '')}</p>
                                    return <p key={i} className="text-gray-700 leading-relaxed min-h-[1.5em]">{line}</p>
                                })}
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-[500px] text-gray-300">
                            <span className="text-6xl mb-4">✍️</span>
                            <p className="italic">Start writing or ask Copilot to draft a proposal...</p>
                        </div>
                    )}

                    {/* Generating Cursor */}
                    {isGenerating && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute bottom-16 left-16 flex items-center gap-2 p-2 bg-white/80 backdrop-blur border border-indigo-100 rounded-lg shadow-xl"
                        >
                            <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" />
                            <span className="text-xs font-medium text-indigo-600">Copilot is writing...</span>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </div>
    )
}

function ToolbarBtn({ icon, onClick, active = false, tooltip }: { icon: React.ReactNode, onClick?: () => void, active?: boolean, tooltip?: string }) {
    return (
        <div className="relative group">
            <button
                onClick={onClick}
                className={cn(
                    "p-1.5 rounded transition-all duration-200",
                    active ? "bg-indigo-100 text-indigo-700 shadow-inner" : "hover:bg-gray-100 text-gray-600"
                )}
            >
                {icon}
            </button>
            {/* Simple Tooltip */}
            {tooltip && (
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                    {tooltip}
                </div>
            )}
        </div>
    )
}
