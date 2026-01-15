import { motion } from "framer-motion"

export function ThoughtStep({ text, delay }: { text: string, delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delay, duration: 0.5 }}
            className="flex items-center gap-2 text-[10px] text-gray-500"
        >
            <div className="w-1 h-1 rounded-full bg-green-500" />
            <span>{text}</span>
        </motion.div>
    )
}
