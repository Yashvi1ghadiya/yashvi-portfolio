
import './CraftScene.css';

export default function CraftScene() {
  return (
    <section className="craft-scene">

      {/* <div className="craft-topline">
        <span>02 / LITTLE CREATIONS</span>
        <span>ART · CRAFT · IMAGINATION</span>
      </div> */}

      <div className="craft-artwork">

        {/* Handwritten notes */}
        <div className="craft-note note-herbs">
          a little colour,
          <br />
          a little magic!
        </div>

        <div className="craft-note note-yarn">
          made slowly,
          <br />
          made with love ♡
        </div>

        <div className="craft-note note-paint">
          happy little
          <br />
          accidents!
        </div>

        {/* Main illustration */}
        <svg
          className="craft-svg"
          viewBox="0 0 700 450"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Hand-drawn painting and crochet art supplies"
        >

          <defs>
            <pattern
              id="craft-dots"
              width="9"
              height="9"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="4" cy="4" r="1.5" fill="#E5C36D" />
            </pattern>

            <pattern
              id="craft-lines"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 12 L12 0"
                stroke="#394777"
                strokeWidth="1.3"
              />
            </pattern>
          </defs>

          {/* Decorative stars */}
          <g stroke="#D2A83F" strokeWidth="2.5" strokeLinecap="round">
            <path d="M100 72 V102 M85 87 H115 M90 77 L110 97 M110 77 L90 97" />
            <path d="M580 65 V91 M567 78 H593 M571 69 L589 87 M589 69 L571 87" />
            <path d="M550 365 V387 M539 376 H561" />
          </g>

          {/* Yarn ball */}
          <g transform="translate(135 130)">
            <circle cx="0" cy="0" r="68" fill="#E9C96D" stroke="#394777" strokeWidth="3" />

            <path
              d="M-50 -20 C-15 -80 65 -50 53 -8 C40 35 -35 75 -45 20 C-55 -20 15 -70 45 -30 C85 20 10 75 -20 45 C-50 15 -5 -35 25 -12 C65 20 0 50 -25 15"
              stroke="#394777"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <path
              d="M-68 5 C-25 -15 20 -65 65 -35"
              stroke="#FFF8EA"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <path
              d="M-35 52 C-10 80 40 45 50 20"
              stroke="#394777"
              strokeWidth="3"
            />

            <path
              d="M-45 55 C-70 85 -95 72 -110 100"
              stroke="#394777"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Crochet hook */}
          <g stroke="#394777" strokeWidth="5" strokeLinecap="round">
            <path d="M220 70 L300 190" />
            <path d="M220 70 Q205 48 220 42" />
            <path d="M300 190 Q313 205 324 190" />
          </g>

          {/* Crochet flower */}
          <g transform="translate(330 100)">
            <g fill="#E9C96D" stroke="#394777" strokeWidth="2">
              <ellipse cx="0" cy="-20" rx="13" ry="22" />
              <ellipse cx="20" cy="-5" rx="13" ry="22" transform="rotate(70 20 -5)" />
              <ellipse cx="12" cy="20" rx="13" ry="22" transform="rotate(140 12 20)" />
              <ellipse cx="-15" cy="16" rx="13" ry="22" transform="rotate(210 -15 16)" />
              <ellipse cx="-22" cy="-8" rx="13" ry="22" transform="rotate(290 -22 -8)" />
            </g>
            <circle r="9" fill="#394777" />
          </g>

          {/* Open sketchbook */}
          <g transform="translate(245 265)">
            <path
              d="M0 25 Q80 -5 155 28 L150 135 Q75 105 5 140 Z"
              fill="#FFF8EA"
              stroke="#394777"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            <path
              d="M155 28 Q225 -5 300 25 L295 140 Q220 105 150 135 Z"
              fill="#F1E5CC"
              stroke="#394777"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            <path
              d="M155 28 L150 135"
              stroke="#394777"
              strokeWidth="3"
            />

            {/* Sketch on the page */}
            <path
              d="M35 95 Q55 35 85 72 Q110 105 125 50"
              stroke="#394777"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <circle cx="83" cy="63" r="13" stroke="#D5AD4F" strokeWidth="3" />

            <path
              d="M185 75 Q210 30 245 70 Q260 95 275 55"
              stroke="#394777"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <path
              d="M180 105 Q225 80 270 112"
              stroke="#D5AD4F"
              strokeWidth="3"
            />

            {/* Notebook lines */}
            <g stroke="#B9B1A0" strokeWidth="1.5">
              <path d="M20 115 L120 115 M175 125 L275 125" />
            </g>
          </g>

          {/* Paint palette */}
          <g transform="translate(500 200) rotate(-12)">
            <path
              d="M-55 -5 C-65 -55 25 -80 65 -40 C105 0 50 70 0 55 C-25 48 -12 18 -35 25 C-65 35 -80 20 -55 -5 Z"
              fill="#FFF8EA"
              stroke="#394777"
              strokeWidth="4"
            />

            <g stroke="#394777" strokeWidth="2">
              <circle cx="-20" cy="-35" r="12" fill="#D47B63" />
              <circle cx="15" cy="-45" r="12" fill="#E9C96D" />
              <circle cx="45" cy="-20" r="12" fill="#83977A" />
              <circle cx="30" cy="15" r="12" fill="#9A91C3" />
            </g>

            <ellipse cx="-45" cy="5" rx="12" ry="8" fill="#FFF8EA" />
          </g>

          {/* Paintbrush */}
          <g transform="translate(540 300) rotate(35)">
            <path
              d="M0 0 L8 125"
              stroke="#394777"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M0 0 L8 125"
              stroke="#E9C96D"
              strokeWidth="3"
            />
            <path
              d="M-7 -5 Q0 -35 12 -5 L10 8 L-5 8 Z"
              fill="#D47B63"
              stroke="#394777"
              strokeWidth="2"
            />
          </g>

          {/* Little decorative leaves */}
          <g stroke="#83977A" strokeWidth="3" strokeLinecap="round">
            <path d="M100 300 Q60 250 80 225 Q120 235 100 300" />
            <path d="M100 300 Q120 255 150 265 Q150 295 100 300" />
            <path d="M100 300 L100 330" />
          </g>

          {/* Curved handwritten arrows */}
          <g
            stroke="#514879"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <path d="M210 115 Q250 80 260 150" />
            <path d="M252 140 L260 150 L264 137" />

            <path d="M420 155 Q470 135 475 180" />
            <path d="M466 172 L475 180 L480 167" />

            <path d="M180 330 Q125 355 105 315" />
            <path d="M105 315 L105 328 L117 322" />
          </g>

        </svg>
      </div>

      <div className="craft-tagline">
        Some things are better made by hand <span>♡</span>
      </div>

      <p className="craft-caption">
        a little patience, a little imagination, lots of love.
      </p>

      {/* <div className="craft-footer">
        <span>MAKE SOMETHING</span>
        <span>JUST FOR JOY</span>
      </div> */}

    </section>
  );
}
