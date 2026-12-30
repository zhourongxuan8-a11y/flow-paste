// Paths are metadata only. Never rewrite the text sent to the clipboard.
export const labels = {tag:"标签"};
const path = s => s.trim().split(/[/／]/).map(x=>x.trim()).join("/");
const complete = s => s.split("/").filter(Boolean).join("/");
const tagName = s => path(s.replace(/^\s*[#＃]/,""));
const split = s => s.split(/[,，\n]|\s+(?=[#＃])/).map(tagName).map(complete).filter(Boolean);
export function tagMatches(raw,options=[]){
  const match=raw.match(/(?:^|\s)[#＃]([^\s#＃]*)$/u);
  if(!match)return [];
  const term=path(match[1]).toLowerCase();
  const earlier=new Set([...raw.slice(0,match.index).matchAll(/[#＃]([^\s#＃]+)/gu)].map(m=>path(m[1]).toLowerCase()));
  return [...new Set(options)].filter(t=>typeof t==="string" && !/\s/.test(t) && !earlier.has(t.toLowerCase()) && t.toLowerCase()!==term)
    .filter(t=>t.toLowerCase().includes(term))
    .sort((a,b)=>Number(!a.toLowerCase().startsWith(term))-Number(!b.toLowerCase().startsWith(term))).slice(0,5);
}
export function completeTag(raw,tag){
  return raw.replace(/(^|\s)[#＃][^\s#＃]*$/u,(_,space)=>space+"#"+tag+" ");
}
export const initialTags = values => ({values:values || [],input:""});
export const readTags = ({values,input}) => [...new Set([...values,...split(input)])];

// The filter column and the tag menu use the same full path keys and sibling order.
export function tagChildren(items) {
  const children=new Map(), paths=new Set(items.map(b=>b.name));
  for(const b of items) {
    let parent=b.name.substring(0,b.name.lastIndexOf("/"));
    if (!paths.has(parent)) parent="";
    if (!children.has(parent)) children.set(parent,[]);
    children.get(parent).push(b);
  }
  return children;
}
export const tagTerm = text => tagName(text).toLowerCase();

export function groups(React, api) {
  const {createElement:h,useState:state,useRef:ref,useEffect:effect} = React;
  const btn = (text,onClick,className,props) => h("button",{type:"button",onClick,className,...props},text);
  const icons = {
    history:"M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2",
    library:"M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8l-6 4v-5a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3ZM8 9h8m-8 4h5",
    tag:"M4 3h8l9 9a2 2 0 0 1 0 3l-6 6a2 2 0 0 1-3 0l-9-9V4a1 1 0 0 1 1-1Zm4 4a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z",
    down:"m6 9 6 6 6-6", check:"m5 12 4 4L19 6", plus:"M5 12h14M12 5v14",
    search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",
    all:"M4 6h16M4 12h16M4 18h16", empty:"M4 12h16",
    more:"M5 12h.1m6.9 0h.1m6.9 0h.1",
    edit:"M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4",
    remove:"M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"
  };
  function Icon({name,size=16}){
    return h("svg",{width:size,height:size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",
      strokeWidth:name==="more"?3:name==="down"?2:1.75,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},
      h("path",{d:icons[name]}));
  }
  function PathPreview({value}){
    const parts=path(value.replace(/^\s*[#＃]/,"")).split("/").filter(Boolean);
    if(parts.length<2)return null;
    return h("div",{className:"tag-path-preview","aria-label":"标签层级预览"},
      parts.map((part,i)=>h("div",{className:"tag-path-level",key:i,style:{paddingInlineStart:Math.min(i,7)*13}},
        h("span",{"aria-hidden":true},i?"↳":"#"),h("span",null,part))));
  }
  function SearchTags({raw,options,choose}){
    const matches=tagMatches(raw,options);
    if(!matches.length)return null;
    return h("div",{className:"tag-completions","aria-label":"标签搜索联想"},
      h("small",null,"标签 · Tab 补全"),matches.map(t=>btn("#"+t,()=>choose(completeTag(raw,t)),"tag-completion",
        {key:t,title:"#"+t,onMouseDown:e=>e.preventDefault()})));
  }
  function Tags({value,change,options=[],autoFocus}) {
    const {values,input}=value, box=ref(), [active,select]=state(-1), [focus,setFocus]=state(false);
    const term=tagName(input).toLowerCase();
    const choices=options.filter(t=>!values.includes(t) && t.toLowerCase().includes(term)).slice(0,6);
    const add = names => {
      change(initialTags([...new Set([...values,...names])]));
      select(-1);
      box.current.focus();
    };
    function keys(e) {
      if (e.nativeEvent.isComposing || e.ctrlKey || e.altKey) return;
      if (e.key==="Backspace" && !input && values.length) {
        e.preventDefault();
        change({values:values.slice(0,-1),input:values.at(-1)});
      }
      if (["ArrowDown","ArrowUp"].includes(e.key)) {
        e.preventDefault();
        select(Math.max(-1,Math.min(choices.length-1,active+(e.key==="ArrowDown"?1:-1))));
      }
      if (e.key==="Enter" || (e.key===" " && /^[#＃]/.test(input.trim())) || [",","，"].includes(e.key)) {
        e.preventDefault();
        add(e.key==="Enter" && choices[active] ? [choices[active]] : split(input));
      }
    }
    return h("div",{className:"tag-editor",onFocus:()=>setFocus(true),
      onBlur:e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false)}},
      h("span",null,"标签"),
      h("div",{className:"tag-box",onClick:()=>box.current.focus()},
        values.map(t=>btn("#"+t+" ×",()=>change({...value,values:values.filter(v=>v!==t)}),"tag-token",
          {key:t,title:"移除 #"+t})),
        h("input",{ref:box,autoFocus,value:input,"aria-label":"标签",placeholder:"输入 #工作/项目，回车添加",
          onKeyDown:keys,onChange:e=>{
            select(-1);
            const text=e.target.value;
            if (!e.nativeEvent.isComposing && /[,，]$/.test(text)) add(split(text));
            else change({values,input:text});
          }})),
      focus && choices.length>0 && h("div",{className:"tag-suggest"},choices.map((t,i)=>
        btn("#"+t,()=>add([t]),i===active?"active":"",{key:t,title:t,onMouseDown:e=>e.preventDefault()}))),
      !options.length && !values.length && !input && h("div",{className:"tag-starters"},h("small",null,"试着分类："),
        ["工作","常用回复","AI提示词"].map(t=>btn("#"+t,()=>add([t]),"tag-completion",{key:t}))),
      (input.includes("/") || input.includes("／")) && h(PathPreview,{value:input}),
      h("small",{className:"tool-hint"},"用 / 分级，多个标签可写成 #项目/活动 #待跟进"));
  }
  function Tree({items,scope,selected,onPick,edit,search=""}) {
    const [expanded,expand]=state(()=>new Set(items.filter(b=>selected.some(t=>t.startsWith(b.name+"/") || b.name===t)).map(b=>b.name)));
    const [menu,setMenu]=state(null);
    const listRef=ref();
    effect(()=>{
      const list=listRef.current;
      (list.closest(".group-body") || list).scrollTop=0;
      setMenu(null);
    },[search]);
    effect(()=>{listRef.current.querySelector(".chosen")?.scrollIntoView({block:"nearest"})},[]);
    effect(()=>{if(menu)listRef.current.querySelector(".tree-options")?.scrollIntoView({block:"nearest"})},[menu]);
    const children=tagChildren(items), term=tagTerm(search);
    function walk(parent,level) {
      const list=term?items.filter(b=>b.name.toLowerCase().includes(term)):children.get(parent)||[];
      if (!level && !list.length) return h("p",{className:"tree-empty"},term?"没有匹配的"+labels[scope]:"还没有"+labels[scope]);
      return list.map(b=>{
        const name=b.name, branch=children.has(name), open=expanded.has(name), managing=menu===name;
        const toggle=()=>{
          const next=new Set(expanded);
          if(open) next.delete(name); else next.add(name);
          expand(next);
        };
        const select=()=>{
          if(branch && !term && !open) toggle();
          onPick(b);
        };
        return h(React.Fragment,{key:b.id||name},
          h("div",{className:"tree-row"+(selected.includes(name)?" chosen":""),style:{paddingLeft:Math.min(8,level)*14+3},
            onContextMenu:e=>{if(edit){e.preventDefault();setMenu(managing?null:name)}}},
            branch && !term ? btn(h(Icon,{name:"down",size:14}),toggle,"tree-arrow",{"aria-expanded":open,"aria-label":(open?"收起":"展开")+name})
              : h("i",{className:"tree-space"}),
            btn(h(React.Fragment,null,h("b",null,"#"),
              h("span",null,term || !level?name:name.split("/").at(-1)),
              h("small",null,(selected.includes(name)?"✓ ":"")+b.count)),select,"tree-name",{title:name,"aria-pressed":selected.includes(name)}),
            edit && btn(h(Icon,{name:"more"}),()=>setMenu(managing?null:name),"tree-more",{"aria-label":"管理"+name,"aria-expanded":managing})),
          managing && edit && h("div",{className:"tree-options",role:"group","aria-label":"管理"+name},
            btn(h(React.Fragment,null,h(Icon,{name:"plus",size:14}),"下级"),()=>edit({scope,prefix:name+"/",color:b.color})),
            btn(h(React.Fragment,null,h(Icon,{name:"edit",size:14}),"改名 / 移动"),()=>edit({...b,from:name})),
            btn(h(React.Fragment,null,h(Icon,{name:"remove",size:14}),"移除"),()=>edit({...b,from:name,deleting:true}),"danger")),
          open && branch && !term && walk(name,level+1));
      });
    }
    return h("div",{className:"tree-list",ref:listRef},walk("",0));
  }
  function Panel({scope,app,selected,pick,edit,query,empty:unmarked,anchor,count,done}) {
    const [search,setSearch]=state("");
    // Keep keyboard navigation within the open menu until selection or Escape.
    function menuKeys(e) {
      if (e.nativeEvent.isComposing || !["ArrowDown","ArrowUp","Tab"].includes(e.key)) return;
      const controls=[...e.currentTarget.querySelectorAll("input,button:not(:disabled)")];
      const direction=e.key==="ArrowUp" || (e.key==="Tab" && e.shiftKey) ? -1 : 1;
      e.preventDefault();
      controls[(controls.indexOf(e.target)+direction+controls.length)%controls.length]?.focus();
    }
    const [counts,setCounts]=state({});
    effect(()=>{
      let active=true;
      api.tagCounts(unmarked?{...query,untagged:false}:query).then(data=>{if(active)setCounts(data)}).catch(()=>{if(active)setCounts({})});
      return ()=>{active=false};
    },[app,JSON.stringify(query)]);
    const items=app.tagGroups.map(b=>({...b,count:Object.hasOwn(counts,b.name)?counts[b.name]:0}));
    const option = (text,empty=false)=>{
      const active = empty?unmarked:!selected.length&&!unmarked;
      return btn(h(React.Fragment,null,h(Icon,{name:empty?"empty":"all",size:15}),text,
        active && h(Icon,{name:"check",size:15})),()=>pick(null,false,empty),"group-option",{"aria-pressed":active,autoFocus:!items.length});
    };
    return h("section",{id:"group-panel","aria-label":labels[scope],className:"group-panel popover",
      style:{width:anchor.width,top:anchor.top,left:anchor.left,maxHeight:"calc(100vh - "+(anchor.top+8)+"px)"},
      onKeyDown:menuKeys,onPointerDown:e=>e.stopPropagation()},
      items.length>0 && h("div",{className:"tree-header"},
        h(Icon,{name:"search",size:15}),
        h("input",{type:"search",autoFocus:true,placeholder:"搜索"+labels[scope],value:search,onChange:e=>setSearch(e.target.value),
          onKeyDown:e=>{if(e.key==="Enter" && !e.nativeEvent.isComposing)e.currentTarget.closest(".group-panel").querySelector(".tree-name")?.click()}})),
      h("div",{className:"group-body"},
        !search.trim() && h("div",{className:"group-options"},
          option("全部标签"),items.length>0 && option("无标签",true)),
        items.length>0 && h(Tree,{items,scope,selected,onPick:b=>{pick(b);setSearch("")},edit,search}),
        !items.length && h("div",{className:"tag-empty-guide"},
          h(Icon,{name:"tag",size:24}),h("strong",null,"创建你的第一个标签"),
          h("small",null,"为常用内容分类，查找时更快。"),
          h("div",{className:"tag-example-row"},["#工作","#常用回复","#AI提示词"].map(t=>h("span",{key:t},t))),
          h("small",null,"例如 工作/项目 可建立两级标签。"))),
      h("div",{className:"tag-actions"},
        btn(h(React.Fragment,null,h(Icon,{name:"plus"}),"新建标签"),()=>edit({scope}),"group-new"),
        btn("查看 "+count+" 项",done,"group-done")));
  }
  return {Tags,Panel,Icon,PathPreview,SearchTags};
}
