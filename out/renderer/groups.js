// Paths are metadata only. Never rewrite the text sent to the clipboard.
export const labels = {library:"常用分类", favorite:"收藏分组", tag:"标签"};
const allNames = {library:"全部常用", favorite:"全部收藏", tag:"全部已打标签"};
const path = s => s.trim().split(/[/／]/).map(x=>x.trim()).join("/");
const complete = s => s.split("/").filter(Boolean).join("/");
const tagName = s => path(s.replace(/^\s*[#＃]/,""));
const split = s => s.split(/[,，\n]|\s+(?=[#＃])/).map(tagName).map(complete).filter(Boolean);
export const initialTags = values => ({values:values || [],input:""});
export const readTags = ({values,input}) => [...new Set([...values,...split(input)])];

export function groups(React, api) {
  const {createElement:h,useState:state,useRef:ref,useEffect:effect} = React;
  const btn = (text,onClick,className,props) => h("button",{type:"button",onClick,className,...props},text);
  const icons = {
    history:"M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2",
    library:"M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8l-6 4v-5a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3ZM8 9h8m-8 4h5",
    favorite:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4Z",
    tag:"M4 3h8l9 9a2 2 0 0 1 0 3l-6 6a2 2 0 0 1-3 0l-9-9V4a1 1 0 0 1 1-1Zm4 4a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z",
    down:"m6 9 6 6 6-6", check:"m5 12 4 4L19 6", plus:"M5 12h14M12 5v14",
    search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",
    all:"M4 6h16M4 12h16M4 18h16", empty:"M4 12h16"
  };
  function Icon({name,size=16}){
    return h("svg",{width:size,height:size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",
      strokeWidth:name==="down"?2:1.75,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},
      h("path",{d:icons[name]}));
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
      h("small",{className:"tool-hint"},"用 / 分级，多个标签可写成 #项目/活动 #待跟进"));
  }
  function Folder({value,change,options}) {
    const [open,toggle]=state(false);
    const term = path(value).toLowerCase();
    const matches = options.filter(b=>b.name.toLowerCase().includes(term)).slice(0,8);
    return h("div",{className:"tool-field",onBlur:e=>{if(!e.currentTarget.contains(e.relatedTarget))toggle(false)}},
      "常用分类",h("input",{"aria-label":"常用分类",placeholder:"可选，输入 工作/回复 直接新建",value,maxLength:240,
        onFocus:()=>toggle(true),onChange:e=>{change(e.target.value);toggle(true)}}),
      open && !!matches.length && h("div",{className:"tag-suggest"},matches.map(b=>
        btn(b.name,()=>{change(b.name);toggle(false)},"",{key:b.id,title:b.name}))));
  }
  // Search shows full paths, even for descendants of collapsed nodes.
  function Tree({items,scope,selected,onPick,edit,drop,checked,search=""}) {
    const [expanded,expand]=state(()=>new Set(items.filter(b=>selected?.startsWith(b.name+"/") || b.name===selected).map(b=>b.name)));
    const [menu,setMenu]=state(null);
    const listRef=ref();
    effect(()=>{
      const list=listRef.current;
      (list.closest(".group-body") || list).scrollTop=0;
      setMenu(null);
    },[search]);
    effect(()=>{listRef.current.querySelector(".chosen")?.scrollIntoView({block:"nearest"})},[]);
    const children=new Map(), term=path(search).toLowerCase().replace(/^[#＃]/,"");
    const paths=new Set(items.map(b=>b.name));
    for(const b of items) {
      let parent=b.name.substring(0,b.name.lastIndexOf("/"));
      if (!paths.has(parent)) parent="";
      if (!children.has(parent)) children.set(parent,[]);
      children.get(parent).push(b);
    }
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
          onPick(b,branch && !term && !checked && (!open || selected!==name));
        };
        const drag=drop ? {
          onDragOver:e=>{e.preventDefault();e.currentTarget.classList.add("over");if(branch&&!open)toggle()},
          onDragLeave:e=>e.currentTarget.classList.remove("over"),
          onDrop:e=>drop(e,b.id)
        }:{};
        return h(React.Fragment,{key:b.id||name},
          h("div",{className:"tree-row"+(selected===name?" chosen":""),style:{paddingLeft:Math.min(8,level)*14+3},
            onContextMenu:e=>{if(edit){e.preventDefault();setMenu(managing?null:name)}},...drag},
            branch && !term ? btn(h(Icon,{name:"down",size:14}),toggle,"tree-arrow",{"aria-expanded":open,"aria-label":(open?"收起":"展开")+name})
              : h("i",{className:"tree-space"}),
            btn(h(React.Fragment,null,scope==="tag"?h("b",null,"#"):h("i",{className:"board-dot",style:{background:b.color}}),
              h("span",null,term || !level?name:name.split("/").at(-1)),
              h("small",null,checked?.includes(b.id)?"✓":b.count)),select,"tree-name",{title:name}),
            edit && btn("···",()=>setMenu(managing?null:name),"tree-more",{"aria-label":"管理"+name,"aria-expanded":managing})),
          managing && edit && h("div",{className:"tree-options"},
            btn("＋ 下级",()=>edit({scope,prefix:name+"/",color:b.color})),
            btn("改名 / 移动",()=>edit({...b,from:name})),
            scope!=="tag" && [-1,1].map(dir=>btn(dir===1?"↓":"↑",()=>api.boardMove(b.id,dir),"",{key:dir,title:dir===1?"下移":"上移"})),
            btn("移除",()=>edit({...b,from:name,deleting:true}),"danger")),
          open && branch && !term && walk(name,level+1));
      });
    }
    return h("div",{className:"tree-list",ref:listRef},walk("",0));
  }
  function Panel({scope,app,selected,pick,edit,drop,anchor}) {
    const [search,setSearch]=state("");
    // Keep keyboard navigation within the open menu until selection or Escape.
    function menuKeys(e) {
      if (e.nativeEvent.isComposing || !["ArrowDown","ArrowUp","Tab"].includes(e.key)) return;
      const controls=[...e.currentTarget.querySelectorAll("input,button:not(:disabled)")];
      const direction=e.key==="ArrowUp" || (e.key==="Tab" && e.shiftKey) ? -1 : 1;
      e.preventDefault();
      controls[(controls.indexOf(e.target)+direction+controls.length)%controls.length]?.focus();
    }
    const items = scope==="tag" ? app.tagGroups
      : scope==="library" ? app.folders : app.boards;
    const option = (text,empty=false)=>{
      const active = selected===(empty?null:"");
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
          option(allNames[scope]),scope!=="favorite" && items.length>0 && option(scope==="library"?"未分类":"无标签",true)),
        items.length>0 && h(Tree,{items,scope,selected,onPick:pick,edit,drop:scope==="favorite"?drop:null,search})),
      btn(h(React.Fragment,null,h(Icon,{name:"plus"}),"新建"+labels[scope]),()=>edit({scope}),"group-new"));
  }
  return {Tags,Folder,Tree,Panel,Icon};
}
