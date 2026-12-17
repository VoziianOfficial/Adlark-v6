const title=t=>`<h2>${t}${t.endsWith("?")?"":"<b>.</b>"}</h2>`
const palette=['#3478f6','#ef453a','#ffbd0b','#10a765']
const tile=(src,alt='')=>`<img decoding="async" loading="${/^(model|grow|engine|runner)/.test(src)?'lazy':'eager'}" style="aspect-ratio:${src==='runner'?'860/484':'1'}" src="img/${src}.webp" alt="${alt}" draggable="false">`
const art=i=>tile('object'+i)
const clay=i=>tile('model'+i)
const dots='<em class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></em>'
const lineIcon=d=>svg(`<path d="${d}" stroke="currentColor" stroke-width="1.85"/>`,'0 0 24 24')
const glyph=[
'M3 11 12 3 21 11V21H15V14H9V21H3Z',
'M2 6H22V19H2ZM3 7 12 14 21 7',
'M4 20V12M10 20V4M16 20V9M22 20V2',
'M12 2 3 6V12Q4 19 12 22 20 19 21 12V6ZM8 12l3 3 5-6',
'M5 2h10l4 4v16H5ZM9 10h6M9 14h6M9 18h4',
'M21 13A9 9 0 1 1 11 3Q10 9 16 8Q16 14 21 13ZM9 10h.2M12 17h.2M7 14h.2',
'M4 5H20V19H4ZM4 10H20M10 10V19',
'M4 13 9 18 20 6',
'M5 7H19V21H5ZM9 7V5a3 3 0 0 1 6 0v2',
'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12A3 3 0 1 1 9 12 3 3 0 1 1 15 12',
'M12 2A10 10 0 1 1 11.99 2ZM12 6V12L16 15',
'M4 22V3M4 4Q9 1 13 4T21 4V14Q17 17 13 14T4 14'
].map(lineIcon)
const wordmark=()=>'<span class="google" aria-label="Google">'+[...'Google'].map((l,i)=>`<span style="color:${palette[[0,1,2,0,3,1][i]]}">${l}</span>`).join('')+'</span>'
const boxScene=svg(`<ellipse cx="198" cy="324" rx="131" ry="15" fill="#dfe9ff"/>
<g class="parcel"><g class="base"><path d="M75 143 223 99 326 138 185 190Z" fill="#1745a2"/><path d="M75 143 225 176V309L86 276Q75 273 75 262Z" fill="#fdfefe"/><path d="M225 176 326 138V256Q326 266 316 271L225 309Z" fill="#d1e4ff"/>
<path d="M75 143 225 176V309L86 276Q75 273 75 262ZM225 176 326 138V256Q326 266 316 271L225 309Z" stroke="#bfd3fa" stroke-width="2"/>
<path d="M264 161 290 151V282L264 293Z" fill="#19ae69"/><path d="M75 143 225 176V193L75 160Z" fill="#dce8ff"/>
<g transform="translate(113 178) skewY(12)"><image href="img/300221.webp" width="72" height="72"/></g><path d="M88 270 214 299" stroke="#fbbc04" stroke-width="7"/></g>
<g class="lid" transform-origin="190 120"><g transform="rotate(-11 118 140) translate(-7 -16)"><path fill="#4387ff" d="M63 122 174 85 336 119 229 162Z"/><path fill="#296ff0" d="M63 122 229 162V198L63 156Z"/><path fill="#1651ba" d="M229 162 336 119V154L229 198Z"/>
<path fill="#ffd13c" d="M123 136 235 98 269 105 158 145V180L123 171Z"/><path fill="#ffba00" d="M123 136 158 145V180L123 171Z"/>
<path d="M102 109 137 97 302 133V167L270 181V146Z" fill="#10bd72"/>
<path d="M192 116C106 102 110 17 162 56Q185 74 192 116M198 115C199 17 296 25 245 81Q230 97 198 115" stroke="#ea4335" stroke-width="18"/><path d="M193 111Q151 121 132 94M197 111Q228 129 243 117" stroke="#d62e26" stroke-width="16"/><rect x="177" y="95" width="37" height="30" rx="11" fill="#ff5742"/></g></g></g>`,'0 0 400 365')
const launchIcons=['300221','app23','1384060','app57','888853','2991231','app52','app17']
function scene(){
 return `<div class="opening"><button class="gift" aria-label="Open the box">${boxScene}</button><div class="burst">${Array.from({length:48},(_,i)=>{
 const deg=i*137.51,angle=deg*Math.PI/180,r=(i<8?30:19+i%14)*1.3
 return `<i style="--dx:${Math.cos(angle)*r}vmin;--dy:${Math.sin(angle)*r}vmin;--spin:${i%2?1:-1}turn;--tone:${palette[i%4]};--wait:${(i%6)*14}ms">${i<8?tile(launchIcons[i]):''}</i>`
 }).join('')}</div><button class="skip">Skip intro ${arrow}</button></div>`
}
const channels=[
['Search','Meet an active buyer','Someone searching for a lightweight running shoe sees the exact model and a link to its size guide.','running shoes for daily training','Explore daily trainers','Lightweight shoes · Free exchanges'],
['YouTube','Show the product in use','We test two openings for a six-second spot, then compare visits from viewers who watched each cut.','Watch next','A lighter way to run','6 sec · Product video'],
['Display','Bring shoppers back','A responsive banner reminds a previous visitor about the pair they viewed and shows the available colors.','Recommended for you','Still deciding?','Find your color · Shop now']]
const network=`<section class="network"><h2>${wordmark()} Ads</h2><div class="tabs">${channels.map(([t],i)=>`<button aria-pressed="${!i}">${[lens,tile('1384060'),glyph[6]][i]}${t}</button>`).join('')}</div><div class="channelBody"><div class="monitor"><div class="screen"><div>${dots}<span></span></div><div class="adPreview"></div></div></div><div class="adText"></div></div><div class="benefits">${['Reach people ready to buy','Match each ad to its page','Measure the cost per order'].map((t,i)=>`<div>${[glyph[9],glyph[8],glyph[2]][i]}${t}</div>`).join('')}</div></section>`
const steps=[['Brief','Tell us which products have room to grow, where you ship and how much you can spend.','2991231'],['Strategy','We turn your margins into a target cost per order and choose a first channel.','app17'],['Reach','Search ads meet existing demand while Reels introduce your product to a new audience.','2111463'],['Sales','We connect purchases to ad clicks and compare revenue against media cost.','app57'],['Scale','We increase the budget only where the next order still leaves a healthy margin.',null]]
const route=`<section class="route">${title('From click to customer')}<div class="road">${svg('<path d="M100 185 Q195 200 300 114 T500 142 T700 80 T900 168" stroke="#75a6fe" stroke-width="4" stroke-dasharray="9 12"/>','0 0 1000 260')}${steps.map(([t,d,src],i)=>`<button aria-pressed="${!i}" style="--level:${[71,44,55,31,65][i]}%;--tone:${palette[i%4]}"><i></i><span>${art(i+12)}</span>${t}</button>`).join('')}</div><div class="roadInfo" aria-live="polite">${clay(5)}<p></p></div></section>`
const checks=[['Feed health','Match product IDs, prices and stock to the live store.','Shopping feed','42 products ready','app57'],['Creative fit','Check safe areas for headlines in Stories, Reels and Shorts.','Creative review','3 formats approved','1384060'],['Event test','Run a sample purchase and verify the order ID in GA4.','Google Analytics','Purchase received','model2'],['Budget limits','Set the daily cap and confirm which markets can see the ad.','Google Ads','Daily budget set','300221']]
const launch=`<section class="launch">${title('Ready for launch?')}<div class="launchGrid">${checks.map(([t,d],i)=>`<button aria-pressed="${!i}" style="--tone:${palette[i]}">${art([15,4,10,8][i])}<strong>${t}</strong><span>${d}</span></button>`).join('')}<div class="phone"><div></div><i></i></div></div></section>`
const apps=[['Drive','Briefs, brand assets and approved campaign files.','app23'],['Docs','Our working copy deck with headlines for each audience.','app17'],['Sheets','A weekly view of spend, orders and margin.','app57'],['Meet','Live walkthroughs with your campaign manager.','app52'],['Gmail','Launch confirmations and a summary of every decision.','888853'],['Forms','Collect audience insights before a new product launch.','app28']]
const desk=`<section class="desk split"><div><h2>Inside our <br>${wordmark()} <span class="inkWord">workspace</span></h2><div class="appNote" aria-live="polite"></div></div><div class="platform"><div class="sheet">${dots}<div>${[38,69,45,75,59,88,78,94].map(n=>`<i style="height:${n}%"></i>`).join('')}</div></div><div class="stack">${apps.map(([t,d,src],i)=>`<button aria-label="${t}" aria-pressed="${!i}">${tile(src)}</button>`).join('')}</div></div></section>`
const beforeAfter=`<section class="versus">${title('What changed?')}<div>${[['Before','Mixed search intent','Manual reports','120 orders','$50 per order'],['After','Product-level targeting','Live GA4 reporting','200 orders','$30 per order']].map(([heading,...items],i)=>`<article><h3>${heading}</h3>${items.map((t,j)=>`<p>${glyph[[9,4,8,2][j]]}${t}</p>`).join('')}${clay(3+i)}</article>`).join('')}<strong>VS</strong></div></section>`
const trio=`<section class="trio">${title('Three ways to grow')}<div class="cards">${[['Start a conversation','Turn Instagram questions into sales conversations with click-to-message ads.','meta'],['Go local','Show your offer to customers searching in your delivery area.','google'],['Track each sale','Follow a visit from the first click to the final purchase.','analytics']].map(([t,d,href],i)=>`<a href="${href}.html" class="card">${clay(i)}<h3>${t}</h3><p>${d}</p></a>`).join('')}</div></section>`
const legalMore={
 privacy:[['Your enquiry','The form sends the service you select, the details you enter and your privacy acknowledgement to our server. Your email serves as the reply address. The form does not ask for payment details or account passwords.'],['Campaign access','A project may require separate access to advertising or analytics tools. We agree on the scope with you first. Please use platform invitations and keep your sign-in details private.'],['Browser features','Voice search starts only when you activate the microphone. Your browser may use its own speech service to process audio. You can type instead and withdraw microphone access in browser settings.'],['Contact and requests','Identify the email used in your enquiry so we can locate it. We may ask for enough information to verify your request before disclosing or changing a record.']],
 terms:[['Campaign approval','We agree on channels, regions, budgets and creative approvals before launch. The client should verify pricing, product availability and the accuracy of claims in supplied materials.'],['Access and billing','Keep your platform accounts and billing details current. Grant only the permissions needed for the agreed work. Advertising platforms apply their own billing and review processes.'],['Reporting limits','A platform may attribute a purchase to a different date or channel than your store does. Consent, refunds and attribution windows can all affect the figures shown.'],['Project changes','Please send scope changes in writing. We will outline any impact on the delivery date and fee before additional work starts. The signed project agreement governs the engagement.']],
 cookies:[['How preferences work','Selecting Got it records a small acknowledgement on this browser. It does not sign you in or subscribe you to emails. The notice can appear on other devices or in a private window.'],['Search and forms','Text search filters the page links locally. Enquiry details are sent to the server only when you submit the contact form. The site does not store a draft of your message in local storage.'],['Third-party pages','Following a link to another website opens a service with its own preferences. Browser speech recognition may also connect to your browser provider if you use the microphone.'],['Clearing saved data','You can reset this preference below or clear storage for this domain in the site settings of your browser. A reset on one device will not affect another.']]}
const policies=()=>{
const list=[...legal[page].slice(1),...legalMore[page]],idx=Object.keys(legal).indexOf(page)
return `<section class="lawHero"><div>${dots}<h1>${esc(legal[page][0])}</h1><p>${['How we handle your information and campaign access.','A guide to our site, proposals and project agreements.','What your browser remembers and how to reset it.'][idx]}</p></div>${lawArt(idx)}</section><section class="law"><div class="lawNav">${Object.entries(c.legal).map(([t,u],i)=>`<a href="${esc(u)}" aria-current="${i===idx?'page':'false'}">${glyph[i+3]}${esc(t)}</a>`).join('')}</div><div>${list.map(([q,a],i)=>`<article><div class="lawSign">${glyph[[9,6,10,1,3,8,4][i]]}</div><h2>${q}</h2><p>${a}</p></article>`).join('')}${page==='cookies'?'<button class="reset">Reset preference</button>':''}<p>Questions? ${mail}</p></div></section>`
}
