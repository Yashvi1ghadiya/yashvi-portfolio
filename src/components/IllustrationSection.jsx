
import { useEffect, useState } from 'react';
import './IllustrationSection.css';

const discoveries = [
  {
    title: 'NYC SUBWAY',
    subtitle: 'A little journey through the city that never sleeps.',
    note: 'Every station has a story.',
    type: 'subway',
    icon: '🚇',
    details: ['CITY LIFE', 'NEW YORK', 'URBAN STORIES'],
  },
  {
    title: 'PHO IN VIETNAM',
    subtitle: 'A warm bowl of Vietnamese comfort food.',
    note: 'A little culture in every bowl.',
    type: 'food',
    icon: '🍜',
    details: ['FOOD CULTURE', 'VIETNAM', 'LOCAL FLAVOURS'],
  },
  {
    title: 'FILTER KAAPI',
    subtitle: 'The beautiful tradition behind South Indian coffee.',
    note: 'Slow mornings, strong coffee.',
    type: 'coffee',
    icon: '☕',
    details: ['COFFEE CULTURE', 'SOUTH INDIA', 'DAILY RITUALS'],
  },
];

function GirlIllustration() {
  return (
    <svg viewBox="0 0 220 220" className="curiosity-girl" role="img" aria-label="Cute illustrated girl">
      <path
        d="M110 9 C128 9 132 27 146 25 C160 22 166 35 163 51 C181 55 185 70 174 85 C190 101 181 117 167 125 C174 145 158 158 142 154 C134 174 116 178 103 163 C87 178 70 170 67 153 C47 158 34 145 43 127 C24 117 25 99 41 88 C29 70 40 54 57 52 C54 32 71 22 88 29 C93 14 101 9 110 9Z"
        fill="#f1cf56"
      />
      <path
        d="M69 92 C66 57 87 39 116 42 C145 43 158 67 150 99 L145 139 L75 139Z"
        fill="#30241f"
      />
      <path
        d="M76 94 C76 65 91 54 113 54 C137 54 148 73 144 104 L138 132 C132 150 93 150 82 131Z"
        fill="#d99470"
      />
      <path d="M77 82 C84 52 111 43 137 62 C125 65 117 64 105 61 C98 76 88 82 77 82Z" fill="#30241f"/>
      <path d="M76 89 C64 72 66 57 82 49 C77 67 87 75 90 78Z" fill="#30241f"/>
      <path d="M140 79 C154 75 157 96 146 107 L143 91Z" fill="#30241f"/>
      <ellipse cx="99" cy="99" rx="3.5" ry="5" fill="#30241f"/>
      <ellipse cx="127" cy="99" rx="3.5" ry="5" fill="#30241f"/>
      <path d="M105 117 Q113 124 122 116" fill="none" stroke="#8d453b" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="88" cy="112" r="5" fill="#e77f72" opacity=".55"/>
      <circle cx="138" cy="112" r="5" fill="#e77f72" opacity=".55"/>
      <path d="M89 143 Q111 129 137 143 L148 183 L78 183Z" fill="#8c9c79"/>
      <path d="M79 183 Q110 170 148 183" fill="none" stroke="#5e7051" strokeWidth="3"/>
      <path d="M88 65 Q77 83 80 103" fill="none" stroke="#493128" strokeWidth="5" strokeLinecap="round"/>
      <path d="M143 64 Q157 85 148 108" fill="none" stroke="#493128" strokeWidth="5" strokeLinecap="round"/>
    </svg>
  );
}

