import { useId } from 'react'

export interface Design { theme: string, stamp: boolean, sail: boolean }

export const themes = [
  { id: 'day', label: '晴空', name: 'AZURE',
    swatch: 'linear-gradient(156deg, #59b4f4 0%,#ace5fa 48%,#3ab9be 48%,#0062a5 100%)',
    sky: '#4696eb', haze: '#b2efff', sun: '#ffdc72', sea: '#36d7cc', deep: '#004690', hill: '#168669' },
  { id: 'sunset', label: '落日', name: 'SUNSET',
    swatch: 'linear-gradient(156deg,#fe8264,#ffd19d 48%,#e58489 48%,#784275)',
    sky: '#ff7567', haze: '#ffd698', sun: '#fff4bf', sea: '#f38e77', deep: '#522c70', hill: '#794269' },
  { id: 'night', label: '月夜', name: 'MIDNIGHT',
    swatch: 'linear-gradient(156deg,#1b235d,#7973d2 48%,#334c9b 48%,#0b2140)',
    sky: '#111642', haze: '#917ece', sun: '#f7f4ce', sea: '#405fbe', deep: '#061a42', hill: '#183763' }
]

// All artwork is drawn locally by this example. The SDK supplies only the controls.
export function Coast({ design }: { design: Design }) {
  const id = useId()
  const ref = (name: string) => 'url(#' + id + name + ')'
  const color = themes.find(theme => theme.id === design.theme)!
  const night = color.id === 'night'
  return <svg viewBox="0 0 780 510" role="img" aria-label={color.label + '中的白色灯塔'}>
    <defs>
      <linearGradient id={id+'sky'} x2="0" y2="1">
        <stop stopColor={color.sky}/><stop offset="1" stopColor={color.haze}/>
      </linearGradient>
      <linearGradient id={id+'water'} x2=".2" y2="1">
        <stop stopColor={color.sea}/><stop offset="1" stopColor={color.deep}/>
      </linearGradient>
      <filter id={id+'grain'} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <path id={id+'pine'} d="M0 0l-11 35 4-2-10 25 7-3-12 29h18v12h8V84h16L9 56l7 3L6 32l4 3z"/>
    </defs>
    <path fill={ref('sky')} d="M0 0H780V310H0z"/>
    <circle cx="210" cy="167" r="80" fill={color.sun}/>
    {night && Array.from({length:32},(_,i) =>
      <circle key={i} cx={(i*251+100)%773} cy={(i*i*17+5)%220} r={i%3?1.3:2.2} fill="white"/>)}
    <g fill="#fffcf1" opacity={night ? .18 : .92}>
      <path d="M0 158q31-31 58-23 33-55 92-16 9 7 12 18 26-12 43 17 31-1 45 11H0z"/>
      <path d="M330 94q8-10 33-13 45-54 85-7 29-5 49 20zM619 214q3-14 41-14 21-46 70-13 19-22 50-20v48z"/>
    </g>
    <g stroke="#153459" strokeWidth="3.6" fill="none" strokeLinecap="round">
      <path d="M326 163q12-3 22 8 2-12 15-17m-9 38q7-3 14 4 4-9 11-10m-90-63q11-2 18 6 3-11 11-12"/>
    </g>
    <path fill={color.deep} opacity=".42" d="M0 236l62-34 38 14 34 23 35-7 62 43 86-21 20-10 41 9 36 16 54-4 47 45H0z"/>
    <path fill={color.deep} opacity=".82" d="M0 257l59-14 48 17 66 12 35 17 75 6H0z"/>
    <path fill={ref('water')} d="M0 289H780V510H0z"/>
    <g stroke={color.sun} strokeLinecap="round" opacity=".85">
      {Array.from({length:23},(_,i) => {
        const x = 180 + i*21%60 - i*1.6
        return <path key={i} d={'M'+x+' '+(295+i*7)+'h'+(17+i*29%53)} strokeWidth={2+i%4}/>
      })}
    </g>
    <g fill="none" stroke="#fffbe6" opacity=".75" strokeWidth="3">
      <path d="M0 316h99m14 0h28m140 0h85m-72-10h98M0 393h61m27 0h30m148 28h122M0 458h109m-34 22h162m15 0h35m-34-106h80"/>
    </g>
    {design.sail && <g data-art="sail" transform="translate(335,343)">
      <path d="M-43 8h79L25 19h-56z" fill="#102849"/>
      <path d="M-6-62V2h-36z" fill="#fffdf0"/><path d="M0-50V2h32z" fill="#ff674c"/>
      <path d="M-50 21h108" stroke="white" strokeWidth="3"/>
    </g>}
    <path d="M380 351l63-58 36 4 28-33 56-9 31-19 29 8 54-20 32 8 71-21v299H327l64-27 42-7 35-56 72-32-5-26z" fill="#112f4a"/>
    <path fill="#e7ab77" d="M380 351l68-54 59-33-27 51-25 7-15 27zm134-33 66-50 12 54-33 46-1-38-27 23zM389 481l113-90 61 10-70 16-35 45z"/>
    <path fill="#ffdda1" d="M384 349l63-57 32 5 28-33 24 14-45 19-32 10-30 32zm147-30 59-57 11 23z"/>
    <path fill={color.hill} d="M424 299q46-53 96-47l76-32 120 13 64-22v80l-130 70-32-75-81-20z"/>
    <g fill="#143f45">
      {[619,655,679,711,739,775].map((x,i) => <use key={x} href={'#'+id+'pine'} transform={'translate('+x+' '+(183-i*11)+') scale('+(1+i*.12)+')'}/>)}
    </g>
    <g transform="translate(537 235)">
      <path fill="#0b3446" d="M32-34h64V7H32z"/>
      <path fill="#fff4cf" d="M63-34h39V7H63z"/>
      <path fill="#db432a" d="M14-32l18-25h51l22 25z"/>
      <path fill="#172a3b" d="M73-19h10V7H73z"/>
      <path fill="#fffbeb" d="M-24-134h49L43 20h-86z"/>
      <path d="M-28-101h57l4 35h-65zm-9 72h74l4 32h-82z" fill="#f45337"/>
      <path fill="#163957" opacity=".25" d="M6-134h19L43 20H13z"/>
      <path d="M-27-133v-34h54v34M0-177v-22" stroke="#153046" strokeWidth="5" fill="#182e48"/>
      <path d="M-36-164L0-193l36 29z" fill="#ff5a33"/>
      <path d="M-19-157h38v21h-38z" fill="#ffe280"/>
      <path d="M-33-134h66M-7-156v18m14 0v-18M0-115v10m0 55v10M-3 5v14" stroke="#132f49" strokeWidth="6"/>
      <path d="M-43-141h86v17h-86zm8 0v16m70 0v-16" stroke="#17334b" strokeWidth="3" fill="none"/>
    </g>
    <path fill={color.hill} d="M365 510q37-52 102-44 6-55 82-52 19-83 90-89 47-66 141-76v261z"/>
    <g fill="#0b3342">
      {[505,552,610,646,698,752].map((x,i) => <use key={x} href={'#'+id+'pine'} transform={'translate('+x+' '+(400-i*36)+') scale('+(1.2+i*.48)+')'}/>)}
      <path d="M355 510q18-31 74-24 26-63 78-37 69-64 128-35l145-83v179z"/>
    </g>
    <g fill="#ff8754">{Array.from({length:26}, (_,i) =>
      <circle key={i} cx={390+i*61%382} cy={497-i*61%382*.22-(i*33%29)} r={3+i%4}/>)}</g>
    {design.stamp && <g data-art="stamp" transform="translate(686 79) rotate(12)" stroke="#fffef3" strokeWidth="3" fill="none" opacity=".92">
      <circle r="52"/><circle r="43" strokeDasharray="2 3"/>
      <path d="M-92-9q17-9 32 0t32 0M-92 2q17-9 32 0t32 0M-92 13q17-9 32 0t32 0"/>
      <path d="M-14 0l40-17L12 16 0 6l14-13L-2 3z" fill="#fffef3" strokeLinejoin="round"/>
    </g>}
    <path d="M0 0H780V510H0z" opacity=".16" filter={ref('grain')} style={{mixBlendMode:'overlay'}}/>
  </svg>
}
