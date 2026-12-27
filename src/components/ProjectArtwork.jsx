import React from 'react';

export default function ProjectArtwork({ project }) {
  if (project.preview) {
    return <img className="project-preview-image" src={project.preview} alt={`${project.title} dashboard preview`} loading="lazy" />;
  }
  if (project.id === 'rulecheck') {
    return (
      <div className="art-plate art-plate--violet" aria-hidden="true">
        <div className="art-grid" />
        <div className="art-top-badge">RAG · Regulatory Research</div>
        <svg viewBox="0 0 420 220" className="art-svg">
          <rect x="42" y="37" width="152" height="145" rx="13" fill="rgba(255,255,255,.09)" stroke="rgba(255,255,255,.4)" />
          <text x="59" y="62" fill="#fff" fontSize="12" fontWeight="600">RBI directions</text>
          {[80, 94, 108, 136, 150].map((y, i) => (
            <rect key={y} x="59" y={y} width={i % 2 ? 104 : 118} height="5" rx="2.5" fill={i === 3 ? '#c4b5fd' : 'rgba(255,255,255,.4)'} />
          ))}
          <path d="M194 109 H238" stroke="#c4b5fd" strokeWidth="2" strokeDasharray="5 4" />
          <rect x="238" y="59" width="139" height="104" rx="13" fill="rgba(255,255,255,.13)" stroke="#c4b5fd" />
          <text x="254" y="84" fill="#fff" fontSize="12" fontWeight="600">Source answer</text>
          <path d="M255 99h102 M255 111h82 M255 123h94" stroke="rgba(255,255,255,.5)" strokeWidth="5" strokeLinecap="round" />
          <circle cx="354" cy="143" r="11" fill="#c4b5fd" />
          <path d="m349 143 3 3 6-7" fill="none" stroke="#282044" strokeWidth="2" />
        </svg>
        <div className="art-bottom-metrics">
          <span><strong>BM25</strong> Lexical</span>
          <span><strong>BGE</strong> Semantic</span>
          <span><strong>RBI</strong> Citations</span>
        </div>
      </div>
    );
  }
  if (project.id === 'complaintiq') {
    return (
      <div className="art-plate art-plate--cobalt" aria-hidden="true">
        <div className="art-grid" />
        <div className="art-top-badge">NLP · Classification &amp; Retrieval</div>
        <svg viewBox="0 0 420 220" className="art-svg">
          <defs>
            <linearGradient id="ciqBar" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          {/* Floating document cards */}
          <rect x="28" y="34" width="166" height="148" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.22)" />
          <rect x="46" y="54" width="76" height="8" rx="4" fill="rgba(255,255,255,0.75)" />
          <rect x="46" y="74" width="130" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
          <rect x="46" y="88" width="110" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
          <text x="46" y="126" fill="rgba(255,255,255,0.72)" fontSize="10" fontFamily="Inter, sans-serif">Accuracy</text>
          <rect x="46" y="133" width="130" height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
          <rect x="46" y="133" width="107" height="7" rx="3.5" fill="url(#ciqBar)" />
          <text x="46" y="158" fill="rgba(255,255,255,0.72)" fontSize="10" fontFamily="Inter, sans-serif">Macro F1</text>
          <rect x="46" y="165" width="130" height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
          <rect x="46" y="165" width="95" height="7" rx="3.5" fill="#a5b4fc" />

          {/* Semantic similarity cluster */}
          <circle cx="292" cy="108" r="64" fill="none" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 5" />
          <circle cx="292" cy="108" r="36" fill="none" stroke="rgba(255,255,255,0.18)" />
          <line x1="292" y1="108" x2="246" y2="68" stroke="rgba(165,180,252,0.7)" strokeWidth="1.5" />
          <line x1="292" y1="108" x2="344" y2="74" stroke="rgba(165,180,252,0.7)" strokeWidth="1.5" />
          <line x1="292" y1="108" x2="338" y2="152" stroke="rgba(165,180,252,0.7)" strokeWidth="1.5" />
          <line x1="292" y1="108" x2="248" y2="152" stroke="rgba(165,180,252,0.45)" strokeWidth="1.2" />
          <circle cx="292" cy="108" r="11" fill="#ffffff" />
          <circle cx="246" cy="68" r="6.5" fill="#93c5fd" />
          <circle cx="344" cy="74" r="5.5" fill="#c7d2fe" />
          <circle cx="338" cy="152" r="6.5" fill="#93c5fd" />
          <circle cx="248" cy="152" r="5" fill="rgba(255,255,255,0.55)" />
        </svg>
        <div className="art-bottom-metrics">
          <span><strong>82.48%</strong> Accuracy</span>
          <span><strong>0.729</strong> Macro F1</span>
          <span><strong>99.6k</strong> Records</span>
        </div>
      </div>
    );
  }

  if (project.id === 'intelliops') {
    return (
      <div className="art-plate art-plate--emerald" aria-hidden="true">
        <div className="art-grid" />
        <div className="art-top-badge">Forecasting · Ridge &amp; LightGBM</div>
        <svg viewBox="0 0 420 220" className="art-svg">
          <defs>
            <linearGradient id="ioArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Axes */}
          <line x1="36" y1="176" x2="384" y2="176" stroke="rgba(255,255,255,0.2)" />
          <line x1="36" y1="42" x2="36" y2="176" stroke="rgba(255,255,255,0.2)" />
          <line x1="36" y1="90" x2="384" y2="90" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" />
          <line x1="36" y1="133" x2="384" y2="133" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" />

          {/* Baseline dashed line */}
          <path
            d="M36 146 L94 128 L152 138 L210 112 L268 122 L326 98 L384 108"
            fill="none"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />

          {/* Area under forecast curve */}
          <path
            d="M36 138 Q80 96 124 114 T212 88 T300 74 T384 56 L384 176 L36 176 Z"
            fill="url(#ioArea)"
          />

          {/* Model forecast curve */}
          <path
            d="M36 138 Q80 96 124 114 T212 88 T300 74 T384 56"
            fill="none"
            stroke="#6ee7b7"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Key forecast points */}
          <circle cx="124" cy="114" r="4.5" fill="#fff" />
          <circle cx="212" cy="88" r="4.5" fill="#fff" />
          <circle cx="300" cy="74" r="4.5" fill="#fff" />
          <circle cx="384" cy="56" r="6" fill="#6ee7b7" stroke="#fff" strokeWidth="2" />

          {/* Highlight pill */}
          <rect x="272" y="28" width="112" height="24" rx="12" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.28)" />
          <text x="328" y="44" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
            MAE -17% vs Base
          </text>
        </svg>
        <div className="art-bottom-metrics">
          <span><strong>-17%</strong> Weekly MAE</span>
          <span><strong>-2.9%</strong> Daily Error</span>
          <span><strong>182d</strong> UK Retail</span>
        </div>
      </div>
    );
  }

  return (
    <div className="art-plate art-plate--violet" aria-hidden="true">
      <div className="art-grid" />
      <div className="art-top-badge">Vision Transformer · OCR · XAI</div>
      <svg viewBox="0 0 420 220" className="art-svg">
        {/* Certificate wireframe */}
        <rect x="92" y="28" width="236" height="164" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
        {/* Patch grid overlay */}
        <line x1="170" y1="28" x2="170" y2="192" stroke="rgba(255,255,255,0.1)" />
        <line x1="250" y1="28" x2="250" y2="192" stroke="rgba(255,255,255,0.1)" />
        <line x1="92" y1="84" x2="328" y2="84" stroke="rgba(255,255,255,0.1)" />
        <line x1="92" y1="138" x2="328" y2="138" stroke="rgba(255,255,255,0.1)" />

        {/* Document lines */}
        <rect x="130" y="50" width="160" height="10" rx="5" fill="rgba(255,255,255,0.7)" />
        <rect x="150" y="70" width="120" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
        <rect x="116" y="102" width="188" height="6" rx="3" fill="rgba(255,255,255,0.26)" />
        <rect x="116" y="116" width="150" height="6" rx="3" fill="rgba(255,255,255,0.22)" />

        {/* Anomaly highlight box */}
        <rect x="242" y="132" width="70" height="44" rx="8" fill="rgba(244,114,182,0.26)" stroke="#f9a8d4" strokeWidth="2" />
        <circle cx="277" cy="154" r="11" fill="none" stroke="#f9a8d4" strokeWidth="2" />
        <line x1="277" y1="148" x2="277" y2="155" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="277" cy="160" r="1.4" fill="#fff" />

        {/* Signature line */}
        <path d="M118 164 Q134 150 148 162 T178 158" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" strokeLinecap="round" />

        {/* Scan line */}
        <line x1="76" y1="108" x2="344" y2="108" stroke="#c4b5fd" strokeWidth="2" opacity="0.85" />
      </svg>
      <div className="art-bottom-metrics">
        <span><strong>ViT</strong> Embeddings</span>
        <span><strong>ONNX</strong> Local</span>
        <span><strong>OCR</strong> Layout Check</span>
      </div>
    </div>
  );
}
