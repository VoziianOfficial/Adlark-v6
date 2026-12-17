const c=window.config,f=c.form,page=document.body.dataset.page,home=page==='index'
const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)]
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
const services=[
['google','Google Ads','Turn searches into sales with Search, Shopping and YouTube campaigns.','Reach buyers when they search','We match the words your customers use to the product they need. Each ad points to a page that answers that exact search.',[
['Search campaigns','We group queries by intent, write a specific offer for each group and exclude irrelevant searches every week.'],
['Shopping & Performance Max','We review your Merchant Center feed, improve product titles and split products by stock and margin before setting bids.'],
['YouTube placements','We cut your footage into short openings, test calls to action and compare engaged views with actual orders.']]],
['meta','Meta Ads','Find new customers on Facebook and Instagram with creative built for the feed.','Make the first frame count','We test one idea at a time across Reels, Stories and feeds. The first test tells us which message earns attention. The next shows whether that attention converts.',[
['Creative direction','We build a shot list around three different buying motives and adapt each concept to vertical and square placements.'],
['Audience testing','We compare broad audiences with first-party segments, excluding recent buyers when the goal is new customer acquisition.'],
['Retargeting','We follow product views with useful details about fit, delivery or care, and limit repeated impressions.']]],
['analytics','Analytics','Connect GA4, Google Tag Manager and Meta Pixel to see which ads lead to orders.','Follow every conversion','We map the journey from the first ad click to the final checkout and reconcile reported sales with your order system.',[
['Event mapping','We agree on what counts as a lead or a purchase and document which events need consent.'],
['Tracking setup','We configure GA4 and Meta events, test consent states and check that one purchase generates one transaction ID.'],
['Reporting','A shared dashboard shows channel spend, qualified leads and sales. We flag refunds and attribution differences in the monthly review.']]]]
const legal={
privacy:[Object.keys(c.legal)[0]||'Privacy Policy',
['Scope and data controller',`This policy covers visitors to the ${esc(c.name)} website, people making business enquiries and the correspondence that follows. The website operator using this brand determines why and how website enquiry data is used and acts as its data controller where that term applies. Privacy contact details are provided at the end of this policy and in the footer.</p><p>Campaign work can involve different responsibilities: when customer data is handled on a client’s instructions, the client’s privacy notice and the agreed data processing terms also apply. This website policy does not replace those arrangements or the policies of advertising platforms.`],
['Information and collection','The enquiry form requires your name, email address, service selection, project message and acknowledgement that you have read this policy. These details are sent to our server when you submit the form and forwarded by email to the configured contact mailbox. Direct email and later correspondence contain the information you choose to provide. Without the required fields, the form cannot process a request; you can also contact us by email.</p><p>Hosting infrastructure receives your IP address and the technical request information needed to serve pages. Server settings may also generate access and error logs. The form uses an IP-derived hash and a submission time to limit repeated requests. This is pseudonymous security data, not anonymous data or an advertising profile. Please do not send passwords, payment details, sensitive personal data or customer lists through the general form. Only share another person’s data if you are authorised to do so.'],
['Purposes and legal bases','We use enquiry information to answer questions, assess the requested work, prepare a proposal and coordinate an agreed project. Where the GDPR or equivalent rules apply, steps you request before a contract, or performance of a contract with you, may provide the legal basis. Communications with a business representative and necessary website security or dispute records rely on legitimate interests in responding to business requests, maintaining relevant records and preventing misuse, balanced against your rights. Records required by applicable law are processed to meet that legal obligation.</p><p>The form checkbox records receipt of this policy. It is not consent to newsletters, advertising audiences or unrelated marketing. The enquiry flow does not enrol you in a mailing list or send your message to Google or Meta for advertising. If a separate optional activity relies on consent, its purpose must be explained and consent obtained where required; you may withdraw it for future processing. The site does not make solely automated decisions with legal or similarly significant effects; automated spam checks may reject a submission.']],
terms:[Object.keys(c.legal)[1]||'Terms of Use',
['Website and enquiries',`These terms concern the ${esc(c.name)} website and enquiries about its advertising and measurement services. References to “we” refer to the website operator using this brand. The contact details appear in the footer and at the end of these terms. The site is intended for enquiries about business services.</p><p>You may browse, evaluate our services and send accurate, lawful enquiries. You must be authorised to act for any business you represent and to share the information you submit. Do not impersonate others, send spam or unlawful material, introduce malware, bypass security controls or interfere with the website. Normal browsing, accessibility tools and lawful search indexing are not prohibited.</p><p>Submitting a request, selecting a plan or receiving an automated acknowledgement does not book work, create a paid contract or authorise account changes. There is no checkout or online payment facility on this site.`],
['Prices, payment and advertising budgets','Displayed plan amounts are indicative agency service fees in US dollars per month for the listed scope. They do not include media spend or applicable taxes. Advertising budgets are approved by you and paid directly to the platforms, separately from our fee. Any additional software, production or other third-party costs must be identified and agreed before being incurred.</p><p>Before you commit, the written proposal or service agreement must confirm the total charges, tax treatment, currency, scope, billing interval, payment dates and any minimum term or renewal arrangement. The site itself does not enrol you in a recurring subscription or authorise a payment. A monthly price does not, by itself, specify a cancellation period or minimum commitment. Fees for an audit, consultation or other one-time work must be confirmed before that work is commissioned; an enquiry alone is not an order.'],
['Performance, examples and independent status','Targets for sales, leads, acquisition costs or return on advertising spend are planning objectives, not commitments to an outcome. No particular sales volume, profit, ranking, placement, cost per result or Google or Meta approval is guaranteed. Results depend on the offer, market, competition, budget, website experience, creative, consent and available measurement. Past results do not establish what another campaign will achieve.</p><p>Sample periods and advertising mock-ups identified as examples explain a format or calculation; they are not forecasts. Product offers shown within mock ads are not products sold by this agency. A testimonial describes the attributed experience, not a promise of typical results. These qualifications do not validate the authenticity of any testimonial or result.</p><p>We are an independent agency, not Google or Meta, and are not affiliated with or endorsed by them. Google, Google Ads, YouTube, Meta, Facebook, Instagram and other third-party marks belong to their respective owners. Using their names or imagery to describe services does not establish a certified or official partner status.']],
cookies:[Object.keys(c.legal)[2]||'Cookie Policy',
['Cookies and similar storage',`This policy explains device storage used by the ${esc(c.name)} website. A cookie is a small value a browser can return with requests to a website. Local storage also keeps values on a device, but does not automatically send them to the server with each request. First-party storage belongs to the site you visit; third-party storage is associated with another provider. Purpose, rather than that label alone, determines whether consent is required.</p><p>The website’s scripts and enquiry handler do not set HTTP cookies or create a login session. It uses one local preference described below. This policy concerns this website, not tracking that may be separately configured for a client’s campaigns.`],
['Preference and duration','The first-party local storage key agencyNotice holds the value yes after you select Got it. Its sole purpose is to hide this notice in the same browser on this website’s origin. It contains no name, email, message, unique visitor ID or consent timestamp and is not sent by the form. It is a display preference, not an analytics or advertising identifier.</p><p>There is no automatic expiry in the site code. The value remains until you reset it, clear site data or your browser removes it. A different browser, profile, device or private session may show the notice again. The notice can be left open without preventing access to the site or form.'],
['Essential, analytics and advertising technologies','Essential technologies support functions such as delivering a requested page or protecting a service. The form’s submission limit runs on the server and does not require a browser cookie. Any security cookies introduced by a hosting provider would need their own accurate disclosure; the website application does not set them.</p><p>Analytics cookies measure usage. Advertising cookies and pixels support conversion measurement, remarketing or personalisation. None of these trackers is loaded by the current website code: there are no GA4, Google Tag Manager, Google Ads or Meta Pixel tags and no third-party media embeds. Descriptions of these products are service information, not active integrations on this website.']]}
const active=services.findIndex(a=>a[0]===page)
const tabTitle=(c.tabTitle||'{name} | {title}').replace(/\{(name|title)\}/g,(_,key)=>c[key])
document.title=[home?'':active>=0?services[active][1]:legal[page][0],tabTitle].filter(Boolean).join(' | ')
$('link[rel=icon]').href=c.favicon||c.logo
function contactLink(service,plan){
 const url=new URL(c.links.Contact,location.href)
 url.searchParams.set('service',service)
 if(plan!==undefined)url.searchParams.set('plan',plan)
 return url.href
}
const brand=`<a class="brand" href="index.html"><img src="${esc(c.logo)}" alt="">${esc(c.name)}</a>`
const localLink=v=>{
 const url=new URL(v,location.href)
 return active>=0&&url.origin===location.origin&&url.pathname===new URL('index.html',location.href).pathname&&!url.search&&['#work','#formats','#pricing'].includes(url.hash)?url.hash:v
}
const links=o=>Object.entries(o).map(([k,v])=>`<a href="${esc(localLink(v))}">${esc(k)}</a>`).join('')
const svcLinks=services.map(([slug,name],i)=>`<a href="${slug}.html">${art(i)}${name}</a>`).join('')
const mail=`<a class="mail" href="mailto:${esc(c.email.trim())}">${esc(c.email.trim())}</a>`
legalMore.privacy.push(['Google Ads API and Advertising Account Data',`When authorized by a client, ${esc(c.name)} accesses and processes that client’s advertising account data through Google APIs, including the Google Ads API. This may include campaign settings, advertising statistics, spend, impressions, clicks and conversions. We request only the access and data needed for the agreed services.</p><p>We use this data solely to manage and optimize the client’s advertising campaigns, analyze performance and prepare and consolidate client reports. Where agreed and authorized, this includes importing and synchronizing conversion data from the client’s CRM system. We do not use advertising account data for purposes unrelated to the agreed services.</p><p>We store and process advertising account data securely and restrict access to authorized personnel and service providers who need it to deliver the agreed services. Providers act on our instructions under the confidentiality and data protection arrangements described above. We do not sell, rent or commercially resell this data, or share it with third parties for their own purposes. Disclosures required by law are handled as described above.</p><p>Clients may request deletion of their advertising account data by emailing ${mail}. Requests are handled in accordance with the rights and retention provisions of this policy.`])
const btn=(label,url=c.links.Contact)=>`<a class="btn" href="${esc(url)}">${esc(label)}</a>`
const head=`<header><div class="wrap bar">${brand}<nav><div class="drop"><button aria-expanded="false">Services</button><div>${svcLinks}</div></div>${links(Object.fromEntries(Object.entries(c.links).filter(([key])=>key!=='Contact')))}</nav><div class="tools">${btn('Let’s talk')}<button class="grid" aria-controls="app-drawer" aria-label="Open menu" aria-expanded="false">${'<i></i>'.repeat(9)}</button></div></div></header><aside id="app-drawer" role="dialog" aria-modal="true" aria-label="Site menu" hidden><div class="wrap"><div class="launchpad"><div class="menuHead">${brand}<button aria-label="Close menu" class="exitMenu"></button></div><div class="menuIntro"><div class="mapPin" aria-hidden="true">${tile('menu0')}</div><div>${dots}<h2>Explore ${esc(c.name)}</h2></div><div class="voiceIcon" aria-hidden="true">${tile('menu1')}<span></span></div></div><div class="appMenu">${svcLinks}${Object.entries(c.links).map(([k,url],i)=>`<a href="${esc(localLink(url))}">${tile(['app17','app23','app45','app28','app57','888853'][i%6])}${esc(k)}</a>`).join('')}</div><div class="menuMail">${mail}${links(c.legal)}</div></div></div></aside>`
const footer=`<footer><div class="wrap"><div class="footTop"><h2>Let’s talk ads<b>.</b></h2><a href="${esc(c.links.Contact)}">${tile("888853")} Start a conversation ${arrow}</a><div>${dots}</div></div><div class="columns"><div>${brand}<p>${esc(c.footer)}</p>${mail}<p>${esc(c.address).replace(/\r?\n/g,'<br>')}</p></div><div>${links(c.links)}</div><div>${services.map(s=>`<a href="${s[0]}.html">${s[1]}</a>`).join('')}</div><div>${links(c.legal)}</div></div><small>${esc(c.disclaimer.replaceAll('{name}',c.name))}<br>© ${new Date().getFullYear()} ${esc(c.name)} · Icons by <a href="https://www.flaticon.com/" target="_blank" rel="noopener">Freepik and other authors on Flaticon</a></small></div></footer><div class="notice" hidden><span>${esc(c.notice.text)} <a href="${esc(Object.values(c.legal)[2])}">${esc(c.notice.link)}</a></span><button>${esc(c.notice.button)}</button></div>${paintCurtain}`
const photo=(name,alt)=>`<figure><img loading="${/^work[345]$/.test(name)?'eager':'lazy'}" width="${name==='paint'?960:/^work[345]$/.test(name)?1024:623}" height="${name==='paint'?960:/^work[345]$/.test(name)?508:623}"  decoding="async" src="img/${name}.webp" alt="${alt}"></figure>`
const accordion=data=>`<div class="accordion">${data.map(([q,a])=>`<article><button aria-expanded="false">${q}<i></i></button><div><div><p>${a}</p></div></div></article>`).join('')}</div>`
const servicesBlock=`<section id="services">${title('Choose your channel')}<div class="cards">${services.map(([slug,name,desc],i)=>`<a class="card" href="${slug}.html">${frame}${art(i)}<h3>${name}</h3><p>${desc}</p><span>Explore ${arrow}</span></a>`).join('')}</div></section>`
const hero=`<section class="hero"><div class="left">${left}</div><div class="center"><h1 aria-label="${esc(c.name)}">${[...c.name].map((x,i)=>`<span style="--n:${i}">${x===' '?'&nbsp;':esc(x)}</span>`).join('')}</h1><p>${esc(c.title)}</p><div class="search">${lens}<input type="search" aria-label="Search services" autocomplete="off" placeholder="How can we grow your brand?"><button aria-label="Voice search">${mic}</button><a title="Explore campaigns" href="#work">${camera}</a><div class="results" hidden></div></div><div class="actions">${btn('Explore services','#services')}<a href="${esc(c.links.Contact)}">Start a project</a></div></div><div class="right">${right}</div><button class="replay" aria-label="Replay box animation">${boxScene}<span>Replay intro</span></button></section>`
const strip=[['Google Search',300221],['Instagram',2111463],['YouTube',1384060],['Google Maps',2991231],['Facebook',5968764],['Gmail',888853]].map(([label,id])=>`<span><img style="aspect-ratio:1" decoding="async" src="img/${id}.webp" alt="">${label}</span><b class="sparkle" aria-hidden="true">${svg(spark(20,20,.85,palette[id%4]),'0 0 40 40')}</b>`).join('')
const ticker=`<div class="tape"><div class="ticker">${[0,1,2,3].map(i=>`<div aria-hidden="${!!i}">${strip}</div>`).join('')}</div></div>`
const about=`<section class="split" id="about">${photo('paint','Google G sculpted from dripping paint')}<div>${dots}${title('Behind the clicks')}<p>We’re ${esc(c.name)}, a small team of media buyers, designers and analysts. We help growing brands decide where their next advertising dollar should go. We provide independent agency services; Google and Meta operate their own platforms. Deliverables and responsibilities are confirmed in a written scope.</p><p>At ${esc(c.name)}, we support hands-on Google and Meta campaign management with in-house scripts, analytics dashboards and API integrations, including the Google Ads API. These tools automate the collection and analysis of advertising statistics, consolidate client reports and help optimize bids. We also import and synchronize conversion data from CRM systems to link campaign performance with sales outcomes.</p>${accordion([['Plan the campaign','We start with your margin, sales cycle and best customers. Together we set a target cost per order before spending anything.'],['Test the idea','We pair a search campaign with a social creative test and learn which offer brings qualified buyers to your site.'],['Review the results','Every month you get a breakdown of spend, sales and the next experiment, with direct access to the people running it.']])}</div></section>`
const cases=[['Stride','Google Shopping','We separated race shoes from daily trainers and matched product titles to the way runners search.','Shopping ads for daily trainers'],['Fizzi','Instagram Reels','We tested a close-up of the first pour against a still pack shot, keeping the introductory offer fixed.','Strawberry soda cans'],['Form','Google Search','We replaced broad furniture terms with queries about small reading chairs and linked directly to the collection.','An orange reading chair']]
const reviews=[['Seeing spend next to actual orders changed our weekly meeting. We finally knew which products to promote.','Sam Ellis','Stride'],['Our best ad came from a two-second clip of a can opening. The team knew exactly what to test next.','Ivy Lane','Fizzi'],['We used to send everyone to the homepage. Now shoppers land on the chair they came looking for.','Eli Hale','Form']]
function slider(id,label,items){return `<section id="${id}" class="slider"><div class="row">${title(label)}<div class="controls"><button aria-label="Previous slide">${arrow}</button><button aria-label="Next slide">${arrow}</button></div></div><div class="viewport"><div class="track">${items.map(content=>`<article>${content}</article>`).join('')}</div></div></section>`}
const work=slider('work','Ads in action',cases.map(([a,b,d,alt],i)=>`${photo('work'+i,alt)}<div>${dots}<strong>${b}</strong><h3>${a}</h3><p>${d}</p>${btn('View service',i===1?'meta.html':'google.html')}</div>`))
const quotes=slider('reviews','Client notes',reviews.map(([quote,name,brand],i)=>notes(quote,name,brand,i)))
const compare=`<section class="panel" id="compare"><div>${title('Before & after')}<p>Two sample months for Stride with the same $6,000 Google Shopping budget. These figures explain a comparison, not a forecast or guaranteed client outcome. Return on ad spend is attributed revenue divided by media spend, not net profit; agency fees and other business costs are not deducted.</p><div class="legend"><span>Before</span><span>After</span></div></div>${figures}</section>`
const planArt=i=>svg(Array.from({length:i+2},(_,j)=>{
 const h=14+j*(24/(i+1)),x=36-(i+2)*8+j*16
 return `<g transform="translate(${x} ${49-h})"><rect y="1" width="13" height="${h}" rx="5" fill="${palette[[0,3,2,1][j]]}"/><path d="M11 5v${h-10}q0 4-5 4" stroke="#142960" opacity=".21" stroke-width="3"/><ellipse cx="6.5" cy="4" rx="6.5" ry="3.5" fill="${palette[[0,3,2,1][j]]}"/><ellipse cx="6.5" cy="4" rx="6.5" ry="3.5" fill="white" opacity=".37"/></g>`
}).join('')+spark(9,12,.32,'#ffb905'),'0 0 72 56')
const pricing=`<section id="pricing">${title('Pick your plan')}<div class="cards">${[['Launch','650','Google or Meta Ads','One ad channel','Monthly test plan','Monthly report'],['Grow','1,250','Search and social','Google and Meta Ads','Four creative tests','Biweekly review'],['Scale','2,100','Full campaign support','Both channels and GA4','Eight creative tests','Weekly review']].map(([name,price,sub,...items],i)=>`<article class="card"><div class="planTop">${planArt(i)}${dots}</div><h3>${name}</h3><p>${sub}</p><strong>$${price}</strong><ul>${items.map(x=>`<li>${x}</li>`).join('')}</ul><a href="${esc(c.links.Contact)}" class="btn" data-plan="${name}">Choose ${name}</a></article>`).join('')}</div><p>Indicative agency fees in USD per month. Ad spend and applicable taxes are separate. The written proposal confirms total charges, any additional costs, payment timing and cancellation terms before you commit. Choosing a plan opens the enquiry form and does not start a subscription.</p></section>`
const faq=`<section class="split faq"><div>${title('People also ask')}<div class="askArt">${chatArt}<span>${lens} Campaign help ${mic}</span></div></div>${accordion([['Who owns my ad accounts?','You do. We work with partner access and you keep the accounts, data and campaign history. Use platform invitations rather than sharing passwords; scope and permissions are agreed before access is used.'],['How much should I spend?','We use your average order value and margin to estimate a test budget. You approve the limit and pay each platform directly. This budget is separate from the monthly agency fee. A test budget or cost target is not a promise of sales or profit.'],['Can you audit existing ads?','Yes. Share the channel and the problem you want to solve. We will outline a one-time review and confirm any fee before requesting account access. Sending an enquiry does not authorise paid work or campaign changes.'],['When can we launch?','Allow one to two weeks after access, tracking and creative approvals are in place. This is an estimate, subject to the agreed scope and platform reviews. We cannot guarantee launch dates, ad approval, placements or a particular performance result.']])}</section>`
const contact=`<section id="contact"><div>${title(esc(c.collaboration.title))}<p>${esc(c.collaboration.text)}</p>${mail}</div><form action="${esc(f.endpoint)}" method="post"><div class="compose">${tile("888853")} New message ${dots}</div><label>Name<input name="name" required maxlength="100" placeholder="Your name" autocomplete="name"></label><label>Email<input name="email" type="email" required maxlength="254" placeholder="you@company.com" autocomplete="email"></label><label>Interested in<select name="service" required><option value="">Select a service</option>${f.options.map(x=>`<option>${esc(x)}</option>`).join('')}</select><i></i></label><label>Project details<textarea name="message" rows="3" maxlength="4000" required placeholder="Business goals only; no passwords or customer data"></textarea></label><input hidden name="website" tabindex="-1"><label class="check"><input type="checkbox" required name="consent" value="yes"><span>I have read the <a href="${esc(Object.values(c.legal)[0])}" target="_blank" rel="noopener">${esc(Object.keys(c.legal)[0])}</a> and understand how my enquiry is handled. This is not marketing consent.</span></label><button class="btn">${esc(f.button)}${lineIcon('M2 3 22 12 2 21 5 12ZM5 12H15')}</button><output role="status"></output></form></section>`
function service(i){
 const [,name,,heading,desc,list]=services[i]
 const side=(n,dir)=>`<div class="${dir} floatArt">${svg('<path d="M10 188Q6 58 112 57T242 154Q282 259 108 245" stroke="#90b5fa" stroke-dasharray="6 9" stroke-width="2"/>'+spark(42,70,1.1,palette[(i+1)%4])+spark(222,212,.8,palette[3])+spark(235,48,.85,palette[2]),'0 0 270 270')}${art(n)}</div>`
 return `<section class="hero serviceHero ${page}">${side([3,6,17][i],'left')}<div class="center"><h1 aria-label="${name}">${[...name].map((x,j)=>`<span style="--n:${j}">${x===' '?'&nbsp;':esc(x)}</span>`).join('')}</h1><p>${heading}</p><div class="search">${lens}<input type="search" aria-label="Search services" autocomplete="off" placeholder="${['Search for an ad service','Find a social campaign','Explore tracking services'][i]}"><button aria-label="Voice search">${mic}</button><a title="See the campaign" href="#example">${camera}</a><div class="results" hidden></div></div><div class="actions">${btn('Explore '+name,'#example')}<a href="${esc(contactLink(i))}">Start a project</a></div></div>${side([4,7,8][i],'right')}</section>${ticker}<section class="split serviceExample" id="example"><div class="studioFrame"><div>${dots}<span>${playbooks[i].caption}</span>${[lens,glyph[6],glyph[2]][i]}</div>${photo('work'+(3+i),playbooks[i].photo)}<div class="signal" aria-hidden="true">${[lens,glyph[11],glyph[2]][i]}${[0,1,2,3].map(n=>`<i style="--n:${n};background:${palette[n]}"></i>`).join('')}</div></div><div>${title(['Built for search','Inside the feed','Sales in focus'][i])}<p>${desc}</p><p>${['Services require an agreed scope and budget. Agency fees exclude advertising spend. Google controls its auctions and ad reviews; placement, approval and campaign results are not guaranteed.','Audience use and retargeting require appropriate permissions and any legally required consent. Meta controls ad review and delivery; sales and acquisition costs are not guaranteed.','Tracking is configured only for the agreed systems and lawful purposes. Required notices and consent must be in place before relevant tags are activated. Consent choices, browser restrictions and attribution can limit measurement; no setup guarantees complete data or legal compliance.'][i]}</p>${btn('Discuss a project',contactLink(i))}</div></section>${serviceNetwork(i)}<section class="month">${title('Your first month')}<div class="cards">${[['Audit',list[0][0]],['Build',list[1][0]],['Review',list[2][0]]].map(([t,l],j)=>`<article class="card" style="--tint:${palette[j]}"><img decoding="async" loading="lazy" width="414" height="414" src="img/month${3*i+j}.webp" alt=""><div><h3>${t}</h3><p>${[['We identify wasted search spend and set a cost per sale target.','We launch product groups with individual budgets.','We review order value by placement and reallocate spend.'],['We compare existing ads by hook, format and audience.','We produce a first set of concepts for feed and Stories.','We compare sales by creative and brief the next shoot.'],['We check event coverage against real order records.','We repair missing events and remove duplicate tags.','We hand over the dashboard and run a reporting workshop.']][i][j]}</p></div></article>`).join('')}</div></section>${servicePanels(i)}${faq}`}
