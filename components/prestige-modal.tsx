"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import {
  Crown,
  X,
  Zap,
  Coins,
  Target,
  Star,
  Trophy,
  Shield,
  TrendingUp,
  Award,
  Lock,
  CheckCircle,
  AlertTriangle,
  Info,
} from "lucide-react"

export default function PrestigeModal() {
  const { state, dispatch } = useGame()

  if (!state.showPrestige) return null

  const prestigePoints = Math.floor(state.level / 10)
  const canPrestige = state.golds >= 5 && state.level >= 10 && prestigePoints > 0

  const nextMultipliers = {
    damage: state.prestige.multipliers.damage * 1.5,
    coins: state.prestige.multipliers.coins * 1.3,
    speed: state.prestige.multipliers.speed * 1.2,
    clickPower: state.prestige.multipliers.clickPower * 1.4,
  }

  const totalPrestigeValue = Math.floor(
    (state.prestige.multipliers.damage +
      state.prestige.multipliers.coins +
      state.prestige.multipliers.speed +
      state.prestige.multipliers.clickPower) *
      100,
  )

  const estimatedTimeToNextPrestige = Math.max(1, Math.floor((state.level + 50) / 10))

  const handlePrestige = () => {
    if (canPrestige && state.level >= 10) {
      dispatch({ type: "PRESTIGE" })
      dispatch({ type: "SHOW_PRESTIGE", show: false })
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={() => dispatch({ type: "SHOW_PRESTIGE", show: false })}
      >
        <motion.div
          initial={{ scale: 0, y: 100 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0, y: -100 }}
          transition={{ type: "spring", damping: 20 }}
          className="bg-gradient-to-br from-purple-900 via-indigo-900 to-black p-8 rounded-2xl border-2 border-purple-400 shadow-2xl shadow-purple-400/30 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Crown className="w-10 h-10 text-purple-400" />
              <div>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Sistema de Prestígio
                </h2>
                <p className="text-purple-300 text-sm">Renasça mais forte que antes</p>
              </div>
            </div>
            <button
              onClick={() => dispatch({ type: "SHOW_PRESTIGE", show: false })}
              className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Status Atual */}
            <div className="bg-gradient-to-br from-purple-800/50 to-indigo-800/50 rounded-xl p-6 border border-purple-500/30">
              <div className="flex items-center space-x-3 mb-4">
                <Trophy className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-bold text-purple-300">Status Atual</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Nível de Prestígio:</span>
                  <span className="text-purple-400 font-bold">{state.prestige.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Pontos Totais:</span>
                  <span className="text-yellow-400 font-bold">{state.prestige.points}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Valor Total:</span>
                  <span className="text-green-400 font-bold">{totalPrestigeValue}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Level Atual:</span>
                  <span className="text-cyan-400 font-bold">{state.level}</span>
                </div>
              </div>
            </div>

            {/* Requisitos */}
            <div className="bg-gradient-to-br from-yellow-800/50 to-orange-800/50 rounded-xl p-6 border border-yellow-500/30">
              <div className="flex items-center space-x-3 mb-4">
                <Star className="w-6 h-6 text-yellow-400" />
                <h3 className="text-xl font-bold text-yellow-300">Requisitos</h3>
              </div>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300 mb-2">{state.golds}/5</div>
                  <div className="text-sm text-yellow-200">Golds Necessários</div>
                  <div className="w-full bg-yellow-900/30 rounded-full h-3 mt-2">
                    <div
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (state.golds / 5) * 100)}%` }}
                    />
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-300 mb-2">{state.level}/10</div>
                  <div className="text-sm text-cyan-200">Level Mínimo</div>
                  <div className="w-full bg-cyan-900/30 rounded-full h-3 mt-2">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (state.level / 10) * 100)}%` }}
                    />
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2 text-sm">
                    {canPrestige ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-green-400">Pronto para Prestígio!</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 text-red-400" />
                        <span className="text-red-400">
                          {state.golds < 5
                            ? `Colete mais ${5 - state.golds} Golds`
                            : `Alcance o level ${Math.max(10, state.level + 1)}`}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Próximas Recompensas */}
            <div className="bg-gradient-to-br from-green-800/50 to-emerald-800/50 rounded-xl p-6 border border-green-500/30">
              <div className="flex items-center space-x-3 mb-4">
                <Award className="w-6 h-6 text-green-400" />
                <h3 className="text-xl font-bold text-green-300">Próximas Recompensas</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Pontos de Prestígio:</span>
                  <span className="text-yellow-400 font-bold">+{canPrestige ? prestigePoints : 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Tempo Estimado:</span>
                  <span className="text-cyan-400 font-bold">{estimatedTimeToNextPrestige}min</span>
                </div>
                <div className="text-center mt-4">
                  <div className="text-sm text-green-300">Desbloqueará:</div>
                  <div className="text-xs text-gray-400 mt-1">• Novos upgrades na loja</div>
                  <div className="text-xs text-gray-400">• Multiplicadores permanentes</div>
                  <div className="text-xs text-gray-400">• Habilidades especiais</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Multiplicadores Atuais */}
            {state.prestige.level > 0 && (
              <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-xl p-6 border border-blue-500/30">
                <div className="flex items-center space-x-3 mb-4">
                  <Shield className="w-6 h-6 text-blue-400" />
                  <h3 className="text-xl font-bold text-blue-300">Bônus Atuais</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-red-900/30 rounded-lg border border-red-500/20">
                    <Target className="w-8 h-8 text-red-400 mx-auto mb-2" />
                    <div className="text-red-400 font-bold text-xl">
                      ×{state.prestige.multipliers.damage.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-400">Dano</div>
                  </div>
                  <div className="text-center p-3 bg-yellow-900/30 rounded-lg border border-yellow-500/20">
                    <Coins className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <div className="text-yellow-400 font-bold text-xl">
                      ×{state.prestige.multipliers.coins.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-400">Moedas</div>
                  </div>
                  <div className="text-center p-3 bg-cyan-900/30 rounded-lg border border-cyan-500/20">
                    <Zap className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                    <div className="text-cyan-400 font-bold text-xl">
                      ×{state.prestige.multipliers.speed.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-400">Velocidade</div>
                  </div>
                  <div className="text-center p-3 bg-pink-900/30 rounded-lg border border-pink-500/20">
                    <Star className="w-8 h-8 text-pink-400 mx-auto mb-2" />
                    <div className="text-pink-400 font-bold text-xl">
                      ×{state.prestige.multipliers.clickPower.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-400">Poder de Clique</div>
                  </div>
                </div>
              </div>
            )}

            {/* Próximos Multiplicadores */}
            <div className="bg-gradient-to-br from-emerald-900/50 to-green-900/50 rounded-xl p-6 border border-emerald-500/30">
              <div className="flex items-center space-x-3 mb-4">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
                <h3 className="text-xl font-bold text-emerald-300">Após Prestígio</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-red-900/30 rounded-lg border border-red-500/20 relative">
                  <Target className="w-8 h-8 text-red-400 mx-auto mb-2" />
                  <div className="text-red-400 font-bold text-xl">×{nextMultipliers.damage.toFixed(1)}</div>
                  <div className="text-xs text-gray-400">Dano</div>
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    +{((nextMultipliers.damage / state.prestige.multipliers.damage - 1) * 100).toFixed(0)}%
                  </div>
                </div>
                <div className="text-center p-3 bg-yellow-900/30 rounded-lg border border-yellow-500/20 relative">
                  <Coins className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <div className="text-yellow-400 font-bold text-xl">×{nextMultipliers.coins.toFixed(1)}</div>
                  <div className="text-xs text-gray-400">Moedas</div>
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    +{((nextMultipliers.coins / state.prestige.multipliers.coins - 1) * 100).toFixed(0)}%
                  </div>
                </div>
                <div className="text-center p-3 bg-cyan-900/30 rounded-lg border border-cyan-500/20 relative">
                  <Zap className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <div className="text-cyan-400 font-bold text-xl">×{nextMultipliers.speed.toFixed(1)}</div>
                  <div className="text-xs text-gray-400">Velocidade</div>
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    +{((nextMultipliers.speed / state.prestige.multipliers.speed - 1) * 100).toFixed(0)}%
                  </div>
                </div>
                <div className="text-center p-3 bg-pink-900/30 rounded-lg border border-pink-500/20 relative">
                  <Star className="w-8 h-8 text-pink-400 mx-auto mb-2" />
                  <div className="text-pink-400 font-bold text-xl">×{nextMultipliers.clickPower.toFixed(1)}</div>
                  <div className="text-xs text-gray-400">Poder de Clique</div>
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    +{((nextMultipliers.clickPower / state.prestige.multipliers.clickPower - 1) * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6 border border-orange-500/30 mb-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-6 h-6 text-orange-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-orange-300 mb-2">⚠️ O que você perderá:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <X className="w-4 h-4 text-red-400" />
                      <span className="text-gray-300">Nível atual ({state.level})</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <X className="w-4 h-4 text-red-400" />
                      <span className="text-gray-300">Moedas ({state.coins.toLocaleString()})</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <X className="w-4 h-4 text-red-400" />
                      <span className="text-gray-300">Todas as bolas ({state.balls.length})</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <X className="w-4 h-4 text-red-400" />
                      <span className="text-gray-300">Upgrades básicos</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <X className="w-4 h-4 text-red-400" />
                      <span className="text-gray-300">Bolas especiais</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <X className="w-4 h-4 text-red-400" />
                      <span className="text-gray-300">Progresso do nível</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6 border border-green-500/30 mb-6">
            <div className="flex items-start space-x-3">
              <Info className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-green-300 mb-2">✅ O que você manterá:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-gray-300">Nível de Prestígio</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-gray-300">Pontos de Prestígio</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-gray-300">Multiplicadores permanentes</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-gray-300">Conquistas desbloqueadas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-gray-300">Upgrades de prestígio</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-gray-300">Golds restantes ({state.golds - 5})</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex space-x-4">
            <motion.button
              onClick={() => dispatch({ type: "SHOW_PRESTIGE", show: false })}
              className="flex-1 py-4 px-6 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold text-white transition-colors border border-gray-600"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Cancelar
            </motion.button>

            <motion.button
              onClick={handlePrestige}
              disabled={!canPrestige}
              className={`flex-1 py-4 px-6 rounded-xl font-bold transition-all border-2 ${
                canPrestige
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg shadow-purple-500/25 border-purple-400"
                  : "bg-gray-800 text-gray-500 cursor-not-allowed border-gray-600"
              }`}
              whileHover={canPrestige ? { scale: 1.02 } : {}}
              whileTap={canPrestige ? { scale: 0.98 } : {}}
            >
              {canPrestige ? (
                <div className="flex items-center justify-center space-x-2">
                  <Crown className="w-5 h-5" />
                  <span>RENASCER AGORA!</span>
                </div>
              ) : state.golds < 5 ? (
                `Precisa de ${5 - state.golds} Golds`
              ) : (
                `Precisa alcançar level 10`
              )}
            </motion.button>
          </div>

          {/* Animated background effects */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
            {Array.from({ length: 25 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-purple-400 rounded-full"
                animate={{
                  x: [0, 100, 0],
                  y: [0, -50, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 4 + i * 0.3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
