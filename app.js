"use strict";
/* WashNest — Dhaka laundry & dry cleaning. All data and systems run in the browser. */
const PHONE="+880 1700-654321",PHONE_LINK="tel:+8801700654321",EMAIL="care@washnest.com.bd";
const MIN_ORDER=300,PICKUP_FEE=60,FREE_PICKUP_FROM=500,EXPRESS_RATE=0.5;

const SERVICES=[
{id:"wash-fold",name:"Wash & Fold",cat:"Wash & Fold",price:90,unit:"per kg",kg:true,turn:"48 hours",rating:4.9,reviews:2841,img:"images/svc-wash-fold.jpg",desc:"Everyday clothes washed separately by colour, tumble-dried, neatly folded and returned in a sealed WashNest bag. The simplest way to clear a full laundry basket.",includes:["Colour-sorted wash","Premium liquid detergent","Tumble dry & neat fold","Sealed return bag","Free pickup on orders ৳500+"]},
{id:"express-wash-fold",name:"Express Wash & Fold",cat:"Wash & Fold",price:150,unit:"per kg",kg:true,turn:"Same day (book by 11am)",rating:4.8,reviews:1196,img:"images/svc-express.jpg",desc:"Picked up in the morning, back on your shelf the same evening. Priority machines, priority folding line, same careful colour sorting.",includes:["Same-day return","Priority wash line","Colour-sorted wash","Neat fold, sealed bag","SMS updates at every stage"]},
{id:"shirt-wash-iron",name:"Shirt Wash & Iron",cat:"Wash & Iron",price:70,unit:"per piece",turn:"48 hours",rating:4.9,reviews:1975,img:"images/svc-wash-iron.jpg",desc:"Office shirts washed, collar-and-cuff treated, steam-ironed and returned on hangers or folded — your choice at booking.",includes:["Collar & cuff pre-treatment","Steam iron finish","Hanger or fold, your choice","Button check included"]},
{id:"panjabi-wash-iron",name:"Panjabi & Kurta Wash & Iron",cat:"Wash & Iron",price:120,unit:"per piece",turn:"48 hours",rating:4.9,reviews:864,img:"images/svc-panjabi.jpg",desc:"Panjabis, kurtas and kameez washed gently so embroidery and prints stay bright, then steam-ironed with a crisp, even finish.",includes:["Gentle cycle for embroidery","Colour-safe detergent","Steam iron, crease-free","Folded with tissue layer"]},
{id:"dry-clean-suit",name:"Dry Clean — Suit (2 Piece)",cat:"Dry Clean",price:650,unit:"per suit",turn:"72 hours",rating:5.0,reviews:731,img:"images/svc-dry-suit.jpg",desc:"Full suit dry cleaned, spot-checked, pressed and returned on a shaped hanger in a breathable garment cover, ready for the next meeting.",includes:["Jacket + trouser","Spot & stain inspection","Professional press","Shaped hanger & cover","Button & lining check"]},
{id:"dry-clean-saree",name:"Dry Clean — Saree",cat:"Dry Clean",price:450,unit:"per piece",turn:"72 hours",rating:4.9,reviews:1028,img:"images/svc-dry-saree.jpg",desc:"Silk, jamdani, georgette and cotton sarees dry cleaned by fabric specialists, then steam-finished and folded with acid-free tissue so zari and borders stay perfect.",includes:["Fabric-specialist handling","Zari & border protection","Steam finish","Tissue-layer folding","Blouse piece included free"]},
{id:"dry-clean-blazer",name:"Dry Clean — Blazer / Coat",cat:"Dry Clean",price:400,unit:"per piece",turn:"72 hours",rating:4.8,reviews:512,img:"images/svc-dry-blazer.jpg",desc:"Blazers, winter coats and jackets dry cleaned and pressed so the shoulders keep their shape and the lining stays fresh.",includes:["Shoulder-shape press","Lining freshening","Lint & pill removal","Garment cover return"]},
{id:"steam-press-shirt",name:"Steam Press — Shirt / Trouser",cat:"Pressing",price:50,unit:"per piece",turn:"24 hours",rating:4.8,reviews:1430,img:"images/svc-steam-press.jpg",desc:"Already washed at home? We steam-press shirts and trousers to a sharp, hotel-crisp finish and return them on hangers.",includes:["Steam press finish","Collar & cuff shaping","Hanger return","24-hour turnaround"]},
{id:"steam-press-saree",name:"Steam Press — Saree / Panjabi",cat:"Pressing",price:90,unit:"per piece",turn:"24 hours",rating:4.9,reviews:689,img:"images/svc-wash-iron.jpg",desc:"A gentle steam press that smooths sarees and panjabis without shine marks, hot spots or flattened embroidery.",includes:["Low-heat steam finish","No shine marks","Embroidery-safe","Tissue fold or hanger"]},
{id:"duvet-blanket",name:"Duvet & Blanket Wash",cat:"Home & Bedding",price:550,unit:"per piece",turn:"72 hours",rating:4.8,reviews:947,img:"images/svc-duvet.jpg",desc:"Bulky duvets, comforters and winter blankets washed in extra-large machines, fully dried through the filling and returned fresh and fluffy.",includes:["Extra-large machine wash","Anti-dust-mite rinse","Full dry-through check","Vacuum-sealed return"]},
{id:"curtains",name:"Curtain Cleaning",cat:"Home & Bedding",price:300,unit:"per panel",turn:"72 hours",rating:4.7,reviews:388,img:"images/svc-curtains.jpg",desc:"Curtains and sheers cleaned panel by panel, steam-finished and returned ready to hang — hooks and rings kept in order.",includes:["Panel-by-panel cleaning","Sheer-safe gentle cycle","Steam finish","Hooks kept in sequence"]},
{id:"shoe-cleaning",name:"Shoe & Sneaker Cleaning",cat:"Special Care",price:350,unit:"per pair",turn:"72 hours",rating:4.8,reviews:764,img:"images/svc-shoes.jpg",desc:"Sneakers, running shoes and canvas shoes deep-cleaned inside and out, deodorised and returned with fresh laces fitted.",includes:["Inside-out deep clean","Sole & midsole scrub","Deodorising treatment","Laces washed & refitted"]},
{id:"wedding-wear",name:"Wedding & Occasion Wear",cat:"Special Care",price:1500,unit:"per outfit",turn:"5 days",rating:5.0,reviews:296,img:"images/svc-wedding.jpg",desc:"Bridal lehengas, sherwanis, gowns and heavily worked occasion outfits cleaned by our senior specialists and preserved in a keepsake box.",includes:["Senior specialist only","Bead & stone inspection","Hand-finished press","Keepsake preservation box","Photo report before & after"]},
{id:"leather-jacket",name:"Leather & Denim Care",cat:"Special Care",price:900,unit:"per piece",turn:"5 days",rating:4.7,reviews:241,img:"images/svc-leather.jpg",desc:"Leather jackets conditioned and cleaned by hand; premium denim washed inside-out to protect the wash and stitching.",includes:["Hand cleaning & conditioning","Colour restoration touch-up","Denim inside-out wash","Breathable storage bag"]},
{id:"baby-clothes",name:"Baby & Kids Clothes",cat:"Wash & Fold",price:120,unit:"per kg",kg:true,turn:"48 hours",rating:5.0,reviews:593,img:"images/svc-baby.jpg",desc:"Baby clothes washed separately in fragrance-free, hypoallergenic detergent with an extra rinse — soft, safe and ready to wear.",includes:["Hypoallergenic detergent","Extra rinse cycle","Washed separately, always","Gentle fold by size"]},
{id:"towels-linens",name:"Towels & Household Linens",cat:"Home & Bedding",price:110,unit:"per kg",kg:true,turn:"48 hours",rating:4.8,reviews:655,img:"images/svc-towels.jpg",desc:"Towels, bed linen and table linen washed hot, sanitised and folded crisp — hotel freshness for your home.",includes:["Hot sanitising wash","Whites brightened safely","Crisp fold","Per-kg simple pricing"]},
{id:"bedding-set",name:"Bedding Set Wash & Press",cat:"Home & Bedding",price:450,unit:"per set",turn:"72 hours",rating:4.8,reviews:471,img:"images/svc-bedding.jpg",desc:"Full bedding set — sheet, pillow covers and duvet cover — washed, steam-pressed and folded as one ready-to-use bundle.",includes:["Sheet + covers + duvet cover","Steam press finish","Bundle fold","Stain pre-treatment"]},
{id:"stain-treatment",name:"Stain Treatment",cat:"Special Care",price:150,unit:"per item",turn:"With your order",rating:4.7,reviews:918,img:"images/svc-stain.jpg",desc:"Tea, turmeric, ink, oil or collar grime — tell us the stain and our specialists pre-treat it before the main wash. Priced per item.",includes:["Stain-type specific treatment","Pre-soak before main wash","Honest advice if a stain is set","Works with any wash service"]},
{id:"sweater-woolen",name:"Sweater & Woolen Dry Clean",cat:"Dry Clean",price:350,unit:"per piece",turn:"72 hours",rating:4.8,reviews:433,img:"images/svc-sweater.jpg",desc:"Sweaters, cardigans and woolens dry cleaned, de-pilled and folded flat so they keep their shape all winter.",includes:["Wool-safe dry clean","De-pilling included","Flat fold, no stretching","Moth-repellent storage bag"]},
{id:"corporate-hotel",name:"Corporate, Hotel & Restaurant",cat:"Wash & Fold",price:75,unit:"per kg",kg:true,turn:"Scheduled",rating:4.9,reviews:187,img:"images/svc-corporate.jpg",desc:"Scheduled bulk laundry for hotels, restaurants, clinics, gyms and offices — weighed, tagged and invoiced monthly with a dedicated account manager.",includes:["Scheduled pickup routes","Weighed & tagged loads","Monthly invoicing","Dedicated account manager","Emergency same-day option"]},
];

const TEAM=[
{id:"farhana",name:"Farhana Akter",role:"Saree & Delicates Specialist",exp:8,orders:4200,rating:5.0,reviews:486,area:"Dhanmondi & Mohammadpur",img:"images/team-2.jpg",skills:["Silk & jamdani sarees","Zari protection","Wedding wear"]},
{id:"rahim",name:"Rahim Uddin",role:"Head of Wash Operations",exp:11,orders:9800,rating:4.9,reviews:612,area:"Mirpur & Pallabi",img:"images/team-4.jpg",skills:["Colour sorting","Bulk loads","Quality checks"]},
{id:"nasrin",name:"Nasrin Sultana",role:"Dry Cleaning Specialist",exp:7,orders:3600,rating:4.9,reviews:401,area:"Uttara & Airport",img:"images/team-3.jpg",skills:["Suits & blazers","Leather care","Stain treatment"]},
{id:"sumon",name:"Sumon Das",role:"Pressing & Finishing Lead",exp:9,orders:5400,rating:4.9,reviews:377,area:"Tejgaon & Farmgate",img:"images/team-1.jpg",skills:["Steam press","Shirt finishing","Curtains"]},
{id:"priya",name:"Priya Rani",role:"Baby & Delicates Specialist",exp:5,orders:2100,rating:5.0,reviews:298,area:"Banani & Gulshan",img:"images/team-10.jpg",skills:["Baby clothes","Hypoallergenic wash","Woolens"]},
{id:"tanvir",name:"Tanvir Hasan",role:"Pickup & Delivery Coordinator",exp:6,orders:7300,rating:4.8,reviews:455,area:"Bashundhara & Badda",img:"images/team-9.jpg",skills:["Route planning","Express orders","Customer care"]},
{id:"imran",name:"Imran Hossain",role:"Shoe Care Specialist",exp:6,orders:1900,rating:4.8,reviews:264,area:"Motijheel & Wari",img:"images/team-5.jpg",skills:["Sneaker restoration","Leather shoes","Deodorising"]},
{id:"shakil",name:"Shakil Ahmed",role:"Home Textiles Specialist",exp:8,orders:3100,rating:4.9,reviews:331,area:"Rampura & Khilgaon",img:"images/team-6.jpg",skills:["Duvets & blankets","Curtains","Bedding sets"]},
{id:"arif",name:"Arif Chowdhury",role:"Corporate Accounts Manager",exp:10,orders:2600,rating:4.9,reviews:203,area:"Gulshan & Banani",img:"images/team-7.jpg",skills:["Hotel & restaurant","Monthly billing","Bulk scheduling"]},
{id:"tania",name:"Tania Rahman",role:"Quality & Care Manager",exp:9,orders:4800,rating:5.0,reviews:519,area:"All Dhaka",img:"images/team-8.jpg",skills:["Final inspection","Damage claims","Care labelling"]},
];

