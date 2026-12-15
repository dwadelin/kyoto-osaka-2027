import { places, routes } from "./data.js";

const art = `
<symbol id="art-tree" viewBox="0 0 40 60"><path d="M20 36v21" stroke="#8e795b" stroke-width="4"/><path d="M20 3C5 14 1 35 8 40c5 5 20 5 25-1C40 31 32 10 20 3" fill="#8eae85"/><path d="M20 14v27" stroke="#6d9066" stroke-width="2"/></symbol>
<symbol id="art-pagoda" viewBox="0 0 100 100"><path d="M49 5v13" stroke="#5a6c60" stroke-width="2"/><path d="M43 16h13v15H43zM37 36h25v15H37zM31 58h37v15H31zM23 78h54v13H23z" fill="#c58c65" stroke="#855e47" stroke-width="1.5"/><g fill="#536b60" stroke="#3e5b50" stroke-linejoin="round"><path d="M49 15 27 30h45zM49 34 19 51h61zM49 55 11 74h77zM49 74 3 94h94z"/></g><g fill="#f4d2a4"><path d="M45 37h9v9h-9zM44 59h12v10H44zM43 80h15v10H43z"/></g></symbol>
<symbol id="art-temple" viewBox="0 0 100 100"><path d="M15 87h72M23 66v21m16-21v21m23-21v21m15-21v21" stroke="#8b694e" stroke-width="5"/><path d="M19 41h64v26H19z" fill="#c59c71"/><path d="M50 15C39 32 19 33 6 42c28 7 61 7 89-1-19-8-31-10-45-26" fill="#576b60" stroke="#40574d" stroke-width="2"/><path d="M16 65h72v7H16z" fill="#a77a53"/><path d="M27 45v18m13-18v18m18-18v18m14-18v18" stroke="#5e4f40" stroke-width="5"/><path d="M7 72h85v5H7z" fill="#82674d"/><path d="M79 79v14m8-14v14" stroke="#82674d" stroke-width="2"/></symbol>
<symbol id="art-torii" viewBox="0 0 100 100"><g fill="#d66c4a" stroke="#a85037" stroke-width="1.5"><path d="M21 20h9v68H19zM70 20h9l2 68H70z"/><path d="M12 33h76v7H12z"/><path d="M7 16Q50 27 93 16l-3 9Q50 35 10 25z"/></g><path d="M7 15Q50 25 93 15" fill="none" stroke="#45594e" stroke-width="5"/><path d="M45 29h10v18H45z" fill="#b4553c"/><path d="M18 83h13v9H18zM69 83h13v9H69z" fill="#4b6053"/><path d="M33 48h5v35h-5zM61 48h5v35h-5z" fill="#e49d79"/><path d="M28 45h44v5H28z" fill="#d78c65"/></symbol>
<symbol id="art-bamboo" viewBox="0 0 100 100"><path d="M26 90 31 13m16 77-3-85m22 85 7-73" stroke="#648a63" stroke-width="7"/><path d="M24 69h7m-5-22h7m-4-18h7m7 43h8m-9-24h8m-9-22h8m15 43h8m-5-22h8m-6-17h8" stroke="#c2cb8f" stroke-width="2"/><g fill="#8bab75"><path d="M29 40C11 35 10 22 11 18c15 1 20 12 18 22M46 32C59 18 67 18 76 19 67 33 55 35 46 32M68 56c15-15 22-13 29-12-8 13-18 17-29 12M29 64C12 60 8 50 6 43c15-1 22 8 23 21M44 67c12-15 21-17 28-16-5 15-14 20-28 16"/></g><path d="M38 92q14-23 27 0" fill="#ead8af"/></symbol>
<symbol id="art-castle" viewBox="0 0 100 100"><path d="M19 85h63l8 13H10z" fill="#b6ac90"/><path d="M22 64h57v22H22zM30 42h41v22H30zM38 22h25v20H38z" fill="#f9f3d9" stroke="#b9b49a"/><g fill="#6d9983" stroke="#426c58" stroke-width="1.5"><path d="M50 9 26 25h49zM50 30 16 47h69zM50 52 6 71h89z"/></g><path d="M44 75h13v11H44zM45 46h10v12H45zM46 25h8v9H46z" fill="#747c66"/><path d="M23 8 28 16m49-8-5 8" stroke="#c9a759" stroke-width="3"/><path d="M19 82h63" stroke="#c9a759" stroke-width="3"/></symbol>
<symbol id="art-station" viewBox="0 0 100 100"><path d="M12 41h77v45H12z" fill="#bbc7bc" stroke="#6f8b7c" stroke-width="2"/><path d="M5 38 52 21l43 17" fill="#7c998c"/><path d="M21 48h58v18H21z" fill="#edf0d9"/><path d="M29 48v18m13-18v18m14-18v18m14-18v18" stroke="#8fa497" stroke-width="2"/><path d="M32 75h36v11H32z" fill="#547364"/><path d="M53 5v25M46 11h14M46 17h14" stroke="#ac9a6e" stroke-width="3"/><path d="M7 89h86" stroke="#7c8c78" stroke-width="4"/></symbol>
<symbol id="art-sky" viewBox="0 0 100 100"><path d="M19 24h23v68H19zM60 24h23v68H60z" fill="#b9c7ba" stroke="#6a877b" stroke-width="2"/><path d="M17 15h68v20H17z" fill="#d4dac7" stroke="#6a877b" stroke-width="2"/><ellipse cx="51" cy="24" rx="14" ry="7" fill="#f6efd8" stroke="#6a877b" stroke-width="2"/><path d="m40 78 22-37m-19 0 20 37" stroke="#839987" stroke-width="3"/><path d="M25 43h10m-10 10h10m-10 10h10m-10 10h10m32-30h10m-10 10h10m-10 10h10m-10 10h10" stroke="#718d7d" stroke-width="2"/></symbol>
<symbol id="art-street" viewBox="0 0 100 100"><path d="M7 37h26v52H7zM38 20h27v69H38zM71 41h22v48H71z" fill="#d9b18c" stroke="#a17c5c" stroke-width="1.5"/><path d="M3 36h34v7H3zM35 19h32v8H35zM67 40h29v7H67z" fill="#5e7c6a"/><path d="M14 49h13v23H14zM44 34h15v31H44zM76 53h11v21H76z" fill="#f2d4a1"/><path d="M48 40h7m-7 7h7m-7 7h7M17 55h7m-7 7h7" stroke="#a85e47" stroke-width="2"/><path d="M4 88h93" stroke="#aaa68d" stroke-width="4"/><path d="M17 80h6v8m24-13h10v13m22-9h6v9" stroke="#7e6852" stroke-width="4"/><circle cx="83" cy="26" r="11" fill="#d7805a"/><path d="M74 27q9-13 18 0" fill="none" stroke="#8b533d" stroke-width="2"/></symbol>
<symbol id="art-tower" viewBox="0 0 100 100"><path d="m48 30-16 62m20-62 16 62M32 92h36M42 53h16M37 72h26m-24-5 22 15m-19-29 15 14" stroke="#7d8c7b" fill="none" stroke-width="3"/><path d="M34 14h33v22H34z" fill="#d5c9a9" stroke="#7a8c7c" stroke-width="2"/><path d="M31 21h39v7H31z" fill="#8fa69a"/><path d="M48 3v11m-8-4h17" stroke="#7d8c7b" stroke-width="2"/><path d="M12 72h15v20H12zM73 64h17v28H73z" fill="#d7aa84"/><path d="M8 70h23m38-7h24" stroke="#a97456" stroke-width="3"/></symbol>
<symbol id="art-airport" viewBox="0 0 100 100"><path d="M6 70h87v18H6z" fill="#d2d7c2" stroke="#8e9e8b" stroke-width="2"/><path d="M17 73h10v7H17zM34 73h10v7H34zM51 73h10v7H51z" fill="#8eac9e"/><path d="M77 45v25m-7-28h14v7H70z" stroke="#789584" stroke-width="3" fill="#ccd8c8"/><path d="m18 30 23 2 17-18 6 1-9 19 27 9-4 5-28-4-15 12-6-1 10-15-22-5z" fill="#eee8d0" stroke="#6e8d80" stroke-width="2"/></symbol>`;

