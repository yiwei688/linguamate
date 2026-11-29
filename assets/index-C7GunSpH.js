(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))a(c);new MutationObserver(c=>{for(const i of c)if(i.type==="childList")for(const u of i.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function s(c){const i={};return c.integrity&&(i.integrity=c.integrity),c.referrerPolicy&&(i.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?i.credentials="include":c.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(c){if(c.ep)return;c.ep=!0;const i=s(c);fetch(c.href,i)}})();const He=[{account:"demo",password:"123456",level:"B1",tags:["电影迷","慢热型"],assessed:1,levelComment:"表达连贯、语法基本准确；建议多补充细节，并注意过去时的动词形式。",selfDesc:"大三学生，想练口语但容易紧张"},{account:"test",password:"123456",level:"B2",tags:["科技控","破冰者"],assessed:1}],st=[{name:"Mia",level:"B1",color:"#7c6cf6",tags:["电影迷","倾听者"]},{name:"Leo",level:"B1",color:"#12b3a6",tags:["科技控","破冰者"]},{name:"Sara",level:"B2",color:"#ff6b4a",tags:["社会派","深聊派"]},{name:"Ken",level:"A2",color:"#f0a91b",tags:["旅行党","慢热型"]},{name:"Ivy",level:"B1",color:"#0ea5e9",tags:["电影迷","深聊派"]},{name:"Noah",level:"B2",color:"#8b5cf6",tags:["科技控","短平快"]},{name:"Zoe",level:"A2",color:"#ef4444",tags:["旅行党","破冰者"]},{name:"Tom",level:"B2",color:"#14b8a6",tags:["社会派","倾听者"]},{name:"Lily",level:"B1",color:"#d946ef",tags:["读书人","慢热型"]},{name:"Owen",level:"A2",color:"#64748b",tags:["游戏党","倾听者"]},{name:"Emma",level:"B1",color:"#f59e0b",tags:["美食家","破冰者"]},{name:"Ryan",level:"B2",color:"#3b82f6",tags:["音乐虫","深聊派"]}],Rt=864e5;function kt(e){const t=[];for(let s=0;s<20;s++){const a=st[s%st.length],c=4+s*3%11;t.push({partner:a.name,minutes:c,at:Date.now()-s*Rt-36e5,mode:s%3===0?"stretch":"chill",tags:a.tags})}return e==="demo"?t:t.slice(0,4)}const nt=new Map([["demo",kt("demo")],["test",kt("test")]]),ot=new Map([["demo",[{source:"room",topic:"最近一次旅行",strength:"能用具体细节支撑观点，表达自然。",improvement:"多用连接词把句子串起来，减少短句堆叠。",at:Date.now()-864e5}]]]),is=new Set(["破冰者","慢热型","倾听者","深聊派"]);function cs(e){const t=He.find(h=>h.account===e);if(!t)return{ok:!1,error:"账号不存在"};const s=nt.get(e)??[],a=new Map;for(const h of s)for(const b of h.tags)is.has(b)||a.set(b,(a.get(b)??0)+h.minutes);const c=[...a.entries()].map(([h,b])=>({tag:h,minutes:b})).sort((h,b)=>b.minutes-h.minutes),i=s.reduce((h,b)=>h+b.minutes,0),u=s.reduce((h,b)=>Math.max(h,b.minutes),0),$=new Set(s.map(h=>h.partner)).size,w=[...new Set(s.map(h=>new Date(h.at).toISOString().slice(0,10)))].sort().reverse();let A=w.length?1:0;for(let h=1;h<w.length;h++){const b=new Date(`${w[h-1]}T00:00:00Z`).getTime(),B=new Date(`${w[h]}T00:00:00Z`).getTime();if(b-B===Rt)A++;else break}return{ok:!0,data:{user:{account:t.account,level:t.level,tags:t.tags,levelComment:t.levelComment??"",selfDesc:t.selfDesc??""},stats:{totalMinutes:i,sessions:s.length},lastReview:(ot.get(t.account)??[]).sort((h,b)=>b.at-h.at)[0]??null,recent:s.slice(0,20),topics:c,badges:[{id:"first",title:"第一次开口",unlocked:s.length>=1},{id:"streak5",title:"连续 5 天",unlocked:A>=5},{id:"ten",title:"10 分钟不冷场",unlocked:u>=10},{id:"stretch",title:"完成进阶挑战",unlocked:s.some(h=>h.mode==="stretch")},{id:"min300",title:"累计 300 分钟",unlocked:i>=300},{id:"friends3",title:"交到 3 个语伴",unlocked:$>=3},{id:"b2",title:"等级升到 B2",unlocked:t.level==="B2"},{id:"review20",title:"回看 20 次",unlocked:!1}]}}}const $t={A2:1,B1:2,B2:3},rs=4;function ls(e,t,s){return st.map(a=>({name:a.name,level:a.level,color:a.color,tags:a.tags,shared:a.tags.filter(c=>t.includes(c)),diff:a.tags.filter(c=>!t.includes(c)),online:!1})).filter(a=>e==="chill"?a.shared.length>0:a.diff.length===a.tags.length||($t[a.level]??0)>($t[s]??0))}async function ds(e,t){const[s,a=""]=e.split("?"),c=new URLSearchParams(a),i=t??{};if(s==="/login"){const u=String(i.account??""),$=String(i.password??""),w=He.find(A=>A.account===u);return!w||w.password!==$?{ok:!1,error:"账号或密码错误（演示账号 demo / 123456）"}:{ok:!0,data:{ok:!0,user:{account:w.account,level:w.level,tags:w.tags,assessed:w.assessed}}}}if(s==="/level/assess")return{ok:!1,error:"静态演示模式：模型评分需要本地服务器"};if(s==="/level"){const u=String(i.account??""),$=He.find(d=>d.account===u);if(!$)return{ok:!1,error:"账号不存在"};const w=(d,v,E)=>Math.max(v,Math.min(E,d)),A=d=>typeof d=="number"&&Number.isFinite(d)?d:0,h=typeof i.readingAccuracy=="number"?Math.round(w(i.readingAccuracy,0,100)):null,B=(Array.isArray(i.answers)?i.answers:[]).slice(0,4).map(d=>{const v=d??{};return{seconds:A(v.seconds),words:A(v.words),pauses:A(v.pauses)}}),L=B.reduce((d,v)=>d+v.seconds,0),U=B.reduce((d,v)=>d+v.words,0),_=B.reduce((d,v)=>d+v.pauses,0),O=L/60,ne=O>0?_/O:12,V=O>0?U/O:0,z=Math.round(w(100-ne*8,20,95)),W=Math.round(w(V/1.5,20,95)),Q=B.filter(d=>d.seconds>=8).length,J=B.length===0?30:Math.round(30+Q/B.length*70),m=Math.round(h===null?z*.4+W*.3+J*.3:h*.35+z*.25+W*.2+J*.2),D=m>=80?"B2":m>=55?"B1":"A2",j=[...Array.isArray(i.interests)?i.interests.filter(d=>typeof d=="string"&&d.length>0):[],i.social,i.rhythm].filter(d=>typeof d=="string"&&d.length>0);$.level=D,$.tags=j;const g=i.assess;if(typeof g?.comment=="string"){$.levelComment=g.comment;const d=ot.get(u)??[];d.push({source:"level",topic:"初始定级",strength:"",improvement:g.comment,at:Date.now()}),ot.set(u,d)}return $.selfDesc=String(i.selfDesc??""),$.assessed=1,{ok:!0,data:{ok:!0,level:D,tags:j,scores:{accuracy:h,fluency:z,rate:W,completion:J,overall:m}}}}if(s==="/register"){const u=String(i.account??"");if(He.some(w=>w.account===u))return{ok:!1,error:"该账号已被注册（演示模式只存在浏览器里）"};const $={account:u,password:String(i.password??""),level:"B1",tags:[],assessed:0};return He.push($),nt.set(u,[]),{ok:!0,data:{ok:!0,user:{account:u,level:$.level,tags:$.tags,assessed:0}}}}if(s==="/partners"){const u=c.get("mode")??"chill",$=(c.get("tags")??"").split(",").filter(Boolean),w=c.get("level")??"B1",A=Number(c.get("offset")??0)||0,h=ls(u,$,w),b=h.length?A%h.length:0;return{ok:!0,data:{ok:!0,partners:[...h.slice(b),...h.slice(0,b)].slice(0,rs),total:h.length,realCount:0}}}if(s==="/profile")return cs(c.get("account")??"");if(s==="/practices"&&t===void 0){const u=c.get("account")??"";return{ok:!0,data:{ok:!0,practices:nt.get(u)??[]}}}return s==="/feed"||s.startsWith("/posts")?{ok:!1,error:"静态演示模式：广场需要本地服务器"}:s.startsWith("/friends")||s.startsWith("/users")||s==="/peer-review"?{ok:!1,error:"静态演示模式：好友和互评需要本地服务器"}:s==="/messages"?{ok:!1,error:"静态演示模式：私信需要本地服务器"}:s.startsWith("/ai")?{ok:!1,error:"静态演示模式：AI 练习需要本地服务器（和 API key）"}:{ok:!1,error:"静态演示模式：这个功能需要本地服务器（房间、语音、匹配队列）"}}async function P(e,t){return ds(e,t)}const S={register:e=>P("/register",e),login:e=>P("/login",e),levelAssess:e=>P("/level/assess",e),level:e=>P("/level",e),partners:(e,t,s,a,c=0,i="")=>P(`/partners?mode=${encodeURIComponent(t)}&tags=${encodeURIComponent(s.join(","))}&level=${encodeURIComponent(a)}&offset=${c}&account=${encodeURIComponent(e)}&topic=${encodeURIComponent(i)}`),practices:e=>P(`/practices?account=${encodeURIComponent(e)}`),addPractice:e=>P("/practices",e),profile:e=>P(`/profile?account=${encodeURIComponent(e)}`),roomInvite:e=>P("/room/invite",e),roomJoin:e=>P("/room/join",e),roomState:(e,t)=>P(`/room/state?roomId=${encodeURIComponent(e)}&clientId=${encodeURIComponent(t)}`),roomLeave:e=>P("/room/leave",e),queueJoin:e=>P("/queue",e),queueLeave:e=>P("/queue/leave",e),presence:e=>P("/presence",e),inviteSend:e=>P("/invite",e),invites:e=>P(`/invites?account=${encodeURIComponent(e)}`),inviteRespond:e=>P("/invite/respond",e),roomCreate:e=>P("/room/create",e),saveTranscript:e=>P("/transcript",e),aiStatus:()=>P("/ai/status"),ice:()=>P("/ice"),aiSession:e=>P("/ai/session",e),aiChat:e=>P("/ai/chat",e),aiReview:e=>P("/ai/review",e),friends:e=>P(`/friends?account=${encodeURIComponent(e)}`),friendRequest:e=>P("/friends/request",e),friendRespond:e=>P("/friends/respond",e),friendRemove:e=>P("/friends/remove",e),friendSearch:(e,t)=>P(`/friends/search?q=${encodeURIComponent(e)}&account=${encodeURIComponent(t)}`),userView:(e,t)=>P(`/users/view?account=${encodeURIComponent(e)}&viewer=${encodeURIComponent(t)}`),peerReview:e=>P("/peer-review",e),peerLatest:(e,t)=>P(`/peer-review/latest?to=${encodeURIComponent(e)}&from=${encodeURIComponent(t)}`),messages:(e,t)=>P(`/messages?account=${encodeURIComponent(e)}&with=${encodeURIComponent(t)}`),sendMessage:e=>P("/messages",e),feed:(e,t={})=>P(`/feed?account=${encodeURIComponent(e)}&topic=${encodeURIComponent(t.topic??"")}&friends=${t.friends?"1":"0"}&offset=${t.offset??0}`),createPost:e=>P("/posts",e),likePost:(e,t)=>P("/posts/like",{account:t}),deletePost:(e,t)=>P("/posts/delete",{account:t}),commentPost:e=>P("/posts/comment",e),signalSend:e=>P("/signal",e),signalPoll:(e,t)=>P(`/signal?roomId=${encodeURIComponent(e)}&since=${t}`)},it="linguamate.session",Ht="linguamate.token";function he(){const e=localStorage.getItem(it);if(!e)return null;try{return JSON.parse(e)}catch{return null}}function Dt(e){localStorage.setItem(it,JSON.stringify(e))}function jt(e,t){Dt(e),t&&localStorage.setItem(Ht,t)}function us(e){const t=he();if(!t)return null;const s={...t,...e};return Dt(s),s}function Ut(){localStorage.removeItem(it),localStorage.removeItem(Ht)}async function ps(e){const t=await S.register(e);return t.ok?(jt(t.data.user,t.data.token??""),{ok:!0}):{ok:!1,msg:t.error}}async function hs(e,t){const s=await S.login({account:e,password:t});return s.ok?(jt(s.data.user,s.data.token??""),{ok:!0}):{ok:!1,msg:s.error}}const It="lm.client";function Se(){let e=sessionStorage.getItem(It);return e||(e=crypto.randomUUID(),sessionStorage.setItem(It,e)),e}let at=[];function Ne(e){at.push(e)}function ms(){for(const e of at)try{e()}catch{}at=[]}const Pt={最近一次旅行:{title:"最近一次旅行",words:["trip","scenery","crowded","get away","book a ticket","local food"],phrases:["I went to … for a few days.","The thing I remember most is …","I'd go back tomorrow if I could."],questions:["Where did you go and who did you go with?","Was there anything you would do differently?"],sample:"Last spring I went to a small town near the mountains with two friends. We stayed for three days and mostly walked around. The thing I remember most is the morning market — it was noisy but the food was amazing. I would go back, but next time I would go on a weekday.",tips:["trip 的 /tr/ 不要读成「吹」","scenery 重音在第一个音节"],background:"小城/小镇话题在英国口语里很常见，说具体细节比说形容词更容易听懂。",followUps:["Would you go again?","Do you prefer cities or small towns?"]},你最近在追的剧:{title:"你最近在追的剧",words:["episode","plot","character","hooked","recommend","binge-watch"],phrases:["I'm three episodes in and already hooked.","The plot is simple, but the acting carries it.","No spoilers, I promise."],questions:["What are you watching right now?","Would you recommend it to a beginner?"],sample:"I'm watching a crime series at the moment. I'm only three episodes in, but I'm already hooked. The plot is not very original, but the main character is really well written. I'd recommend it if you like slow stories.",tips:["character 的 ch 读 /k/","hooked 结尾的 /t/ 要轻"],background:"聊剧最容易冷场在「剧名」——准备一句剧情概括比记住剧名更有用。",followUps:["Who is your favourite character?","Do you watch with subtitles?"]},一个让你开心的周末:{title:"一个让你开心的周末",words:["weekend","sleep in","hang out","unexpected","make my day","chill"],phrases:["I slept in and then …","Out of nowhere, …","It still makes me smile."],questions:["What did you do last weekend?","What makes a weekend good for you?"],sample:"Last weekend I did almost nothing, and that was the point. I slept in, made a late breakfast, and then walked to a park nearby. Out of nowhere, I met a friend I had not seen for months. We just sat and talked for two hours.",tips:["slept 的 /pt/ 连读要轻","weekend 重音在第一音节"],background:"「什么都不做」也是好答案，比硬编行程更自然。",followUps:["Do you prefer busy or quiet weekends?","What did you do on Sunday?"]},你最拿手的一道菜:{title:"你最拿手的一道菜",words:["recipe","ingredient","stir-fry","season","boil","taste"],phrases:["It only takes about ten minutes.","The key is to …","I learned it from …"],questions:["What can you cook well?","How did you learn to make it?"],sample:"The one thing I can cook well is tomato and egg noodles. It only takes about ten minutes. The key is to stir-fry the egg first, then take it out before you cook the tomato. I learned it from my mother, and I still make it the same way.",tips:["ingredient 重音在第二个音节","recipe 读 /ˈresəpi/，不是「瑞赛普」"],background:"讲菜谱时用 first / then / after that，比背单词更像「会说」。",followUps:["Is it easy for a beginner?","What food do you miss from home?"]},通勤路上你做什么:{title:"通勤路上你做什么",words:["commute","subway","traffic","podcast","on the way","rush hour"],phrases:["It takes me about … minutes.","I usually listen to …","The worst part is …"],questions:["How do you get to work or school?","What do you do on the way?"],sample:"I take the subway, and it takes about forty minutes. On the way I usually listen to a podcast or review vocabulary. The worst part is rush hour — sometimes I have to wait for two or three trains.",tips:["commute 重音在第二个音节","usually 读 /ˈjuːʒuəli/，别读成「优苏里」"],background:"通勤是雅思 part 1 高频题，说清楚「多久 + 干什么 + 最烦哪一段」就够。",followUps:["Would you rather drive?","What do you do when the train is late?"]},"手机里最常用的三个 App":{title:"手机里最常用的三个 App",words:["app","notification","screen time","useful","annoying","delete"],phrases:["I use it mostly for …","I should probably spend less time on …","It's useful but distracting."],questions:["Which apps do you use the most?","Is there one you would like to use less?"],sample:"The three apps I use most are a chat app, a map app and a video app. I use the map app mostly for commuting, and the video app when I am too tired to read. Honestly, I should spend less time on the video app. It is useful but distracting.",tips:["apps 的复数 /s/ 要出来","distracting 重音在第二个音节"],background:"这类题好答，因为例子是你自己的日常，词汇不够也能说清楚。",followUps:["Which one could you live without?","Do you turn off notifications?"]},你最近在学什么:{title:"你最近在学什么",words:["practise","struggle with","get the hang of","progress","step by step","routine"],phrases:["I've been learning it for about two months.","The hardest part is …","I try to practise a little every day."],questions:["What are you learning these days?","What is the hardest part of it?"],sample:"I've been learning English speaking for about two months. The hardest part is not grammar — it is speaking without planning first. I try to practise ten minutes every day, and I record myself once a week to hear the difference.",tips:["practise 重音在第一个音节","months 结尾的 /θs/ 别省略"],background:"「在学什么」几乎必被追问「难在哪」，先想好一句「难在哪」。",followUps:["How do you practise?","What would you like to learn next?"]},工作或学习里最烦的事:{title:"工作或学习里最烦的事",words:["deadline","handle","figure out","delay","pressure","give up"],phrases:["The most annoying thing is …","I haven't figured out how to …","I try not to give up."],questions:["What is the most annoying part of your week?","How do you usually deal with it?"],sample:"The most annoying thing for me is waiting for other people to finish their part. I cannot start until they do, so everything gets pushed back. I have not figured out a good way to handle it yet. Usually I just make a list and do what I can.",tips:["figured 的 /g/ 不要吞掉","pressure 读 /ˈpreʃə/"],background:"抱怨类话题最容易说成抱怨，加一句「我怎么处理」会显得成熟。",followUps:["Does it affect your sleep?","What would you change about it?"]},一张你舍不得删的照片:{title:"一张你舍不得删的照片",words:["photo","memory","blurry","take a picture","look back","moment"],phrases:["It's not even a good photo — it's blurry.","Whenever I look at it, I remember …","I keep it because …"],questions:["What is one photo you would never delete?","Why does it matter to you?"],sample:"It's a photo of my grandparents' kitchen, and it is honestly blurry. I took it by accident one summer. Whenever I look at it, I remember the noise and the smell of that kitchen. I keep it because nobody cooks there anymore.",tips:["photo 的 /f/ 用上牙轻碰下唇","blurry 重音在第一音节"],background:"讲照片=讲一个小故事，用「时间 + 谁 + 为什么留着」三段就够。",followUps:["Do you print photos?","Do you take many photos?"]},如果明天放假一天:{title:"如果明天放假一天",words:["day off","plan","spontaneous","somewhere","relax","waste"],phrases:["If I had a day off tomorrow, I would …","I'd probably end up …","I would not plan anything."],questions:["What would you do with a free day?","Would you plan it or just go?"],sample:"If I had a day off tomorrow, I would not plan anything. I would probably sleep in, then take a train somewhere near the city and walk around. I would end up in a small restaurant and waste the whole afternoon there.",tips:["would 的 /d/ 轻轻带出即可","I'd 读成一个音节"],background:"虚拟语气（would）用错也不影响交流，敢用就比不用强。",followUps:["Would you go alone or with someone?","What would you avoid doing?"]}},vs=["最近一次旅行","你最近在追的剧","你最拿手的一道菜","通勤路上你做什么","如果明天放假一天"],fs={电影迷:["你最近在追的剧","一张你舍不得删的照片"],科技控:["手机里最常用的三个 App","你最近在学什么"],旅行党:["最近一次旅行","如果明天放假一天"],社会派:["工作或学习里最烦的事","通勤路上你做什么"],摄影:["一张你舍不得删的照片","最近一次旅行"],健身:["你最拿手的一道菜","通勤路上你做什么"],宠物:["一张你舍不得删的照片","一个让你开心的周末"],动漫:["你最近在追的剧","一张你舍不得删的照片"],咖啡:["你最拿手的一道菜","通勤路上你做什么"],露营:["最近一次旅行","如果明天放假一天"],音乐虫:["你最近在追的剧","一张你舍不得删的照片"],美食家:["你最拿手的一道菜","最近一次旅行"],游戏党:["你最近在追的剧","手机里最常用的三个 App"],读书人:["你最近在学什么","一张你舍不得删的照片"]},bs=["工作或学习里最烦的事","你最近在学什么"];function gs(e){const t=[];for(const s of e)for(const a of fs[s]??[])t.includes(a)||t.push(a);for(const s of bs)t.includes(s)||t.push(s);return t.slice(0,4)}function ct(e){return Pt[e]??null}const ws=[],We=[{title:"最近一件让你开心的小事",en:"A small thing that made your day",tips:[{en:"Honestly, the smallest thing made my day yesterday.",cn:"说真的，昨天一件极小的事让我开心了一整天。"},{en:"It's nothing special, but it still makes me smile.",cn:"没什么特别的，但想起来还是会笑。"},{en:"I guess small things hit harder than big ones.",cn:"我觉得小事反而比大事更打动人。"},{en:"I almost missed it, but then I noticed and felt great.",cn:"我差点错过，但注意到之后心情特别好。"}]},{title:"你最近在追的剧或游戏",en:"What you are binge-watching lately",tips:[{en:"I'm three episodes in and already hooked.",cn:"我才看了三集就已经上头了。"},{en:"The plot is simple, but the acting carries it.",cn:"剧情一般，但演技撑住了。"},{en:"I'd recommend it if you like slow stories.",cn:"如果你喜欢慢节奏的故事，我推荐。"},{en:"No spoilers, I promise.",cn:"放心，我不剧透。"}]},{title:"如果能立刻去一个地方",en:"One place you would go tomorrow",tips:[{en:"If I could teleport, I would be on a beach right now.",cn:"要是能瞬移，我现在就在海滩上了。"},{en:"I have been saving a trip for months.",cn:"我为一个旅行攒了好几个月的钱。"},{en:"I prefer small towns to big cities.",cn:"比起大城市，我更喜欢小镇。"},{en:"The food is honestly half the reason.",cn:"说真的，吃占了一半的理由。"}]}],se=e=>document.querySelector(e),ys={chill:"轻松闲聊",stretch:"挑战进阶"};function Bt(e){return`
    <div class="topic-head">
      <span class="badge">今日推荐话题</span>
      <h2>${e.title}</h2>
      <p class="sub">${e.en}</p>
    </div>
    <ul class="tips">
      ${e.tips.map(t=>`<li><b>${t.en}</b><span>${t.cn}</span></li>`).join("")}
    </ul>`}function ks(){const e=he();return`
  <div class="lobby">
    <div class="lobby-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="lobby-who">
        <span>${e?.account??"未登录"}</span>
        <span class="dot-sep">·</span>
        <span>${e?.level??"B1"}</span>
        <div class="top-actions">
          <div class="menu" id="room-menu">
            <button class="pill-link" type="button" id="room-menu-btn">房间 ▾</button>
            <div class="menu-panel">
              <button type="button" data-room="create">创建房间</button>
              <button type="button" data-room="join">加入房间</button>
            </div>
          </div>
          <a class="pill-link" href="#/feed">广场</a>
          <a class="pill-link" href="#/friends">好友</a>
          <a class="pill-link" href="#/me">我的</a>
          <button class="link-quit" id="lobby-logout">退出</button>
        </div>
      </div>
    </div>

    <div class="hall">
      <section class="stage" id="stage">
        <div class="stage-head" id="stage-head">
          <h2>今天想怎么聊？</h2>
          <p class="sub">选一个，系统马上开始配对</p>
        </div>

        <div class="modes" id="modes">
          <button class="mode" type="button" data-mode="chill">
            <span class="mode-name">轻松闲聊</span>
            <span class="mode-desc">和标签有交集的人聊今天的话题</span>
          </button>
          <span class="or">或</span>
          <button class="mode" type="button" data-mode="stretch">
            <span class="mode-name">挑战进阶</span>
            <span class="mode-desc">换一个完全不同的话题，逼自己换频道</span>
          </button>
        </div>

        <div id="search-area"></div>
        <div id="results"></div>
      </section>

      <aside class="side">
        <section class="card topic">
          <div id="topic-box">${Bt(We[0])}</div>
          <div class="topic-foot">
            <button class="btn ghost sm" type="button" id="topic-next">换个话题</button>
          </div>
        </section>
      </aside>
    </div>

    <div class="mask" id="invite-mask" hidden>
      <div class="modal invite-modal">
        <h3>有人邀请你一起练</h3>
        <div id="invite-list"></div>
      </div>
    </div>

    <div class="mask" id="prep-mask" hidden>
      <div class="modal prep-modal">
        <button class="modal-x" id="prep-close" type="button" aria-label="关闭">×</button>
        <h3 id="prep-title">这次想聊什么？</h3>
        <div id="prep-body"></div>
        <div class="prep-actions" id="prep-actions"></div>
      </div>
    </div>

    <div class="mask" id="new-room-mask" hidden>
      <div class="modal new-room-modal">
        <h3>创建房间，想怎么聊？</h3>
        <div class="new-room-actions">
          <button class="btn" type="button" data-new-mode="chill">轻松闲聊</button>
          <button class="btn ghost" type="button" data-new-mode="stretch">挑战进阶</button>
        </div>
        <button class="link" type="button" id="new-room-cancel">取消</button>
      </div>
    </div>
  </div>`}function $s(){const e=he(),t=e?.tags??ws,s=e?.level??"B1";let a="";const c=p=>{try{speechSynthesis.cancel();const q=new SpeechSynthesisUtterance(p);q.lang="en-US",q.rate=.9,window.setTimeout(()=>{try{speechSynthesis.speak(q)}catch{}},20)}catch{}},i=se("#stage"),u=se("#stage-head"),$=se("#modes"),w=se("#search-area"),A=se("#results"),h=se("#topic-box"),b=se("#invite-mask"),B=se("#invite-list");let L=null,U=0,_,O,ne=0,V=0,z=0,W=0;const Q=()=>{_!==void 0&&(window.clearInterval(_),_=void 0)},J=()=>{h.innerHTML=Bt(We[ne])},m=()=>{if(!L){w.innerHTML="";return}w.innerHTML=`
      <div class="bar">
        <span class="search-dot"></span>
        <b>正在找「${ys[L]}」的语伴…</b>
        <span class="muted">已等待 <span id="wait">${U}</span> 秒</span>
        <button class="btn ghost sm" type="button" id="cancel">取消匹配</button>
      </div>
      <p class="ai-hint" id="ai-hint" ${U<15?"hidden":""}>
        还没找到合适的？<button class="link" type="button" id="ai">换 AI 练习 →</button>
      </p>`,se("#cancel").onclick=d,se("#ai").onclick=()=>{Q(),S.queueLeave({clientId:Se()}),sessionStorage.setItem("lm.ai.start",JSON.stringify({mode:L??"chill",topic:a})),location.hash="#/ai"}},D=p=>{if(p.length===0){A.innerHTML='<div class="empty-box">这个模式里现在没有人，等一会儿再试</div>';return}const q=p.length-W,R=z>q;A.innerHTML=`
      ${R?'<div class="results-bar"><button class="btn ghost sm" type="button" id="reshuffle">换一批</button></div>':""}
      <div class="grid-mates">
        ${p.map(k=>{const X=k.online?k.sameTopic?'<span class="shared same">同话题</span>':'<span class="shared">在线</span>':L==="chill"?`<span class="shared">共同标签 ${k.shared.length}</span>`:k.diff.length>=2?`<span class="shared diff">话题差异 ${k.diff.length}</span>`:k.diff.length===1?`<span class="shared diff">新话题 ${k.diff[0]}</span>`:'<span class="shared diff">等级更高</span>',ge=k.online?`<button class="btn sm" type="button" data-invite-user="${k.name}">邀请</button>`:'<span class="muted">示例语伴</span>';return`
          <article class="mate">
            <div class="mate-head">
              <span class="ava" style="background:${k.color}">${k.name[0]}</span>
              <div><b>${k.name}</b><span class="muted">${k.level}</span></div>
              ${X}
            </div>
            <div class="tags">
              ${k.tags.map(De=>`<span class="tag ${k.shared.includes(De)?"hit":""}">${De}</span>`).join("")}
            </div>
            <div class="mate-actions">${ge}</div>
          </article>`}).join("")}
      </div>`,A.querySelectorAll("[data-invite-user]").forEach(k=>{k.onclick=async()=>{if(!e)return;k.disabled=!0,k.textContent="邀请中…";const X=await S.inviteSend({fromAccount:e.account,fromClientId:Se(),toAccount:k.dataset.inviteUser??""});if(!X.ok){k.disabled=!1,k.textContent="邀请",A.insertAdjacentHTML("beforeend",`<div class="empty-box">${X.error}</div>`);return}location.hash="#/wait/"+X.data.roomId}});const te=document.querySelector("#reshuffle");te&&(te.onclick=()=>{x(V+4)})},x=async p=>{const q=L;if(!q||!e)return;const R=await S.partners(e.account,q,t,s,p,a);if(!(!L||L!==q)){if(!R.ok){A.innerHTML=`<div class="empty-box">${R.error}</div>`;return}z=R.data.total,W=R.data.realCount,V=z?p%z:0,D(R.data.partners)}},j=async p=>{e&&await S.presence({account:e.account,clientId:Se()})},g=async(p,q)=>{L=p,a=q,U=0,Q(),i.classList.add("is-searching"),u.hidden=!0,$.hidden=!0,m(),A.innerHTML="";const R=document.querySelector("#wait");R&&(R.textContent="0"),_=window.setInterval(()=>{U++;const te=document.querySelector("#wait");te&&(te.textContent=String(U)),U===15&&m()},1e3),V=0,z=0,W=0,await j(),await x(0),window.clearInterval(O),O=window.setInterval(()=>{L&&x(V)},3e3)};function d(){Q(),window.clearInterval(O),L&&S.queueLeave({clientId:Se()}),L=null,U=0,V=0,z=0,W=0,w.innerHTML="",A.innerHTML="",i.classList.remove("is-searching"),u.hidden=!1,$.hidden=!1,j()}const v=p=>{if(e){if(p.length===0){b.hidden=!0,B.innerHTML="";return}b.hidden=!1,B.innerHTML=p.map(q=>`
        <div class="invite-row" data-invite="${q.id}">
          <b class="invite-name">${q.from}</b>
          <div class="tags">
            ${q.tags.map(R=>`<span class="tag ${t.includes(R)?"hit":""}">${R}</span>`).join("")}
          </div>
          <div class="invite-row-actions">
            <button class="btn sm" type="button" data-accept="${q.id}">接受</button>
            <button class="btn ghost sm" type="button" data-decline="${q.id}">拒绝</button>
          </div>
        </div>`).join(""),B.querySelectorAll("[data-accept]").forEach(q=>{q.onclick=async()=>{const R=await S.inviteRespond({inviteId:q.dataset.accept??"",account:e.account,clientId:Se()});R.ok&&R.data.roomId&&(b.hidden=!0,location.hash="#/room/"+R.data.roomId)}}),B.querySelectorAll("[data-decline]").forEach(q=>{q.onclick=async()=>{await S.inviteRespond({inviteId:q.dataset.decline??"",account:e.account,clientId:Se()}),await E()}})}},E=async()=>{if(!e)return;const p=await S.invites(e.account);p.ok&&v(p.data.invites)},C=se("#prep-mask"),N=se("#prep-title"),l=se("#prep-body"),I=se("#prep-actions");let M,ce="match",re="chill",F="";const G=()=>{window.clearInterval(M),C.hidden=!0,l.innerHTML="",I.innerHTML=""};se("#prep-close").onclick=()=>{G(),j()};const Y=async(p,q)=>{if(!e)return;const R=await S.roomCreate({account:e.account,clientId:Se()});if(!R.ok){A.innerHTML=`<div class="empty-box">${R.error}</div>`;return}location.hash="#/room/"+R.data.roomId},ee=()=>{const p=F,q=re,R=ce;G(),R==="create"?Y():g(q,p)},ue=()=>{const p=ct(F);if(!p){l.innerHTML='<p class="muted">这个话题还没有预习内容</p>';return}l.innerHTML=`
      <div class="prep-scroll">
        <div class="prep-line"><h5>背景</h5><p>${p.background}</p></div>
        <div class="prep-line"><h5>6 个词</h5><div class="words">${p.words.map(k=>`<button class="word" type="button" data-say="${k}">${k}</button>`).join("")}</div></div>
        <div class="prep-line"><h5>3 个句型</h5>${p.phrases.map(k=>`<div class="phrase" data-say="${k}"><span class="en">${k}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
        <div class="prep-line"><h5>示范回答</h5><div class="phrase" data-say="${p.sample}"><span class="en">${p.sample}</span><button class="say" type="button">🔊</button></div></div>
        <div class="prep-line"><h5>发音提醒</h5><ul class="prep-list">${p.tips.map(k=>`<li>${k}</li>`).join("")}</ul></div>
        <div class="prep-line"><h5>可以问对方</h5>${p.questions.map(k=>`<div class="phrase" data-say="${k}"><span class="en">${k}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
        <div class="prep-line"><h5>可能被追问</h5><ul class="prep-list">${p.followUps.map(k=>`<li>${k}</li>`).join("")}</ul></div>
      </div>
      <p class="prep-tip">点 🔊 听读音；再点同一个可以停止朗读。</p>`;let q=null;l.querySelectorAll("[data-say]").forEach(k=>{k.onclick=X=>{if(X.stopPropagation(),q===k&&speechSynthesis.speaking){speechSynthesis.cancel(),q=null;return}q=k,c(k.dataset.say??"")}});let R=20;const te=()=>{I.innerHTML=`
        <button class="btn ghost sm" id="prep-skip" type="button">跳过预习</button>
        <button class="btn sm" id="prep-go" type="button" ${R>0?"disabled":""}>${R>0?`开始（${R}s）`:"开始"}</button>`,se("#prep-skip").onclick=ee,se("#prep-go").onclick=ee};te(),window.clearInterval(M),M=window.setInterval(()=>{R-=1,R<=0&&(R=0,window.clearInterval(M)),te()},1e3)},le=(p,q)=>{ce=q,re=p;const R=p==="chill"?vs:gs(t);N.textContent=p==="chill"?"轻松闲聊：先选一个话题":"挑战进阶：按你的标签推荐",I.innerHTML="",l.innerHTML=`
      <p class="prep-note">选好话题后先看预习素材，20 秒后可开始（也可跳过）。</p>
      <div class="topic-grid">
        ${R.map(te=>`<button class="topic-card" type="button" data-topic="${te}">${te}</button>`).join("")}
      </div>`,l.querySelectorAll("[data-topic]").forEach(te=>{te.onclick=()=>{F=te.dataset.topic??R[0],N.textContent=F,ue()}}),C.hidden=!1},K=se("#room-menu");let oe;const fe=()=>{window.clearTimeout(oe),K.classList.add("open")},ye=()=>{window.clearTimeout(oe),oe=window.setTimeout(()=>K.classList.remove("open"),800)},$e=()=>{window.clearTimeout(oe),K.classList.remove("open")};K.addEventListener("mouseenter",fe),K.addEventListener("mouseleave",ye),document.addEventListener("click",$e),se("#room-menu-btn").onclick=p=>{p.stopPropagation(),K.classList.toggle("open")};const o=se("#new-room-mask");document.querySelectorAll("[data-room]").forEach(p=>{p.onclick=()=>{if(p.dataset.room==="join"){location.hash="#/join";return}o.hidden=!1}}),o.querySelectorAll("[data-new-mode]").forEach(p=>{p.onclick=()=>{o.hidden=!0,le(p.dataset.newMode??"chill","create")}}),se("#new-room-cancel").onclick=()=>{o.hidden=!0},se("#lobby-logout").onclick=()=>{Ut(),location.hash="#/login"},se("#topic-next").onclick=()=>{if(We.length<2)return;let p=ne;for(;p===ne;)p=Math.floor(Math.random()*We.length);ne=p,J()},$.querySelectorAll(".mode").forEach(p=>{p.onclick=()=>le(p.dataset.mode??"chill","match")});const f=window.setInterval(()=>{j()},3e3),y=window.setInterval(()=>{E()},2e3);j(),E(),Ne(()=>{window.clearInterval(f),window.clearInterval(y),window.clearInterval(O),window.clearTimeout(oe),document.removeEventListener("click",$e),K.removeEventListener("mouseenter",fe),K.removeEventListener("mouseleave",ye),Q(),j()})}const St=e=>document.querySelector(e),xt=["#7c6cf6","#12b3a6","#ff6b4a","#f0a91b","#0ea5e9","#8b5cf6","#ef4444","#14b8a6"];function Is(e){let t=0;for(const s of e)t+=s.charCodeAt(0);return xt[t%xt.length]}function rt(e){const t=new Date(e);return`${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}const _e=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t),Ss={room:"真人练习",ai:"AI 练习",level:"初始定级"};function xs(e){if(!e)return`<div class="review-card">
      <div class="review-head"><b>评语</b></div>
      <p class="review-empty">还没有评语。完成一次练习或重新定级后，这里会显示最近一次的建议。</p>
    </div>`;const t=Ss[e.source]??"练习";return`<div class="review-card">
    <div class="review-head">
      <b>评语</b>
      <span class="review-meta">${rt(e.at)} · ${t}${e.topic?` · ${_e(e.topic)}`:""}</span>
    </div>
    ${e.strength?`<div class="rv"><b>优点</b><span>${_e(e.strength)}</span></div>`:""}
    <div class="rv"><b>改进</b><span>${_e(e.improvement)}</span></div>
  </div>`}function Ts(e){if(e.length===0)return'<div class="empty-box">还没有练习记录，去大厅找一个语伴吧</div>';const t=[];let s=-1;for(const a of e.slice(0,20)){const c=new Date(a.at).getFullYear();c!==s&&(t.push(`<li class="year-row">${c} 年</li>`),s=c);const i=a.mode==="chill"?'<span class="mode-badge chill">闲聊</span>':a.mode==="stretch"?'<span class="mode-badge stretch">进阶</span>':"";t.push(`<li class="p-row">
      <span class="r-date">${rt(a.at)}</span>
      <span class="r-who">${a.partner}</span>
      ${i}
      <span class="r-min ${a.minutes<3?"short":""}">${a.minutes} 分钟</span>
      <span class="r-tags">${a.tags.map(u=>`<i>${u}</i>`).join("")}</span>
    </li>`)}return`<ul class="recent-list">${t.join("")}</ul>`}const Ls={电影迷:"影视",科技控:"科技",旅行党:"旅行",社会派:"社会",音乐虫:"音乐",美食家:"美食",游戏党:"游戏",读书人:"读书"};function Cs(e){const t=e.length,s=300,a=150,c=100,i=Math.max(...e.map(L=>L.minutes),1),u=(L,U)=>{const _=-Math.PI/2+L*2*Math.PI/t;return[a+Math.cos(_)*U,a+Math.sin(_)*U]},$=[.25,.5,.75,1].map(L=>`<polygon points="${e.map((U,_)=>u(_,c*L).join(",")).join(" ")}" fill="none" stroke="#e6e7eb" />`).join(""),w=e.map((L,U)=>{const[_,O]=u(U,c);return`<line x1="${a}" y1="${a}" x2="${_}" y2="${O}" stroke="#e6e7eb" />`}).join(""),A=e.map(L=>L.minutes>0?Math.max(c*.1,L.minutes/i*c):0),h=e.map((L,U)=>u(U,A[U]).join(",")).join(" "),b=e.map((L,U)=>{const[_,O]=u(U,A[U]);return`<circle cx="${_}" cy="${O}" r="3" fill="#12b3a6" />`}).join(""),B=e.map((L,U)=>{const[_,O]=u(U,c+26);return`<text x="${_}" y="${O}" text-anchor="middle" dominant-baseline="middle" font-size="11" fill="#6b7280">${Ls[L.tag]??L.tag}</text>`}).join("");return`<svg class="radar" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
    ${$}${w}
    <polygon points="${h}" fill="rgba(18,179,166,0.16)" stroke="#12b3a6" stroke-width="2" stroke-linejoin="round" />
    ${b}${B}
  </svg>`}function Ms(e){if(e.length===0)return'<div class="empty-box">还没有练习记录，聊过一次就会有图</div>';if(e.length<3)return`<ul class="topic-bars">${e.map(s=>`<li><span>${s.tag}</span><b>${s.minutes} 分钟</b></li>`).join("")}</ul>`;const t=e.slice(0,3).map(s=>`${s.tag} ${s.minutes}′`).join(" · ");return`<div class="radar-wrap">${Cs(e)}</div><p class="topic-top">聊得最多：${t}</p>`}function qs(e){const t=e.user,s=e.recent??[],a=e.topics??[],c=e.badges??[],i=s.length?rt(s[0].at):"—";return`
    <section class="card pcard">
      <div class="pcard-head">
        <span class="ava big" style="background:${Is(t.account)}">${t.account[0]}</span>
        <div class="pcard-who">
          <h1>${t.account}</h1>
          <span class="level-badge">${t.level}</span>
        </div>
      </div>

      <div class="tags">
        ${t.tags.map(u=>`<span class="tag">${u}</span>`).join("")}
      </div>

      ${xs(e.lastReview)}

      ${t.selfDesc?`<p class="self-desc">${_e(t.selfDesc)}</p>`:""}

      <div class="stats">
        <div class="stat"><b>${e.stats.totalMinutes}</b><span>累计练习分钟</span></div>
        <div class="stat"><b>${e.stats.sessions}</b><span>练习次数</span></div>
        <div class="stat"><b>${i}</b><span>最近一次</span></div>
      </div>
    </section>

    <section class="card recent">
      <h2>最近练习</h2>
      ${Ts(s)}
    </section>

    <section class="card growth">
      <h2>成长图谱</h2>
      <p class="sub">按聊过的话题统计（分钟）</p>
      ${Ms(a)}
    </section>

    <section class="card badges-card">
      <h2>成就墙</h2>
      <div class="badge-grid">
        ${c.map(u=>`<div class="badge ${u.unlocked?"":"lock"}"><b>${u.title}</b><span>${u.unlocked?"已解锁":"未解锁"}</span></div>`).join("")}
      </div>
    </section>`}function As(){return`
  <div class="profile">
    <div class="profile-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <a class="pill-link" href="#/app">返回大厅</a>
        <a class="pill-link" href="#/feed">广场</a>
        <a class="pill-link" href="#/friends">好友</a>
        <button class="link-quit" type="button" id="profile-logout">退出</button>
      </div>
    </div>

    <div id="profile-body">
      ${he()?'<div class="card"><div class="empty-box">正在加载…</div></div>':'<div class="card"><div class="empty-box">未登录</div></div>'}
    </div>
  </div>`}function Es(){const e=St("#profile-body"),t=he();if(St("#profile-logout").onclick=()=>{Ut(),location.hash="#/login"},!t)return;(async()=>{const a=await S.profile(t.account);if(!a.ok){e.innerHTML=`<div class="card"><div class="empty-box">${a.error}</div></div>`;return}try{e.innerHTML=qs(a.data)}catch(c){console.error("[profile] 渲染失败",c),e.innerHTML='<div class="card"><div class="empty-box">页面数据不完整，刷新试试；还不行就把这里的情况告诉开发者</div></div>'}})()}const ke=e=>document.querySelector(e),Tt=45,et=20,Lt="My name is Alex and I live in a small city near the sea. On weekdays I study in the morning and work in a small cafe in the afternoon. In the evening I usually go running by the river, and then I read for half an hour before bed.",Ct=["What do you usually do on a normal weekday?","What is one thing you would like to change about your daily routine?"],Rs=["电影迷","科技控","旅行党","社会派"],Hs=["破冰者","慢热型","倾听者"],Ds=["短平快","深聊派"];function js(){return`<div class="level-shell">
    <div class="level-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions"><span class="muted">${he()?.account??"未登录"}</span></div>
    </div>

    <div class="level-grid">
      <section class="card level-card">
        <div class="level-head">
          <h1>大概三分钟，给你一个起点</h1>
        </div>
        <div id="level-body"></div>
      </section>

      <aside class="card level-side">
        <div id="side-body"></div>
      </aside>
    </div>
  </div>`}function Us(e,t,s=12){return new Promise(a=>{const c=document.createElement("div");c.className="mask",c.innerHTML=`<div class="modal ask-modal">
      <h3>${e}</h3>
      <input id="ask-input" maxlength="${s}" placeholder="${t}" />
      <div class="ask-actions">
        <button class="btn ghost sm" type="button" data-cancel>取消</button>
        <button class="btn sm" type="button" data-ok>确定</button>
      </div>
    </div>`,document.body.appendChild(c);const i=c.querySelector("#ask-input"),u=$=>{c.remove(),a($)};i.focus(),c.querySelector("[data-ok]").addEventListener("click",()=>u(i.value.trim()||null)),c.querySelector("[data-cancel]").addEventListener("click",()=>u(null)),i.addEventListener("keydown",$=>{$.key==="Enter"&&u(i.value.trim()||null)})})}function Ps(){const e=he();if(!e){location.hash="#/login";return}const t=ke("#level-body"),s=ke("#side-body"),a=ke(".level-grid"),c=ke(".level-side");let i=null,u=null,$=null,w=!1,A=null;const h=[],b=m=>{c.hidden=!m,c.style.display=m?"":"none",a.classList.toggle("full",!m)},B=()=>{s.innerHTML=`
      <h3>朗读提示</h3>
      <ul class="side-list">
        <li>不用读快，<b>清楚</b>比快重要。</li>
        <li>读错了继续往下读，不用回头改。</li>
        <li>遇到不会的词，跳过去就好。</li>
        <li>读完按「我读完了」。</li>
      </ul>`},L=m=>{s.innerHTML=`
      <h3>第 ${m+1} 题怎么答</h3>
      <ul class="side-list">
        <li>先用一句话回答，再补一个<b>细节</b>或例子。</li>
        <li>最多 ${et} 秒，够了就点「说完了」。</li>
        <li>不会的词，用简单的词绕着说。</li>
        <li>可以说 "um…" 停顿，但别一直沉默。</li>
      </ul>`},U=()=>{u&&(u.close().catch(()=>{}),u=null)},_=async()=>i||(i=await navigator.mediaDevices.getUserMedia({audio:!0}),i),O=async(m,D)=>{const x=await _();let j=0,g=0,d=!1,v=0,E=!1,C="",N="";return await new Promise(l=>{let I=0,M;const ce=()=>{if(E)return;E=!0,window.clearInterval(I),M&&window.clearInterval(M),U();const F=(C||N).trim();l({seconds:j,text:F,words:F.split(/\s+/).filter(Boolean).length,pauses:g})};$=ce;const re=window.SpeechRecognition??window.webkitSpeechRecognition;if(re)try{const F=new re;F.lang="en-US",F.continuous=!0,F.interimResults=!0,F.onresult=G=>{const Y=G;let ee="";for(let ue=Y.resultIndex;ue<Y.results.length;ue++){const le=Y.results[ue];le.isFinal?C=`${C} ${le[0].transcript}`.trim():ee+=le[0].transcript}N=ee.trim()},F.onerror=()=>{},F.onend=()=>{},F.start(),Re=F}catch{Re=null}try{u=new AudioContext;const F=u.createMediaStreamSource(x),G=u.createAnalyser();G.fftSize=512,F.connect(G);const Y=new Float32Array(G.fftSize);M=window.setInterval(()=>{G.getFloatTimeDomainData(Y);let ee=0;for(let K=0;K<Y.length;K++)ee+=Y[K]*Y[K];const ue=Math.sqrt(ee/Y.length)>.02,le=Date.now();ue?(v=le,d=!0):d&&le-v>1200&&(d=!1,g++)},100)}catch{}I=window.setInterval(()=>{j++,D(j),j>=m&&ce()},1e3),D(0)}).finally(()=>{try{Re?.stop()}catch{}Re=null,$=null})},ne=()=>{b(!0),B(),t.innerHTML=`
      <div class="passage">
        <div class="passage-label">请朗读下面这段话（限时 ${Tt} 秒）</div>
        <p>${Lt}</p>
      </div>

      <div class="rec-stage small">
        <div class="rec-timer" id="rec-timer">00:00</div>
      </div>

      <button class="btn" id="rec-go" type="button">开始朗读</button>
      <button class="btn ghost" id="rec-stop" type="button" hidden>我读完了</button>
      <p class="err" id="rec-err" hidden></p>

      <div class="steps-hint">第 1 步 / 共 3 步</div>`,ke("#rec-go").onclick=async()=>{const m=ke("#rec-err");try{if(!navigator.mediaDevices?.getUserMedia){m.textContent="这个浏览器不支持麦克风，换 Edge 或 Chrome",m.hidden=!1;return}await _()}catch(x){const j=x instanceof DOMException?x.name:"";m.textContent=j==="NotAllowedError"?"你拒绝了麦克风权限：点地址栏左边的锁，把麦克风改成允许":"打不开麦克风",m.hidden=!1;return}ke("#rec-go").hidden=!0;const D=ke("#rec-stop");D.hidden=!1,D.onclick=()=>$?.(),A=await O(Tt,x=>{const j=document.querySelector("#rec-timer");j&&(j.textContent=Mt(x))}),!w&&V(0)}},V=m=>{b(!0),L(m),t.innerHTML=`
      <div class="passage">
        <div class="passage-label">第 ${m+1} 题（限时 ${et} 秒）</div>
        <p class="question">${Ct[m]}</p>
      </div>

      <div class="rec-stage small">
        <div class="rec-timer" id="rec-timer">00:00</div>
      </div>

      <button class="btn" id="ans-go" type="button">开始回答</button>
      <button class="btn ghost" id="ans-stop" type="button" hidden>说完了</button>

      <div class="steps-hint">第 ${m+2} 步 / 共 3 步</div>`,ke("#ans-go").onclick=async()=>{ke("#ans-go").hidden=!0;const D=ke("#ans-stop");D.hidden=!1,D.onclick=()=>$?.();const x=await O(et,j=>{const g=document.querySelector("#rec-timer");g&&(g.textContent=Mt(j))});w||(h.push(x),m+1<Ct.length?V(m+1):W())}},z=async()=>{const m=h.map(x=>x.text).filter(Boolean);if(!A&&m.length===0)return null;const D=await S.levelAssess({readingText:A?.text??"",answers:m});return D.ok?D.data:null},W=async()=>{b(!1),t.innerHTML=`
      <div class="analyzing">
        <div class="dots"><i></i><i></i><i></i></div>
        <p class="sub">正在分析你的朗读和回答……</p>
      </div>`;const[m]=await Promise.all([z(),new Promise(D=>setTimeout(D,1200))]);w||J(m)},Q=m=>{const D=qt(m);if(D.length<3)return null;const x=new Map;for(const d of D)x.set(d,(x.get(d)??0)+1);const j=qt(Lt);let g=0;for(const d of j){const v=x.get(d)??0;v>0&&(g++,x.set(d,v-1))}return Math.round(g/j.length*100)},J=m=>{b(!1);const D=A??{seconds:0,text:"",words:0,pauses:0},x=Q(D.text),j=h.reduce((o,f)=>o+f.seconds,0),g=h.reduce((o,f)=>o+f.words,0),d=h.reduce((o,f)=>o+f.pauses,0),v=j/60,E=v>0?d/v:12,C=v>0?g/v:0,N=(o,f,y)=>Math.max(f,Math.min(y,o)),l=Math.round(N(100-E*8,20,95)),I=Math.round(N(C/1.5,20,95)),M=h.filter(o=>o.seconds>=8).length,ce=h.length===0?30:Math.round(30+M/h.length*70),re=Math.round(x===null?l*.4+I*.3+ce*.3:x*.35+l*.25+I*.2+ce*.2),F=re>=80?"B2":re>=55?"B1":"A2",G=m?.level??F,Y=[],ee=[...Rs],ue=[...Hs],le=[...Ds];let K="",oe="";const fe=(o,f,y="")=>`
      <div class="metric">
        <div class="metric-row"><span>${o}</span><b>${f===null?"—":f+y}</b></div>
        <div class="metric-bar"><i style="width:${f??0}%"></i></div>
      </div>`,ye=()=>`
      <div class="qblock">
        <div class="q">① 休息时你最愿意点开什么？<span class="q-hint">可多选</span></div>
        <div class="opts" data-group="interest">
          ${[...ee,"__other__"].map(o=>o==="__other__"?'<button class="opt other" type="button" data-other="interest">+ 其他</button>':`<button class="opt ${Y.includes(o)?"on":""}" type="button">${o}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">② 走进一个全是陌生人的房间，你会？</div>
        <div class="opts" data-group="social">
          ${[...ue,"__other__"].map(o=>o==="__other__"?'<button class="opt other" type="button" data-other="social">+ 其他</button>':`<button class="opt ${K===o?"on":""}" type="button">${o}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">③ 一次练习你想聊多久？</div>
        <div class="opts" data-group="rhythm">
          ${[...le,"__other__"].map(o=>o==="__other__"?'<button class="opt other" type="button" data-other="rhythm">+ 其他</button>':`<button class="opt ${oe===o?"on":""}" type="button">${o}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">④ 你认为你是……<span class="q-hint">可以不填</span></div>
        <input class="self-input" id="self-desc" maxlength="40" placeholder="比如：大三学生 / 程序员 / 话痨但怕生（可留空）" />
      </div>`,$e=()=>{t.innerHTML=`
        <div class="result-head">
          <div>
            <div class="sub">初步等级</div>
            <div class="grade"><b>${G}</b></div>
          </div>
          <div class="result-meta">
            <div>朗读 <b>${D.seconds}</b> 秒 · 停顿 <b>${D.pauses}</b> 次</div>
            <div>回答 <b>${M}</b> / ${h.length} 题达标（≥8 秒）</div>
            <div class="muted">评分来自：朗读准确度、停顿、语速、完成度</div>
          </div>
        </div>

        <div class="metrics">
          ${fe("朗读准确度",x,"%")}
          ${fe("流利度（停顿）",l)}
          ${fe("语速",I)}
          ${fe("完成度",ce)}
          ${m?fe("语法（模型）",m.grammar):""}
          ${m?fe("词汇（模型）",m.vocabulary):""}
          ${m?fe("连贯（模型）",m.coherence):""}
        </div>

        <p class="ai-comment">${m?.comment?`📝 ${m.comment.replace(/[<>&]/g,f=>({"<":"&lt;",">":"&gt;","&":"&amp;"})[f]??f)}`:"这次没有拿到模型评分，上面是规则分（时长、停顿、语速、准确度）。"}</p>

        <div class="quiz" id="quiz">${ye()}</div>
        <p class="err" id="level-err" hidden></p>
        <button class="btn" id="level-done" type="button">完成，进入大厅</button>`,t.querySelectorAll(".opts").forEach(f=>{f.onclick=async y=>{const p=y.target,q=p.closest("[data-other]");if(q){const X=q.dataset.other,ge=await Us("自己写一个标签","最多 12 个字",12);if(!ge)return;X==="interest"?(ee.includes(ge)||ee.push(ge),Y.includes(ge)||Y.push(ge)):X==="social"?(ue.includes(ge)||ue.push(ge),K=ge):(le.includes(ge)||le.push(ge),oe=ge),$e();return}const R=p.closest(".opt");if(!R)return;const te=f.dataset.group,k=R.textContent?.trim()??"";if(te==="interest"){const X=Y.indexOf(k);X>=0?Y.splice(X,1):Y.push(k)}else te==="social"?K=K===k?"":k:oe=oe===k?"":k;$e()}});const o=t.querySelector("#self-desc");ke("#level-done").onclick=async()=>{const f=ke("#level-err");if(Y.length===0||!K){f.textContent="第 ① 题至少选一个、第 ② 题选一个，我们才知道给你配谁",f.hidden=!1;return}const y=await S.level({account:e.account,readingSeconds:D.seconds,readingAccuracy:x,readingWords:D.words,answers:h.map(p=>({seconds:p.seconds,words:p.words,pauses:p.pauses})),interests:Y,social:K,rhythm:oe,selfDesc:o?.value.trim()??"",assess:m?{level:m.level,comment:m.comment}:void 0});if(!y.ok){f.textContent=y.error,f.hidden=!1;return}us({level:y.data.level,tags:y.data.tags,assessed:1}),location.hash="#/app"}};$e()};ne(),window.addEventListener("hashchange",()=>{w=!0,$?.();try{Re?.stop()}catch{}U(),i?.getTracks().forEach(m=>m.stop()),i=null},{once:!0})}let Re=null;const Mt=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,qt=e=>e.toLowerCase().replace(/[^a-z'\s]/g," ").split(/\s+/).filter(Boolean),ie=e=>document.querySelector(e),Bs="lm.ai.start";function Wt(){try{const e=sessionStorage.getItem(Bs);if(e)return JSON.parse(e)}catch{}return{mode:"chill",topic:"最近一件让你开心的小事"}}function Ws(){const e=he();return`<div class="ai-shell">
    <div class="ai-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${Wt().topic}</span>
        <button class="link-quit" id="ai-end" type="button">结束练习</button>
      </div>
    </div>

    <div class="ai-card card">
      <div class="ai-head">
        <b>AI 练习</b>
        <span class="muted" id="ai-status">正在连接…</span>
        <label class="ai-speak"><input type="checkbox" id="ai-tts" checked /> 朗读回复</label>
        <label class="ai-speak"><input type="checkbox" id="ai-handsfree" /> 免提对话</label>
      </div>

      <div class="ai-stream" id="ai-stream"></div>

      <div class="ai-input" id="ai-hold-row">
        <button class="mic-hold" id="ai-mic" type="button">🎤 按住说话</button>
        <button class="link" id="ai-mode" type="button">改用打字</button>
      </div>

      <div class="ai-input" id="ai-listen-row" hidden>
        <button class="mic-hold on" id="ai-pause" type="button">🔴 正在听……点这里暂停免提</button>
      </div>

      <div class="ai-input" id="ai-text-row" hidden>
        <input id="ai-text" placeholder="用英文说点什么，回车发送" autocomplete="off" />
        <button class="btn sm" id="ai-send" type="button">发送</button>
      </div>

      <p class="ai-hint" id="ai-hint">按住麦克风说话，松开自动发送；说错了松开后重来。</p>
      <p class="err" id="ai-err" hidden></p>
      <p class="ai-note">${e?"":"未登录"}</p>
    </div>

    <div class="mask" id="ai-review-mask" hidden>
      <div class="modal prep-modal">
        <button class="modal-x" id="ai-review-close" type="button" aria-label="关闭">×</button>
        <h3>本次练习小结</h3>
        <p class="summary-meta" id="ai-sum-meta"></p>
        <div class="ai-review" id="ai-review-box"></div>
        <p class="prep-tip" id="ai-review-tip">文字记录已保存，点右上角 × 返回大厅。</p>
      </div>
    </div>
  </div>`}function _s(){const e=he();if(!e){location.hash="#/login";return}const t=Wt(),s=ie("#ai-stream"),a=ie("#ai-text"),c=ie("#ai-send"),i=ie("#ai-err"),u=ie("#ai-status"),$=ie("#ai-tts"),w=ie("#ai-mic"),A=ie("#ai-hold-row"),h=ie("#ai-text-row"),b=ie("#ai-hint");let B="",L="AI 语伴",U=!1;const _=[];let O=null;const ne=()=>{try{const o=speechSynthesis.getVoices().filter(f=>f.lang.toLowerCase().startsWith("en"));O=o.find(f=>!/online|natural/i.test(f.name))??o[0]??null}catch{O=null}},V=(o,f)=>{if(!$.checked){f?.();return}try{speechSynthesis.cancel();const y=new SpeechSynthesisUtterance(o);y.lang="en-US",y.rate=.92,O&&(y.voice=O),f&&(y.onend=()=>f()),window.setTimeout(()=>{try{speechSynthesis.speak(y)}catch{f?.()}},20)}catch{f?.()}};ne();try{speechSynthesis.onvoiceschanged=ne;const o=new SpeechSynthesisUtterance(" ");o.volume=0,speechSynthesis.speak(o),window.setTimeout(()=>speechSynthesis.cancel(),30)}catch{}const z=(o,f)=>{const y=document.createElement("div");y.className=`ai-msg ${f?"self":""}`,y.innerHTML='<div class="ai-bub"></div>';const p=y.querySelector(".ai-bub");p.textContent=o,s.appendChild(y),s.scrollTop=s.scrollHeight,_.push(`${f?"我":L}：${o}`)},W=o=>{i.textContent=o,i.hidden=!1},Q=async()=>{const o=e.tags.find(y=>["破冰者","慢热型","倾听者"].includes(y))??"",f=await S.aiSession({account:e.account,topic:t.topic,mode:t.mode,social:o});if(!f.ok){u.textContent="启动失败",W(f.error);return}B=f.data.sessionId,L=f.data.persona,u.textContent=`AI 语伴：${L} · ${f.data.aiEnabled?"已连接（DeepSeek）":"本地规则版"}`,z(f.data.greeting,!1),V(f.data.greeting)},J=async o=>{const f=o.trim();if(!f||!B||U||U)return;U=!0,i.hidden=!0,z(f,!0),u.textContent="对方正在思考…";const y=await S.aiChat({});if(U=!1,!y.ok){u.textContent=`AI 语伴：${L}`,W(y.error);return}u.textContent=`AI 语伴：${L}`,z(y.data.reply,!1),V(y.data.reply,()=>{v&&window.setTimeout(()=>{Y()},400)})};c.onclick=()=>{const o=a.value;a.value="",J(o)},a.onkeydown=o=>{o.key==="Enter"&&c.click()};const m=window.SpeechRecognition??window.webkitSpeechRecognition;let D=null,x=!1,j="";const g=()=>{if(!(x||U)){if(!m){W("这个浏览器不支持语音识别，点「改用打字」");return}j="",x=!0,w.classList.add("rec"),w.textContent="🎤 松开结束",b.textContent="正在听……松开鼠标就发送";try{const o=new m;o.lang="en-US",o.continuous=!0,o.interimResults=!0,o.onresult=f=>{const y=f;for(let p=y.resultIndex;p<y.results.length;p++){const q=y.results[p];q.isFinal&&(j=`${j} ${q[0].transcript}`.trim())}},o.onerror=()=>{W("语音识别出错了，点「改用打字」继续")},o.onend=()=>{},o.start(),D=o}catch{x=!1,w.classList.remove("rec"),w.textContent="🎤 按住说话",W("打不开语音识别，点「改用打字」")}}},d=async()=>{if(!x)return;x=!1,w.classList.remove("rec"),w.textContent="🎤 按住说话",b.textContent="按住麦克风说话，松开自动发送；说错了松开后重来。";try{D?.stop()}catch{}D=null,await new Promise(f=>setTimeout(f,350));const o=j.trim();if(j="",!o){W("没听清，再说一次或点「改用打字」");return}await J(o)};w.addEventListener("pointerdown",o=>{o.preventDefault(),w.setPointerCapture?.(o.pointerId),g()}),w.addEventListener("pointerup",()=>{d()}),w.addEventListener("pointercancel",()=>{d()}),w.addEventListener("pointerleave",()=>{d()});let v=!1,E=!1,C=null,N=null,l,I="";const M=ie("#ai-listen-row"),ce=ie("#ai-pause"),re=ie("#ai-handsfree"),F=async()=>{if(C)return!0;try{return C=await navigator.mediaDevices.getUserMedia({audio:!0}),!0}catch{return W("打不开麦克风：检查浏览器权限"),!1}},G=async o=>{if(!E)return;E=!1,window.clearInterval(l);try{D?.stop()}catch{}D=null,M.hidden=!0,v?A.hidden=!0:A.hidden=!1,b.textContent=o?"正在发送…":"免提已暂停，勾选「免提对话」继续。",await new Promise(y=>setTimeout(y,380));const f=I.trim();if(I="",!!o){if(!f){b.textContent="没听清，再说一次",v&&window.setTimeout(()=>{Y()},700);return}await J(f),v&&!$.checked&&window.setTimeout(()=>{Y()},500)}},Y=async()=>{if(!(E||U||!B)&&await F()){if(!m){W("这个浏览器不支持语音识别，点「改用打字」");return}E=!0,I="",A.hidden=!0,M.hidden=!1,b.textContent="正在听……说完停 1 秒会自动发送";try{const o=new m;o.lang="en-US",o.continuous=!0,o.interimResults=!0,o.onresult=f=>{const y=f;for(let p=y.resultIndex;p<y.results.length;p++){const q=y.results[p];q.isFinal&&(I=`${I} ${q[0].transcript}`.trim())}},o.onerror=()=>{W("语音识别出错了，可以点「改用打字」")},o.start(),D=o}catch{await G(!1);return}try{N=N??new AudioContext;const o=N.createMediaStreamSource(C),f=N.createAnalyser();f.fftSize=512,o.connect(f);const y=new Float32Array(f.fftSize);let p=!1,q=Date.now();l=window.setInterval(()=>{f.getFloatTimeDomainData(y);let R=0;for(let X=0;X<y.length;X++)R+=y[X]*y[X];const te=Math.sqrt(R/y.length),k=Date.now();te>.025&&(p=!0,q=k),p&&k-q>1200&&G(!0)},100)}catch{}}};re.onchange=()=>{v=re.checked,v?Y():G(!1)},ce.onclick=()=>{re.checked=!1,v=!1,G(!1)},window.addEventListener("hashchange",()=>{v=!1,window.clearInterval(l);try{D?.stop()}catch{}C?.getTracks().forEach(o=>o.stop()),C=null,N&&N.close().catch(()=>{}),N=null});let ee=!1;window.addEventListener("keydown",o=>{o.code==="Space"&&!h.hidden&&o.target?.tagName!=="INPUT"&&(o.preventDefault(),ee||(ee=!0,g()))}),window.addEventListener("keyup",o=>{o.code==="Space"&&ee&&(ee=!1,d())});const ue=ie("#ai-mode"),le=o=>{h.hidden=!o,A.hidden=o,ue.textContent=o?"改用语音":"改用打字",b.textContent=o?"打字模式：回车发送。点「改用语音」切回麦克风。":"按住麦克风说话，松开自动发送；说错了松开后重来。",o&&a.focus()};ue.onclick=()=>le(h.hidden);const K=ie("#ai-review-mask"),oe=ie("#ai-review-box"),fe=ie("#ai-sum-meta"),ye=ie("#ai-review-tip");ie("#ai-review-close").onclick=()=>{location.hash="#/app"};const $e=(o,f)=>{oe.innerHTML="<div><b>优点</b><span></span></div><div><b>改进</b><span></span></div>";const y=oe.querySelectorAll("span");y[0].textContent=o,y[1].textContent=f};ie("#ai-end").onclick=async()=>{if(!K.hidden)return;if(!B){location.hash="#/app";return}const o=ie("#ai-end");o.disabled=!0,u.textContent="正在生成评语…";const f=_.filter(p=>p.startsWith("我：")).length;fe.textContent=`话题：${t.topic} · 你说 ${f} 句`,$e("正在生成…","正在生成…");const y=await S.aiReview({account:e.account,topic:t.topic});y.ok?($e(y.data.strength,y.data.improvement),ye.textContent="文字记录已保存，点右上角 × 返回大厅。"):($e("这次评语没生成出来。",y.error),ye.textContent="点右上角 × 返回大厅。"),K.hidden=!1,u.textContent="已结束",o.disabled=!1,_.length>0&&S.saveTranscript({account:e.account,mode:t.mode})},Q()}const me=e=>document.querySelector(e),de=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t);function Os(e){const t=Math.round(e);return`${"★".repeat(t)}${"☆".repeat(Math.max(0,5-t))}`}function At(e){const t=new Date(e),s=a=>String(a).padStart(2,"0");return`${s(t.getMonth()+1)}-${s(t.getDate())} ${s(t.getHours())}:${s(t.getMinutes())}`}function Ns(){return`<div class="friends-shell">
    <div class="friends-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${he()?.account??""}</span>
        <a class="link-quit" href="#/app">回大厅</a>
        <a class="link-quit" href="#/me">我的</a>
      </div>
    </div>

    <section class="card" id="fr-requests" hidden></section>

    <section class="card">
      <h2>加好友</h2>
      <p class="sub">输入对方的账号（和你一样，注册时用的那个名字）</p>
      <div class="fr-search">
        <input id="fr-q" placeholder="对方账号，比如 demo" autocomplete="off" />
        <button class="btn sm" id="fr-go" type="button">搜索</button>
      </div>
      <div id="fr-results"></div>
    </section>

    <section class="card">
      <h2>我的好友 <span class="fr-count" id="fr-count"></span></h2>
      <div id="fr-list"></div>
    </section>

    <div class="mask" id="fr-view-mask" hidden>
      <div class="modal fr-modal">
        <button class="modal-x" id="fr-view-close" type="button" aria-label="关闭">×</button>
        <div id="fr-view-body"></div>
      </div>
    </div>

    <div class="mask" id="fr-chat-mask" hidden>
      <div class="modal fr-chat">
        <button class="modal-x" id="fr-chat-close" type="button" aria-label="关闭">×</button>
        <h3 id="fr-chat-title">私信</h3>
        <div class="chat-list" id="fr-chat-list"></div>
        <div class="chat-input">
          <input id="fr-chat-text" placeholder="写一句话，回车发送" maxlength="500" />
          <button class="btn sm" id="fr-chat-send" type="button">发送</button>
        </div>
        <p class="chat-hint">离线消息：对方下次打开页面才会看到（刷新才更新）。</p>
      </div>
    </div>
  </div>`}function Fs(){const e=he();if(!e){location.hash="#/login";return}const t=me("#fr-requests"),s=me("#fr-list"),a=me("#fr-count"),c=me("#fr-results"),i=me("#fr-q"),u=me("#fr-view-mask"),$=me("#fr-view-body"),w=me("#fr-chat-mask"),A=me("#fr-chat-title"),h=me("#fr-chat-list"),b=me("#fr-chat-text");let B="",L;const U=(g,d)=>`
    <div class="fr-item">
      <div class="fr-ava">${de(g.account[0]??"?")}</div>
      <div class="fr-main">
        <div class="fr-name">
          ${de(g.account)} <span class="level-badge">${de(g.level)}</span>
          ${g.unread?`<span class="badge-new">${g.unread} 条新私信</span>`:""}
        </div>
        <div class="fr-tags">${g.tags.map(v=>`<span class="tag">${de(v)}</span>`).join("")}</div>
        <div class="fr-meta">${g.sessions} 次练习 · ${g.minutes} 分钟</div>
      </div>
      <div class="fr-actions">${d}</div>
    </div>`,_=g=>{const d=document.createElement("div");d.className="toast",d.textContent=g,document.body.appendChild(d),window.setTimeout(()=>{d.classList.add("gone"),window.setTimeout(()=>d.remove(),300)},3600)};let O=0,ne=!0;const V=async()=>{const g=await S.friends(e.account);if(!g.ok){s.innerHTML=`<div class="empty-box">${g.error}</div>`;return}const{friends:d,incoming:v}=g.data;a.textContent=d.length?`${d.length} 位`:"";const E=d.reduce((C,N)=>C+(N.unread??0),0);if(E>O&&!ne?_(`你有 ${E} 条新私信`):E>0&&ne&&_(`有 ${E} 条未读私信`),O=E,ne=!1,v.length?(t.hidden=!1,t.innerHTML=`<h2>好友请求</h2>${v.map(C=>U(C,`<button class="btn sm" data-accept="${de(C.account)}" type="button">接受</button>
             <button class="btn ghost sm" data-reject="${de(C.account)}" type="button">拒绝</button>`)).join("")}`,t.querySelectorAll("[data-accept]").forEach(C=>{C.onclick=async()=>{await S.friendRespond({account:e.account,from:C.dataset.accept??""}),V()}}),t.querySelectorAll("[data-reject]").forEach(C=>{C.onclick=async()=>{await S.friendRespond({account:e.account,from:C.dataset.reject??""}),V()}})):(t.hidden=!0,t.innerHTML=""),d.length===0){s.innerHTML='<div class="empty-box">还没有好友。练完一次可以一键加对方，也能在上面搜账号。</div>';return}s.innerHTML=d.map(C=>U(C,`<button class="btn ghost sm" data-view="${de(C.account)}" type="button">资料</button>
           <button class="btn ghost sm" data-chat="${de(C.account)}" type="button">私信</button>
           <button class="btn sm" data-invite="${de(C.account)}" type="button">邀约</button>`)).join(""),s.querySelectorAll("[data-view]").forEach(C=>{C.onclick=()=>{W(C.dataset.view??"")}}),s.querySelectorAll("[data-chat]").forEach(C=>{C.onclick=()=>{m(C.dataset.chat??"")}}),s.querySelectorAll("[data-invite]").forEach(C=>{C.onclick=()=>{z(C.dataset.invite??"")}})},z=async g=>{const d=await S.roomInvite({account:e.account,tags:e.tags,clientId:Se()});if(!d.ok){alert(d.error);return}location.hash="#/wait/"+d.data.roomId},W=async g=>{$.innerHTML='<p class="muted">正在加载…</p>',u.hidden=!1;const d=await S.userView(g,e.account);if(!d.ok){$.innerHTML=`<p class="err">${d.error}</p>`;return}const v=d.data.user,E=d.data.peer,C=[["流利度",E.avg.fluency],["发音",E.avg.pronunciation],["词汇",E.avg.vocabulary],["内容",E.avg.content]];$.innerHTML=`
      <div class="pv-head">
        <div class="fr-ava big">${de(v.account[0]??"?")}</div>
        <div>
          <h3>${de(v.account)} <span class="level-badge">${de(v.level)}</span></h3>
          <div class="fr-tags">${v.tags.map(l=>`<span class="tag">${de(l)}</span>`).join("")}</div>
          <p class="muted">${v.sessions} 次练习 · ${v.minutes} 分钟</p>
        </div>
      </div>

      <div class="pv-peer">
        <h4>同伴互评 ${E.count?`（${E.count} 份）`:""}</h4>
        ${E.count?C.map(([l,I])=>`<div class="pv-row"><span>${l}</span><span class="pv-stars">${Os(I)}</span></div>`).join(""):'<p class="muted">还没有人评价过 TA。</p>'}
        ${E.comments.map(l=>`<p class="pv-comment">「${de(l.comment)}」 · ${de(l.from_account)} · ${At(l.created_at)}</p>`).join("")}
      </div>

      <div class="pv-actions">
        ${d.data.isFriend?"":'<button class="btn sm" id="pv-add" type="button">加为好友</button>'}
        <button class="btn ghost sm" id="pv-chat" type="button">私信</button>
        <button class="btn ghost sm" id="pv-invite" type="button">邀约练习</button>
      </div>`;const N=document.querySelector("#pv-add");N&&(N.onclick=async()=>{const l=await S.friendRequest({account:e.account,target:v.account});N.textContent=l.ok?l.data.accepted?"已成为好友":"请求已发出":"发送失败",N.disabled=!0,V()}),me("#pv-chat").onclick=()=>{u.hidden=!0,m(v.account)},me("#pv-invite").onclick=()=>{z(v.account)}},Q=g=>{h.innerHTML=g.length===0?'<p class="muted">还没有消息，打个招呼吧。</p>':g.map(d=>`<div class="chat-row ${d.from_account===e.account?"self":""}">
                   <div class="chat-bub">${de(d.text)}</div>
                   <span class="chat-time">${At(d.created_at)}</span>
                 </div>`).join(""),h.scrollTop=h.scrollHeight},J=async()=>{const g=await S.messages(e.account,B);g.ok&&Q(g.data.messages)},m=async g=>{B=g,A.textContent=`与 ${g} 的私信`,w.hidden=!1,h.innerHTML='<p class="muted">正在加载…</p>',await J(),window.clearInterval(L),L=window.setInterval(()=>{J()},3e3),b.focus()},D=async()=>{if(!b.value.trim()||!B)return;b.value="",(await S.sendMessage({from:e.account})).ok&&await J()};me("#fr-chat-send").onclick=()=>{D()},b.onkeydown=g=>{g.key==="Enter"&&D()},me("#fr-chat-close").onclick=()=>{window.clearInterval(L),w.hidden=!0},me("#fr-view-close").onclick=()=>{u.hidden=!0};const x=async()=>{const g=i.value.trim();if(!g){c.innerHTML="";return}c.innerHTML='<p class="muted">搜索中…</p>';const d=await S.friendSearch(g,e.account);if(!d.ok){c.innerHTML=`<div class="empty-box">${d.error}</div>`;return}if(d.data.users.length===0){c.innerHTML='<div class="empty-box">没找到这个账号</div>';return}c.innerHTML=d.data.users.map(v=>{const E=v.state==="friend"?'<span class="muted">已是好友</span>':v.state==="outgoing"?'<span class="muted">等待对方确认</span>':v.state==="incoming"?`<button class="btn sm" data-accept-search="${de(v.account)}" type="button">接受请求</button>`:`<button class="btn sm" data-add="${de(v.account)}" type="button">加好友</button>`;return U(v,`${E}<button class="btn ghost sm" data-view="${de(v.account)}" type="button">资料</button>`)}).join(""),c.querySelectorAll("[data-add]").forEach(v=>{v.onclick=async()=>{const E=await S.friendRequest({account:e.account,target:v.dataset.add??""});v.textContent=E.ok?E.data.accepted?"已成为好友":"已发出":"失败",v.disabled=!0,V()}}),c.querySelectorAll("[data-accept-search]").forEach(v=>{v.onclick=async()=>{await S.friendRespond({account:e.account,from:v.dataset.acceptSearch??""}),x(),V()}}),c.querySelectorAll("[data-view]").forEach(v=>{v.onclick=()=>{W(v.dataset.view??"")}})};me("#fr-go").onclick=()=>{x()},i.onkeydown=g=>{g.key==="Enter"&&x()},V();const j=window.setInterval(()=>{V()},5e3);Ne(()=>window.clearInterval(j))}const ve=e=>document.querySelector(e),Ie=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t);function Vs(e){const t=new Date(e),s=a=>String(a).padStart(2,"0");return`${s(t.getMonth()+1)}-${s(t.getDate())} ${s(t.getHours())}:${s(t.getMinutes())}`}const zs=Object.keys(Pt);function Ys(){return`<div class="feed-shell">
    <div class="feed-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${he()?.account??""}</span>
        <a class="link-quit" href="#/app">回大厅</a>
        <a class="link-quit" href="#/friends">好友</a>
      </div>
    </div>

    <section class="card composer">
      <div class="composer-tabs">
        <button class="tab on" data-tab="voice" type="button">语音片段</button>
        <button class="tab" data-tab="quote" type="button">文字金句</button>
      </div>

      <div class="composer-topic">
        <label>话题</label>
        <select id="fd-topic">
          ${zs.map(t=>`<option value="${Ie(t)}">${Ie(t)}</option>`).join("")}
          <option value="其他">其他</option>
        </select>
        <input class="fd-other" id="fd-other" maxlength="12" placeholder="自己写一个（可留空）" hidden />
      </div>

      <div id="fd-voice">
        <button class="rec-btn" id="fd-rec" type="button">🎤 按住录音（最长 60 秒）</button>
        <p class="composer-hint" id="fd-rec-hint">按住开始，松开结束；到 60 秒会自动停。</p>
        <div class="rec-preview" id="fd-preview" hidden>
          <audio id="fd-audio" controls></audio>
          <button class="btn ghost sm" id="fd-redo" type="button">重录</button>
        </div>
        <input class="fd-caption" id="fd-caption" maxlength="60" placeholder="给这段语音配一句话（可选）" />
      </div>

      <div id="fd-quote" hidden>
        <textarea class="fd-quote-input" id="fd-quote-text" maxlength="200" placeholder="一句英文 + 中文也行，比如：Small steps still count. 小步也算数。"></textarea>
      </div>

      <div class="composer-foot">
        <span class="err" id="fd-err" hidden></span>
        <button class="btn sm" id="fd-post" type="button">发布</button>
      </div>
    </section>

    <section class="card feed-list-card">
      <div class="feed-filters">
        <div class="feed-chips" id="fd-chips"><button class="chip on" data-topic="" type="button">全部</button></div>
        <label class="feed-only"><input type="checkbox" id="fd-only-friends" /> 只看好友</label>
      </div>
      <div id="fd-list"><div class="empty-box">正在加载…</div></div>
      <div class="feed-more"><button class="btn ghost sm" id="fd-more" type="button">看更多</button></div>
    </section>
  </div>`}function Ks(){const e=he();if(!e){location.hash="#/login";return}const t=ve("#fd-list"),s=ve("#fd-chips"),a=ve("#fd-only-friends"),c=ve("#fd-err"),i=ve("#fd-rec"),u=ve("#fd-rec-hint"),$=ve("#fd-preview"),w=ve("#fd-audio"),A=ve("#fd-caption"),h=ve("#fd-quote-text"),b=ve("#fd-topic"),B=ve("#fd-other"),L=ve("#fd-post"),U=ve("#fd-more");let _="voice",O="",ne=0,V="",z=0,W=null,Q=[],J=null,m=0,D;const x=l=>{c.textContent=l,c.hidden=!l},j=l=>new Promise(I=>{const M=new FileReader;M.onload=()=>I(String(M.result)),M.readAsDataURL(l)}),g=async()=>{if(!W)return;const l=W;W=null,window.clearInterval(D),await new Promise(M=>{l.onstop=()=>M();try{l.stop()}catch{M()}}),J?.getTracks().forEach(M=>M.stop()),J=null,i.classList.remove("rec"),i.textContent="🎤 按住录音（最长 60 秒）";const I=new Blob(Q,{type:l.mimeType||"audio/webm"});if(I.size<500){u.textContent="太短了，再按住说一句。";return}z=Math.max(1,Math.round((Date.now()-m)/1e3)),V=await j(I),w.src=V,$.hidden=!1,u.textContent=`录好了：${z} 秒。可以试听，或点「重录」。`},d=async()=>{if(W)return;x("");try{J=await navigator.mediaDevices.getUserMedia({audio:!0})}catch{x("打不开麦克风：检查浏览器权限");return}Q=[];const l=MediaRecorder.isTypeSupported("audio/webm;codecs=opus")?"audio/webm;codecs=opus":"";W=new MediaRecorder(J,l?{mimeType:l}:void 0),W.ondataavailable=I=>{I.data.size&&Q.push(I.data)},W.start(),m=Date.now(),i.classList.add("rec"),i.textContent="🔴 松开发布",D=window.setInterval(()=>{const I=Math.round((Date.now()-m)/1e3);u.textContent=`正在录：${I} 秒（最长 60 秒）`,I>=60&&g()},250)};i.addEventListener("pointerdown",l=>{l.preventDefault(),d()}),i.addEventListener("pointerup",()=>{g()}),i.addEventListener("pointercancel",()=>{g()}),i.addEventListener("pointerleave",()=>{g()}),ve("#fd-redo").onclick=()=>{V="",z=0,$.hidden=!0,w.src="",u.textContent="按住开始，松开结束；到 60 秒会自动停。"},b.onchange=()=>{B.hidden=b.value!=="其他",B.hidden||B.focus()};const v=()=>b.value!=="其他"?b.value:B.value.trim()||"其他";L.onclick=async()=>{if(x(""),v(),_==="voice"){if(!V){x("先按住录音");return}L.disabled=!0;const M=await S.createPost({account:e.account,text:A.value.trim()});if(L.disabled=!1,!M.ok){x(M.error);return}V="",z=0,$.hidden=!0,A.value="",u.textContent="已发布。再录一条？",N(!0);return}if(!h.value.trim()){x("写一句再发");return}L.disabled=!0;const I=await S.createPost({account:e.account});if(L.disabled=!1,!I.ok){x(I.error);return}h.value="",N(!0)};const E=l=>`
    <article class="post" data-post="${l.id}">
      <header class="post-head">
        <span class="post-ava">${Ie(l.account[0]??"?")}</span>
        <div class="post-who">
          <b>${Ie(l.account)}</b>
          <span class="level-badge">${Ie(l.authorLevel)}</span>
          <div class="post-meta">${Vs(l.at)}${l.topic?` · ${Ie(l.topic)}`:""}</div>
        </div>
        ${l.mine?`<button class="post-del" data-del="${l.id}" type="button">删除</button>`:""}
      </header>
      ${l.kind==="voice"?`<audio class="post-audio" controls src="${Ie(l.audio)}"></audio>`:""}
      ${l.text?`<p class="post-text">${Ie(l.text)}</p>`:""}
      <footer class="post-foot">
        <button class="like ${l.liked?"on":""}" data-like="${l.id}" type="button">♥ ${l.likes}</button>
        <span class="post-cmt-count">💬 ${l.comments.length}</span>
        ${l.kind==="voice"?`<span class="post-dur">${l.duration} 秒语音</span>`:""}
      </footer>
      ${l.comments.length?`<div class="post-comments">${l.comments.map(I=>`<div class="pc-row"><b>${Ie(I.account)}</b><span>${Ie(I.text)}</span></div>`).join("")}</div>`:""}
      <div class="pc-input">
        <input data-comment="${l.id}" maxlength="200" placeholder="说一句…" />
        <button class="pc-send" data-send="${l.id}" type="button">发送</button>
      </div>
    </article>`,C=()=>{t.querySelectorAll("[data-like]").forEach(l=>{l.onclick=async()=>{const I=Number(l.dataset.like),M=await S.likePost(I,e.account);M.ok&&(l.classList.toggle("on",M.data.liked),l.textContent=`♥ ${M.data.likes}`)}}),t.querySelectorAll("[data-del]").forEach(l=>{l.onclick=async()=>{const I=Number(l.dataset.del);if(!confirm("删掉这条帖子？"))return;const M=await S.deletePost(I,e.account);M.ok?N(!0):x(M.error)}}),t.querySelectorAll("[data-send]").forEach(l=>{l.onclick=async()=>{const I=Number(l.dataset.send),M=t.querySelector(`[data-comment="${I}"]`);if(!(M?.value.trim()??""))return;const re=await S.commentPost({account:e.account});if(!re.ok){x(re.error);return}M&&(M.value=""),await N(!0)}})},N=async l=>{l&&(ne=0);const I=await S.feed(e.account,{topic:O,friends:a.checked,offset:ne});if(!I.ok){t.innerHTML=`<div class="empty-box">${I.error}</div>`,U.hidden=!0;return}const M=I.data.posts;l?t.innerHTML=M.length?M.map(E).join(""):'<div class="empty-box">广场还很安静，发第一条吧。</div>':t.insertAdjacentHTML("beforeend",M.map(E).join("")),ne+=M.length,U.hidden=M.length<10,C();const ce=s.querySelector('[data-topic=""]');I.data.topics.map(F=>F.topic).length?(s.innerHTML=`<button class="chip ${O?"":"on"}" data-topic="" type="button">全部</button>`+I.data.topics.map(F=>`<button class="chip ${O===F.topic?"on":""}" data-topic="${Ie(F.topic)}" type="button">${Ie(F.topic)} ${F.c}</button>`).join(""),s.querySelectorAll(".chip").forEach(F=>{F.onclick=()=>{O=F.dataset.topic??"",N(!0)}})):ce&&(ce.onclick=()=>{O="",N(!0)})};U.onclick=()=>{N(!1)},a.onchange=()=>{N(!0)},document.querySelectorAll("[data-tab]").forEach(l=>{l.onclick=()=>{_=l.dataset.tab==="quote"?"quote":"voice",document.querySelectorAll("[data-tab]").forEach(I=>I.classList.toggle("on",I===l)),ve("#fd-voice").hidden=_!=="voice",ve("#fd-quote").hidden=_!=="quote",x("")}}),N(!0)}const H=e=>document.querySelector(e),tt=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function Js(e){try{speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="en-US",t.rate=.9,window.setTimeout(()=>{try{speechSynthesis.speak(t)}catch{}},20)}catch{}}const Gs={new:"准备中",connecting:"正在连接…",connected:"已连接",disconnected:"连接中断",failed:"连接失败",closed:"已关闭"},Zs={最近一件让你开心的小事:{words:["honestly","tiny","unexpected","make my day","cheer up"],phrases:["The smallest thing made my day.","Out of nowhere, something good happened.","It still makes me smile when I think about it."],questions:["What was the last small thing that made you happy?","Do small things matter more than big ones?"]},你最近在追的剧或游戏:{words:["episode","plot twist","hooked","character","recommend"],phrases:["I'm three episodes in and already hooked.","The plot is simple, but the acting carries it.","I'd recommend it if you like slow stories."],questions:["What are you watching or playing right now?","Would you recommend it to a beginner?"]},如果能立刻去一个地方:{words:["somewhere","beach","crowded","get away","someday"],phrases:["If I could teleport, I would be on a beach right now.","I prefer small towns to big cities.","I have been saving for that trip for months."],questions:["Where would you go tomorrow if you could?","Do you prefer cities or small towns?"]},你最近在学什么:{words:["practise","struggle with","get the hang of","progress","step by step"],phrases:["I've been learning it for about two months.","The hardest part is remembering new words.","I try to practise a little every day."],questions:["What are you learning these days?","What is the hardest part of it?"]},工作或学习里最烦的事:{words:["annoying","deadline","handle","figure out","give up"],phrases:["The most annoying thing is waiting for others.","I haven't figured out a good way to handle it.","I try not to give up, but sometimes I do."],questions:["What is the most annoying part of your week?","How do you usually deal with it?"]}};function _t(e){return`<div class="room-top">
    <div class="brand"><span class="logo">L</span>LinguaMate</div>
    <div class="top-actions">${e}</div>
  </div>`}function Xs(e){return`<div class="room-shell">
    ${_t('<a class="pill-link" href="#/app">返回大厅</a>')}
    <section class="card waiting">
      <h1>等待对方接受…</h1>
      <p class="sub">邀请发出去了，把房间号给对方就能开始</p>
      <div class="room-code" id="wait-code">${e}</div>
      <div class="wait-actions">
        <button class="btn ghost sm" id="wait-copy" type="button">复制房间号</button>
        <button class="btn ghost sm" id="wait-cancel" type="button">取消邀请</button>
      </div>
      <p class="note">测试方法：另开一个无痕窗口（Ctrl+Shift+N）→ 登录另一个账号 → 大厅右上「房间 → 加入房间」→ 输入 ${e}</p>
    </section>
  </div>`}function Qs(e){const t=H("#wait-code");let s=!1,a;H("#wait-copy").onclick=()=>{navigator.clipboard?.writeText(e),H("#wait-copy").textContent="已复制"},H("#wait-cancel").onclick=()=>{s=!0,a&&window.clearInterval(a),S.roomLeave({clientId:Se()}),location.hash="#/app"};const c=async()=>{if(s)return;const i=await S.roomState(e,Se());if(!i.ok){t.textContent="房间已结束",H("#wait-cancel").textContent="返回大厅";return}i.data.room.guest&&(s=!0,a&&window.clearInterval(a),location.hash="#/room/"+e)};c(),a=window.setInterval(()=>{c()},1e3),Ne(()=>{s=!0,a&&window.clearInterval(a)})}function en(){return`<div class="room-shell">
    ${_t('<a class="pill-link" href="#/app">返回大厅</a>')}
    <section class="card waiting">
      <h1>加入房间</h1>
      <p class="sub">输入对方给你的 6 位房间号</p>
      <label class="field">房间号
        <input id="join-code" maxlength="6" placeholder="例如 A1B2C3" autocomplete="off" />
      </label>
      <p class="err" id="join-err" hidden></p>
      <button class="btn" id="join-go" type="button">加入</button>
    </section>
  </div>`}function tn(){const e=he();if(!e){location.hash="#/login";return}const t=H("#join-code"),s=H("#join-err"),a=async()=>{const i=t.value.trim().toUpperCase();if(i.length!==6){s.textContent="房间号是 6 位",s.hidden=!1;return}const u=await S.roomJoin({account:e.account,clientId:Se()});if(!u.ok){s.textContent=u.error,s.hidden=!1;return}c(u.data.room.topic||"最近一件让你开心的小事",()=>{location.hash="#/room/"+i})},c=(i,u)=>{const $=ct(i),w=document.createElement("div");w.className="mask",w.innerHTML=`<div class="modal prep-modal">
      <h3>进房前先看一眼：${i}</h3>
      ${$?`<div class="prep-scroll">
              <div class="prep-line"><h5>背景</h5><p>${$.background}</p></div>
              <div class="prep-line"><h5>6 个词</h5><div class="words">${$.words.map(b=>`<button class="word" type="button" data-say="${b}">${b}</button>`).join("")}</div></div>
              <div class="prep-line"><h5>3 个句型</h5>${$.phrases.map(b=>`<div class="phrase" data-say="${b}"><span class="en">${b}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
              <div class="prep-line"><h5>可以问对方</h5>${$.questions.map(b=>`<div class="phrase" data-say="${b}"><span class="en">${b}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
            </div>
            <p class="prep-tip">点 🔊 听读音；再点同一个可以停止朗读。</p>`:'<p class="muted">这个话题还没有预习内容</p>'}
      <div class="prep-actions">
        <button class="btn ghost sm" id="jp-skip" type="button">跳过，直接进房</button>
        <button class="btn sm" id="jp-go" type="button">继续进房</button>
      </div>
    </div>`,document.body.appendChild(w);let A=null;w.querySelectorAll("[data-say]").forEach(b=>{b.onclick=B=>{if(B.stopPropagation(),A===b&&speechSynthesis.speaking){speechSynthesis.cancel(),A=null;return}A=b,Js(b.dataset.say??"")}});const h=()=>{w.remove(),u()};w.querySelector("#jp-skip").onclick=h,w.querySelector("#jp-go").onclick=h};H("#join-go").onclick=()=>{a()},t.onkeydown=i=>{i.key==="Enter"&&a()}}function sn(e){return`<div class="room-shell">
    <div class="rbar">
      <div class="rwho">
        <b id="r-title">房间 ${e}</b>
        <span class="muted" id="r-peer">正在确认对方…</span>
      </div>
      <div class="prog">
        <div class="track"><i id="r-bar"></i></div>
        <div class="lbl"><span>已练 <b id="r-clock">00:00</b></span><span id="r-goal">最低 3:00 · 优秀 10:00</span></div>
      </div>
      <button class="btn ghost sm" id="r-copy" type="button">复制房间号</button>
      <button class="btn ghost sm" id="r-end" type="button">结束练习</button>
    </div>

    <div class="rbanner" id="r-banner" hidden></div>

    <div class="rbody">
      <div class="rleft">
        <div class="stream" id="r-stream">
          <div class="stream-empty">双方都点「麦克风」并允许权限后，就能互相听见。</div>
        </div>
        <div class="inputrow">
          <button class="btn sm" id="r-mic" type="button">麦克风</button>
          <button class="btn ghost sm" id="r-ear" type="button">听筒</button>
          <span class="muted" id="r-live">麦克风未开启 · 听筒关闭</span>
          <span class="muted" id="r-link">连接：准备中</span>
          <button class="btn ghost sm" id="r-retry" type="button">重连</button>
        </div>
        <audio id="r-remote" autoplay playsinline muted></audio>
      </div>

      <aside class="rright">
        <div class="rright-head">AI 副驾</div>
        <div class="copilot">
          <div class="cblock">
            <h4>当前话题</h4>
            <p id="r-topic">最近一件让你开心的小事</p>
          </div>

          <div class="cblock">
            <button class="btn ghost sm" id="r-switch" type="button">聊不下去了，换个话题</button>
          </div>
          <div class="cblock">
            <h4>高频词</h4>
            <div class="words"><span>honestly</span><span>kind of</span><span>make my day</span></div>
          </div>
          <div class="cblock">
            <h4>救场句型（点一下听发音）</h4>
            <div class="phrase" data-say="That reminds me of something that happened last week.">
              <span class="en">That reminds me of…</span>
              <button class="say" type="button">🔊</button>
            </div>
            <div class="phrase" data-say="I can't remember the word, but it's like a small box.">
              <span class="en">I can't remember the word, but it's like…</span>
              <button class="say" type="button">🔊</button>
            </div>
            <div class="rescue" id="r-rescue" hidden>
              <b>安静 8 秒了</b>
              <p id="r-rescue-text">Honestly, the smallest thing made my day…</p>
              <ul class="rescue-ideas" id="r-rescue-ideas"></ul>
              <button class="link" id="r-rescue-say" type="button">🔊 听一下</button>
            </div>
          </div>
        </div>
      </aside>
    </div>

    <div class="mask" id="left-mask" hidden>
      <div class="modal left-modal">
        <p class="left-text" id="left-text">对方已离开房间</p>
        <button class="btn" id="left-go" type="button">离开房间</button>
      </div>
    </div>

    <div class="mask" id="save-mask" hidden>
      <div class="modal save-modal">
        <p class="left-text">本次练习小结</p>
        <p class="summary-meta" id="sum-meta"></p>
        <p class="ai-comment" id="sum-comment">正在生成评语…</p>

        <div class="peer-box" id="peer-box" hidden>
          <p class="peer-title">给 TA 打个分（可选）</p>
          <div class="peer-rows" id="peer-rows"></div>
          <input class="peer-comment" id="peer-comment" maxlength="60" placeholder="一句话点评（可选）" />
          <div class="peer-actions">
            <button class="btn ghost sm" id="peer-send" type="button">提交互评</button>
            <button class="btn ghost sm" id="friend-add" type="button">加 TA 为好友</button>
          </div>
        </div>

        <div class="peer-inbox" id="peer-inbox" hidden>
          <p class="peer-title">对方给你的评价</p>
          <div id="peer-inbox-body"></div>
        </div>

        <div class="save-actions">
          <button class="btn ghost sm" id="save-no" type="button">不保存记录</button>
          <button class="btn sm" id="save-yes" type="button">保存记录并返回</button>
        </div>
      </div>
    </div>
  </div>`}function nn(e){const t=he();if(!t){location.hash="#/login";return}const s=Se();let a=0,c="chill",i,u=!0,$=[{urls:"stun:stun.l.google.com:19302"}];S.ice().then(n=>{n.ok&&Array.isArray(n.data.iceServers)&&n.data.iceServers.length&&($=n.data.iceServers)}).catch(()=>{});const w=new URLSearchParams(location.search).get("fast")==="1",A=t.level??"B1",h=A==="A2"?2:A==="B1"?5:10,b=w?h*6:h*60,B=Math.round(b/2),L=H("#r-goal");L&&(L.textContent=`最低 ${tt(B)} · 目标 ${tt(b)}${w?" · 测试模式":""}`);const U=H("#r-link"),_=H("#r-live"),O=H("#r-mic"),ne=H("#r-ear"),V=H("#r-remote");V.muted=!0;let z=null,W=!1,Q=!1;const J=()=>{_.textContent=`麦克风${W?"已开启":"未开启"} · 听筒${Q?"已开":"关闭"}${W?" · 转写由浏览器提供，需联网":""}`};J();const m=H("#r-stream"),D=H("#r-rescue"),x=H("#r-rescue-text");let j="对方",g=Date.now(),d=!1;const v=["Honestly, the smallest thing made my day…","That reminds me of something that happened last week.","I can't remember the word, but it's like…","What about you? Has anything like that happened to you?"];let E=null;const C=()=>{try{const n=speechSynthesis.getVoices().filter(r=>r.lang.toLowerCase().startsWith("en"));E=n.find(r=>!/online|natural/i.test(r.name))??n[0]??null}catch{E=null}},N=n=>{try{speechSynthesis.paused&&speechSynthesis.resume(),speechSynthesis.cancel();const r=new SpeechSynthesisUtterance(n);r.lang="en-US",r.rate=.9,E&&(r.voice=E),window.setTimeout(()=>{try{speechSynthesis.speak(r)}catch{}},20)}catch{}},l=()=>{try{C();const n=new SpeechSynthesisUtterance(" ");n.volume=0,n.rate=2,E&&(n.voice=E),speechSynthesis.speak(n),window.setTimeout(()=>{try{speechSynthesis.cancel()}catch{}},30)}catch{}};C(),l();try{speechSynthesis.onvoiceschanged=()=>{C(),l()}}catch{}document.addEventListener("pointerdown",l,{once:!0});const I=()=>{g=Date.now(),d&&(d=!1,D.hidden=!0)},M=[],ce=n=>n.replace(/[&<>"]/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[r]??r),re=(n,r,T="")=>{m.querySelector(".stream-empty")?.remove();const ae=document.createElement("div");ae.className=`msg ${r?"self":""}`;const we=r?t?.account?.[0]??"我":j[0]??"对",pe=T?`<div class="bub"><b class="bub-text">${ce(T)}</b><span class="tr">🎤 ${n} 秒</span></div>`:`<div class="bub voice">🎤 ${n} 秒<span class="tr">（没识别到文字）</span></div>`;ae.innerHTML=`<span class="m-ava" style="background:${r?"#ff6b4a":"#7c6cf6"}">${we}</span>${pe}`,m.appendChild(ae),m.scrollTop=m.scrollHeight,T&&M.push(`${r?"我":j}：${T}`)},F=n=>{m.querySelector(".stream-empty")?.remove();const r=document.createElement("div");r.className="sys-row",r.textContent=n,m.appendChild(r),m.scrollTop=m.scrollHeight};let G=null;const Y=n=>{if(!n){G?.remove(),G=null;return}m.querySelector(".stream-empty")?.remove(),G||(G=document.createElement("div"),G.className="msg self draft",G.innerHTML=`<span class="m-ava" style="background:#ff6b4a">${t?.account?.[0]??"我"}</span><div class="bub draft-bub"></div>`,m.appendChild(G));const r=G.querySelector(".draft-bub");r&&(r.textContent=n),m.scrollTop=m.scrollHeight},ee=H("#r-banner");let ue;const le=(n,r,T)=>{ee.textContent=n,ee.className=`rbanner ${r}`,ee.hidden=!1,ee.onclick=T??null,ue&&window.clearTimeout(ue),ue=window.setTimeout(()=>{ee.hidden=!0},r==="strong"?9e3:6e3)},K=["最近一件让你开心的小事","你最近在追的剧或游戏","如果能立刻去一个地方","你最近在学什么","工作或学习里最烦的事"],oe=H("#r-topic");let fe=0,ye=[];const $e=H("#r-rescue-ideas"),o=n=>{const r=ct(n);if(r)return[r.questions[0],r.followUps[0],r.phrases[1]].filter(Boolean);const T=Zs[n];return T?T.questions:[]},f=()=>{fe=(fe+1)%K.length;const n=K[fe];oe.textContent=n,F(`已切换到话题：${n}`),ye=[],S.signalSend({}),I()},y=()=>{const n=Date.now();ye=ye.filter(r=>n-r<6e4),ye.push(n),ye.length>=3&&(le("连着卡住几次了 · 点这里换个话题","hint",f),ye=[])},p=window.setInterval(()=>{if(!a||d||Date.now()-g<8e3)return;d=!0,x.textContent=v[Math.floor(Math.random()*v.length)];const n=o(oe.textContent??"");$e.innerHTML=n.map(r=>`<li>${r}</li>`).join(""),D.hidden=!1,y()},1e3),q=window.SpeechRecognition??window.webkitSpeechRecognition;let R=null,te=!1,k="",X="";const ge=()=>{if(!(!q||R))try{const n=new q;n.lang="en-US",n.continuous=!0,n.interimResults=!0,n.onresult=r=>{const T=r;let ae="";for(let we=T.resultIndex;we<T.results.length;we++){const pe=T.results[we];pe.isFinal?k=`${k} ${pe[0].transcript}`.trim():ae+=pe[0].transcript}X=ae.trim(),Y(X)},n.onerror=()=>{},n.onend=()=>{if(te)try{n.start()}catch{}},n.start(),R=n,te=!0}catch{R=null}},De=()=>{te=!1;try{R?.stop()}catch{}R=null,k="",X="",Y("")};document.querySelectorAll("[data-say]").forEach(n=>{const r=()=>N(n.dataset.say??"");n.querySelector(".say")?.addEventListener("click",T=>{T.stopPropagation(),r()}),n.addEventListener("click",r)}),H("#r-rescue-say").onclick=()=>N(x.textContent??"");let qe=null,Ce=null,je,Ae=!1,lt=0,Fe=0;const Vt=n=>{try{qe=new AudioContext;const T=qe.createMediaStreamSource(n);Ce=qe.createAnalyser(),Ce.fftSize=512,T.connect(Ce)}catch{return}const r=new Float32Array(Ce.fftSize);je=window.setInterval(()=>{if(!Ce)return;Ce.getFloatTimeDomainData(r);let T=0;for(let pe=0;pe<r.length;pe++)T+=r[pe]*r[pe];const ae=Math.sqrt(T/r.length),we=Date.now();if(ae>.02)Fe=we,I(),Ae||(Ae=!0,lt=we);else if(Ae&&we-Fe>600){Ae=!1;const pe=Fe-lt;if(pe>=700){const os=String(Math.max(1,Math.round(pe/1e3))),as=(k||X).trim();k="",X="",Y(""),re(os,!0,as),S.signalSend({})}}},100)},zt=()=>{je&&window.clearInterval(je),je=void 0,Ce=null,qe?.close().catch(()=>{}),qe=null,Ae=!1};let Z=null,Le=null,Ve=!1,Ue=[],ze=0;const dt=()=>{const n=Z?.connectionState??"new";U.textContent=`连接：${Gs[n]??n}`},Ye=()=>{Z?.close(),Z=null,Le=null},ut=async()=>{if(Z){for(const n of Ue)try{await Z.addIceCandidate(n)}catch{}Ue=[]}},Ke=()=>{Ye(),Z=new RTCPeerConnection({iceServers:$}),Le=null,Ve=!1,Ue=[],Z.ontrack=n=>{V.srcObject=n.streams[0]??new MediaStream([n.track]),V.muted=!Q},Z.onicecandidate=n=>{n.candidate&&S.signalSend({data:n.candidate.toJSON()})},Z.onconnectionstatechange=dt,dt()};Ke();const Pe=async()=>{if(!Z)return;const n=Z.getTransceivers(),r=n.find(T=>T.mid!==null)??n[0];if(r&&(r.direction!=="sendrecv"&&(r.direction="sendrecv"),Le=r.sender,z)){const T=z.getAudioTracks()[0];T&&await Le.replaceTrack(T).catch(()=>{})}},Yt=async()=>{if(!Z||Ve)return;Ve=!0,Z.getTransceivers().length===0&&Z.addTransceiver("audio",{direction:"sendrecv"}),await Pe();const n=await Z.createOffer();await Z.setLocalDescription(n),await Pe(),await S.signalSend({data:Z.localDescription})},Kt=async(n,r)=>{if(Z){if(n==="offer"){await Z.setRemoteDescription(r),await Pe(),await ut();const T=await Z.createAnswer();await Z.setLocalDescription(T),await S.signalSend({data:Z.localDescription})}else if(n==="answer")await Z.setRemoteDescription(r),await Pe(),await ut();else if(n==="ice")if(Z.remoteDescription)try{await Z.addIceCandidate(r)}catch{}else Ue.push(r);else if(n==="retry")Ke();else if(n==="bubble"){const T=r;re(String(T.seconds??1),!1,typeof T.text=="string"?T.text:""),I()}else if(n==="topic"){const T=r;T.name&&(oe.textContent=T.name,F(`对方切换了话题：${T.name}`),I())}}};let pt=!1,ht=!1;const Je=n=>{ht||(ht=!0,H("#left-text").textContent=n,H("#left-mask").hidden=!1)},mt=async()=>{if(!u)return;const n=await S.roomState(e,s);if(!n.ok){Je("房间已结束");return}const r=n.data.room,T=n.data.role==="host";if(c=r.mode==="stretch"?"stretch":"chill",r.topic&&oe.textContent!==r.topic&&(oe.textContent=r.topic),n.data.role==="none"){Je("你已不在这个房间里");return}const ae=T?r.guest?.account:r.host.account;if(ae&&(j=ae),H("#r-peer").textContent=r.guest?`对方已进入：${ae??""}`:"等待对方进入…",r.guest&&(pt=!0),T&&pt&&!r.guest){Je("对方已离开房间");return}r.startedAt&&!a&&(a=r.startedAt,i=window.setInterval(Jt,1e3)),T&&r.guest&&await Yt();const we=await S.signalPoll(e,ze);if(we.ok)for(const pe of we.data.messages)ze=Math.max(ze,pe.seq),pe.from!==s&&await Kt(pe.kind,pe.data)};let vt=!1,ft=!1;const Jt=()=>{if(!a)return;const n=Math.floor((Date.now()-a)/1e3);H("#r-clock").textContent=tt(n),H("#r-bar").style.width=`${Math.min(100,n/b*100)}%`,!vt&&n>=B&&(vt=!0,le("已聊满最低时间，保持住","soft")),!ft&&n>=b&&(ft=!0,le(`${h} 分钟达成，这次练得很扎实 🎉`,"strong"),F(`🎉 达到目标时间：${h} 分钟`))},Ge=async()=>{zt(),De(),z?.getTracks().forEach(n=>n.stop()),z=null,W=!1,Le&&await Le.replaceTrack(null).catch(()=>{}),O.textContent="麦克风",J()};O.onclick=async()=>{if(W){await Ge();return}try{if(!navigator.mediaDevices?.getUserMedia){_.textContent="这个浏览器不支持麦克风";return}z=await navigator.mediaDevices.getUserMedia({audio:!0});const n=z.getAudioTracks()[0];Le&&await Le.replaceTrack(n),Vt(z),ge(),W=!0,O.textContent="关闭麦克风",J()}catch(n){const r=n instanceof DOMException?n.name:"";_.textContent=r==="NotAllowedError"?"你拒绝了麦克风权限：点地址栏左边的锁，把麦克风改成允许":r==="NotFoundError"?"没检测到麦克风设备":"开启麦克风失败，看控制台报错"}},ne.onclick=()=>{Q=!Q,V.muted=!Q,ne.textContent=Q?"听筒已开":"听筒",J()},H("#r-retry").onclick=()=>{Ke(),S.signalSend({})},H("#r-switch").onclick=()=>f();const Ze=H("#save-mask"),Gt=H("#sum-meta"),Be=H("#sum-comment"),Zt=H("#peer-box"),bt=H("#peer-rows"),gt=H("#peer-comment"),Xt=[{key:"fluency",label:"流利度"},{key:"pronunciation",label:"发音"},{key:"vocabulary",label:"词汇"},{key:"content",label:"内容"}],Me={fluency:0,pronunciation:0,vocabulary:0,content:0},wt=()=>{bt.innerHTML=Xt.map(n=>`<div class="peer-row">
        <span>${n.label}</span>
        <span class="peer-stars">${[1,2,3,4,5].map(r=>`<button class="star ${Me[n.key]>=r?"on":""}" type="button" data-dim="${n.key}" data-n="${r}">★</button>`).join("")}</span>
      </div>`).join(""),bt.querySelectorAll(".star").forEach(n=>{n.onclick=()=>{const r=n.dataset.dim??"";Me[r]=Number(n.dataset.n??0),wt()}})},Qt=()=>{const n=j!=="对方"&&j.length>0;Zt.hidden=!n;const r=H("#peer-inbox");if(r.hidden=!n,!n)return;wt(),ts(),H("#peer-send").onclick=async()=>{const ae=H("#peer-send");ae.disabled=!0;const we=await S.peerReview({from:t.account,fluency:Me.fluency||3,pronunciation:Me.pronunciation||3,vocabulary:Me.vocabulary||3,content:Me.content||3,comment:gt.value.trim()});ae.textContent=we.ok?"已提交":"提交失败",we.ok&&(gt.value="")};const T=H("#friend-add");T.onclick=async()=>{T.disabled=!0;const ae=await S.friendRequest({account:t.account});T.textContent=ae.ok?ae.data.accepted?"已成为好友":"请求已发出":ae.error},S.userView(j,t.account).then(ae=>{ae.ok&&ae.data.isFriend&&(T.textContent="已是好友",T.disabled=!0)})};let Ee;const es=n=>{const r=H("#peer-inbox-body");if(r){if(!n){r.innerHTML='<p class="peer-wait">对方还没给你评价，提交后这里会自动出现。</p>';return}r.innerHTML=`
      <div class="peer-stars-line">${"★".repeat(Math.round(n.fluency))}${"☆".repeat(Math.max(0,5-Math.round(n.fluency)))} 流利 · ${Xe(n.pronunciation)} 发音</div>
      <div class="peer-stars-line">${Xe(n.vocabulary)} 词汇 · ${Xe(n.content)} 内容</div>
      ${n.comment?`<p class="peer-comment-text">「${ce(n.comment)}」</p>`:""}`}},Xe=n=>`${"★".repeat(Math.round(n))}${"☆".repeat(Math.max(0,5-Math.round(n)))}`,ts=()=>{window.clearInterval(Ee);const n=async()=>{const r=await S.peerLatest(t.account,j);r.ok&&(es(r.data.review),r.data.review&&window.clearInterval(Ee))};n(),Ee=window.setInterval(()=>{n()},3e3)},ss=async()=>{i&&window.clearInterval(i),window.clearInterval(p),window.clearInterval(Ee);const n=Math.max(1,Math.round((Date.now()-a)/6e4)),r=c==="stretch"?"挑战进阶":"轻松闲聊";if(Gt.textContent=`已练 ${n} 分钟 · ${r} · 话题：${oe.textContent??""}`,Ze.hidden=!1,Qt(),M.length===0){Be.textContent="这次没有识别到文字，评语略过。";return}Be.textContent="正在生成评语…";const T=await S.aiReview({account:t.account,topic:oe.textContent??""});T.ok?Be.innerHTML=`<span class="rv"><b>优点</b>${ce(T.data.strength)}</span><span class="rv"><b>改进</b>${ce(T.data.improvement)}</span>`:Be.textContent=`评语生成失败：${T.error}`},Qe=n=>{n&&M.length>0&&S.saveTranscript({account:t.account}),u=!1,Ge(),Ye(),i&&window.clearInterval(i),window.clearInterval(p),S.roomLeave({}),location.hash="#/app"},yt=()=>{if(a){ss();return}Qe(!1)};H("#save-yes").onclick=()=>{Ze.hidden=!0,Qe(!0)},H("#save-no").onclick=()=>{Ze.hidden=!0,Qe(!1)},H("#r-copy").onclick=()=>{navigator.clipboard?.writeText(e),H("#r-copy").textContent="已复制"},H("#r-end").onclick=yt,H("#left-go").onclick=yt,mt();const ns=window.setInterval(()=>{mt()},800);Ne(()=>{u=!1,Ge(),Ye(),i&&window.clearInterval(i),window.clearInterval(ns),window.clearInterval(p),window.clearInterval(Ee)})}const on=document.querySelector("#app"),Et="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let Oe="";function Ot(){Oe=Array.from({length:4},()=>Et[Math.floor(Math.random()*Et.length)]).join("")}const be=e=>document.querySelector(e);function Te(e,t){t?(e.textContent=t,e.hidden=!1):(e.textContent="",e.hidden=!0)}function an(){return`
  <div class="page">
    <div class="brand"><span class="logo">L</span>LinguaMate</div>
    <div class="card">
      <h1>登录</h1>
      <p class="sub">和语伴练口语，从一次开口开始</p>
      <form id="login-form" novalidate>
        <label class="field">账号
          <input id="l-account" type="text" placeholder="请输入账号" autocomplete="username" />
        </label>
        <label class="field">密码
          <input id="l-pass" type="password" placeholder="请输入密码" autocomplete="current-password" />
        </label>
        <p class="err" id="l-err" hidden></p>
        <button class="btn" type="submit">登录</button>
        <div class="row">
          <button class="link" type="button" id="l-forgot">忘记密码</button>
          <a class="link" href="#/register">注册</a>
        </div>
        <p class="note" id="l-note" hidden>重置密码功能暂未开放</p>
      </form>
    </div>
  </div>`}function cn(){return`
  <div class="page">
    <div class="brand"><span class="logo">L</span>LinguaMate</div>
    <div class="card">
      <h1>注册</h1>
      <p class="sub">30 秒建个账号，马上开始定级</p>
      <form id="reg-form" novalidate>
        <label class="field">账号
          <input id="r-account" type="text" placeholder="2–20 位字母、数字或下划线" autocomplete="username" />
        </label>
        <label class="field">密码
          <input id="r-pass" type="password" placeholder="至少 6 位" autocomplete="new-password" />
        </label>
        <label class="field">再次输入密码
          <input id="r-pass2" type="password" placeholder="再输一次" autocomplete="new-password" />
        </label>
        <label class="field">手机号
          <input id="r-phone" type="tel" placeholder="11 位手机号" autocomplete="tel" />
        </label>
        <label class="field">邮箱
          <input id="r-email" type="email" placeholder="you@example.com" autocomplete="email" />
        </label>
        <label class="field">验证码
          <div class="code-row">
            <input id="r-code" type="text" placeholder="输入右侧 4 位" maxlength="4" autocomplete="off" />
            <button class="code" type="button" id="r-refresh" title="点一下换一个">${Oe}</button>
          </div>
        </label>
        <p class="err" id="r-err" hidden></p>
        <button class="btn" type="submit">注册并登录</button>
        <div class="row"><a class="link" href="#/login">已有账号，去登录</a></div>
      </form>
    </div>
  </div>`}function rn(){const e=be("#login-form"),t=be("#l-err");e.addEventListener("submit",async s=>{s.preventDefault();const a=e.querySelector('button[type="submit"]'),c=be("#l-account").value.trim(),i=be("#l-pass").value;if(!c||!i)return Te(t,"请输入账号和密码");a.disabled=!0;const u=await hs(c,i);if(a.disabled=!1,!u.ok)return Te(t,u.msg);Nt()}),be("#l-forgot").addEventListener("click",()=>{be("#l-note").hidden=!1})}function ln(){const e=be("#reg-form"),t=be("#r-err");be("#r-refresh").addEventListener("click",()=>{Ot(),be("#r-refresh").textContent=Oe}),e.addEventListener("submit",async s=>{s.preventDefault();const a=e.querySelector('button[type="submit"]'),c=be("#r-account").value.trim(),i=be("#r-pass").value,u=be("#r-pass2").value,$=be("#r-phone").value.trim(),w=be("#r-email").value.trim(),A=be("#r-code").value.trim();if(!/^[A-Za-z0-9_]{2,20}$/.test(c))return Te(t,"账号要 2–20 位字母、数字或下划线");if(i.length<6)return Te(t,"密码至少 6 位");if(i!==u)return Te(t,"两次输入的密码不一致");if(!/^1[3-9]\d{9}$/.test($))return Te(t,"手机号格式不对");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w))return Te(t,"邮箱格式不对");if(A.toUpperCase()!==Oe)return Te(t,"验证码不对");a.disabled=!0;const h=await ps({account:c,password:i});if(a.disabled=!1,!h.ok)return Te(t,h.msg);Nt()})}function xe(e,t){ms(),on.innerHTML=e,t()}function Nt(){const e=he();location.hash=e&&!e.assessed?"#/level":"#/app"}function Ft(){const e=location.hash.replace(/^#\/?/,""),[t="login",s=""]=e.split("/");if(t==="register"){Ot(),xe(cn(),ln);return}if((t==="app"||t==="me"||t==="level"||t==="ai"||t==="friends"||t==="feed"||t==="wait"||t==="join"||t==="room")&&!he()){location.hash="#/login";return}if(t==="feed"){xe(Ys(),Ks);return}if(t==="friends"){xe(Ns(),Fs);return}if(t==="ai"){xe(Ws(),_s);return}if(t==="level"){xe(js(),Ps);return}if(t==="app"){const c=he();if(c&&!c.assessed){location.hash="#/level";return}xe(ks(),$s);return}if(t==="me"){xe(As(),Es);return}if(t==="wait"&&s){xe(Xs(s),()=>Qs(s));return}if(t==="join"){xe(en(),tn);return}if(t==="room"&&s){xe(sn(s),()=>nn(s));return}xe(an(),rn)}window.addEventListener("hashchange",Ft);Ft();{const e=document.createElement("div");e.className="demo-banner",e.textContent="静态演示版 · 演示账号 demo / 123456 · 房间与语音需在本地运行完整版",document.body.prepend(e),document.body.classList.add("has-demo-banner")}