const AREAS=[["Uttara","North Dhaka","8am–10pm",0],["Mirpur","North Dhaka","8am–10pm",0],["Pallabi","North Dhaka","8am–9pm",0],["Dhanmondi","Central Dhaka","7am–11pm",0],["Mohammadpur","Central Dhaka","7am–11pm",0],["Gulshan","East Dhaka","7am–11pm",0],["Banani","East Dhaka","7am–11pm",0],["Baridhara","East Dhaka","8am–10pm",0],["Bashundhara R/A","East Dhaka","8am–10pm",0],["Badda","East Dhaka","8am–10pm",0],["Rampura","East Dhaka","8am–10pm",0],["Khilgaon","East Dhaka","8am–9pm",0],["Motijheel","South Dhaka","8am–9pm",0],["Wari","South Dhaka","8am–9pm",0],["Jatrabari","South Dhaka","9am–8pm",50],["Lalbagh","Old Dhaka","9am–8pm",50],["Hazaribagh","Old Dhaka","8am–9pm",0],["Tejgaon","Central Dhaka","7am–11pm",0],["Farmgate","Central Dhaka","7am–11pm",0],["Keraniganj","Greater Dhaka","10am–6pm",100]].map(a=>({name:a[0],zone:a[1],hours:a[2],fee:a[3]}));

const ADDONS=[
{id:"stain",name:"Stain treatment (up to 3 items)",price:150,desc:"Tea, turmeric, ink or oil — pre-treated before the main wash."},
{id:"starch",name:"Starch finish",price:80,desc:"Crisp starch on shirts and panjabis, light or firm."},
{id:"scent",name:"Signature fresh scent",price:60,desc:"Our light aqua-fresh fragrance, gentle on skin."},
{id:"hangers",name:"Hanger pack (10 hangers)",price:120,desc:"Keep the hangers your clothes return on."},
{id:"antibacterial",name:"Antibacterial rinse",price:90,desc:"Extra sanitising rinse for gym, baby and illness laundry."},
{id:"fold-premium",name:"Premium fold & tissue wrap",price:100,desc:"Boutique folding with tissue layers for delicate items."},
];
const PROMOS={WASHNEST20:{pct:20,label:"20% off your order"},FIRSTWASH:{pct:15,label:"15% off your first order"},EIDFRESH:{pct:25,label:"25% Eid freshness off"}};
const SLOTS=["7:00–9:00 AM","9:00–11:00 AM","11:00 AM–1:00 PM","1:00–3:00 PM","3:00–5:00 PM","5:00–7:00 PM","7:00–9:00 PM"];
const STAGES=[["Picked up","Our rider collects your bag and confirms the count with you."],["Washing","Sorted by colour and fabric, washed with premium detergent."],["Ironing & finishing","Steam-ironed, folded or hung, and quality-checked piece by piece."],["Out for delivery","On the rider's route to your door — keep your phone nearby."],["Delivered","Fresh, folded and back home. Rate your order from your dashboard."]];

const REVIEWS=[
{name:"Sharmin Akter",area:"Mirpur",stars:5,text:"Wash & fold at ৳90 a kilo and my clothes came back folded better than I fold them myself. Pickup was at 9, delivery next evening, exactly when the app said."},
{name:"Engr. Mahmudul Hasan",area:"Dhanmondi",stars:5,text:"They dry cleaned my wedding suit and my wife's jamdani saree. Both returned in covers with a photo report. The zari border looked brand new."},
{name:"Tania Rahman",area:"Uttara",stars:5,text:"As a new mother, the baby-clothes wash sold me — fragrance-free, separate load, extra rinse. I can smell that it's clean without any perfume."},
{name:"Ariful Islam",area:"Farmgate",stars:4,text:"Express wash saved me before a job interview. Booked at 10am, shirts back by 7pm. Express costs more, but they state it plainly before you book."},
{name:"Begum Rokeya Sultana",area:"Wari",stars:5,text:"The rider is polite, counts everything in front of me, and the dashboard shows where my order is. No more guessing when the dhopa will come."},
{name:"Kazi Nabil Ahmed",area:"Bashundhara",stars:5,text:"Our restaurant sends 60kg of linens a week. Weighed, tagged, monthly invoice — and in eight months not one load has gone missing."},
];
const FAQS=[
["How much does laundry cost at WashNest?","Wash & fold is ৳90 per kg, express wash & fold ৳150 per kg, shirt wash & iron ৳70 per piece and dry cleaning from ৳350. The full price list is on the Services page, grouped by category. Minimum order is ৳300; pickup and delivery are free on orders of ৳500 or more, otherwise a flat ৳60 pickup fee applies."],
["How fast will I get my clothes back?","Regular wash & fold returns in 48 hours, steam press in 24 hours, dry cleaning in 72 hours. Express turnaround adds 50% to the service total and returns wash & fold the same day when you book pickup before 11am. Your exact delivery slot is chosen during booking."],
["Which areas do you cover?","We pick up across 20 Dhaka neighbourhoods from Uttara to Jatrabari, 7am to 11pm in central areas. Check your area on the Areas page — if we are not there yet, join the waitlist and we will message you when your route opens."],
["What if something is damaged or lost?","Every item is counted and photographed at pickup. If we damage or lose an item, we compensate up to 10 times the cleaning charge for that item, or its declared value if you told us at booking — whichever you chose. Report within 48 hours of delivery from your dashboard and claims are settled within 7 working days."],
["Can you remove old stains?","Most fresh stains come out with our stain treatment (৳150 per item). Set-in stains, especially turmeric and ink on white cotton, may lighten rather than disappear — we will tell you honestly at pickup before charging you."],
["Do you wash baby clothes separately?","Yes, always. Baby & kids laundry is washed as its own load in fragrance-free hypoallergenic detergent with an extra rinse, never mixed with adult clothes."],
["How do I pay?","bKash, Nagad, card, or cash on delivery. You choose at checkout; monthly plan members are billed once a month. No advance is needed for regular orders."],
["Can I reschedule or cancel a pickup?","Yes — free of charge any time before the rider is dispatched, from your dashboard. If the rider has already arrived and you need to cancel, the ৳60 pickup fee applies."],
];
const ARTICLES=[
{id:"laundry-price-guide-dhaka",title:"Dhaka Laundry Prices Explained: Per Kg vs Per Piece",cat:"Guides",read:"5 min read",date:"20 December 2026",img:"images/blog-price.jpg",intro:"Per kilo, per piece, express surcharges, minimums — here is how laundry pricing actually works in Dhaka, and how to pay the right amount for your basket.",body:[["Per kg is for everyday clothes","Wash & fold by weight suits mixed everyday laundry: t-shirts, trousers, home clothes. At ৳90 per kg, a typical family basket of 5kg costs ৳450 — and clears the free-pickup threshold. Weigh your basket once at home and you will always know your bill before we arrive."],["Per piece is for items that need individual care","Shirts, panjabis, sarees and suits are priced per piece because each one is handled, pressed and finished individually. A shirt at ৳70 wash & iron is cheaper than sending it by weight inside a mixed load if you only have a few — and it returns on a hanger."],["The three numbers to check before booking","Minimum order (ours is ৳300), pickup fee (free above ৳500, otherwise ৳60) and the express surcharge (50% for express turnaround). Any laundry that states these three plainly before you book is one you can trust with your clothes."],["A simple rule of thumb","Under 3kg of mixed clothes: combine with towels or linens to reach the minimum. Mostly office wear: per-piece wash & iron. Anything with zari, embroidery or structure: dry clean, priced per piece, always."]]},
{id:"stain-removal-guide",title:"Turmeric, Tea and Ink: A Stain Guide for Bangladeshi Kitchens",cat:"Care Tips",read:"6 min read",date:"13 December 2026",img:"images/blog-stain.jpg",intro:"The stains of a Bangladeshi home are specific — halud, cha, mustard oil. Here is what works, what makes it worse, and when to hand it to a specialist.",body:[["Turmeric (halud)","Turmeric is a dye, not just a stain. Blot, never rub, and keep it out of hot water — heat sets it. Sunlight genuinely helps fade turmeric on white cotton after washing. Our stain treatment uses an oxygen-based soak that lifts most fresh halud marks."],["Tea and coffee","Rinse from the back of the fabric with cold water immediately. For dried tea stains, a glycerine soak before washing works wonders. Milk tea stains carry fat as well as colour, so they need both a degreaser and a colour lifter."],["Mustard oil and curry oil","Oil stains respond to dishwashing liquid worked in gently before the wash, or talcum powder left overnight on silk. Never iron an oil stain — the heat cooks it into the fibre permanently."],["Ink and pen marks","Ballpoint ink dissolves in alcohol-based hand sanitiser dabbed from the back. Gel pen ink is water-based and usually washes out. Marker is the hardest — bring it to us before you wash it, because a home wash can set it forever."],["The golden rule","Whatever the stain, do not put the garment in a hot wash or tumble dryer until the stain is out. Heat is what turns a removable stain into a permanent one."]]},
{id:"saree-care-guide",title:"How to Care for Silk and Jamdani Sarees Between Wears",cat:"Fabric Care",read:"5 min read",date:"6 December 2026",img:"images/blog-saree.jpg",intro:"A good saree should last decades. Storage, folding and cleaning habits make the difference between an heirloom and a faded memory.",body:[["Air, don't wash, after every wear","After wearing, hang your saree in shade for a few hours to release moisture and perfume. Most sarees need dry cleaning only after 3–4 wears, or immediately if food or sweat reached the fabric."],["Fold with tissue, refold every few months","Store folded with acid-free tissue between layers, especially where zari touches silk. Refold along different lines every 3–4 months so creases never become permanent cracks in the border."],["Keep zari away from perfume and moisture","Spray perfume before draping, never on the saree. Store in a breathable cotton cover — plastic traps Dhaka's humidity against the zari and invites tarnish and fungus."],["When to dry clean","Silk, jamdani and heavily worked sarees should always be dry cleaned, never home-washed. Cotton sarees can be hand-washed cold with mild detergent, dried in shade, and steam-pressed — or sent to us for a ৳90 steam press."]]},
{id:"monthly-plan-worth-it",title:"Is a Monthly Laundry Plan Worth It? We Did the Maths",cat:"Guides",read:"4 min read",date:"29 November 2026",img:"images/blog-plan.jpg",intro:"For a family of four, a monthly plan can cut laundry costs by a quarter. For a single professional, pay-as-you-go may win. Here is the honest breakdown.",body:[["The family-of-four maths","A family of four generates roughly 40kg of laundry a month. Pay-as-you-go wash & fold at ৳90/kg is ৳3,600. Our Family Nest plan covers 45kg for ৳3,199 with free pickups — a saving of about ৳400, plus no per-order minimums to think about."],["The single professional","One person living alone typically washes 12–15kg a month, much of it shirts. The Solo Nest plan (15kg, ৳1,299) roughly matches pay-as-you-go, but adds two free express turnarounds — worth it if your schedule is unpredictable."],["Where plans really pay off","Plans shine when laundry is regular and predictable: families, hostels, gyms, clinics. If your laundry comes in bursts — Eid, guests, travel — pay-as-you-go with a promo code is usually cheaper."],["Try the calculator","Our Plans page calculator lets you enter your monthly kilos, pickup frequency and express share, then recommends the cheapest option — including telling you when no plan beats paying per order."]]},
];

