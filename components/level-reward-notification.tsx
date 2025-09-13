"use client"

import { useEffect } from "react"
import { useGame } from "@/contexts/game-context"

export default function LevelRewardNotification() {
  const { state, dispatch } = useGame()

  useEffect(() => {
    if (state.levelReward.show) {
      const timer = setTimeout(() => {
        dispatch({ type: "HIDE_LEVEL_REWARD" })
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [state.levelReward.show, dispatch])

  if (!state.levelReward.show) return null

  return (
    <div className="fixed top-16 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top-2 duration-300">
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2 rounded-full shadow-lg border border-emerald-400/30 backdrop-blur-sm">
        <div className="flex items-center gap-2 text-sm">
          <div className="text-base">✨</div>
          <div className="font-semibold">Level Complete</div>
          <div className="text-emerald-100">+{state.levelReward.amount}</div>
        </div>
      </div>
    </div>
  )
}
