/* ===== Your content: edit this part ===== */
const SITE_NAME = "frs_shots";
// Gallery photos: add photos: ["images/a.jpg", "images/b.jpg"] to a collection.
// Add image: "images/photo.jpg" to any item to replace its placeholder colour.
const COLLECTIONS = [
  {title:"Pre-Convo: Fifiy and Friends", type:"Pre-Convo", date:"Convocation", colors:["#C2DED1","#354259"],
   image:"images/Pre-Convo Fifiy & Friends/50-DSC06973.jpg",
   photos: [
  "images/Pre-Convo Fifiy & Friends/1-DSC06654.jpg",
  "images/Pre-Convo Fifiy & Friends/2-DSC06656.jpg",
  "images/Pre-Convo Fifiy & Friends/3-DSC06669.jpg",
  "images/Pre-Convo Fifiy & Friends/4-DSC06684.jpg",
  "images/Pre-Convo Fifiy & Friends/5-DSC06701.jpg",
  "images/Pre-Convo Fifiy & Friends/6-DSC06710.jpg",
  "images/Pre-Convo Fifiy & Friends/7-DSC06715.jpg",
  "images/Pre-Convo Fifiy & Friends/8-DSC06721.jpg",
  "images/Pre-Convo Fifiy & Friends/9-DSC06722.jpg",
  "images/Pre-Convo Fifiy & Friends/10-DSC06723.jpg",
  "images/Pre-Convo Fifiy & Friends/11-DSC06727.jpg",
  "images/Pre-Convo Fifiy & Friends/12-DSC06731.jpg",
  "images/Pre-Convo Fifiy & Friends/13-DSC06771.jpg",
  "images/Pre-Convo Fifiy & Friends/14-DSC06775.jpg",
  "images/Pre-Convo Fifiy & Friends/15-DSC06780.jpg",
  "images/Pre-Convo Fifiy & Friends/16-DSC06781.jpg",
  "images/Pre-Convo Fifiy & Friends/17-DSC06785.jpg",
  "images/Pre-Convo Fifiy & Friends/18-DSC06793.jpg",
  "images/Pre-Convo Fifiy & Friends/19-DSC06797.jpg",
  "images/Pre-Convo Fifiy & Friends/20-DSC06803.jpg",
  "images/Pre-Convo Fifiy & Friends/21-DSC06825.jpg",
  "images/Pre-Convo Fifiy & Friends/22-DSC06831.jpg",
  "images/Pre-Convo Fifiy & Friends/23-DSC06832.jpg",
  "images/Pre-Convo Fifiy & Friends/24-DSC06844.jpg",
  "images/Pre-Convo Fifiy & Friends/25-DSC06847.jpg",
  "images/Pre-Convo Fifiy & Friends/26-DSC06854.jpg",
  "images/Pre-Convo Fifiy & Friends/27-DSC06856.jpg",
  "images/Pre-Convo Fifiy & Friends/28-DSC06862.jpg",
  "images/Pre-Convo Fifiy & Friends/29-DSC06864.jpg",
  "images/Pre-Convo Fifiy & Friends/30-DSC06876.jpg",
  "images/Pre-Convo Fifiy & Friends/31-DSC06877.jpg",
  "images/Pre-Convo Fifiy & Friends/32-DSC06882.jpg",
  "images/Pre-Convo Fifiy & Friends/33-DSC06886.jpg",
  "images/Pre-Convo Fifiy & Friends/34-DSC06897.jpg",
  "images/Pre-Convo Fifiy & Friends/35-DSC06898.jpg",
  "images/Pre-Convo Fifiy & Friends/36-DSC06910.jpg",
  "images/Pre-Convo Fifiy & Friends/37-DSC06918.jpg",
  "images/Pre-Convo Fifiy & Friends/38-DSC06919.jpg",
  "images/Pre-Convo Fifiy & Friends/39-DSC06925.jpg",
  "images/Pre-Convo Fifiy & Friends/40-DSC06927.jpg",
  "images/Pre-Convo Fifiy & Friends/41-DSC06931.jpg",
  "images/Pre-Convo Fifiy & Friends/42-DSC06937.jpg",
  "images/Pre-Convo Fifiy & Friends/43-DSC06941.jpg",
  "images/Pre-Convo Fifiy & Friends/44-DSC06946.jpg",
  "images/Pre-Convo Fifiy & Friends/45-DSC06949.jpg",
  "images/Pre-Convo Fifiy & Friends/46-DSC06952.jpg",
  "images/Pre-Convo Fifiy & Friends/47-DSC06956.jpg",
  "images/Pre-Convo Fifiy & Friends/48-DSC06961.jpg",
  "images/Pre-Convo Fifiy & Friends/49-DSC06964.jpg",
  "images/Pre-Convo Fifiy & Friends/50-DSC06973.jpg",
  "images/Pre-Convo Fifiy & Friends/51-DSC06982.jpg",
  "images/Pre-Convo Fifiy & Friends/52-DSC06987.jpg",
  "images/Pre-Convo Fifiy & Friends/53-DSC06992.jpg",
  "images/Pre-Convo Fifiy & Friends/54-DSC06995.jpg",
  "images/Pre-Convo Fifiy & Friends/55-DSC07000.jpg",
  "images/Pre-Convo Fifiy & Friends/56-DSC07003.jpg",
  "images/Pre-Convo Fifiy & Friends/57-DSC07005.jpg",
  "images/Pre-Convo Fifiy & Friends/58-DSC07015.jpg",
  "images/Pre-Convo Fifiy & Friends/59-DSC07026.jpg",
  "images/Pre-Convo Fifiy & Friends/60-DSC07113.jpg",
  "images/Pre-Convo Fifiy & Friends/61-DSC07149.jpg",
  "images/Pre-Convo Fifiy & Friends/62-DSC07158.jpg",
  "images/Pre-Convo Fifiy & Friends/63-DSC07170.jpg",
  "images/Pre-Convo Fifiy & Friends/64-DSC07171.jpg",
  "images/Pre-Convo Fifiy & Friends/65-DSC07174.jpg",
  "images/Pre-Convo Fifiy & Friends/66-DSC07186.jpg"
]
  },
  {title:"Post-Convo: Fifiy", type:"Post-Convo", date:"Convocation", colors:["#ECE5C7","#354259"],
  image:"images/Post-Convo Fifiy/8-DSC06347.jpg",
  photos: [
  "images/Post-Convo Fifiy/1-DSC06316.jpg",
  "images/Post-Convo Fifiy/2-DSC06321.jpg",
  "images/Post-Convo Fifiy/3-DSC06327.jpg",
  "images/Post-Convo Fifiy/4-DSC06332.jpg",
  "images/Post-Convo Fifiy/5-DSC06334.jpg",
  "images/Post-Convo Fifiy/6-DSC06340.jpg",
  "images/Post-Convo Fifiy/7-DSC06341.jpg",
  "images/Post-Convo Fifiy/8-DSC06347.jpg",
  "images/Post-Convo Fifiy/9-DSC06349.jpg",
  "images/Post-Convo Fifiy/10-DSC06351.jpg",
  "images/Post-Convo Fifiy/11-DSC06354.jpg",
  "images/Post-Convo Fifiy/12-DSC06357.jpg",
  "images/Post-Convo Fifiy/13-DSC06358.jpg",
  "images/Post-Convo Fifiy/14-DSC06360.jpg",
  "images/Post-Convo Fifiy/15-DSC06364.jpg",
  "images/Post-Convo Fifiy/16-DSC06368.jpg",
  "images/Post-Convo Fifiy/17-DSC06369.jpg",
  "images/Post-Convo Fifiy/18-DSC06377.jpg",
  "images/Post-Convo Fifiy/19-DSC06381.jpg",
  "images/Post-Convo Fifiy/20-DSC06387.jpg",
  "images/Post-Convo Fifiy/21-DSC06390.jpg",
  "images/Post-Convo Fifiy/22-DSC06392.jpg",
  "images/Post-Convo Fifiy/23-DSC06395.jpg",
  "images/Post-Convo Fifiy/24-DSC06396.jpg",
  "images/Post-Convo Fifiy/25-DSC06402.jpg",
  "images/Post-Convo Fifiy/26-DSC06410.jpg",
  "images/Post-Convo Fifiy/27-DSC06416.jpg",
  "images/Post-Convo Fifiy/28-DSC06418.jpg",
  "images/Post-Convo Fifiy/29-DSC06425.jpg",
  "images/Post-Convo Fifiy/30-DSC06427.jpg",
  "images/Post-Convo Fifiy/31-DSC06431.jpg",
  "images/Post-Convo Fifiy/32-DSC06437.jpg",
  "images/Post-Convo Fifiy/33-DSC06452.jpg",
  "images/Post-Convo Fifiy/34-DSC06466.jpg",
  "images/Post-Convo Fifiy/35-DSC06470.jpg",
  "images/Post-Convo Fifiy/36-DSC06474.jpg",
  "images/Post-Convo Fifiy/37-DSC06487.jpg",
  "images/Post-Convo Fifiy/38-DSC06507.jpg",
  "images/Post-Convo Fifiy/39-DSC06519.jpg",
  "images/Post-Convo Fifiy/40-DSC06541.jpg",
  "images/Post-Convo Fifiy/41-DSC06544.jpg",
  "images/Post-Convo Fifiy/42-DSC06551.jpg",
  "images/Post-Convo Fifiy/43-DSC06561.jpg",
  "images/Post-Convo Fifiy/44-DSC06566.jpg",
  "images/Post-Convo Fifiy/45-DSC06568.jpg",
  "images/Post-Convo Fifiy/46-DSC06575.jpg",
  "images/Post-Convo Fifiy/47-DSC06580.jpg",
  "images/Post-Convo Fifiy/48-DSC06582.jpg",
  "images/Post-Convo Fifiy/49-DSC06592.jpg",
  "images/Post-Convo Fifiy/50-DSC06597.jpg",
  "images/Post-Convo Fifiy/51-DSC06599.jpg",
  "images/Post-Convo Fifiy/52-DSC06601.jpg",
  "images/Post-Convo Fifiy/53-DSC06602.jpg",
  "images/Post-Convo Fifiy/54-DSC06617.jpg",
  "images/Post-Convo Fifiy/55-DSC06628.jpg",
  "images/Post-Convo Fifiy/56-DSC06632.jpg"
]
  },
  {title:"Post-Convo: Rania", type:"Post-Convo", date:"Convocation", colors:["#CDC2AE","#354259"],
  image:"images/Post-Convo Rania/14-DSC06158.jpg",
  photos: [
  "images/Post-Convo Rania/1-DSC06096.jpg",
  "images/Post-Convo Rania/2-DSC06099.jpg",
  "images/Post-Convo Rania/3-DSC06101.jpg",
  "images/Post-Convo Rania/4-DSC06116.jpg",
  "images/Post-Convo Rania/5-DSC06119.jpg",
  "images/Post-Convo Rania/6-DSC06123.jpg",
  "images/Post-Convo Rania/7-DSC06126.jpg",
  "images/Post-Convo Rania/8-DSC06130.jpg",
  "images/Post-Convo Rania/9-DSC06132.jpg",
  "images/Post-Convo Rania/10-DSC06135.jpg",
  "images/Post-Convo Rania/11-DSC06145.jpg",
  "images/Post-Convo Rania/12-DSC06147.jpg",
  "images/Post-Convo Rania/13-DSC06151.jpg",
  "images/Post-Convo Rania/14-DSC06158.jpg",
  "images/Post-Convo Rania/15-DSC06160.jpg",
  "images/Post-Convo Rania/16-DSC06163.jpg",
  "images/Post-Convo Rania/17-DSC06171.jpg",
  "images/Post-Convo Rania/18-DSC06212.jpg",
  "images/Post-Convo Rania/19-DSC06216.jpg",
  "images/Post-Convo Rania/20-DSC06220.jpg",
  "images/Post-Convo Rania/21-DSC06223.jpg",
  "images/Post-Convo Rania/22-DSC06226.jpg",
  "images/Post-Convo Rania/23-DSC06228.jpg",
  "images/Post-Convo Rania/24-DSC06229.jpg",
  "images/Post-Convo Rania/25-DSC06254.jpg",
  "images/Post-Convo Rania/26-DSC06256.jpg",
  "images/Post-Convo Rania/27-DSC06258.jpg",
  "images/Post-Convo Rania/28-DSC06260.jpg",
  "images/Post-Convo Rania/29-DSC06261.jpg",
  "images/Post-Convo Rania/30-DSC06263.jpg",
  "images/Post-Convo Rania/31-DSC06264.jpg",
  "images/Post-Convo Rania/32-DSC06269.jpg",
  "images/Post-Convo Rania/33-DSC06272.jpg",
  "images/Post-Convo Rania/34-DSC06277.jpg",
  "images/Post-Convo Rania/35-DSC06279.jpg",
  "images/Post-Convo Rania/36-DSC06282.jpg",
  "images/Post-Convo Rania/37-DSC06307.jpg"
]
  },
  {title:"NxGV Challenge (Bootcamp)", type:"Corporate", date:"Corporate", colors:["#C2DED1","#354259"],
  image:"images/NxGV Challenge Bootcamp/19-DSC03843.jpg",
  photos: [
  "images/NxGV Challenge Bootcamp/1-DSC03897.jpg",
  "images/NxGV Challenge Bootcamp/2-DSC03897.jpg",
  "images/NxGV Challenge Bootcamp/3-DSC03893.jpg",
  "images/NxGV Challenge Bootcamp/4-DSC03889.jpg",
  "images/NxGV Challenge Bootcamp/5-DSC03885.jpg",
  "images/NxGV Challenge Bootcamp/6-DSC03881.jpg",
  "images/NxGV Challenge Bootcamp/7-DSC03879.jpg",
  "images/NxGV Challenge Bootcamp/8-DSC03873.jpg",
  "images/NxGV Challenge Bootcamp/9-DSC03872.jpg",
  "images/NxGV Challenge Bootcamp/10-DSC03867.jpg",
  "images/NxGV Challenge Bootcamp/11-DSC03866.jpg",
  "images/NxGV Challenge Bootcamp/12-DSC03860.jpg",
  "images/NxGV Challenge Bootcamp/13-DSC03858.jpg",
  "images/NxGV Challenge Bootcamp/14-DSC03855.jpg",
  "images/NxGV Challenge Bootcamp/15-DSC03853.jpg",
  "images/NxGV Challenge Bootcamp/16-DSC03852.jpg",
  "images/NxGV Challenge Bootcamp/17-DSC03845.jpg",
  "images/NxGV Challenge Bootcamp/18-DSC03844.jpg",
  "images/NxGV Challenge Bootcamp/19-DSC03843.jpg",
  "images/NxGV Challenge Bootcamp/20-DSC03835.jpg",
  "images/NxGV Challenge Bootcamp/21-DSC03834.jpg",
  "images/NxGV Challenge Bootcamp/22-DSC03833.jpg",
  "images/NxGV Challenge Bootcamp/23-DSC03826.jpg",
  "images/NxGV Challenge Bootcamp/24-DSC03820.jpg",
  "images/NxGV Challenge Bootcamp/25-DSC03812.jpg",
  "images/NxGV Challenge Bootcamp/26-DSC03810.jpg",
  "images/NxGV Challenge Bootcamp/27-DSC03806.jpg",
  "images/NxGV Challenge Bootcamp/28-DSC03804.jpg",
  "images/NxGV Challenge Bootcamp/29-DSC03801.jpg",
  "images/NxGV Challenge Bootcamp/30-DSC03800.jpg",
  "images/NxGV Challenge Bootcamp/31-DSC03795.jpg",
  "images/NxGV Challenge Bootcamp/32-DSC03792.jpg",
  "images/NxGV Challenge Bootcamp/33-DSC03790.jpg",
  "images/NxGV Challenge Bootcamp/34-DSC03785.jpg",
  "images/NxGV Challenge Bootcamp/35-DSC03782.jpg",
  "images/NxGV Challenge Bootcamp/36-DSC03781.jpg",
  "images/NxGV Challenge Bootcamp/37-DSC03776.jpg",
  "images/NxGV Challenge Bootcamp/38-DSC03775.jpg",
  "images/NxGV Challenge Bootcamp/39-DSC03768.jpg",
  "images/NxGV Challenge Bootcamp/40-DSC03756.jpg",
  "images/NxGV Challenge Bootcamp/41-DSC03744.jpg",
  "images/NxGV Challenge Bootcamp/42-DSC03739.jpg",
  "images/NxGV Challenge Bootcamp/43-DSC03737.jpg",
  "images/NxGV Challenge Bootcamp/44-DSC03735.jpg",
  "images/NxGV Challenge Bootcamp/45-DSC03722.jpg",
  "images/NxGV Challenge Bootcamp/46-DSC03721.jpg",
  "images/NxGV Challenge Bootcamp/47-DSC03716.jpg",
  "images/NxGV Challenge Bootcamp/48-DSC03703.jpg",
  "images/NxGV Challenge Bootcamp/49-DSC03698.jpg",
  "images/NxGV Challenge Bootcamp/50-DSC03682.jpg",
  "images/NxGV Challenge Bootcamp/51-DSC03680.jpg",
  "images/NxGV Challenge Bootcamp/52-DSC03673.jpg",
  "images/NxGV Challenge Bootcamp/53-DSC03670.jpg",
  "images/NxGV Challenge Bootcamp/54-DSC03666.jpg",
  "images/NxGV Challenge Bootcamp/55-DSC03662.jpg",
  "images/NxGV Challenge Bootcamp/56-DSC03657.jpg",
  "images/NxGV Challenge Bootcamp/57-DSC03652.jpg",
  "images/NxGV Challenge Bootcamp/58-DSC03647.jpg",
  "images/NxGV Challenge Bootcamp/59-DSC03638.jpg",
  "images/NxGV Challenge Bootcamp/60-DSC03637.jpg",
  "images/NxGV Challenge Bootcamp/61-DSC03634.jpg",
  "images/NxGV Challenge Bootcamp/62-DSC03631.jpg",
  "images/NxGV Challenge Bootcamp/63-DSC03628.jpg",
  "images/NxGV Challenge Bootcamp/64-DSC03619.jpg",
  "images/NxGV Challenge Bootcamp/65-DSC03613.jpg",
  "images/NxGV Challenge Bootcamp/66-DSC03609.jpg",
  "images/NxGV Challenge Bootcamp/67-DSC03608.jpg",
  "images/NxGV Challenge Bootcamp/68-DSC03607.jpg",
  "images/NxGV Challenge Bootcamp/69-DSC03596.jpg",
  "images/NxGV Challenge Bootcamp/70-DSC03593.jpg",
  "images/NxGV Challenge Bootcamp/71-DSC03590.jpg",
  "images/NxGV Challenge Bootcamp/72-DSC03586.jpg",
  "images/NxGV Challenge Bootcamp/73-DSC03583.jpg",
  "images/NxGV Challenge Bootcamp/74-DSC03577.jpg",
  "images/NxGV Challenge Bootcamp/75-DSC03569.jpg",
  "images/NxGV Challenge Bootcamp/76-DSC03555.jpg",
  "images/NxGV Challenge Bootcamp/77-DSC03548.jpg",
  "images/NxGV Challenge Bootcamp/78-DSC03546.jpg",
  "images/NxGV Challenge Bootcamp/79-DSC03545.jpg",
  "images/NxGV Challenge Bootcamp/80-DSC03542.jpg",
  "images/NxGV Challenge Bootcamp/81-DSC03540.jpg",
  "images/NxGV Challenge Bootcamp/82-DSC03527.jpg",
  "images/NxGV Challenge Bootcamp/83-DSC03523.jpg",
  "images/NxGV Challenge Bootcamp/84-DSC03518.jpg",
  "images/NxGV Challenge Bootcamp/85-DSC03516.jpg",
  "images/NxGV Challenge Bootcamp/86-DSC03514.jpg",
  "images/NxGV Challenge Bootcamp/87-DSC03512.jpg",
  "images/NxGV Challenge Bootcamp/88-DSC03502.jpg",
  "images/NxGV Challenge Bootcamp/89-DSC03501.jpg",
  "images/NxGV Challenge Bootcamp/90-DSC03499.jpg",
  "images/NxGV Challenge Bootcamp/91-DSC03498.jpg",
  "images/NxGV Challenge Bootcamp/92-DSC03497.jpg",
  "images/NxGV Challenge Bootcamp/93-DSC03496.jpg",
  "images/NxGV Challenge Bootcamp/94-DSC03493.jpg",
  "images/NxGV Challenge Bootcamp/95-DSC03486.jpg",
  "images/NxGV Challenge Bootcamp/96-DSC03482.jpg",
  "images/NxGV Challenge Bootcamp/97-DSC03480.jpg",
  "images/NxGV Challenge Bootcamp/98-DSC03477.jpg",
  "images/NxGV Challenge Bootcamp/99-DSC03476.jpg",
  "images/NxGV Challenge Bootcamp/100-DSC03474.jpg",
  "images/NxGV Challenge Bootcamp/101-DSC03470.jpg",
  "images/NxGV Challenge Bootcamp/102-DSC03469.jpg",
  "images/NxGV Challenge Bootcamp/103-DSC03468.jpg",
  "images/NxGV Challenge Bootcamp/104-DSC03462.jpg",
  "images/NxGV Challenge Bootcamp/105-DSC03459.jpg",
  "images/NxGV Challenge Bootcamp/106-DSC03453.jpg",
  "images/NxGV Challenge Bootcamp/107-DSC03452.jpg",
  "images/NxGV Challenge Bootcamp/108-DSC03438.jpg",
  "images/NxGV Challenge Bootcamp/109-DSC03436.jpg",
  "images/NxGV Challenge Bootcamp/110-DSC03436.jpg"
]
  },
  {title:"NxGV Challenge", type:"Corporate", date:"Corporate", colors:["#C2DED1","#354259"],
  image:"images/NxGV Challenge/46-DSC01537.jpg",
  photos: [
  "images/NxGV Challenge/1-DSC00750.jpg",
  "images/NxGV Challenge/1-DSC01801.jpg",
  "images/NxGV Challenge/1-DSC04590.jpg",
  "images/NxGV Challenge/2-DSC00754.jpg",
  "images/NxGV Challenge/2-DSC01809.jpg",
  "images/NxGV Challenge/2-DSC04720.jpg",
  "images/NxGV Challenge/3-DSC00790.jpg",
  "images/NxGV Challenge/3-DSC01814.jpg",
  "images/NxGV Challenge/3-DSC04762.jpg",
  "images/NxGV Challenge/4-DSC00802.jpg",
  "images/NxGV Challenge/4-DSC01828.jpg",
  "images/NxGV Challenge/4-DSC04862.jpg",
  "images/NxGV Challenge/5-DSC00814.jpg",
  "images/NxGV Challenge/5-DSC01834.jpg",
  "images/NxGV Challenge/5-DSC04863.jpg",
  "images/NxGV Challenge/6-DSC00846.jpg",
  "images/NxGV Challenge/6-DSC01846.jpg",
  "images/NxGV Challenge/6-DSC04866.jpg",
  "images/NxGV Challenge/7-DSC00852.jpg",
  "images/NxGV Challenge/7-DSC01978.jpg",
  "images/NxGV Challenge/7-DSC04873.jpg",
  "images/NxGV Challenge/8-DSC00864.jpg",
  "images/NxGV Challenge/8-DSC02017.jpg",
  "images/NxGV Challenge/8-DSC04884.jpg",
  "images/NxGV Challenge/9-DSC00866.jpg",
  "images/NxGV Challenge/9-DSC02034.jpg",
  "images/NxGV Challenge/9-DSC04896.jpg",
  "images/NxGV Challenge/10-DSC00871.jpg",
  "images/NxGV Challenge/10-DSC02074.jpg",
  "images/NxGV Challenge/10-DSC04898.jpg",
  "images/NxGV Challenge/11-DSC00890.jpg",
  "images/NxGV Challenge/11-DSC02251.jpg",
  "images/NxGV Challenge/11-DSC04940.jpg",
  "images/NxGV Challenge/12-DSC00894.jpg",
  "images/NxGV Challenge/12-DSC02325.jpg",
  "images/NxGV Challenge/12-DSC04966.jpg",
  "images/NxGV Challenge/13-DSC00907.jpg",
  "images/NxGV Challenge/13-DSC02344.jpg",
  "images/NxGV Challenge/13-DSC04971.jpg",
  "images/NxGV Challenge/14-DSC00930.jpg",
  "images/NxGV Challenge/14-DSC02347.jpg",
  "images/NxGV Challenge/14-DSC04996.jpg",
  "images/NxGV Challenge/15-DSC00954.jpg",
  "images/NxGV Challenge/15-DSC02359.jpg",
  "images/NxGV Challenge/15-DSC05036.jpg",
  "images/NxGV Challenge/16-DSC00979.jpg",
  "images/NxGV Challenge/16-DSC02370.jpg",
  "images/NxGV Challenge/16-DSC05074.jpg",
  "images/NxGV Challenge/17-DSC01026.jpg",
  "images/NxGV Challenge/17-DSC02376.jpg",
  "images/NxGV Challenge/17-DSC05100.jpg",
  "images/NxGV Challenge/18-DSC01030.jpg",
  "images/NxGV Challenge/18-DSC02489.jpg",
  "images/NxGV Challenge/18-DSC05141.jpg",
  "images/NxGV Challenge/19-DSC01046.jpg",
  "images/NxGV Challenge/19-DSC02756.jpg",
  "images/NxGV Challenge/19-DSC05239.jpg",
  "images/NxGV Challenge/20-DSC01091.jpg",
  "images/NxGV Challenge/20-DSC02765.jpg",
  "images/NxGV Challenge/20-DSC05270.jpg",
  "images/NxGV Challenge/21-DSC01099.jpg",
  "images/NxGV Challenge/21-DSC02938.jpg",
  "images/NxGV Challenge/21-DSC05296.jpg",
  "images/NxGV Challenge/22-DSC01122.jpg",
  "images/NxGV Challenge/22-DSC03313.jpg",
  "images/NxGV Challenge/22-DSC05306.jpg",
  "images/NxGV Challenge/23-DSC01126.jpg",
  "images/NxGV Challenge/23-DSC03676.jpg",
  "images/NxGV Challenge/23-DSC05310.jpg",
  "images/NxGV Challenge/24-DSC01130.jpg",
  "images/NxGV Challenge/24-DSC03748.jpg",
  "images/NxGV Challenge/24-DSC05336.jpg",
  "images/NxGV Challenge/25-DSC01142.jpg",
  "images/NxGV Challenge/25-DSC03821.jpg",
  "images/NxGV Challenge/25-DSC05341.jpg",
  "images/NxGV Challenge/26-DSC01154.jpg",
  "images/NxGV Challenge/26-DSC03980.jpg",
  "images/NxGV Challenge/26-DSC05348.jpg",
  "images/NxGV Challenge/27-DSC01159.jpg",
  "images/NxGV Challenge/27-DSC04065.jpg",
  "images/NxGV Challenge/27-DSC05360.jpg",
  "images/NxGV Challenge/28-DSC01170.jpg",
  "images/NxGV Challenge/28-DSC04095.jpg",
  "images/NxGV Challenge/28-DSC05364.jpg",
  "images/NxGV Challenge/29-DSC01174.jpg",
  "images/NxGV Challenge/29-DSC04102.jpg",
  "images/NxGV Challenge/29-DSC05368.jpg",
  "images/NxGV Challenge/30-DSC01244.jpg",
  "images/NxGV Challenge/30-DSC04231.jpg",
  "images/NxGV Challenge/30-DSC05399.jpg",
  "images/NxGV Challenge/31-DSC01256.jpg",
  "images/NxGV Challenge/31-DSC04277.jpg",
  "images/NxGV Challenge/31-DSC05406.jpg",
  "images/NxGV Challenge/32-DSC01258.jpg",
  "images/NxGV Challenge/32-DSC04389.jpg",
  "images/NxGV Challenge/32-DSC05421.jpg",
  "images/NxGV Challenge/33-DSC01264.jpg",
  "images/NxGV Challenge/33-DSC04398.jpg",
  "images/NxGV Challenge/33-DSC05441.jpg",
  "images/NxGV Challenge/34-DSC01273.jpg",
  "images/NxGV Challenge/34-DSC04403.jpg",
  "images/NxGV Challenge/34-DSC05453.jpg",
  "images/NxGV Challenge/35-DSC01278.jpg",
  "images/NxGV Challenge/35-DSC04414.jpg",
  "images/NxGV Challenge/35-DSC05467.jpg",
  "images/NxGV Challenge/36-DSC01295.jpg",
  "images/NxGV Challenge/36-DSC04436.jpg",
  "images/NxGV Challenge/36-DSC05477.jpg",
  "images/NxGV Challenge/37-DSC01308.jpg",
  "images/NxGV Challenge/37-DSC04443.jpg",
  "images/NxGV Challenge/37-DSC05489.jpg",
  "images/NxGV Challenge/38-DSC01320.jpg",
  "images/NxGV Challenge/38-DSC04478.jpg",
  "images/NxGV Challenge/38-DSC05494.jpg",
  "images/NxGV Challenge/39-DSC01326.jpg",
  "images/NxGV Challenge/39-DSC04483.jpg",
  "images/NxGV Challenge/39-DSC05499.jpg",
  "images/NxGV Challenge/40-DSC01343.jpg",
  "images/NxGV Challenge/40-DSC04510.jpg",
  "images/NxGV Challenge/40-DSC05512.jpg",
  "images/NxGV Challenge/41-DSC01362.jpg",
  "images/NxGV Challenge/41-DSC04538.jpg",
  "images/NxGV Challenge/41-DSC05514.jpg",
  "images/NxGV Challenge/42-DSC01373.jpg",
  "images/NxGV Challenge/42-DSC04547.jpg",
  "images/NxGV Challenge/42-DSC05528.jpg",
  "images/NxGV Challenge/43-DSC01382.jpg",
  "images/NxGV Challenge/43-DSC04567.jpg",
  "images/NxGV Challenge/43-DSC05536.jpg",
  "images/NxGV Challenge/44-DSC01449.jpg",
  "images/NxGV Challenge/44-DSC05542.jpg",
  "images/NxGV Challenge/45-DSC01529.jpg",
  "images/NxGV Challenge/45-DSC05548.jpg",
  "images/NxGV Challenge/46-DSC01537.jpg",
  "images/NxGV Challenge/46-DSC05552.jpg",
  "images/NxGV Challenge/47-DSC01538.jpg",
  "images/NxGV Challenge/47-DSC05557.jpg",
  "images/NxGV Challenge/48-DSC01545.jpg",
  "images/NxGV Challenge/48-DSC05582.jpg",
  "images/NxGV Challenge/49-DSC01613.jpg",
  "images/NxGV Challenge/49-DSC05598.jpg",
  "images/NxGV Challenge/50-DSC01720.jpg",
  "images/NxGV Challenge/50-DSC05609.jpg",
  "images/NxGV Challenge/51-DSC01767.jpg",
  "images/NxGV Challenge/51-DSC05617.jpg",
  "images/NxGV Challenge/52-DSC01789.jpg",
  "images/NxGV Challenge/52-DSC05625.jpg",
  "images/NxGV Challenge/53-DSC05644.jpg",
  "images/NxGV Challenge/54-DSC05645.jpg",
  "images/NxGV Challenge/55-DSC05660.jpg",
  "images/NxGV Challenge/56-DSC05677.jpg",
  "images/NxGV Challenge/57-DSC05702.jpg",
  "images/NxGV Challenge/58-DSC05703.jpg",
  "images/NxGV Challenge/59-DSC05717.jpg",
  "images/NxGV Challenge/60-DSC05853.jpg",
  "images/NxGV Challenge/61-DSC05881.jpg",
  "images/NxGV Challenge/62-DSC05891.jpg",
  "images/NxGV Challenge/63-DSC05895.jpg",
  "images/NxGV Challenge/64-DSC05897.jpg",
  "images/NxGV Challenge/65-DSC05902.jpg",
  "images/NxGV Challenge/66-DSC05910.jpg",
  "images/NxGV Challenge/67-DSC05920.jpg",
  "images/NxGV Challenge/68-DSC05928.jpg",
  "images/NxGV Challenge/69-DSC05935.jpg",
  "images/NxGV Challenge/70-DSC05936.jpg",
  "images/NxGV Challenge/71-DSC05938.jpg",
  "images/NxGV Challenge/72-DSC05941.jpg",
  "images/NxGV Challenge/73-DSC05950.jpg",
  "images/NxGV Challenge/74-DSC05966.jpg",
  "images/NxGV Challenge/75-DSC05981.jpg",
  "images/NxGV Challenge/76-DSC05999.jpg",
  "images/NxGV Challenge/77-DSC06000.jpg",
  "images/NxGV Challenge/78-DSC06008.jpg"
]
  },
//   {title:"Raya '26", type:"Portraits", date:"Portraits", colors:["#ECE5C7","#354259"],
//   image:"images/Raya '26/DSC09971.jpg",
//   photos: [
//   "images/Raya '26/DSC00002.jpg",
//   "images/Raya '26/DSC00003.jpg",
//   "images/Raya '26/DSC00007.jpg",
//   "images/Raya '26/DSC00013.jpg",
//   "images/Raya '26/DSC00014.jpg",
//   "images/Raya '26/DSC00017.jpg",
//   "images/Raya '26/DSC00019.jpg",
//   "images/Raya '26/DSC00020.jpg",
//   "images/Raya '26/DSC00023.jpg",
//   "images/Raya '26/DSC00024.jpg",
//   "images/Raya '26/DSC00026.jpg",
//   "images/Raya '26/DSC00034.jpg",
//   "images/Raya '26/DSC00039.jpg",
//   "images/Raya '26/DSC00044.jpg",
//   "images/Raya '26/DSC00048.jpg",
//   "images/Raya '26/DSC00050.jpg",
//   "images/Raya '26/DSC09843.jpg",
//   "images/Raya '26/DSC09846.jpg",
//   "images/Raya '26/DSC09849.jpg",
//   "images/Raya '26/DSC09852.jpg",
//   "images/Raya '26/DSC09853.jpg",
//   "images/Raya '26/DSC09854.jpg",
//   "images/Raya '26/DSC09860.jpg",
//   "images/Raya '26/DSC09864.jpg",
//   "images/Raya '26/DSC09865.jpg",
//   "images/Raya '26/DSC09875.jpg",
//   "images/Raya '26/DSC09884.jpg",
//   "images/Raya '26/DSC09885.jpg",
//   "images/Raya '26/DSC09886.jpg",
//   "images/Raya '26/DSC09889.jpg",
//   "images/Raya '26/DSC09891.jpg",
//   "images/Raya '26/DSC09893.jpg",
//   "images/Raya '26/DSC09894.jpg",
//   "images/Raya '26/DSC09898.jpg",
//   "images/Raya '26/DSC09900.jpg",
//   "images/Raya '26/DSC09908.jpg",
//   "images/Raya '26/DSC09915.jpg",
//   "images/Raya '26/DSC09918.jpg",
//   "images/Raya '26/DSC09919.jpg",
//   "images/Raya '26/DSC09920.jpg",
//   "images/Raya '26/DSC09921.jpg",
//   "images/Raya '26/DSC09922.jpg",
//   "images/Raya '26/DSC09925.jpg",
//   "images/Raya '26/DSC09926.jpg",
//   "images/Raya '26/DSC09927.jpg",
//   "images/Raya '26/DSC09928.jpg",
//   "images/Raya '26/DSC09938.jpg",
//   "images/Raya '26/DSC09945.jpg",
//   "images/Raya '26/DSC09947.jpg",
//   "images/Raya '26/DSC09948.jpg",
//   "images/Raya '26/DSC09950.jpg",
//   "images/Raya '26/DSC09953.jpg",
//   "images/Raya '26/DSC09964.jpg",
//   "images/Raya '26/DSC09966.jpg",
//   "images/Raya '26/DSC09971.jpg",
//   "images/Raya '26/DSC09973.jpg",
//   "images/Raya '26/DSC09974.jpg",
//   "images/Raya '26/DSC09975.jpg",
//   "images/Raya '26/DSC09976.jpg",
//   "images/Raya '26/DSC09980.jpg",
//   "images/Raya '26/DSC09981.jpg",
//   "images/Raya '26/DSC09986.jpg",
//   "images/Raya '26/DSC09991.jpg",
//   "images/Raya '26/DSC09995.jpg",
//   "images/Raya '26/DSC09996.jpg",
//   "images/Raya '26/DSC09998.jpg"
// ]
//   },
//   {title:"KL Holiday", type:"Portraits", date:"Portraits", colors:["#ECE5C7","#354259"],
//   image:"images/KL Holiday/18-DSC03985.jpg",
//   photos: [
//   "images/KL Holiday/1-DSC03909.jpg",
//   "images/KL Holiday/2-DSC03912.jpg",
//   "images/KL Holiday/3-DSC03933.jpg",
//   "images/KL Holiday/4-DSC03936.jpg",
//   "images/KL Holiday/5-DSC03938.jpg",
//   "images/KL Holiday/6-DSC03940.jpg",
//   "images/KL Holiday/7-DSC03943.jpg",
//   "images/KL Holiday/8-DSC03947.jpg",
//   "images/KL Holiday/9-DSC03951.jpg",
//   "images/KL Holiday/10-DSC03953.jpg",
//   "images/KL Holiday/11-DSC03964.jpg",
//   "images/KL Holiday/12-DSC03968.jpg",
//   "images/KL Holiday/13-DSC03970.jpg",
//   "images/KL Holiday/14-DSC03974.jpg",
//   "images/KL Holiday/15-DSC03975.jpg",
//   "images/KL Holiday/16-DSC03979.jpg",
//   "images/KL Holiday/17-DSC03982.jpg",
//   "images/KL Holiday/18-DSC03985.jpg",
//   "images/KL Holiday/19-DSC03991.jpg",
//   "images/KL Holiday/20-DSC03995.jpg",
//   "images/KL Holiday/21-DSC03997.jpg",
//   "images/KL Holiday/22-DSC04000.jpg",
//   "images/KL Holiday/23-DSC04002.jpg",
//   "images/KL Holiday/24-DSC04010.jpg",
//   "images/KL Holiday/25-DSC04012.jpg",
//   "images/KL Holiday/26-DSC04015.jpg",
//   "images/KL Holiday/27-DSC04016.jpg",
//   "images/KL Holiday/28-DSC04019.jpg",
//   "images/KL Holiday/29-DSC04020.jpg",
//   "images/KL Holiday/30-DSC04029.jpg",
//   "images/KL Holiday/31-DSC04030.jpg",
//   "images/KL Holiday/32-DSC04034.jpg",
//   "images/KL Holiday/33-DSC04041.jpg",
//   "images/KL Holiday/34-DSC04044.jpg",
//   "images/KL Holiday/35-DSC04047.jpg",
//   "images/KL Holiday/36-DSC04050.jpg",
//   "images/KL Holiday/37-DSC04051.jpg",
//   "images/KL Holiday/38-DSC04053.jpg",
//   "images/KL Holiday/39-DSC04054.jpg",
//   "images/KL Holiday/40-DSC04057.jpg"
// ]
//   }
];