/* ---------- helpers & storage ---------- */
const $=(s,el=document)=>el.querySelector(s),$$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const taka=n=>"৳"+Math.round(Number(n)).toLocaleString("en-IN");
const store={get(k,d){try{const v=localStorage.getItem("washnest_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("washnest_"+k,JSON.stringify(v))}catch(e){}}};
function toast(msg,isErr){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t)}t.className="toast"+(isErr?" err":"");t.textContent=msg;requestAnimationFrame(()=>t.classList.add("show"));clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400)}
async function hashPw(salt,pw){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));return[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
const users=()=>store.get("users",[]),saveUsers=u=>store.set("users",u);
const session=()=>store.get("session",null);
const currentUser=()=>{const s=session();return s?users().find(u=>u.email===s.email)||null:null};
const bag=()=>store.get("bag",{}),saveBag=b=>store.set("bag",b);
const bagCount=()=>Object.keys(bag()).length;
const svcById=id=>SERVICES.find(s=>s.id===id);
function bagSubtotal(b){b=b||bag();return Object.entries(b).reduce((t,[id,q])=>{const s=svcById(id);return s?t+s.price*q:t},0)}
function addToBag(id,qty){const s=svcById(id);if(!s)return;const b=bag();const step=s.kg?0.5:1;b[id]=Math.round(((b[id]||0)+(qty??(s.kg?2:1)))*2)/2;saveBag(b);updateBagBadge();toast(s.name+" added to your laundry bag");renderDrawer()}
function setBagQty(id,q){const b=bag();if(q<=0)delete b[id];else b[id]=Math.round(q*2)/2;saveBag(b);updateBagBadge();renderDrawer();if(document.body.dataset.page==="booking")renderPage();if(document.body.dataset.page==="checkout")renderPage()}
const favs=()=>store.get("favs",[]),favTeam=()=>store.get("favTeam",[]);
function toggleFav(id){let f=favs();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];store.set("favs",f);renderPage()}
function toggleFavTeam(id){let f=favTeam();f=f.includes(id)?f.filter(x=>x!==id):[...f,id];store.set("favTeam",f);renderPage()}
const stars=n=>"★★★★★".slice(0,n)+"☆☆☆☆☆".slice(0,5-n);
const fmtQty=(s,q)=>s.kg?q+" kg":q+" ×";
function fieldErr(id,msg){const e=$("#err-"+id),i=$("#"+id);if(e){e.textContent=msg||"";e.classList.toggle("show",!!msg)}if(i)i.classList.toggle("invalid",!!msg);return!msg}
const validEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const validPhone=p=>/^(\+?880|0)1[3-9]\d{8}$/.test(String(p).replace(/[\s-]/g,""));
function todayPlus(d){const t=new Date();t.setDate(t.getDate()+d);return t.toISOString().slice(0,10)}
function niceDate(iso){if(!iso)return"—";const d=new Date(iso+"T00:00:00");return d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}

/* ---------- layout ---------- */
function headerHTML(){const u=currentUser();return `<header class="site"><div class="wrap nav">
<a class="logo" href="index.html"><span class="bub"></span><span>WashNest<small>Laundry &amp; Dry Cleaning · Dhaka</small></span></a>
<nav class="links"><a href="services.html">Services &amp; Prices</a><a href="plans.html">Monthly Plans</a><a href="areas.html">Areas</a><a href="team.html">Care Specialists</a><a href="blog.html">Blog</a><a href="about.html">About</a><a href="contact.html">Contact</a></nav>
<div class="nav-actions">
<a class="icon-btn" href="${PHONE_LINK}" title="Call WashNest">☎ ${PHONE}</a>
<button class="icon-btn" data-act="theme" title="Toggle dark / light theme">${document.documentElement.getAttribute("data-theme")==="dark"?"☀ Light":"🌙 Dark"}</button>
<button class="icon-btn" data-act="open-bag">🧺 Bag<span class="badge" id="bag-badge">${bagCount()}</span></button>
${u?`<a class="btn small" href="dashboard.html">Hi, ${esc(u.name.split(" ")[0])}</a><button class="icon-btn" data-act="logout">Log out</button>`:`<a class="icon-btn" href="login.html">Log in</a><a class="btn small" href="signup.html">Sign up</a>`}
</div></div></header>`}
function footerHTML(){return `<footer class="site"><div class="wrap"><div class="foot-grid">
<div><h3>WashNest</h3><p>Dhaka's door-to-door laundry and dry cleaning. Per-kg wash &amp; fold from ৳90, free pickup on orders ৳500+, express same-day available.</p><p>☎ <a href="${PHONE_LINK}">${PHONE}</a><br>✉ <a href="mailto:${EMAIL}">${EMAIL}</a><br>House 12, Road 5, Dhanmondi, Dhaka 1205</p></div>
<div><h3>Services</h3><ul><li><a href="services.html">All services &amp; prices</a></li><li><a href="service.html?id=wash-fold">Wash &amp; Fold</a></li><li><a href="service.html?id=dry-clean-saree">Saree Dry Clean</a></li><li><a href="service.html?id=express-wash-fold">Express Laundry</a></li><li><a href="plans.html">Monthly plans</a></li></ul></div>
<div><h3>Company</h3><ul><li><a href="about.html">About WashNest</a></li><li><a href="team.html">Care specialists</a></li><li><a href="areas.html">Pickup areas</a></li><li><a href="blog.html">Laundry blog</a></li><li><a href="faq.html">FAQ &amp; care policy</a></li></ul></div>
<div><h3>Your account</h3><ul><li><a href="booking.html">Book a pickup</a></li><li><a href="dashboard.html">My orders &amp; tracking</a></li><li><a href="login.html">Log in</a></li><li><a href="signup.html">Create account</a></li><li><a href="contact.html">Contact us</a></li></ul></div>
</div><p style="margin-top:34px;opacity:.8">© 2026 WashNest Laundry Ltd. Minimum order ৳300 · Pickup free on orders ৳500+ (otherwise ৳60) · Express turnaround +50%.</p></div></footer>
<div class="drawer" id="bag-drawer"><div class="shade" data-act="close-bag"></div><div class="sheet" id="bag-sheet"></div></div>`}
function updateBagBadge(){const b=$("#bag-badge");if(b)b.textContent=bagCount()}
function renderDrawer(){const sheet=$("#bag-sheet");if(!sheet)return;const b=bag(),ids=Object.keys(b),sub=bagSubtotal(b);
sheet.innerHTML=`<div class="row"><h2 style="margin:0">🧺 Your laundry bag</h2><span class="spacer"></span><button class="icon-btn" data-act="close-bag">✕ Close</button></div>
${ids.length?ids.map(id=>{const s=svcById(id),q=b[id],step=s.kg?0.5:1;return `<div class="bag-line"><img src="${s.img}" alt="${esc(s.name)}"><div style="flex:1"><b>${esc(s.name)}</b><div class="meta">${taka(s.price)} ${s.unit}</div>
<div class="stepper" style="margin-top:6px"><button data-act="bag-dec" data-id="${id}">−</button><b>${fmtQty(s,q)}</b><button data-act="bag-inc" data-id="${id}">+</button></div></div>
<div style="text-align:right"><b>${taka(s.price*q)}</b><br><button class="icon-btn" style="padding:4px 10px;margin-top:6px" data-act="bag-remove" data-id="${id}">Remove</button></div></div>`}).join(""):`<div class="empty"><p style="font-size:2.4rem;margin:0">🧺</p><p>Your bag is empty. Add wash &amp; fold by the kilo or dry cleaning by the piece.</p><a class="btn" href="services.html">Browse services &amp; prices</a></div>`}
${ids.length?`<div style="margin-top:18px"><div class="summary-line"><span>Services subtotal</span><b>${taka(sub)}</b></div>
<div class="summary-line"><span>Pickup &amp; delivery</span><b>${sub>=FREE_PICKUP_FROM?"FREE":taka(PICKUP_FEE)+" (free from "+taka(FREE_PICKUP_FROM)+")"}</b></div>
<div class="summary-line total"><span>Estimated total</span><span>${taka(sub+(sub>=FREE_PICKUP_FROM?0:PICKUP_FEE))}</span></div>
${sub<MIN_ORDER?`<p class="notice">Minimum order is ${taka(MIN_ORDER)} — add ${taka(MIN_ORDER-sub)} more to book a pickup.</p>`:""}
<a class="btn" style="width:100%;margin-top:14px" href="booking.html">Book pickup →</a>
<button class="btn ghost" style="width:100%;margin-top:10px" data-act="bag-clear">Clear bag</button></div>`:""}`}

function serviceCard(s,list){const f=favs().includes(s.id);return `<article class="card"><img class="ph" src="${s.img}" alt="${esc(s.name)}"><div class="body">
<div class="row"><span class="chip">${esc(s.cat)}</span><span class="spacer"></span><button class="fav-btn ${f?"on":""}" data-act="fav" data-id="${s.id}" title="Save to favourites">${f?"♥":"♡"}</button></div>
<h3><a href="service.html?id=${s.id}" style="color:inherit">${esc(s.name)}</a></h3>
<p>${esc(s.desc)}</p>
<div class="meta"><span class="stars">${stars(Math.round(s.rating))}</span> ${s.rating} (${s.reviews.toLocaleString()} reviews) · ⏱ ${esc(s.turn)}</div>
<div class="row" style="margin-top:auto"><span class="price">${taka(s.price)} <small>${s.unit}</small></span><span class="spacer"></span>
<button class="btn small aqua" data-act="add-bag" data-id="${s.id}">Add to bag</button>
<a class="btn small ghost" href="service.html?id=${s.id}">Details</a></div></div></article>`}
function reviewCard(r){return `<article class="card review"><div class="body"><div class="stars">${stars(r.stars)}</div><p>“${esc(r.text)}”</p><div style="margin-top:auto"><b>${esc(r.name)}</b><div class="meta">${esc(r.area)}, Dhaka</div></div></div></article>`}
function timelineHTML(order){const stage=order.status==="cancelled"?-1:(order.stage??0);
if(order.status==="cancelled")return `<p class="notice">This order was cancelled. Book a new pickup any time.</p>`;
return `<div class="timeline">${STAGES.map((s,i)=>`<div class="tl ${i<stage?"done":i===stage?"now":""}"><span class="dot">${i<stage?"✓":i+1}</span><div><b>${s[0]}${i===stage?" — current stage":""}</b><span>${s[1]}</span></div></div>`).join("")}</div>
<p class="meta">Pickup: ${niceDate(order.pickupDate)}, ${esc(order.pickupSlot)} · Delivery: ${niceDate(order.deliveryDate)}, ${esc(order.deliverySlot)} · ${order.turnaround==="express"?"Express turnaround":"Regular turnaround"}</p>`}
function trackBoxHTML(){return `<div class="panel"><h3>Track your order</h3><p class="meta">Enter your order reference (for example WN-2026-1042) to see its live stage.</p>
<div class="row"><input id="track-ref" placeholder="WN-2026-0000" style="flex:1;min-width:170px"><button class="btn" data-act="track">Track</button></div>
<div id="track-result" style="margin-top:14px"></div></div>`}
function doTrack(){const ref=($("#track-ref").value||"").trim().toUpperCase();const box=$("#track-result");
if(!ref){box.innerHTML=`<p class="notice">Please enter your order reference.</p>`;return}
const o=store.get("orders",[]).find(x=>x.ref.toUpperCase()===ref);
if(!o){box.innerHTML=`<p class="notice">No order found with reference <b>${esc(ref)}</b> on this device. Check the reference on your confirmation, or call <a href="${PHONE_LINK}">${PHONE}</a>.</p>`;return}
box.innerHTML=`<h4 style="margin:0 0 4px">Order ${esc(o.ref)} · ${taka(o.total)}</h4>${timelineHTML(o)}`}

