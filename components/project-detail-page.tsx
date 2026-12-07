"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, ExternalLink, Github, Calendar, Award } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StickyScrollReveal } from "@/components/ui/sticky-scroll-reveal"
import Iridescence from "@/components/ui/iridescence"
import BlurText from "@/components/ui/blur-text"
import dynamic from "next/dynamic"
import type { Project } from "@/lib/projects-data"
import { FEATURED_CASE_STUDIES } from "@/lib/curation"
import { hyperspeedPresets } from "@/components/hyperspeed"
import { FocusCards } from "@/components/ui/focus-cards"
import { CaseStudyCharts } from "@/components/case-study-charts"
import CountUp from "@/components/ui/count-up"
import { usePageTransition } from "@/components/page-transition"
import { cn } from "@/lib/utils"
import { CheckCircle2, Cpu, Database, ShieldCheck, Terminal, Layers, Play, Activity, Bug } from "lucide-react"

const Hyperspeed = dynamic(() => import("@/components/hyperspeed"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />
})

interface ProjectDetailPageProps {
  project: Project
  relatedProjects?: Project[]
}

export default function ProjectDetailPage({ project, relatedProjects = [] }: ProjectDetailPageProps) {
  const [mounted, setMounted] = useState(false)
  const { navigateTo } = usePageTransition()

  useEffect(() => {
    setMounted(true)
  }, [])

  const engineering =
    FEATURED_CASE_STUDIES[project.slug.toLowerCase()] ??
    (project.slug.toLowerCase() === "nexus-ai" ? FEATURED_CASE_STUDIES["kaizen-ai"] : undefined)

  const renderProcessContent = (contentType?: string) => {
    if (!contentType) return null

    switch (contentType) {
      case "gradient-cyan-emerald":
        return (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500 to-emerald-500 text-white rounded-lg">
            <span className="text-lg font-semibold">Research & Planning</span>
          </div>
        )
      case "gradient-orange-yellow":
        return (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-500 to-yellow-500 text-white rounded-lg">
            <span className="text-lg font-semibold">Performance Optimization</span>
          </div>
        )
      case "gradient-purple-pink":
        return (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-lg">
            <span className="text-lg font-semibold">Testing & Deployment</span>
          </div>
        )
      case "gradient-blue-purple":
        return (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-lg">
            <span className="text-lg font-semibold">Requirements Analysis</span>
          </div>
        )
      case "gradient-green-teal":
        return (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-500 to-teal-500 text-white rounded-lg">
            <span className="text-lg font-semibold">Frontend Implementation</span>
          </div>
        )
      case "gradient-red-orange":
        return (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-lg">
            <span className="text-lg font-semibold">Launch & Scaling</span>
          </div>
        )
      case "image":
        return (
          <div className="flex h-full w-full items-center justify-center text-white">
            <img
              src="/placeholder.svg?height=300&width=300"
              width={300}
              height={300}
              className="h-full w-full object-cover rounded-lg"
              alt="Project implementation"
            />
          </div>
        )
      default:
        if (contentType.startsWith("/") || contentType.startsWith("http")) {
          return (
            <div className="flex h-full w-full items-center justify-center bg-zinc-950 rounded-lg overflow-hidden">
              <img
                src={contentType}
                className="h-full w-full object-cover"
                alt="Process stage screenshot"
              />
            </div>
          )
        }
        return (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-600 to-gray-800 text-white rounded-lg">
            <span className="text-lg font-semibold">Process Step</span>
          </div>
        )
    }
  }

  const processContent =
    project.process?.map((step) => ({
      title: step.title,
      description: step.description,
      content: renderProcessContent(step.contentType),
    })) || []

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section with Hyperspeed Background */}
      <section className="relative h-[90vh] md:h-screen flex items-center justify-center overflow-hidden">
        <Hyperspeed effectOptions={hyperspeedPresets.two} className="absolute inset-0 z-0" />
        
        {/* Bottom Blend Overlay to match homepage */}
        <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-[1]" />
        
        <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Status Badge */}
            <div className="mb-6 md:mb-8 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className={cn(
                  "inline-flex items-center space-x-3 backdrop-blur-xl border rounded-full px-5 py-2.5 uppercase tracking-widest text-[10px] md:text-xs font-bold",
                  project.status === "ACTIVE" ? "bg-green-500/10 border-green-500/20 text-green-400" :
                  project.status === "BUILDING" ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-500" :
                  project.status === "ARCHIVED" ? "bg-slate-400/10 border-slate-400/20 text-slate-400" :
                  project.status === "DOWN" ? "bg-red-500/10 border-red-500/20 text-red-400" :
                  "bg-blue-500/10 border-blue-500/20 text-blue-400"
                )}
              >
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full animate-pulse",
                  project.status === "ACTIVE" ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" :
                  project.status === "BUILDING" ? "bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]" :
                  project.status === "ARCHIVED" ? "bg-slate-400 shadow-[0_0_10px_rgba(148,163,184,0.5)]" :
                  project.status === "DOWN" ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" :
                  "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                )}></div>
                <span>
                  {project.status} <span className="mx-2 opacity-20 text-white">•</span> {project.category}
                </span>
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl md:text-8xl font-bold mb-6 tracking-tighter bg-gradient-to-b from-white via-white to-white/20 bg-clip-text text-transparent px-2"
            >
              {project.title}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
            >
              {project.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                variant="outline"
                onClick={() => navigateTo("/projects")}
                className="w-full sm:w-auto bg-black/50 backdrop-blur-md border-white/10 text-white hover:bg-white/10 rounded-full px-8 py-6 text-xs md:text-sm font-bold tracking-widest uppercase transition-all"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Projects
              </Button>
              
              {project.demoUrl && (
                <Button 
                  asChild 
                  className="w-full sm:w-auto bg-white text-black hover:bg-gray-200 rounded-full px-10 py-6 text-xs md:text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all hover:scale-105 active:scale-95"
                >
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Launch Experience
                  </a>
                </Button>
              )}
              
              {project.githubUrl && (
                <Button
                  variant="outline"
                  asChild
                  className="w-full sm:w-auto bg-white/5 backdrop-blur-md border-white/10 text-white hover:bg-white/10 rounded-full px-8 py-6 text-xs md:text-sm font-bold tracking-widest uppercase transition-all"
                >
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </a>
                </Button>
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce z-10"
        >
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* Project Overview */}
      <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-white/[0.02] blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:w-2/3"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-px bg-white/20" />
                <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-white/30">The Challenge</h2>
              </div>
              
              <h3 className="text-4xl md:text-5xl font-bold mb-10 tracking-tight leading-tight">
                Solving complex <span className="italic font-light text-white/40">digital problems</span> through research & design.
              </h3>
              
              <div className="space-y-6 text-xl text-gray-400 font-light leading-relaxed max-w-4xl">
                {project.longDescription.split('\n\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:w-1/3 w-full grid grid-cols-1 gap-6"
            >
              {/* Info Cards */}
              {[
                { label: "Category", value: project.category, icon: <Calendar className="w-4 h-4 text-white/40" /> },
                { label: "Status", value: project.status, icon: <Award className="w-4 h-4 text-white/40" /> },
                { label: "Year", value: project.date.split(' ')[1], icon: <div className="w-4 h-4 flex items-center justify-center text-[10px] font-bold text-white/40 border border-white/20 rounded">YR</div> },
              ].map((info, i) => (
                <div 
                  key={i}
                  className="group relative p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      {info.icon}
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/20">{info.label}</span>
                    </div>
                    <p className="text-lg font-medium text-white/90">{info.value}</p>
                  </div>
                </div>
              ))}
              
              {/* Tags Cloud */}
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/20 mb-4 block">Focus Areas</span>
                <div className="flex flex-wrap gap-2">
                  {project.tags?.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold tracking-wider text-white/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Large Video or Image Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="mt-24 relative group"
          >
            <div className="absolute -inset-4 bg-gradient-to-b from-white/10 to-transparent blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-1000" />
            {engineering?.videoDemo ? (
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
                <div className="flex items-center justify-between px-6 py-3 border-b border-white/10 bg-black/60 backdrop-blur-sm">
                  <div className="flex items-center gap-2.5">
                    <Play className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-300">
                      Live Product Walkthrough Capture
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">1920x934 · MP4</span>
                </div>
                <video
                  src={engineering.videoDemo.src}
                  poster={engineering.videoDemo.poster || project.heroImage || project.image}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-video object-cover bg-black"
                />
                <div className="px-6 py-4 border-t border-white/5 bg-black/70">
                  <p className="text-xs text-zinc-400 font-light">{engineering.videoDemo.caption}</p>
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-3xl border border-white/10">
                <img
                  src={project.heroImage || project.image}
                  alt={project.title}
                  className="w-full aspect-video object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Engineering Architecture & Technical Decisions (For Featured Case Studies) */}
      {engineering && (
        <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-zinc-950/40">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-px bg-emerald-400" />
                  <span className="text-[10px] font-mono font-bold tracking-[0.3em] uppercase text-emerald-400">
                    System Architecture & Engineering Decisions
                  </span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                  Engineering <span className="text-white/40 font-light italic">Deep Dive</span>
                </h2>
              </div>
              <p className="text-zinc-400 text-sm max-w-md font-light leading-relaxed">
                Core architectural choices, technical trade-offs, failure modes, and debugging challenges tackled during development.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {/* System Design Highlights */}
              <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                  <Layers className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-bold text-white">System Design & Data Flow</h3>
                </div>
                <ul className="space-y-4">
                  {engineering.systemDesign.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300 font-light leading-relaxed">
                      <span className="text-xs font-mono text-cyan-400 mt-0.5">0{idx + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Debugging & Reliability */}
              <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                  <Terminal className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-bold text-white">Debugging & Reliability</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1.5">
                      Crucial Debugging Challenge
                    </span>
                    <p className="text-sm text-zinc-300 font-light leading-relaxed">
                      {engineering.debuggingChallenge}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block mb-1.5">
                      Security & Reliability Guarantees
                    </span>
                    <p className="text-sm text-zinc-300 font-light leading-relaxed">
                      {engineering.securityAndReliability}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Architectural Trade-offs Matrix */}
            <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.02] mb-12">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <Cpu className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-bold text-white">Technical Trade-Offs & Decisions</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {engineering.technicalDecisions.map((decision, idx) => (
                  <div key={idx} className="p-5 rounded-xl border border-white/5 bg-black/40 space-y-2.5">
                    <h4 className="text-sm font-semibold text-white">{decision.decision}</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed font-light">
                      <strong className="text-zinc-300 font-medium">Rationale:</strong> {decision.rationale}
                    </p>
                    <p className="text-xs text-zinc-500 leading-relaxed font-light">
                      <strong className="text-zinc-400 font-medium">Trade-off:</strong> {decision.tradeOff}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* User Issues Found & Engineering Resolutions (When Present) */}
            {engineering.userIssuesResolved && engineering.userIssuesResolved.length > 0 && (
              <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.02] mb-12">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Bug className="w-5 h-5 text-rose-400" />
                    <h3 className="text-lg font-bold text-white">User Friction & Production Bug Postmortems</h3>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    Field Testing & Git Telemetry
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {engineering.userIssuesResolved.map((item, idx) => (
                    <div key={idx} className="p-5 rounded-xl border border-white/5 bg-black/50 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-sm font-semibold text-white">{item.issue}</h4>
                        <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-300">
                          {item.evidence}
                        </span>
                      </div>
                      <p className="text-xs text-rose-300/80 leading-relaxed font-light">
                        <strong className="text-zinc-300 font-medium">Root Cause:</strong> {item.rootCause}
                      </p>
                      <p className="text-xs text-zinc-400 leading-relaxed font-light">
                        <strong className="text-emerald-300 font-medium">Resolution:</strong> {item.resolution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Architecture Diagrams & System Pipelines (When Present) */}
            {engineering.diagrams && engineering.diagrams.length > 0 && (
              <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.02] mb-12">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Database className="w-5 h-5 text-cyan-400" />
                    <h3 className="text-lg font-bold text-white">Architecture & Verification Diagrams</h3>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    Verified System Specs
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-8">
                  {engineering.diagrams.map((diagram, idx) => (
                    <div key={idx} className="rounded-2xl border border-white/10 bg-black/60 overflow-hidden">
                      <div className="px-6 py-4 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-mono tracking-widest text-cyan-400 block uppercase">
                            {diagram.subtitle}
                          </span>
                          <h4 className="text-base font-semibold text-white">{diagram.title}</h4>
                        </div>
                      </div>
                      <div className="bg-white p-4 md:p-6 flex items-center justify-center">
                        <img
                          src={diagram.src}
                          alt={diagram.title}
                          className="w-full max-h-[520px] object-contain"
                        />
                      </div>
                      <div className="px-6 py-4 bg-zinc-950/80">
                        <p className="text-xs text-zinc-400 font-light leading-relaxed">{diagram.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Product Screenshots Gallery (When Present) */}
            {engineering.screenshots && engineering.screenshots.length > 0 && (
              <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.02] mb-12">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Layers className="w-5 h-5 text-emerald-400" />
                    <h3 className="text-lg font-bold text-white">Verified Interface & Feature Gallery</h3>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    Production Captures
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {engineering.screenshots.map((shot, idx) => (
                    <div key={idx} className="rounded-xl border border-white/10 bg-black/50 overflow-hidden group">
                      <div className="aspect-video overflow-hidden bg-zinc-950 border-b border-white/5">
                        <img
                          src={shot.src}
                          alt={shot.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="p-5 space-y-1.5">
                        <h4 className="text-sm font-semibold text-white">{shot.title}</h4>
                        <p className="text-xs text-zinc-400 font-light leading-relaxed">{shot.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Relevance to Forward Deployed Engineering */}
            <div className="p-6 md:p-8 rounded-2xl border border-emerald-500/20 bg-emerald-950/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                  Product & Forward Deployed Engineering Relevance
                </span>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  {engineering.fdeRelevance}
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-mono text-emerald-300">Production Verified</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Technologies */}
      <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-8 h-px bg-white/40" />
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/40">Stack</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Technical <span className="text-white/30 font-light italic">Foundations</span></h2>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-white/40 text-sm font-mono max-w-xs text-right hidden md:block"
            >
              A curated selection of tools and frameworks used to bring this vision to life.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {project.technologies?.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group relative p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 text-center"
              >
                <div className="relative z-10">
                  <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">{tech}</span>
                </div>
                {/* Micro-glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      {processContent.length > 0 && (
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.01] blur-[150px] rounded-full pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-8 h-px bg-white/40" />
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/40">Execution</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">The Development <span className="italic font-light text-white/40">Journey</span></h2>
              <p className="text-gray-500 text-sm md:text-base max-w-2xl font-light">From initial research to final deployment—how we built it.</p>
            </motion.div>
            
            <div className="rounded-3xl border border-white/5 bg-white/[0.02] p-4 md:p-8 overflow-hidden backdrop-blur-sm">
              <StickyScrollReveal content={processContent} />
            </div>
          </div>
        </section>
      )}

      {/* Challenges & Solutions */}
      <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight">Crucial <span className="text-red-400/60 font-light italic">Obstacles</span></h3>
              </div>
              <div className="space-y-4">
                {project.challenges?.map((challenge, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group relative p-6 rounded-2xl bg-red-950/5 border border-red-900/10 hover:border-red-500/20 transition-all duration-300"
                  >
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed font-light">{challenge}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight">Technical <span className="text-green-400/60 font-light italic">Resolutions</span></h3>
              </div>
              <div className="space-y-4">
                {project.solutions?.map((solution, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group relative p-6 rounded-2xl bg-green-950/5 border border-green-900/10 hover:border-green-500/20 transition-all duration-300"
                  >
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed font-light">{solution}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
            >
              <Award className="w-4 h-4 text-white/60" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/60">Outcomes & Impact</span>
            </motion.div>
            <h2 className="text-4xl md:text-7xl font-bold tracking-tight mb-6 text-white/90 underline-offset-8 decoration-white/10">The <span className="italic font-light text-white/40">Impact</span> & Results</h2>
          </div>

          {project.metrics && project.metrics.length > 0 ? (
            <>
              <CaseStudyCharts metrics={project.metrics} />
              {engineering?.benchmarks && engineering.benchmarks.length > 0 && (
                <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
                  <div className="px-6 py-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <Activity className="w-4 h-4 text-emerald-400" />
                      <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                        Per-Subject Evaluation Telemetry (evaluation_results.json)
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-emerald-400">
                      6/6 Full-Paper Pass · 8.4 tok/s Mean · 184.2s Total
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-white/10 bg-black/40 text-zinc-400 font-mono uppercase">
                        <tr>
                          <th className="py-3.5 px-6">Subject</th>
                          <th className="py-3.5 px-6">Evaluated Topic</th>
                          <th className="py-3.5 px-6">Scheme</th>
                          <th className="py-3.5 px-6">SLM Latency</th>
                          <th className="py-3.5 px-6">Jaccard PYQ Match</th>
                          <th className="py-3.5 px-6">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-zinc-300">
                        {engineering.benchmarks.map((row, idx) => (
                          <tr key={idx} className="hover:bg-white/[0.02]">
                            <td className="py-3.5 px-6 font-medium text-white">{row.subject}</td>
                            <td className="py-3.5 px-6 text-zinc-400">{row.topic}</td>
                            <td className="py-3.5 px-6 font-mono">{row.marks} Marks</td>
                            <td className="py-3.5 px-6 font-mono">{row.latencySec.toFixed(1)}s</td>
                            <td className="py-3.5 px-6 font-mono text-cyan-300">{row.pyqMatchPct.toFixed(1)}%</td>
                            <td className="py-3.5 px-6">
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-300">
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.results && project.results.length > 0 ? (
                project.results.map((result, index) => (
                  <div key={index} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
                    <div className="w-2 h-2 rounded-full bg-white/40 mb-4" />
                    <p className="text-sm text-gray-300 leading-relaxed font-light">{result}</p>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center p-8 rounded-2xl bg-white/[0.02] border border-white/5">
                  <p className="text-white/40 font-mono text-sm">Delivered with responsive design, performance optimization, and custom component architecture.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
 
      {/* Call to Action Section */}
      <section className="relative py-24 md:py-40 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-black overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] blur-[120px] rounded-full" />
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
              READY TO START YOUR<br />NEXT <span className="italic font-light text-white/50">BIG THING?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-500 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Whether you're looking for a partner in design or technical depth, I'm here to bring your vision to life.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex justify-center"
            >
              <Button
                onClick={() => navigateTo("/contact")}
                className="group relative overflow-hidden bg-white text-black rounded-full px-10 py-8 md:px-12 md:py-10 text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase hover:bg-white/90 transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  WORK WITH ME
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Related Projects - Infinite Loop Section */}
      {relatedProjects.length > 0 && (
        <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden">
          {/* Silk background overlay for texture */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
            style={{ 
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
            }} 
          />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex justify-between items-end mb-16 px-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-px bg-white/40" />
                  <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/40">Discovery</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight italic opacity-80">Keep Exploring</h2>
              </motion.div>
              
              <Button
                variant="outline"
                onClick={() => navigateTo("/projects")}
                className="hidden md:flex bg-white/5 border-white/10 rounded-full px-6 py-4 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all"
              >
                View Archive
              </Button>
            </div>
            
            <FocusCards 
              cards={relatedProjects.map(p => ({
                ...p,
                src: p.image,
                href: `/projects/${p.slug}`
              }))} 
            />
          </div>
        </section>
      )}
    </div>
  )
}
