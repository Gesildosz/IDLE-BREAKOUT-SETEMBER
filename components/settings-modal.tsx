"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import { X, Volume2, ShoppingCart, Zap, Crown, Lock, Skull, TreePine } from "lucide-react"
import SkillTree from "./skill-tree"

export default function SettingsModal() {
  const { state, dispatch } = useGame()
  const [activeTab, setActiveTab] = useState<"settings" | "skillTree">("settings")

  if (!state.showSettings) return null

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const volume = Number.parseInt(e.target.value)
    dispatch({ type: "SET_VOLUME", volume })
  }

  const handleUpgradesClick = () => {
    dispatch({ type: "SHOW_SETTINGS", show: false })
    dispatch({ type: "TOGGLE_UPGRADES" })
  }

  const handleBallShopClick = () => {
    dispatch({ type: "SHOW_SETTINGS", show: false })
    dispatch({ type: "TOGGLE_BALL_SHOP" })
  }

  const handlePrestigeShopClick = () => {
    dispatch({ type: "SHOW_SETTINGS", show: false })
    dispatch({ type: "TOGGLE_PRESTIGE_SHOP" })
  }

  const handleBossShopClick = () => {
    dispatch({ type: "SHOW_SETTINGS", show: false })
    dispatch({ type: "TOGGLE_BOSS_SHOP" })
  }

  const isInGame = !state.showMainMenu
  const hasFirstPrestige = state.prestige.level > 0
  const canAccessBossShop = state.level >= 100

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={() => dispatch({ type: "SHOW_SETTINGS", show: false })}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-gray-900 border border-gray-700 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header with Tabs */}
          <div className="flex items-center justify-between p-6 border-b border-gray-700">
            <div className="flex space-x-4">
              <button
                onClick={() => setActiveTab("settings")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === "settings"
                    ? "bg-cyan-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                Configurações
              </button>
              <button
                onClick={() => setActiveTab("skillTree")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                  activeTab === "skillTree"
                    ? "bg-green-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                <TreePine className="w-4 h-4" />
                <span>Skill Tree</span>
              </button>
            </div>
            <button
              onClick={() => dispatch({ type: "SHOW_SETTINGS", show: false })}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Content */}
          <div className="h-[70vh] overflow-auto">
            {activeTab === "settings" && (
              <div className="p-6">
                {isInGame && (
                  <div className="space-y-4 mb-6">
                    <button
                      onClick={handleUpgradesClick}
                      className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg transition-all duration-200 transform hover:scale-105"
                    >
                      <ShoppingCart className="w-5 h-5 text-white" />
                      <span className="text-white font-medium">Upgrades</span>
                    </button>

                    <button
                      onClick={handleBallShopClick}
                      className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg transition-all duration-200 transform hover:scale-105"
                    >
                      <Zap className="w-5 h-5 text-white" />
                      <span className="text-white font-medium">Bolas Especiais</span>
                    </button>

                    <button
                      onClick={hasFirstPrestige ? handlePrestigeShopClick : undefined}
                      className={`w-full flex items-center space-x-3 p-4 rounded-lg transition-all duration-200 ${
                        hasFirstPrestige
                          ? "bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 transform hover:scale-105 cursor-pointer"
                          : "bg-gray-700 cursor-not-allowed opacity-60"
                      }`}
                    >
                      {hasFirstPrestige ? (
                        <Crown className="w-5 h-5 text-white" />
                      ) : (
                        <Lock className="w-5 h-5 text-gray-400" />
                      )}
                      <span className={`font-medium ${hasFirstPrestige ? "text-white" : "text-gray-400"}`}>
                        PRESTÍGIO
                      </span>
                      {!hasFirstPrestige && <Lock className="w-4 h-4 text-gray-400 ml-auto" />}
                    </button>

                    <button
                      onClick={canAccessBossShop ? handleBossShopClick : undefined}
                      className={`w-full flex items-center space-x-3 p-4 rounded-lg transition-all duration-200 ${
                        canAccessBossShop
                          ? "bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 transform hover:scale-105 cursor-pointer"
                          : "bg-gray-700 cursor-not-allowed opacity-60"
                      }`}
                    >
                      {canAccessBossShop ? (
                        <Skull className="w-5 h-5 text-white" />
                      ) : (
                        <Lock className="w-5 h-5 text-gray-400" />
                      )}
                      <span className={`font-medium ${canAccessBossShop ? "text-white" : "text-gray-400"}`}>BOSS</span>
                      {!canAccessBossShop && <Lock className="w-4 h-4 text-gray-400 ml-auto" />}
                    </button>

                    {!hasFirstPrestige && (
                      <div className="text-center p-3 bg-gray-800 rounded-lg border border-gray-600">
                        <p className="text-sm text-gray-300">
                          🔒 Faça seu primeiro prestígio para desbloquear o PRESTÍGIO
                        </p>
                      </div>
                    )}

                    {!canAccessBossShop && (
                      <div className="text-center p-3 bg-gray-800 rounded-lg border border-gray-600">
                        <p className="text-sm text-gray-300">🔒 Chegue ao nível 100 para desbloquear BOSS</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Volume Control */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Volume2 className="w-5 h-5 text-cyan-400" />
                    <span className="text-white font-medium">Volume</span>
                    <span className="text-cyan-400 font-bold ml-auto">{state.volume}%</span>
                  </div>

                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={state.volume}
                      onChange={handleVolumeChange}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                      style={{
                        background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${state.volume}%, #374151 ${state.volume}%, #374151 100%)`,
                      }}
                    />
                    <style jsx>{`
                      .slider::-webkit-slider-thumb {
                        appearance: none;
                        width: 20px;
                        height: 20px;
                        border-radius: 50%;
                        background: #06b6d4;
                        cursor: pointer;
                        border: 2px solid #0891b2;
                        box-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
                      }
                      .slider::-moz-range-thumb {
                        width: 20px;
                        height: 20px;
                        border-radius: 50%;
                        background: #06b6d4;
                        cursor: pointer;
                        border: 2px solid #0891b2;
                        box-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
                      }
                    `}</style>
                  </div>

                  <div className="flex justify-between text-sm text-gray-400">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "skillTree" && <SkillTree />}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