function IllustrationArtwork({ item }) {
  return (
    <div className={`illustration-artwork artwork-${item.type}`}>
      {item.type === 'subway' && (
        <svg viewBox="0 0 360 260" role="img" aria-label="Hand drawn subway map">
          <path d="M38 195 L105 130 L158 160 L230 65 L321 103" />
          <path d="M42 67 L110 105 L170 70 L235 130 L310 175" />
          <path d="M105 130 L110 105 M158 160 L170 70 M235 130 L230 65" />
          <path d="M38 195 L42 67 M230 65 L310 175" className="art-line-light"/>
          {[ [38,195], [105,130], [158,160], [230,65], [321,103], [42,67], [110,105], [170,70], [235,130], [310,175] ].map(([x,y],i) => (
            <circle key={i} cx={x} cy={y} r="7"/>
          ))}
          <rect x="128" y="184" width="100" height="40" rx="8" className="art-fill"/>
          <text x="178" y="210" textAnchor="middle">SUBWAY</text>
        </svg>
      )}

      {item.type === 'food' && (
        <svg viewBox="0 0 360 260" role="img" aria-label="Illustrated Vietnamese noodle bowl">
          <path d="M90 118 Q180 205 270 118" />
          <path d="M90 118 Q180 92 270 118" />
          <path d="M105 129 Q180 192 255 129" />
          <path d="M115 116 Q180 90 245 116" className="art-line-light"/>
          <path d="M130 112 Q110 62 135 48 M175 108 Q158 52 180 35 M216 109 Q230 62 211 43" />
          <path d="M140 118 Q130 80 150 72 M185 110 Q198 78 180 60" className="art-line-light"/>
          <path d="M110 143 L95 173 M250 143 L265 173" />
          <path d="M120 175 Q180 198 240 175" />
          <circle cx="150" cy="118" r="8" className="art-fill"/>
          <circle cx="202" cy="125" r="8" className="art-fill"/>
          <path d="M90 185 Q180 225 270 185" />
        </svg>
      )}

      {item.type === 'coffee' && (
        <svg viewBox="0 0 360 260" role="img" aria-label="Illustrated South Indian filter coffee">
          <path d="M116 103 L244 103 L229 181 Q180 205 131 181Z" />
          <path d="M244 118 Q296 104 282 151 Q273 175 233 164" />
          <path d="M125 120 Q180 138 237 120" className="art-line-light"/>
          <path d="M143 103 L143 77 L217 77 L217 103" />
          <path d="M155 77 L155 51 L205 51 L205 77" />
          <path d="M160 51 Q180 38 200 51" />
          <path d="M166 36 Q151 17 168 8 M192 36 Q209 17 194 8" />
          <path d="M133 182 Q180 198 228 182 L242 207 L118 207Z" />
          <path d="M144 191 Q180 204 216 191" className="art-line-light"/>
          <path d="M95 215 L265 215" />
        </svg>
      )}
      <span className="art-spark spark-one">✳</span>
      <span className="art-spark spark-two">✧</span>
      <span className="art-spark spark-three">〰</span>
    </div>
  );
}

export default function IllustrationSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % discoveries.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const active = discoveries[activeIndex];

  return (
    <section className="curiosity-section" id="curiosity">
      <div className="curiosity-intro">
        <div className="girl-art-wrap">
          <GirlIllustration />
          <span className="girl-spark">✳</span>
        </div>

        <h2>
          Curiosity is a
          <br />
          useful <span>habit.</span>
        </h2>

        <p>
          I love exploring little things about the world.
          Here are a few discoveries worth sharing.
        </p>

        <span className="curiosity-caption">A curious mind, always.</span>
      </div>

      <div
        className="curiosity-feature"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
        }}
      >
        <div className="curiosity-feature-top">
          <span>FIELD NOTES / 00{activeIndex + 1}</span>
          <span>THINGS I FIND INTERESTING</span>
        </div>

        <div className="curiosity-changing-art" key={active.type}>
          <IllustrationArtwork item={active} />
        </div>

        <div className="curiosity-feature-copy" key={`copy-${active.type}`}>
          <span className="curiosity-eyebrow">{active.details.join(' · ')}</span>
          <h3>{active.title}</h3>
          <p>{active.subtitle}</p>
          <span className="curiosity-handnote">↗ {active.note}</span>
        </div>

        <div className="curiosity-controls">
          <div className="curiosity-dots" aria-label="Choose an illustration">
            {discoveries.map((item, index) => (
              <button
                key={item.type}
                className={activeIndex === index ? 'active' : ''}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${item.title}`}
                aria-pressed={activeIndex === index}
              />
            ))}
          </div>

          <button
            className="curiosity-next"
            onClick={() => setActiveIndex((current) => (current + 1) % discoveries.length)}
            aria-label="Next illustration"
          >
            next discovery ↗
          </button>
        </div>
      </div>
    </section>
  );
}