/* ---------- pages ---------- */
const Pages={};
Pages.index=function(){const featured=["wash-fold","dry-clean-saree","express-wash-fold","shirt-wash-iron","duvet-blanket","shoe-cleaning"].map(svcById);
return `<section class="hero"><div class="bubbles"><i style="width:54px;height:54px;left:6%;top:18%"></i><i style="width:30px;height:30px;left:44%;top:12%;animation-delay:1.2s"></i><i style="width:70px;height:70px;right:8%;bottom:16%;animation-delay:.6s"></i><i style="width:22px;height:22px;left:20%;bottom:12%;animation-delay:2s"></i></div>
<div class="wrap"><div class="hero-grid"><div>
<span class="eyebrow">🫧 Pickup today · Back in 48 hours</span>
<h1>Dhaka's laundry, <span class="hl">picked up &amp; returned</span> fresh as a bubble.</h1>
<p class="lead">Wash &amp; fold by the kilo, dry cleaning by the piece, steam press by tomorrow. We collect from your door in 20 Dhaka neighbourhoods, wash everything separately by colour and fabric, and bring it back folded, hung and sealed.</p>
<div class="row" style="margin-top:22px"><a class="btn" href="booking.html">Book a pickup</a><a class="btn ghost" href="services.html">See prices</a></div>
<p class="meta" style="margin-top:14px">★ 4.9 from 18,400+ orders · Minimum order ৳300 · Pickup FREE on orders ৳500+</p></div>
<div class="hero-img"><img src="images/hero.jpg" alt="WashNest care specialist folding laundry in front of washing machines"></div></div>
<div class="price-strip">
<div class="ps"><span>Wash &amp; Fold</span><b>৳90 <small style="font-size:.8rem">/ kg</small></b><span>48-hour return</span></div>
<div class="ps"><span>Shirt Wash &amp; Iron</span><b>৳70 <small style="font-size:.8rem">/ piece</small></b><span>On hanger or folded</span></div>
<div class="ps"><span>Saree Dry Clean</span><b>৳450 <small style="font-size:.8rem">/ piece</small></b><span>Silk &amp; jamdani specialists</span></div>
<div class="ps"><span>Express Same-Day</span><b>৳150 <small style="font-size:.8rem">/ kg</small></b><span>Book pickup by 11am</span></div>
</div></div></section>
<section><div class="wrap"><div class="section-head"><h2>How WashNest works</h2><p>Four steps, no dhopa-hunting, no guessing when your clothes come back.</p></div>
<div class="how">
<div class="card"><span class="num">1</span><h3>Fill your bag</h3><p>Add services by kilo or piece and pick a pickup slot that suits your day.</p></div>
<div class="card"><span class="num">2</span><h3>We collect &amp; count</h3><p>Our rider counts and photographs every item at your door.</p></div>
<div class="card"><span class="num">3</span><h3>Wash, press, check</h3><p>Colour-sorted washing, steam finishing and a piece-by-piece quality check.</p></div>
<div class="card"><span class="num">4</span><h3>Back to your door</h3><p>Delivered in your chosen slot, sealed and fresh. Pay by bKash, Nagad, card or cash.</p></div>
</div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="section-head"><h2>Most-loved services</h2><p>Transparent prices, stated before you book — including the minimum order and express surcharge.</p></div>
<div class="grid">${featured.map(s=>serviceCard(s)).join("")}</div>
<p style="text-align:center;margin-top:26px"><a class="btn" href="services.html">All 20 services &amp; full price list →</a></p></div></section>
<section style="padding-top:0"><div class="wrap"><div class="grid4">
<div class="stat"><b>18,400+</b><span>Orders delivered</span></div><div class="stat"><b>4.9 ★</b><span>Average rating</span></div>
<div class="stat"><b>20</b><span>Dhaka neighbourhoods</span></div><div class="stat"><b>48 hrs</b><span>Regular turnaround</span></div></div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="split"><div>
<div class="section-head"><h2>Our care &amp; damage promise</h2><p>Every item is counted and photographed at pickup. If we ever damage or lose something, we compensate up to <b>10× the cleaning charge</b> for that item — or its declared value if you tell us at booking. Report within 48 hours of delivery; claims settle within 7 working days.</p></div>
<div class="row"><a class="btn ghost" href="faq.html">Read the full care policy</a><a class="btn ghost" href="team.html">Meet the specialists</a></div></div>
${trackBoxHTML()}</div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="section-head"><h2>What Dhaka says</h2></div>
<div class="grid">${REVIEWS.slice(0,3).map(reviewCard).join("")}</div></div></section>`};

let svcState={q:"",cat:"All",sort:"popular",view:"grid",favOnly:false};
Pages.services=function(){const cats=["All",...new Set(SERVICES.map(s=>s.cat))];
let list=SERVICES.filter(s=>(svcState.cat==="All"||s.cat===svcState.cat)&&(!svcState.favOnly||favs().includes(s.id))&&(s.name+" "+s.cat+" "+s.desc).toLowerCase().includes(svcState.q.toLowerCase()));
if(svcState.sort==="price-low")list.sort((a,b)=>a.price-b.price);else if(svcState.sort==="price-high")list.sort((a,b)=>b.price-a.price);
else if(svcState.sort==="rating")list.sort((a,b)=>b.rating-a.rating);else list.sort((a,b)=>b.reviews-a.reviews);
const grouped=cats.slice(1).map(c=>`<h3 style="margin:26px 0 10px">${c}</h3><table><tr><th>Service</th><th>Price</th><th>Turnaround</th><th></th></tr>${SERVICES.filter(s=>s.cat===c).map(s=>`<tr><td><a href="service.html?id=${s.id}">${esc(s.name)}</a></td><td><b>${taka(s.price)}</b> ${s.unit}</td><td>${esc(s.turn)}</td><td><button class="btn small aqua" data-act="add-bag" data-id="${s.id}">Add</button></td></tr>`).join("")}</table>`).join("");
return `<section><div class="wrap"><div class="section-head"><span class="eyebrow">Services &amp; prices</span><h2 style="margin-top:12px">Every price, up front</h2>
<p>Wash &amp; fold <b>৳90/kg</b> · Shirt wash &amp; iron <b>৳70/piece</b> · Dry clean from <b>৳350</b>. Minimum order <b>৳300</b>. Pickup &amp; delivery <b>free on orders ৳500+</b>, otherwise ৳60. Express turnaround adds <b>50%</b>.</p></div>
<div class="toolbar"><input type="search" id="svc-q" placeholder="Search services — saree, duvet, express…" value="${esc(svcState.q)}">
<select id="svc-cat">${cats.map(c=>`<option ${c===svcState.cat?"selected":""}>${c}</option>`).join("")}</select>
<select id="svc-sort"><option value="popular" ${svcState.sort==="popular"?"selected":""}>Most popular</option><option value="price-low" ${svcState.sort==="price-low"?"selected":""}>Price: low to high</option><option value="price-high" ${svcState.sort==="price-high"?"selected":""}>Price: high to low</option><option value="rating" ${svcState.sort==="rating"?"selected":""}>Highest rated</option></select>
<button class="icon-btn" data-act="svc-view">${svcState.view==="grid"?"☰ List view":"▦ Grid view"}</button>
<button class="icon-btn" data-act="svc-fav">${svcState.favOnly?"♥ Favourites only":"♡ Favourites"}</button></div>
${list.length?`<div class="grid ${svcState.view==="list"?"list-view":""}">${list.map(s=>serviceCard(s)).join("")}</div>`:`<div class="empty panel"><h3>No services match</h3><p>Try a different search or category.</p><button class="btn" data-act="svc-reset">Reset filters</button></div>`}
<h2 style="margin-top:52px">Full price list by category</h2><p class="meta">Per-kg and per-piece prices side by side, so you can price your whole basket in ten seconds.</p>${grouped}
</div></section>`};

Pages.service=function(){const id=new URLSearchParams(location.search).get("id");const s=svcById(id);
if(!s)return `<section><div class="wrap empty panel"><h2>Service not found</h2><p>That service may have moved. Browse the full price list instead.</p><a class="btn" href="services.html">All services</a></div></section>`;
const related=SERVICES.filter(x=>x.cat===s.cat&&x.id!==s.id).slice(0,3);const f=favs().includes(s.id);
const revs=REVIEWS.filter((r,i)=>i%2===0).slice(0,3);
return `<section><div class="wrap"><p class="meta"><a href="services.html">Services</a> › ${esc(s.cat)} › ${esc(s.name)}</p>
<div class="split"><div><div class="hero-img small"><img src="${s.img}" alt="${esc(s.name)}"></div>
<h2 style="margin-top:26px">What's included</h2><div class="panel"><ul style="margin:0;padding-left:20px;display:grid;gap:9px">${s.includes.map(i=>`<li>${esc(i)}</li>`).join("")}</ul></div>
<h2 style="margin-top:34px">Care notes</h2><p style="color:var(--muted)">Every item is counted and photographed at pickup, checked against its care label, and inspected again before delivery. If we spot damage, loose buttons or a stain that needs special treatment, we message you before washing — never after. Damage cover up to 10× the cleaning charge is included on every order.</p>
<h2 style="margin-top:34px">Customer reviews</h2><div class="grid2">${revs.map(reviewCard).join("")}</div></div>
<aside class="panel" style="position:sticky;top:96px"><span class="chip">${esc(s.cat)}</span>
<h2 style="margin-top:12px">${esc(s.name)}</h2>
<div class="meta"><span class="stars">${stars(Math.round(s.rating))}</span> ${s.rating} · ${s.reviews.toLocaleString()} reviews</div>
<p style="color:var(--muted)">${esc(s.desc)}</p>
<div class="price" style="font-size:1.7rem">${taka(s.price)} <small>${s.unit}</small></div>
<p class="meta">⏱ Turnaround: ${esc(s.turn)}<br>🚚 Pickup free on orders ৳500+ (otherwise ৳60)<br>🧺 Minimum order ৳300 · Express +50%</p>
<label for="svc-qty">Quantity ${s.kg?"(kg)":""}</label>
<div class="stepper"><button data-act="qty-dec" data-kg="${s.kg?1:0}">−</button><b id="svc-qty">${s.kg?"2 kg":"1 ×"}</b><button data-act="qty-inc" data-kg="${s.kg?1:0}">+</button></div>
<p class="meta" id="svc-line-total" style="margin-top:10px">Line total: <b>${taka(s.price*(s.kg?2:1))}</b></p>
<button class="btn" style="width:100%" data-act="add-bag-qty" data-id="${s.id}">Add to laundry bag</button>
<button class="btn ghost" style="width:100%;margin-top:10px" data-act="fav" data-id="${s.id}">${f?"♥ Saved to favourites":"♡ Save to favourites"}</button>
<a class="btn aqua" style="width:100%;margin-top:10px" href="booking.html">Book a pickup</a></aside></div>
${related.length?`<h2 style="margin-top:52px">You may also need</h2><div class="grid">${related.map(x=>serviceCard(x)).join("")}</div>`:""}
</div></section>`};

/* ---------- booking & checkout ---------- */
function draft(){const u=currentUser();return Object.assign({step:1,pickupDate:todayPlus(1),pickupSlot:SLOTS[1],turnaround:"regular",deliverySlot:SLOTS[5],addons:[],name:u?u.name:"",phone:u?u.phone||"":"",area:"Dhanmondi",address:u?u.address||"":"",notes:"",specialist:""},store.get("draft",{}))}
function saveDraft(d){store.set("draft",d)}
function orderTotals(d,promoCode){const sub=bagSubtotal();const express=d.turnaround==="express"?Math.round(sub*EXPRESS_RATE):0;
const addons=d.addons.reduce((t,id)=>{const a=ADDONS.find(x=>x.id===id);return a?t+a.price:t},0);
const pickup=sub>=FREE_PICKUP_FROM?0:PICKUP_FEE;const beforePromo=sub+express+addons+pickup;
const promo=promoCode&&PROMOS[promoCode]?PROMOS[promoCode]:null;
const discount=promo?Math.round((sub+express)*promo.pct/100):0;
return{sub,express,addons,pickup,discount,total:beforePromo-discount,promo}}
function summaryHTML(d,promoCode){const t=orderTotals(d,promoCode);const b=bag();
return `<div class="panel"><h3>Order summary</h3>
${Object.entries(b).map(([id,q])=>{const s=svcById(id);return `<div class="summary-line"><span>${esc(s.name)} <span class="meta">(${fmtQty(s,q)})</span></span><b>${taka(s.price*q)}</b></div>`}).join("")||`<p class="meta">Your bag is empty.</p>`}
<div class="summary-line"><span>Services subtotal</span><b>${taka(t.sub)}</b></div>
${t.express?`<div class="summary-line"><span>Express turnaround (+50%)</span><b>${taka(t.express)}</b></div>`:""}
${t.addons?`<div class="summary-line"><span>Add-ons</span><b>${taka(t.addons)}</b></div>`:""}
<div class="summary-line"><span>Pickup &amp; delivery</span><b>${t.pickup?taka(t.pickup):"FREE"}</b></div>
${t.discount?`<div class="summary-line"><span>Promo ${esc(promoCode)}</span><b style="color:var(--ok)">−${taka(t.discount)}</b></div>`:""}
<div class="summary-line total"><span>Total</span><span>${taka(t.total)}</span></div>
<p class="meta">Minimum order ${taka(MIN_ORDER)} · Pickup free from ${taka(FREE_PICKUP_FROM)} · Pay by bKash, Nagad, card or cash on delivery.</p></div>`}

