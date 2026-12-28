const views=['Kyoto|Japan','Paris|Frankreich','Zermatt|Schweiz','Mond|Erdaufgang','Santorin|Griechenland','Venedig|Italien','Monument Valley|USA','Fjord|Norwegen','Tokyo|Japan','New York|USA','Berlin|Deutschland','Sydney|Australien','Fuji|Japan','Lissabon|Portugal','Gizeh|Ägypten','Rio de Janeiro|Brasilien','London|England','Amsterdam|Niederlande','Frankfurt|Deutschland','San Francisco|USA','Istanbul|Türkei','Kappadokien|Türkei','Marrakesch|Marokko','Singapur|Singapur'].map(v=>v.split('|'));
const clock=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'});
function slot(now){
 const parts=Object.fromEntries(clock.formatToParts(now).map(p=>[p.type,+p.value]));
 const day=Date.UTC(parts.year,parts.month-1,parts.day)/86400000-(parts.hour<6?1:0);
 return ((day-20815+8)%24+24)%24;
}
function draw(n,w,h){
 const [place,region]=views[n], mid=w/2, bottom=h-146, foot=h-48;
 const arch=d=>'M'+(70-d)+' '+bottom+'V365 A'+(mid-70+d)+' '+(296+d)+' 0 0 1 '+(w-70+d)+' 365 V'+bottom+'Z';
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<title>${place} · ${region}</title>
<rect width="100%" height="100%" fill="white"/>
<defs><clipPath id="window"><path d="${arch(0)}"/></clipPath></defs>
<g fill="none" stroke="#111">
<path d="${arch(33)}" stroke-width="5"/><path d="${arch(24)}" stroke-width="3"/>
<g clip-path="url(#window)">
<image x="70" y="69" width="${w-140}" height="${bottom-69}" preserveAspectRatio="${n===8?"xMidYMin":"xMidYMid"} slice" xlink:href="blick-${n+1}.png"/>
<g stroke-width="5" fill="white">
<rect x="${w*.206}" y="0" width="17" height="${h}"/>
<rect x="${w*.794-17}" y="0" width="17" height="${h}"/>
<rect x="0" y="${h*.2}" width="${w}" height="16"/>
</g></g>
<path d="${arch(0)}" stroke-width="12"/>
<path d="M25 ${bottom}h${w-50}v41H25Z" fill="white" stroke-width="6"/>
<path d="M25 ${bottom+15}h${w-50}" stroke-width="3"/>
<path d="M24 ${bottom+43}h${w-48}" stroke-width="8"/>
</g>
<g transform="translate(66 ${bottom-267}) scale(1.11)">
<g stroke="#111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
<path fill="none" d="M104 180Q110 70 68 33M100 149Q120 85 151 74M97 137Q73 93 31 107"/>
<g fill="#218344">
<path d="M84 62Q32 61 39 5Q89 15 84 62ZM92 78Q76 35 123 22Q128 61 92 78ZM117 105Q130 48 185 63Q166 111 117 105ZM81 117Q38 85 15 136Q56 150 81 117ZM89 102Q39 105 27 66Q74 58 89 102ZM114 132Q148 89 184 122Q147 157 114 132Z"/>
</g>
<path fill="#fff" d="M56 151H151L137 231Q108 242 70 231Z"/>
<path fill="#16419b" d="M57 163H149L146 180H60ZM63 197L143 197L140 214H66Z"/>
<rect x="49" y="144" width="109" height="19" rx="5" fill="#fff"/>
<path fill="#fff" d="M49 229H158L152 241H55Z"/>
</g>
</g>
<g transform="translate(${mid} ${foot})" text-anchor="middle" fill="#111">
<text font-family="Georgia,DejaVu Serif,serif" font-size="54" font-style="italic" y="14">${place}</text>
<g stroke="#111" stroke-width="3"><path d="M-320 0 H${66-mid}"/><path d="M320 0 H${mid-66}"/></g>
<g fill="#c62418"><circle cx="-290" r="7"/><circle cx="290" r="7"/></g>
</g></svg>`;
}
if(typeof module!=='undefined')module.exports={draw,views,slot};
