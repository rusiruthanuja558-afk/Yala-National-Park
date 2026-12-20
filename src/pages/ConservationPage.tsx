import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Shield, Trees, Waves } from 'lucide-react';
import {
  AmbientAtmosphere,
  RevealHeading,
  RippleButton,
  ScrollReveal,
} from '../components/MotionPrimitives';
import { SafePhoto } from '../components/SpecimenImage';
import { YALA_MEDIA } from '../data/media';
import { QUIZ_QUESTIONS } from '../data/parkData';
import { TranslationPack } from '../data/translations';
import { calculateQuizScore } from '../utils/yalaLogic';

interface ConservationPageProps {
  t: TranslationPack;
}

const CONSERVATION_PILLARS = [
  {
    title: 'Department of Wildlife Conservation Stewardship',
    body: 'Yala is administered under Sri Lanka’s Fauna and Flora Protection Ordinance by the DWC, overseeing anti-poaching patrols, track regulations, ticket revenue management, and seasonal rest closures.',
    icon: Shield,
  },
  {
    title: 'Leopard & Apex Predator Protection',
    body: 'Safeguarding boundary buffers, eliminating illegal snares, and promoting respectful safari vehicle spacing protect Yala’s globally significant Panthera pardus kotiya population.',
    icon: Trees,
  },
  {
    title: 'Elephant Corridors & Conflict Mitigation',
    body: 'Maintaining connected passages through Block V toward Lunugamvehera reduces crop-raiding pressure and allows matriarchal herds to follow seasonal water sources safely.',
    icon: Waves,
  },
  {
    title: 'Climate Resilience & Responsible Tourism',
    body: 'Eliminating single-use plastics, protecting drought-prone ancient tanks, and keeping recreational drones out of sanctuaries ensure wild habitats endure changing monsoon patterns.',
    icon: Award,
  },
];

export function ConservationPage({ t }: ConservationPageProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = calculateQuizScore(QUIZ_QUESTIONS, answers);
  const allAnswered = Object.keys(answers).length === QUIZ_QUESTIONS.length;

  return (
    <div className="animate-page-enter">
      {/* Banner Header */}
      <section className="relative overflow-hidden bg-[#122E21] pt-28 pb-20 text-white">
        <div className="absolute inset-0 opacity-25">
          <SafePhoto src={YALA_MEDIA.heroLandscape} alt="Yala dry-zone forest watershed" />
        </div>
        <AmbientAtmosphere intensity="banner" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-[0.2em] text-[#E3EFF5] uppercase">
            Biodiversity Protection · Wildlife Education
          </p>
          <RevealHeading as="h1" className="text-gradient-wild mt-4 max-w-4xl font-editorial text-4xl font-semibold leading-tight md:text-5xl">
            {t.sections.conservationBanner}
          </RevealHeading>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85">
            {t.sections.conservationLead}
          </p>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <ScrollReveal variant="stagger" className="grid gap-6 md:grid-cols-2">
            {CONSERVATION_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="glass-surface tilt-card-shell rounded-2xl p-7"
                >
                  <Icon className="h-6 w-6 text-[#1E4D36]" strokeWidth={1.6} />
                  <h2 className="mt-4 font-editorial text-2xl font-semibold text-[#122E21]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5952]">{pillar.body}</p>
                </article>
              );
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* Dry-Zone Food Chain Diagram */}
      <section className="bg-[#F6F2EA] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Wildlife Learning Centre
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21]">
            {t.sections.educationTitle}: Dry-Zone Food Web
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#4B5952]">
            Every organism in Yala—from monsoon grasses and termite builders to apex leopards—forms a tightly linked ecological web.
          </p>

          <ScrollReveal variant="stagger" className="mt-8 grid gap-4 md:grid-cols-4">
            {[
              {
                level: '01. Producers',
                title: 'Sun & Flora',
                examples: 'Palu, weera, kumbuk, grasses, mangroves, water lilies capture solar energy.',
              },
              {
                level: '02. Herbivores',
                title: 'Grazers & Browsers',
                examples: 'Spotted deer, sambar, elephants, water buffalo, hare, and insects convert plants to energy.',
              },
              {
                level: '03. Mesopredators',
                title: 'Omnivores & Hunters',
                examples: 'Sloth bears, jackals, mongooses, fishing cats, monitor lizards, snakes, and eagles.',
              },
              {
                level: '04. Apex Predators',
                title: 'Keystone Balance',
                examples: 'Sri Lankan leopards and crocodiles regulate herbivore balance and keep ecosystems healthy.',
              },
            ].map((stage) => (
              <div
                key={stage.level}
                className="glass-surface tilt-card-shell flex flex-col rounded-2xl p-6"
              >
                <span className="font-mono text-xs text-[#1E4D36]">{stage.level}</span>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-[#122E21]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5952]">{stage.examples}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Wildlife Quiz */}
      <section id="wildlife-quiz" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D6E1DC] pb-6">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
                Interactive Knowledge Check
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21]">
                Test Your Yala Wildlife Knowledge
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5952] hover:text-[#122E21]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Quiz
            </button>
          </div>

          {submitted && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#1E4D36]/30 bg-[#EEF6F1] p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 text-[#1E4D36]" />
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#122E21]">
                    Result: {score.correctCount} / {score.totalQuestions} ({score.percentage}%)
                  </h3>
                  <p className="text-sm text-[#4B5952]">
                    Rank achieved: <strong className="text-[#1E4D36]">{score.band}</strong>
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 space-y-6">
            {QUIZ_QUESTIONS.map((q, idx) => (
              <fieldset
                key={q.id}
                className="rounded-2xl border border-[#D6E1DC] bg-[#F2F7FA]/60 p-6"
              >
                <legend className="font-editorial text-lg font-semibold text-[#122E21]">
                  {idx + 1}. {q.question}
                </legend>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = answers[q.id] === optIdx;
                    const isRight = submitted && optIdx === q.correctIndex;
                    const isWrong = submitted && selected && optIdx !== q.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          if (submitted) return;
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                        }}
                        className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                          isRight
                            ? 'border-[#1E4D36] bg-[#1E4D36] text-white'
                            : isWrong
                              ? 'border-red-600 bg-red-50 text-red-900'
                              : selected
                                ? 'border-[#1E4D36] bg-[#E3EFF5] font-medium text-[#122E21]'
                                : 'border-[#D6E1DC] bg-white text-[#1A211E] hover:bg-[#F6F2EA]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="mt-3 text-xs leading-relaxed text-[#4B5952]">
                    <strong className="text-[#122E21]">Explanation:</strong> {q.explanation}
                  </p>
                )}
              </fieldset>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <p className="text-xs text-[#4B5952] tabular-nums">
              Answered {Object.keys(answers).length} of {QUIZ_QUESTIONS.length} questions
            </p>
            <RippleButton
              type="button"
              onClick={() => setSubmitted(true)}
              disabled={!allAnswered || submitted}
              className="rounded-lg bg-[#1E4D36] px-6 py-3 text-sm font-semibold text-white hover:bg-[#122E21] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Check Quiz Score
            </RippleButton>
          </div>
        </div>
      </section>
    </div>
  );
}
