(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function s(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(i){if(i.ep)return;i.ep=!0;const a=s(i);fetch(i.href,a)}})();const Ce=[{account:"demo",password:"123456",level:"B1",tags:["电影迷","慢热型"],assessed:1},{account:"test",password:"123456",level:"B2",tags:["科技控","破冰者"],assessed:1}],Fe=[{name:"Mia",level:"B1",color:"#7c6cf6",tags:["电影迷","倾听者"]},{name:"Leo",level:"B1",color:"#12b3a6",tags:["科技控","破冰者"]},{name:"Sara",level:"B2",color:"#ff6b4a",tags:["社会派","深聊派"]},{name:"Ken",level:"A2",color:"#f0a91b",tags:["旅行党","慢热型"]},{name:"Ivy",level:"B1",color:"#0ea5e9",tags:["电影迷","深聊派"]},{name:"Noah",level:"B2",color:"#8b5cf6",tags:["科技控","短平快"]},{name:"Zoe",level:"A2",color:"#ef4444",tags:["旅行党","破冰者"]},{name:"Tom",level:"B2",color:"#14b8a6",tags:["社会派","倾听者"]},{name:"Lily",level:"B1",color:"#d946ef",tags:["读书人","慢热型"]},{name:"Owen",level:"A2",color:"#64748b",tags:["游戏党","倾听者"]},{name:"Emma",level:"B1",color:"#f59e0b",tags:["美食家","破冰者"]},{name:"Ryan",level:"B2",color:"#3b82f6",tags:["音乐虫","深聊派"]}],yt=864e5;function ct(e){const t=[];for(let s=0;s<20;s++){const o=Fe[s%Fe.length],i=4+s*3%11;t.push({partner:o.name,minutes:i,at:Date.now()-s*yt-36e5,mode:s%3===0?"stretch":"chill",tags:o.tags})}return e==="demo"?t:t.slice(0,4)}const Ye=new Map([["demo",ct("demo")],["test",ct("test")]]),Bt=new Set(["破冰者","慢热型","倾听者","深聊派"]);function Wt(e){const t=Ce.find(d=>d.account===e);if(!t)return{ok:!1,error:"账号不存在"};const s=Ye.get(e)??[],o=new Map;for(const d of s)for(const f of d.tags)Bt.has(f)||o.set(f,(o.get(f)??0)+d.minutes);const i=[...o.entries()].map(([d,f])=>({tag:d,minutes:f})).sort((d,f)=>f.minutes-d.minutes),a=s.reduce((d,f)=>d+f.minutes,0),c=s.reduce((d,f)=>Math.max(d,f.minutes),0),g=new Set(s.map(d=>d.partner)).size,h=[...new Set(s.map(d=>new Date(d.at).toISOString().slice(0,10)))].sort().reverse();let k=h.length?1:0;for(let d=1;d<h.length;d++){const f=new Date(`${h[d-1]}T00:00:00Z`).getTime(),U=new Date(`${h[d]}T00:00:00Z`).getTime();if(f-U===yt)k++;else break}return{ok:!0,data:{user:{account:t.account,level:t.level,tags:t.tags},stats:{totalMinutes:a,sessions:s.length},recent:s.slice(0,20),topics:i,badges:[{id:"first",title:"第一次开口",unlocked:s.length>=1},{id:"streak5",title:"连续 5 天",unlocked:k>=5},{id:"ten",title:"10 分钟不冷场",unlocked:c>=10},{id:"stretch",title:"完成进阶挑战",unlocked:s.some(d=>d.mode==="stretch")},{id:"min300",title:"累计 300 分钟",unlocked:a>=300},{id:"friends3",title:"交到 3 个语伴",unlocked:g>=3},{id:"b2",title:"等级升到 B2",unlocked:t.level==="B2"},{id:"review20",title:"回看 20 次",unlocked:!1}]}}}const lt={A2:1,B1:2,B2:3},Pt=4;function _t(e,t,s){return Fe.map(o=>({name:o.name,level:o.level,color:o.color,tags:o.tags,shared:o.tags.filter(i=>t.includes(i)),diff:o.tags.filter(i=>!t.includes(i)),online:!1})).filter(o=>e==="chill"?o.shared.length>0:o.diff.length===o.tags.length||(lt[o.level]??0)>(lt[s]??0))}async function Ot(e,t){const[s,o=""]=e.split("?"),i=new URLSearchParams(o),a=t??{};if(s==="/login"){const c=String(a.account??""),g=String(a.password??""),h=Ce.find(k=>k.account===c);return!h||h.password!==g?{ok:!1,error:"账号或密码错误（演示账号 demo / 123456）"}:{ok:!0,data:{ok:!0,user:{account:h.account,level:h.level,tags:h.tags,assessed:h.assessed}}}}if(s==="/level/assess")return{ok:!1,error:"静态演示模式：模型评分需要本地服务器"};if(s==="/level"){const c=String(a.account??""),g=Ce.find(b=>b.account===c);if(!g)return{ok:!1,error:"账号不存在"};const h=(b,E,B)=>Math.max(E,Math.min(B,b)),k=b=>typeof b=="number"&&Number.isFinite(b)?b:0,d=typeof a.readingAccuracy=="number"?Math.round(h(a.readingAccuracy,0,100)):null,U=(Array.isArray(a.answers)?a.answers:[]).slice(0,4).map(b=>{const E=b??{};return{seconds:k(E.seconds),words:k(E.words),pauses:k(E.pauses)}}),S=U.reduce((b,E)=>b+E.seconds,0),T=U.reduce((b,E)=>b+E.words,0),R=U.reduce((b,E)=>b+E.pauses,0),D=S/60,ee=D>0?R/D:12,Y=D>0?T/D:0,F=Math.round(h(100-ee*8,20,95)),O=Math.round(h(Y/1.5,20,95)),ie=U.filter(b=>b.seconds>=8).length,N=U.length===0?30:Math.round(30+ie/U.length*70),m=Math.round(d===null?F*.4+O*.3+N*.3:d*.35+F*.25+O*.2+N*.2),M=m>=80?"B2":m>=55?"B1":"A2",C=[...Array.isArray(a.interests)?a.interests.filter(b=>typeof b=="string"&&b.length>0):[],a.social,a.rhythm].filter(b=>typeof b=="string"&&b.length>0);return g.level=M,g.tags=C,g.assessed=1,{ok:!0,data:{ok:!0,level:M,tags:C,scores:{accuracy:d,fluency:F,rate:O,completion:N,overall:m}}}}if(s==="/register"){const c=String(a.account??"");if(Ce.some(h=>h.account===c))return{ok:!1,error:"该账号已被注册（演示模式只存在浏览器里）"};const g={account:c,password:String(a.password??""),level:"B1",tags:[],assessed:0};return Ce.push(g),Ye.set(c,[]),{ok:!0,data:{ok:!0,user:{account:c,level:g.level,tags:g.tags,assessed:0}}}}if(s==="/partners"){const c=i.get("mode")??"chill",g=(i.get("tags")??"").split(",").filter(Boolean),h=i.get("level")??"B1",k=Number(i.get("offset")??0)||0,d=_t(c,g,h),f=d.length?k%d.length:0;return{ok:!0,data:{ok:!0,partners:[...d.slice(f),...d.slice(0,f)].slice(0,Pt),total:d.length,realCount:0}}}if(s==="/profile")return Wt(i.get("account")??"");if(s==="/practices"&&t===void 0){const c=i.get("account")??"";return{ok:!0,data:{ok:!0,practices:Ye.get(c)??[]}}}return s.startsWith("/ai")?{ok:!1,error:"静态演示模式：AI 练习需要本地服务器（和 API key）"}:{ok:!1,error:"静态演示模式：这个功能需要本地服务器（房间、语音、匹配队列）"}}async function P(e,t){return Ot(e,t)}const H={register:e=>P("/register",e),login:e=>P("/login",e),levelAssess:e=>P("/level/assess",e),level:e=>P("/level",e),partners:(e,t,s,o,i=0,a="")=>P(`/partners?mode=${encodeURIComponent(t)}&tags=${encodeURIComponent(s.join(","))}&level=${encodeURIComponent(o)}&offset=${i}&account=${encodeURIComponent(e)}&topic=${encodeURIComponent(a)}`),practices:e=>P(`/practices?account=${encodeURIComponent(e)}`),addPractice:e=>P("/practices",e),profile:e=>P(`/profile?account=${encodeURIComponent(e)}`),roomInvite:e=>P("/room/invite",e),roomJoin:e=>P("/room/join",e),roomState:(e,t)=>P(`/room/state?roomId=${encodeURIComponent(e)}&clientId=${encodeURIComponent(t)}`),roomLeave:e=>P("/room/leave",e),queueJoin:e=>P("/queue",e),queueLeave:e=>P("/queue/leave",e),presence:e=>P("/presence",e),inviteSend:e=>P("/invite",e),invites:e=>P(`/invites?account=${encodeURIComponent(e)}`),inviteRespond:e=>P("/invite/respond",e),roomCreate:e=>P("/room/create",e),saveTranscript:e=>P("/transcript",e),aiStatus:()=>P("/ai/status"),aiSession:e=>P("/ai/session",e),aiChat:e=>P("/ai/chat",e),aiReview:e=>P("/ai/review",e),signalSend:e=>P("/signal",e),signalPoll:(e,t)=>P(`/signal?roomId=${encodeURIComponent(e)}&since=${t}`)},Ke="linguamate.session";function he(){const e=localStorage.getItem(Ke);if(!e)return null;try{return JSON.parse(e)}catch{return null}}function Ge(e){localStorage.setItem(Ke,JSON.stringify(e))}function Nt(e){const t=he();if(!t)return null;const s={...t,...e};return Ge(s),s}function wt(){localStorage.removeItem(Ke)}async function Vt(e){const t=await H.register(e);return t.ok?(Ge(t.data.user),{ok:!0}):{ok:!1,msg:t.error}}async function zt(e,t){const s=await H.login({account:e,password:t});return s.ok?(Ge(s.data.user),{ok:!0}):{ok:!1,msg:s.error}}const dt="lm.client";function be(){let e=sessionStorage.getItem(dt);return e||(e=crypto.randomUUID(),sessionStorage.setItem(dt,e)),e}let Je=[];function Ze(e){Je.push(e)}function Ft(){for(const e of Je)try{e()}catch{}Je=[]}const Yt={最近一次旅行:{title:"最近一次旅行",words:["trip","scenery","crowded","get away","book a ticket","local food"],phrases:["I went to … for a few days.","The thing I remember most is …","I'd go back tomorrow if I could."],questions:["Where did you go and who did you go with?","Was there anything you would do differently?"],sample:"Last spring I went to a small town near the mountains with two friends. We stayed for three days and mostly walked around. The thing I remember most is the morning market — it was noisy but the food was amazing. I would go back, but next time I would go on a weekday.",tips:["trip 的 /tr/ 不要读成「吹」","scenery 重音在第一个音节"],background:"小城/小镇话题在英国口语里很常见，说具体细节比说形容词更容易听懂。",followUps:["Would you go again?","Do you prefer cities or small towns?"]},你最近在追的剧:{title:"你最近在追的剧",words:["episode","plot","character","hooked","recommend","binge-watch"],phrases:["I'm three episodes in and already hooked.","The plot is simple, but the acting carries it.","No spoilers, I promise."],questions:["What are you watching right now?","Would you recommend it to a beginner?"],sample:"I'm watching a crime series at the moment. I'm only three episodes in, but I'm already hooked. The plot is not very original, but the main character is really well written. I'd recommend it if you like slow stories.",tips:["character 的 ch 读 /k/","hooked 结尾的 /t/ 要轻"],background:"聊剧最容易冷场在「剧名」——准备一句剧情概括比记住剧名更有用。",followUps:["Who is your favourite character?","Do you watch with subtitles?"]},一个让你开心的周末:{title:"一个让你开心的周末",words:["weekend","sleep in","hang out","unexpected","make my day","chill"],phrases:["I slept in and then …","Out of nowhere, …","It still makes me smile."],questions:["What did you do last weekend?","What makes a weekend good for you?"],sample:"Last weekend I did almost nothing, and that was the point. I slept in, made a late breakfast, and then walked to a park nearby. Out of nowhere, I met a friend I had not seen for months. We just sat and talked for two hours.",tips:["slept 的 /pt/ 连读要轻","weekend 重音在第一音节"],background:"「什么都不做」也是好答案，比硬编行程更自然。",followUps:["Do you prefer busy or quiet weekends?","What did you do on Sunday?"]},你最拿手的一道菜:{title:"你最拿手的一道菜",words:["recipe","ingredient","stir-fry","season","boil","taste"],phrases:["It only takes about ten minutes.","The key is to …","I learned it from …"],questions:["What can you cook well?","How did you learn to make it?"],sample:"The one thing I can cook well is tomato and egg noodles. It only takes about ten minutes. The key is to stir-fry the egg first, then take it out before you cook the tomato. I learned it from my mother, and I still make it the same way.",tips:["ingredient 重音在第二个音节","recipe 读 /ˈresəpi/，不是「瑞赛普」"],background:"讲菜谱时用 first / then / after that，比背单词更像「会说」。",followUps:["Is it easy for a beginner?","What food do you miss from home?"]},通勤路上你做什么:{title:"通勤路上你做什么",words:["commute","subway","traffic","podcast","on the way","rush hour"],phrases:["It takes me about … minutes.","I usually listen to …","The worst part is …"],questions:["How do you get to work or school?","What do you do on the way?"],sample:"I take the subway, and it takes about forty minutes. On the way I usually listen to a podcast or review vocabulary. The worst part is rush hour — sometimes I have to wait for two or three trains.",tips:["commute 重音在第二个音节","usually 读 /ˈjuːʒuəli/，别读成「优苏里」"],background:"通勤是雅思 part 1 高频题，说清楚「多久 + 干什么 + 最烦哪一段」就够。",followUps:["Would you rather drive?","What do you do when the train is late?"]},"手机里最常用的三个 App":{title:"手机里最常用的三个 App",words:["app","notification","screen time","useful","annoying","delete"],phrases:["I use it mostly for …","I should probably spend less time on …","It's useful but distracting."],questions:["Which apps do you use the most?","Is there one you would like to use less?"],sample:"The three apps I use most are a chat app, a map app and a video app. I use the map app mostly for commuting, and the video app when I am too tired to read. Honestly, I should spend less time on the video app. It is useful but distracting.",tips:["apps 的复数 /s/ 要出来","distracting 重音在第二个音节"],background:"这类题好答，因为例子是你自己的日常，词汇不够也能说清楚。",followUps:["Which one could you live without?","Do you turn off notifications?"]},你最近在学什么:{title:"你最近在学什么",words:["practise","struggle with","get the hang of","progress","step by step","routine"],phrases:["I've been learning it for about two months.","The hardest part is …","I try to practise a little every day."],questions:["What are you learning these days?","What is the hardest part of it?"],sample:"I've been learning English speaking for about two months. The hardest part is not grammar — it is speaking without planning first. I try to practise ten minutes every day, and I record myself once a week to hear the difference.",tips:["practise 重音在第一个音节","months 结尾的 /θs/ 别省略"],background:"「在学什么」几乎必被追问「难在哪」，先想好一句「难在哪」。",followUps:["How do you practise?","What would you like to learn next?"]},工作或学习里最烦的事:{title:"工作或学习里最烦的事",words:["deadline","handle","figure out","delay","pressure","give up"],phrases:["The most annoying thing is …","I haven't figured out how to …","I try not to give up."],questions:["What is the most annoying part of your week?","How do you usually deal with it?"],sample:"The most annoying thing for me is waiting for other people to finish their part. I cannot start until they do, so everything gets pushed back. I have not figured out a good way to handle it yet. Usually I just make a list and do what I can.",tips:["figured 的 /g/ 不要吞掉","pressure 读 /ˈpreʃə/"],background:"抱怨类话题最容易说成抱怨，加一句「我怎么处理」会显得成熟。",followUps:["Does it affect your sleep?","What would you change about it?"]},一张你舍不得删的照片:{title:"一张你舍不得删的照片",words:["photo","memory","blurry","take a picture","look back","moment"],phrases:["It's not even a good photo — it's blurry.","Whenever I look at it, I remember …","I keep it because …"],questions:["What is one photo you would never delete?","Why does it matter to you?"],sample:"It's a photo of my grandparents' kitchen, and it is honestly blurry. I took it by accident one summer. Whenever I look at it, I remember the noise and the smell of that kitchen. I keep it because nobody cooks there anymore.",tips:["photo 的 /f/ 用上牙轻碰下唇","blurry 重音在第一音节"],background:"讲照片=讲一个小故事，用「时间 + 谁 + 为什么留着」三段就够。",followUps:["Do you print photos?","Do you take many photos?"]},如果明天放假一天:{title:"如果明天放假一天",words:["day off","plan","spontaneous","somewhere","relax","waste"],phrases:["If I had a day off tomorrow, I would …","I'd probably end up …","I would not plan anything."],questions:["What would you do with a free day?","Would you plan it or just go?"],sample:"If I had a day off tomorrow, I would not plan anything. I would probably sleep in, then take a train somewhere near the city and walk around. I would end up in a small restaurant and waste the whole afternoon there.",tips:["would 的 /d/ 轻轻带出即可","I'd 读成一个音节"],background:"虚拟语气（would）用错也不影响交流，敢用就比不用强。",followUps:["Would you go alone or with someone?","What would you avoid doing?"]}},Jt=["最近一次旅行","你最近在追的剧","你最拿手的一道菜","通勤路上你做什么","如果明天放假一天"],Kt={电影迷:["你最近在追的剧","一张你舍不得删的照片"],科技控:["手机里最常用的三个 App","你最近在学什么"],旅行党:["最近一次旅行","如果明天放假一天"],社会派:["工作或学习里最烦的事","通勤路上你做什么"],摄影:["一张你舍不得删的照片","最近一次旅行"],健身:["你最拿手的一道菜","通勤路上你做什么"],宠物:["一张你舍不得删的照片","一个让你开心的周末"],动漫:["你最近在追的剧","一张你舍不得删的照片"],咖啡:["你最拿手的一道菜","通勤路上你做什么"],露营:["最近一次旅行","如果明天放假一天"],音乐虫:["你最近在追的剧","一张你舍不得删的照片"],美食家:["你最拿手的一道菜","最近一次旅行"],游戏党:["你最近在追的剧","手机里最常用的三个 App"],读书人:["你最近在学什么","一张你舍不得删的照片"]},Gt=["工作或学习里最烦的事","你最近在学什么"];function Zt(e){const t=[];for(const s of e)for(const o of Kt[s]??[])t.includes(o)||t.push(o);for(const s of Gt)t.includes(s)||t.push(s);return t.slice(0,4)}function Xe(e){return Yt[e]??null}const Xt=[],He=[{title:"最近一件让你开心的小事",en:"A small thing that made your day",tips:[{en:"Honestly, the smallest thing made my day yesterday.",cn:"说真的，昨天一件极小的事让我开心了一整天。"},{en:"It's nothing special, but it still makes me smile.",cn:"没什么特别的，但想起来还是会笑。"},{en:"I guess small things hit harder than big ones.",cn:"我觉得小事反而比大事更打动人。"},{en:"I almost missed it, but then I noticed and felt great.",cn:"我差点错过，但注意到之后心情特别好。"}]},{title:"你最近在追的剧或游戏",en:"What you are binge-watching lately",tips:[{en:"I'm three episodes in and already hooked.",cn:"我才看了三集就已经上头了。"},{en:"The plot is simple, but the acting carries it.",cn:"剧情一般，但演技撑住了。"},{en:"I'd recommend it if you like slow stories.",cn:"如果你喜欢慢节奏的故事，我推荐。"},{en:"No spoilers, I promise.",cn:"放心，我不剧透。"}]},{title:"如果能立刻去一个地方",en:"One place you would go tomorrow",tips:[{en:"If I could teleport, I would be on a beach right now.",cn:"要是能瞬移，我现在就在海滩上了。"},{en:"I have been saving a trip for months.",cn:"我为一个旅行攒了好几个月的钱。"},{en:"I prefer small towns to big cities.",cn:"比起大城市，我更喜欢小镇。"},{en:"The food is honestly half the reason.",cn:"说真的，吃占了一半的理由。"}]}],z=e=>document.querySelector(e),Qt={chill:"轻松闲聊",stretch:"挑战进阶"};function kt(e){return`
    <div class="topic-head">
      <span class="badge">今日推荐话题</span>
      <h2>${e.title}</h2>
      <p class="sub">${e.en}</p>
    </div>
    <ul class="tips">
      ${e.tips.map(t=>`<li><b>${t.en}</b><span>${t.cn}</span></li>`).join("")}
    </ul>`}function es(){const e=he();return`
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
          <div id="topic-box">${kt(He[0])}</div>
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
  </div>`}function ts(){const e=he(),t=e?.tags??Xt,s=e?.level??"B1";let o="";const i=p=>{try{speechSynthesis.cancel();const w=new SpeechSynthesisUtterance(p);w.lang="en-US",w.rate=.9,window.setTimeout(()=>{try{speechSynthesis.speak(w)}catch{}},20)}catch{}},a=z("#stage"),c=z("#stage-head"),g=z("#modes"),h=z("#search-area"),k=z("#results"),d=z("#topic-box"),f=z("#invite-mask"),U=z("#invite-list");let S=null,T=0,R,D,ee=0,Y=0,F=0,O=0;const ie=()=>{R!==void 0&&(window.clearInterval(R),R=void 0)},N=()=>{d.innerHTML=kt(He[ee])},m=()=>{if(!S){h.innerHTML="";return}h.innerHTML=`
      <div class="bar">
        <span class="search-dot"></span>
        <b>正在找「${Qt[S]}」的语伴…</b>
        <span class="muted">已等待 <span id="wait">${T}</span> 秒</span>
        <button class="btn ghost sm" type="button" id="cancel">取消匹配</button>
      </div>
      <p class="ai-hint" id="ai-hint" ${T<15?"hidden":""}>
        还没找到合适的？<button class="link" type="button" id="ai">换 AI 练习 →</button>
      </p>`,z("#cancel").onclick=E,z("#ai").onclick=()=>{ie(),H.queueLeave({clientId:be()}),sessionStorage.setItem("lm.ai.start",JSON.stringify({mode:S??"chill",topic:o})),location.hash="#/ai"}},M=p=>{if(p.length===0){k.innerHTML='<div class="empty-box">这个模式里现在没有人，等一会儿再试</div>';return}const w=p.length-O,$=F>w;k.innerHTML=`
      ${$?'<div class="results-bar"><button class="btn ghost sm" type="button" id="reshuffle">换一批</button></div>':""}
      <div class="grid-mates">
        ${p.map(v=>{const ue=v.online?v.sameTopic?'<span class="shared same">同话题</span>':'<span class="shared">在线</span>':S==="chill"?`<span class="shared">共同标签 ${v.shared.length}</span>`:v.diff.length>=2?`<span class="shared diff">话题差异 ${v.diff.length}</span>`:v.diff.length===1?`<span class="shared diff">新话题 ${v.diff[0]}</span>`:'<span class="shared diff">等级更高</span>',pe=v.online?`<button class="btn sm" type="button" data-invite-user="${v.name}">邀请</button>`:'<span class="muted">示例语伴</span>';return`
          <article class="mate">
            <div class="mate-head">
              <span class="ava" style="background:${v.color}">${v.name[0]}</span>
              <div><b>${v.name}</b><span class="muted">${v.level}</span></div>
              ${ue}
            </div>
            <div class="tags">
              ${v.tags.map($e=>`<span class="tag ${v.shared.includes($e)?"hit":""}">${$e}</span>`).join("")}
            </div>
            <div class="mate-actions">${pe}</div>
          </article>`}).join("")}
      </div>`,k.querySelectorAll("[data-invite-user]").forEach(v=>{v.onclick=async()=>{if(!e)return;v.disabled=!0,v.textContent="邀请中…";const ue=await H.inviteSend({fromAccount:e.account,fromClientId:be(),toAccount:v.dataset.inviteUser??""});if(!ue.ok){v.disabled=!1,v.textContent="邀请",k.insertAdjacentHTML("beforeend",`<div class="empty-box">${ue.error}</div>`);return}location.hash="#/wait/"+ue.data.roomId}});const V=document.querySelector("#reshuffle");V&&(V.onclick=()=>{L(Y+4)})},L=async p=>{const w=S;if(!w||!e)return;const $=await H.partners(e.account,w,t,s,p,o);if(!(!S||S!==w)){if(!$.ok){k.innerHTML=`<div class="empty-box">${$.error}</div>`;return}F=$.data.total,O=$.data.realCount,Y=F?p%F:0,M($.data.partners)}},C=async p=>{e&&await H.presence({account:e.account,clientId:be()})},b=async(p,w)=>{S=p,o=w,T=0,ie(),a.classList.add("is-searching"),c.hidden=!0,g.hidden=!0,m(),k.innerHTML="";const $=document.querySelector("#wait");$&&($.textContent="0"),R=window.setInterval(()=>{T++;const V=document.querySelector("#wait");V&&(V.textContent=String(T)),T===15&&m()},1e3),Y=0,F=0,O=0,await C(),await L(0),window.clearInterval(D),D=window.setInterval(()=>{S&&L(Y)},3e3)};function E(){ie(),window.clearInterval(D),S&&H.queueLeave({clientId:be()}),S=null,T=0,Y=0,F=0,O=0,h.innerHTML="",k.innerHTML="",a.classList.remove("is-searching"),c.hidden=!1,g.hidden=!1,C()}const B=p=>{if(e){if(p.length===0){f.hidden=!0,U.innerHTML="";return}f.hidden=!1,U.innerHTML=p.map(w=>`
        <div class="invite-row" data-invite="${w.id}">
          <b class="invite-name">${w.from}</b>
          <div class="tags">
            ${w.tags.map($=>`<span class="tag ${t.includes($)?"hit":""}">${$}</span>`).join("")}
          </div>
          <div class="invite-row-actions">
            <button class="btn sm" type="button" data-accept="${w.id}">接受</button>
            <button class="btn ghost sm" type="button" data-decline="${w.id}">拒绝</button>
          </div>
        </div>`).join(""),U.querySelectorAll("[data-accept]").forEach(w=>{w.onclick=async()=>{const $=await H.inviteRespond({inviteId:w.dataset.accept??"",account:e.account,clientId:be()});$.ok&&$.data.roomId&&(f.hidden=!0,location.hash="#/room/"+$.data.roomId)}}),U.querySelectorAll("[data-decline]").forEach(w=>{w.onclick=async()=>{await H.inviteRespond({inviteId:w.dataset.decline??"",account:e.account,clientId:be()}),await re()}})}},re=async()=>{if(!e)return;const p=await H.invites(e.account);p.ok&&B(p.data.invites)},me=z("#prep-mask"),ce=z("#prep-title"),J=z("#prep-body"),te=z("#prep-actions");let G,se="match",l="chill",u="";const I=()=>{window.clearInterval(G),me.hidden=!0,J.innerHTML="",te.innerHTML=""};z("#prep-close").onclick=()=>{I(),C()};const A=async(p,w)=>{if(!e)return;const $=await H.roomCreate({account:e.account,clientId:be()});if(!$.ok){k.innerHTML=`<div class="empty-box">${$.error}</div>`;return}location.hash="#/room/"+$.data.roomId},K=()=>{const p=u,w=l,$=se;I(),$==="create"?A():b(w,p)},le=()=>{const p=Xe(u);if(!p){J.innerHTML='<p class="muted">这个话题还没有预习内容</p>';return}J.innerHTML=`
      <div class="prep-scroll">
        <div class="prep-line"><h5>背景</h5><p>${p.background}</p></div>
        <div class="prep-line"><h5>6 个词</h5><div class="words">${p.words.map(v=>`<button class="word" type="button" data-say="${v}">${v}</button>`).join("")}</div></div>
        <div class="prep-line"><h5>3 个句型</h5>${p.phrases.map(v=>`<div class="phrase" data-say="${v}"><span class="en">${v}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
        <div class="prep-line"><h5>示范回答</h5><div class="phrase" data-say="${p.sample}"><span class="en">${p.sample}</span><button class="say" type="button">🔊</button></div></div>
        <div class="prep-line"><h5>发音提醒</h5><ul class="prep-list">${p.tips.map(v=>`<li>${v}</li>`).join("")}</ul></div>
        <div class="prep-line"><h5>可以问对方</h5>${p.questions.map(v=>`<div class="phrase" data-say="${v}"><span class="en">${v}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
        <div class="prep-line"><h5>可能被追问</h5><ul class="prep-list">${p.followUps.map(v=>`<li>${v}</li>`).join("")}</ul></div>
      </div>
      <p class="prep-tip">点 🔊 听读音；再点同一个可以停止朗读。</p>`;let w=null;J.querySelectorAll("[data-say]").forEach(v=>{v.onclick=ue=>{if(ue.stopPropagation(),w===v&&speechSynthesis.speaking){speechSynthesis.cancel(),w=null;return}w=v,i(v.dataset.say??"")}});let $=20;const V=()=>{te.innerHTML=`
        <button class="btn ghost sm" id="prep-skip" type="button">跳过预习</button>
        <button class="btn sm" id="prep-go" type="button" ${$>0?"disabled":""}>${$>0?`开始（${$}s）`:"开始"}</button>`,z("#prep-skip").onclick=K,z("#prep-go").onclick=K};V(),window.clearInterval(G),G=window.setInterval(()=>{$-=1,$<=0&&($=0,window.clearInterval(G)),V()},1e3)},ne=(p,w)=>{se=w,l=p;const $=p==="chill"?Jt:Zt(t);ce.textContent=p==="chill"?"轻松闲聊：先选一个话题":"挑战进阶：按你的标签推荐",te.innerHTML="",J.innerHTML=`
      <p class="prep-note">选好话题后先看预习素材，20 秒后可开始（也可跳过）。</p>
      <div class="topic-grid">
        ${$.map(V=>`<button class="topic-card" type="button" data-topic="${V}">${V}</button>`).join("")}
      </div>`,J.querySelectorAll("[data-topic]").forEach(V=>{V.onclick=()=>{u=V.dataset.topic??$[0],ce.textContent=u,le()}}),me.hidden=!1},j=z("#room-menu");let de;const Q=()=>{window.clearTimeout(de),j.classList.add("open")},xe=()=>{window.clearTimeout(de),de=window.setTimeout(()=>j.classList.remove("open"),800)},ke=()=>{window.clearTimeout(de),j.classList.remove("open")};j.addEventListener("mouseenter",Q),j.addEventListener("mouseleave",xe),document.addEventListener("click",ke),z("#room-menu-btn").onclick=p=>{p.stopPropagation(),j.classList.toggle("open")};const q=z("#new-room-mask");document.querySelectorAll("[data-room]").forEach(p=>{p.onclick=()=>{if(p.dataset.room==="join"){location.hash="#/join";return}q.hidden=!1}}),q.querySelectorAll("[data-new-mode]").forEach(p=>{p.onclick=()=>{q.hidden=!0,ne(p.dataset.newMode??"chill","create")}}),z("#new-room-cancel").onclick=()=>{q.hidden=!0},z("#lobby-logout").onclick=()=>{wt(),location.hash="#/login"},z("#topic-next").onclick=()=>{if(He.length<2)return;let p=ee;for(;p===ee;)p=Math.floor(Math.random()*He.length);ee=p,N()},g.querySelectorAll(".mode").forEach(p=>{p.onclick=()=>ne(p.dataset.mode??"chill","match")});const W=window.setInterval(()=>{C()},3e3),oe=window.setInterval(()=>{re()},2e3);C(),re(),Ze(()=>{window.clearInterval(W),window.clearInterval(oe),window.clearInterval(D),window.clearTimeout(de),document.removeEventListener("click",ke),j.removeEventListener("mouseenter",Q),j.removeEventListener("mouseleave",xe),ie(),C()})}const ut=e=>document.querySelector(e),pt=["#7c6cf6","#12b3a6","#ff6b4a","#f0a91b","#0ea5e9","#8b5cf6","#ef4444","#14b8a6"];function ss(e){let t=0;for(const s of e)t+=s.charCodeAt(0);return pt[t%pt.length]}function $t(e){const t=new Date(e);return`${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function ns(e){if(e.length===0)return'<div class="empty-box">还没有练习记录，去大厅找一个语伴吧</div>';const t=[];let s=-1;for(const o of e.slice(0,20)){const i=new Date(o.at).getFullYear();i!==s&&(t.push(`<li class="year-row">${i} 年</li>`),s=i);const a=o.mode==="chill"?'<span class="mode-badge chill">闲聊</span>':o.mode==="stretch"?'<span class="mode-badge stretch">进阶</span>':"";t.push(`<li class="p-row">
      <span class="r-date">${$t(o.at)}</span>
      <span class="r-who">${o.partner}</span>
      ${a}
      <span class="r-min ${o.minutes<3?"short":""}">${o.minutes} 分钟</span>
      <span class="r-tags">${o.tags.map(c=>`<i>${c}</i>`).join("")}</span>
    </li>`)}return`<ul class="recent-list">${t.join("")}</ul>`}const os={电影迷:"影视",科技控:"科技",旅行党:"旅行",社会派:"社会",音乐虫:"音乐",美食家:"美食",游戏党:"游戏",读书人:"读书"};function as(e){const t=e.length,s=300,o=150,i=100,a=Math.max(...e.map(S=>S.minutes),1),c=(S,T)=>{const R=-Math.PI/2+S*2*Math.PI/t;return[o+Math.cos(R)*T,o+Math.sin(R)*T]},g=[.25,.5,.75,1].map(S=>`<polygon points="${e.map((T,R)=>c(R,i*S).join(",")).join(" ")}" fill="none" stroke="#e6e7eb" />`).join(""),h=e.map((S,T)=>{const[R,D]=c(T,i);return`<line x1="${o}" y1="${o}" x2="${R}" y2="${D}" stroke="#e6e7eb" />`}).join(""),k=e.map(S=>S.minutes>0?Math.max(i*.1,S.minutes/a*i):0),d=e.map((S,T)=>c(T,k[T]).join(",")).join(" "),f=e.map((S,T)=>{const[R,D]=c(T,k[T]);return`<circle cx="${R}" cy="${D}" r="3" fill="#12b3a6" />`}).join(""),U=e.map((S,T)=>{const[R,D]=c(T,i+26);return`<text x="${R}" y="${D}" text-anchor="middle" dominant-baseline="middle" font-size="11" fill="#6b7280">${os[S.tag]??S.tag}</text>`}).join("");return`<svg class="radar" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
    ${g}${h}
    <polygon points="${d}" fill="rgba(18,179,166,0.16)" stroke="#12b3a6" stroke-width="2" stroke-linejoin="round" />
    ${f}${U}
  </svg>`}function is(e){if(e.length===0)return'<div class="empty-box">还没有练习记录，聊过一次就会有图</div>';if(e.length<3)return`<ul class="topic-bars">${e.map(s=>`<li><span>${s.tag}</span><b>${s.minutes} 分钟</b></li>`).join("")}</ul>`;const t=e.slice(0,3).map(s=>`${s.tag} ${s.minutes}′`).join(" · ");return`<div class="radar-wrap">${as(e)}</div><p class="topic-top">聊得最多：${t}</p>`}function rs(e){const t=e.user,s=e.recent??[],o=e.topics??[],i=e.badges??[],a=s.length?$t(s[0].at):"—";return`
    <section class="card pcard">
      <div class="pcard-head">
        <span class="ava big" style="background:${ss(t.account)}">${t.account[0]}</span>
        <div class="pcard-who">
          <h1>${t.account}</h1>
          <span class="level-badge">${t.level}</span>
        </div>
      </div>

      <div class="tags">
        ${t.tags.map(c=>`<span class="tag">${c}</span>`).join("")}
      </div>

      <div class="stats">
        <div class="stat"><b>${e.stats.totalMinutes}</b><span>累计练习分钟</span></div>
        <div class="stat"><b>${e.stats.sessions}</b><span>练习次数</span></div>
        <div class="stat"><b>${a}</b><span>最近一次</span></div>
      </div>
    </section>

    <section class="card recent">
      <h2>最近练习</h2>
      ${ns(s)}
    </section>

    <section class="card growth">
      <h2>成长图谱</h2>
      <p class="sub">按聊过的话题统计（分钟）</p>
      ${is(o)}
    </section>

    <section class="card badges-card">
      <h2>成就墙</h2>
      <div class="badge-grid">
        ${i.map(c=>`<div class="badge ${c.unlocked?"":"lock"}"><b>${c.title}</b><span>${c.unlocked?"已解锁":"未解锁"}</span></div>`).join("")}
      </div>
    </section>`}function cs(){return`
  <div class="profile">
    <div class="profile-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <a class="pill-link" href="#/app">返回大厅</a>
        <button class="link-quit" type="button" id="profile-logout">退出</button>
      </div>
    </div>

    <div id="profile-body">
      ${he()?'<div class="card"><div class="empty-box">正在加载…</div></div>':'<div class="card"><div class="empty-box">未登录</div></div>'}
    </div>
  </div>`}function ls(){const e=ut("#profile-body"),t=he();if(ut("#profile-logout").onclick=()=>{wt(),location.hash="#/login"},!t)return;(async()=>{const o=await H.profile(t.account);if(!o.ok){e.innerHTML=`<div class="card"><div class="empty-box">${o.error}</div></div>`;return}try{e.innerHTML=rs(o.data)}catch(i){console.error("[profile] 渲染失败",i),e.innerHTML='<div class="card"><div class="empty-box">页面数据不完整，刷新试试；还不行就把这里的情况告诉开发者</div></div>'}})()}const ve=e=>document.querySelector(e),ht=45,Ve=20,mt="My name is Alex and I live in a small city near the sea. On weekdays I study in the morning and work in a small cafe in the afternoon. In the evening I usually go running by the river, and then I read for half an hour before bed.",vt=["What do you usually do on a normal weekday?","What is one thing you would like to change about your daily routine?"],ds=["电影迷","科技控","旅行党","社会派"],us=["破冰者","慢热型","倾听者"],ps=["短平快","深聊派"];function hs(){return`<div class="level-shell">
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
  </div>`}function ms(e,t,s=12){return new Promise(o=>{const i=document.createElement("div");i.className="mask",i.innerHTML=`<div class="modal ask-modal">
      <h3>${e}</h3>
      <input id="ask-input" maxlength="${s}" placeholder="${t}" />
      <div class="ask-actions">
        <button class="btn ghost sm" type="button" data-cancel>取消</button>
        <button class="btn sm" type="button" data-ok>确定</button>
      </div>
    </div>`,document.body.appendChild(i);const a=i.querySelector("#ask-input"),c=g=>{i.remove(),o(g)};a.focus(),i.querySelector("[data-ok]").addEventListener("click",()=>c(a.value.trim()||null)),i.querySelector("[data-cancel]").addEventListener("click",()=>c(null)),a.addEventListener("keydown",g=>{g.key==="Enter"&&c(a.value.trim()||null)})})}function vs(){const e=he();if(!e){location.hash="#/login";return}const t=ve("#level-body"),s=ve("#side-body"),o=ve(".level-grid"),i=ve(".level-side");let a=null,c=null,g=null,h=!1,k=null;const d=[],f=m=>{i.hidden=!m,i.style.display=m?"":"none",o.classList.toggle("full",!m)},U=()=>{s.innerHTML=`
      <h3>朗读提示</h3>
      <ul class="side-list">
        <li>不用读快，<b>清楚</b>比快重要。</li>
        <li>读错了继续往下读，不用回头改。</li>
        <li>遇到不会的词，跳过去就好。</li>
        <li>读完按「我读完了」。</li>
      </ul>`},S=m=>{s.innerHTML=`
      <h3>第 ${m+1} 题怎么答</h3>
      <ul class="side-list">
        <li>先用一句话回答，再补一个<b>细节</b>或例子。</li>
        <li>最多 ${Ve} 秒，够了就点「说完了」。</li>
        <li>不会的词，用简单的词绕着说。</li>
        <li>可以说 "um…" 停顿，但别一直沉默。</li>
      </ul>`},T=()=>{c&&(c.close().catch(()=>{}),c=null)},R=async()=>a||(a=await navigator.mediaDevices.getUserMedia({audio:!0}),a),D=async(m,M)=>{const L=await R();let C=0,b=0,E=!1,B=0,re=!1,me="",ce="";return await new Promise(J=>{let te=0,G;const se=()=>{if(re)return;re=!0,window.clearInterval(te),G&&window.clearInterval(G),T();const u=(me||ce).trim();J({seconds:C,text:u,words:u.split(/\s+/).filter(Boolean).length,pauses:b})};g=se;const l=window.SpeechRecognition??window.webkitSpeechRecognition;if(l)try{const u=new l;u.lang="en-US",u.continuous=!0,u.interimResults=!0,u.onresult=I=>{const A=I;let K="";for(let le=A.resultIndex;le<A.results.length;le++){const ne=A.results[le];ne.isFinal?me=`${me} ${ne[0].transcript}`.trim():K+=ne[0].transcript}ce=K.trim()},u.onerror=()=>{},u.onend=()=>{},u.start(),Le=u}catch{Le=null}try{c=new AudioContext;const u=c.createMediaStreamSource(L),I=c.createAnalyser();I.fftSize=512,u.connect(I);const A=new Float32Array(I.fftSize);G=window.setInterval(()=>{I.getFloatTimeDomainData(A);let K=0;for(let j=0;j<A.length;j++)K+=A[j]*A[j];const le=Math.sqrt(K/A.length)>.02,ne=Date.now();le?(B=ne,E=!0):E&&ne-B>1200&&(E=!1,b++)},100)}catch{}te=window.setInterval(()=>{C++,M(C),C>=m&&se()},1e3),M(0)}).finally(()=>{try{Le?.stop()}catch{}Le=null,g=null})},ee=()=>{f(!0),U(),t.innerHTML=`
      <div class="passage">
        <div class="passage-label">请朗读下面这段话（限时 ${ht} 秒）</div>
        <p>${mt}</p>
      </div>

      <div class="rec-stage small">
        <div class="rec-timer" id="rec-timer">00:00</div>
      </div>

      <button class="btn" id="rec-go" type="button">开始朗读</button>
      <button class="btn ghost" id="rec-stop" type="button" hidden>我读完了</button>
      <p class="err" id="rec-err" hidden></p>

      <div class="steps-hint">第 1 步 / 共 3 步</div>`,ve("#rec-go").onclick=async()=>{const m=ve("#rec-err");try{if(!navigator.mediaDevices?.getUserMedia){m.textContent="这个浏览器不支持麦克风，换 Edge 或 Chrome",m.hidden=!1;return}await R()}catch(L){const C=L instanceof DOMException?L.name:"";m.textContent=C==="NotAllowedError"?"你拒绝了麦克风权限：点地址栏左边的锁，把麦克风改成允许":"打不开麦克风",m.hidden=!1;return}ve("#rec-go").hidden=!0;const M=ve("#rec-stop");M.hidden=!1,M.onclick=()=>g?.(),k=await D(ht,L=>{const C=document.querySelector("#rec-timer");C&&(C.textContent=ft(L))}),!h&&Y(0)}},Y=m=>{f(!0),S(m),t.innerHTML=`
      <div class="passage">
        <div class="passage-label">第 ${m+1} 题（限时 ${Ve} 秒）</div>
        <p class="question">${vt[m]}</p>
      </div>

      <div class="rec-stage small">
        <div class="rec-timer" id="rec-timer">00:00</div>
      </div>

      <button class="btn" id="ans-go" type="button">开始回答</button>
      <button class="btn ghost" id="ans-stop" type="button" hidden>说完了</button>

      <div class="steps-hint">第 ${m+2} 步 / 共 3 步</div>`,ve("#ans-go").onclick=async()=>{ve("#ans-go").hidden=!0;const M=ve("#ans-stop");M.hidden=!1,M.onclick=()=>g?.();const L=await D(Ve,C=>{const b=document.querySelector("#rec-timer");b&&(b.textContent=ft(C))});h||(d.push(L),m+1<vt.length?Y(m+1):O())}},F=async()=>{const m=d.map(L=>L.text).filter(Boolean);if(!k&&m.length===0)return null;const M=await H.levelAssess({readingText:k?.text??"",answers:m});return M.ok?M.data:null},O=async()=>{f(!1),t.innerHTML=`
      <div class="analyzing">
        <div class="dots"><i></i><i></i><i></i></div>
        <p class="sub">正在分析你的朗读和回答……</p>
      </div>`;const[m]=await Promise.all([F(),new Promise(M=>setTimeout(M,1200))]);h||N(m)},ie=m=>{const M=gt(m);if(M.length<3)return null;const L=new Map;for(const E of M)L.set(E,(L.get(E)??0)+1);const C=gt(mt);let b=0;for(const E of C){const B=L.get(E)??0;B>0&&(b++,L.set(E,B-1))}return Math.round(b/C.length*100)},N=m=>{f(!1);const M=k??{seconds:0,text:"",words:0,pauses:0},L=ie(M.text),C=d.reduce((q,W)=>q+W.seconds,0),b=d.reduce((q,W)=>q+W.words,0),E=d.reduce((q,W)=>q+W.pauses,0),B=C/60,re=B>0?E/B:12,me=B>0?b/B:0,ce=(q,W,oe)=>Math.max(W,Math.min(oe,q)),J=Math.round(ce(100-re*8,20,95)),te=Math.round(ce(me/1.5,20,95)),G=d.filter(q=>q.seconds>=8).length,se=d.length===0?30:Math.round(30+G/d.length*70),l=Math.round(L===null?J*.4+te*.3+se*.3:L*.35+J*.25+te*.2+se*.2),u=l>=80?"B2":l>=55?"B1":"A2",I=m?.level??u,A=[],K=[...ds],le=[...us],ne=[...ps];let j="",de="";const Q=(q,W,oe="")=>`
      <div class="metric">
        <div class="metric-row"><span>${q}</span><b>${W===null?"—":W+oe}</b></div>
        <div class="metric-bar"><i style="width:${W??0}%"></i></div>
      </div>`,xe=()=>`
      <div class="qblock">
        <div class="q">① 休息时你最愿意点开什么？<span class="q-hint">可多选</span></div>
        <div class="opts" data-group="interest">
          ${[...K,"__other__"].map(q=>q==="__other__"?'<button class="opt other" type="button" data-other="interest">+ 其他</button>':`<button class="opt ${A.includes(q)?"on":""}" type="button">${q}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">② 走进一个全是陌生人的房间，你会？</div>
        <div class="opts" data-group="social">
          ${[...le,"__other__"].map(q=>q==="__other__"?'<button class="opt other" type="button" data-other="social">+ 其他</button>':`<button class="opt ${j===q?"on":""}" type="button">${q}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">③ 一次练习你想聊多久？</div>
        <div class="opts" data-group="rhythm">
          ${[...ne,"__other__"].map(q=>q==="__other__"?'<button class="opt other" type="button" data-other="rhythm">+ 其他</button>':`<button class="opt ${de===q?"on":""}" type="button">${q}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">④ 你认为你是……<span class="q-hint">可以不填</span></div>
        <input class="self-input" id="self-desc" maxlength="40" placeholder="比如：大三学生 / 程序员 / 话痨但怕生（可留空）" />
      </div>`,ke=()=>{t.innerHTML=`
        <div class="result-head">
          <div>
            <div class="sub">初步等级</div>
            <div class="grade"><b>${I}</b></div>
          </div>
          <div class="result-meta">
            <div>朗读 <b>${M.seconds}</b> 秒 · 停顿 <b>${M.pauses}</b> 次</div>
            <div>回答 <b>${G}</b> / ${d.length} 题达标（≥8 秒）</div>
            <div class="muted">评分来自：朗读准确度、停顿、语速、完成度</div>
          </div>
        </div>

        <div class="metrics">
          ${Q("朗读准确度",L,"%")}
          ${Q("流利度（停顿）",J)}
          ${Q("语速",te)}
          ${Q("完成度",se)}
          ${m?Q("语法（模型）",m.grammar):""}
          ${m?Q("词汇（模型）",m.vocabulary):""}
          ${m?Q("连贯（模型）",m.coherence):""}
        </div>

        <p class="ai-comment">${m?.comment?`📝 ${m.comment.replace(/[<>&]/g,W=>({"<":"&lt;",">":"&gt;","&":"&amp;"})[W]??W)}`:"这次没有拿到模型评分，上面是规则分（时长、停顿、语速、准确度）。"}</p>

        <div class="quiz" id="quiz">${xe()}</div>
        <p class="err" id="level-err" hidden></p>
        <button class="btn" id="level-done" type="button">完成，进入大厅</button>`,t.querySelectorAll(".opts").forEach(W=>{W.onclick=async oe=>{const p=oe.target,w=p.closest("[data-other]");if(w){const ue=w.dataset.other,pe=await ms("自己写一个标签","最多 12 个字",12);if(!pe)return;ue==="interest"?(K.includes(pe)||K.push(pe),A.includes(pe)||A.push(pe)):ue==="social"?(le.includes(pe)||le.push(pe),j=pe):(ne.includes(pe)||ne.push(pe),de=pe),ke();return}const $=p.closest(".opt");if(!$)return;const V=W.dataset.group,v=$.textContent?.trim()??"";if(V==="interest"){const ue=A.indexOf(v);ue>=0?A.splice(ue,1):A.push(v)}else V==="social"?j=j===v?"":v:de=de===v?"":v;ke()}});const q=t.querySelector("#self-desc");ve("#level-done").onclick=async()=>{const W=ve("#level-err");if(A.length===0||!j){W.textContent="第 ① 题至少选一个、第 ② 题选一个，我们才知道给你配谁",W.hidden=!1;return}const oe=await H.level({account:e.account,readingSeconds:M.seconds,readingAccuracy:L,readingWords:M.words,answers:d.map(p=>({seconds:p.seconds,words:p.words,pauses:p.pauses})),interests:A,social:j,rhythm:de,selfDesc:q?.value.trim()??"",assess:m?{level:m.level,comment:m.comment}:void 0});if(!oe.ok){W.textContent=oe.error,W.hidden=!1;return}Nt({level:oe.data.level,tags:oe.data.tags,assessed:1}),location.hash="#/app"}};ke()};ee(),window.addEventListener("hashchange",()=>{h=!0,g?.();try{Le?.stop()}catch{}T(),a?.getTracks().forEach(m=>m.stop()),a=null},{once:!0})}let Le=null;const ft=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,gt=e=>e.toLowerCase().replace(/[^a-z'\s]/g," ").split(/\s+/).filter(Boolean),X=e=>document.querySelector(e),fs="lm.ai.start";function It(){try{const e=sessionStorage.getItem(fs);if(e)return JSON.parse(e)}catch{}return{mode:"chill",topic:"最近一件让你开心的小事"}}function gs(){const e=he();return`<div class="ai-shell">
    <div class="ai-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${It().topic}</span>
        <button class="link-quit" id="ai-end" type="button">结束练习</button>
      </div>
    </div>

    <div class="ai-card card">
      <div class="ai-head">
        <b>AI 练习</b>
        <span class="muted" id="ai-status">正在连接…</span>
        <label class="ai-speak"><input type="checkbox" id="ai-tts" checked /> 朗读回复</label>
      </div>

      <div class="ai-stream" id="ai-stream"></div>

      <div class="ai-input" id="ai-hold-row">
        <button class="mic-hold" id="ai-mic" type="button">🎤 按住说话</button>
        <button class="link" id="ai-mode" type="button">改用打字</button>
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
  </div>`}function bs(){const e=he();if(!e){location.hash="#/login";return}const t=It(),s=X("#ai-stream"),o=X("#ai-text"),i=X("#ai-send"),a=X("#ai-err"),c=X("#ai-status"),g=X("#ai-tts"),h=X("#ai-mic"),k=X("#ai-hold-row"),d=X("#ai-text-row"),f=X("#ai-hint");let U="",S="AI 语伴",T=!1;const R=[];let D=null;const ee=()=>{try{const l=speechSynthesis.getVoices().filter(u=>u.lang.toLowerCase().startsWith("en"));D=l.find(u=>!/online|natural/i.test(u.name))??l[0]??null}catch{D=null}},Y=l=>{if(g.checked)try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(l);u.lang="en-US",u.rate=.92,D&&(u.voice=D),window.setTimeout(()=>{try{speechSynthesis.speak(u)}catch{}},20)}catch{}};ee();try{speechSynthesis.onvoiceschanged=ee;const l=new SpeechSynthesisUtterance(" ");l.volume=0,speechSynthesis.speak(l),window.setTimeout(()=>speechSynthesis.cancel(),30)}catch{}const F=(l,u)=>{const I=document.createElement("div");I.className=`ai-msg ${u?"self":""}`,I.innerHTML='<div class="ai-bub"></div>';const A=I.querySelector(".ai-bub");A.textContent=l,s.appendChild(I),s.scrollTop=s.scrollHeight,R.push(`${u?"我":S}：${l}`)},O=l=>{a.textContent=l,a.hidden=!1},ie=async()=>{const l=e.tags.find(I=>["破冰者","慢热型","倾听者"].includes(I))??"",u=await H.aiSession({account:e.account,topic:t.topic,mode:t.mode,social:l});if(!u.ok){c.textContent="启动失败",O(u.error);return}U=u.data.sessionId,S=u.data.persona,c.textContent=`AI 语伴：${S} · ${u.data.aiEnabled?"已连接（DeepSeek）":"本地规则版"}`,F(u.data.greeting,!1),Y(u.data.greeting)},N=async l=>{const u=l.trim();if(!u||!U||T||T)return;T=!0,a.hidden=!0,F(u,!0),c.textContent="对方正在思考…";const I=await H.aiChat({});if(T=!1,!I.ok){c.textContent=`AI 语伴：${S}`,O(I.error);return}c.textContent=`AI 语伴：${S}`,F(I.data.reply,!1),Y(I.data.reply)};i.onclick=()=>{const l=o.value;o.value="",N(l)},o.onkeydown=l=>{l.key==="Enter"&&i.click()};const m=window.SpeechRecognition??window.webkitSpeechRecognition;let M=null,L=!1,C="";const b=()=>{if(!(L||T)){if(!m){O("这个浏览器不支持语音识别，点「改用打字」");return}C="",L=!0,h.classList.add("rec"),h.textContent="🎤 松开结束",f.textContent="正在听……松开鼠标就发送";try{const l=new m;l.lang="en-US",l.continuous=!0,l.interimResults=!0,l.onresult=u=>{const I=u;for(let A=I.resultIndex;A<I.results.length;A++){const K=I.results[A];K.isFinal&&(C=`${C} ${K[0].transcript}`.trim())}},l.onerror=()=>{O("语音识别出错了，点「改用打字」继续")},l.onend=()=>{},l.start(),M=l}catch{L=!1,h.classList.remove("rec"),h.textContent="🎤 按住说话",O("打不开语音识别，点「改用打字」")}}},E=async()=>{if(!L)return;L=!1,h.classList.remove("rec"),h.textContent="🎤 按住说话",f.textContent="按住麦克风说话，松开自动发送；说错了松开后重来。";try{M?.stop()}catch{}M=null,await new Promise(u=>setTimeout(u,350));const l=C.trim();if(C="",!l){O("没听清，再说一次或点「改用打字」");return}await N(l)};h.addEventListener("pointerdown",l=>{l.preventDefault(),h.setPointerCapture?.(l.pointerId),b()}),h.addEventListener("pointerup",()=>{E()}),h.addEventListener("pointercancel",()=>{E()}),h.addEventListener("pointerleave",()=>{E()});let B=!1;window.addEventListener("keydown",l=>{l.code==="Space"&&!d.hidden&&l.target?.tagName!=="INPUT"&&(l.preventDefault(),B||(B=!0,b()))}),window.addEventListener("keyup",l=>{l.code==="Space"&&B&&(B=!1,E())});const re=X("#ai-mode"),me=l=>{d.hidden=!l,k.hidden=l,re.textContent=l?"改用语音":"改用打字",f.textContent=l?"打字模式：回车发送。点「改用语音」切回麦克风。":"按住麦克风说话，松开自动发送；说错了松开后重来。",l&&o.focus()};re.onclick=()=>me(d.hidden);const ce=X("#ai-review-mask"),J=X("#ai-review-box"),te=X("#ai-sum-meta"),G=X("#ai-review-tip");X("#ai-review-close").onclick=()=>{location.hash="#/app"};const se=(l,u)=>{J.innerHTML="<div><b>优点</b><span></span></div><div><b>改进</b><span></span></div>";const I=J.querySelectorAll("span");I[0].textContent=l,I[1].textContent=u};X("#ai-end").onclick=async()=>{if(!ce.hidden)return;if(!U){location.hash="#/app";return}const l=X("#ai-end");l.disabled=!0,c.textContent="正在生成评语…";const u=R.filter(A=>A.startsWith("我：")).length;te.textContent=`话题：${t.topic} · 你说 ${u} 句`,se("正在生成…","正在生成…");const I=await H.aiReview({topic:t.topic});I.ok?(se(I.data.strength,I.data.improvement),G.textContent="文字记录已保存，点右上角 × 返回大厅。"):(se("这次评语没生成出来。",I.error),G.textContent="点右上角 × 返回大厅。"),ce.hidden=!1,c.textContent="已结束",l.disabled=!1,R.length>0&&H.saveTranscript({account:e.account,mode:t.mode})},ie()}const x=e=>document.querySelector(e),ze=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function ys(e){try{speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="en-US",t.rate=.9,window.setTimeout(()=>{try{speechSynthesis.speak(t)}catch{}},20)}catch{}}const ws={new:"准备中",connecting:"正在连接…",connected:"已连接",disconnected:"连接中断",failed:"连接失败",closed:"已关闭"},ks={最近一件让你开心的小事:{words:["honestly","tiny","unexpected","make my day","cheer up"],phrases:["The smallest thing made my day.","Out of nowhere, something good happened.","It still makes me smile when I think about it."],questions:["What was the last small thing that made you happy?","Do small things matter more than big ones?"]},你最近在追的剧或游戏:{words:["episode","plot twist","hooked","character","recommend"],phrases:["I'm three episodes in and already hooked.","The plot is simple, but the acting carries it.","I'd recommend it if you like slow stories."],questions:["What are you watching or playing right now?","Would you recommend it to a beginner?"]},如果能立刻去一个地方:{words:["somewhere","beach","crowded","get away","someday"],phrases:["If I could teleport, I would be on a beach right now.","I prefer small towns to big cities.","I have been saving for that trip for months."],questions:["Where would you go tomorrow if you could?","Do you prefer cities or small towns?"]},你最近在学什么:{words:["practise","struggle with","get the hang of","progress","step by step"],phrases:["I've been learning it for about two months.","The hardest part is remembering new words.","I try to practise a little every day."],questions:["What are you learning these days?","What is the hardest part of it?"]},工作或学习里最烦的事:{words:["annoying","deadline","handle","figure out","give up"],phrases:["The most annoying thing is waiting for others.","I haven't figured out a good way to handle it.","I try not to give up, but sometimes I do."],questions:["What is the most annoying part of your week?","How do you usually deal with it?"]}};function St(e){return`<div class="room-top">
    <div class="brand"><span class="logo">L</span>LinguaMate</div>
    <div class="top-actions">${e}</div>
  </div>`}function $s(e){return`<div class="room-shell">
    ${St('<a class="pill-link" href="#/app">返回大厅</a>')}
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
  </div>`}function Is(e){const t=x("#wait-code");let s=!1,o;x("#wait-copy").onclick=()=>{navigator.clipboard?.writeText(e),x("#wait-copy").textContent="已复制"},x("#wait-cancel").onclick=()=>{s=!0,o&&window.clearInterval(o),H.roomLeave({clientId:be()}),location.hash="#/app"};const i=async()=>{if(s)return;const a=await H.roomState(e,be());if(!a.ok){t.textContent="房间已结束",x("#wait-cancel").textContent="返回大厅";return}a.data.room.guest&&(s=!0,o&&window.clearInterval(o),location.hash="#/room/"+e)};i(),o=window.setInterval(()=>{i()},1e3),Ze(()=>{s=!0,o&&window.clearInterval(o)})}function Ss(){return`<div class="room-shell">
    ${St('<a class="pill-link" href="#/app">返回大厅</a>')}
    <section class="card waiting">
      <h1>加入房间</h1>
      <p class="sub">输入对方给你的 6 位房间号</p>
      <label class="field">房间号
        <input id="join-code" maxlength="6" placeholder="例如 A1B2C3" autocomplete="off" />
      </label>
      <p class="err" id="join-err" hidden></p>
      <button class="btn" id="join-go" type="button">加入</button>
    </section>
  </div>`}function xs(){const e=he();if(!e){location.hash="#/login";return}const t=x("#join-code"),s=x("#join-err"),o=async()=>{const a=t.value.trim().toUpperCase();if(a.length!==6){s.textContent="房间号是 6 位",s.hidden=!1;return}const c=await H.roomJoin({account:e.account,clientId:be()});if(!c.ok){s.textContent=c.error,s.hidden=!1;return}i(c.data.room.topic||"最近一件让你开心的小事",()=>{location.hash="#/room/"+a})},i=(a,c)=>{const g=Xe(a),h=document.createElement("div");h.className="mask",h.innerHTML=`<div class="modal prep-modal">
      <h3>进房前先看一眼：${a}</h3>
      ${g?`<div class="prep-scroll">
              <div class="prep-line"><h5>背景</h5><p>${g.background}</p></div>
              <div class="prep-line"><h5>6 个词</h5><div class="words">${g.words.map(f=>`<button class="word" type="button" data-say="${f}">${f}</button>`).join("")}</div></div>
              <div class="prep-line"><h5>3 个句型</h5>${g.phrases.map(f=>`<div class="phrase" data-say="${f}"><span class="en">${f}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
              <div class="prep-line"><h5>可以问对方</h5>${g.questions.map(f=>`<div class="phrase" data-say="${f}"><span class="en">${f}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
            </div>
            <p class="prep-tip">点 🔊 听读音；再点同一个可以停止朗读。</p>`:'<p class="muted">这个话题还没有预习内容</p>'}
      <div class="prep-actions">
        <button class="btn ghost sm" id="jp-skip" type="button">跳过，直接进房</button>
        <button class="btn sm" id="jp-go" type="button">继续进房</button>
      </div>
    </div>`,document.body.appendChild(h);let k=null;h.querySelectorAll("[data-say]").forEach(f=>{f.onclick=U=>{if(U.stopPropagation(),k===f&&speechSynthesis.speaking){speechSynthesis.cancel(),k=null;return}k=f,ys(f.dataset.say??"")}});const d=()=>{h.remove(),c()};h.querySelector("#jp-skip").onclick=d,h.querySelector("#jp-go").onclick=d};x("#join-go").onclick=()=>{o()},t.onkeydown=a=>{a.key==="Enter"&&o()}}function Ts(e){return`<div class="room-shell">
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
        <div class="save-actions">
          <button class="btn ghost sm" id="save-no" type="button">不保存记录</button>
          <button class="btn sm" id="save-yes" type="button">保存记录并返回</button>
        </div>
      </div>
    </div>
  </div>`}function Ls(e){const t=he();if(!t){location.hash="#/login";return}const s=be();let o=0,i="chill",a,c=!0;const g=new URLSearchParams(location.search).get("fast")==="1",h=t.level??"B1",k=h==="A2"?2:h==="B1"?5:10,d=g?k*6:k*60,f=Math.round(d/2),U=x("#r-goal");U&&(U.textContent=`最低 ${ze(f)} · 目标 ${ze(d)}${g?" · 测试模式":""}`);const S=x("#r-link"),T=x("#r-live"),R=x("#r-mic"),D=x("#r-ear"),ee=x("#r-remote");ee.muted=!0;let Y=null,F=!1,O=!1;const ie=()=>{T.textContent=`麦克风${F?"已开启":"未开启"} · 听筒${O?"已开":"关闭"}${F?" · 转写由浏览器提供，需联网":""}`};ie();const N=x("#r-stream"),m=x("#r-rescue"),M=x("#r-rescue-text");let L="对方",C=Date.now(),b=!1;const E=["Honestly, the smallest thing made my day…","That reminds me of something that happened last week.","I can't remember the word, but it's like…","What about you? Has anything like that happened to you?"];let B=null;const re=()=>{try{const n=speechSynthesis.getVoices().filter(r=>r.lang.toLowerCase().startsWith("en"));B=n.find(r=>!/online|natural/i.test(r.name))??n[0]??null}catch{B=null}},me=n=>{try{speechSynthesis.paused&&speechSynthesis.resume(),speechSynthesis.cancel();const r=new SpeechSynthesisUtterance(n);r.lang="en-US",r.rate=.9,B&&(r.voice=B),window.setTimeout(()=>{try{speechSynthesis.speak(r)}catch{}},20)}catch{}},ce=()=>{try{re();const n=new SpeechSynthesisUtterance(" ");n.volume=0,n.rate=2,B&&(n.voice=B),speechSynthesis.speak(n),window.setTimeout(()=>{try{speechSynthesis.cancel()}catch{}},30)}catch{}};re(),ce();try{speechSynthesis.onvoiceschanged=()=>{re(),ce()}}catch{}document.addEventListener("pointerdown",ce,{once:!0});const J=()=>{C=Date.now(),b&&(b=!1,m.hidden=!0)},te=[],G=n=>n.replace(/[&<>"]/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[r]??r),se=(n,r,y="")=>{N.querySelector(".stream-empty")?.remove();const fe=document.createElement("div");fe.className=`msg ${r?"self":""}`;const ge=r?t?.account?.[0]??"我":L[0]??"对",Z=y?`<div class="bub"><b class="bub-text">${G(y)}</b><span class="tr">🎤 ${n} 秒</span></div>`:`<div class="bub voice">🎤 ${n} 秒<span class="tr">（没识别到文字）</span></div>`;fe.innerHTML=`<span class="m-ava" style="background:${r?"#ff6b4a":"#7c6cf6"}">${ge}</span>${Z}`,N.appendChild(fe),N.scrollTop=N.scrollHeight,y&&te.push(`${r?"我":L}：${y}`)},l=n=>{N.querySelector(".stream-empty")?.remove();const r=document.createElement("div");r.className="sys-row",r.textContent=n,N.appendChild(r),N.scrollTop=N.scrollHeight};let u=null;const I=n=>{if(!n){u?.remove(),u=null;return}N.querySelector(".stream-empty")?.remove(),u||(u=document.createElement("div"),u.className="msg self draft",u.innerHTML=`<span class="m-ava" style="background:#ff6b4a">${t?.account?.[0]??"我"}</span><div class="bub draft-bub"></div>`,N.appendChild(u));const r=u.querySelector(".draft-bub");r&&(r.textContent=n),N.scrollTop=N.scrollHeight},A=x("#r-banner");let K;const le=(n,r,y)=>{A.textContent=n,A.className=`rbanner ${r}`,A.hidden=!1,A.onclick=y??null,K&&window.clearTimeout(K),K=window.setTimeout(()=>{A.hidden=!0},r==="strong"?9e3:6e3)},ne=["最近一件让你开心的小事","你最近在追的剧或游戏","如果能立刻去一个地方","你最近在学什么","工作或学习里最烦的事"],j=x("#r-topic");let de=0,Q=[];const xe=x("#r-rescue-ideas"),ke=n=>{const r=Xe(n);if(r)return[r.questions[0],r.followUps[0],r.phrases[1]].filter(Boolean);const y=ks[n];return y?y.questions:[]},q=()=>{de=(de+1)%ne.length;const n=ne[de];j.textContent=n,l(`已切换到话题：${n}`),Q=[],H.signalSend({}),J()},W=()=>{const n=Date.now();Q=Q.filter(r=>n-r<6e4),Q.push(n),Q.length>=3&&(le("连着卡住几次了 · 点这里换个话题","hint",q),Q=[])},oe=window.setInterval(()=>{if(!o||b||Date.now()-C<8e3)return;b=!0,M.textContent=E[Math.floor(Math.random()*E.length)];const n=ke(j.textContent??"");xe.innerHTML=n.map(r=>`<li>${r}</li>`).join(""),m.hidden=!1,W()},1e3),p=window.SpeechRecognition??window.webkitSpeechRecognition;let w=null,$=!1,V="",v="";const ue=()=>{if(!(!p||w))try{const n=new p;n.lang="en-US",n.continuous=!0,n.interimResults=!0,n.onresult=r=>{const y=r;let fe="";for(let ge=y.resultIndex;ge<y.results.length;ge++){const Z=y.results[ge];Z.isFinal?V=`${V} ${Z[0].transcript}`.trim():fe+=Z[0].transcript}v=fe.trim(),I(v)},n.onerror=()=>{},n.onend=()=>{if($)try{n.start()}catch{}},n.start(),w=n,$=!0}catch{w=null}},pe=()=>{$=!1;try{w?.stop()}catch{}w=null,V="",v="",I("")};document.querySelectorAll("[data-say]").forEach(n=>{const r=()=>me(n.dataset.say??"");n.querySelector(".say")?.addEventListener("click",y=>{y.stopPropagation(),r()}),n.addEventListener("click",r)}),x("#r-rescue-say").onclick=()=>me(M.textContent??"");let $e=null,Se=null,Me,Te=!1,Qe=0,je=0;const Ct=n=>{try{$e=new AudioContext;const y=$e.createMediaStreamSource(n);Se=$e.createAnalyser(),Se.fftSize=512,y.connect(Se)}catch{return}const r=new Float32Array(Se.fftSize);Me=window.setInterval(()=>{if(!Se)return;Se.getFloatTimeDomainData(r);let y=0;for(let Z=0;Z<r.length;Z++)y+=r[Z]*r[Z];const fe=Math.sqrt(y/r.length),ge=Date.now();if(fe>.02)je=ge,J(),Te||(Te=!0,Qe=ge);else if(Te&&ge-je>600){Te=!1;const Z=je-Qe;if(Z>=700){const Ut=String(Math.max(1,Math.round(Z/1e3))),Dt=(V||v).trim();V="",v="",I(""),se(Ut,!0,Dt),H.signalSend({})}}},100)},Mt=()=>{Me&&window.clearInterval(Me),Me=void 0,Se=null,$e?.close().catch(()=>{}),$e=null,Te=!1};let _=null,Ie=null,Ue=!1,Ae=[],De=0;const et=()=>{const n=_?.connectionState??"new";S.textContent=`连接：${ws[n]??n}`},Be=()=>{_?.close(),_=null,Ie=null},tt=async()=>{if(_){for(const n of Ae)try{await _.addIceCandidate(n)}catch{}Ae=[]}},We=()=>{Be(),_=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]}),Ie=null,Ue=!1,Ae=[],_.ontrack=n=>{ee.srcObject=n.streams[0]??new MediaStream([n.track]),ee.muted=!O},_.onicecandidate=n=>{n.candidate&&H.signalSend({data:n.candidate.toJSON()})},_.onconnectionstatechange=et,et()};We();const Ee=async()=>{if(!_)return;const n=_.getTransceivers(),r=n.find(y=>y.mid!==null)??n[0];if(r&&(r.direction!=="sendrecv"&&(r.direction="sendrecv"),Ie=r.sender,Y)){const y=Y.getAudioTracks()[0];y&&await Ie.replaceTrack(y).catch(()=>{})}},At=async()=>{if(!_||Ue)return;Ue=!0,_.getTransceivers().length===0&&_.addTransceiver("audio",{direction:"sendrecv"}),await Ee();const n=await _.createOffer();await _.setLocalDescription(n),await Ee(),await H.signalSend({data:_.localDescription})},Et=async(n,r)=>{if(_){if(n==="offer"){await _.setRemoteDescription(r),await Ee(),await tt();const y=await _.createAnswer();await _.setLocalDescription(y),await H.signalSend({data:_.localDescription})}else if(n==="answer")await _.setRemoteDescription(r),await Ee(),await tt();else if(n==="ice")if(_.remoteDescription)try{await _.addIceCandidate(r)}catch{}else Ae.push(r);else if(n==="retry")We();else if(n==="bubble"){const y=r;se(String(y.seconds??1),!1,typeof y.text=="string"?y.text:""),J()}else if(n==="topic"){const y=r;y.name&&(j.textContent=y.name,l(`对方切换了话题：${y.name}`),J())}}};let st=!1,nt=!1;const Pe=n=>{nt||(nt=!0,x("#left-text").textContent=n,x("#left-mask").hidden=!1)},ot=async()=>{if(!c)return;const n=await H.roomState(e,s);if(!n.ok){Pe("房间已结束");return}const r=n.data.room,y=n.data.role==="host";if(i=r.mode==="stretch"?"stretch":"chill",r.topic&&j.textContent!==r.topic&&(j.textContent=r.topic),n.data.role==="none"){Pe("你已不在这个房间里");return}const fe=y?r.guest?.account:r.host.account;if(fe&&(L=fe),x("#r-peer").textContent=r.guest?`对方已进入：${fe??""}`:"等待对方进入…",r.guest&&(st=!0),y&&st&&!r.guest){Pe("对方已离开房间");return}r.startedAt&&!o&&(o=r.startedAt,a=window.setInterval(qt,1e3)),y&&r.guest&&await At();const ge=await H.signalPoll(e,De);if(ge.ok)for(const Z of ge.data.messages)De=Math.max(De,Z.seq),Z.from!==s&&await Et(Z.kind,Z.data)};let at=!1,it=!1;const qt=()=>{if(!o)return;const n=Math.floor((Date.now()-o)/1e3);x("#r-clock").textContent=ze(n),x("#r-bar").style.width=`${Math.min(100,n/d*100)}%`,!at&&n>=f&&(at=!0,le("已聊满最低时间，保持住","soft")),!it&&n>=d&&(it=!0,le(`${k} 分钟达成，这次练得很扎实 🎉`,"strong"),l(`🎉 达到目标时间：${k} 分钟`))},_e=async()=>{Mt(),pe(),Y?.getTracks().forEach(n=>n.stop()),Y=null,F=!1,Ie&&await Ie.replaceTrack(null).catch(()=>{}),R.textContent="麦克风",ie()};R.onclick=async()=>{if(F){await _e();return}try{if(!navigator.mediaDevices?.getUserMedia){T.textContent="这个浏览器不支持麦克风";return}Y=await navigator.mediaDevices.getUserMedia({audio:!0});const n=Y.getAudioTracks()[0];Ie&&await Ie.replaceTrack(n),Ct(Y),ue(),F=!0,R.textContent="关闭麦克风",ie()}catch(n){const r=n instanceof DOMException?n.name:"";T.textContent=r==="NotAllowedError"?"你拒绝了麦克风权限：点地址栏左边的锁，把麦克风改成允许":r==="NotFoundError"?"没检测到麦克风设备":"开启麦克风失败，看控制台报错"}},D.onclick=()=>{O=!O,ee.muted=!O,D.textContent=O?"听筒已开":"听筒",ie()},x("#r-retry").onclick=()=>{We(),H.signalSend({})},x("#r-switch").onclick=()=>q();const Oe=x("#save-mask"),Ht=x("#sum-meta"),qe=x("#sum-comment"),Rt=async()=>{a&&window.clearInterval(a),window.clearInterval(oe);const n=Math.max(1,Math.round((Date.now()-o)/6e4)),r=i==="stretch"?"挑战进阶":"轻松闲聊";if(Ht.textContent=`已练 ${n} 分钟 · ${r} · 话题：${j.textContent??""}`,Oe.hidden=!1,te.length===0){qe.textContent="这次没有识别到文字，评语略过。";return}qe.textContent="正在生成评语…";const y=await H.aiReview({topic:j.textContent??""});y.ok?qe.innerHTML=`<span class="rv"><b>优点</b>${G(y.data.strength)}</span><span class="rv"><b>改进</b>${G(y.data.improvement)}</span>`:qe.textContent=`评语生成失败：${y.error}`},Ne=n=>{n&&te.length>0&&H.saveTranscript({account:t.account}),c=!1,_e(),Be(),a&&window.clearInterval(a),window.clearInterval(oe),H.roomLeave({}),location.hash="#/app"},rt=()=>{if(o){Rt();return}Ne(!1)};x("#save-yes").onclick=()=>{Oe.hidden=!0,Ne(!0)},x("#save-no").onclick=()=>{Oe.hidden=!0,Ne(!1)},x("#r-copy").onclick=()=>{navigator.clipboard?.writeText(e),x("#r-copy").textContent="已复制"},x("#r-end").onclick=rt,x("#left-go").onclick=rt,ot();const jt=window.setInterval(()=>{ot()},800);Ze(()=>{c=!1,_e(),Be(),a&&window.clearInterval(a),window.clearInterval(jt),window.clearInterval(oe)})}const Cs=document.querySelector("#app"),bt="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let Re="";function xt(){Re=Array.from({length:4},()=>bt[Math.floor(Math.random()*bt.length)]).join("")}const ae=e=>document.querySelector(e);function we(e,t){t?(e.textContent=t,e.hidden=!1):(e.textContent="",e.hidden=!0)}function Ms(){return`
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
  </div>`}function As(){return`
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
            <button class="code" type="button" id="r-refresh" title="点一下换一个">${Re}</button>
          </div>
        </label>
        <p class="err" id="r-err" hidden></p>
        <button class="btn" type="submit">注册并登录</button>
        <div class="row"><a class="link" href="#/login">已有账号，去登录</a></div>
      </form>
    </div>
  </div>`}function Es(){const e=ae("#login-form"),t=ae("#l-err");e.addEventListener("submit",async s=>{s.preventDefault();const o=e.querySelector('button[type="submit"]'),i=ae("#l-account").value.trim(),a=ae("#l-pass").value;if(!i||!a)return we(t,"请输入账号和密码");o.disabled=!0;const c=await zt(i,a);if(o.disabled=!1,!c.ok)return we(t,c.msg);Tt()}),ae("#l-forgot").addEventListener("click",()=>{ae("#l-note").hidden=!1})}function qs(){const e=ae("#reg-form"),t=ae("#r-err");ae("#r-refresh").addEventListener("click",()=>{xt(),ae("#r-refresh").textContent=Re}),e.addEventListener("submit",async s=>{s.preventDefault();const o=e.querySelector('button[type="submit"]'),i=ae("#r-account").value.trim(),a=ae("#r-pass").value,c=ae("#r-pass2").value,g=ae("#r-phone").value.trim(),h=ae("#r-email").value.trim(),k=ae("#r-code").value.trim();if(!/^[A-Za-z0-9_]{2,20}$/.test(i))return we(t,"账号要 2–20 位字母、数字或下划线");if(a.length<6)return we(t,"密码至少 6 位");if(a!==c)return we(t,"两次输入的密码不一致");if(!/^1[3-9]\d{9}$/.test(g))return we(t,"手机号格式不对");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(h))return we(t,"邮箱格式不对");if(k.toUpperCase()!==Re)return we(t,"验证码不对");o.disabled=!0;const d=await Vt({account:i,password:a});if(o.disabled=!1,!d.ok)return we(t,d.msg);Tt()})}function ye(e,t){Ft(),Cs.innerHTML=e,t()}function Tt(){const e=he();location.hash=e&&!e.assessed?"#/level":"#/app"}function Lt(){const e=location.hash.replace(/^#\/?/,""),[t="login",s=""]=e.split("/");if(t==="register"){xt(),ye(As(),qs);return}if((t==="app"||t==="me"||t==="level"||t==="ai"||t==="wait"||t==="join"||t==="room")&&!he()){location.hash="#/login";return}if(t==="ai"){ye(gs(),bs);return}if(t==="level"){ye(hs(),vs);return}if(t==="app"){const i=he();if(i&&!i.assessed){location.hash="#/level";return}ye(es(),ts);return}if(t==="me"){ye(cs(),ls);return}if(t==="wait"&&s){ye($s(s),()=>Is(s));return}if(t==="join"){ye(Ss(),xs);return}if(t==="room"&&s){ye(Ts(s),()=>Ls(s));return}ye(Ms(),Es)}window.addEventListener("hashchange",Lt);Lt();{const e=document.createElement("div");e.className="demo-banner",e.textContent="静态演示版 · 演示账号 demo / 123456 · 房间与语音需在本地运行完整版",document.body.prepend(e),document.body.classList.add("has-demo-banner")}
