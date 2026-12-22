// links: [scene, x %, y %, label, 'up']. box: part of the image that must stay visible.
const unit=[['Bedrooms','3'],['Bathrooms','2'],['Inside','110.2 m²'],['Covered patio','22.8 m²']];
const inUnit='Unit 03, three bedrooms';
const SCENES={
 aerial:{name:'Location',backLabel:'Location',where:'Katembe, Maputo bay',img:'aerial.webp',alt:'Aerial view of the building on its plot, with the beach and Maputo bay behind',zoom:1,at:[.5,.5],
  facts:[['Where','Katembe, Maputo'],['View','Maputo bay']],cta:['building','Fly to the building',[49,53]],links:[['building',49,53,'Ocean Views']]},
 building:{name:'The building',backLabel:'Building',where:'Katembe, Maputo bay',img:'building.webp',alt:'The Ocean Views building with the bay behind',zoom:1,at:[.5,.45],back:'aerial',
  facts:unit,cta:['roof','Enter Unit 03',[54,58]],links:[['roof',54,58,'Unit 03']]},
 roof:{name:'The apartment',backLabel:'Exit rooms',where:inUnit,img:'roof.webp',alt:'Unit 03 seen from above without its roof',box:[.25,.75],back:'building',
  facts:unit,cta:['living','Start in the living room',[60,37]],
  links:[['living',61,31,'Living'],['dining',62,47.5,'Dining'],['kitchen',40.5,54.5,'Kitchen'],['main',49,37.5,'Main bedroom'],['builtin',45,27,'Dressing','up'],['closet',33,32,'Closet'],['bath1',33,18,'Bathroom 1'],['bed2',36,66.5,'Bedroom 2'],['bath2',48.6,86,'Bathroom 2'],['bed3',61,68,'Bedroom 3']]},
 living:{room:1,name:'Living room',where:inUnit,img:'living.webp',alt:'Living room with travertine wall and bay view',at:[.5,.5],back:'roof',links:[['main',5,64,'Main bedroom'],['dining',69,84,'Dining and kitchen']]},
 dining:{room:1,name:'Dining and glass wall',where:inUnit,img:'dining.webp',alt:'Dining table beside the glass wall of the kitchen',at:[.5,.5],back:'roof',links:[['kitchen',37,66,'Kitchen'],['main',78,58,'Main bedroom'],['living',94,72,'Living room']]},
 kitchen:{room:1,name:'Kitchen',where:inUnit,img:'kitchen.webp',alt:'Kitchen in smoked oak and green marble',at:[.5,.55],back:'roof',links:[['dining',50,84,'Dining'],['bath2',22,84,'Hall and bathroom 2']]},
 main:{room:1,name:'Main bedroom',where:inUnit,img:'main.webp',alt:'Main bedroom with walnut wall and bay view',at:[.5,.55],back:'roof',links:[['builtin',20,53,'Dressing wall'],['living',45,82,'Living room']]},
 builtin:{room:1,name:'Dressing wall',where:inUnit,img:'builtin.webp',alt:'Built-in walnut wall with dressing table',at:[.45,.5],back:'roof',links:[['closet',10,78,'Closet'],['bath1',25,60,'Bathroom 1'],['main',62,80,'Bedroom view']]},
 closet:{room:1,name:'Walk-in closet',where:inUnit,img:'closet.webp',alt:'Walk-in closet with lit glass wardrobes',at:[.55,.5],back:'roof',links:[['bath1',79,58,'Bathroom 1'],['main',62,87,'Main bedroom']]},
 bath1:{room:1,name:'Main bathroom',where:inUnit,img:'bath1.webp',alt:'Main bathroom in green marble',at:[.5,.5],back:'roof',links:[['closet',93,55,'Closet']]},
 bed2:{room:1,name:'Second bedroom',where:inUnit,img:'bed2.webp',alt:'Second bedroom with wood wall and lit shelves',at:[.5,.55],back:'roof',links:[['bath2',85,85,'Bathroom 2']]},
 bath2:{room:1,name:'Second bathroom',where:inUnit,img:'bath2.webp',alt:'Second bathroom in white and oak',at:[.55,.5],back:'roof',links:[['kitchen',42,86,'Kitchen'],['bed2',14,76,'Bedroom 2']]},
 bed3:{room:1,name:'Third bedroom',where:inUnit,img:'bed3.webp',alt:'Third bedroom in light oak and clay tones',at:[.5,.55],back:'roof',links:[['bath2',18,85,'Bathroom 2']]}
};
const GALLERY=Object.keys(SCENES).map(k=>[k,SCENES[k].img.replace(/\.\w+$/,''),SCENES[k].name]);
