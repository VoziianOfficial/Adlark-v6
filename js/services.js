const playbooks=[
{
caption:'Search intent',photo:'Google Ads sculpture outside a glass office',
tabs:[
['Search','Match the query','We separate model names from broad category searches so each visitor lands on the right shelf.','wireless studio headphones','Studio headphones','Compare battery life and fit'],
['Shopping','Put stock first','We check prices and product availability before bidding on seasonal searches.','macaron gift box','Choose your flavours','In stock · Ships tomorrow'],
['YouTube','Show the setup','We open with the product in use and test which moment brings viewers back to search.','two person tent','Pitch it in under a minute','Watch the setup']
],
stories:[
['Echo','Google Search','A shopper searching for studio headphones sees the exact model and a comparison of noise isolation ratings.','Blue over-ear headphones on a yellow chair'],
['Petal','Google Shopping','We group gift boxes by size and delivery deadline so last-minute shoppers only see options that can arrive in time.','A box of handmade macarons'],
['Alpine','YouTube','A short tent setup video leads to a page with the packed weight, floor plan and assembly guide.','Tent at a mountain lake']
],
changes:[['Broad matches','One shared budget','Outdated prices','Clicks as goals'],['Intent groups','Product budgets','Live inventory','Sales as goals']],
growth:[['Refine keywords','Remove searches for repairs and spare parts from campaigns selling new products.'],['Improve listings','Show size, material and colour in the product title shoppers see first.'],['Demo on video','Answer a common product question in the opening seconds of a YouTube ad.']],
plans:[['Search','One product line','Keyword research','Search term reviews','Monthly bid updates'],['Retail','A growing catalogue','Merchant Center checks','Shopping campaigns','Weekly budget review'],['Reach','Search and video','YouTube testing','Product segmentation','Margin reporting']]
},
{
caption:'Creative testing',photo:'Blue Meta infinity sculpture in a palm-lined plaza',
tabs:[
['Discovery','Start in the feed','We introduce a new shade on Instagram, then match the product name to the search terms people use later.','red gloss swatch','Find your shade','See the colour in daylight'],
['Recall','Make the name stick','We keep the same collection name across Reels and Google Search so customers can find it again.','blue running set','Shop the training edit','The set from your feed'],
['Return','Bring shoppers back','We align the offer on Facebook and Google Shopping so visitors see the same bundle price on both platforms.','iced matcha kit','Make it at home','Explore the starter kit']
],
stories:[
['Rouge','Instagram Stories','We open with a close-up of the gloss, then show the shade in daylight before linking to the selected colour.','Red lip gloss with applicator'],
['Relay','Instagram Reels','Two cuts of the same jump test whether movement or a close-up of the fabric earns more visits to the collection.','Runner in blue sportswear'],
['Whisk','Facebook Feed','We compare a slow pour with a finished drink and keep the bundle price fixed across both ads.','Milk pouring into iced matcha']
],
changes:[['One crop','Late product shot','Repeated ads','Likes as goals'],['Native formats','Product first','Fresh variations','Checkout tracking']],
growth:[['Film the hook','Try two openings on the same footage to learn what stops the scroll.'],['Build a carousel','Use each frame to show a different product benefit or colour option.'],['Invite questions','Turn sizing questions into useful conversations with a click-to-message ad.']],
plans:[['Feed','One social placement','Audience setup','Two creative variants','Monthly review'],['Stories','Feed and Stories','Four opening tests','Retargeting setup','Creative report'],['Studio','Full Meta mix','Reels editing','Catalogue ads','Weekly creative brief']]
},
{
caption:'Event verification',photo:'Google Analytics sculpture in a sunlit workspace',
tabs:[
['Tagging','Name every visit','We link Google Ads to GA4 and check that campaign identifiers survive the full checkout journey.','Source / medium','google / cpc','Campaign ID recorded'],
['Orders','Count each sale once','We send a unique transaction ID with each purchase and test what happens when the confirmation page reloads.','Transaction ID','Order #A2048','One purchase recorded'],
['Revenue','Report net value','We reconcile refunds with store records so bidding reports reflect the value of orders customers keep.','Order reconciliation','Net sales','Refunds included']
],
stories:[
['Clay','GA4 ecommerce','A second thank-you page load was adding an extra sale. We use the order ID to spot duplicates before reporting.','Handmade cup packed for delivery'],
['Spoke','Google Tag Manager','We separate bike fitting appointments from product enquiries so each campaign has a clear conversion goal.','Pale blue bicycle in a shop'],
['Daily','Looker Studio','The café team can compare paid orders by pickup location and check which menu items sell during lunch.','Barista serving a takeaway latte']
],
changes:[['Missing tags','Duplicate orders','Unknown sources','Manual exports'],['Tested events','Unique order IDs','Tagged links','Live dashboard']],
growth:[['Validate events','Run a test order and confirm the currency, value and transaction ID.'],['Find drop-offs','Compare product views, carts and purchases by device type.'],['Share a dashboard','Give each team a saved report with the decisions they make every week.']],
plans:[['Verify','One GA4 property','Monthly tag audit','Test purchase','Fix list'],['Measure','Store analytics','Event monitoring','Sales reconciliation','Live dashboard'],['Connect','Multiple data sources','Cross-domain tests','Refund tracking','Reporting workshop']]
}
]
function servicePanels(i){
 const book=playbooks[i]
 const showcase=slider('work','Ads in action',book.stories.map(([name,tag,copy,alt],j)=>`${photo('story'+(i*3+j),alt)}<div>${dots}<strong>${tag}</strong><h3>${name}</h3><p>${copy}</p>${btn('Discuss this idea',contactLink(i))}</div>`))
 const change=`<section class="versus serviceChange">${title('What changed?')}<p>Changes to campaign structure and the graphics below do not promise an increase in sales, complete measurement or a particular return.</p><div>${book.changes.map((rows,j)=>`<article><h3>${j?'After':'Before'}</h3>${rows.map((row,n)=>`<p>${glyph[(i*4+n+j*2)%glyph.length]}${row}</p>`).join('')}${chartArt(i,j)}</article>`).join('')}<strong>VS</strong></div></section>`
 const grow=`<section class="trio">${title('Three ways to grow')}<div class="cards">${book.growth.map(([name,copy],j)=>`<a href="#formats" class="card" data-tab="${j}">${tile('grow'+(i*3+j))}<h3>${name}</h3><p>${copy}</p></a>`).join('')}</div></section>`
 const plans=`<section id="pricing">${title('Pick your plan')}<div class="cards">${book.plans.map(([name,sub,...items],j)=>`<article class="card"><div class="planTop">${chartArt(i,j+1)}${dots}</div><h3>${name}</h3><p>${sub}</p><strong>$${['650','1,250','2,100'][j]}</strong><ul>${items.map(x=>`<li>${x}</li>`).join('')}</ul>${btn('Choose '+name,contactLink(i,j))}</article>`).join('')}</div><p>Indicative agency fees in USD per month. Ad spend and applicable taxes are separate. The written proposal confirms total charges, any additional costs, payment timing and cancellation terms before you commit. Choosing a plan opens the enquiry form and does not start a subscription.</p></section>`
 return showcase+change+grow+plans
}
function chartArt(i,j){
 const bars=[4,5,7][i],color=j?palette[(j+i-1)%4]:'#df5346'
 const shapes=Array.from({length:bars},(_,n)=>{
 const h=j?10+(n+1)*42/bars:45-n*32/bars
 return `<rect style="--delay:${n*.09}s" x="${7+n*86/bars}" y="${62-h}" width="${68/bars}" height="${h}" rx="4" fill="${j?palette[(i+n+j)%4]:color}"/>`
 }).join('')
 return svg(shapes+'<path d="M5 68H95" stroke="'+color+'" stroke-width="3"/>','0 0 100 74')
}
function serviceNetwork(i){
 const book=playbooks[i]
 return `<section class="network" id="formats"><h2>${wordmark()} Ads${['',' + Meta',' + GA4'][i]}</h2><div class="tabs">${book.tabs.map(([name],j)=>`<button aria-pressed="${!j}">${glyph[(i*3+j)%glyph.length]}${name}</button>`).join('')}</div><div class="channelBody"><div class="monitor"><div class="screen"><div>${dots}</div><div class="adPreview"></div></div></div><div class="adText"></div></div></section>`
}
function mountService(i){
 const buttons=all('.tabs button')
 function select(j){
 buttons.forEach((b,k)=>b.setAttribute('aria-pressed',j===k))
 const [,heading,copy,term,result,label]=playbooks[i].tabs[j]
 $('.adPreview').innerHTML=`<div class="previewBody">${wordmark()}<small>${lens}${term}</small><strong>${result}</strong><span>${label}</span></div>`
 $('.adText').innerHTML=`<h3>${heading}</h3><p>${copy}</p>${btn('See plans','#pricing')}`
 inkButtons()
 }
 buttons.forEach((b,j)=>b.onclick=()=>select(j))
 all('[data-tab]').forEach(a=>a.onclick=()=>select(+a.dataset.tab))
 select(0)
}
