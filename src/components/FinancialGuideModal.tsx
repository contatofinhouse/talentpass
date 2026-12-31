import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Scale,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DidacticFinancialPill } from "@/data/financialPills";

interface FinancialGuideModalProps {
  pill: DidacticFinancialPill | null;
  isCompleted: boolean;
  onClose: () => void;
  onComplete: (pillId: string) => void;
  onNavigateTab: (tab: "plan" | "previdencia" | "offers") => void;
}

const FinancialGuideModal = ({
  pill,
  isCompleted,
  onClose,
  onComplete,
  onNavigateTab,
}: FinancialGuideModalProps) => {
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    setCheckedSteps({});
    setSelectedOption(null);
  }, [pill?.id]);

  if (!pill) return null;

  const isQuizAnswered = selectedOption !== null;
  const isQuizCorrect = selectedOption === pill.quiz.correctIndex;

  return (
    <Dialog open={Boolean(pill)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-2xl rounded-3xl max-h-[88vh] overflow-y-auto p-5 sm:p-7">
        <DialogHeader className="space-y-2 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-3 w-3" />
              {pill.eyebrow}
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              {pill.category} • Leitura de {pill.duration}
            </span>
          </div>
          <DialogTitle className="font-display text-xl sm:text-2xl leading-snug text-foreground">
            {pill.title}
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-muted-foreground">
            {pill.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-2">
          {/* Gancho Instigante */}
          <div className="rounded-2xl border border-amber-300/60 bg-amber-50/75 p-4 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
              <Lightbulb className="h-4 w-4 text-amber-700" />
              Para pensar agora
            </div>
            <p className="text-sm font-medium leading-relaxed text-amber-950">{pill.hook}</p>
          </div>

          {/* Exemplo Numérico Real */}
          <div className="rounded-2xl bg-fortune-velvet p-4 sm:p-5 text-white space-y-3.5">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-200">
                Na prática, com números reais
              </div>
              <h4 className="font-display text-base sm:text-lg font-semibold text-white">
                {pill.realExample.title}
              </h4>
              <p className="text-xs text-emerald-100/90 leading-relaxed">{pill.realExample.scenario}</p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {pill.realExample.numbers.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-xl p-3 ${
                    item.tone === "primary"
                      ? "bg-white text-foreground"
                      : item.tone === "danger"
                      ? "bg-red-950/45 border border-red-300/30 text-white"
                      : "bg-white/12 text-white"
                  }`}
                >
                  <div
                    className={`text-[11px] leading-snug ${
                      item.tone === "primary" ? "text-muted-foreground" : "text-emerald-100/90"
                    }`}
                  >
                    {item.label}
                  </div>
                  <div
                    className={`font-mono-num mt-1 text-sm sm:text-base font-bold ${
                      item.tone === "primary"
                        ? "text-primary"
                        : item.tone === "danger"
                        ? "text-amber-200"
                        : "text-white"
                    }`}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-emerald-100/95 border-t border-white/15 pt-2.5 leading-relaxed">
              {pill.realExample.conclusion}
            </p>
          </div>

          {/* Capítulos Didáticos em Linguagem Natural */}
          <div className="space-y-3.5">
            {pill.chapters.map((chapter) => (
              <div key={chapter.heading} className="rounded-2xl border bg-background p-4 space-y-1.5">
                <h4 className="font-display text-base font-semibold text-foreground">{chapter.heading}</h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{chapter.body}</p>
              </div>
            ))}
          </div>

          {/* Mito vs. Realidade */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-destructive/25 bg-destructive/5 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-destructive">
                <Scale className="h-3.5 w-3.5" />
                Mito comum
              </div>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed italic">
                {pill.mythVsTruth.myth}
              </p>
            </div>
            <div className="rounded-2xl border border-primary/25 bg-secondary/60 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Na vida real
              </div>
              <p className="text-xs sm:text-sm text-foreground leading-relaxed">{pill.mythVsTruth.truth}</p>
            </div>
          </div>

          {/* Checklist Interativo */}
          <div className="rounded-2xl border bg-card p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-primary">
              3 passos simples para aplicar ainda hoje
            </div>
            <div className="space-y-2">
              {pill.actionSteps.map((step, idx) => {
                const done = Boolean(checkedSteps[idx]);
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className={`w-full flex items-start gap-3 rounded-xl border p-3 text-left text-xs sm:text-sm transition-all ${
                      done
                        ? "border-primary/40 bg-secondary/70 text-foreground line-through decoration-primary/50"
                        : "bg-background text-foreground/90 hover:bg-secondary/30"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        done
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted-foreground/40 bg-card"
                      }`}
                    >
                      {done && <Check className="h-3 w-3" />}
                    </span>
                    <span className="leading-snug">{step}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desafio Relâmpago (Quiz Interativo) */}
          <div className="rounded-2xl border-2 border-primary/20 bg-secondary/35 p-4 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <HelpCircle className="h-4 w-4" />
              Desafio relâmpago • Teste seu olhar
            </div>
            <p className="text-xs sm:text-sm font-semibold text-foreground leading-relaxed">
              {pill.quiz.question}
            </p>
            <div className="space-y-2">
              {pill.quiz.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOpt = idx === pill.quiz.correctIndex;
                let style = "border-border bg-card hover:border-primary/50 text-foreground";
                if (isQuizAnswered) {
                  if (isCorrectOpt) {
                    style = "border-primary bg-primary/10 text-foreground font-semibold";
                  } else if (isSelected && !isCorrectOpt) {
                    style = "border-destructive bg-destructive/10 text-foreground";
                  } else {
                    style = "border-border bg-card/60 text-muted-foreground";
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full flex items-center justify-between gap-2 rounded-xl border p-3 text-left text-xs sm:text-sm transition-all ${style}`}
                  >
                    <span className="leading-snug">{opt}</span>
                    {isQuizAnswered && isCorrectOpt && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    )}
                    {isQuizAnswered && isSelected && !isCorrectOpt && (
                      <XCircle className="h-4 w-4 shrink-0 text-destructive" />
                    )}
                  </button>
                );
              })}
            </div>

            {isQuizAnswered && (
              <div
                className={`rounded-xl p-3 text-xs leading-relaxed ${
                  isQuizCorrect
                    ? "bg-primary/15 text-foreground"
                    : "bg-amber-100/80 text-amber-950"
                }`}
              >
                <strong>{isQuizCorrect ? "Mandou bem! " : "Quase lá — olha o porquê: "}</strong>
                {pill.quiz.explanation}
              </div>
            )}
          </div>

          {/* Regra de Ouro */}
          <div className="rounded-2xl bg-secondary/70 px-4 py-3 text-center">
            <div className="text-[10px] font-bold uppercase tracking-widest text-primary">
              Para levar com você
            </div>
            <p className="font-display text-sm sm:text-base font-semibold text-foreground mt-0.5">
              “{pill.takeaway}”
            </p>
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-between pt-2 border-t">
          <Button
            type="button"
            variant="outline"
            className="rounded-full h-11 px-5 text-xs font-semibold w-full sm:w-auto"
            onClick={() => {
              onComplete(pill.id);
              onClose();
              onNavigateTab(pill.relatedTab);
            }}
          >
            {pill.ctaLabel}
            <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>

          <Button
            type="button"
            className="rounded-full h-11 px-6 text-xs font-semibold w-full sm:w-auto"
            onClick={() => {
              onComplete(pill.id);
              onClose();
            }}
          >
            {isCompleted ? "Fechar guia" : "Concluir guia (+1 na trilha)"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default FinancialGuideModal;
