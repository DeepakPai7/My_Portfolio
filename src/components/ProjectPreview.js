"use client";

import { useState } from "react";
import {
  Check,
  CloudSun,
  Search,
  Send,
} from "lucide-react";
import styles from "./Projects.module.css";

function FounderFocusPreview() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Outline MVP feature scope", priority: "High", done: true },
    { id: 2, text: "Ship landing page layout", priority: "High", done: false },
    { id: 3, text: "Review weekly goals", priority: "Next", done: false },
  ]);

  const toggle = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const completed = tasks.filter((t) => t.done).length;
  const pct = Math.round((completed / tasks.length) * 100);

  return (
    <div className={styles.mockupWindow}>
      <div className={styles.mockupBar}>
        <div className={styles.mockupDots} aria-hidden="true">
          <span className={styles.mockupDot} />
          <span className={styles.mockupDot} />
          <span className={styles.mockupDot} />
        </div>
        <span className={styles.mockupLabel}>founderfocus · ui preview</span>
      </div>
      <div className={styles.ffBody}>
        <div className={styles.ffHeader}>
          <span className={styles.ffTitle}>Today&apos;s Priorities</span>
          <span className={styles.ffBadge}>
            {completed}/{tasks.length} done
          </span>
        </div>

        <div className={styles.ffProgressTrack} aria-hidden="true">
          <div className={styles.ffProgressFill} style={{ width: `${pct}%` }} />
        </div>

        <div className={styles.ffList}>
          {tasks.map((task) => (
            <button
              key={task.id}
              type="button"
              onClick={() => toggle(task.id)}
              className={`${styles.ffTask} ${task.done ? styles.ffTaskDone : ""}`}
              aria-pressed={task.done}
            >
              <span
                className={`${styles.ffCheck} ${
                  task.done ? styles.ffCheckActive : ""
                }`}
                aria-hidden="true"
              >
                {task.done && <Check size={11} strokeWidth={3} />}
              </span>
              <span>{task.text}</span>
              <span className={styles.ffPriority}>{task.priority}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const chatExamples = [
  {
    id: "dsa",
    label: "Explain BFS",
    user: "When should I use BFS over DFS?",
    ai: "Use BFS when you need the shortest path in an unweighted graph or want to explore nodes level by level.",
  },
  {
    id: "next",
    label: "App Router",
    user: "What is a Server Component in Next.js?",
    ai: "It renders on the server by default, reducing client-side JavaScript sent to the browser for faster loads.",
  },
];

function ChatbotPreview() {
  const [selected, setSelected] = useState("dsa");
  const current =
    chatExamples.find((item) => item.id === selected) || chatExamples[0];

  return (
    <div className={styles.mockupWindow}>
      <div className={styles.mockupBar}>
        <div className={styles.mockupDots} aria-hidden="true">
          <span className={styles.mockupDot} />
          <span className={styles.mockupDot} />
          <span className={styles.mockupDot} />
        </div>
        <span className={styles.mockupLabel}>ai-chatbot · ui preview</span>
      </div>
      <div className={styles.chatBody}>
        <div className={styles.chatTop}>
          <span className={styles.chatModel}>
            <span className={styles.chatModelDot} aria-hidden="true" />
            Gemini / Groq Interface
          </span>
        </div>

        <div className={styles.chatMessages}>
          <div className={styles.chatUser}>{current.user}</div>
          <div className={styles.chatAi}>{current.ai}</div>
        </div>

        <div className={styles.chatPrompts} role="group" aria-label="Sample prompts">
          {chatExamples.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => setSelected(ex.id)}
              className={`${styles.chatPromptChip} ${
                selected === ex.id ? styles.chatPromptChipActive : ""
              }`}
            >
              {ex.label}
            </button>
          ))}
        </div>

        <div className={styles.chatInputBar} aria-hidden="true">
          <span>Ask a question...</span>
          <Send size={13} />
        </div>
      </div>
    </div>
  );
}

function WeatherPreview() {
  return (
    <div className={styles.mockupWindow}>
      <div className={styles.mockupBar}>
        <div className={styles.mockupDots} aria-hidden="true">
          <span className={styles.mockupDot} />
          <span className={styles.mockupDot} />
          <span className={styles.mockupDot} />
        </div>
        <span className={styles.mockupLabel}>weather-app · sample ui</span>
      </div>
      <div className={styles.weatherBody}>
        <div className={styles.weatherSearch} aria-hidden="true">
          <Search size={13} />
          <span>Search city (e.g. Mangaluru)...</span>
        </div>

        <div className={styles.weatherMain}>
          <div>
            <div className={styles.weatherCity}>Mangaluru, IN</div>
            <div className={styles.weatherCondition}>Sample Layout View</div>
          </div>
          <div className={styles.weatherTempWrap}>
            <CloudSun
              size={28}
              strokeWidth={1.6}
              className={styles.weatherIcon}
              aria-hidden="true"
            />
            <span className={styles.weatherTemp}>--°C</span>
          </div>
        </div>

        <div className={styles.weatherMetrics}>
          <div className={styles.weatherMetric}>
            <span className={styles.weatherMetricLabel}>Humidity</span>
            <span className={styles.weatherMetricVal}>API Data</span>
          </div>
          <div className={styles.weatherMetric}>
            <span className={styles.weatherMetricLabel}>Wind</span>
            <span className={styles.weatherMetricVal}>API Data</span>
          </div>
          <div className={styles.weatherMetric}>
            <span className={styles.weatherMetricLabel}>Forecast</span>
            <span className={styles.weatherMetricVal}>Live</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectPreview({ type }) {
  switch (type) {
    case "founderfocus":
      return <FounderFocusPreview />;
    case "chatbot":
      return <ChatbotPreview />;
    case "weather":
      return <WeatherPreview />;
    default:
      return <FounderFocusPreview />;
  }
}
