"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useGame } from "@/contexts/game-context"
import {
  Zap,
  Target,
  Bolt,
  Clock,
  Star,
  Shield,
  Gem,
  Rocket,
  Eye,
  Heart,
  Gauge,
  Infinity,
  Tornado,
  Crown,
  Atom,
  Hexagon,
  CloudLightningIcon as Thunder,
  FlameIcon as Fire,
  IceCreamConeIcon as Ice,
  Mountain,
  Compass,
  Sword,
  ShieldCheck,
  Wand2,
  Sparkle,
  Stars,
  SpaceIcon as Galaxy,
  Sunrise,
} from "lucide-react"

type SkillRarity = "common" | "uncommon" | "rare" | "epic" | "legendary" | "mystic"
type SkillCategory = "offense" | "defense" | "utility" | "elemental" | "prestige" | "transcendent"

interface Skill {
  id: string
  name: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  cost: number
  maxLevel: number
  currentLevel: number
  unlocked: boolean
  prerequisites: string[]
  position: { x: number; y: number }
  rarity: SkillRarity
  category: SkillCategory
  effects?: string[]
}

export default function SkillTree() {
  const { state, dispatch } = useGame()
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | "all">("all")

  const skills: Skill[] = [
    // OFFENSE CATEGORY - Focado em dano e destruição de blocos
    {
      id: "ball_power",
      name: "Poder da Bola",
      description: "Aumenta o dano base de todas as bolas em 25% por nível",
      icon: Zap,
      cost: 3,
      maxLevel: 15,
      currentLevel: state.skillTree?.ball_power || 0,
      unlocked: true,
      prerequisites: [],
      position: { x: 50, y: 80 },
      rarity: "common",
      category: "offense",
      effects: ["Dano +25%", "Crítico +5%"],
    },
    {
      id: "critical_hit",
      name: "Golpe Crítico",
      description: "15% chance de causar 200% de dano por nível",
      icon: Target,
      cost: 7,
      maxLevel: 12,
      currentLevel: state.skillTree?.critical_hit || 0,
      unlocked: (state.skillTree?.ball_power || 0) >= 3,
      prerequisites: ["ball_power"],
      position: { x: 50, y: 140 },
      rarity: "uncommon",
      category: "offense",
      effects: ["Chance Crítico +15%", "Dano Crítico +50%"],
    },
    {
      id: "block_breaker",
      name: "Quebra-Blocos",
      description: "Chance de destruir blocos instantaneamente",
      icon: Rocket,
      cost: 12,
      maxLevel: 10,
      currentLevel: state.skillTree?.block_breaker || 0,
      unlocked: (state.skillTree?.critical_hit || 0) >= 4,
      prerequisites: ["critical_hit"],
      position: { x: 50, y: 200 },
      rarity: "rare",
      category: "offense",
      effects: ["Destruição instantânea +10%", "Dano extra +25%"],
    },
    {
      id: "chain_destruction",
      name: "Destruição em Cadeia",
      description: "Blocos destruídos causam dano em área",
      icon: Tornado,
      cost: 20,
      maxLevel: 8,
      currentLevel: state.skillTree?.chain_destruction || 0,
      unlocked: (state.skillTree?.block_breaker || 0) >= 3,
      prerequisites: ["block_breaker"],
      position: { x: 50, y: 260 },
      rarity: "epic",
      category: "offense",
      effects: ["Dano em área", "Raio +50px"],
    },
    {
      id: "annihilation",
      name: "Aniquilação",
      description: "Ataques podem destruir linhas inteiras de blocos",
      icon: Hexagon,
      cost: 40,
      maxLevel: 5,
      currentLevel: state.skillTree?.annihilation || 0,
      unlocked: (state.skillTree?.chain_destruction || 0) >= 3,
      prerequisites: ["chain_destruction"],
      position: { x: 50, y: 320 },
      rarity: "legendary",
      category: "offense",
      effects: ["Destruição em linha", "Chance +20%"],
    },

    // DEFENSE CATEGORY - Focado em proteção e resistência das bolas
    {
      id: "ball_durability",
      name: "Durabilidade",
      description: "Bolas resistem mais a colisões e duram mais tempo",
      icon: Shield,
      cost: 5,
      maxLevel: 12,
      currentLevel: state.skillTree?.ball_durability || 0,
      unlocked: true,
      prerequisites: [],
      position: { x: 150, y: 80 },
      rarity: "common",
      category: "defense",
      effects: ["Resistência +50%", "Duração +25%"],
    },
    {
      id: "bounce_mastery",
      name: "Maestria do Ricochete",
      description: "Melhora o controle e precisão dos ricochetes",
      icon: Heart,
      cost: 8,
      maxLevel: 10,
      currentLevel: state.skillTree?.bounce_mastery || 0,
      unlocked: (state.skillTree?.ball_durability || 0) >= 3,
      prerequisites: ["ball_durability"],
      position: { x: 150, y: 140 },
      rarity: "uncommon",
      category: "defense",
      effects: ["Precisão +30%", "Controle +25%"],
    },
    {
      id: "energy_shield",
      name: "Escudo de Energia",
      description: "Bolas ganham escudo que absorve impactos",
      icon: ShieldCheck,
      cost: 15,
      maxLevel: 8,
      currentLevel: state.skillTree?.energy_shield || 0,
      unlocked: (state.skillTree?.bounce_mastery || 0) >= 4,
      prerequisites: ["bounce_mastery"],
      position: { x: 150, y: 200 },
      rarity: "rare",
      category: "defense",
      effects: ["Escudo +100 HP", "Regeneração +10/s"],
    },
    {
      id: "phase_shift",
      name: "Mudança de Fase",
      description: "Bolas podem atravessar obstáculos temporariamente",
      icon: Mountain,
      cost: 25,
      maxLevel: 6,
      currentLevel: state.skillTree?.phase_shift || 0,
      unlocked: (state.skillTree?.energy_shield || 0) >= 3,
      prerequisites: ["energy_shield"],
      position: { x: 150, y: 260 },
      rarity: "epic",
      category: "defense",
      effects: ["Atravessar obstáculos", "Duração 2s"],
    },
    {
      id: "immortal_ball",
      name: "Bola Imortal",
      description: "Bolas nunca são perdidas, sempre retornam",
      icon: Sunrise,
      cost: 50,
      maxLevel: 4,
      currentLevel: state.skillTree?.immortal_ball || 0,
      unlocked: (state.skillTree?.phase_shift || 0) >= 3,
      prerequisites: ["phase_shift"],
      position: { x: 150, y: 320 },
      rarity: "legendary",
      category: "defense",
      effects: ["Nunca perde bolas", "Retorno automático"],
    },

    // UTILITY CATEGORY - Focado em velocidade, eficiência e mecânicas úteis
    {
      id: "ball_speed",
      name: "Velocidade da Bola",
      description: "Aumenta a velocidade das bolas em 20% por nível",
      icon: Bolt,
      cost: 4,
      maxLevel: 15,
      currentLevel: state.skillTree?.ball_speed || 0,
      unlocked: true,
      prerequisites: [],
      position: { x: 250, y: 80 },
      rarity: "common",
      category: "utility",
      effects: ["Velocidade +20%", "Agilidade +10%"],
    },
    {
      id: "efficiency",
      name: "Eficiência de Custos",
      description: "Reduz custos de upgrades e aumenta ganhos",
      icon: Gauge,
      cost: 6,
      maxLevel: 12,
      currentLevel: state.skillTree?.efficiency || 0,
      unlocked: (state.skillTree?.ball_speed || 0) >= 3,
      prerequisites: ["ball_speed"],
      position: { x: 250, y: 140 },
      rarity: "uncommon",
      category: "utility",
      effects: ["Custo -25%", "Ganhos +25%"],
    },
    {
      id: "multi_ball",
      name: "Multi-Bola",
      description: "Chance de spawnar bolas extras durante o jogo",
      icon: Eye,
      cost: 18,
      maxLevel: 8,
      currentLevel: state.skillTree?.multi_ball || 0,
      unlocked: (state.skillTree?.efficiency || 0) >= 4,
      prerequisites: ["efficiency"],
      position: { x: 250, y: 200 },
      rarity: "rare",
      category: "utility",
      effects: ["Bolas extras +1", "Chance +15%"],
    },
    {
      id: "time_dilation",
      name: "Dilatação Temporal",
      description: "Controla o tempo para melhor precisão",
      icon: Clock,
      cost: 30,
      maxLevel: 6,
      currentLevel: state.skillTree?.time_dilation || 0,
      unlocked: (state.skillTree?.multi_ball || 0) >= 3,
      prerequisites: ["multi_ball"],
      position: { x: 250, y: 260 },
      rarity: "epic",
      category: "utility",
      effects: ["Slow motion", "Precisão +100%"],
    },
    {
      id: "perfect_aim",
      name: "Mira Perfeita",
      description: "Controle absoluto sobre trajetória das bolas",
      icon: Compass,
      cost: 60,
      maxLevel: 4,
      currentLevel: state.skillTree?.perfect_aim || 0,
      unlocked: (state.skillTree?.time_dilation || 0) >= 3,
      prerequisites: ["time_dilation"],
      position: { x: 250, y: 320 },
      rarity: "legendary",
      category: "utility",
      effects: ["Controle total", "Trajetória perfeita"],
    },

    // ELEMENTAL CATEGORY - Elementos que fazem sentido para breakout
    {
      id: "fire_ball",
      name: "Bola de Fogo",
      description: "Bolas causam dano de fogo contínuo aos blocos",
      icon: Fire,
      cost: 8,
      maxLevel: 10,
      currentLevel: state.skillTree?.fire_ball || 0,
      unlocked: true,
      prerequisites: [],
      position: { x: 350, y: 80 },
      rarity: "uncommon",
      category: "elemental",
      effects: ["Dano de fogo +40%", "Queimadura 3s"],
    },
    {
      id: "ice_ball",
      name: "Bola de Gelo",
      description: "Bolas congelam blocos, facilitando destruição",
      icon: Ice,
      cost: 8,
      maxLevel: 10,
      currentLevel: state.skillTree?.ice_ball || 0,
      unlocked: true,
      prerequisites: [],
      position: { x: 400, y: 80 },
      rarity: "uncommon",
      category: "elemental",
      effects: ["Congelamento", "Blocos frágeis +50%"],
    },
    {
      id: "lightning_ball",
      name: "Bola Elétrica",
      description: "Bolas saltam entre blocos próximos",
      icon: Thunder,
      cost: 8,
      maxLevel: 10,
      currentLevel: state.skillTree?.lightning_ball || 0,
      unlocked: true,
      prerequisites: [],
      position: { x: 450, y: 80 },
      rarity: "uncommon",
      category: "elemental",
      effects: ["Salto elétrico", "Alcance +3 blocos"],
    },
    {
      id: "elemental_fusion",
      name: "Fusão Elemental",
      description: "Combina todos os elementos em uma bola suprema",
      icon: Gem,
      cost: 25,
      maxLevel: 8,
      currentLevel: state.skillTree?.elemental_fusion || 0,
      unlocked:
        (state.skillTree?.fire_ball || 0) >= 3 &&
        (state.skillTree?.ice_ball || 0) >= 3 &&
        (state.skillTree?.lightning_ball || 0) >= 3,
      prerequisites: ["fire_ball", "ice_ball", "lightning_ball"],
      position: { x: 400, y: 140 },
      rarity: "rare",
      category: "elemental",
      effects: ["Tri-elemento", "Dano +200%"],
    },
    {
      id: "plasma_ball",
      name: "Bola de Plasma",
      description: "Energia pura que desintegra qualquer bloco",
      icon: Atom,
      cost: 45,
      maxLevel: 6,
      currentLevel: state.skillTree?.plasma_ball || 0,
      unlocked: (state.skillTree?.elemental_fusion || 0) >= 4,
      prerequisites: ["elemental_fusion"],
      position: { x: 400, y: 200 },
      rarity: "epic",
      category: "elemental",
      effects: ["Desintegração", "Ignora resistências"],
    },

    // PRESTIGE CATEGORY - Melhorias para sistema de prestígio
    {
      id: "prestige_bonus",
      name: "Bônus de Prestígio",
      description: "Aumenta multiplicadores de prestígio em 50% por nível",
      icon: Star,
      cost: 15,
      maxLevel: 8,
      currentLevel: state.skillTree?.prestige_bonus || 0,
      unlocked: state.prestige.level > 0,
      prerequisites: [],
      position: { x: 550, y: 80 },
      rarity: "rare",
      category: "prestige",
      effects: ["Multiplicador +50%", "XP extra +25%"],
    },
    {
      id: "eternal_power",
      name: "Poder Eterno",
      description: "Mantém 30% dos upgrades após prestígio",
      icon: Infinity,
      cost: 30,
      maxLevel: 6,
      currentLevel: state.skillTree?.eternal_power || 0,
      unlocked: (state.skillTree?.prestige_bonus || 0) >= 3,
      prerequisites: ["prestige_bonus"],
      position: { x: 550, y: 140 },
      rarity: "epic",
      category: "prestige",
      effects: ["Retenção +30%", "Progressão acelerada"],
    },
    {
      id: "legacy_mastery",
      name: "Maestria Ancestral",
      description: "Cada prestígio aumenta permanentemente todas as habilidades",
      icon: Crown,
      cost: 60,
      maxLevel: 5,
      currentLevel: state.skillTree?.legacy_mastery || 0,
      unlocked: (state.skillTree?.eternal_power || 0) >= 3,
      prerequisites: ["eternal_power"],
      position: { x: 550, y: 200 },
      rarity: "legendary",
      category: "prestige",
      effects: ["Bônus permanente +10%", "Acúmulo infinito"],
    },

    // TRANSCENDENT CATEGORY - Skill final suprema
    {
      id: "breakout_god",
      name: "Deus do Breakout",
      description: "Domínio absoluto sobre todas as mecânicas do jogo",
      icon: Galaxy,
      cost: 500,
      maxLevel: 1,
      currentLevel: state.skillTree?.breakout_god || 0,
      unlocked:
        (state.skillTree?.annihilation || 0) >= 1 &&
        (state.skillTree?.immortal_ball || 0) >= 1 &&
        (state.skillTree?.perfect_aim || 0) >= 1 &&
        (state.skillTree?.plasma_ball || 0) >= 1 &&
        (state.skillTree?.legacy_mastery || 0) >= 1,
      prerequisites: ["annihilation", "immortal_ball", "perfect_aim", "plasma_ball", "legacy_mastery"],
      position: { x: 300, y: 400 },
      rarity: "mystic",
      category: "transcendent",
      effects: ["Poder infinito", "Controle absoluto", "Transcendência total"],
    },
  ]

  const categories = [
    { id: "all", name: "Todas", icon: Stars, color: "text-white" },
    { id: "offense", name: "Ofensiva", icon: Sword, color: "text-red-400" },
    { id: "defense", name: "Defesa", icon: Shield, color: "text-blue-400" },
    { id: "utility", name: "Utilidade", icon: Wand2, color: "text-green-400" },
    { id: "elemental", name: "Elemental", icon: Sparkle, color: "text-purple-400" },
    { id: "prestige", name: "Prestígio", icon: Crown, color: "text-yellow-400" },
    { id: "transcendent", name: "Transcendente", icon: Galaxy, color: "text-pink-400" },
  ]

  const handleSkillUpgrade = (skillId: string) => {
    const skill = skills.find((s) => s.id === skillId)
    if (!skill || !skill.unlocked || skill.currentLevel >= skill.maxLevel) return

    const totalCost = skill.cost * (skill.currentLevel + 1)
    if (state.killPoints < totalCost) return

    dispatch({ type: "UPGRADE_SKILL", skillId, cost: totalCost })
  }

  const getRarityColor = (rarity: SkillRarity) => {
    switch (rarity) {
      case "common":
        return "from-slate-600 to-slate-700 border-slate-400"
      case "uncommon":
        return "from-emerald-600 to-emerald-700 border-emerald-400"
      case "rare":
        return "from-blue-600 to-blue-700 border-blue-400"
      case "epic":
        return "from-purple-600 to-purple-700 border-purple-400"
      case "legendary":
        return "from-orange-500 to-red-600 border-orange-400"
      case "mystic":
        return "from-pink-500 to-violet-600 border-pink-400"
      default:
        return "from-slate-600 to-slate-700 border-slate-400"
    }
  }

  const getRarityGlow = (rarity: SkillRarity) => {
    switch (rarity) {
      case "common":
        return "shadow-slate-400/40"
      case "uncommon":
        return "shadow-emerald-400/50"
      case "rare":
        return "shadow-blue-400/60"
      case "epic":
        return "shadow-purple-400/70"
      case "legendary":
        return "shadow-orange-400/80"
      case "mystic":
        return "shadow-pink-400/90"
      default:
        return "shadow-slate-400/40"
    }
  }

  const filteredSkills =
    selectedCategory === "all" ? skills : skills.filter((skill) => skill.category === selectedCategory)

  return (
    <div className="w-full h-[500px] md:h-[600px] relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 constellation-bg opacity-80"></div>

      <div className="relative z-20 p-2 md:p-4">
        <motion.div
          className="text-center mb-4 md:mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
            ✨ Árvore de Habilidades ✨
          </h1>
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-3 md:mb-4">
            <div className="bg-card/80 backdrop-blur-sm rounded-full px-3 md:px-4 py-1.5 md:py-2 border border-border/50">
              <div className="flex items-center gap-2">
                <Star className="w-3 h-3 md:w-4 md:h-4 text-accent skill-glow" />
                <span className="text-card-foreground font-semibold text-sm md:text-base">
                  Pontos: <span className="text-accent">{state.killPoints}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:flex md:flex-wrap justify-center gap-1 md:gap-2">
            {categories.map((category) => {
              const IconComponent = category.icon
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id as SkillCategory | "all")}
                  className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1.5 md:py-2 rounded-full border transition-all duration-300 text-xs md:text-sm ${
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/30"
                      : "bg-card/60 text-muted-foreground border-border/50 hover:bg-card/80 hover:text-card-foreground"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <IconComponent className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="font-medium">{category.name}</span>
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {selectedCategory === "all" && (
          <div className="flex items-center justify-center h-[300px] md:h-[400px]">
            <div className="text-center">
              <Galaxy className="w-16 h-16 md:w-24 md:h-24 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg md:text-xl font-semibold text-muted-foreground mb-2">Selecione uma Categoria</h3>
              <p className="text-sm md:text-base text-muted-foreground/80">
                Clique em uma das categorias acima para ver e comprar habilidades
              </p>
            </div>
          </div>
        )}

        {selectedCategory !== "all" && (
          <div className="relative h-[380px] md:h-[480px] overflow-auto">
            <div className="space-y-2 md:space-y-3 p-2 md:p-4">
              <AnimatePresence>
                {filteredSkills.map((skill, index) => {
                  const IconComponent = skill.icon
                  const totalCost = skill.cost * (skill.currentLevel + 1)
                  const canAfford = state.killPoints >= totalCost
                  const canUpgrade = skill.unlocked && skill.currentLevel < skill.maxLevel && canAfford

                  return (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className={`relative bg-card/80 backdrop-blur-sm rounded-xl border-2 p-3 md:p-4 transition-all duration-300 ${
                        skill.unlocked
                          ? `${getRarityColor(skill.rarity)} shadow-lg ${getRarityGlow(skill.rarity)} ${canUpgrade ? "hover:shadow-xl cursor-pointer" : "cursor-default"}`
                          : "border-border/50 opacity-60 cursor-not-allowed"
                      }`}
                      onClick={() => canUpgrade && handleSkillUpgrade(skill.id)}
                      whileHover={canUpgrade ? { scale: 1.02 } : {}}
                      whileTap={canUpgrade ? { scale: 0.98 } : {}}
                    >
                      <div className="flex items-start gap-3 md:gap-4">
                        {/* Ícone da skill */}
                        <div
                          className={`relative flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xl border-2 flex items-center justify-center ${
                            skill.unlocked
                              ? `bg-gradient-to-br ${getRarityColor(skill.rarity)} shadow-lg`
                              : "bg-muted border-border"
                          }`}
                        >
                          <IconComponent
                            className={`w-6 h-6 md:w-8 md:h-8 ${skill.unlocked ? "text-white drop-shadow-lg" : "text-muted-foreground"}`}
                          />

                          {/* Badge de nível */}
                          {skill.currentLevel > 0 && (
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 md:w-6 md:h-6 bg-accent rounded-full flex items-center justify-center text-xs font-bold text-accent-foreground border-2 border-background shadow-lg">
                              {skill.currentLevel}
                            </div>
                          )}

                          {/* Indicador de máximo */}
                          {skill.currentLevel >= skill.maxLevel && (
                            <div className="absolute -top-1 -left-1 w-4 h-4 bg-primary rounded-full shadow-lg shadow-primary/50 flex items-center justify-center">
                              <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
                            </div>
                          )}
                        </div>

                        {/* Informações da skill */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-sm md:text-base font-bold text-card-foreground mb-1">{skill.name}</h3>
                              <span
                                className={`text-xs font-medium ${
                                  getRarityColor(skill.rarity).includes("slate")
                                    ? "text-slate-400"
                                    : getRarityColor(skill.rarity).includes("emerald")
                                      ? "text-emerald-400"
                                      : getRarityColor(skill.rarity).includes("blue")
                                        ? "text-blue-400"
                                        : getRarityColor(skill.rarity).includes("purple")
                                          ? "text-purple-400"
                                          : getRarityColor(skill.rarity).includes("orange")
                                            ? "text-orange-400"
                                            : "text-pink-400"
                                }`}
                              >
                                {skill.rarity.charAt(0).toUpperCase() + skill.rarity.slice(1)}
                              </span>
                            </div>

                            {/* Status da skill */}
                            <div className="text-right">
                              <div className="text-xs text-muted-foreground mb-1">Nível</div>
                              <div className="text-sm font-bold text-card-foreground">
                                {skill.currentLevel}/{skill.maxLevel}
                              </div>
                            </div>
                          </div>

                          <p className="text-xs md:text-sm text-muted-foreground mb-3 leading-relaxed">
                            {skill.description}
                          </p>

                          {/* Efeitos */}
                          {skill.effects && (
                            <div className="mb-3">
                              <div className="flex flex-wrap gap-1">
                                {skill.effects.map((effect, i) => (
                                  <span key={i} className="bg-accent/20 text-accent text-xs px-2 py-1 rounded-full">
                                    {effect}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Barra de progresso */}
                          <div className="mb-3">
                            <div className="flex justify-between text-xs text-muted-foreground mb-1">
                              <span>Progresso</span>
                              <span>{Math.round((skill.currentLevel / skill.maxLevel) * 100)}%</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                                style={{ width: `${(skill.currentLevel / skill.maxLevel) * 100}%` }}
                              />
                            </div>
                          </div>

                          {/* Custo e botão */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Star className="w-3 h-3 text-accent" />
                              <span className="text-sm font-semibold text-card-foreground">
                                Custo:{" "}
                                <span className={canAfford ? "text-accent" : "text-destructive"}>{totalCost}</span>
                              </span>
                            </div>

                            {!skill.unlocked && (
                              <div className="text-xs text-destructive font-medium">🔒 Bloqueada</div>
                            )}

                            {skill.currentLevel >= skill.maxLevel && (
                              <div className="text-xs text-primary font-medium">✨ Máximo</div>
                            )}

                            {canUpgrade && (
                              <motion.button
                                className="bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                Melhorar
                              </motion.button>
                            )}
                          </div>

                          {/* Pré-requisitos */}
                          {!skill.unlocked && skill.prerequisites.length > 0 && (
                            <div className="mt-2 pt-2 border-t border-border/50">
                              <div className="text-xs text-muted-foreground">
                                <span className="font-medium">Requer:</span>{" "}
                                {skill.prerequisites.map((p) => skills.find((s) => s.id === p)?.name).join(", ")}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
