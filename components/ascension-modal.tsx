"use client"

import { useGame } from "@/contexts/game-context"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Sparkles, TrendingUp, Zap, Target, DollarSign, Play, Bot, Crown } from "lucide-react"

interface AscensionModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AscensionModal({ isOpen, onClose }: AscensionModalProps) {
  const { state, dispatch } = useGame()
  const [showConfirmation, setShowConfirmation] = useState(false)

  if (!isOpen) return null

  const gemsToGain = Math.floor(Math.sqrt(state.ascension.totalBlocksBroken / 1000000))
  const nextGemAt = Math.pow(Math.floor(Math.sqrt(state.ascension.totalBlocksBroken / 1000000)) + 1, 2) * 1000000
  const progressToNext = (state.ascension.totalBlocksBroken / nextGemAt) * 100

  const ascensionUpgrades = [
    {
      id: "moneyMultiplier",
      name: "Multiplicador de Dinheiro",
      description: "Aumenta o dinheiro ganho em 20% por nível",
      icon: DollarSign,
      cost: Math.floor(Math.pow(1.5, state.ascension.permanentUpgrades.moneyMultiplier - 1)),
      currentLevel: state.ascension.permanentUpgrades.moneyMultiplier - 1,
      effect: `+${(state.ascension.permanentUpgrades.moneyMultiplier - 1) * 20}% dinheiro`,
      color: "text-green-400",
    },
    {
      id: "damageMultiplier",
      name: "Força das Bolas",
      description: "Aumenta o dano de todas as bolas em 15% por nível",
      icon: Zap,
      cost: Math.floor(Math.pow(1.6, state.ascension.permanentUpgrades.damageMultiplier - 1)),
      currentLevel: state.ascension.permanentUpgrades.damageMultiplier - 1,
      effect: `+${(state.ascension.permanentUpgrades.damageMultiplier - 1) * 15}% dano`,
      color: "text-red-400",
    },
    {
      id: "criticalChance",
      name: "Chance Crítica",
      description: "Aumenta a chance de acerto crítico em 2% por nível",
      icon: Target,
      cost: Math.floor(Math.pow(1.8, state.ascension.permanentUpgrades.criticalChance / 2)),
      currentLevel: state.ascension.permanentUpgrades.criticalChance / 2,
      effect: `${state.ascension.permanentUpgrades.criticalChance}% chance crítica`,
      color: "text-yellow-400",
    },
    {
      id: "startingMoney",
      name: "Dinheiro Inicial",
      description: "Começa cada run com +$500 por nível",
      icon: Play,
      cost: Math.floor(Math.pow(2, state.ascension.permanentUpgrades.startingMoney / 500)),
      currentLevel: state.ascension.permanentUpgrades.startingMoney / 500,
      effect: `$${state.ascension.permanentUpgrades.startingMoney} inicial`,
      color: "text-blue-400",
    },
    {
      id: "startingBalls",
      name: "Bolas Iniciais",
      description: "Começa cada run com +1 bola por nível",
      icon: TrendingUp,
      cost: Math.floor(Math.pow(3, state.ascension.permanentUpgrades.startingBalls)),
      currentLevel: state.ascension.permanentUpgrades.startingBalls,
      effect: `+${state.ascension.permanentUpgrades.startingBalls} bolas iniciais`,
      color: "text-purple-400",
    },
    {
      id: "autoUpgrades",
      name: "Upgrades Automáticos",
      description: "Compra automaticamente upgrades básicos",
      icon: Bot,
      cost: 50,
      currentLevel: state.ascension.permanentUpgrades.autoUpgrades ? 1 : 0,
      effect: state.ascension.permanentUpgrades.autoUpgrades ? "Ativo" : "Inativo",
      color: "text-cyan-400",
    },
  ]

  const handleAscend = () => {
    dispatch({ type: "ASCEND" })
    setShowConfirmation(false)
    onClose()
  }

