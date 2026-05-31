"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ArrowRight, ArrowLeft, CheckCircle2, RotateCcw, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { healthCheckCategories, getRiskLevel, riskLevelConfig } from "@/data/health-check";
import { getIcon } from "@/components/ui/icon-map";

export default function CyberHealthCheckPage() {
  const [started, setStarted] = useState(false);
  const [currentCategory, setCurrentCategory] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [completed, setCompleted] = useState(false);

  const category = healthCheckCategories[currentCategory];
  const totalQuestions = healthCheckCategories.reduce((sum, c) => sum + c.questions.length, 0);
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / totalQuestions) * 100;

  const maxScore = useMemo(
    () => healthCheckCategories.reduce((sum, c) => sum + c.questions.reduce((s, q) => s + q.weight, 0), 0),
    []
  );

  const score = useMemo(
    () =>
      healthCheckCategories.reduce(
        (sum, c) => sum + c.questions.reduce((s, q) => s + (answers[q.id] ? q.weight : 0), 0),
        0
      ),
    [answers]
  );

  const riskLevel = getRiskLevel(score, maxScore);
  const config = riskLevelConfig[riskLevel];

  const categoryScores = useMemo(
    () =>
      healthCheckCategories.map((c) => {
        const max = c.questions.reduce((s, q) => s + q.weight, 0);
        const got = c.questions.reduce((s, q) => s + (answers[q.id] ? q.weight : 0), 0);
        return { title: c.title, score: got, max, pct: Math.round((got / max) * 100) };
      }),
    [answers]
  );

  function toggleAnswer(qId: string) {
    setAnswers((prev) => ({ ...prev, [qId]: !prev[qId] }));
  }

  function nextCategory() {
    if (currentCategory < healthCheckCategories.length - 1) {
      setCurrentCategory((p) => p + 1);
    } else {
      setCompleted(true);
    }
  }

  function prevCategory() {
    if (currentCategory > 0) setCurrentCategory((p) => p - 1);
  }

  function reset() {
    setStarted(false);
    setCurrentCategory(0);
    setAnswers({});
    setCompleted(false);
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <Activity className="w-4 h-4" /> Free Assessment Tool
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              NIFTECH{" "}
              <span className="gradient-text">Cyber Health Check</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">
              Evaluate your organization&apos;s cybersecurity readiness in minutes. Get a clear picture of your risk level and actionable recommendations to strengthen your digital defenses.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          <AnimatePresence mode="wait">
            {/* Start Screen */}
            {!started && !completed && (
              <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-12">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyber-500 to-blue-600 flex items-center justify-center mx-auto mb-8">
                  <ShieldCheck className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-navy-900 mb-4">
                  How Secure Is Your Organization?
                </h2>
                <p className="text-gray-600 max-w-lg mx-auto mb-4">
                  This free assessment evaluates {totalQuestions} key security practices across {healthCheckCategories.length} critical areas. It takes approximately 5 minutes to complete.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-8">
                  {healthCheckCategories.map((c) => {
                    const CIcon = getIcon(c.icon);
                    return (
                      <div key={c.id} className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-center">
                        <CIcon className="w-5 h-5 text-navy-600 mx-auto mb-1.5" />
                        <p className="text-xs font-medium text-navy-800">{c.title}</p>
                      </div>
                    );
                  })}
                </div>
                <Button variant="primary" size="xl" onClick={() => setStarted(true)}>
                  Start Assessment <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <p className="text-xs text-gray-400 mt-4">No sign-up required. Your answers are not stored.</p>
              </motion.div>
            )}

            {/* Assessment Flow */}
            {started && !completed && (
              <motion.div key="assessment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Progress */}
                <div className="mb-8">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-medium text-navy-900">
                      Category {currentCategory + 1} of {healthCheckCategories.length}: {category.title}
                    </span>
                    <span className="text-gray-500">{Math.round(progress)}% complete</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-cyber-500 to-blue-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Category Card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="rounded-2xl border border-gray-200 p-6 lg:p-8"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      {(() => { const CIcon = getIcon(category.icon); return <CIcon className="w-6 h-6 text-cyber-600" />; })()}
                      <h3 className="text-xl font-bold text-navy-900">{category.title}</h3>
                    </div>
                    <p className="text-sm text-gray-500 mb-6">
                      Check each statement that applies to your organization:
                    </p>
                    <div className="space-y-3">
                      {category.questions.map((q) => (
                        <button
                          key={q.id}
                          onClick={() => toggleAnswer(q.id)}
                          className={`w-full flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${
                            answers[q.id]
                              ? "border-green-300 bg-green-50"
                              : "border-gray-200 bg-white hover:border-gray-300"
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                            answers[q.id] ? "border-green-500 bg-green-500" : "border-gray-300"
                          }`}>
                            {answers[q.id] && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                          </div>
                          <span className={`text-sm ${answers[q.id] ? "text-green-800 font-medium" : "text-gray-700"}`}>
                            {q.text}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8">
                  <Button
                    variant="outline"
                    onClick={prevCategory}
                    disabled={currentCategory === 0}
                  >
                    <ArrowLeft className="mr-2 w-4 h-4" /> Previous
                  </Button>
                  <Button variant="primary" onClick={nextCategory}>
                    {currentCategory === healthCheckCategories.length - 1 ? "View Results" : "Next Category"}{" "}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Results */}
            {completed && (
              <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                {/* Score Header */}
                <div className="text-center mb-10">
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 ${
                    riskLevel === "low" ? "bg-green-100 text-green-700" :
                    riskLevel === "moderate" ? "bg-yellow-100 text-yellow-700" :
                    riskLevel === "high" ? "bg-orange-100 text-orange-700" :
                    "bg-red-100 text-red-700"
                  }`}>
                    <ShieldCheck className="w-4 h-4" /> {config.label}
                  </div>
                  <h2 className="text-3xl font-bold text-navy-900 mb-3">
                    Your Cyber Health Score: {Math.round((score / maxScore) * 100)}%
                  </h2>
                  <p className="text-gray-600 max-w-lg mx-auto">{config.description}</p>
                </div>

                {/* Score Breakdown */}
                <div className="rounded-2xl border border-gray-200 p-6 lg:p-8 mb-8">
                  <h3 className="text-lg font-bold text-navy-900 mb-6">Score Breakdown by Category</h3>
                  <div className="space-y-4">
                    {categoryScores.map((cs) => (
                      <div key={cs.title}>
                        <div className="flex items-center justify-between text-sm mb-1.5">
                          <span className="font-medium text-navy-800">{cs.title}</span>
                          <span className={`font-semibold ${cs.pct >= 75 ? "text-green-600" : cs.pct >= 50 ? "text-yellow-600" : "text-red-600"}`}>
                            {cs.pct}%
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              cs.pct >= 75 ? "bg-green-500" : cs.pct >= 50 ? "bg-yellow-500" : "bg-red-500"
                            }`}
                            style={{ width: `${cs.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  <div className="rounded-2xl border border-gray-200 p-6">
                    <h4 className="font-bold text-navy-900 mb-3">Recommended Next Steps</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {categoryScores.filter((cs) => cs.pct < 75).slice(0, 4).map((cs) => (
                        <li key={cs.title} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 shrink-0" />
                          Strengthen your {cs.title.toLowerCase()} practices
                        </li>
                      ))}
                      {categoryScores.filter((cs) => cs.pct < 75).length === 0 && (
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                          Continue maintaining your strong security posture
                        </li>
                      )}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-white">
                    <h4 className="font-bold mb-3">Get Expert Guidance</h4>
                    <p className="text-sm text-gray-300 mb-4">
                      Our security professionals can help you address the gaps identified in your assessment and build a stronger security posture.
                    </p>
                    <Link href="/consultation">
                      <Button variant="primary" size="sm">
                        Book Free Consultation <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="text-center">
                  <button onClick={reset} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-navy-900 transition-colors">
                    <RotateCcw className="w-4 h-4" /> Retake Assessment
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
