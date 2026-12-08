// Narxlar NAMUNA. [rasmlar, nom, toifa, narx, tavsif]
const PRODUCTS=[
[[0],"Espresso Cat-Eye","women",280000,"To‘q jigarrang oval-mushuk ko‘z ramka, yashil linza"],
[[1],"Olive Slim","unisex",250000,"Ingichka to‘rtburchak zaytun rangli ramka"],
[[2],"Onyx Flat Top","men",320000,"Yassi tepali qora ramka, kulrang linza"],
[[3],"Navy Aviator","unisex",350000,"Qora metall aviator, ko‘k linza"],
[[4],"Black Clip-On","unisex",150000,"Ko‘zoynak ustiga taqiladigan to‘q linzali klips"],
[[5],"Classic Clear Black","unisex",220000,"Qora ramka, shaffof linza"],
[[6],"Ray-Ban Camera Wayfarer","unisex",950000,"Qora ramka, yashil linza, burchaklarda kamera ko‘rinishidagi detallar"],
[[7,15],"Gold Round Computer","computer",300000,"Ingichka oltinrang metall ramka, och sarg‘ish linza"],
[[8],"Tech Frame Black","computer",600000,"Qalin dastali qora ramka, shaffof linza"],
[[9],"Honey Oval","unisex",270000,"Asal rangli oval ramka, yashil linza"],
[[10],"Crystal Brown Square","men",340000,"Yarim shaffof jigarrang kvadrat ramka"],
[[11],"Amber Retro Oval","unisex",260000,"Retro oval ramka, jigarrang linza"],
[[12],"Blue Tip Rectangle","computer",290000,"Qora ramka, ko‘k dasta uchlari"],
[[13],"Golden Slim Oval","unisex",300000,"Oltinrang metall ramka, to‘q linza"],
[[14],"Rose Petite Oval","women",260000,"Kichik oval ramka, pushti-qizg‘ish linza"],
[[16],"Forest Round","unisex",280000,"Yumaloq metall ramka, to‘q yashil linza"],
[[17],"Smoke Square","men",310000,"Kvadrat ramka, tutunsimon linza"],
[[18],"Tortoise Shield","unisex",380000,"Yaxlit niqobsimon linza"],
[[21],"Royal Blue Sport","men",300000,"Ko‘k ramka, to‘q linza"],
[[22],"Matte Black Classic","unisex",240000,"Klassik qora shakl"],
[[23],"Geometric Gradient","unisex",330000,"Ko‘pburchak ramka, gradient linza"],
[[24],"Urban Matte Square","men",360000,"Mat qora ramka, gradient linza"],
[[25],"Bold Black Rectangle","unisex",270000,"Qalin to‘rtburchak qora ramka"],
[[26],"Sky Blue Oval","women",260000,"Shaffof jigarrang ramka, moviy linza"],
[[28],"Grand Hexa","women",340000,"Katta olti burchakli ramka, gradient linza"]
].map(([img,name,cat,price,desc])=>({id:img[0],img,name,cat,price,desc}));
if(typeof module!=="undefined")module.exports=PRODUCTS;
