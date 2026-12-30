// Rounded orbital elements and mean radii, not live ephemerides.
// NASA planetary fact pages; time = heliocentric semi-major axis / vacuum c.
export const solarBodies=[
 {id:'merkur',name:'Merkury',photo:'mercury',au:.387,e:.2056,radius:2439.7,mass:.0553,year:.2408,kind:'skalista',color:'#9b9391',layers:['Skorupa i płaszcz','Duże metaliczne jądro','Część jądra jest płynna'],radii:[1,.85],core:'#bd8c68',mantle:'#827565'},
 {id:'wenus',name:'Wenus',photo:'venus',au:.723,e:.0068,radius:6051.8,mass:.815,year:.6152,kind:'skalista',color:'#c7ac82',layers:['Skalista skorupa','Gorący skalny płaszcz','Metaliczne jądro'],radii:[1,.51],core:'#c09569',mantle:'#a17a65'},
 {id:'ziemia',name:'Ziemia',photo:'earth',au:1,e:.0167,radius:6371,mass:1,year:1,kind:'skalista',color:'#729baf',layers:['Skorupa i skalny płaszcz','Płynne jądro zewnętrzne','Stałe jądro wewnętrzne'],radii:[1,.546,.192],core:'#e3c18c',mantle:'#a77565'},
 {id:'mars',name:'Mars',photo:'mars',au:1.524,e:.0934,radius:3389.5,mass:.107,year:1.8808,kind:'skalista',color:'#b77e67',layers:['Skalista skorupa','Skalny płaszcz','Płynne metaliczne jądro'],radii:[1,.53],core:'#ba967b',mantle:'#8f665a'},
 {id:'jowisz',name:'Jowisz',photo:'jupiter',au:5.203,e:.0489,radius:69911,mass:317.8,year:11.86,kind:'gazowy olbrzym',color:'#bca18d',layers:['Chmury i wodór','Gęsty wodór metaliczny','Rozmyte cięższe wnętrze'],radii:[1,.72,.36],core:'#b5aa9a',mantle:'#ac9382'},
 {id:'saturn',name:'Saturn',photo:'saturn',au:9.537,e:.0565,radius:58232,mass:95.16,year:29.45,kind:'gazowy olbrzym',color:'#c2b18e',layers:['Chmury i wodór','Głębszy wodór metaliczny','Rozmyte cięższe wnętrze'],radii:[1,.56,.34],core:'#a6a296',mantle:'#ad9984'},
 {id:'uran',name:'Uran',photo:'uranus',au:19.191,e:.0472,radius:25362,mass:14.54,year:84.02,kind:'lodowy olbrzym',color:'#8aafb0',layers:['Otoczka z wodoru i helu','Gorące gęste mieszaniny','Cięższy obszar centralny'],radii:[1,.78,.28],core:'#b5ada4',mantle:'#70979e'},
 {id:'neptun',name:'Neptun',photo:'neptune',au:30.069,e:.0086,radius:24622,mass:17.15,year:164.8,kind:'lodowy olbrzym',color:'#7998b5',layers:['Otoczka z wodoru i helu','Gorące gęste mieszaniny','Cięższy obszar centralny'],radii:[1,.78,.28],core:'#b5ada4',mantle:'#68899e'}
];
export const solarBodyById=new Map(solarBodies.map(b=>[b.id,b]));
