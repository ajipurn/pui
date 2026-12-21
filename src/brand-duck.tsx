/**
 * The pui duck for the top bar. One waterline runs the full width over the duck's lower body and slides one wavelength
 * per loop, so the water flows without a seam; it rests under reduced motion. The water is an svg of its own because the
 * compositor can slide a whole svg, while a path moving inside one repaints the top bar on every frame of every page.
 * The favicon and README keep the static logo.svg, which draws the same duck with still water.
 */
export function BrandDuck() {
  return (
    <div className="duck" aria-hidden="true">
      <svg viewBox="20 40 1050 880" preserveAspectRatio="none">
        <g stroke="currentColor" strokeWidth="64" strokeLinejoin="round" strokeLinecap="round">
          <path fill="#ff9039" d="M305 275C230 230 120 190 80 260C50 320 110 400 200 410C250 415 290 420 305 420Z" />
          <path fill="#ffcf43" stroke="none" d="M228 800C228 700 245 630 290 540C315 490 305 470 300 430C290 330 330 200 420 130C520 70 660 110 705 220C745 320 720 430 690 530C760 580 900 620 955 680C950 730 930 770 905 800L905 860L228 860Z" />
          <path fill="none" d="M228 800C228 700 245 630 290 540C315 490 305 470 300 430C290 330 330 200 420 130C520 70 660 110 705 220C745 320 720 430 690 530C760 580 900 620 955 680C950 730 930 770 905 800" />
          <path fill="#ffcf43" d="M640 600C600 560 700 545 820 550C920 555 1000 590 1025 625C960 680 850 710 740 705C660 700 615 660 640 600Z" />
        </g>
        <circle cx="470" cy="280" r="34" fill="#171a21" />
      </svg>
      <div className="duck-sea">
        <svg className="duck-water" viewBox="20 673.6 1280 246.4" preserveAspectRatio="none">
          <path stroke="currentColor" strokeWidth="64" fill="var(--g-bg, #fff)" d="M-55 800C-15 840 20 840 60 800C100 760 135 760 175 800C215 840 250 840 290 800C330 760 365 760 405 800C445 840 480 840 520 800C560 760 595 760 635 800C675 840 710 840 750 800C790 760 825 760 865 800C905 840 940 840 980 800C1020 760 1055 760 1095 800C1135 840 1170 840 1210 800C1250 760 1285 760 1325 800C1365 840 1400 840 1440 800L1440 1000L-55 1000Z" />
        </svg>
      </div>
    </div>
  );
}