Pages.booking=function(){const d=draft();const teamId=new URLSearchParams(location.search).get("team");
if(teamId&&TEAM.find(t=>t.id===teamId)&&d.specialist!==teamId){d.specialist=teamId;saveDraft(d)}
const sub=bagSubtotal();const step=d.step||1;
const stepsHTML=`<div class="steps">${["1 · Pickup slot","2 · Delivery & speed","3 · Add-ons","4 · Your details"].map((s,i)=>`<div class="st ${step===i+1?"on":""}">${s}</div>`).join("")}</div>`;
let body="";
if(step===1)body=`<h3>When should we collect?</h3>
<div class="field"><label for="bk-date">Pickup date</label><input type="date" id="bk-date" min="${todayPlus(0)}" value="${d.pickupDate}"><div class="err" id="err-bk-date"></div></div>
<label>Pickup time slot</label><div class="slot-grid">${SLOTS.map(s=>`<button type="button" class="slot ${d.pickupSlot===s?"on":""}" data-act="bk-slot" data-v="${s}">${s}</button>`).join("")}</div>
<p class="meta" style="margin-top:14px">Riders collect 7 days a week. Same-day express needs pickup booked before 11am.</p>`;
else if(step===2)body=`<h3>How fast do you need it back?</h3>
<div style="display:grid;gap:12px">
<label class="check-card ${d.turnaround==="regular"?"on":""}"><input type="radio" name="turn" value="regular" ${d.turnaround==="regular"?"checked":""} data-act-change="bk-turn"><span><b>Regular — 48 hours</b><br><span class="meta">Wash &amp; fold back in 2 days, dry cleaning in 3. No surcharge.</span></span></label>
<label class="check-card ${d.turnaround==="express"?"on":""}"><input type="radio" name="turn" value="express" ${d.turnaround==="express"?"checked":""} data-act-change="bk-turn"><span><b>Express — same day / next morning (+50%)</b><br><span class="meta">Priority line. The 50% express surcharge is shown in your summary before you pay.</span></span></label></div>
<label style="margin-top:20px">Preferred delivery slot</label><div class="slot-grid">${SLOTS.map(s=>`<button type="button" class="slot ${d.deliverySlot===s?"on":""}" data-act="bk-dslot" data-v="${s}">${s}</button>`).join("")}</div>`;
else if(step===3)body=`<h3>Finishing touches</h3><div style="display:grid;gap:12px">
${ADDONS.map(a=>`<label class="check-card ${d.addons.includes(a.id)?"on":""}"><input type="checkbox" data-act-change="bk-addon" data-id="${a.id}" ${d.addons.includes(a.id)?"checked":""}><span style="flex:1"><b>${esc(a.name)}</b><br><span class="meta">${esc(a.desc)}</span></span><b>${taka(a.price)}</b></label>`).join("")}</div>`;
else body=`<h3>Where are we collecting from?</h3>
${d.specialist?`<p class="notice">Requested care specialist: <b>${esc(TEAM.find(t=>t.id===d.specialist).name)}</b> — we will assign them to your order where possible.</p>`:""}
<div class="grid2"><div class="field"><label for="bk-name">Full name</label><input id="bk-name" value="${esc(d.name)}" placeholder="Your name"><div class="err" id="err-bk-name"></div></div>
<div class="field"><label for="bk-phone">Mobile number</label><input id="bk-phone" value="${esc(d.phone)}" placeholder="01XXXXXXXXX"><div class="err" id="err-bk-phone"></div></div></div>
<div class="field"><label for="bk-area">Area</label><select id="bk-area">${AREAS.map(a=>`<option ${a.name===d.area?"selected":""}>${a.name}</option>`).join("")}</select></div>
<div class="field"><label for="bk-address">Full address</label><textarea id="bk-address" rows="2" placeholder="House, road, block, landmark">${esc(d.address)}</textarea><div class="err" id="err-bk-address"></div></div>
<div class="field"><label for="bk-notes">Notes for our team (optional)</label><textarea id="bk-notes" rows="2" placeholder="Stains to treat, items to hang not fold, gate instructions…">${esc(d.notes)}</textarea></div>`;
return `<section><div class="wrap"><div class="section-head"><span class="eyebrow">Book a pickup</span><h2 style="margin-top:12px">Schedule your laundry pickup</h2></div>
${sub<MIN_ORDER?`<div class="notice" style="margin-bottom:20px">Your bag is ${taka(sub)} — minimum order is ${taka(MIN_ORDER)}. <a href="services.html">Add more services</a> to continue. You can still choose your slots below.</div>`:""}
<div class="split"><div class="panel">${stepsHTML}${body}
<div class="row" style="margin-top:24px">${step>1?`<button class="btn ghost" data-act="bk-back">← Back</button>`:""}<span class="spacer"></span>
${step<4?`<button class="btn" data-act="bk-next">Continue →</button>`:`<button class="btn" data-act="bk-finish">Review &amp; checkout →</button>`}</div></div>
<div>${summaryHTML(d)}<div class="panel" style="margin-top:18px"><h3>Your bag</h3><p class="meta">${bagCount()} service(s) · ${taka(sub)}</p><button class="btn ghost small" data-act="open-bag">Edit bag quantities</button></div></div>
</div></div></section>`};

let checkoutState={promo:"",pay:"bkash",confirmed:null};
Pages.checkout=function(){const d=draft();const sub=bagSubtotal();
if(checkoutState.confirmed){const o=checkoutState.confirmed;return `<section><div class="wrap"><div class="panel" style="max-width:760px;margin:0 auto">
<p style="font-size:2.6rem;margin:0">🫧</p><h2>Order confirmed — ${esc(o.ref)}</h2>
<p>Thank you, ${esc(o.name.split(" ")[0])}. Our rider will collect from <b>${esc(o.area)}</b> on <b>${niceDate(o.pickupDate)}, ${esc(o.pickupSlot)}</b>. Keep your bag ready and your phone nearby.</p>
<div class="summary-line"><span>Total (${esc(o.paymentLabel)})</span><b>${taka(o.total)}</b></div>
${o.promo?`<div class="summary-line"><span>Promo applied</span><b>${esc(o.promo)}</b></div>`:""}
<h3 style="margin-top:22px">Track your order</h3>${timelineHTML(o)}
<div class="row" style="margin-top:18px"><a class="btn" href="dashboard.html">View in my dashboard</a><a class="btn ghost" href="services.html">Book another pickup</a></div>
</div></div></section>`}
if(sub<MIN_ORDER)return `<section><div class="wrap empty panel"><h2>Your bag is below the ${taka(MIN_ORDER)} minimum</h2><p>Current subtotal ${taka(sub)}. Add a little more laundry and checkout will open.</p><a class="btn" href="services.html">Browse services</a></div></section>`;
const t=orderTotals(d,checkoutState.promo);
const pays=[["bkash","bKash","Pay from your bKash wallet when we confirm your order."],["nagad","Nagad","Pay from your Nagad wallet when we confirm your order."],["card","Card","Pay by debit or credit card on delivery with our rider's POS."],["cash","Cash on delivery","Pay in cash when your fresh laundry arrives."]];
return `<section><div class="wrap"><div class="section-head"><span class="eyebrow">Checkout</span><h2 style="margin-top:12px">Review &amp; confirm</h2>
<p>Pickup <b>${niceDate(d.pickupDate)}, ${esc(d.pickupSlot)}</b> from <b>${esc(d.area)}</b> · ${d.turnaround==="express"?"Express turnaround (+50%)":"Regular turnaround"} · Delivery slot ${esc(d.deliverySlot)}.</p></div>
<div class="split"><div>
<div class="panel"><h3>Promo code</h3><div class="row"><input id="promo-input" placeholder="Try WASHNEST20" value="${esc(checkoutState.promo)}" style="flex:1;min-width:170px;text-transform:uppercase"><button class="btn aqua" data-act="apply-promo">Apply</button></div>
<div id="promo-msg" style="margin-top:10px">${checkoutState.promo&&t.promo?`<p class="notice">${esc(checkoutState.promo)} applied — ${esc(t.promo.label)}, saving ${taka(t.discount)}.</p>`:""}</div>
<p class="meta">Current codes: WASHNEST20 (20% off) · FIRSTWASH (15% off first order) · EIDFRESH (25% off).</p></div>
<div class="panel" style="margin-top:18px"><h3>Payment method</h3><div style="display:grid;gap:12px">
${pays.map(p=>`<label class="check-card ${checkoutState.pay===p[0]?"on":""}"><input type="radio" name="pay" value="${p[0]}" ${checkoutState.pay===p[0]?"checked":""} data-act-change="pay-method"><span><b>${p[1]}</b><br><span class="meta">${p[2]}</span></span></label>`).join("")}</div>
<p class="meta" style="margin-top:12px">No card numbers are collected here — card payment happens on the rider's POS at delivery.</p></div>
<div class="panel" style="margin-top:18px"><h3>Pickup details</h3>
<div class="summary-line"><span>Name</span><b>${esc(d.name)||"—"}</b></div>
<div class="summary-line"><span>Mobile</span><b>${esc(d.phone)||"—"}</b></div>
<div class="summary-line"><span>Address</span><b>${esc(d.address)}, ${esc(d.area)}</b></div>
${d.notes?`<div class="summary-line"><span>Notes</span><b>${esc(d.notes)}</b></div>`:""}
<a class="btn ghost small" href="booking.html" style="margin-top:14px">Edit booking details</a></div></div>
<div>${summaryHTML(d,checkoutState.promo)}
<button class="btn" style="width:100%;margin-top:18px" data-act="place-order">Place order · ${taka(t.total)}</button>
<p class="meta" style="text-align:center">Free reschedule or cancel before the rider is dispatched.</p></div>
</div></div></section>`};
function placeOrder(){const d=draft();const t=orderTotals(d,checkoutState.promo);const u=currentUser();
const orders=store.get("orders",[]);const ref="WN-2026-"+(1042+orders.length);
const payLabel={bkash:"bKash",nagad:"Nagad",card:"Card on delivery",cash:"Cash on delivery"}[checkoutState.pay];
const deliveryDays=d.turnaround==="express"?0:2;
const order={ref,items:Object.entries(bag()).map(([id,q])=>{const s=svcById(id);return{id,name:s.name,qty:q,unit:s.unit,price:s.price}}),
subtotal:t.sub,express:t.express,addons:t.addons,addonIds:d.addons,pickupFee:t.pickup,discount:t.discount,total:t.total,promo:checkoutState.promo||"",
payment:checkoutState.pay,paymentLabel:payLabel,pickupDate:d.pickupDate,pickupSlot:d.pickupSlot,deliveryDate:todayPlus((new Date(d.pickupDate)-new Date(todayPlus(0)))/86400000+deliveryDays),
deliverySlot:d.deliverySlot,turnaround:d.turnaround,name:d.name,phone:d.phone,area:d.area,address:d.address,notes:d.notes,specialist:d.specialist||"",
email:u?u.email:"",stage:0,status:"active",rating:0,review:"",createdAt:new Date().toISOString()};
orders.unshift(order);store.set("orders",orders);saveBag({});updateBagBadge();
const nd=draft();nd.step=1;nd.addons=[];saveDraft(nd);checkoutState.confirmed=order;checkoutState.promo="";
renderPage();window.scrollTo({top:0});toast("Order "+ref+" confirmed")}

/* ---------- plans ---------- */
const PLANS=[
{id:"solo",name:"Solo Nest",price:1299,kg:15,perks:["15 kg wash & fold / month","4 free pickups","2 free express turnarounds","Pause any month"],best:false},
{id:"family",name:"Family Nest",price:3199,kg:45,perks:["45 kg wash & fold / month","8 free pickups","Free stain treatment (6 items)","Priority slots, even at Eid","2 free express turnarounds"],best:true},
{id:"household",name:"Household Nest",price:5499,kg:85,perks:["85 kg wash & fold / month","Unlimited free pickups","Free dry cleaning (4 pieces)","Dedicated care specialist","Same-day express included"],best:false}];
let planCalc={kg:40,freq:2,express:10};
Pages.plans=function(){const payg=planCalc.kg*90+planCalc.kg*90*EXPRESS_RATE*(planCalc.express/100);
const rec=PLANS.map(p=>({p,cost:p.price+Math.max(0,planCalc.kg-p.kg)*90})).sort((a,b)=>a.cost-b.cost)[0];
const usePlan=rec.cost<payg;
return `<section><div class="wrap"><div class="section-head"><span class="eyebrow">Monthly plans</span><h2 style="margin-top:12px">Laundry on autopilot</h2>
<p>One monthly price, scheduled pickups, no per-order minimums. Pause or cancel any month from your dashboard.</p></div>
<div class="grid">${PLANS.map(p=>`<article class="card"><div class="body">${p.best?`<span class="chip">Most popular</span>`:""}
<h3>${p.name}</h3><div class="price" style="font-size:1.9rem">${taka(p.price)}<small> / month</small></div>
<p class="meta">${p.kg} kg included · then ৳90/kg · ${taka(Math.round(p.price/p.kg))}/kg effective</p>
<ul style="margin:6px 0;padding-left:19px;display:grid;gap:7px;color:var(--muted)">${p.perks.map(x=>`<li>${x}</li>`).join("")}</ul>
<button class="btn ${p.best?"":"ghost"}" style="margin-top:auto" data-act="subscribe" data-id="${p.id}">Start ${p.name}</button></div></article>`).join("")}</div>
<div class="split" style="margin-top:44px"><div class="panel"><h3>Which is cheaper for you?</h3>
<div class="field"><label>Laundry per month: <b id="calc-kg-label">${planCalc.kg} kg</b></label><input type="range" id="calc-kg" min="5" max="120" step="5" value="${planCalc.kg}"></div>
<div class="field"><label>Pickups per week</label><select id="calc-freq">${[1,2,3,4].map(n=>`<option value="${n}" ${planCalc.freq===n?"selected":""}>${n} pickup${n>1?"s":""} / week</option>`).join("")}</select></div>
<div class="field"><label>Share needing express: <b id="calc-exp-label">${planCalc.express}%</b></label><input type="range" id="calc-exp" min="0" max="100" step="10" value="${planCalc.express}"></div>
<p class="meta">Calculator uses wash &amp; fold at ৳90/kg and the 50% express surcharge. Dry cleaning is billed per piece on every plan.</p></div>
<div class="panel"><h3>Your estimate</h3>
<div class="summary-line"><span>Pay as you go</span><b>${taka(payg)} / month</b></div>
${PLANS.map(p=>`<div class="summary-line"><span>${p.name}${planCalc.kg>p.kg?" + extra kg":""}</span><b>${taka(p.price+Math.max(0,planCalc.kg-p.kg)*90)} / month</b></div>`).join("")}
<p class="notice" style="margin-top:14px">${usePlan?`<b>${rec.p.name}</b> saves you about <b>${taka(payg-rec.cost)}/month</b> at ${planCalc.kg} kg.`:`At ${planCalc.kg} kg/month, <b>pay-as-you-go is cheaper</b> than any plan. Book per order and use a promo code.`}</p>
${usePlan?`<button class="btn" style="width:100%" data-act="subscribe" data-id="${rec.p.id}">Start ${rec.p.name}</button>`:`<a class="btn" style="width:100%" href="booking.html">Book a pickup instead</a>`}
</div></div></div></section>`};

