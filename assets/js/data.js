(function(){
const defaults=[
{id:1,name:'وصلات وقطع PVC ملولبة',category:'fittings',image:'151523.jpg',description:'وصلات بلاستيكية بمقاسات وأشكال مختلفة لشبكات الري.'},
{id:2,name:'أكواع وتيهات PVC',category:'fittings',image:'151522.jpg',description:'قطع توصيل وتغيير اتجاهات المواسير.'},
{id:3,name:'محبس فراشة',category:'valves',image:'151521.jpg',description:'محبس فراشة للتحكم في تدفق المياه.'},
{id:4,name:'محابس كروية PVC',category:'valves',image:'151520.jpg',description:'محابس بمقابض بألوان ومقاسات متنوعة.'},
{id:5,name:'محبس PVC بمقبض تركواز',category:'valves',image:'151515.jpg',description:'محبس بلاستيك للتحكم في المياه.'},
{id:6,name:'غراء مواسير PVC GRAND MAXXEC',category:'adhesives',image:'151514.jpg',description:'لاصق مخصص لمواسير ووصلات PVC.'},
{id:7,name:'غراء PVC AG Cement 900',category:'adhesives',image:'151513.jpg',description:'أسمنت مذيب لوصلات ومواسير PVC.'},
{id:8,name:'وصلات ومحابس شبكات الري',category:'fittings',image:'151511.jpg',description:'تشكيلة من الوصلات والقطع المختلفة.'}
];
const key='alnour_products_v2';
function get(){try{const saved=JSON.parse(localStorage.getItem(key));return Array.isArray(saved)?saved:defaults;}catch{return defaults;}}
function save(items){localStorage.setItem(key,JSON.stringify(items));}
window.AlNour={defaults,get,save,asset:(file)=>'../assets/images/'+file,categoryName:(c)=>({fittings:'وصلات وقطع PVC',valves:'محابس وصمامات',adhesives:'مواد لاصقة',other:'مستلزمات أخرى'}[c]||'منتجات')};
})();
