"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import {
  ArrowLeft,
  Skull,
  Flame,
  Snowflake,
  Moon,
  Zap,
  Heart,
  Shield,
  Sword,
  Target,
  Trophy,
  Star,
  Clock,
  TrendingUp,
  Award,
  Info,
  CheckCircle,
  Lock,
} from "lucide-react"

export function BossShop() {
  const { state, dispatch } = useGame()

  const handleBack = () => {
    dispatch({ type: "TOGGLE_BOSS_SHOP" })
  }

  const handleStartBossFight = (bossType: "fire" | "ice" | "shadow") => {
    const costs = { fire: 50, ice: 75, shadow: 100 }
    const cost = costs[bossType]

    if (state.blackBricks >= cost) {
      dispatch({ type: "START_BOSS_FIGHT", bossType })
    }
  }

  const handleBuyBuff = (buffId: string) => {
    dispatch({ type: "BUY_KILL_POINT_BUFF", buffId })
  }

  const bosses = [
    {
      type: "fire" as const,
      name: "Inferno Guardian",
      subtitle: "Boss de Fogo",
      health: 5000 * (1 + state.level * 0.1),
      baseHealth: 5000,
      cost: 50,
      color: "#FF4500",
      bgGradient: "from-red-900/50 to-orange-900/50",
      borderColor: "border-red-500/30",
      icon: Flame,
      description: "Um guardião ardente das chamas eternas",
      abilities: ["Explosão de Fogo", "Regeneração Térmica", "Aura Flamejante"],
      weaknesses: ["Ataques de Gelo", "Velocidade Alta"],
      rewards: {
        killPoints: Math.floor(500 * (1 + state.level * 0.05)),
        experience: 100,
        dropChance: 15,
      },
      difficulty: "Fácil",
      estimatedTime: "2-3 min",
    },
    {
      type: "ice" as const,
      name: "Frost Titan",
      subtitle: "Boss de Gelo",
      health: 7500 * (1 + state.level * 0.1),
      baseHealth: 7500,
      cost: 75,
      color: "#87CEEB",
      bgGradient: "from-blue-900/50 to-cyan-900/50",
      borderColor: "border-blue-500/30",
      icon: Snowflake,
      description: "Um titã congelado dos picos eternos",
      abilities: ["Tempestade de Gelo", "Armadura Glacial", "Congelamento"],
      weaknesses: ["Ataques de Fogo", "Dano Contínuo"],
      rewards: {
        killPoints: Math.floor(750 * (1 + state.level * 0.05)),
        experience: 150,
        dropChance: 20,
      },
      difficulty: "Médio",
      estimatedTime: "3-4 min",
    },
    {
      type: "shadow" as const,
      name: "Void Reaper",
      subtitle: "Boss das Sombras",
      health: 10000 * (1 + state.level * 0.1),
      baseHealth: 10000,
      cost: 100,
      color: "#2F2F2F",
      bgGradient: "from-purple-900/50 to-black/50",
      borderColor: "border-purple-500/30",
      icon: Moon,
      description: "Um ceifador das trevas do vazio",
      abilities: ["Lâminas Sombrias", "Teletransporte", "Dreno de Vida"],
      weaknesses: ["Luz Intensa", "Ataques Múltiplos"],
      rewards: {
        killPoints: Math.floor(1000 * (1 + state.level * 0.05)),
        experience: 200,
        dropChance: 25,
      },
      difficulty: "Difícil",
      estimatedTime: "4-6 min",
    },
  ]

  const enhancedBuffs = state.killPointBuffs.map((buff) => ({
    ...buff,
    category: buff.id.includes("damage")
      ? "Ofensivo"
      : buff.id.includes("speed")
        ? "Velocidade"
        : buff.id.includes("health")
          ? "Defensivo"
          : "Utilidade",
    rarity: buff.cost <= 100 ? "Comum" : buff.cost <= 300 ? "Raro" : buff.cost <= 500 ? "Épico" : "Lendário",
    effectiveness: Math.floor((buff.cost / 50) * 10) + "%",
  }))

  const totalKillPointsSpent = state.killPointBuffs
    .filter((buff) => buff.purchased)
    .reduce((total, buff) => total + buff.cost, 0)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: "100%" }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 bg-gradient-to-br from-black via-slate-900 to-red-900 z-50 overflow-y-auto"
      >
        <div className="container mx-auto px-4 py-6 max-w-6xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={handleBack}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
              <span className="text-white font-medium">Voltar</span>
            </button>

            <div className="text-center">
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center space-x-3">
                <Skull className="w-10 h-10 text-red-500" />
                <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                  ARENA DOS BOSSES
                </span>
              </h1>
              <p className="text-gray-300 text-lg">Enfrente criaturas lendárias e ganhe recompensas épicas</p>
            </div>

            <div className="w-24"></div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 rounded-xl border border-gray-600">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-black rounded border border-gray-400"></div>
                <div>
                  <div className="text-2xl font-bold text-white">{state.blackBricks}</div>
                  <div className="text-sm text-gray-300">Black Bricks</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-yellow-800 to-yellow-900 p-4 rounded-xl border border-yellow-600">
              <div className="flex items-center space-x-3">
                <Zap className="w-5 h-5 text-yellow-500" />
                <div>
                  <div className="text-2xl font-bold text-yellow-400">{state.killPoints}</div>
                  <div className="text-sm text-yellow-200">Kill Points</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-800 to-purple-900 p-4 rounded-xl border border-purple-600">
              <div className="flex items-center space-x-3">
                <Trophy className="w-5 h-5 text-purple-400" />
                <div>
                  <div className="text-2xl font-bold text-purple-400">{totalKillPointsSpent}</div>
                  <div className="text-sm text-purple-200">KP Investidos</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-800 to-green-900 p-4 rounded-xl border border-green-600">
              <div className="flex items-center space-x-3">
                <Star className="w-5 h-5 text-green-400" />
                <div>
                  <div className="text-2xl font-bold text-green-400">{state.level}</div>
                  <div className="text-sm text-green-200">Nível Atual</div>
                </div>
              </div>
            </div>
          </div>

          {/* Boss Selection */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-6">
              <Sword className="w-6 h-6 text-red-400" />
              <h2 className="text-3xl font-bold text-white">Escolha seu Adversário</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {bosses.map((boss) => {
                const canAfford = state.blackBricks >= boss.cost
                const Icon = boss.icon

                return (
                  <motion.div
                    key={boss.type}
                    whileHover={{ scale: canAfford ? 1.02 : 1 }}
                    className={`bg-gradient-to-br ${boss.bgGradient} rounded-xl border-2 ${boss.borderColor} transition-all ${
                      canAfford
                        ? "hover:shadow-lg hover:shadow-red-500/20 cursor-pointer"
                        : "opacity-60 cursor-not-allowed"
                    }`}
                    onClick={() => canAfford && handleStartBossFight(boss.type)}
                  >
                    {/* Boss Header */}
                    <div className="p-6 border-b border-gray-700/50">
                      <div className="text-center">
                        <Icon className="w-16 h-16 mx-auto mb-3" style={{ color: boss.color }} />
                        <h3 className="text-2xl font-bold text-white mb-1">{boss.name}</h3>
                        <p className="text-gray-300 text-sm mb-2">{boss.subtitle}</p>
                        <div
                          className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                            boss.difficulty === "Fácil"
                              ? "bg-green-600 text-green-100"
                              : boss.difficulty === "Médio"
                                ? "bg-yellow-600 text-yellow-100"
                                : "bg-red-600 text-red-100"
                          }`}
                        >
                          {boss.difficulty}
                        </div>
                      </div>
                    </div>

                    {/* Boss Stats */}
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center p-3 bg-black/30 rounded-lg">
                          <Heart className="w-5 h-5 text-red-400 mx-auto mb-1" />
                          <div className="text-red-400 font-bold">{boss.health.toLocaleString()}</div>
                          <div className="text-xs text-gray-400">Vida Total</div>
                        </div>
                        <div className="text-center p-3 bg-black/30 rounded-lg">
                          <Clock className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                          <div className="text-cyan-400 font-bold">{boss.estimatedTime}</div>
                          <div className="text-xs text-gray-400">Tempo Est.</div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-bold text-gray-300 mb-2">Habilidades:</h4>
                        <div className="space-y-1">
                          {boss.abilities.map((ability, index) => (
                            <div key={index} className="text-xs text-gray-400 flex items-center space-x-2">
                              <div className="w-1 h-1 bg-red-400 rounded-full"></div>
                              <span>{ability}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-bold text-gray-300 mb-2">Recompensas:</h4>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="text-center p-2 bg-yellow-900/30 rounded">
                            <Zap className="w-3 h-3 text-yellow-400 mx-auto mb-1" />
                            <div className="text-yellow-400 font-bold">{boss.rewards.killPoints}</div>
                            <div className="text-gray-400">KP</div>
                          </div>
                          <div className="text-center p-2 bg-blue-900/30 rounded">
                            <TrendingUp className="w-3 h-3 text-blue-400 mx-auto mb-1" />
                            <div className="text-blue-400 font-bold">{boss.rewards.experience}</div>
                            <div className="text-gray-400">EXP</div>
                          </div>
                          <div className="text-center p-2 bg-purple-900/30 rounded">
                            <Award className="w-3 h-3 text-purple-400 mx-auto mb-1" />
                            <div className="text-purple-400 font-bold">{boss.rewards.dropChance}%</div>
                            <div className="text-gray-400">Drop</div>
                          </div>
                        </div>
                      </div>

                      {/* Cost and Action */}
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-2 mb-3">
                          <div className="w-4 h-4 bg-black rounded border border-gray-400"></div>
                          <span className={`font-bold text-lg ${canAfford ? "text-white" : "text-red-400"}`}>
                            {boss.cost}
                          </span>
                        </div>

                        {canAfford ? (
                          <div className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 rounded-lg text-white font-bold transition-all transform hover:scale-105">
                            ⚔️ ENFRENTAR BOSS
                          </div>
                        ) : (
                          <div className="px-6 py-3 bg-gray-700 rounded-lg text-gray-400 font-bold">Insuficiente</div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Kill Point Buffs */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-6 h-6 text-yellow-400" />
              <h2 className="text-3xl font-bold text-white">Arsenal de Buffs</h2>
              <div className="text-sm text-gray-400">
                ({enhancedBuffs.filter((b) => b.purchased).length}/{enhancedBuffs.length} adquiridos)
              </div>
            </div>

            {/* Buff Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enhancedBuffs.map((buff) => {
                const canAfford = state.killPoints >= buff.cost && !buff.purchased

                return (
                  <motion.div
                    key={buff.id}
                    whileHover={{ scale: canAfford ? 1.02 : 1 }}
                    className={`rounded-xl border-2 transition-all ${
                      buff.purchased
                        ? "bg-gradient-to-br from-green-900/50 to-emerald-900/50 border-green-500/30"
                        : canAfford
                          ? "bg-gradient-to-br from-gray-800 to-gray-900 border-gray-600 hover:border-yellow-500/50 cursor-pointer"
                          : "bg-gradient-to-br from-gray-900 to-black border-gray-700 opacity-60 cursor-not-allowed"
                    }`}
                    onClick={() => canAfford && handleBuyBuff(buff.id)}
                  >
                    <div className="p-6">
                      {/* Buff Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-bold text-white">{buff.name}</h3>
                            <div
                              className={`px-2 py-1 rounded text-xs font-bold ${
                                buff.rarity === "Comum"
                                  ? "bg-gray-600 text-gray-200"
                                  : buff.rarity === "Raro"
                                    ? "bg-blue-600 text-blue-100"
                                    : buff.rarity === "Épico"
                                      ? "bg-purple-600 text-purple-100"
                                      : "bg-yellow-600 text-yellow-100"
                              }`}
                            >
                              {buff.rarity}
                            </div>
                          </div>
                          <div className="text-xs text-gray-400 mb-2">{buff.category}</div>
                        </div>
                        {buff.purchased && <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />}
                      </div>

                      {/* Buff Description */}
                      <p className="text-gray-300 text-sm mb-4 leading-relaxed">{buff.description}</p>

                      {/* Buff Stats */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="text-center p-2 bg-black/30 rounded">
                          <Target className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                          <div className="text-cyan-400 font-bold text-sm">{buff.effectiveness}</div>
                          <div className="text-xs text-gray-400">Efetividade</div>
                        </div>
                        <div className="text-center p-2 bg-black/30 rounded">
                          <Info className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                          <div className="text-blue-400 font-bold text-sm">{buff.category}</div>
                          <div className="text-xs text-gray-400">Tipo</div>
                        </div>
                      </div>

                      {/* Purchase Section */}
                      {buff.purchased ? (
                        <div className="text-center">
                          <div className="px-4 py-3 bg-green-600/20 border border-green-500/30 rounded-lg">
                            <div className="flex items-center justify-center space-x-2">
                              <CheckCircle className="w-5 h-5 text-green-400" />
                              <span className="text-green-400 font-bold">ADQUIRIDO</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center">
                          <div className="flex items-center justify-center space-x-2 mb-3">
                            <Zap className="w-5 h-5 text-yellow-500" />
                            <span className={`font-bold text-lg ${canAfford ? "text-white" : "text-red-400"}`}>
                              {buff.cost}
                            </span>
                            <span className="text-gray-400">KP</span>
                          </div>
                          {canAfford ? (
                            <div className="px-4 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 rounded-lg text-white font-bold transition-all transform hover:scale-105">
                              💰 COMPRAR BUFF
                            </div>
                          ) : (
                            <div className="px-4 py-3 bg-gray-700 rounded-lg text-gray-400 font-bold flex items-center justify-center space-x-2">
                              <Lock className="w-4 h-4" />
                              <span>Insuficiente</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