/* ---------- areas ---------- */
let areaState={q:"",checked:""};
Pages.areas=function(){const list=AREAS.filter(a=>(a.name+" "+a.zone).toLowerCase().includes(areaState.q.toLowerCase()));
const checked=AREAS.find(a=>a.name===areaState.checked);
return `<section><div class="wrap"><div class="section-head"><span class="eyebrow">Pickup areas</span><h2 style="margin-top:12px">20 neighbourhoods, 7 days a week</h2>
<p>Pickup and delivery are free on orders ৳500+ in every area below. A small area fee applies only on smaller orders in greater-Dhaka zones, shown before you book.</p></div>
<div class="split"><div>
<div class="toolbar"><input type="search" id="area-q" placeholder="Search your neighbourhood…" value="${esc(areaState.q)}"></div>
<div class="grid2">${list.map(a=>`<article class="card"><div class="body"><div class="row"><h3 style="margin:0">${a.name}</h3><span class="spacer"></span><span class="chip">${a.zone}</span></div>
<p class="meta">🕐 Pickup ${a.hours}<br>🚚 ${a.fee?"Area fee "+taka(a.fee)+" on orders under ৳500":"No area fee — free pickup from ৳500"}</p>
<button class="btn small ghost" data-act="area-check" data-v="${a.name}">Check coverage</button></div></article>`).join("")||`<div class="empty panel"><h3>Not on our routes yet</h3><p>Join the waitlist and we will message you when your area opens.</p></div>`}</div></div>
<div><div class="panel"><h3>Coverage checker</h3>
<div class="field"><label for="area-select">Your neighbourhood</label><select id="area-select"><option value="">Choose an area…</option>${AREAS.map(a=>`<option ${a.name===areaState.checked?"selected":""}>${a.name}</option>`).join("")}</select></div>
<button class="btn" style="width:100%" data-act="area-check-select">Check coverage</button>
${checked?`<p class="notice" style="margin-top:14px">✅ Yes — we collect in <b>${checked.name}</b> (${checked.zone}), ${checked.hours}, 7 days a week. ${checked.fee?"Area fee "+taka(checked.fee)+" applies under ৳500.":"No area fee."}</p>
<a class="btn aqua" style="width:100%;margin-top:10px" href="booking.html">Book a pickup in ${checked.name}</a>`:""}</div>
<div class="panel" style="margin-top:18px"><h3>Not covered yet?</h3><p class="meta">Join the waitlist — new routes open every month.</p>
<div class="field"><label for="wait-area">Your area</label><input id="wait-area" placeholder="e.g. Bashabo"><div class="err" id="err-wait-area"></div></div>
<div class="field"><label for="wait-phone">Mobile number</label><input id="wait-phone" placeholder="01XXXXXXXXX"><div class="err" id="err-wait-phone"></div></div>
<button class="btn" style="width:100%" data-act="waitlist">Join waitlist</button></div></div>
</div></div></section>`};

/* ---------- team ---------- */
let teamState={q:"",role:"All",sort:"rating"};
Pages.team=function(){const roles=["All",...new Set(TEAM.map(t=>t.role))];
let list=TEAM.filter(t=>(teamState.role==="All"||t.role===teamState.role)&&(t.name+" "+t.role+" "+t.area+" "+t.skills.join(" ")).toLowerCase().includes(teamState.q.toLowerCase()));
if(teamState.sort==="exp")list.sort((a,b)=>b.exp-a.exp);else if(teamState.sort==="orders")list.sort((a,b)=>b.orders-a.orders);else list.sort((a,b)=>b.rating-a.rating||b.reviews-a.reviews);
return `<section><div class="wrap"><div class="section-head"><span class="eyebrow">Care specialists</span><h2 style="margin-top:12px">The hands your clothes are in</h2>
<p>Request a specialist by name when you book — saree, suit, baby clothes or wedding wear, each has a dedicated expert.</p></div>
<div class="toolbar"><input type="search" id="team-q" placeholder="Search by name, skill or area…" value="${esc(teamState.q)}">
<select id="team-role">${roles.map(r=>`<option ${r===teamState.role?"selected":""}>${r}</option>`).join("")}</select>
<select id="team-sort"><option value="rating" ${teamState.sort==="rating"?"selected":""}>Highest rated</option><option value="exp" ${teamState.sort==="exp"?"selected":""}>Most experienced</option><option value="orders" ${teamState.sort==="orders"?"selected":""}>Most orders</option></select></div>
${list.length?`<div class="grid">${list.map(t=>{const f=favTeam().includes(t.id);return `<article class="card"><img class="ph" src="${t.img}" alt="${esc(t.name)} at work"><div class="body">
<div class="row"><span class="chip">${esc(t.role)}</span><span class="spacer"></span><button class="fav-btn ${f?"on":""}" data-act="fav-team" data-id="${t.id}" title="Save specialist">${f?"♥":"♡"}</button></div>
<h3>${esc(t.name)}</h3><div class="meta"><span class="stars">${stars(Math.round(t.rating))}</span> ${t.rating} (${t.reviews} reviews)</div>
<p class="meta">${t.exp} years experience · ${t.orders.toLocaleString()} orders cared for<br>📍 ${esc(t.area)}</p>
<div class="row">${t.skills.map(s=>`<span class="chip" style="text-transform:none;letter-spacing:0">${esc(s)}</span>`).join("")}</div>
<a class="btn small" style="margin-top:auto" href="booking.html?team=${t.id}">Request ${esc(t.name.split(" ")[0])}</a></div></article>`}).join("")}</div>`
:`<div class="empty panel"><h3>No specialists match</h3><p>Try a different search or role.</p><button class="btn" data-act="team-reset">Reset filters</button></div>`}
</div></section>`};

/* ---------- blog / about / contact / faq ---------- */
Pages.blog=function(){return `<section><div class="wrap"><div class="section-head"><span class="eyebrow">The WashNest blog</span><h2 style="margin-top:12px">Laundry wisdom for Dhaka homes</h2></div>
<div class="grid">${ARTICLES.map(a=>`<article class="card"><img class="ph" src="${a.img}" alt="${esc(a.title)}"><div class="body">
<div class="row"><span class="chip">${esc(a.cat)}</span><span class="meta">${a.date} · ${a.read}</span></div>
<h3><a href="article.html?id=${a.id}" style="color:inherit">${esc(a.title)}</a></h3><p>${esc(a.intro)}</p>
<a class="btn small ghost" style="margin-top:auto" href="article.html?id=${a.id}">Read article</a></div></article>`).join("")}</div></div></section>`};
Pages.article=function(){const a=ARTICLES.find(x=>x.id===new URLSearchParams(location.search).get("id"));
if(!a)return `<section><div class="wrap empty panel"><h2>Article not found</h2><a class="btn" href="blog.html">Back to blog</a></div></section>`;
return `<section><div class="wrap"><div class="article-body"><p class="meta"><a href="blog.html">Blog</a> › ${esc(a.cat)}</p>
<h1 style="font-size:2.2rem">${esc(a.title)}</h1><p class="meta">${a.date} · ${a.read} · By the WashNest care team</p>
<div class="hero-img small" style="margin:22px 0"><img src="${a.img}" alt="${esc(a.title)}"></div>
<p style="font-size:1.12rem">${esc(a.intro)}</p>
${a.body.map(b=>`<h3 style="margin-top:28px">${esc(b[0])}</h3><p>${esc(b[1])}</p>`).join("")}
<div class="panel" style="margin-top:36px"><h3>Leave the washing to us</h3><p class="meta">Wash &amp; fold ৳90/kg, free pickup on orders ৳500+.</p><a class="btn" href="booking.html">Book a pickup</a></div>
</div></div></section>`};
Pages.about=function(){return `<section><div class="wrap"><div class="split"><div>
<span class="eyebrow">About WashNest</span><h2 style="margin-top:12px">A nest for your laundry, in the middle of Dhaka</h2>
<p style="color:var(--muted)">WashNest started in Dhanmondi in 2021 with two machines, one rider and a simple frustration: nobody could tell us what laundry would cost, or when it would come back. Today our central care facility washes, dry cleans and presses over 18,400 orders a year for families, professionals, hotels and restaurants across 20 neighbourhoods — with every price published before you book.</p>
<p style="color:var(--muted)">Every load is sorted by colour and fabric, washed separately (baby clothes always on their own), counted and photographed at pickup, and inspected piece by piece before delivery. If we ever fall short, our care promise compensates up to 10× the cleaning charge.</p>
<div class="grid2" style="margin-top:24px">
<div class="stat"><b>2021</b><span>Founded in Dhanmondi</span></div><div class="stat"><b>42</b><span>Care specialists &amp; riders</span></div>
<div class="stat"><b>18,400+</b><span>Orders delivered</span></div><div class="stat"><b>4.9 ★</b><span>Average rating</span></div></div></div>
<div><div class="hero-img small"><img src="images/about-team.jpg" alt="WashNest team working in the central care facility"></div>
<div class="panel" style="margin-top:20px"><h3>Visit or call</h3><p class="meta">House 12, Road 5, Dhanmondi, Dhaka 1205<br>Open 7am–11pm, 7 days<br>☎ <a href="${PHONE_LINK}">${PHONE}</a><br>✉ <a href="mailto:${EMAIL}">${EMAIL}</a></p>
<a class="btn" href="team.html">Meet the team</a></div></div></div>
<h2 style="margin-top:52px">What customers say</h2><div class="grid">${REVIEWS.map(reviewCard).join("")}</div>
</div></section>`};
Pages.contact=function(){return `<section><div class="wrap"><div class="split"><div class="panel">
<h2>Talk to WashNest</h2><p class="meta">Order questions, damage claims, corporate accounts — we reply within one working day, usually much faster.</p>
<div class="field"><label for="ct-name">Your name</label><input id="ct-name" placeholder="Full name"><div class="err" id="err-ct-name"></div></div>
<div class="field"><label for="ct-email">Email</label><input id="ct-email" type="email" placeholder="you@example.com"><div class="err" id="err-ct-email"></div></div>
<div class="field"><label for="ct-topic">Topic</label><select id="ct-topic"><option>Order question</option><option>Damage or loss claim</option><option>Monthly plan</option><option>Corporate / hotel account</option><option>Something else</option></select></div>
<div class="field"><label for="ct-msg">Message</label><textarea id="ct-msg" rows="5" placeholder="How can we help? Include your order reference if you have one."></textarea><div class="err" id="err-ct-msg"></div></div>
<button class="btn" data-act="contact-send">Send message</button></div>
<div><div class="hero-img small" style="margin-bottom:18px"><img src="images/svc-pickup.jpg" alt="WashNest rider carrying a laundry load for pickup"></div><div class="panel"><h3>Direct lines</h3><p class="meta">☎ <a href="${PHONE_LINK}">${PHONE}</a> (7am–11pm)<br>✉ <a href="mailto:${EMAIL}">${EMAIL}</a><br>📍 House 12, Road 5, Dhanmondi, Dhaka 1205</p></div>
<div style="margin-top:18px">${trackBoxHTML()}</div></div></div></div></section>`};
let faqQ="";
Pages.faq=function(){const list=FAQS.filter(f=>(f[0]+" "+f[1]).toLowerCase().includes(faqQ.toLowerCase()));
return `<section><div class="wrap"><div class="section-head"><span class="eyebrow">FAQ &amp; care policy</span><h2 style="margin-top:12px">Answers, plainly stated</h2></div>
<div class="toolbar"><input type="search" id="faq-q" placeholder="Search questions — price, damage, express…" value="${esc(faqQ)}"></div>
${list.length?list.map((f,i)=>`<div class="faq-item ${i===0?"open":""}"><button class="faq-q" data-act="faq-toggle">${esc(f[0])}<span>▾</span></button><div class="faq-a">${esc(f[1])}</div></div>`).join("")
:`<div class="empty panel"><h3>No answers match “${esc(faqQ)}”</h3><p>Ask us directly — we reply within one working day.</p><a class="btn" href="contact.html">Contact WashNest</a></div>`}
<div class="panel" style="margin-top:28px"><h3>Still unsure about a garment?</h3><p class="meta">Send us a photo of the care label and we will tell you exactly how we would clean it, and what it would cost.</p><a class="btn" href="contact.html">Ask a specialist</a></div>
</div></section>`};