  const handleBuyUpgrade = (upgrade: any) => {
    if (state.ascension.ascensionGems >= upgrade.cost) {
      let value = 0.2 // Default for multipliers

      if (upgrade.id === "criticalChance") value = 2
      else if (upgrade.id === "startingMoney") value = 500
      else if (upgrade.id === "startingBalls") value = 1
      else if (upgrade.id === "autoUpgrades") value = 1
      else if (upgrade.id === "damageMultiplier") value = 0.15

      dispatch({
        type: "BUY_ASCENSION_UPGRADE",
        upgrade: upgrade.id,
        cost: upgrade.cost,
        value: value,
      })
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-purple-900/95 via-blue-900/95 to-indigo-900/95 rounded-2xl border border-purple-500/30 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header Cósmico */}
        <div className="relative p-6 border-b border-purple-500/30">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-t-2xl" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Crown className="w-8 h-8 text-yellow-400" />
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-purple-400 bg-clip-text text-transparent">
                  Portal de Ascensão
                </h2>
                <p className="text-purple-200">Transcenda seus limites mortais</p>
              </div>
            </div>
            <Button
              onClick={onClose}
              variant="ghost"
              className="text-purple-200 hover:text-white hover:bg-purple-800/50"
            >
              ✕
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Estatísticas de Ascensão */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gradient-to-br from-purple-800/50 to-blue-800/50 border-purple-500/30">
              <CardContent className="p-4 text-center">
                <Sparkles className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-yellow-400">{state.ascension.ascensionGems}</div>
                <div className="text-sm text-purple-200">Gemas de Prestígio</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-800/50 to-indigo-800/50 border-blue-500/30">
              <CardContent className="p-4 text-center">
                <TrendingUp className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-400">{state.ascension.ascensionLevel}</div>
                <div className="text-sm text-blue-200">Nível de Ascensão</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-800/50 to-teal-800/50 border-green-500/30">
              <CardContent className="p-4 text-center">
                <Target className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-400">
                  {state.ascension.totalBlocksBroken.toLocaleString()}
                </div>
                <div className="text-sm text-green-200">Blocos Quebrados</div>
              </CardContent>
            </Card>
          </div>

          {/* Próxima Ascensão */}
          {gemsToGain > 0 && (
            <Card className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 border-yellow-500/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-yellow-400">Ascensão Disponível!</h3>
                    <p className="text-yellow-200">Você ganhará {gemsToGain} Gemas de Prestígio</p>
                  </div>
                  <Button
                    onClick={() => setShowConfirmation(true)}
                    className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white font-bold px-6 py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all"
                  >
                    <Crown className="w-5 h-5 mr-2" />
                    ASCENDER
                  </Button>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-yellow-200">Progresso para próxima gema:</span>
                    <span className="text-yellow-400">{Math.min(progressToNext, 100).toFixed(1)}%</span>
                  </div>
                  <Progress value={Math.min(progressToNext, 100)} className="h-2" />
                  <div className="text-xs text-yellow-300 text-center">
                    {nextGemAt.toLocaleString()} blocos para próxima gema
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Separator className="bg-purple-500/30" />

          {/* Loja de Melhorias Ascendentes */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Melhorias Ascendentes
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ascensionUpgrades.map((upgrade) => {
                const canAfford = state.ascension.ascensionGems >= upgrade.cost
                const isMaxed = upgrade.id === "autoUpgrades" && upgrade.currentLevel >= 1

                return (
                  <Card
                    key={upgrade.id}
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-600/30 hover:border-purple-500/50 transition-all"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <upgrade.icon className={`w-6 h-6 ${upgrade.color}`} />
                          <div>
                            <h4 className="font-bold text-white">{upgrade.name}</h4>
                            <Badge variant="outline" className="text-xs">
                              Nível {upgrade.currentLevel}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-yellow-400">
                            {isMaxed ? "MÁXIMO" : `${upgrade.cost} 💎`}
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-gray-300 mb-2">{upgrade.description}</p>
                      <p className="text-sm font-bold mb-3" style={{ color: upgrade.color.replace("text-", "") }}>
                        Efeito Atual: {upgrade.effect}
                      </p>

                      <Button
                        onClick={() => handleBuyUpgrade(upgrade)}
                        disabled={!canAfford || isMaxed}
                        className={`w-full ${
                          canAfford && !isMaxed
                            ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500"
                            : "bg-gray-600 cursor-not-allowed"
                        }`}
                      >
                        {isMaxed ? "MÁXIMO" : canAfford ? "MELHORAR" : "SEM GEMAS"}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>

        {/* Modal de Confirmação */}
        {showConfirmation && (
          <div className="absolute inset-0 bg-black/90 flex items-center justify-center rounded-2xl">
            <Card className="bg-gradient-to-br from-red-900/95 to-purple-900/95 border-red-500/50 max-w-md mx-4">
              <CardHeader>
                <CardTitle className="text-center text-red-400 flex items-center justify-center gap-2">
                  <Crown className="w-6 h-6" />
                  Confirmação de Ascensão
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center space-y-2">
                  <p className="text-white font-bold">Ascender resetará TODO o seu progresso atual!</p>
                  <p className="text-red-200">
                    Você ganhará <span className="text-yellow-400 font-bold">{gemsToGain} Gemas de Prestígio</span>
                  </p>
                  <p className="text-gray-300 text-sm">
                    Seu dinheiro, bolas, nível e upgrades serão perdidos, mas você ficará permanentemente mais forte.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => setShowConfirmation(false)}
                    variant="outline"
                    className="flex-1 border-gray-500 text-gray-300 hover:bg-gray-800"
                  >
                    Cancelar
                  </Button>
                  <Button
                    onClick={handleAscend}
                    className="flex-1 bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white font-bold"
                  >
                    ASCENDER!
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
