/**
 * Final CTA line art (Figma "Line art · isometric ingot stack + component tiles", exported 1207x470).
 * Strokes follow currentColor; face fills are mixed from currentColor and the band colour (--la-bg) or the
 * paper colour, so the same drawing reads in light and dark themes. Decorative only.
 */
const ink = (p: number) => `color-mix(in srgb, currentColor ${p}%, var(--la-bg))`;
const lit = (p: number) => `color-mix(in srgb, var(--color-paper) ${p}%, var(--la-bg))`;
const F = { f1: ink(7), f2: ink(3.5), f3: ink(1.3), f4: "var(--la-bg)", f5: lit(36), f6: lit(64), f7: "var(--color-paper)" };

import type React from "react";

export function CtaLineArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1207 470" fill="none" aria-hidden="true" focusable="false" className={className}>
      <g className="la-grid">
        <path d="M604 -34L-26.5 330" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M604 -34L1234.5 330" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M626.5 -21L-3.89999 343" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M581.5 -21L1211.9 343" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M649 -8L18.6 356" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M559 -8L1189.4 356" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M671.5 5L41.1 369" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M536.5 5L1166.9 369" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M694.1 18L63.6 382" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M513.9 18L1144.4 382" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M716.6 31L86.1 395" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M491.4 31L1121.9 395" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M739.1 44L108.6 408" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M468.9 44L1099.4 408" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M761.6 57L131.2 421" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M446.4 57L1076.8 421" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M784.1 70L153.7 434" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M423.9 70L1054.3 434" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M806.6 83L176.2 447" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M401.4 83L1031.8 447" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M829.2 96L198.7 460" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M378.8 96L1009.3 460" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M851.7 109L221.2 473" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M356.3 109L986.8 473" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M874.2 122L243.7 486" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M333.8 122L964.3 486" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M896.7 135L266.3 499" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M311.3 135L941.7 499" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M919.2 148L288.8 512" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M288.8 148L919.2 512" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M941.7 161L311.3 525" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M266.3 161L896.7 525" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M964.3 174L333.8 538" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M243.7 174L874.2 538" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M986.8 187L356.3 551" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M221.2 187L851.7 551" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1009.3 200L378.8 564" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M198.7 200L829.2 564" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1031.8 213L401.4 577" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M176.2 213L806.6 577" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1054.3 226L423.9 590" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M153.7 226L784.1 590" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1076.8 239L446.4 603" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M131.2 239L761.6 603" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1099.4 252L468.9 616" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M108.6 252L739.1 616" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1121.9 265L491.4 629" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M86.1 265L716.6 629" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1144.4 278L513.9 642" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M63.6 278L694.1 642" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1166.9 291L536.5 655" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M41.1 291L671.5 655" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1189.4 304L559 668" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M18.6 304L649 668" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1211.9 317L581.5 681" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M-3.89999 317L626.5 681" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M1234.5 330L604 694" stroke="currentColor" strokeOpacity="0.06" />
        <path d="M-26.5 330L604 694" stroke="currentColor" strokeOpacity="0.06" />
      </g>
      <g className="la-ingot" style={{ "--i": 0 } as React.CSSProperties}>
        <path d="M486.9 288.4L577 340.4V307.9L502.7 265L486.9 288.4Z" fill={F.f2} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M622 314.4L577 340.4V307.9L606.3 291L622 314.4Z" fill={F.f1} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M531.9 248.1L606.3 291L577 307.9L502.7 265L531.9 248.1Z" fill={F.f5} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M531.9 248.1L577 307.9" stroke="currentColor" strokeOpacity="0.08" />
      </g>
      <g className="la-ingot" style={{ "--i": 1 } as React.CSSProperties}>
        <path d="M581.5 343L671.5 395V362.5L597.2 319.6L581.5 343Z" fill={F.f2} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M716.6 369L671.5 395V362.5L700.8 345.6L716.6 369Z" fill={F.f1} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M626.5 302.7L700.8 345.6L671.5 362.5L597.2 319.6L626.5 302.7Z" fill={F.f5} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M626.5 302.7L671.5 362.5" stroke="currentColor" strokeOpacity="0.08" />
      </g>
      <g className="la-ingot" style={{ "--i": 2 } as React.CSSProperties}>
        <path d="M480.2 346.9L570.2 398.9V366.4L495.9 323.5L480.2 346.9Z" fill={F.f2} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M615.3 372.9L570.2 398.9V366.4L599.5 349.5L615.3 372.9Z" fill={F.f1} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M525.2 306.6L599.5 349.5L570.2 366.4L495.9 323.5L525.2 306.6Z" fill={F.f5} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M525.2 306.6L570.2 366.4" stroke="currentColor" strokeOpacity="0.08" />
      </g>
      <g className="la-ingot" style={{ "--i": 3 } as React.CSSProperties}>
        <path d="M574.7 401.5L664.8 453.5V421L590.5 378.1L574.7 401.5Z" fill={F.f2} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M709.8 427.5L664.8 453.5V421L694.1 404.1L709.8 427.5Z" fill={F.f1} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M619.8 361.2L694.1 404.1L664.8 421L590.5 378.1L619.8 361.2Z" fill={F.f5} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M619.8 361.2L664.8 421" stroke="currentColor" strokeOpacity="0.08" />
      </g>
      <g className="la-ingot" style={{ "--i": 4 } as React.CSSProperties}>
        <path d="M507.2 307.9L597.2 359.9V327.4L522.9 284.5L507.2 307.9Z" fill={F.f2} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M642.3 333.9L597.2 359.9V327.4L626.5 310.5L642.3 333.9Z" fill={F.f1} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M552.2 267.6L626.5 310.5L597.2 327.4L522.9 284.5L552.2 267.6Z" fill={F.f5} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M552.2 267.6L597.2 327.4" stroke="currentColor" strokeOpacity="0.08" />
      </g>
      <g className="la-ingot" style={{ "--i": 5 } as React.CSSProperties}>
        <path d="M554.5 335.2L644.5 387.2V354.7L570.2 311.8L554.5 335.2Z" fill={F.f2} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M689.6 361.2L644.5 387.2V354.7L673.8 337.8L689.6 361.2Z" fill={F.f1} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M599.5 294.9L673.8 337.8L644.5 354.7L570.2 311.8L599.5 294.9Z" fill={F.f5} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M599.5 294.9L644.5 354.7" stroke="currentColor" strokeOpacity="0.08" />
      </g>
      <g className="la-ingot" style={{ "--i": 6 } as React.CSSProperties}>
        <path d="M517.3 305.9L607.4 357.9V325.4L533.1 282.6L517.3 305.9Z" fill={F.f2} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M652.4 331.9L607.4 357.9V325.4L636.6 308.6L652.4 331.9Z" fill={F.f1} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M562.3 265.7L636.6 308.6L607.4 325.4L533.1 282.6L562.3 265.7Z" fill={F.f5} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.32" />
        <path d="M562.3 265.7L607.4 325.4" stroke="currentColor" strokeOpacity="0.08" />
      </g>
      <g className="la-tile la-drop">
        <path d="M491.4 25.7998L581.5 77.7998L513.9 116.8L423.9 64.7998L491.4 25.7998Z" fill={F.f6} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.26" />
        <path d="M491.4 25.7998V27.2855M491.4 109V107.514M491.4 31.2474V34.2189M491.4 38.1808V41.1522M491.4 45.1141V48.0855M491.4 52.0474V55.0188M491.4 58.9808V61.9522M491.4 65.9141V68.8855M491.4 72.8474V75.8188M491.4 79.7808V82.7522M491.4 86.7141V89.6855M491.4 93.6474V96.6189M491.4 100.581V103.552" stroke="currentColor" strokeOpacity="0.12" />
        <path d="M513.9 116.8V118.286M513.9 200V198.514M513.9 122.247V125.219M513.9 129.181V132.152M513.9 136.114V139.086M513.9 143.047V146.019M513.9 149.981V152.952M513.9 156.914V159.886M513.9 163.847V166.819M513.9 170.781V173.752M513.9 177.714V180.686M513.9 184.647V187.619M513.9 191.581V194.552" stroke="currentColor" strokeOpacity="0.12" />
        <path d="M491.4 36.2002L531.9 59.6002L520.7 66.1002L480.2 42.7002L491.4 36.2002Z" fill={F.f3} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.18" />
      </g>
      <g className="la-tile la-float" style={{ "--d": "0s" } as React.CSSProperties}>
        <path d="M941.7 207.8L1018.3 252L959.8 285.8L883.2 241.6L941.7 207.8Z" fill={F.f6} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.26" />
        <path d="M941.7 207.8V209.262M941.7 317V315.537M941.7 213.162V216.087M941.7 219.987V222.912M941.7 226.812V229.737M941.7 233.637V236.562M941.7 240.462V243.387M941.7 247.287V250.212M941.7 254.112V257.037M941.7 260.937V263.862M941.7 267.762V270.687M941.7 274.587V277.512M941.7 281.412V284.337M941.7 288.237V291.162M941.7 295.062V297.987M941.7 301.887V304.812M941.7 308.712V311.637" stroke="currentColor" strokeOpacity="0.12" />
        <path d="M959.8 285.8V287.262M959.8 395V393.537M959.8 291.162V294.087M959.8 297.987V300.912M959.8 304.812V307.737M959.8 311.637V314.562M959.8 318.462V321.387M959.8 325.287V328.212M959.8 332.112V335.037M959.8 338.937V341.862M959.8 345.762V348.687M959.8 352.587V355.512M959.8 359.412V362.337M959.8 366.237V369.162M959.8 373.062V375.987M959.8 379.887V382.812M959.8 386.712V389.637" stroke="currentColor" strokeOpacity="0.12" />
        <path d="M941.7 218.2L974.8 237.3L963.6 243.8L930.5 224.7L941.7 218.2Z" fill={F.f3} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.18" />
      </g>
      <g className="la-tile la-float" style={{ "--d": "-1.6s" } as React.CSSProperties}>
        <path d="M694.1 423.6L761.6 462.6L712.1 491.2L644.5 452.2L694.1 423.6Z" fill={F.f6} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.26" />
        <path d="M694.1 423.6V425.085M694.1 486V484.514M694.1 429.047V432.019M694.1 435.981V438.952M694.1 442.914V445.885M694.1 449.847V452.819M694.1 456.781V459.752M694.1 463.714V466.685M694.1 470.647V473.619M694.1 477.581V480.552" stroke="currentColor" strokeOpacity="0.12" />
        <path d="M694.1 434L722.2 450.3L711 456.8L682.8 440.5L694.1 434Z" fill={F.f3} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.18" />
      </g>
      <g className="la-tile la-float" style={{ "--d": "-3.1s" } as React.CSSProperties}>
        <path d="M221.2 192.2L293.3 233.8L239.2 265L167.2 223.4L221.2 192.2Z" fill={F.f6} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.26" />
        <path d="M221.2 192.2V193.633M221.2 239V237.568M221.2 197.453V200.319M221.2 204.139V207.004M221.2 210.825V213.69M221.2 217.51V220.376M221.2 224.196V227.061M221.2 230.882V233.747" stroke="currentColor" strokeOpacity="0.12" />
        <path d="M239.2 265V266.433M239.2 311.8V310.367M239.2 270.253V273.118M239.2 276.939V279.804M239.2 283.624V286.49M239.2 290.31V293.176M239.2 296.996V299.861M239.2 303.682V306.547" stroke="currentColor" strokeOpacity="0.12" />
        <path d="M221.2 202.6L251.8 220.3L240.6 226.8L210 209.1L221.2 202.6Z" fill={F.f3} strokeLinejoin="round" stroke="currentColor" strokeOpacity="0.18" />
      </g>
      <g className="la-link">
        <path d="M536.5 213L537.366 213.5M806.6 369L805.734 368.5M540.829 215.5L542.56 216.5M546.023 218.5L547.754 219.5M551.217 221.5L552.948 222.5M556.411 224.5L558.143 225.5M561.605 227.5L563.337 228.5M566.8 230.5L568.531 231.5M571.994 233.5L573.725 234.5M577.188 236.5L578.92 237.5M582.382 239.5L584.114 240.5M587.577 242.5L589.308 243.5M592.771 245.5L594.502 246.5M597.965 248.5L599.696 249.5M603.159 251.5L604.891 252.5M608.354 254.5L610.085 255.5M613.548 257.5L615.279 258.5M618.742 260.5L620.473 261.5M623.936 263.5L625.668 264.5M629.13 266.5L630.862 267.5M634.325 269.5L636.056 270.5M639.519 272.5L641.25 273.5M644.713 275.5L646.445 276.5M649.907 278.5L651.639 279.5M655.102 281.5L656.833 282.5M660.296 284.5L662.027 285.5M665.49 287.5L667.221 288.5M670.684 290.5L672.416 291.5M675.879 293.5L677.61 294.5M681.073 296.5L682.804 297.5M686.267 299.5L687.998 300.5M691.461 302.5L693.193 303.5M696.655 305.5L698.387 306.5M701.85 308.5L703.581 309.5M707.044 311.5L708.775 312.5M712.238 314.5L713.97 315.5M717.432 317.5L719.164 318.5M722.627 320.5L724.358 321.5M727.821 323.5L729.552 324.5M733.015 326.5L734.746 327.5M738.209 329.5L739.941 330.5M743.404 332.5L745.135 333.5M748.598 335.5L750.329 336.5M753.792 338.5L755.523 339.5M758.986 341.5L760.718 342.5M764.18 344.5L765.912 345.5M769.375 347.5L771.106 348.5M774.569 350.5L776.3 351.5M779.763 353.5L781.495 354.5M784.957 356.5L786.689 357.5M790.152 359.5L791.883 360.5M795.346 362.5L797.077 363.5M800.54 365.5L802.272 366.5" stroke="currentColor" strokeOpacity="0.18" />
        <path d="M775.1 402.8L774.232 403.302M676.1 460L676.968 459.498M680.442 457.491L682.179 456.488M685.653 454.481L687.389 453.477M690.863 451.47L692.6 450.466M696.074 448.459L697.811 447.456M701.284 445.449L703.021 444.445M706.495 442.438L708.232 441.435M711.705 439.428L713.442 438.424M716.916 436.417L718.653 435.414M722.126 433.407L723.863 432.403M727.337 430.396L729.074 429.393M732.547 427.386L734.284 426.382M737.758 424.375L739.495 423.372M742.968 421.365L744.705 420.361M748.179 418.354L749.916 417.351M753.389 415.344L755.126 414.34M758.6 412.333L760.337 411.33M763.811 409.323L765.547 408.319M769.021 406.312L770.758 405.309" stroke="currentColor" strokeOpacity="0.18" />
      </g>
      <g className="la-node">
        <path d="M539 210.5H534V215.5H539V210.5Z" fill={F.f4} stroke="currentColor" strokeOpacity="0.3" />
        <path d="M809.1 366.5H804.1V371.5H809.1V366.5Z" fill={F.f4} stroke="currentColor" strokeOpacity="0.3" />
        <path d="M777.6 400.3H772.6V405.3H777.6V400.3Z" fill={F.f4} stroke="currentColor" strokeOpacity="0.3" />
        <path d="M678.6 457.5H673.6V462.5H678.6V457.5Z" fill={F.f4} stroke="currentColor" strokeOpacity="0.3" />
      </g>
    </svg>
  );
}
