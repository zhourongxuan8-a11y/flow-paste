const languages = [["","全部语言"],["zh","中文"],["en","英语"],["pt","葡语"],["es","西语"]];
const prefixes = {中文:"zh",英文:"en",英语:"en",葡语:"pt",葡萄牙语:"pt",西语:"es",西班牙语:"es"};
export function semanticTools(React,api) {
  const {createElement:h,useState:state,useEffect:effect}=React;
  function useSemantic(active,enabled,raw,scope,change,focus){
    const [chosen,choose]=state("");
    const [result,set]=state({});
    const [revision,refresh]=state(0);
    const prefix=active && raw.match(/^\s*(中文|英语|英文|葡语|葡萄牙语|西语|西班牙语)(?:\s*[：:＋+]\s*|\s+)/);
    const language=active?(prefix?prefixes[prefix[1]]:chosen):"";
    const term=prefix?raw.slice(prefix[0].length):raw;
    // A single #term retains the usual substring search. Two paths narrow by intersection.
    const typedTags=React.useMemo(()=>{
      if(!active || !/^[#＃][^\s#＃]+(?:\s+[#＃][^\s#＃]+)+$/u.test(term.trim()))return null;
      const paths=term.trim().split(/\s+/).map(t=>t.slice(1).replaceAll("／","/"));
      return paths.every(t=>t.length<=240)?[...new Set([...(scope.tags||[]),...paths])]:null;
    },[active,term,scope.tags]);
    const search=typedTags?"":term;
    const run=active && enabled && !!search.trim();
    const key=run?JSON.stringify([scope,language,search,revision]):"";
    effect(()=>{
      if(!active)choose("");
      if(!run)return;
      let live=true;
      const off=api.onChange(e=>{
        if(e.kind==="show" || e.kind==="slide" || e.kind==="semanticChanged")refresh(v=>v+1);
        if(e.kind==="semanticProgress")set({key,info:"正在索引 "+e.message+" 项"});
      });
      const timer=setTimeout(async()=>{
        try{
          const ids=await api.semantic("search",{...scope,language,search});
          if(live)set({key,ids});
        }catch{if(live)set({key,info:"模型不可用，请在设置中检查"})}
      },120);
      return ()=>{live=false;off();clearTimeout(timer);api.semantic("stop").catch(()=>{})};
    },[key,active]);
    const ids=run && key===result.key?result.ids:undefined;
    const info=!run?"":key!==result.key?"语义搜索中…":result.info || "";
    const select=active && h("select",{
      className:"semantic-language",value:language,"aria-label":"筛选内容语言",
      title:"按正文语言筛选常用内容，也可输入「葡语＋催稿」",
      onKeyDown:e=>e.stopPropagation(),
      onChange:e=>{choose(e.target.value);if(prefix)change(term);focus()}
    },languages.map(([id,name])=>h("option",{key:id,value:id},name)));
    return {search,language,typedTags,ids,info,select,reset:()=>choose("")};
  }
  function Settings({enabled}){
    const [expanded,expand]=state(false),panel=React.useRef(null);
    const [s,update]=state({}),[issue,warn]=state(""),[waiting,wait]=state(false);
    effect(()=>{
      api.semantic("status").then(update).catch(()=>warn("无法读取模型状态"));
      return api.onChange(e=>{if(e.kind==="semanticState")update(e.message)});
    },[]);
    effect(()=>{
      if(expanded)panel.current?.scrollIntoView({block:"nearest"});
    },[expanded]);
    async function act(action){
      warn("");wait(true);
      try{update(await api.semantic(action))}
      catch(e){warn(e.message.split("Error: ").pop())}
      finally{wait(false)}
    }
    const button=(label,op,style="text-button")=>h("button",{
      type:"button","data-action":op,className:style,disabled:waiting && op!=="cancel",onClick:()=>act(op)
    },label);
    const status=s.busy?"安装中 "+s.percent+"%":enabled?"已开启":"已关闭";
    return h("div",{className:"setting-row semantic-settings",ref:panel},
      h("button",{type:"button",className:"semantic-toggle","aria-expanded":expanded,
        "aria-controls":"semantic-options",onClick:()=>expand(!expanded)},
        h("strong",null,"跨语言语义搜索",h("span",{className:enabled?"is-on":""},status)),
        h("span",null,"用中文、英语、葡语或西语查找常用内容。"),
        h("svg",{width:16,height:16,viewBox:"0 0 16 16",fill:"none","aria-hidden":true},
          h("path",{d:"M3 6l5 5 5-5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"}))),
      h("div",{id:"semantic-options",hidden:!expanded},expanded && h(React.Fragment,null,
        h("p",null,"Multilingual-E5-small INT8 · 约 123 MB。搜索在本机完成，闲置 30 秒后释放内存。"),
        !s.ready && !s.busy && h("p",null,"从 Hugging Face 下载，校验通过后自动开启。"),
        h("div",{className:"semantic-actions"},s.busy?
          h(React.Fragment,null,
            h("progress",{max:100,value:s.percent,"aria-label":"模型安装进度"}),
            button("取消","cancel")):
          h(React.Fragment,null,
            s.ready && (enabled?button("关闭","disable","secondary-button"):button("开启","enable","primary-button")),
            button(s.ready?"重新下载安装":"自动下载安装模型","download",s.ready?"text-button":"primary-button"),
            button("导入离线文件夹","import"),
            s.ready && button("移除模型和索引","remove"))),
        issue && h("p",{role:"alert",className:"form-error"},issue))));

  }
  function label(item){
    const lang=languages.find(([code])=>code===item.language)?.[1];
    return item.semanticRank?"语义 · "+(item.language && lang || item.source):item.source;
  }
  return {useSemantic,Settings,label};
}
