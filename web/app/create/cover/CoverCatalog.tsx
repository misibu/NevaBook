"use client";
import {useEffect,useState} from "react";
type Cover={id:string;category:string;title:string;preview:string;manifest:string};
const root=process.env.NEXT_PUBLIC_COVER_LIBRARY_URL || "/cover-library/";
const asset=(path:string)=>root.replace(/\/$/,"")+"/"+path;
export function CoverCatalog(){
 const [covers,setCovers]=useState<Cover[]>([]);
 const [category,setCategory]=useState("Все");
 const [status,setStatus]=useState("Загрузка библиотеки…");
 useEffect(()=>{fetch(asset("catalog.json")).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{setCovers(data.templates);setStatus("")}).catch(()=>setStatus("Не удалось загрузить библиотеку обложек."))},[]);
 return <main className="coverChooserPage"><section className="coverChooserHead"><div><span className="eyebrow">ШАГ 1 · ОБЛОЖКА</span><h1>Выберите обложку</h1></div></section><nav className="coverCategoryBar">{["Все",...new Set(covers.map(c=>c.category))].map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</nav><p role="status">{status}</p><section className="coverCatalogGrid">{covers.filter(c=>category==="Все"||c.category===category).map(c=><article key={c.id} className="coverCatalogCard"><img src={asset(c.preview)} alt={c.title} style={{width:"100%",display:"block"}}/><div className="coverCardMeta"><span>{c.category}</span><h2>{c.title}</h2></div><a className="coverSelectBtn" href={"/create/cover/edit?template="+encodeURIComponent(c.id)}>Выбрать обложку</a></article>)}</section></main>
}