/* ---------- account ---------- */
Pages.login=function(){return `<section><div class="wrap"><div class="panel auth"><h2>Welcome back</h2><p class="meta">Log in to track orders, reschedule pickups and manage your plan.</p>
<div class="field"><label for="li-email">Email</label><input id="li-email" type="email" placeholder="you@example.com"><div class="err" id="err-li-email"></div></div>
<div class="field"><label for="li-pass">Password</label><input id="li-pass" type="password" placeholder="Your password"><div class="err" id="err-li-pass"></div></div>
<button class="btn" style="width:100%" data-act="login">Log in</button>
<p class="meta" style="text-align:center;margin-top:16px"><a href="forgot.html">Forgot password?</a> · New to WashNest? <a href="signup.html">Create an account</a></p></div></div></section>`};
Pages.signup=function(){return `<section><div class="wrap"><div class="panel auth"><h2>Create your WashNest account</h2><p class="meta">Faster booking, order tracking and monthly-plan management.</p>
<div class="field"><label for="su-name">Full name</label><input id="su-name" placeholder="Your name"><div class="err" id="err-su-name"></div></div>
<div class="field"><label for="su-email">Email</label><input id="su-email" type="email" placeholder="you@example.com"><div class="err" id="err-su-email"></div></div>
<div class="field"><label for="su-phone">Mobile number</label><input id="su-phone" placeholder="01XXXXXXXXX"><div class="err" id="err-su-phone"></div></div>
<div class="field"><label for="su-pass">Password</label><input id="su-pass" type="password" placeholder="At least 8 characters"><div class="err" id="err-su-pass"></div></div>
<div class="field"><label for="su-pass2">Confirm password</label><input id="su-pass2" type="password" placeholder="Repeat password"><div class="err" id="err-su-pass2"></div></div>
<button class="btn" style="width:100%" data-act="signup">Create account</button>
<p class="meta" style="text-align:center;margin-top:16px">Already registered? <a href="login.html">Log in</a></p></div></div></section>`};
Pages.forgot=function(){return `<section><div class="wrap"><div class="panel auth"><h2>Reset your password</h2><p class="meta">Enter your account email and choose a new password.</p>
<div class="field"><label for="fg-email">Email</label><input id="fg-email" type="email" placeholder="you@example.com"><div class="err" id="err-fg-email"></div></div>
<div class="field"><label for="fg-pass">New password</label><input id="fg-pass" type="password" placeholder="At least 8 characters"><div class="err" id="err-fg-pass"></div></div>
<div class="field"><label for="fg-pass2">Confirm new password</label><input id="fg-pass2" type="password" placeholder="Repeat new password"><div class="err" id="err-fg-pass2"></div></div>
<button class="btn" style="width:100%" data-act="forgot">Reset password</button>
<p class="meta" style="text-align:center;margin-top:16px">Remembered it? <a href="login.html">Log in</a></p></div></div></section>`};

let dashTab="orders";
Pages.dashboard=function(){const u=currentUser();
if(!u)return `<section><div class="wrap empty panel"><h2>Please log in</h2><p>Your orders, favourites and plan live in your account.</p><div class="row" style="justify-content:center"><a class="btn" href="login.html">Log in</a><a class="btn ghost" href="signup.html">Create account</a></div></div></section>`;
const orders=store.get("orders",[]).filter(o=>!o.email||o.email===u.email);
const sub=store.get("subscription",null);
let body="";
if(dashTab==="orders")body=orders.length?orders.map(o=>`<article class="panel order-card">
<div class="row"><h3 style="margin:0">Order ${esc(o.ref)}</h3><span class="chip">${o.status==="cancelled"?"Cancelled":STAGES[o.stage??0][0]}</span><span class="spacer"></span><b>${taka(o.total)}</b></div>
<p class="meta">${o.items.map(i=>esc(i.name)+" ("+(i.unit==="per kg"?i.qty+" kg":"×"+i.qty)+")").join(" · ")}<br>
Pickup ${niceDate(o.pickupDate)}, ${esc(o.pickupSlot)} · ${esc(o.area)} · ${esc(o.paymentLabel)}${o.promo?" · Promo "+esc(o.promo):""}</p>
${timelineHTML(o)}
${o.status!=="cancelled"?`<div class="row">
<button class="btn small ghost" data-act="order-reschedule-toggle" data-ref="${o.ref}">Reschedule pickup</button>
<button class="btn small danger" data-act="order-cancel" data-ref="${o.ref}">Cancel order</button></div>
<div id="resched-${o.ref}" style="display:none;margin-top:14px"><div class="grid2">
<div class="field"><label>New pickup date</label><input type="date" id="rs-date-${o.ref}" min="${todayPlus(0)}" value="${todayPlus(1)}"></div>
<div class="field"><label>New slot</label><select id="rs-slot-${o.ref}">${SLOTS.map(s=>`<option>${s}</option>`).join("")}</select></div></div>
<button class="btn small" data-act="order-reschedule" data-ref="${o.ref}">Save new pickup time</button></div>
<div style="margin-top:16px"><label>Rate this order</label><div class="rate-stars">${[1,2,3,4,5].map(n=>`<button data-act="order-rate" data-ref="${o.ref}" data-n="${n}" class="${(o.rating||0)>=n?"on":""}">★</button>`).join("")}</div>
<div class="row"><input id="rev-${o.ref}" placeholder="Tell us how we did (optional)" value="${esc(o.review||"")}" style="flex:1;min-width:200px">
<button class="btn small aqua" data-act="order-review" data-ref="${o.ref}">Save review</button></div></div>`:""}
</article>`).join(""):`<div class="empty panel"><h3>No orders yet</h3><p>Your first pickup is a few taps away — wash &amp; fold from ৳90/kg.</p><a class="btn" href="booking.html">Book a pickup</a></div>`;
else if(dashTab==="saved"){const fs=favs().map(svcById).filter(Boolean),ft=favTeam().map(id=>TEAM.find(t=>t.id===id)).filter(Boolean);
body=`<h3>Saved services</h3>${fs.length?`<div class="grid">${fs.map(s=>serviceCard(s)).join("")}</div>`:`<p class="meta">No saved services yet — tap ♡ on any service.</p>`}
<h3 style="margin-top:30px">Saved specialists</h3>${ft.length?`<div class="grid">${ft.map(t=>`<article class="card"><img class="ph" src="${t.img}" alt="${esc(t.name)}"><div class="body"><span class="chip">${esc(t.role)}</span><h3>${esc(t.name)}</h3><p class="meta">📍 ${esc(t.area)} · ★ ${t.rating}</p><a class="btn small" style="margin-top:auto" href="booking.html?team=${t.id}">Request ${esc(t.name.split(" ")[0])}</a></div></article>`).join("")}</div>`:`<p class="meta">No saved specialists yet.</p>`}`}
else if(dashTab==="plan")body=sub?`<div class="panel"><h3>${esc(sub.planName)}</h3><p class="meta">Started ${niceDate(sub.started)} · ${taka(sub.price)}/month · ${sub.kg} kg included</p>
<p>Your plan renews monthly. Pause or cancel any time — unused kilos roll over for one month.</p>
<div class="row"><button class="btn ghost" data-act="plan-pause">${sub.paused?"Resume plan":"Pause plan"}</button>
<button class="btn danger" data-act="plan-cancel">Cancel plan</button></div></div>`
:`<div class="empty panel"><h3>No monthly plan yet</h3><p>Families save about ৳400/month with Family Nest.</p><a class="btn" href="plans.html">Compare plans</a></div>`;
else body=`<div class="panel" style="max-width:560px"><h3>Profile</h3>
<div class="field"><label for="pf-name">Full name</label><input id="pf-name" value="${esc(u.name)}"><div class="err" id="err-pf-name"></div></div>
<div class="field"><label for="pf-phone">Mobile number</label><input id="pf-phone" value="${esc(u.phone||"")}"><div class="err" id="err-pf-phone"></div></div>
<div class="field"><label for="pf-address">Home address</label><textarea id="pf-address" rows="2" placeholder="House, road, area">${esc(u.address||"")}</textarea></div>
<p class="meta">Email: ${esc(u.email)} (used for login)</p>
<button class="btn" data-act="profile-save">Save profile</button></div>`;
return `<section><div class="wrap"><div class="section-head"><span class="eyebrow">My WashNest</span><h2 style="margin-top:12px">Hello, ${esc(u.name.split(" ")[0])} 🫧</h2>
<p>${orders.filter(o=>o.status!=="cancelled").length} active order(s) · ${favs().length} saved service(s)${sub?" · "+esc(sub.planName):""}</p></div>
<div class="tabs">${[["orders","My orders"],["saved","Saved"],["plan","Monthly plan"],["profile","Profile"]].map(t=>`<button class="${dashTab===t[0]?"on":""}" data-act="dash-tab" data-v="${t[0]}">${t[1]}</button>`).join("")}
<span class="spacer"></span><button class="icon-btn" data-act="export-csv">⬇ Export orders (CSV)</button><a class="btn small" href="booking.html">+ New pickup</a></div>
${body}
<div style="margin-top:30px">${trackBoxHTML()}</div>
</div></section>`};
Pages["404"]=function(){return `<section><div class="wrap empty panel"><p style="font-size:3rem;margin:0">🫧</p><h2>This page popped like a bubble</h2>
<p>The page you are looking for is not here — but your laundry can still be.</p>
<div class="row" style="justify-content:center"><a class="btn" href="index.html">Home</a><a class="btn ghost" href="services.html">Services &amp; prices</a></div></div></section>`};

