import type { LearnArticle } from "../types";
export const articles: LearnArticle[] = [
  {slug:"what-is-gin",title:"What Is Gin?",subtitle:"Juniper, botanicals, and centuries of craft.",kicker:"Gin 101",sections:[
    {heading:"The essential definition",body:"Gin is a neutral spirit flavored with juniper berries and other botanicals. Juniper must be the dominant flavor — beyond that, distillers have enormous freedom to express creativity through dozens of possible botanicals."},
    {heading:"The main styles",body:"London Dry: juniper-forward, no sweeteners added after distillation. Plymouth: softer and earthier, made in Plymouth. Old Tom: lightly sweetened, the bridge to genever. Navy Strength: traditionally 57% ABV or more. Contemporary/New Western: juniper balanced with or sometimes behind other botanicals."},
    {heading:"Botanicals",body:"Beyond juniper, common botanicals include coriander seed, angelica root, citrus peel, orris root, cassia bark, cardamom, and licorice. Modern gins add everything from cucumber and rose to seaweed and ant larvae."},
  ]},
  {slug:"gin-styles",title:"The Gin Styles",subtitle:"From London Dry to Genever — know what you are pouring.",kicker:"Gin 101",sections:[
    {heading:"London Dry",body:"Not a place name — it can be made anywhere. The flavor must come from distilling with the botanicals, juniper must lead, and it is not colored or (beyond a trace) sweetened. The benchmark style."},
    {heading:"Plymouth",body:"Made in Plymouth, England, at the Black Friars Distillery. Softer and earthier than London Dry."},
    {heading:"Old Tom",body:"A lightly sweetened gin popular in the 18th-19th century. The bridge between malty genever and dry London gin. Essential for a proper Tom Collins or Martinez."},
    {heading:"Navy Strength",body:"Traditionally 57% ABV or more (100 British proof). The story goes that gunpowder soaked in gin this strong would still light — a handy quality test at sea."},
    {heading:"Contemporary / New Western",body:"Juniper present but not dominant. Emphasizes other botanicals — florals, fruits, spices. Hendrick's, Aviation, and Monkey 47 pioneered this movement."},
    {heading:"Genever",body:"The Dutch/Belgian ancestor of gin. Made with malt wine (like unaged whisky) plus juniper. Richer, maltier, sippable neat. Two styles: oude (old, maltier) and jonge (young, lighter)."},
  ]},
  {slug:"how-to-taste-gin",title:"How to Taste Gin",subtitle:"Neat first, then with tonic — discover the botanicals.",kicker:"Do a tasting",sections:[
    {heading:"Set up",body:"Pour 15-20ml neat in a tulip-shaped glass. Have good tonic water and garnishes ready for a second pass. Taste lighter gins first, navy strength last."},
    {heading:"Look",body:"Most gin is clear. A tint usually means time in a cask or added fruit. Swirl and watch the legs — slower legs hint at a richer, oilier gin."},
    {heading:"Nose",body:"Swirl gently and nose with mouth open. Look for juniper (piney, resinous), citrus (lemon, orange, grapefruit), spice (coriander, cardamom, pepper), floral (lavender, rose, chamomile) and earthy (angelica, orris root)."},
    {heading:"Taste",body:"Take a small sip and let it coat your tongue. Notice how botanicals arrive in waves — juniper first? Citrus? How oily or dry is the texture?"},
    {heading:"Finish",body:"Swallow and breathe out gently. What lingers, and for how long? Rate clarity of botanicals, balance, complexity and finish."},
    {heading:"With tonic",body:"Mix one part gin with two or three parts tonic. Tonic brings out different botanicals. Match the garnish to the gin: citrus for dry, cucumber for floral, rosemary for herbal."},
  ]},
];
export const articleBySlug=(slug:string)=>articles.find(a=>a.slug===slug);
export interface StyleGuide{wineType:string;description:string;profile:string;accent:string;}
export const wineTypeGuides:StyleGuide[]=[
  {wineType:"London Dry",description:"Juniper-dominant, no post-distillation sweeteners",profile:"Bold, dry, classic — the backbone of a perfect G&T.",accent:"#2E8B57"},
  {wineType:"Plymouth",description:"Softer and earthier, made in Plymouth",profile:"Earthy, aromatic, subtly sweet — one distillery, one style.",accent:"#4682B4"},
  {wineType:"Old Tom",description:"Lightly sweetened, historical bridge to genever",profile:"Round, slightly sweet — perfect for a Tom Collins.",accent:"#DAA520"},
  {wineType:"Navy Strength",description:"Traditionally 57% ABV or more — gunpowder proof",profile:"Intense, bold, warming — handles dilution beautifully in cocktails.",accent:"#1C2951"},
  {wineType:"Contemporary",description:"Juniper balanced with or behind other botanicals",profile:"Creative, diverse — cucumber, lavender, yuzu, and beyond.",accent:"#7B68EE"},
  {wineType:"Barrel-Aged",description:"Rested in oak casks after distillation",profile:"Warm, vanilla, spice — gin meets whisky influence.",accent:"#A0522D"},
  {wineType:"Genever",description:"Dutch/Belgian ancestor — malt wine base + juniper",profile:"Rich, malty, sippable — gin's original form.",accent:"#6B8E23"},
  {wineType:"Sloe Gin",description:"Sloe berries macerated in gin — a liqueur",profile:"Sweet, berry, warming — the autumn classic.",accent:"#8B008B"},
];
