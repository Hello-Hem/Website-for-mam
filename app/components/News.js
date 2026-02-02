"use client";

import { useState } from "react";
import Link from "next/link";

export default function News() {
  const [active, setActive] = useState("news");

  const news = [
    { id: 1, title: "PhD Admission Spring 2026", href: "/news/phd-admission", isNew: true },
    { id: 2, title: "Interview Schedule Released", href: "/news/interview-schedule", isNew: false },
    { id: 3, title: "Academic Calendar Updated", href: "/news/academic-calendar", isNew: true },
  ];

  const events = [
    { id: 1, title: "Foundation Day Celebration", href: "/events/foundation-day", isNew: true },
    { id: 2, title: "Technical Symposium", href: "/events/tech-symposium", isNew: false },
  ];

  const data = active === "news" ? news : events;

  return (
    <div style={{ width: "300px", border: "1px solid #ccc" }}>
      {/* Top scrolling bar */}
      <div style={{ background: "#f5b400", overflow: "hidden", padding: "6px 0" }}>
        <div className="ticker">
          {news.map((n) => (
            <Link key={n.id} href={n.href} className="ticker-item">
              {n.title}
              {n.isNew && <span className="new"> NEW</span>}
              <span> | </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex" }}>
        <button onClick={() => setActive("news")} className={active === "news" ? "tab active" : "tab"}>
          News
        </button>
        <button onClick={() => setActive("events")} className={active === "events" ? "tab active" : "tab"}>
          Events
        </button>
      </div>

      {/* Content */}
      <ul style={{ listStyle: "none", padding: "10px" }}>
        {data.map((item) => (
          <li key={item.id} style={{ marginBottom: "8px" }}>
            <Link href={item.href} className="item">
              {item.title}
              {item.isNew && <span className="new"> NEW</span>}
            </Link>
          </li>
        ))}
      </ul>

      <style jsx>{`
        .ticker {
          white-space: nowrap;
          display: inline-block;
          animation: scroll 18s linear infinite;
        }

        .ticker:hover {
          animation-play-state: paused;
        }

        .ticker-item {
          color: brown;
          font-weight: 600;
          text-decoration: none;
        }

        .ticker-item:hover {
          text-decoration: underline;
        }

        @keyframes scroll {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(-100%);
          }
        }

        .tab {
          flex: 1;
          padding: 8px;
          border: none;
          cursor: pointer;
          background: #eee;
          font-weight: bold;
        }

        .active {
          background: #007bff;
          color: white;
        }

        .item {
          color: brown;
          text-decoration: none;
        }

        .item:hover {
          text-decoration: underline;
        }

        .new {
          color: red;
          font-weight: bold;
          animation: blink 1s infinite;
          margin-left: 4px;
        }

        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
