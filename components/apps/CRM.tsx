"use client"

import React from "react"
import { Building, DollarSign, Calendar, Users, Activity } from "lucide-react"
import { useToast } from "@/components/ui/Toast"

export function CRMView() {
    const { showToast } = useToast()

    return (
        <div className="flex flex-col h-full bg-gray-50 text-sm">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-600 rounded-lg">
                        <Building className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h1 className="font-bold text-gray-900 text-lg">Acme Corp</h1>
                        <div className="text-gray-500 text-xs uppercase tracking-wider font-semibold">Strategic Account • Manufacturing</div>
                    </div>
                </div>
                <div className="flex gap-4 text-gray-500">
                    <div className="text-right cursor-pointer hover:bg-gray-50 p-1 rounded" onClick={() => showToast("Opening Account Owner profile", "info")}>
                        <div className="text-xs">Account Owner</div>
                        <div className="font-medium text-gray-900">Sarah Smith</div>
                    </div>
                    <div className="text-right cursor-pointer hover:bg-gray-50 p-1 rounded" onClick={() => showToast("Status detail: Active (Good Standing)", "success")}>
                        <div className="text-xs">Status</div>
                        <div className="font-medium text-green-600">Active</div>
                    </div>
                </div>
            </div>

            {/* Dashboard Grid */}
            <div className="p-6 grid grid-cols-3 gap-6">
                {/* Opportunity Card */}
                <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex justify-between items-start mb-6">
                        <div className="cursor-pointer" onClick={() => showToast("Opening Opportunity Details", "info")}>
                            <h2 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">Project Falcon (Logistics Modernization)</h2>
                            <div className="text-gray-500 hover:underline">Opportunity ID: OPP-2024-982</div>
                        </div>
                        <span className="px-3 py-1 bg-blue-50 text-blue-700 font-medium rounded-full border border-blue-100 cursor-pointer hover:bg-blue-100" onClick={() => showToast("Stage: Proposal (65%)", "info")}>
                            Proposal Stage
                        </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                        <Metric icon={<DollarSign className="w-4 h-4" />} label="Est. Value" value="$1.2M" onClick={() => showToast("Drilling down into Deal Value", "info")} />
                        <Metric icon={<Calendar className="w-4 h-4" />} label="Close Date" value="Dec 15, 2026" onClick={() => showToast("Editing Close Date", "info")} />
                        <Metric icon={<Activity className="w-4 h-4" />} label="Probability" value="65%" onClick={() => showToast("Viewing AI Win Probability factors", "info")} />
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-medium text-gray-900 border-b border-gray-100 pb-2">Recent Activities</h3>
                        <ActivityItem
                            icon={<Users className="w-4 h-4 text-green-600" />}
                            title="Discovery Meeting"
                            desc="Met with CTO regarding cloud requirements. Confirmed Azure preference."
                            date="2 days ago"
                            onClick={() => showToast("Opening Activity Log: Discovery Meeting", "info")}
                        />
                        <ActivityItem
                            icon={<Building className="w-4 h-4 text-gray-600" />}
                            title="Site Visit"
                            desc="Walkthrough of distribution center completed."
                            date="1 week ago"
                            onClick={() => showToast("Opening Activity Log: Site Visit", "info")}
                        />
                    </div>
                </div>

                {/* Sidebar Stats */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-medium text-gray-900 mb-4">Contacts</h3>
                        <div className="space-y-3">
                            <Contact name="Claire Johnson" role="VP Logistics" active onClick={() => showToast("Opening Contact: Claire Johnson", "info")} />
                            <Contact name="Dave Miller" role="CTO" onClick={() => showToast("Opening Contact: Dave Miller", "info")} />
                            <Contact name="Susan Wu" role="Procurement" onClick={() => showToast("Opening Contact: Susan Wu", "info")} />
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-medium text-gray-900 mb-4">Past Deals</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-gray-600 cursor-pointer hover:bg-gray-50 p-1 rounded" onClick={() => showToast("Viewing Deal: 2024 Licensing", "info")}>
                                <span>2024 Licensing</span>
                                <span className="font-medium">$450k</span>
                            </div>
                            <div className="flex justify-between items-center text-gray-600 cursor-pointer hover:bg-gray-50 p-1 rounded" onClick={() => showToast("Viewing Deal: 2023 Support", "info")}>
                                <span>2023 Support</span>
                                <span className="font-medium">$120k</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Metric({ icon, label, value, onClick }: any) {
    return (
        <div onClick={onClick} className="p-3 bg-gray-50 rounded-lg border border-gray-100 cursor-pointer hover:bg-gray-100 hover:border-blue-200 transition-all">
            <div className="flex items-center gap-2 text-gray-500 mb-1">
                {icon}
                <span className="text-xs">{label}</span>
            </div>
            <div className="font-bold text-gray-900 text-lg">{value}</div>
        </div>
    )
}

function ActivityItem({ icon, title, desc, date, onClick }: any) {
    return (
        <div onClick={onClick} className="flex gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg -mx-2 transition-colors">
            <div className="mt-1">{icon}</div>
            <div>
                <div className="font-medium text-gray-900 text-sm">{title}</div>
                <div className="text-gray-500 text-xs">{desc}</div>
                <div className="text-gray-400 text-[10px] mt-1">{date}</div>
            </div>
        </div>
    )
}

function Contact({ name, role, active, onClick }: any) {
    return (
        <div onClick={onClick} className="flex items-center gap-3 cursor-pointer hover:bg-indigo-50 p-2 rounded-lg -mx-2 transition-colors group">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs group-hover:bg-indigo-200 transition-colors">
                {name.charAt(0)}
            </div>
            <div>
                <div className="text-sm font-medium text-gray-900">{name}</div>
                <div className="text-xs text-gray-500">{role}</div>
            </div>
        </div>
    )
}
