// links: [scene, x %, y %, label, 'up']. box: part of the image that must stay visible.
const unit=[['Bedrooms','3'],['Bathrooms','2'],['Inside','110.2 m²'],['Covered patio','22.8 m²']];
const inUnit='Unit 03, three bedrooms';
const SCENES={
 aerial:{name:'Location',backLabel:'Location',where:'Katembe, Maputo bay',img:'aerial.jpg',alt:'Aerial view of the building on its plot, with the beach and Maputo bay behind',r:16/9,zoom:1,at:[.5,.5],
  facts:[['Where','Katembe, Maputo'],['View','Maputo bay']],cta:['building','Fly to the building',[50,60]],links:[['building',50,60,'Ocean Views']]},
 building:{name:'Front view',backLabel:'Exit to building',where:'Front, facing the beach and the ocean',img:'building.jpg',alt:'Front of the building, with the Ocean Views sign facing the beach',r:16/9,zoom:1,at:[.47,.45],atS:[.29,.45],back:'aerial',
  facts:unit,cta:['dining','Enter Unit 03',[54,41]],links:[['dining',54,41,'Unit 03']]},
 rear:{name:'Back view',backLabel:'Back view',where:'Back, looking towards Maputo',img:'rear.jpg',alt:'Back of the building, with the beach, the bay and Maputo behind',r:16/9,zoom:1,at:[.5,.45],back:'aerial',
  facts:unit,cta:['building','See the front',[47,42]],links:[['building',47,42,'Front view']]},
 roof:{name:'Floor plan',backLabel:'Floor plan',where:inUnit,img:'roof.jpg',alt:'Unit 03 seen from above without its roof',box:[.25,.75],back:'building',
  facts:unit,cta:['dining','Enter the apartment',[62,50]],
  links:[['patio',45,9,'Patio'],['living',61,31,'Living'],['dining',62,47.5,'Entrance'],['kitchen',40.5,54.5,'Kitchen'],['main',47,33,'Main bedroom'],['closet',33,32,'Closet'],['bath1',33,18,'Bathroom 1'],['hall',47.5,66,'Hall','up'],['bed2',36,72,'Bedroom 2'],['bath2',48.6,86,'Bathroom 2'],['bed3',61,72,'Bedroom 3']]},
 dining:{room:1,name:'Entrance and dining',where:inUnit,pano:'dining.jpg',yaw:15,bear:-10,back:'roof',links:[['living', 9, -0.02], ['kitchen', -94, -0.2], ['main', -29, -0.12]]},
 living:{room:1,name:'Living room',where:inUnit,pano:'living.jpg',yaw:5,bear:-10,back:'roof',links:[['patio', 11, -0.12], ['main', -82, -0.15], ['kitchen', -122, -0.12], ['dining', -165, -0.05]]},
 patio:{room:1,name:'Covered patio',where:inUnit,pano:'patio.jpg',yaw:25,bear:-90,back:'roof',links:[['living', -130, -0.2], ['main', -32, -0.15]]},
 main:{room:1,name:'Main bedroom',where:inUnit,pano:'main.jpg',yaw:0,bear:0,back:'roof',links:[['closet', -91, -0.3], ['bath1', -65, -0.12], ['living', 116, -0.15], ['patio', 4, -0.12]]},
 closet:{room:1,name:'Walk-in closet',where:inUnit,pano:'closet.jpg',yaw:-40,bear:0,back:'roof',links:[['bath1', -32, -0.2], ['main', 55, -0.3]]},
 bath1:{room:1,name:'Main bathroom',where:inUnit,pano:'bath1.jpg',yaw:0,bear:0,back:'roof',links:[['closet', 149, -0.2]]},
 kitchen:{room:1,name:'Kitchen',where:inUnit,pano:'kitchen.jpg',yaw:0,bear:-90,back:'roof',links:[['dining', 173, -0.2], ['hall', -122, -0.15]]},
 hall:{room:1,name:'Hall',where:inUnit,pano:'hall.jpg',yaw:0,bear:180,back:'roof',links:[['kitchen', 180, -0.25], ['bath2', 0, -0.25], ['bed3', -86, -0.25], ['bed2', 86, -0.25]]},
 bed2:{room:1,name:'Second bedroom',where:inUnit,pano:'bed2.jpg',yaw:0,bear:180,back:'roof',links:[['hall', -107, -0.2]]},
 bath2:{room:1,name:'Second bathroom',where:inUnit,pano:'bath2.jpg',yaw:0,bear:180,back:'roof',links:[['hall', 169, -0.2]]},
 bed3:{room:1,name:'Third bedroom',where:inUnit,pano:'bed3.jpg',yaw:0,bear:180,back:'roof',links:[['hall', 104, -0.15]]}
};
const GALLERY=[['aerial','aerial','Location'],['building','building','Front view, facing the ocean'],['rear','rear','Back view, towards Maputo'],['roof','roof','Floor plan'],['living','living','Living room'],['dining','dining','Dining and glass wall'],['kitchen','kitchen','Kitchen'],['main','main','Main bedroom'],['main','builtin','Dressing wall'],['closet','closet','Walk-in closet'],['bath1','bath1','Main bathroom'],['bed2','bed2','Second bedroom'],['bath2','bath2','Second bathroom'],['bed3','bed3','Third bedroom']];
