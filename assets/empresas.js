/* Configuración de cada empresa: colores tomados de las plantillas SVG, posición del divisor del logo y fotos disponibles.
   prov: foto provisional (falta la definitiva). src:null = foto pendiente, no se puede descargar. */
window.EMPRESAS={
 'antares-aduanas':{name:'GT Antares Aduanas',lineX:822,c:{ink:'#003ad7',loc:'#003ad7',band:'#ffcd8a',strip:'#003ad7',pill:'#b2d2e5'},
   fotos:[{id:'campo',label:'Campo',src:'campo.jpg',crop:{zoom:1.08,fx:.53,fy:0}},{id:'oficina',label:'Oficina',src:'oficina.jpg',crop:{zoom:1,fx:.5,fy:.25}}]},
 'antares-logistics':{name:'GT Antares Logistics',lineX:822,c:{ink:'#003ad7',loc:'#003ad7',band:'#ecff5e',strip:'#003ad7',pill:'#b2d2e5'},
   fotos:[{id:'administrativo',label:'Administrativo',src:'administrativo.jpg',prov:true,crop:{zoom:1,fx:.5,fy:.25}}]},
 'transportes-meridian':{name:'GT Transportes Meridian',lineX:722.26,c:{ink:'#003ad7',loc:'#003ad7',band:'#98bafa',strip:'#003ad7',pill:'#b2d2e5'},
   fotos:[{id:'conductor',label:'Conductor',src:'conductor.jpg',crop:{zoom:1,fx:.5,fy:.15}},{id:'operativo',label:'Operativo',src:'operativo.jpg',prov:true,crop:{zoom:1.08,fx:.53,fy:0}},{id:'administrativo',label:'Administrativo',src:'administrativo.jpg',prov:true,crop:{zoom:1,fx:.5,fy:.25}}]},
 'mercator-peru':{name:'Mercator Perú',lineX:799.13,c:{ink:'#ce0028',loc:'#9a0000',band:'#fd7386',strip:'#9a0000',pill:'#ffa4b3'},
   fotos:[{id:'administrativo',label:'Administrativo',src:'administrativo.jpg',prov:true,crop:{zoom:1,fx:.5,fy:.25}}]},
 'contrans':{name:'GT Contrans',lineX:790.87,c:{ink:'#003ad7',loc:'#003ad7',band:'#76f0eb',strip:'#003ad7',pill:'#b2d2e5'},
   fotos:[{id:'operativo',label:'Operativo',src:'operativo.jpg',prov:true,crop:{zoom:1.08,fx:.53,fy:0}},{id:'oficina',label:'Oficina',src:'oficina.jpg',prov:true,crop:{zoom:1,fx:.5,fy:.25}}]},
 'transmeridian':{name:'Transmeridian',lineX:696.63,c:{ink:'#440084',loc:'#440084',band:'#b098df',strip:'#440084',pill:'#e4d2ff'},
   fotos:[{id:'oficina',label:'Oficina',src:'oficina.jpg',prov:true,crop:{zoom:1,fx:.5,fy:.25}}]},
 'mercator-bolivia':{name:'Mercator Bolivia',lineX:799.13,c:{ink:'#004846',loc:'#004846',band:'#3ccb8d',strip:'#004846',pill:'#c0f7c4'},
   fotos:[{id:'administrativo',label:'Administrativo',src:'administrativo.jpg',prov:true,crop:{zoom:1,fx:.5,fy:.25}}]}
};
