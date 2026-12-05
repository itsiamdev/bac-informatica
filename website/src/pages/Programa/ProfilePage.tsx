import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import type { Profile } from "../../data/lectii/profiles";
import MainLayout from "../../components/layout/MainLayout";

interface ProfilePageProps {
  profile: Profile;
}

type DifficultyFilter = "Toate" | "Începător" | "Mediu" | "Avansat";

const STORAGE_KEY = "bac-informatica-progress";

function readStoredProgress(profileName: string) {
  if (typeof window === "undefined") {
    return {} as Record<string, boolean>;
  }

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    if (!rawValue) {
      return {} as Record<string, boolean>;
    }

    const parsed = JSON.parse(rawValue) as Record<string, Record<string, boolean>>;
    return parsed[profileName] ?? {};
  } catch {
    return {} as Record<string, boolean>;
  }
}

export default function ProfilePage({ profile }: ProfilePageProps) {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("Toate");
  const [topicProgress, setTopicProgress] = useState<Record<string, boolean>>({});
  const [selectedQuestion, setSelectedQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [lessonProgress, setLessonProgress] = useState<Record<string, boolean>>({});
  const [selectedChapterId, setSelectedChapterId] = useState("");
  const [selectedLessonId, setSelectedLessonId] = useState("");
  const [visibleSolutions, setVisibleSolutions] = useState<Record<string, boolean>>({});
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    setTopicProgress(readStoredProgress(profile.name));
    setSelectedChapterId(profile.chapters?.[0]?.id ?? "");
    setSelectedLessonId(profile.chapters?.[0]?.lessons[0]?.id ?? "");
    try {
      const raw = window.localStorage.getItem(`${STORAGE_KEY}-lessons`);
      const parsed = raw ? JSON.parse(raw) as Record<string, Record<string, boolean>> : {};
      setLessonProgress(parsed[profile.name] ?? {});
    } catch {
      setLessonProgress({});
    }
  }, [profile.name]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    const parsed = rawValue ? (JSON.parse(rawValue) as Record<string, Record<string, boolean>>) : {};
    parsed[profile.name] = topicProgress;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  }, [profile.name, topicProgress]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const key = `${STORAGE_KEY}-lessons`;
    const rawValue = window.localStorage.getItem(key);
    const parsed = rawValue ? (JSON.parse(rawValue) as Record<string, Record<string, boolean>>) : {};
    parsed[profile.name] = lessonProgress;
    window.localStorage.setItem(key, JSON.stringify(parsed));
  }, [lessonProgress, profile.name]);

  const filteredTopics = useMemo(() => {
    return profile.topics.filter((topic) => {
      const matchesQuery = topic.title.toLowerCase().includes(query.toLowerCase()) ||
        topic.description.toLowerCase().includes(query.toLowerCase());
      const matchesDifficulty = difficulty === "Toate" || topic.difficulty === difficulty;
      return matchesQuery && matchesDifficulty;
    });
  }, [difficulty, profile.topics, query]);

  const completionRate = Math.round(
    (Object.values(topicProgress).filter(Boolean).length / Math.max(profile.topics.length, 1)) * 100,
  );

  const allLessons = profile.chapters?.flatMap((chapter) => chapter.lessons) ?? [];
  const lessonCompletionRate = allLessons.length
    ? Math.round((allLessons.filter((item) => lessonProgress[item.id]).length / allLessons.length) * 100)
    : 0;
  const selectedChapter = profile.chapters?.find((chapter) => chapter.id === selectedChapterId);
  const selectedLesson = selectedChapter?.lessons.find((lesson) => lesson.id === selectedLessonId)
    ?? selectedChapter?.lessons[0];

  const currentQuestion = profile.quiz[selectedQuestion];
  const currentAnswer = answers[currentQuestion?.id ?? ""];

  const handleToggleTopic = (topicId: string) => {
    setTopicProgress((previous) => ({
      ...previous,
      [topicId]: !previous[topicId],
    }));
  };

  const handleAnswerSelect = (option: string) => {
    if (!currentQuestion) {
      return;
    }

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: option,
    }));
  };

  return (
    <MainLayout>
      <section className="hero profile-hero">
        <div>
          <p className="eyebrow">Profil de studiu</p>
          <h1>{profile.name}</h1>
          <p className="intro">{profile.description}</p>
          <div className="hero-actions compact-actions">
            <a className="primary-button" href="#">
              ← Înapoi la profiluri
            </a>
          </div>
        </div>

        <div className="profile-summary-card" aria-label="Progres profil">
          <p className="panel-label">Progres</p>
          <div
            className="progress-ring"
            aria-label={`Progres ${lessonCompletionRate}%`}
            style={{ "--progress": lessonCompletionRate } as CSSProperties}
          >
            <span>{lessonCompletionRate}%</span>
          </div>
          <p>
            {allLessons.filter((item) => lessonProgress[item.id]).length} / {allLessons.length} lecții finalizate
          </p>
        </div>
      </section>

      {profile.curriculum ? (
        <section className="official-curriculum" aria-label="Programa oficială">
          <div className="section-header compact-title">
            <div>
              <p className="eyebrow">BAC 2027</p>
              <h2>Programa oficială Mate-Info</h2>
            </div>
          </div>
          <div className="curriculum-grid">
            {profile.curriculum.map((section) => (
              <article className="curriculum-card" key={section.title}>
                <h3>{section.title}</h3>
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {profile.chapters ? (
        <section className="learning-layout" aria-label="Lecții și capitole">
          <aside className="chapter-sidebar">
            <p className="eyebrow">Programa BAC 2027</p>
            <h2>Capitole</h2>
            {profile.chapters.map((chapter) => {
              const completedLessons = chapter.lessons.filter((item) => lessonProgress[item.id]).length;
              return (
                <button
                  type="button"
                  key={chapter.id}
                  className={selectedChapterId === chapter.id ? "chapter-button active" : "chapter-button"}
                  onClick={() => {
                    setSelectedChapterId(chapter.id);
                    setSelectedLessonId(chapter.lessons[0]?.id ?? "");
                  }}
                >
                  <span>
                    <strong>{chapter.title}</strong>
                    <small>{completedLessons}/{chapter.lessons.length} lecții</small>
                  </span>
                  <span aria-hidden="true">→</span>
                </button>
              );
            })}
          </aside>

          {selectedChapter && selectedLesson ? (
            <article className="lesson-view">
              <div className="lesson-header">
                <div>
                  <p className="eyebrow">{selectedChapter.title}</p>
                  <h2>{selectedLesson.title}</h2>
                </div>
                <button
                  type="button"
                  className={lessonProgress[selectedLesson.id] ? "study-toggle done" : "study-toggle"}
                  onClick={() => setLessonProgress((previous) => ({
                    ...previous,
                    [selectedLesson.id]: !previous[selectedLesson.id],
                  }))}
                >
                  {lessonProgress[selectedLesson.id] ? "Lecție finalizată" : "Marchează ca finalizată"}
                </button>
              </div>

              <div className="lesson-section">
                <h3>Obiective</h3>
                <ul>{selectedLesson.objectives.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div className="lesson-section">
                <h3>Explicație teoretică</h3>
                {selectedLesson.theory.map((item) => <p key={item}>{item}</p>)}
              </div>
              <div className="lesson-section">
                <h3>Concepte importante</h3>
                <ul>{selectedLesson.definitions.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>

              <div className="lesson-code">
                <div className="code-heading">
                  <span>C++17</span>
                  <button type="button" onClick={() => navigator.clipboard?.writeText(selectedLesson.code)}>Copiază</button>
                </div>
                <pre><code>{selectedLesson.code}</code></pre>
              </div>
              <div className="lesson-section">
                <h3>Explicația codului</h3>
                <ol>{selectedLesson.codeExplanation.map((item) => <li key={item}>{item}</li>)}</ol>
              </div>
              <div className="lesson-grid">
                <article>
                  <h3>Simulare</h3>
                  <p>{selectedLesson.simulation}</p>
                </article>
                <article>
                  <h3>Complexitate</h3>
                  <p>{selectedLesson.complexity}</p>
                </article>
              </div>
              <div className="lesson-section">
                <h3>Greșeli frecvente la Bacalaureat</h3>
                <ul>{selectedLesson.mistakes.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div className="lesson-section">
                <h3>Exercițiu rezolvat</h3>
                <p>{selectedLesson.solvedExercise}</p>
              </div>
              <div className="lesson-section">
                <h3>Exerciții pentru utilizator</h3>
                <ul>{selectedLesson.practice.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>

              {selectedLesson.quiz.map((question) => (
                <div className="lesson-quiz" key={question.id}>
                  <h3>Test de verificare</h3>
                  <p>{question.question}</p>
                  <div className="quiz-options">
                    {question.options.map((option) => (
                      <button
                        type="button"
                        key={option}
                        className={exerciseAnswers[question.id] === option ? "quiz-option selected" : "quiz-option"}
                        onClick={() => setExerciseAnswers((previous) => ({ ...previous, [question.id]: option }))}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {exerciseAnswers[question.id] ? (
                    <p className={exerciseAnswers[question.id] === question.correctAnswer ? "quiz-feedback success" : "quiz-feedback error"}>
                      {exerciseAnswers[question.id] === question.correctAnswer ? "Corect!" : "Greșit."} {question.explanation}
                    </p>
                  ) : null}
                </div>
              ))}

              <div className="lesson-summary">
                <h3>Rezumat</h3>
                <ul>{selectedLesson.summary.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>

              <div className="lesson-list">
                {selectedChapter.lessons.map((lessonItem) => (
                  <button
                    type="button"
                    key={lessonItem.id}
                    className={selectedLessonId === lessonItem.id ? "lesson-button active" : "lesson-button"}
                    onClick={() => setSelectedLessonId(lessonItem.id)}
                  >
                    {lessonProgress[lessonItem.id] ? "✓ " : ""}{lessonItem.title}
                  </button>
                ))}
              </div>
            </article>
          ) : null}
        </section>
      ) : null}

      <section className="section-header split-header">
        <div>
          <p className="eyebrow">Plan de studiu</p>
          <h2>Capitole și teme cheie</h2>
        </div>
        <div className="search-controls">
          <input
            type="search"
            placeholder="Caută un capitol"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Caută un capitol"
          />
          <div className="filter-pills" aria-label="Filtrează după dificultate">
            {(["Toate", "Începător", "Mediu", "Avansat"] as DifficultyFilter[]).map((level) => (
              <button
                key={level}
                type="button"
                className={difficulty === level ? "filter-pill active" : "filter-pill"}
                onClick={() => setDifficulty(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="topic-grid" aria-label="Teme de studiu">
        {filteredTopics.map((topic) => (
          <article className="topic-card" key={topic.id}>
            <div className="topic-top-row">
              <span className="topic-number">{topic.difficulty}</span>
              <button
                type="button"
                className={topicProgress[topic.id] ? "study-toggle done" : "study-toggle"}
                onClick={() => handleToggleTopic(topic.id)}
              >
                {topicProgress[topic.id] ? "Studiat" : "Marchează"}
              </button>
            </div>

            <h2>{topic.title}</h2>
            <p>{topic.description}</p>

            <div className="topic-detail-box">
              <strong>Concept:</strong>
              <p>{topic.concept}</p>
            </div>

            <pre className="code-block">{topic.cppExample}</pre>

            <ul className="tip-list">
              {topic.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {filteredTopics.length === 0 ? (
        <p className="empty-state">Nu există teme care să corespundă căutării tale.</p>
      ) : null}

      <section className="info-grid">
        <article className="info-card">
          <p className="eyebrow">Săptămâni de lucru</p>
          <h3>Plan de studiu</h3>
          <ul className="plan-list">
            {profile.studyPlan.map((item) => (
              <li key={item.week}>
                <strong>{item.week}</strong>
                <span>{item.focus}</span>
                <ul>
                  {item.tasks.map((task) => (
                    <li key={`${item.week}-${task}`}>{task}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </article>

        <article className="info-card">
          <p className="eyebrow">Resurse rapide</p>
          <h3>Ce să revizuiești</h3>
          <ul className="resource-list">
            {profile.resources.map((resource) => (
              <li key={resource.title}>
                <strong>{resource.type}</strong>
                <h4>{resource.title}</h4>
                <p>{resource.description}</p>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {profile.exercises ? (
        <section className="practice-section" aria-labelledby="practice-title">
          <div className="section-header compact-title">
            <div>
              <p className="eyebrow">Exersează</p>
              <h2 id="practice-title">Exerciții pe capitole și tipuri de cerințe</h2>
            </div>
          </div>
          <div className="exercise-grid">
            {profile.exercises.map((exercise) => (
              <article className="exercise-card" key={exercise.id}>
                <div className="topic-top-row">
                  <span className="topic-number">{exercise.type}</span>
                  <span className="pill">{exercise.difficulty}</span>
                </div>
                <h3>{exercise.title}</h3>
                <div className="exercise-spec">
                  <p><strong>Enunț:</strong> {exercise.statement}</p>
                  <p><strong>Date de intrare:</strong> {exercise.input}</p>
                  <p><strong>Date de ieșire:</strong> {exercise.output}</p>
                  <p><strong>Restricții:</strong> {exercise.restrictions}</p>
                  <pre>{exercise.example}</pre>
                </div>
                {exercise.options ? (
                  <div className="quiz-options">
                    {exercise.options.map((option) => (
                      <button
                        type="button"
                        key={option}
                        className={exerciseAnswers[exercise.id] === option ? "quiz-option selected" : "quiz-option"}
                        onClick={() => setExerciseAnswers((previous) => ({ ...previous, [exercise.id]: option }))}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                ) : null}
                {exerciseAnswers[exercise.id] ? (
                  exercise.answer ? (
                    <p className={exerciseAnswers[exercise.id] === exercise.answer ? "quiz-feedback success" : "quiz-feedback error"}>
                      {exerciseAnswers[exercise.id] === exercise.answer ? "Corect!" : "Răspuns incorect."}
                    </p>
                  ) : null
                ) : null}
                <button
                  type="button"
                  className="secondary-button small"
                  onClick={() => setVisibleSolutions((previous) => ({
                    ...previous,
                    [exercise.id]: !previous[exercise.id],
                  }))}
                >
                  {visibleSolutions[exercise.id] ? "Ascunde soluția" : "Arată soluția"}
                </button>
                {visibleSolutions[exercise.id] ? (
                  <div className="exercise-solution">
                    <h4>Soluție explicată</h4>
                    <pre className="code-block"><code>{exercise.solution}</code></pre>
                    <p><strong>Complexitate:</strong> {exercise.complexity}</p>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="quiz-panel" aria-label="Quiz rapid">
        <div className="section-header compact-title">
          <div>
            <p className="eyebrow">Verificare</p>
            <h2>Quiz rapid</h2>
          </div>
        </div>

        {currentQuestion ? (
          <>
            <p className="quiz-counter">
              Întrebarea {selectedQuestion + 1} / {profile.quiz.length}
            </p>
            <h3>{currentQuestion.question}</h3>
            <div className="quiz-options">
              {currentQuestion.options.map((option) => {
                const isSelected = currentAnswer === option;
                const isCorrect = option === currentQuestion.correctAnswer;
                const showCorrect = currentAnswer !== undefined && isCorrect;

                return (
                  <button
                    key={option}
                    type="button"
                    className={[
                      "quiz-option",
                      isSelected ? "selected" : "",
                      showCorrect ? "correct" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => handleAnswerSelect(option)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {currentAnswer ? (
              <div className={currentAnswer === currentQuestion.correctAnswer ? "quiz-feedback success" : "quiz-feedback error"}>
                {currentAnswer === currentQuestion.correctAnswer ? "Corect!" : "Gresit."} {currentQuestion.explanation}
              </div>
            ) : null}

            <div className="quiz-actions">
              <button
                type="button"
                className="secondary-button small"
                onClick={() => setSelectedQuestion((previous) => Math.max(previous - 1, 0))}
                disabled={selectedQuestion === 0}
              >
                Înapoi
              </button>
              <button
                type="button"
                className="primary-button small"
                onClick={() => setSelectedQuestion((previous) => Math.min(previous + 1, profile.quiz.length - 1))}
                disabled={selectedQuestion === profile.quiz.length - 1}
              >
                Următoarea
              </button>
            </div>
          </>
        ) : null}
      </section>
    </MainLayout>
  );
}