export function renderMap() {
  const trees = [
    [363, 69],
    [386, 55],
    [405, 80],
    [837, 120],
    [851, 154],
    [822, 338],
    [802, 355],
    [735, 438],
    [709, 458],
    [139, 184],
    [166, 191],
    [97, 390],
    [112, 408],
    [481, 525],
    [500, 538],
    [520, 521],
    [542, 541],
  ];
  return `<svg class="illustration" viewBox="0 0 900 700" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="京都大阪插畫景點與交通示意圖"><defs>${art}<pattern id="paper-dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".5" fill="#b9b18f" opacity=".18"/></pattern></defs>
  <rect width="900" height="700" fill="#f4f0df"/><rect width="900" height="700" fill="url(#paper-dots)"/>
  <path d="M346 0C303 80 388 141 328 198S419 280 482 233 570 182 671 222 886 196 900 150V0z" fill="#e4e8d2"/><path d="M704 0q40 68 99 49T900 80V0z" fill="#d7e0c7"/><path d="M0 412C85 444 89 516 138 556S180 659 207 700H0z" fill="#cdded7"/><path d="M0 454c54-1 73 75 90 97s32 41 48 48" fill="none" stroke="#b9d0c7" stroke-width="2"/><path d="M0 477c34 2 53 65 70 88" fill="none" stroke="#b9d0c7" stroke-width="2"/>
  <path d="M715 0C667 79 739 118 691 188s61 103 91 172 70 107 118 105" fill="none" stroke="#bfd7ca" stroke-width="16"/><path d="M900 487C698 475 662 505 559 422S299 410 161 324 94 303 0 295" fill="none" stroke="#c4d9cd" stroke-width="17"/>
  <g fill="#bdcba9" opacity=".65"><path d="m453 25 22-22 26 23zM488 26l26-24 24 25zM789 67l24-27 26 27zM816 69l30-36 30 37zM546 158l20-23 19 23z"/></g>
  <g stroke="#e5ddc3" fill="none" stroke-width="3"><path d="M490 54h161m-135 40h133m-111 39h105m-81 42h98M537 39v139m41-139v137m39-139v143M144 368h218m-229 41h223m-209 40h211M174 354v109m40-109v104m87-104v100"/></g>
  <g>${trees.map(([x, y]) => `<use href="#art-tree" x="${x}" y="${y}" width="24" height="36"/>`).join("")}</g>
  <g transform="translate(74 82)" fill="none" stroke="#82907a" stroke-width="1.5"><path d="m0-24-8 22 8-5 8 5z" fill="#82907a"/><path d="M0-7v30m-15-8h30"/><text y="-34" text-anchor="middle" fill="#687963" stroke="none" font-size="13" letter-spacing="2">N</text></g>
  <g fill="#62816b"><text x="580" y="52" class="map-city">京 都</text><text x="582" y="73" class="map-city-en">K Y O T O</text><text x="132" y="286" class="map-city">大 阪</text><text x="134" y="307" class="map-city-en">O S A K A</text></g>
  <text x="47" y="508" fill="#91afa5" font-size="14" letter-spacing="4" transform="rotate(-62 47 508)">OSAKA BAY</text>
  <g fill="#81927a" font-size="12" letter-spacing="2"><text x="729" y="211" transform="rotate(66 729 211)">鴨 川</text><text x="518" y="430" transform="rotate(28 518 430)">淀 川</text></g>
  ${routes.map((route) => `<g class="map-route route-${route.color}" data-map-route="${route.id}" role="button" tabindex="0" aria-label="交通：${route.from}到${route.to}，${route.duration}"><path d="${route.path}" class="route-hit"/><path d="${route.path}" class="route-visible"/></g>`).join("")}
  <g transform="translate(397 304) rotate(-14)"><rect x="-7" y="-17" width="133" height="25" rx="12" fill="#f9f5e8" stroke="#cfd5ba"/><text x="60" y="0" text-anchor="middle" fill="#71846a" font-size="12">JR 京都線 · 約 30 分</text></g>
  <g transform="translate(293 572) rotate(-27)"><rect x="-100" y="-16" width="153" height="24" rx="12" fill="#f9f5e8"/><text x="-24" y="0" text-anchor="middle" fill="#779396" font-size="12">HARUKA · 約 80 分</text></g>
  ${places.map((place) => `<g class="map-place" data-map-place="${place.id}" data-map-region="${place.region}" role="button" tabindex="0" aria-label="景點：${place.name}，第${place.day}天" transform="translate(${place.x} ${place.y})"><ellipse class="place-ground" cx="0" cy="30" rx="49" ry="11" fill="#dce0bf"/><circle class="place-halo" cx="0" cy="-5" r="53"/><use href="#art-${place.symbol}" x="-43" y="-58" width="86" height="86"/><g class="day-pin"><circle cx="32" cy="-46" r="12" fill="#ca7856" stroke="#f8f5e7" stroke-width="3"/><text x="32" y="-42" text-anchor="middle" font-size="10" fill="white">${place.day}</text></g><text class="place-name" x="0" y="56" text-anchor="middle">${place.name}</text></g>`).join("")}
  <g transform="translate(650 595) rotate(-8)" fill="#a1a486"><path d="M-64-17q13-12 26 0m9 0q13-12 26 0" fill="none" stroke="#a1a486" stroke-width="2"/><text x="0" y="22" text-anchor="middle" font-family="Georgia, serif" font-size="23" font-style="italic">A little adventure,</text><text x="0" y="48" text-anchor="middle" font-family="Georgia, serif" font-size="23" font-style="italic">a lot of memories.</text><path d="M-56 63q55 8 113-3" stroke="#b0b293" fill="none"/></g>
  </svg>`;
}
