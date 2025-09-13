"use client"

import type React from "react"
import { ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import { Zap, Target, Coins, MousePointer, Shield, Flame, Crosshair, Gem, Gauge } from "lucide-react"

interface Upgrade {
  key: keyof typeof initialUpgrades
  name: string
  description: string
  icon: React.ReactNode
  baseCost: number
  multiplier: number
  color: string
}

const initialUpgrades = {
  ballSpeed: 0,
  ballPower: 0,
  clickPower: 0,
  coinMultiplier: 0,
  ballDefense: 0,
  explosivePower: 0,
  criticalChance: 0,
  gemCollector: 0,
  ballEfficiency: 0,
}

const upgrades: Upgrade[] = [
  {
    key: "ballSpeed",
    name: "Ball Speed",
    description: "Increase ball movement speed (Max: 50)",
    icon: <Zap className="w-5 h-5" />,
    baseCost: 50,
    multiplier: 2.2,
    color: "from-yellow-500 to-orange-500",
  },
  {
    key: "ballPower",
    name: "Ball Power",
    description: "Increase damage dealt to blocks",
    icon: <Target className="w-5 h-5" />,
    baseCost: 75,
    multiplier: 1.8,
    color: "from-red-500 to-pink-500",
  },
  {
    key: "clickPower",
    name: "Click Power",
    description: "Increase damage when clicking blocks manually",
    icon: <MousePointer className="w-5 h-5" />,
    baseCost: 40,
    multiplier: 1.6,
    color: "from-purple-500 to-violet-500",
  },
  {
    key: "coinMultiplier",
    name: "Coin Multiplier",
    description: "Multiply coins earned from blocks",
    icon: <Coins className="w-5 h-5" />,
    baseCost: 100,
    multiplier: 2.5,
    color: "from-green-500 to-emerald-500",
  },
  {
    key: "ballDefense",
    name: "Ball Defense",
    description: "Balls take less damage and last longer",
    icon: <Shield className="w-5 h-5" />,
    baseCost: 120,
    multiplier: 2.0,
    color: "from-blue-500 to-cyan-500",
  },
  {
    key: "explosivePower",
    name: "Explosive Power",
    description: "Increases explosion radius and damage of plasma balls",
    icon: <Flame className="w-5 h-5" />,
    baseCost: 300,
    multiplier: 2.8,
    color: "from-orange-600 to-red-600",
  },
  {
    key: "criticalChance",
    name: "Critical Chance",
    description: "Chance for balls to deal double damage",
    icon: <Crosshair className="w-5 h-5" />,
    baseCost: 250,
    multiplier: 3.2,
    color: "from-pink-500 to-purple-600",
  },
  {
    key: "gemCollector",
    name: "Gem Collector",
    description: "Increases gold and special item drop rates",
    icon: <Gem className="w-5 h-5" />,
    baseCost: 400,
    multiplier: 3.5,
    color: "from-yellow-400 to-amber-500",
  },
  {
    key: "ballEfficiency",
    name: "Ball Efficiency",
    description: "Balls move faster and consume less energy",
    icon: <Gauge className="w-5 h-5" />,
    baseCost: 180,
    multiplier: 2.3,
    color: "from-teal-500 to-green-500",
  },
]

export default function UpgradeShop() {
  const { state, dispatch } = useGame()

  const calculateCost = (upgrade: Upgrade, quantity = 1) => {
    const level = state.upgrades[upgrade.key]
    let totalCost = 0
    for (let i = 0; i < quantity; i++) {
      totalCost += Math.floor(upgrade.baseCost * Math.pow(upgrade.multiplier, level + i))
    }
    return totalCost
  }

  const calculateMaxAffordable = (upgrade: Upgrade) => {
    const level = state.upgrades[upgrade.key]
    let quantity = 0
    let totalCost = 0

    // For ballSpeed, respect the max level of 50
    const maxPossible = upgrade.key === "ballSpeed" ? Math.max(0, 50 - level) : 1000

    while (quantity < maxPossible) {
      const nextCost = Math.floor(upgrade.baseCost * Math.pow(upgrade.multiplier, level + quantity))
      if (totalCost + nextCost > state.coins) break
      totalCost += nextCost
      quantity++
    }
    return quantity
  }

  const canAfford = (cost: number) => state.coins >= cost

  const formatNumber = (num: number) => {
    if (num >= 1e9) return (num / 1e9).toFixed(1) + "B"
    if (num >= 1e6) return (num / 1e6).toFixed(1) + "M"
    if (num >= 1e3) return (num / 1e3).toFixed(1) + "K"
    return Math.floor(num).toString()
  }

  const handleUpgrade = (upgrade: Upgrade, quantity = 1) => {
    const cost = calculateCost(upgrade, quantity)
    const currentLevel = state.upgrades[upgrade.key]

    if (upgrade.key === "ballSpeed" && currentLevel >= 50) {
      return
    }

    // For ballSpeed, limit quantity to not exceed max level
    if (upgrade.key === "ballSpeed") {
      quantity = Math.min(quantity, 50 - currentLevel)
    }

    if (canAfford(cost) && quantity > 0) {
      for (let i = 0; i < quantity; i++) {
        const singleCost = Math.floor(upgrade.baseCost * Math.pow(upgrade.multiplier, currentLevel + i))
        dispatch({ type: "UPGRADE", upgrade: upgrade.key, cost: singleCost })
      }
    }
  }

  const handleBackClick = () => {
    dispatch({ type: "TOGGLE_UPGRADES" })
  }

  return (
    <div className="min-h-screen bg-black/60 backdrop-blur-md rounded-lg border border-cyan-400/30 p-4">
      <div className="mb-6 flex items-center space-x-4">
        <button onClick={handleBackClick} className="text-cyan-400 hover:text-cyan-300 transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">Upgrades</h2>
          <div className="h-1 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full" />
        </div>
      </div>

      <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto scrollbar-thin scrollbar-track-gray-800 scrollbar-thumb-cyan-400">
        {upgrades.map((upgrade, index) => {
          const cost1 = calculateCost(upgrade, 1)
          const cost10 = calculateCost(upgrade, 10)
          const cost25 = calculateCost(upgrade, 25)
          const maxAffordable = calculateMaxAffordable(upgrade)
          const costMax = maxAffordable > 0 ? calculateCost(upgrade, maxAffordable) : 0

          const level = state.upgrades[upgrade.key]
          const isMaxLevel = upgrade.key === "ballSpeed" && level >= 50

          return (
            <motion.div
              key={upgrade.key}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative p-4 rounded-lg border border-cyan-400/50 bg-gradient-to-r from-gray-800/50 to-gray-700/50"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${upgrade.color} text-white`}>{upgrade.icon}</div>
                    <div>
                      <h3 className="font-bold text-white">{upgrade.name}</h3>
                      <p className="text-sm text-gray-300">{upgrade.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {level > 0 && (
                      <div className="text-xs bg-cyan-400/20 text-cyan-400 px-2 py-1 rounded-full">Lv.{level}</div>
                    )}
                    {isMaxLevel && <div className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full">MAX</div>}
                  </div>
                </div>

                {!isMaxLevel && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <button
                      onClick={() => handleUpgrade(upgrade, 1)}
                      disabled={!canAfford(cost1)}
                      className={`p-2 rounded text-sm font-medium transition-all ${
                        canAfford(cost1)
                          ? `bg-gradient-to-r ${upgrade.color} text-white hover:scale-105`
                          : "bg-gray-700 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <div>Comprar 1</div>
                      <div className="text-xs">{formatNumber(cost1)}💰</div>
                    </button>

                    <button
                      onClick={() => handleUpgrade(upgrade, 10)}
                      disabled={!canAfford(cost10) || (upgrade.key === "ballSpeed" && level + 10 > 50)}
                      className={`p-2 rounded text-sm font-medium transition-all ${
                        canAfford(cost10) && !(upgrade.key === "ballSpeed" && level + 10 > 50)
                          ? `bg-gradient-to-r ${upgrade.color} text-white hover:scale-105`
                          : "bg-gray-700 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <div>Comprar 10</div>
                      <div className="text-xs">{formatNumber(cost10)}💰</div>
                    </button>

                    <button
                      onClick={() => handleUpgrade(upgrade, 25)}
                      disabled={!canAfford(cost25) || (upgrade.key === "ballSpeed" && level + 25 > 50)}
                      className={`p-2 rounded text-sm font-medium transition-all ${
                        canAfford(cost25) && !(upgrade.key === "ballSpeed" && level + 25 > 50)
                          ? `bg-gradient-to-r ${upgrade.color} text-white hover:scale-105`
                          : "bg-gray-700 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <div>Comprar 25</div>
                      <div className="text-xs">{formatNumber(cost25)}💰</div>
                    </button>

                    <button
                      onClick={() => handleUpgrade(upgrade, maxAffordable)}
                      disabled={maxAffordable === 0}
                      className={`p-2 rounded text-sm font-medium transition-all ${
                        maxAffordable > 0
                          ? `bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:scale-105`
                          : "bg-gray-700 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <div>MAX ({maxAffordable})</div>
                      <div className="text-xs">{maxAffordable > 0 ? formatNumber(costMax) : "0"}💰</div>
                    </button>
                  </div>
                )}

                {isMaxLevel && <div className="text-center text-red-400 font-bold py-4">NÍVEL MÁXIMO ATINGIDO</div>}

                {level > 0 && (
                  <div className="mt-4">
                    <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${upgrade.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(level * 2, 100)}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-700">
        <div className="text-center text-sm text-gray-400">
          <p>More upgrades unlock as you progress!</p>
        </div>
      </div>
    </div>
  )
}
