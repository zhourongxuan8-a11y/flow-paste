// Layout controls share the history controller. Neither layout owns a copy of the records.
import {tagChildren,tagTerm} from "./groups.js";

const paths={
  fold:"m6 4 6 5 6-5M6 20l6-5 6 5",
  unfold:"m6 9 6-5 6 5M6 15l6 5 6-5",
  search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5",
  close:"m6 6 12 12M18 6 6 18",
  work:"M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M8 4v16m8-16v16",
  panel:"M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M3 13h18m-14 3.5h4",
  all:"m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  text:"M5 7V4h14v3M12 4v16m-4 0h8",
  link:"M10 13a5 5 0 0 0 7 .3l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7-.3l-3 3a5 5 0 0 0 7 7l2-2",
  image:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M3 17l5-5 4 4 5-6 4 4M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  code:"m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  more:"M5 12h.1m6.9 0h.1m6.9 0h.1",
  phrase:"M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h5",
  profile:"M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M10 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 16q3-5 6 0m3-6h5m-5 4h3",
  pin:"M15 3l6 6-3 1-4 5v4l-9-9h4l5-4zM9.5 14.5 3 21",
  float:"M10 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-5M13 3h8v8h-8z",
  note:"M5 3h14q2 0 2 2v9l-7 7H5q-2 0-2-2V5q0-2 2-2M14 21v-7h7M7 8h10M7 12h4",
  star:"m12 2 3 6.5 7 .9-5.2 5 .9 7-5.7-3.3-5.7 3.3.9-7L2 9.4l7-.9z",
  merge:"M4 4v3q0 3 4 4l4 1v9m8-17v3q0 3-4 4l-4 1m-4 5 4 4 4-4",
  scan:"M3 8V4h4m10 0h4v4M3 16v4h4m10 0h4v-4M8 8h8m-4 0v8m-2 0h4",
  cards:"M5 3h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2V5q0-2 2-2m11 0h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2V5q0-2 2-2M5 14h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2m11 0h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2v-3q0-2 2-2",
  compact:"M3 5h4v5H3zM3 14h4v5H3zM11 5h10M11 9h6m-6 5h10m-10 4h6",
  list:"M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2",
  back:"m15 6-6 6 6 6", next:"m9 6 6 6-6 6",
  reset:"M4 4v6h6M4 10a8 8 0 1 1 1 7",
  expand:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",
  edit:"M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4",
  copy:"M9 11q0-2 2-2h8q2 0 2 2v8q0 2-2 2h-8q-2 0-2-2zM5 15q-2 0-2-2V5q0-2 2-2h8q2 0 2 2",
  enter:"M20 5v10H4m5-5-5 5 5 5",
  time:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
  sort:"M3 5h10M3 10h7M3 15h4M17 5v14m-4-4 4 4 4-4",
  palette:"M12 3a9 9 0 1 0 0 18c4 0-1-6 4-6 8 0 6-12-4-12M7 11h.3M10 7h.3M15 8h.3M17 11h.3",
  tag:"M3 4v9l8 8 10-10-8-8H4zM8 8h.2"
};
// Fixed, local SVG artwork. Clipboard text never becomes SVG or a remote request.
const logos={
 Figma:'<rect x="4" y="0" width="16" height="8" rx="4" fill="#f24e1e"/><path d="M12 0h4a4 4 0 1 1 0 8h-4Z" fill="#ff7262"/><path d="M12 8H8a4 4 0 1 0 0 8h4Z" fill="#a259ff"/><circle cx="16" cy="12" r="4" fill="#1abcfe"/><path d="M12 16H8a4 4 0 1 0 4 4Z" fill="#0acf83"/>',
 微信:'<rect width="24" height="24" rx="6.5" fill="#09c568"/><path fill="white" d="M6 14C-1 8 7 2 13 5q3 1 3 4-6-1-7 6H8l-3 1Z"/><path fill="white" d="M18 19c7-4 1-11-5-8-6 3-2 9 3 8l3 1Z"/><path stroke="#13b765" stroke-width="1.8" stroke-linecap="round" d="M7 8h.01m4 0h.01M14 14h.01m4 0h.01"/>',
 Chrome:'<circle fill="#f5bd1f" cx="12" cy="12" r="11"/><path fill="#e9483d" d="M2.5 6.5A11 11 0 0 1 22 7.5H12L8 16Z"/><path fill="#21a561" d="M2.5 6.5 8 15h8l-5 8A11 11 0 0 1 2.5 6.5Z"/><circle fill="#4385f5" stroke="white" stroke-width="1.4" cx="12" cy="12" r="5"/>',
 'VS Code':'<path d="m16 1 6 3v16l-6 3L1 8l3-3 12 9V1Z" fill="#1687d3"/><path d="M16 1 1 16l3 3 12-9v13l6-3V4Z" fill="#38aff3"/>',
 备忘录:'<rect width="24" height="24" fill="#fff" rx="5"/><path d="M0 7V5Q0 0 5 0h14q5 0 5 5v2Z" fill="#ffc830"/><path stroke="#a0a09a" d="M4 11h16M4 15h16M4 19h16"/>',
 Dribbble:'<circle cx="12" cy="12" r="11" fill="#ed6a9e"/><path stroke="#942252" stroke-width="1.3" fill="none" d="M7 2q9 9 10 20M1 11Q14 11 19 4M5 20Q10 10 23 14"/>'
};
const sourceNames={wechat:"微信",weixin:"微信",chrome:"Chrome",code:"VS Code",figma:"Figma",notepad:"备忘录"};
const clean=s=>(s||"").replace(/\.exe$/i,"");
const colors=["#947345","#497da7","#7b69a1","#268470","#b35c4c"];
export function createWorkspace(React,api,label){
  const h=React.createElement;
  const icon=(name,size=16)=>h("svg",{width:size,height:size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:name==="more"?3:1.75,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},h("path",{d:paths[name]}));
  function badge(source){
    const name=clean(source), key=sourceNames[name.toLowerCase()]||name;
    if(Object.hasOwn(logos,key))return h("svg",{className:"studio-logo",viewBox:"0 0 24 24","aria-hidden":true,dangerouslySetInnerHTML:{__html:logos[key]}});
    return h("span",{className:"studio-letter","aria-hidden":true,style:{background:colors[(name.charCodeAt(0)||0)%colors.length]}},Array.from(name)[0]?.toUpperCase()||"·");
  }
  const button=(id,title,onClick,cls="",pressed,caption)=>h("button",{key:id,type:"button",className:"studio-button "+cls,onDoubleClick:e=>e.stopPropagation(),title,"aria-label":title,"aria-pressed":pressed,onClick},icon(id),caption&&h("span",null,caption));
  function newItem(id,label,onClick){
    return h("button",{type:"button",className:"new-item","aria-haspopup":"dialog",onClick},
      icon(id,19),label,icon("next",15));
  }
  function moreButton(expanded,onClick){
    return h("button",{type:"button",className:"studio-button studio-more",title:"更多操作",
      "aria-label":"更多操作","aria-expanded":expanded,onClick,onDoubleClick:e=>e.stopPropagation()},icon("more"));
  }
  function menuItem(mark,label,onClick,shortcut,props){
    return h("button",{type:"button",onClick,...props},
      typeof mark==="string"?icon(mark):h(mark,{size:16}),label,shortcut&&h("kbd",null,shortcut));
  }
  function Layout({expanded,change}){
    return h("nav",{className:"studio-layout","aria-label":"面板布局"},
      button("panel","快捷面板 · Alt+1",()=>change(false),"",!expanded,"快捷面板"),
      button("work","展开工作区 · Alt+2",()=>change(true),"",expanded,"工作区"));
  }
  function Views({mode,save,sort,order,library,step,expanded}){
    return h("div",{className:"studio-views"},
      h("label",{className:"studio-order"},icon("sort"),h("select",{value:sort,onChange:e=>order(e.target.value),"aria-label":"记录排序",onKeyDown:e=>e.stopPropagation()},
        h("option",{value:""},library?"最近加入":"最近复制"),h("option",{value:"old"},"最早优先"),h("option",{value:"name"},"按名称"))),
      h("div",{className:"studio-switch"},["cards","compact","list"].map((v,i)=>button(v,["卡片视图","紧凑视图","列表视图"][i],()=>save(v),"",mode===v))),
      !expanded&&button("back","上一条",()=>step(-1)),!expanded&&button("next","下一条",()=>step(1)));
  }
  function WorkspaceTags({items,library,pick,tags}){
    const [closed,setClosed]=React.useState(()=>new Set());
    const [search,setSearch]=React.useState(null);
    const bar=React.useRef(null), trigger=React.useRef(null), input=React.useRef(null);
    const reveal=React.useRef(null);
    const tree=React.useMemo(()=>tagChildren(items),[items]);
    const branches=[...tree.keys()].filter(Boolean);
    const folded=tree.get("").every(({name})=>!tree.has(name)||closed.has(name));
    const searching=search!==null, term=tagTerm(search||"");
    const matches=new Set(), visible=new Set();
    if(term)for(const {name} of items){
      if(!name.toLowerCase().includes(term))continue;
      matches.add(name);
      for(let path=name;path;path=path.substring(0,path.lastIndexOf("/")))visible.add(path);
    }
    React.useLayoutEffect(()=>{
      if(searching){
        if(input.current!==document.activeElement)input.current.focus({preventScroll:true});
        bar.current.parentElement.scrollIntoView({block:"start"});
      }else if(reveal.current){
        const names=bar.current.parentElement.querySelectorAll(".studio-tag-name");
        Array.from(names).find(b=>b.title===reveal.current)?.scrollIntoView({block:"nearest"});
        reveal.current=null;
      }
    },[search]);
    function closeSearch(){
      setSearch(null);
      trigger.current.focus({preventScroll:true});
    }
    function choose(item){
      if(searching)reveal.current=item.name;
      const next=new Set(closed);
      for(const name of branches)if(item.name===name||item.name.startsWith(name+"/"))next.delete(name);
      setClosed(next);
      setSearch(null);
      pick("tag",item);
    }
    function searchKeys(e){
      if(e.altKey || e.ctrlKey && e.key.toLowerCase()==="f")return;
      e.stopPropagation();
      if(e.nativeEvent.isComposing || e.keyCode===229)return;
      if(e.key==="Escape"){e.preventDefault();closeSearch()}
      if(e.key==="Enter"){
        e.preventDefault();
        const first=items.find(t=>t.name.toLowerCase()===term)||items.find(t=>matches.has(t.name));
        if(first)choose(first);
      }
    }
    function walk(parent,depth,color){
      return tree.get(parent)?.map((item,i)=>{
        const name=item.name;
        if(term && !visible.has(name))return null;
        const branch=tree.has(name), open=!!term||!closed.has(name);
        const selected=library&&tags.includes(name);
        const dot=color||colors[i%colors.length];
        const toggle=()=>{
          const next=new Set(closed);
          if(open)next.add(name);else next.delete(name);
          setClosed(next);
        };
        const action=(open?"收起":"展开")+name;
        return h(React.Fragment,{key:name},
          h("div",{className:"studio-tag-row","data-depth":depth,style:{"--level":depth,"--dot":dot}},
            branch && !term ? h("button",{type:"button",className:"studio-branch",title:action,"aria-label":action,
              "aria-expanded":open,onClick:toggle},icon("next",14)) : h("span",{className:"studio-twig","aria-hidden":true}),
            h("button",{type:"button",className:"studio-tag-name",title:name,"aria-label":name,
              "aria-pressed":selected,"data-context":!!term&&!matches.has(name),onClick:()=>choose(item)},
              h("i",{"aria-hidden":true}),h("span",null,depth?name.split("/").at(-1):name))),
          branch&&open&&walk(name,depth+1,dot));
      });
    }
    const action=folded?"展开全部标签":"折叠全部标签";
    return h("section",{className:"studio-tag-tree","aria-label":"标签筛选"},
      h("div",{ref:bar,className:"studio-tag-bar","data-searching":searching},
        h("h3",null,library?"标签":"常用标签"),
        branches.length>0&&h("button",{type:"button",className:"studio-fold",title:action,"aria-label":action,
          disabled:searching,onClick:()=>setClosed(new Set(folded?[]:branches))},icon(folded?"unfold":"fold")),
        h("button",{type:"button",ref:trigger,className:"studio-tag-search",title:"搜索标签","aria-label":"搜索标签",
          "aria-expanded":searching,onClick:()=>searching?closeSearch():setSearch("")},icon("search")),
        searching&&h("input",{ref:input,value:search,placeholder:"搜索标签","aria-label":"搜索标签",
          onChange:e=>setSearch(e.target.value),onKeyDown:searchKeys}),
        searching&&h("button",{type:"button",className:"studio-tag-close",title:"关闭搜索","aria-label":"关闭标签搜索",
          onClick:closeSearch},icon("close",14))),
      term&&!matches.size?h("p",{className:"tree-empty",role:"status"},"没有匹配的标签"):walk("",0));
  }
  function Filters({app,library,type,source,category,setType,setSource,setCategory,reset,pick,tags}){
    const [counts,update]=React.useState([]);
    React.useEffect(()=>{
      let live=true;
      api.workspaceCounts(library).then(rows=>{if(live)update(rows)}).catch(()=>{if(live)update([])});
      return ()=>{live=false};
    },[app,library]);
    const sources=new Map(), totals={all:0};
    for(const row of counts){
      totals.all+=row.count;
      totals[row.type]=(totals[row.type]||0)+row.count;
      if(row.source)sources.set(row.source,(sources.get(row.source)||0)+row.count);
    }
    const line=(key,title,mark,active,click,count)=>h("button",{type:"button",className:"studio-filter-line",key,title,"aria-pressed":active,onClick:click},mark,h("span",null,title),count!=null&&h("small",null,count));
    return h("aside",{className:"studio-filters","aria-label":"工作区筛选"},
      h("header",null,h("h2",null,"筛选"),button("reset","重置筛选",reset,"",undefined,"重置")),
      h("section",null,h("h3",null,"内容类型"),
        [["","全部内容"],["text","文本"],["image","图片"],["link","链接"],["code","代码"]].map(([k,title])=>
          line(k,title,icon(k||"all",17),k==="code"?category==="代码":type===k&&!category,()=>{
            setType(k==="code"?"":k);setCategory(k==="code"?"代码":"");
          },k==="code"||!counts.length?null:totals[k||"all"]||0))),
      h("section",null,h("h3",null,"来源应用"),
        h("div",{className:"studio-sources"},Array.from(sources.keys()).map(s=>line(s,clean(s),badge(s),s===source,()=>setSource(source===s?"":s),sources.get(s))))),
      app?.tagGroups.length>0&&h(WorkspaceTags,{items:app.tagGroups,library,pick,tags}));
  }
  function Preview({clip:c,open,edit,editTags,paste,pick,multi,busy}){
    const field=(name,title,content,cls="")=>h("div",{className:cls},icon(name),title,h("span",null,content));
    const profile=c?.kind==="profile", image=c?.type==="image";
    const title=c?.title||clean(c?.source);
    const body=c&&!profile&&!image?(c.text.startsWith(title+"\n")?c.text.slice(title.length+1):c.text===title?"":c.text):"";
    return h("aside",{className:"studio-preview","aria-label":"选中记录"},
      h("header",null,h("h2",null,"内容预览"),c&&button("edit","编辑记录",()=>edit(c)),c&&button("expand","放大预览 · Space",()=>open(c))),
      c?h("div",{key:c.id,className:"studio-detail"},
        c.thumb&&h("button",{className:"studio-image",onClick:()=>open(c),title:"查看原图"},h("img",{alt:title,src:api.imageUrl(c.thumb),draggable:false})),
        h("h3",null,title),
        profile?h("p",null,"选择字段后粘贴"):body&&h("p",{className:c.category==="代码"?"studio-code":""},body.slice(0,12000),body.length>12000&&h("button",{onClick:()=>open(c)},"… 查看全文")),
        c.note&&h("blockquote",null,c.note),
        h("section",null,field("cards","类型",profile?"资料卡":c.kind==="phrase"?"模板":c.category),
          field("work","来源",h(React.Fragment,null,badge(c.source),clean(label(c))),"studio-source"),
          field("time","复制时间",new Date(c.copiedAt).toLocaleString("zh-CN",{month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}),"studio-time"),
          !profile&&field(image?"image":"text",image?"尺寸":"长度",image?c.width+" × "+c.height:c.text.length+" 字符","studio-size"),
          field("tag","标签",h("span",{className:"studio-tags"},c.tags?.map(t=>h("button",{key:t,onClick:()=>pick("tag",{name:t})},t)),h("button",{title:c.saved?"编辑标签":"加标签并存入常用",onClick:()=>editTags(c)},"＋"))))) :
        h("div",{className:"studio-blank"},"暂无可预览的内容"),
      c&&h("footer",null,
        h("button",{disabled:busy||multi,onClick:()=>paste(c,false,true)},icon("copy"),"复制"),
        h("button",{disabled:busy||multi,onClick:()=>paste(c)},multi?"已多选":profile?"选择字段":"粘贴",icon("enter"))));
  }
  function site(url){
    let name;
    try{name=new URL(url).hostname.replace(/^www\./,"")}catch{return icon("link")}
    return h("span",{className:"studio-site"},badge(({ "dribbble.com":"Dribbble","figma.com":"Figma" })[name]||name));
  }
  function brand(){
    return h("svg",{className:"studio-brand",width:28,height:28,viewBox:"0 0 32 32",fill:"currentColor","aria-hidden":true},
      h("path",{d:"M2 9Q2 6 5 5L19 1Q22 0 23 3L24 5L9 9Q6 10 6 13V26Q2 26 2 23Z"}),
      h("rect",{x:9,y:8,width:21,height:23,rx:6}),
      h("path",{d:"M15 15H25M15 20H22M15 25H19",stroke:"var(--panel)",strokeWidth:2.3,strokeLinecap:"round"}));
  }
  // Custom pointer capture works with transparent, frameless BrowserWindows.
  // Screen coordinates stay stable even as the window follows the pointer.
  let gestureId=Date.now();
  let stopGesture;
  function startGesture(event,edge){
    if(event.button!==0 || !event.isPrimary || !api.windowGesture)return;
    event.preventDefault();event.stopPropagation();
    stopGesture?.();
    const target=event.currentTarget, pointer=event.pointerId, id=++gestureId;
    const point=e=>({x:e.screenX,y:e.screenY});
    let latest=point(event), frame=0, active=true;
    const send=(op,p)=>api.windowGesture(op,id,edge,p).catch(()=>{});
    function move(e){
      if(e.pointerId!==pointer)return;
      latest=point(e);
      if(!frame)frame=requestAnimationFrame(()=>{frame=0;send("move",latest)});
    }
    function finish(e){
      if(e && e.pointerId!==pointer)return;
      if(!active)return;
      active=false;
      if(frame)cancelAnimationFrame(frame);
      if(e?.type==="pointerup")latest=point(e);
      send("end",latest);
      target.removeEventListener("pointermove",move);
      target.removeEventListener("pointerup",finish);
      target.removeEventListener("pointercancel",finish);
      target.removeEventListener("lostpointercapture",finish);
      window.removeEventListener("blur",stop);
      if(target.hasPointerCapture(pointer))target.releasePointerCapture(pointer);
      document.documentElement.classList.remove("window-gesturing");
      if(stopGesture===stop)stopGesture=undefined;
    }
    const stop=()=>finish();
    stopGesture=stop;
    try{target.setPointerCapture(pointer)}catch{stopGesture=undefined;return}
    target.addEventListener("pointermove",move);
    target.addEventListener("pointerup",finish);
    target.addEventListener("pointercancel",finish);
    target.addEventListener("lostpointercapture",finish);
    window.addEventListener("blur",stop);
    document.documentElement.classList.add("window-gesturing");
    send("start",latest);
  }
  function moveWindow(e){startGesture(e,"move")}
  function toolbarMove(e) {
    if(e.target.closest("button,input,select,textarea,a,label,.boards,.search-box,.studio-layout,[role=button]"))return;
    moveWindow(e);
  }
  function WindowEdges(){
    return h(React.Fragment,null,["n","ne","e","se","s","sw","w","nw"].map(edge=>
      h("div",{key:edge,className:"window-edge window-edge-"+edge,"data-window-edge":edge,"aria-hidden":true,onPointerDown:e=>startGesture(e,edge)})));
  }
  function MoveStrip(){
    return h("div",{className:"window-move-strip",title:"拖动移动窗口",onPointerDown:moveWindow,"aria-hidden":true},h("span"));
  }
  return {Layout,Views,Filters,Preview,button,moreButton,newItem,menuItem,icon,badge,site,brand,WindowEdges,MoveStrip,moveWindow,toolbarMove};
}