document.body.innerHTML=head+'<main class="wrap">'+(home?hero+ticker+servicesBlock+network+about+route+engine+mapBlock+work+anatomy+beforeAfter+compare+launch+trio+desk+quotes+pricing+faq+contact:active>=0?service(active):policies())+'</main>'+footer
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const menu=$('.grid'),drawer=$('aside'),drop=$('.drop button')
function openMenu(open){
 if(drawer.hidden===!open)return
 drawer.hidden=!open
 $('header').inert=open
 if(open){drawer.scrollTop=0;drop.setAttribute("aria-expanded","false");$('.exitMenu').focus({preventScroll:true})}else if(document.body.classList.contains('open'))menu.focus({preventScroll:true})
 $('main').inert=open;$('footer').inert=open
 document.body.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
 menu.setAttribute('aria-label',open?'Close menu':'Open menu')
}
drawer.onkeydown=e=>{
 if(e.key!=='Tab')return
 const items=all('button,a[href]',drawer)
 const first=items[0],last=items.at(-1)
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
 if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
}
$('.exitMenu').onclick=()=>openMenu(false)
menu.onclick=()=>openMenu(drawer.hidden)
drop.onclick=()=>drop.setAttribute('aria-expanded',drop.getAttribute('aria-expanded')!=='true')
$('.drop').onmouseleave=()=>drop.setAttribute('aria-expanded','false')
document.addEventListener('keydown',e=>{if(e.key==='Escape'){openMenu(false);drop.setAttribute('aria-expanded','false');if($('.results')) $('.results').hidden=true}})
document.addEventListener('click',e=>{
 if(!e.target.closest('.drop'))drop.setAttribute('aria-expanded','false')
 if($('.results')&&!e.target.closest('.search'))$('.results').hidden=true
 const a=e.target.closest('a')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||!a.href.startsWith(location.protocol)||a.origin!==location.origin)return
 openMenu(false)
 const target=a.hash&&document.getElementById(a.hash.slice(1))
 if(target&&(a.pathname===location.pathname||home&&a.pathname.endsWith('/index.html'))){
 e.preventDefault();history.pushState(null,'',a.hash);target.scrollIntoView();return
 }
 if(reduce)return
 e.preventDefault();document.body.classList.add('loading');setTimeout(()=>location.href=a.href,650)
})
window.onpageshow=()=>document.body.classList.remove('loading')
const notice=$('.notice')
try{notice.hidden=!!localStorage.getItem('agencyNotice')}catch{notice.hidden=false}
$('.notice button').onclick=()=>{notice.hidden=true;try{localStorage.setItem('agencyNotice','yes')}catch{}}
if($('.reset'))$('.reset').onclick=()=>{notice.hidden=false;try{localStorage.removeItem('agencyNotice')}catch{}}
all('.accordion button').forEach(b=>b.onclick=()=>{
 const state=b.getAttribute('aria-expanded')==='true'
 all('button',b.closest('.accordion')).forEach(x=>x.setAttribute('aria-expanded','false'))
 b.setAttribute('aria-expanded',!state)
})
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 e.target.classList.toggle('resting',!e.isIntersecting)
 if(e.isIntersecting)e.target.classList.add('visible')
}),{rootMargin:'100px 0px 80px 0px'})
all('main>section,.tape,footer').forEach(s=>observer.observe(s))
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}))
if(home&&c.name.length>7){
 const heading=$('.hero h1')
 heading.style.setProperty('--name-size',Math.min(1,6.6/c.name.length))
 heading.classList.add('longName')
}
if(home||active>=0){
 const input=$('.search input'),results=$('.results')
 function search(){
 const term=input.value.trim().toLowerCase()
 results.innerHTML=svcLinks+links(c.links)
 all('a',results).forEach((a,i)=>a.hidden=!(a.textContent+' '+(['search youtube shopping ppc','social instagram facebook reels','ga4 tracking reporting pixels'][i]||'')).toLowerCase().includes(term))
 if(!$('a:not([hidden])',results)) results.innerHTML=`<a href="${esc(c.links.Contact)}">Ask us about your project</a>`
 results.hidden=false
 }
 input.onfocus=input.oninput=search
 input.onkeydown=e=>{if(e.key==='Enter')$('a:not([hidden])',results)?.click()}
 results.onclick=()=>results.hidden=true
 $('.search button').onclick=()=>{
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
 const fallback=()=>{input.focus();input.placeholder='Type a service to search'}
 if(!Speech)return fallback()
 try{const speech=new Speech()
 speech.lang='en-US';speech.onresult=e=>{input.value=e.results[0][0].transcript;search()}
 speech.onerror=fallback;speech.onend=()=>$('.search').classList.remove('listening')
 speech.start();$('.search').classList.add('listening')}catch{fallback()}
 }
}
if(home||active>=0){
 all('.slider').forEach(box=>{
 const track=$('.track',box),[back,next]=all('button',box)
 let busy=false,start
 function move(dir){
 if(busy||track.children.length<2)return
 busy=true
 const step=track.children[1].offsetLeft-track.children[0].offsetLeft
 if(dir<0)track.prepend(track.lastElementChild)
 const effect=track.animate([{transform:'translateX('+(dir>0?0:-step)+'px)'},{transform:'translateX('+(dir>0?-step:0)+'px)'}],{duration:reduce?1:520,easing:'cubic-bezier(.22,.75,.22,1)'})
 effect.onfinish=()=>{if(dir>0)track.append(track.firstElementChild);busy=false;sync()}
 }
 function sync(){all('article',track).forEach(el=>el.inert=el.offsetLeft>=track.clientWidth-2)}
 sync();window.addEventListener('resize',sync)
 back.onclick=()=>move(-1);next.onclick=()=>move(1)
 track.onpointerdown=e=>{start=e.clientX;if(!e.target.closest('a'))track.setPointerCapture(e.pointerId)}
 track.onpointerup=e=>{if(Math.abs(start-e.clientX)>35)move(Math.sign(start-e.clientX));start=undefined}
 track.onpointercancel=()=>start=undefined
 if(!reduce)setInterval(()=>{if(!drawer.hidden||document.hidden||box.classList.contains('resting'))return;const r=box.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0&&!box.matches(':focus-visible,:has(:focus-visible)')&&!(box.id==="reviews"&&box.matches(":hover"))&&start===undefined)move(1)},box.id==="work"?4000:6500)
 })
}
if(home){
 const form=$('form'),fields=form.elements
 const param=new URLSearchParams(location.search).get('service')
 if(['0','1','2'].includes(param)){
 fields.service.value=f.options[param]||f.options[0]||''
 const plan=new URLSearchParams(location.search).get('plan')
 if(['0','1','2'].includes(plan)&&!fields.message.value)fields.message.dataset.plan=fields.message.value='I’m interested in the '+playbooks[param].plans[plan][0]+' plan for '+services[param][1]+'. '
 }
 all('[data-plan]').forEach(a=>a.onclick=()=>{
 fields.service.value=f.options[4]||f.options[0]
 if(!fields.message.value||fields.message.dataset.plan===fields.message.value)fields.message.dataset.plan=fields.message.value='I’m interested in the '+a.dataset.plan+' plan. '
 })
 form.onsubmit=async e=>{
 e.preventDefault()
 const button=$('button',form),status=$('output',form)
 if(button.disabled||!form.reportValidity())return
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000)
 button.disabled=true;status.textContent=f.sending||'Sending…'
 try{
 const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'},signal:controller.signal})
 if(!response.ok||(await response.json()).ok!==true)throw Error()
 status.textContent=f.success;form.reset()
 }catch{status.textContent=f.error}finally{clearTimeout(timeout);button.disabled=false}
 }
 if(!reduce){
 const img=$('#about img')
 let waiting=false
 function scrollPhoto(){waiting=false;const y=img.parentElement.getBoundingClientRect().top;img.style.setProperty('--shift',Math.max(-18,Math.min(18,(y-innerHeight*.28)*.06))+'px')}
 addEventListener('scroll',()=>{if(!waiting&&!img.closest('section').classList.contains('resting')){waiting=true;requestAnimationFrame(scrollPhoto)}},{passive:true})
 }
}
function playIntro(){
 if($('.opening'))return
 document.body.insertAdjacentHTML('beforeend',scene())
 const intro=$('.opening')
 let ended=false
 const stop=()=>{intro.remove();document.body.classList.remove('unboxing');document.removeEventListener('keydown',escapeIntro);window.removeEventListener('scroll',stop)}
 const escapeIntro=e=>{if(e.key==='Escape'||e.key==='Tab')stop()}
 const explode=()=>{
 if(ended||!intro.isConnected)return
 ended=true;intro.classList.add('blast')
 setTimeout(()=>document.body.classList.remove('unboxing'),220)
 setTimeout(stop,1150)
 }
 document.body.classList.add('unboxing')
 $('.gift',intro).onclick=explode
 $('.skip',intro).onclick=stop
 document.addEventListener('keydown',escapeIntro)
 window.addEventListener('scroll',stop,{once:true})
 setTimeout(explode,2150)
}
if(home){
 if(!location.hash&&!reduce&&window.scrollY===0)playIntro()
 $('.replay').onclick=playIntro
 function choose(selector,render){
 const controls=all(selector)
 const activate=i=>{controls.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));render(i)}
 controls.forEach((b,i)=>b.onclick=()=>activate(i))
 activate(0)
 }
 choose('.tabs button',i=>{
 const [t,h,d,q,a,b]=channels[i]
 $('.adPreview').innerHTML=`<div class="previewBody">${[wordmark(),tile('1384060'),glyph[6]][i]}<small>${lens}${q}</small><strong>${a}</strong><span>${b}</span></div>`
 $('.adText').innerHTML=`<h3>${h}</h3><p>${d}</p>${btn('Explore Google Ads','google.html')}`
 })
 choose('.road button',i=>$('.roadInfo p').innerHTML=`<strong>${steps[i][0]}</strong>${steps[i][1]}`)
 choose('.launchGrid button',i=>{
 const [,,name,msg,file]=checks[i]
 $('.phone>div').innerHTML=phoneUI(i,name,msg,file)
 })
 choose('.stack button',i=>$('.appNote').innerHTML=`<h3>${apps[i][0]}</h3><p>${apps[i][1]}</p>`)
}
all('h2:not(:has(.google)),.inkWord,.lawHero h1').forEach(el=>{
 const node=el.firstChild
 if(node.nodeType!==3)return
 const label=node.textContent
 el.setAttribute('aria-label',label)
 const part=document.createDocumentFragment()
 let n=0
 label.split(' ').forEach(word=>{
 const holder=document.createElement('span')
 holder.className='word'
 for(const char of word){
 const letter=document.createElement('span')
 letter.textContent=char;letter.style.setProperty('--n',n);letter.style.setProperty('--tone',palette[n++%4])
 holder.append(letter)
 }
 part.append(holder,' ')
 })
 part.lastChild.remove()
 node.replaceWith(part)
})
if(!reduce&&matchMedia('(hover:hover)').matches){
 all('section p:not(.roadInfo p),blockquote').forEach(el=>{
 if(el.children.length)return
 const fragment=document.createDocumentFragment()
 el.textContent.split(/(\s+)/).forEach(t=>{
 if(!t.trim())fragment.append(t)
 else{const span=document.createElement('span');span.className='term';span.textContent=t;fragment.append(span)}
 })
 el.replaceChildren(fragment)
 })
}
if(home){
 const typesUI=all('.paths button')
 function pickType(i){
 typesUI.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 const [,,label,example]=types[i]
 $('.sample').innerHTML=`<strong>${label}</strong><p>${example}</p>`
 $('.campaignMap').dataset.choice=i
 }
 typesUI.forEach((b,i)=>b.onpointerenter=b.onfocus=b.onclick=()=>pickType(i))
 pickType(0)
 const labels=all('.callout')
 function showPart(i){
 $('.blueprint').dataset.choice=i;labels.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 all('[data-bit]').forEach(x=>{x.classList.toggle('highlight',+x.dataset.bit===i);x.style.setProperty('--hue',inks[[0,0,1,3,2,1,0][i]]||inks[0])})
 }
 labels.forEach((b,i)=>{
 b.onpointerenter=b.onfocus=b.onclick=()=>showPart(i)
 })
 showPart(-1)
}
function inkButtons(){
 all('.btn,.actions a,.footTop a,.reset').forEach(el=>{
 if(!$('.spill',el))el.insertAdjacentHTML('beforeend',spill)
 })
}
inkButtons()
if(home)new MutationObserver(inkButtons).observe($('.adText'),{childList:true})
document.fonts.ready.then(()=>{
 const marks=new Map(),paint=[]
 const canvas=document.createElement('canvas')
 canvas.width=150;canvas.height=170
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 if(!ctx)return
 all('h2,.lawHero h1').forEach((heading,k)=>{
 if(heading.closest('.route,.mapLead,.law article'))return
 let letters=all('.word>span',heading)
 if(!letters.length)letters=all('.google span',heading)
 letters.filter(el=>/[a-z]/i.test(el.textContent)).slice(-4).forEach((el,j)=>{
 const s=getComputedStyle(el),letter=el.textContent
 const key=letter+s.fontWeight
 if(!marks.has(key)){
 ctx.clearRect(0,0,150,170)
 ctx.font=s.fontWeight+' 100px DM'
 ctx.fillText(letter,10,120)
 const pixels=ctx.getImageData(0,0,150,170).data
 let y=169,xs=[]
 for(;y>0;y--){
 for(let x=0;x<150;x++)if(pixels[(150*y+x)*4+3]>170)xs.push(x)
 if(xs.length)break
 }
 if(!xs.length)return
 marks.set(key,[xs[Math.floor(xs.length*.45)]-10,y,ctx.measureText(letter).width])
 }
 const [x,y,advance]=marks.get(key)
 const w=[.135,.105,.15,.11][j],h=[.32,.19,.42,.25][(j+k)%4]
 const offset=(x-advance)/100-(parseFloat(s.letterSpacing)||0)/parseFloat(s.fontSize)-w/2
 const tone=el.closest('.google')?s.color:palette[j]
 paint.push(()=>{
 el.style.setProperty('--tone',tone)
 el.classList.add('dye')
 el.insertAdjacentHTML('beforeend',`<i aria-hidden="true"><svg viewBox="0 0 16 36" preserveAspectRatio="none" style="left:${offset}em;top:${(y-124)/100}em;width:${w}em;height:${h}em"><path fill="currentColor" d="M0 0Q6 4 5 15C5 23 1 25 2 30C3 38 14 37 14 29C14 24 10 22 10 15Q9 4 16 0Z"/><path stroke="#fff" opacity=".56" stroke-linecap="round" stroke-width="1.6" d="M5 27q-1 3 1 4"/></svg></i>`)
 })
 })
 })
 paint.forEach(draw=>draw())
})
if(home){
 const dot=(x,y,c,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="2"/>`
 const wire=(box)=>{
 const root=box.getBoundingClientRect(),map=box.matches('.campaignMap')
 const pos=el=>{const a=el.getBoundingClientRect();return {x:a.left-root.left,y:a.top-root.top,w:a.width,h:a.height}}
 const wheel=map&&pos($('.wheel'))
 let last
 $('.wiring',box).innerHTML=all(map?'.paths button':'.callout',box).map((el,i)=>{
 const b=pos(map?el:$('i',el)),color=el.style.getPropertyValue('--hue')
 if(map){
 const a=[-56,-31,0,31,56][i]*Math.PI/180,r=wheel.w/2+17
 const x=wheel.x+wheel.w/2+r*Math.cos(a),y=wheel.y+wheel.h/2+r*Math.sin(a),ex=b.x-16,ey=b.y+b.h/2
 const arc=last?`<path d="M${last} A${r} ${r} 0 0 1 ${x} ${y}" stroke="#727987" stroke-width="2"/>`:''
 last=x+' '+y
 return arc+`<path d="M${x} ${y} C${x+30} ${y} ${ex-64} ${ey} ${ex} ${ey}" stroke="#555f71" stroke-width="2"/>`+dot(x,y,color,9)+dot(ex,ey,color)
 }
 const t=pos($('[data-bit="'+i+'"]')),dir=i%2?-1:1
 const x=b.x+b.w/2+(i===6?0:dir*(b.w/2+8)),y=b.y+(i===6?-4:b.h/2),ex=i===6?t.x+t.w/2:t.x+(dir===1?-8:t.w+8),ey=i===6?t.y+t.h+5:t.y+t.h/2
 const m=(x+ex)/2,sy=Math.sign(ey-y),r=Math.min(12,Math.abs(ey-y)/2)
 return `<path stroke="#292c33" stroke-width="1.8" d="M${x} ${y} ${i===6?'V'+ey:'H'+(m-dir*r)+' Q'+m+' '+y+' '+m+' '+(y+sy*r)+' V'+(ey-sy*r)+' Q'+m+' '+ey+' '+(m+dir*r)+' '+ey+' H'+ex}"/>`+dot(ex,ey,'#181b20',5)
 }).join('')
 }
 const watcher=new ResizeObserver(entries=>entries.forEach(e=>wire(e.target)))
 all('.campaignMap,.blueprint').forEach(el=>watcher.observe(el))
 $('.blueprint').onpointerleave=()=>{all('[data-bit]').forEach(x=>x.classList.remove('highlight'));all('.callout').forEach(b=>b.setAttribute('aria-pressed','false'))}
}

if(active>=0)mountService(active)
