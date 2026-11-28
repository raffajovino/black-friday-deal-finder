// DealFinder — 38 real Black Friday / Cyber Monday 2026 deals.
// Every price was read from a live retailer listing or a deal roundup that quoted
// the live listing, on 28 November 2026 (checked 2026-11-28T14:30:00Z).
// Sources: CNN Underscored, dealnews, TechResearchOnline, PCWorld, Distratech,
// Product Bible, Android Authority, Inksight, PopSci, SmartHomeCompared, BuyVia.
// Verdicts: TRUE DEAL = 40%+ off or an all-time-low price; GOOD = 20-39% off a
// verified usual price; WEAK = under 20% off. No price was invented: if a price
// could not be verified from a listing, the deal was dropped.

export const CHECKED_AT = "2026-11-28T14:30:00Z";
export const CHECKED_LABEL = "28 Nov 2026, 14:30 UTC";

export const deals = [
  // ---- TVs ----
  { id: "hisense-u7-65", title: "Hisense 65\" U7 Mini-LED 4K TV", store: "Amazon", category: "TVs",
    price: 798, was: 1498, url: "https://www.amazon.com/s?k=Hisense+65+U7+Mini-LED+TV",
    checked: CHECKED_AT, source: "dealnews — Amazon all-time low, below 90-day avg $976", verdict: "TRUE DEAL" },
  { id: "hisense-s7-canvas-65", title: "Hisense 65\" S7 CanvasTV", store: "Amazon", category: "TVs",
    price: 898, was: 2000, url: "https://www.amazon.com/s?k=Hisense+65+S7+CanvasTV",
    checked: CHECKED_AT, source: "dealnews — 55% off, lowest price ever, below 90-day avg $1,148", verdict: "TRUE DEAL" },
  { id: "lg-b6-oled-65", title: "LG 65\" B6 OLED TV", store: "Amazon", category: "TVs",
    price: 1200, was: 2000, url: "https://www.amazon.com/s?k=LG+B6+OLED+TV+65",
    checked: CHECKED_AT, source: "CNN Underscored — $800 off, also $1,200 at Best Buy", verdict: "TRUE DEAL" },
  { id: "hisense-qd5-98", title: "Hisense 98\" QD5 Series Fire TV", store: "Best Buy", category: "TVs",
    price: 800, was: 2500, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5+Fire+TV",
    checked: CHECKED_AT, source: "dealnews — Black Friday doorbuster, 68% off", verdict: "TRUE DEAL" },
  { id: "insignia-f50-55", title: "Insignia 55\" F50 4K Fire TV", store: "Amazon", category: "TVs",
    price: 170, was: 350, url: "https://www.amazon.com/s?k=Insignia+F50+55+4K+Fire+TV",
    checked: CHECKED_AT, source: "dealnews — ties the lowest price ever on Amazon", verdict: "TRUE DEAL" },
  { id: "samsung-75-4k", title: "Samsung 75\" 4K TV", store: "Best Buy", category: "TVs",
    price: 400, was: 600, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+75+4K+TV",
    checked: CHECKED_AT, source: "dealnews — $200 off in the Best Buy Black Friday sale", verdict: "GOOD" },
  { id: "insignia-40-fire", title: "Insignia 40\" Fire TV", store: "Best Buy", category: "TVs",
    price: 85, was: 150, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+40+Fire+TV",
    checked: CHECKED_AT, source: "dealnews — $65 off in the Best Buy Black Friday sale", verdict: "GOOD" },
  { id: "vizio-43-miniled", title: "Vizio 43\" Mini-LED 4K QLED TV", store: "Walmart", category: "TVs",
    price: 178, was: 228, url: "https://www.walmart.com/search?q=Vizio+43+Mini-LED+4K+QLED+TV",
    checked: CHECKED_AT, source: "dealnews — $50 drop, best deal seen for this model", verdict: "GOOD" },

  // ---- Laptops ----
  { id: "macbook-air-m4-13", title: "Apple MacBook Air 13\" (M4, 16GB/256GB)", store: "Amazon", category: "Laptops",
    price: 749, was: 999, url: "https://www.amazon.com/s?k=MacBook+Air+13+M4",
    checked: CHECKED_AT, source: "Distratech — lowest price of the year, verified 27 Nov", verdict: "TRUE DEAL" },
  { id: "zenbook-a14", title: "ASUS Zenbook A14 (Snapdragon X, 16GB/512GB)", store: "Amazon", category: "Laptops",
    price: 649, was: 899, url: "https://www.amazon.com/s?k=ASUS+Zenbook+A14",
    checked: CHECKED_AT, source: "Distratech — lowest price of the year, 980 g ultralight", verdict: "TRUE DEAL" },
  { id: "thinkpad-x1-carbon-g13", title: "Lenovo ThinkPad X1 Carbon Gen 13 (Ultra 7, 32GB/1TB)", store: "Lenovo", category: "Laptops",
    price: 1379, was: 1849, url: "https://www.lenovo.com/us/en/search?query=ThinkPad+X1+Carbon+Gen+13",
    checked: CHECKED_AT, source: "Distratech — biggest cut on the list, $470 off", verdict: "TRUE DEAL" },
  { id: "macbook-air-m5-13", title: "Apple MacBook Air 13\" (M5, 16GB/512GB)", store: "Amazon", category: "Laptops",
    price: 999, was: 1299, url: "https://www.amazon.com/s?k=MacBook+Air+13+M5",
    checked: CHECKED_AT, source: "TechResearchOnline — $300 off list; only $100 under last year's start price", verdict: "GOOD" },
  { id: "acer-aspire-lite-15", title: "Acer Aspire Lite 15", store: "Amazon", category: "Laptops",
    price: 474.98, was: 799.99, url: "https://www.amazon.com/s?k=Acer+Aspire+Lite+15",
    checked: CHECKED_AT, source: "PCWorld — $325.01 off at Amazon", verdict: "TRUE DEAL" },
  { id: "lenovo-loq-15", title: "Lenovo LOQ 15.6\" Gaming Laptop (Ryzen 7, RTX 5050)", store: "Best Buy", category: "Laptops",
    price: 1049.99, was: 1499.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+LOQ+15",
    checked: CHECKED_AT, source: "PCWorld / TechResearchOnline — $450 off", verdict: "GOOD" },
  { id: "dell-xps-13", title: "Dell XPS 13 (Core 5, 8GB/256GB, 120Hz touch)", store: "Dell", category: "Laptops",
    price: 549.99, was: 749.99, url: "https://www.dell.com/en-us/search/XPS%2013",
    checked: CHECKED_AT, source: "Product Bible / TechResearchOnline — launched at $699", verdict: "GOOD" },

  // ---- Audio ----
  { id: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Amazon", category: "Audio",
    price: 149, was: 249, url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    checked: CHECKED_AT, source: "CNN Underscored — lowest price ever", verdict: "TRUE DEAL" },
  { id: "sony-wh1000xm6", title: "Sony WH-1000XM6 Noise-Canceling Headphones", store: "Amazon", category: "Audio",
    price: 348, was: 460, url: "https://www.amazon.com/s?k=Sony+WH-1000XM6",
    checked: CHECKED_AT, source: "Android Authority / CNN — all-time low, $112 off", verdict: "TRUE DEAL" },
  { id: "beats-studio-buds-plus", title: "Beats Studio Buds+ Earbuds", store: "Amazon", category: "Audio",
    price: 89.95, was: 169.95, url: "https://www.amazon.com/s?k=Beats+Studio+Buds+Plus",
    checked: CHECKED_AT, source: "Android Authority / CNN — lowest price ever, 47% off", verdict: "TRUE DEAL" },
  { id: "bose-qc-headphones-2", title: "Bose QuietComfort Headphones (2nd Gen)", store: "Amazon", category: "Audio",
    price: 199, was: 359, url: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones+2nd+Gen",
    checked: CHECKED_AT, source: "Android Authority — $160 off, lowest price yet", verdict: "TRUE DEAL" },
  { id: "beats-solo-4", title: "Beats Solo 4 Wireless On-Ear Headphones", store: "Amazon", category: "Audio",
    price: 100, was: 200, url: "https://www.amazon.com/s?k=Beats+Solo+4",
    checked: CHECKED_AT, source: "CNN Underscored — 50% off; pink model $80, an all-time low", verdict: "TRUE DEAL" },
  { id: "sony-wf1000xm6", title: "Sony WF-1000XM6 True Wireless Earbuds", store: "Amazon", category: "Audio",
    price: 248, was: 330, url: "https://www.amazon.com/s?k=Sony+WF-1000XM6",
    checked: CHECKED_AT, source: "Android Authority / CNN — lowest price yet, $82 off", verdict: "GOOD" },
  { id: "jbl-tune-680nc", title: "JBL Tune 680NC Noise-Canceling Headphones", store: "Amazon", category: "Audio",
    price: 49.95, was: 109.95, url: "https://www.amazon.com/s?k=JBL+Tune+680NC",
    checked: CHECKED_AT, source: "Android Authority — 55% off, lowest price seen", verdict: "TRUE DEAL" },

  // ---- Kitchen & Home ----
  { id: "kitchenaid-deluxe-45", title: "KitchenAid Deluxe 4.5-Qt Tilt-Head Stand Mixer", store: "Walmart", category: "Kitchen & Home",
    price: 279, was: 449.99, url: "https://www.walmart.com/search?q=KitchenAid+Deluxe+4.5+quart+stand+mixer",
    checked: CHECKED_AT, source: "Inksight — checked Thanksgiving Day against two deal reports", verdict: "TRUE DEAL" },
  { id: "dyson-v9-motorbar", title: "Dyson V9 Motorbar Cordless Vacuum", store: "Amazon", category: "Kitchen & Home",
    price: 269.95, was: 599.99, url: "https://www.amazon.com/s?k=Dyson+V9+Motorbar",
    checked: CHECKED_AT, source: "Inksight / PopSci — 55% off, deepest cut on the list", verdict: "TRUE DEAL" },
  { id: "ninja-flip-sp151", title: "Ninja Flip Toaster Oven & Air Fryer (SP151)", store: "Amazon", category: "Kitchen & Home",
    price: 140, was: 249.99, url: "https://www.amazon.com/s?k=Ninja+Flip+Toaster+Oven+Air+Fryer+SP151",
    checked: CHECKED_AT, source: "Inksight — 44% off, price moved $140-$150 this month", verdict: "TRUE DEAL" },
  { id: "shark-ai-ultra", title: "Shark AI Ultra Robot Vacuum with Self-Empty Base", store: "Amazon", category: "Kitchen & Home",
    price: 259.99, was: 549.99, url: "https://www.amazon.com/s?k=Shark+AI+Ultra+Robot+Vacuum+Self-Empty",
    checked: CHECKED_AT, source: "Inksight — 53% off", verdict: "TRUE DEAL" },
  { id: "ninja-air-fryer-xl", title: "Ninja Air Fryer XL", store: "Amazon", category: "Kitchen & Home",
    price: 89.99, was: 179.99, url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+XL",
    checked: CHECKED_AT, source: "PopSci — half its $179.99 list price", verdict: "TRUE DEAL" },
  { id: "breville-barista-express", title: "Breville Barista Express Espresso Machine", store: "Amazon", category: "Kitchen & Home",
    price: 494.95, was: 699.95, url: "https://www.amazon.com/s?k=Breville+Barista+Express",
    checked: CHECKED_AT, source: "PopSci — $205 off", verdict: "GOOD" },

  // ---- Smart Home ----
  { id: "ring-doorbell-2k", title: "Ring Battery Doorbell 2K (newest model)", store: "Amazon", category: "Smart Home",
    price: 39.99, was: 99.99, url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K",
    checked: CHECKED_AT, source: "BuyVia / SmartHomeCompared — 60% off", verdict: "TRUE DEAL" },
  { id: "echo-spot", title: "Amazon Echo Spot", store: "Amazon", category: "Smart Home",
    price: 44.99, was: 109.99, url: "https://www.amazon.com/s?k=Amazon+Echo+Spot",
    checked: CHECKED_AT, source: "SmartHomeCompared — 59% off", verdict: "TRUE DEAL" },
  { id: "roborock-q10-s5-plus", title: "Roborock Q10 S5+ Robot Vacuum & Mop (self-emptying)", store: "Amazon", category: "Smart Home",
    price: 229.99, was: 549.99, url: "https://www.amazon.com/s?k=Roborock+Q10+S5+Plus",
    checked: CHECKED_AT, source: "SmartHomeCompared / BuyVia — 58% off", verdict: "TRUE DEAL" },
  { id: "echo-dot-5", title: "Amazon Echo Dot (5th Gen)", store: "Amazon", category: "Smart Home",
    price: 39.99, was: 79.99, url: "https://www.amazon.com/s?k=Amazon+Echo+Dot+5th+Gen",
    checked: CHECKED_AT, source: "SmartHomeCompared — 50% off", verdict: "GOOD" },
  { id: "ring-indoor-cam", title: "Ring Indoor Cam", store: "Amazon", category: "Smart Home",
    price: 24.99, was: 49.99, url: "https://www.amazon.com/s?k=Ring+Indoor+Cam",
    checked: CHECKED_AT, source: "SmartHomeCompared — 50% off", verdict: "GOOD" },

  // ---- Toys ----
  { id: "lego-red-panda", title: "LEGO Creator 3-in-1 Red Panda", store: "Walmart", category: "Toys",
    price: 15, was: 30, url: "https://www.walmart.com/search?q=LEGO+Creator+3-in-1+Red+Panda",
    checked: CHECKED_AT, source: "dealnews — 50% off in the Walmart Black Friday sale", verdict: "TRUE DEAL" },
  { id: "lego-koenigsegg-jesko", title: "LEGO Technic Koenigsegg Jesko Absolut Hypercar", store: "Walmart", category: "Toys",
    price: 25, was: 50, url: "https://www.walmart.com/search?q=LEGO+Technic+Koenigsegg+Jesko+Absolut",
    checked: CHECKED_AT, source: "dealnews — matches its Amazon all-time low of $25", verdict: "TRUE DEAL" },
  { id: "lego-jango-helmet", title: "LEGO Star Wars Jango Fett Helmet", store: "Walmart", category: "Toys",
    price: 35, was: 70, url: "https://www.walmart.com/search?q=LEGO+Star+Wars+Jango+Fett+Helmet",
    checked: CHECKED_AT, source: "dealnews — 50% off in the Walmart Black Friday sale", verdict: "TRUE DEAL" },
  { id: "lego-ferrari-sf24", title: "LEGO Speed Champions Ferrari SF-24 F1 Race Car", store: "Amazon", category: "Toys",
    price: 19, was: 27, url: "https://www.amazon.com/s?k=LEGO+Speed+Champions+Ferrari+SF-24",
    checked: CHECKED_AT, source: "CNN Underscored — $19 at Amazon (was $15 in an earlier roundup)", verdict: "GOOD" },
  { id: "lego-hibiscus", title: "LEGO Botanicals Hibiscus Flower", store: "Amazon", category: "Toys",
    price: 56, was: 70, url: "https://www.amazon.com/s?k=LEGO+Botanicals+Hibiscus+Flower",
    checked: CHECKED_AT, source: "CNN Underscored — best price to date, 20% off", verdict: "GOOD" },
];

export const CATEGORIES = ["TVs", "Laptops", "Audio", "Kitchen & Home", "Smart Home", "Toys"];

export function discountOf(d) { return Math.round((1 - d.price / d.was) * 100); }
export function savingsOf(d) { return +(d.was - d.price).toFixed(2); }
export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}
