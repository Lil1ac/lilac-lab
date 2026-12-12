"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";
import experiments from "../../../content/experiments.json";

export function Experiments() {
  const [selected, setSelected] = useState(0);
  const current = experiments[selected];
  if (!current) return null;

  return (
    <section className="home-section experiments" aria-labelledby="experiment-heading">
      <div className="section-title">
        <h2 id="experiment-heading">
          <FlaskConical size={26} aria-hidden="true" />
          实验记录
        </h2>
        <div className="topics" role="group" aria-label="选择实验">
          {experiments.map(({ topic }, index) => (
            <button key={topic} type="button" aria-pressed={index === selected}
              aria-controls="experiment" onClick={() => setSelected(index)}>
              {topic}
            </button>
          ))}
        </div>
      </div>
      <div className="comparison" id="experiment" aria-live="polite" aria-atomic="true">
        <div>
          <h3>{current.title}</h3>
          <p>{current.copy}</p>
          <Link href={current.url}>{current.linkText} <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <figure>
          <figcaption>{current.metric}</figcaption>
          {/* 同一次实验的两组从零起算，共用刻度。读屏时直接读出标签和数值。 */}
          {current.values.map(({ label, value }) => (
            <div className="reading" key={label}>
              <span>{label}</span>
              <div className="track" aria-hidden="true">
                <div style={{ width: `${(value / current.scale) * 100}%` }} />
              </div>
              <strong>{value.toFixed(current.decimals)}{current.unit}</strong>
            </div>
          ))}
          <p>{current.context}</p>
        </figure>
      </div>
    </section>
  );
}