/* ===== Site behaviour ===== */
const $ = s => document.querySelector(s);
const art = c => c.image ? `url("${c.image}")`
  : `radial-gradient(circle at 70% 30%,${c.colors[0]},transparent 55%),linear-gradient(160deg,${c.colors[0]},${c.colors[1]})`;
const el = (tag, cls) => Object.assign(document.createElement(tag), {className: cls || ""});

$(".logo").textContent = $("h1").textContent = SITE_NAME;
$("footer").textContent = `© ${new Date().getFullYear()} ${SITE_NAME}`;

let toastTimer;
function toast(msg){
  ($("dialog")?.open ? $("dialog") : document.body).append($(".toast"));
  $(".toast").textContent = msg;
  $(".toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $(".toast").classList.remove("show"), 2500);
}

// Menu
const header = $("header"), toggle = $(".toggle");
function setMenu(open){
  header.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "Close" : "Menu";
}
toggle.onclick = () => setMenu(!header.classList.contains("open"));
document.addEventListener("keydown", e => { if(e.key === "Escape") setMenu(false); });
document.querySelectorAll("nav a").forEach(a => a.onclick = e => {
  setMenu(false);
  if(a.dataset.soon){ e.preventDefault(); toast(a.dataset.soon); }
});
const onScroll = () => {
  header.classList.toggle("solid", scrollY > 60);
  const inGallery = $("#photography").getBoundingClientRect().top < innerHeight / 2;
  document.querySelectorAll("nav a").forEach((a,i) => {
    if(i === (inGallery ? 1 : 0)) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
};
addEventListener("scroll", onScroll); onScroll();

// Cover slideshow
let current = 0, timer;
const slides = COLLECTIONS.map((c,i) => {
  const slide = el("div","slide"); slide.style.backgroundImage = art(c); $("#slides").append(slide);
  const dot = el("button"); dot.setAttribute("aria-label",`Show ${c.title}`);
  dot.onclick = () => { show(i); play(); }; $(".dots").append(dot);
  return {slide, dot};
});
function show(n){
  current = n;
  slides.forEach((s,i) => { s.slide.classList.toggle("on", i===n); s.dot.setAttribute("aria-pressed", i===n); });
}
function play(){
  clearInterval(timer);
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches) timer = setInterval(() => show((current+1)%slides.length), 5000);
}
show(0); play();

// Collection grid and filters
function render(type){
  $(".grid").replaceChildren(...COLLECTIONS.filter(c => type==="All" || c.type===type).map(c => {
    const card = el("button","card");
    card.innerHTML = `<span class="cover"><span></span></span><h3></h3><p></p>`;
    card.querySelector(".cover span").style.backgroundImage = art(c);
    card.querySelector("h3").textContent = c.title;
    card.querySelector("p").textContent = c.date;
    card.onclick = () => { location.hash = slug(c.title); };
    return card;
  }));
  document.querySelectorAll(".filters button").forEach(b => b.setAttribute("aria-pressed", b.textContent===type));
}
["All", ...new Set(COLLECTIONS.map(c => c.type))].forEach(t => {
  const b = el("button"); b.textContent = t; b.onclick = () => render(t); $(".filters").append(b);
});
render("All");

// Gallery page
function slug(t){ return t.toLowerCase().replace(/[^a-z0-9]+/g,"-"); }
let photos = [], shown = [], viewing = [], index = 0, favs = new Set(), onlyFavs = false, current_c;
function photoNode(p){
  if(p.src) return Object.assign(el("img"), {src:p.src, alt:p.alt, loading:"lazy"});
  const d = el("div","ph");
  d.style.cssText = `--r:${p.r};aspect-ratio:${p.r};background:${p.bg}`;
  d.setAttribute("role","img"); d.setAttribute("aria-label",p.alt);
  return d;
}
function openPhoto(i){
  if(!$("dialog").open){ viewing = shown; $("dialog").showModal(); }
  index = (i + viewing.length) % viewing.length;
  $("#stage").replaceChildren(photoNode(viewing[index]));
  $("#count").textContent = `${index+1} of ${viewing.length}`;
  markFav();
}
function fillGallery(c){
  const ratios = [1.5,.75,1.5,1,.75,1.5,.75,1.5,1];
  const list = c.photos || ratios.map(() => null);
  photos = list.map((src,i) => ({src, r:ratios[i%9], alt:`${c.title}, photo ${i+1}`,
    bg:`radial-gradient(circle at ${20+i*9}% ${70-i*6}%,${c.colors[0]},transparent 60%),linear-gradient(${i*40}deg,${c.colors[0]},${c.colors[1]})`}));
  $("#gallery .bg").style.backgroundImage = art(c);
  $("#gallery h2").textContent = c.title;
  $("#gallery .hero-text p").textContent = c.date;
  photos.forEach((p,i) => { p.id = i; p.colors = c.colors; p.file = `frs_shots-${slug(c.title)}-${i+1}.jpg`; });
  current_c = c; onlyFavs = false;
  try{ favs = new Set(JSON.parse(localStorage.getItem("fav:"+slug(c.title)) || "[]")); }catch{ favs = new Set(); }
  $(".bar span").textContent = `${photos.length} photos`;
  renderPhotos();
}

// Favourites (saved in the visitor's own browser)
function renderPhotos(){
  shown = onlyFavs ? photos.filter(p => favs.has(p.id)) : photos;
  $(".photos").replaceChildren(...shown.map((p,i) => {
    const item = el("div","item"), open = el("button","open"), heart = el("button","heart");
    open.append(photoNode(p)); open.onclick = () => openPhoto(i);
    const on = favs.has(p.id);
    heart.textContent = on ? "♥" : "♡";
    heart.setAttribute("aria-pressed", on);
    heart.setAttribute("aria-label", `Favourite photo ${p.id+1}`);
    heart.onclick = () => toggleFav(p.id);
    item.append(open, heart); return item;
  }));
  $("#only").textContent = `Favourites (${favs.size})`;
  $("#only").setAttribute("aria-pressed", onlyFavs);
  $(".empty").hidden = !(onlyFavs && !favs.size);
  $("#all").textContent = onlyFavs ? "Download favourites" : "Download all";
}
function markFav(){ $("#fav").textContent = favs.has(viewing[index].id) ? "♥ Favourited" : "♡ Favourite"; }
function toggleFav(id){
  favs.has(id) ? favs.delete(id) : favs.add(id);
  try{ localStorage.setItem("fav:"+slug(current_c.title), JSON.stringify([...favs])); }catch{}
  renderPhotos();
}
$("#only").onclick = () => { onlyFavs = !onlyFavs; renderPhotos(); };
$("#fav").onclick = () => { toggleFav(viewing[index].id); markFav(); };

// Downloads
async function toBlob(p){
  if(p.src){ const r = await fetch(p.src); if(!r.ok) throw new Error(); return r.blob(); }
  const cv = Object.assign(document.createElement("canvas"), {width:1200, height:Math.round(1200/p.r)});
  const x = cv.getContext("2d"), g = x.createLinearGradient(0,0,cv.width,cv.height);
  g.addColorStop(0,p.colors[0]); g.addColorStop(1,p.colors[1]);
  x.fillStyle = g; x.fillRect(0,0,cv.width,cv.height);
  return new Promise(done => cv.toBlob(done,"image/jpeg",.9));
}
function saveFile(filename, data){
  const a = Object.assign(document.createElement("a"), {href:URL.createObjectURL(data), download:filename});
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
const failed = () => toast("Download did not finish. Please try again.");
$("#save").onclick = async () => {
  const p = viewing[index];
  try{ await saveFile(p.file, await toBlob(p)); }catch{ failed(); }
};
$("#all").onclick = async () => {
  if(!shown.length) return toast("Add a favourite first.");
  const list = shown, name = slug(current_c.title);
  try{
    const zip = new JSZip();
    for(const p of list) zip.file(p.file, await toBlob(p));
    await saveFile(`frs_shots-${name}.zip`, await zip.generateAsync({type:"blob"}));
  }catch{ failed(); }
};

// Sharing
$("#share").onclick = async () => {
  try{
    if(navigator.share) await navigator.share({title:`${current_c.title} by ${SITE_NAME}`, url:location.href});
    else { await navigator.clipboard.writeText(location.href); toast("Link copied"); }
  }catch(e){ if(e.name !== "AbortError") toast("Copy the link from the address bar."); }
};
$(".view").onclick = () => $("#grid-top").scrollIntoView();
$("#close").onclick = () => $("dialog").close();
$("#prev").onclick = () => openPhoto(index-1);
$("#next").onclick = () => openPhoto(index+1);
$("dialog").addEventListener("keydown", e => {
  if(e.key==="ArrowLeft") openPhoto(index-1);
  if(e.key==="ArrowRight") openPhoto(index+1);
});
let touchX = 0;
$("dialog").addEventListener("touchstart", e => touchX = e.touches[0].clientX, {passive:true});
$("dialog").addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if(Math.abs(dx) > 50) openPhoto(index + (dx < 0 ? 1 : -1));
});

function route(){
  const hash = location.hash.slice(1);
  const c = COLLECTIONS.find(c => slug(c.title) === hash);
  $("dialog").close();
  $("#home-view").hidden = !!c;
  $("#gallery").hidden = !c;
  if(c) fillGallery(c);
  const target = !c && hash && document.getElementById(hash);
  if(target) target.scrollIntoView({behavior:"instant"});
  else scrollTo({top:0, behavior:"instant"});
  onScroll();
}
addEventListener("hashchange", route); route();