/* ---------- events ---------- */
let detailQty=null;
document.addEventListener("click",async e=>{const el=e.target.closest("[data-act]");if(!el)return;const act=el.dataset.act,id=el.dataset.id;
if(act==="theme"){const cur=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",cur);try{localStorage.setItem("washnest_theme",cur)}catch(err){}renderPage()}
else if(act==="open-bag"){renderDrawer();$("#bag-drawer").classList.add("open")}
else if(act==="close-bag"){$("#bag-drawer").classList.remove("open")}
else if(act==="add-bag"){addToBag(id)}
else if(act==="bag-inc"){const s=svcById(id);setBagQty(id,(bag()[id]||0)+(s.kg?0.5:1))}
else if(act==="bag-dec"){const s=svcById(id);setBagQty(id,(bag()[id]||0)-(s.kg?0.5:1))}
else if(act==="bag-remove"){setBagQty(id,0);toast("Removed from bag")}
else if(act==="bag-clear"){saveBag({});updateBagBadge();renderDrawer();toast("Bag cleared")}
else if(act==="fav"){toggleFav(id)}
else if(act==="fav-team"){toggleFavTeam(id)}
else if(act==="qty-inc"||act==="qty-dec"){const kg=el.dataset.kg==="1";const step=kg?0.5:1;if(detailQty===null)detailQty=kg?2:1;
detailQty=Math.max(step,Math.round((detailQty+(act==="qty-inc"?step:-step))*2)/2);
const s=svcById(new URLSearchParams(location.search).get("id"));
$("#svc-qty").textContent=kg?detailQty+" kg":detailQty+" ×";
if(s)$("#svc-line-total").innerHTML="Line total: <b>"+taka(s.price*detailQty)+"</b>"}
else if(act==="add-bag-qty"){const s=svcById(id);addToBag(id,detailQty??(s.kg?2:1))}
else if(act==="svc-view"){svcState.view=svcState.view==="grid"?"list":"grid";renderPage()}
else if(act==="svc-fav"){svcState.favOnly=!svcState.favOnly;renderPage()}
else if(act==="svc-reset"){svcState={q:"",cat:"All",sort:"popular",view:"grid",favOnly:false};renderPage()}
else if(act==="team-reset"){teamState={q:"",role:"All",sort:"rating"};renderPage()}
else if(act==="track"){doTrack()}
else if(act==="faq-toggle"){el.closest(".faq-item").classList.toggle("open")}
else if(act==="bk-slot"){const d=draft();d.pickupSlot=el.dataset.v;saveDraft(d);renderPage()}
else if(act==="bk-dslot"){const d=draft();d.deliverySlot=el.dataset.v;saveDraft(d);renderPage()}
else if(act==="bk-back"){const d=draft();d.step=Math.max(1,(d.step||1)-1);saveDraft(d);renderPage();window.scrollTo({top:0})}
else if(act==="bk-next"){const d=draft();
if(d.step===1){const v=$("#bk-date").value;if(!v||v<todayPlus(0)){fieldErr("bk-date","Please choose a pickup date from today onwards.");return}d.pickupDate=v}
d.step=Math.min(4,(d.step||1)+1);saveDraft(d);renderPage();window.scrollTo({top:0})}
else if(act==="bk-finish"){const d=draft();d.name=$("#bk-name").value.trim();d.phone=$("#bk-phone").value.trim();d.area=$("#bk-area").value;d.address=$("#bk-address").value.trim();d.notes=$("#bk-notes").value.trim();
let ok=true;ok=fieldErr("bk-name",d.name.length>=3?"":"Please enter your full name.")&&ok;
ok=fieldErr("bk-phone",validPhone(d.phone)?"":"Enter a valid Bangladeshi mobile number, e.g. 01712345678.")&&ok;
ok=fieldErr("bk-address",d.address.length>=10?"":"Please enter your full address with house and road.")&&ok;
if(!ok){toast("Please fix the highlighted fields",true);return}
if(bagSubtotal()<MIN_ORDER){toast("Minimum order is "+taka(MIN_ORDER)+" — add more to your bag first.",true);return}
saveDraft(d);location.href="checkout.html"}
else if(act==="apply-promo"){const code=($("#promo-input").value||"").trim().toUpperCase();
if(PROMOS[code]){checkoutState.promo=code;renderPage();toast(code+" applied — "+PROMOS[code].label)}
else{checkoutState.promo="";$("#promo-msg").innerHTML=`<p class="notice">“${esc(code||"That code")}” is not a valid promo code. Try WASHNEST20.</p>`;toast("Invalid promo code",true)}}
else if(act==="place-order"){placeOrder()}
else if(act==="subscribe"){const p=PLANS.find(x=>x.id===id);const u=currentUser();
store.set("subscription",{planId:p.id,planName:p.name,price:p.price,kg:p.kg,started:todayPlus(0),paused:false,email:u?u.email:""});
toast(p.name+" started — "+taka(p.price)+"/month. Manage it in your dashboard.");
if(u)location.href="dashboard.html";else location.href="signup.html"}
else if(act==="area-check"){areaState.checked=el.dataset.v;renderPage();window.scrollTo({top:0,behavior:"smooth"})}
else if(act==="area-check-select"){const v=$("#area-select").value;if(!v){toast("Choose your neighbourhood first",true);return}areaState.checked=v;renderPage()}
else if(act==="waitlist"){const area=$("#wait-area").value.trim(),phone=$("#wait-phone").value.trim();let ok=true;
ok=fieldErr("wait-area",area.length>=3?"":"Please enter your area.")&&ok;
ok=fieldErr("wait-phone",validPhone(phone)?"":"Enter a valid mobile number.")&&ok;if(!ok)return;
const w=store.get("waitlist",[]);w.push({area,phone,at:new Date().toISOString()});store.set("waitlist",w);
toast("You're on the waitlist for "+area+" — we'll message you when the route opens.");renderPage()}
else if(act==="contact-send"){const name=$("#ct-name").value.trim(),email=$("#ct-email").value.trim(),msg=$("#ct-msg").value.trim();let ok=true;
ok=fieldErr("ct-name",name.length>=3?"":"Please enter your name.")&&ok;
ok=fieldErr("ct-email",validEmail(email)?"":"Enter a valid email address.")&&ok;
ok=fieldErr("ct-msg",msg.length>=10?"":"Please write a little more so we can help.")&&ok;if(!ok)return;
const m=store.get("messages",[]);m.push({name,email,topic:$("#ct-topic").value,msg,at:new Date().toISOString()});store.set("messages",m);
toast("Message sent — we reply within one working day.");renderPage()}
else if(act==="signup"){const name=$("#su-name").value.trim(),email=$("#su-email").value.trim().toLowerCase(),phone=$("#su-phone").value.trim(),p1=$("#su-pass").value,p2=$("#su-pass2").value;let ok=true;
ok=fieldErr("su-name",name.length>=3?"":"Please enter your full name.")&&ok;
ok=fieldErr("su-email",validEmail(email)?"":"Enter a valid email address.")&&ok;
ok=fieldErr("su-phone",validPhone(phone)?"":"Enter a valid Bangladeshi mobile number.")&&ok;
ok=fieldErr("su-pass",p1.length>=8?"":"Password must be at least 8 characters.")&&ok;
ok=fieldErr("su-pass2",p1===p2?"":"Passwords do not match.")&&ok;if(!ok)return;
const us=users();if(us.find(u=>u.email===email)){fieldErr("su-email","An account with this email already exists — log in instead.");return}
const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
us.push({name,email,phone,address:"",salt,hash:await hashPw(salt,p1),createdAt:new Date().toISOString()});saveUsers(us);
store.set("session",{email});toast("Welcome to WashNest, "+name.split(" ")[0]+"!");location.href="dashboard.html"}
else if(act==="login"){const email=$("#li-email").value.trim().toLowerCase(),pw=$("#li-pass").value;let ok=true;
ok=fieldErr("li-email",validEmail(email)?"":"Enter a valid email address.")&&ok;
ok=fieldErr("li-pass",pw?"":"Please enter your password.")&&ok;if(!ok)return;
const u=users().find(x=>x.email===email);
if(!u||await hashPw(u.salt,pw)!==u.hash){fieldErr("li-pass","Email or password is incorrect.");toast("Login failed — check your details",true);return}
store.set("session",{email});toast("Welcome back, "+u.name.split(" ")[0]+"!");location.href="dashboard.html"}
else if(act==="forgot"){const email=$("#fg-email").value.trim().toLowerCase(),p1=$("#fg-pass").value,p2=$("#fg-pass2").value;let ok=true;
ok=fieldErr("fg-email",validEmail(email)?"":"Enter a valid email address.")&&ok;
ok=fieldErr("fg-pass",p1.length>=8?"":"Password must be at least 8 characters.")&&ok;
ok=fieldErr("fg-pass2",p1===p2?"":"Passwords do not match.")&&ok;if(!ok)return;
const us=users(),u=us.find(x=>x.email===email);
if(!u){fieldErr("fg-email","No account found with this email.");return}
u.salt=Math.random().toString(36).slice(2)+Date.now().toString(36);u.hash=await hashPw(u.salt,p1);saveUsers(us);
toast("Password reset — log in with your new password.");location.href="login.html"}
else if(act==="logout"){store.set("session",null);toast("Logged out. See you soon!");location.href="index.html"}
else if(act==="dash-tab"){dashTab=el.dataset.v;renderPage()}
else if(act==="order-cancel"){const orders=store.get("orders",[]),o=orders.find(x=>x.ref===el.dataset.ref);
if(o){o.status="cancelled";store.set("orders",orders);toast("Order "+o.ref+" cancelled");renderPage()}}
else if(act==="order-reschedule-toggle"){const box=$("#resched-"+el.dataset.ref);if(box)box.style.display=box.style.display==="none"?"block":"none"}
else if(act==="order-reschedule"){const ref=el.dataset.ref,date=$("#rs-date-"+ref).value,slot=$("#rs-slot-"+ref).value;
if(!date||date<todayPlus(0)){toast("Choose a pickup date from today onwards",true);return}
const orders=store.get("orders",[]),o=orders.find(x=>x.ref===ref);
if(o){o.pickupDate=date;o.pickupSlot=slot;store.set("orders",orders);toast("Pickup rescheduled to "+niceDate(date)+", "+slot);renderPage()}}
else if(act==="order-rate"){const orders=store.get("orders",[]),o=orders.find(x=>x.ref===el.dataset.ref);
if(o){o.rating=Number(el.dataset.n);store.set("orders",orders);toast("Thanks for rating order "+o.ref+" "+o.rating+"★");renderPage()}}
else if(act==="order-review"){const ref=el.dataset.ref,orders=store.get("orders",[]),o=orders.find(x=>x.ref===ref);
if(o){o.review=$("#rev-"+ref).value.trim();store.set("orders",orders);toast("Review saved — thank you!");renderPage()}}
else if(act==="profile-save"){const u=currentUser();if(!u)return;const name=$("#pf-name").value.trim(),phone=$("#pf-phone").value.trim();let ok=true;
ok=fieldErr("pf-name",name.length>=3?"":"Please enter your full name.")&&ok;
ok=fieldErr("pf-phone",validPhone(phone)?"":"Enter a valid mobile number.")&&ok;if(!ok)return;
const us=users(),me=us.find(x=>x.email===u.email);me.name=name;me.phone=phone;me.address=$("#pf-address").value.trim();saveUsers(us);
toast("Profile saved");renderPage()}
else if(act==="plan-pause"){const s=store.get("subscription",null);if(s){s.paused=!s.paused;store.set("subscription",s);toast(s.paused?"Plan paused":"Plan resumed");renderPage()}}
else if(act==="plan-cancel"){store.set("subscription",null);toast("Monthly plan cancelled");renderPage()}
else if(act==="export-csv"){const u=currentUser();const orders=store.get("orders",[]).filter(o=>!o.email||o.email===u.email);
if(!orders.length){toast("No orders to export yet",true);return}
const rows=[["Reference","Pickup date","Pickup slot","Area","Items","Turnaround","Payment","Promo","Total (BDT)","Status"],
...orders.map(o=>[o.ref,o.pickupDate,o.pickupSlot,o.area,o.items.map(i=>i.name+" x"+i.qty).join("; "),o.turnaround,o.paymentLabel,o.promo||"",o.total,o.status])];
const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n");
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="washnest-orders.csv";a.click();URL.revokeObjectURL(a.href);
toast("Orders exported as CSV")}
});
document.addEventListener("change",e=>{const el=e.target.closest("[data-act-change]");const id=e.target.id;
if(el){const a=el.dataset.actChange;
if(a==="bk-turn"){const d=draft();d.turnaround=el.value;saveDraft(d);renderPage()}
else if(a==="bk-addon"){const d=draft();d.addons=el.checked?[...new Set([...d.addons,el.dataset.id])]:d.addons.filter(x=>x!==el.dataset.id);saveDraft(d);renderPage()}
else if(a==="pay-method"){checkoutState.pay=el.value;renderPage()}return}
if(id==="svc-cat"){svcState.cat=e.target.value;renderPage()}
else if(id==="svc-sort"){svcState.sort=e.target.value;renderPage()}
else if(id==="team-role"){teamState.role=e.target.value;renderPage()}
else if(id==="team-sort"){teamState.sort=e.target.value;renderPage()}
else if(id==="calc-freq"){planCalc.freq=Number(e.target.value);renderPage()}
else if(id==="bk-date"){const d=draft();d.pickupDate=e.target.value;saveDraft(d)}});
document.addEventListener("input",e=>{const id=e.target.id;
if(id==="svc-q"){svcState.q=e.target.value;const pos=e.target.selectionStart;renderPage();const n=$("#svc-q");n.focus();n.setSelectionRange(pos,pos)}
else if(id==="team-q"){teamState.q=e.target.value;const pos=e.target.selectionStart;renderPage();const n=$("#team-q");n.focus();n.setSelectionRange(pos,pos)}
else if(id==="area-q"){areaState.q=e.target.value;const pos=e.target.selectionStart;renderPage();const n=$("#area-q");n.focus();n.setSelectionRange(pos,pos)}
else if(id==="faq-q"){faqQ=e.target.value;const pos=e.target.selectionStart;renderPage();const n=$("#faq-q");n.focus();n.setSelectionRange(pos,pos)}
else if(id==="calc-kg"){planCalc.kg=Number(e.target.value);renderPage();const n=$("#calc-kg");n.focus()}
else if(id==="calc-exp"){planCalc.express=Number(e.target.value);renderPage();const n=$("#calc-exp");n.focus()}});

/* ---------- render ---------- */
function renderPage(){const page=document.body.dataset.page||"index";detailQty=null;
$("#app").innerHTML=headerHTML()+"<main>"+(Pages[page]||Pages["404"])()+"</main>"+footerHTML();renderDrawer()}
renderPage();
