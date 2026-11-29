(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const d of a.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&o(d)}).observe(document,{childList:!0,subtree:!0});function s(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(i){if(i.ep)return;i.ep=!0;const a=s(i);fetch(i.href,a)}})();const He=[{account:"demo",password:"123456",level:"B1",tags:["电影迷","慢热型"],assessed:1,levelComment:"表达连贯、语法基本准确；建议多补充细节，并注意过去时的动词形式。",selfDesc:"大三学生，想练口语但容易紧张"},{account:"test",password:"123456",level:"B2",tags:["科技控","破冰者"],assessed:1}],tt=[{name:"Mia",level:"B1",color:"#7c6cf6",tags:["电影迷","倾听者"]},{name:"Leo",level:"B1",color:"#12b3a6",tags:["科技控","破冰者"]},{name:"Sara",level:"B2",color:"#ff6b4a",tags:["社会派","深聊派"]},{name:"Ken",level:"A2",color:"#f0a91b",tags:["旅行党","慢热型"]},{name:"Ivy",level:"B1",color:"#0ea5e9",tags:["电影迷","深聊派"]},{name:"Noah",level:"B2",color:"#8b5cf6",tags:["科技控","短平快"]},{name:"Zoe",level:"A2",color:"#ef4444",tags:["旅行党","破冰者"]},{name:"Tom",level:"B2",color:"#14b8a6",tags:["社会派","倾听者"]},{name:"Lily",level:"B1",color:"#d946ef",tags:["读书人","慢热型"]},{name:"Owen",level:"A2",color:"#64748b",tags:["游戏党","倾听者"]},{name:"Emma",level:"B1",color:"#f59e0b",tags:["美食家","破冰者"]},{name:"Ryan",level:"B2",color:"#3b82f6",tags:["音乐虫","深聊派"]}],Rt=864e5;function kt(e){const t=[];for(let s=0;s<20;s++){const o=tt[s%tt.length],i=4+s*3%11;t.push({partner:o.name,minutes:i,at:Date.now()-s*Rt-36e5,mode:s%3===0?"stretch":"chill",tags:o.tags})}return e==="demo"?t:t.slice(0,4)}const st=new Map([["demo",kt("demo")],["test",kt("test")]]),nt=new Map([["demo",[{source:"room",topic:"最近一次旅行",strength:"能用具体细节支撑观点，表达自然。",improvement:"多用连接词把句子串起来，减少短句堆叠。",at:Date.now()-864e5}]]]),ns=new Set(["破冰者","慢热型","倾听者","深聊派"]);function os(e){const t=He.find(u=>u.account===e);if(!t)return{ok:!1,error:"账号不存在"};const s=st.get(e)??[],o=new Map;for(const u of s)for(const y of u.tags)ns.has(y)||o.set(y,(o.get(y)??0)+u.minutes);const i=[...o.entries()].map(([u,y])=>({tag:u,minutes:y})).sort((u,y)=>y.minutes-u.minutes),a=s.reduce((u,y)=>u+y.minutes,0),d=s.reduce((u,y)=>Math.max(u,y.minutes),0),k=new Set(s.map(u=>u.partner)).size,m=[...new Set(s.map(u=>new Date(u.at).toISOString().slice(0,10)))].sort().reverse();let q=m.length?1:0;for(let u=1;u<m.length;u++){const y=new Date(`${m[u-1]}T00:00:00Z`).getTime(),P=new Date(`${m[u]}T00:00:00Z`).getTime();if(y-P===Rt)q++;else break}return{ok:!0,data:{user:{account:t.account,level:t.level,tags:t.tags,levelComment:t.levelComment??"",selfDesc:t.selfDesc??""},stats:{totalMinutes:a,sessions:s.length},lastReview:(nt.get(t.account)??[]).sort((u,y)=>y.at-u.at)[0]??null,recent:s.slice(0,20),topics:i,badges:[{id:"first",title:"第一次开口",unlocked:s.length>=1},{id:"streak5",title:"连续 5 天",unlocked:q>=5},{id:"ten",title:"10 分钟不冷场",unlocked:d>=10},{id:"stretch",title:"完成进阶挑战",unlocked:s.some(u=>u.mode==="stretch")},{id:"min300",title:"累计 300 分钟",unlocked:a>=300},{id:"friends3",title:"交到 3 个语伴",unlocked:k>=3},{id:"b2",title:"等级升到 B2",unlocked:t.level==="B2"},{id:"review20",title:"回看 20 次",unlocked:!1}]}}}const $t={A2:1,B1:2,B2:3},as=4;function is(e,t,s){return tt.map(o=>({name:o.name,level:o.level,color:o.color,tags:o.tags,shared:o.tags.filter(i=>t.includes(i)),diff:o.tags.filter(i=>!t.includes(i)),online:!1})).filter(o=>e==="chill"?o.shared.length>0:o.diff.length===o.tags.length||($t[o.level]??0)>($t[s]??0))}async function cs(e,t){const[s,o=""]=e.split("?"),i=new URLSearchParams(o),a=t??{};if(s==="/login"){const d=String(a.account??""),k=String(a.password??""),m=He.find(q=>q.account===d);return!m||m.password!==k?{ok:!1,error:"账号或密码错误（演示账号 demo / 123456）"}:{ok:!0,data:{ok:!0,user:{account:m.account,level:m.level,tags:m.tags,assessed:m.assessed}}}}if(s==="/level/assess")return{ok:!1,error:"静态演示模式：模型评分需要本地服务器"};if(s==="/level"){const d=String(a.account??""),k=He.find(l=>l.account===d);if(!k)return{ok:!1,error:"账号不存在"};const m=(l,p,M)=>Math.max(p,Math.min(M,l)),q=l=>typeof l=="number"&&Number.isFinite(l)?l:0,u=typeof a.readingAccuracy=="number"?Math.round(m(a.readingAccuracy,0,100)):null,P=(Array.isArray(a.answers)?a.answers:[]).slice(0,4).map(l=>{const p=l??{};return{seconds:q(p.seconds),words:q(p.words),pauses:q(p.pauses)}}),L=P.reduce((l,p)=>l+p.seconds,0),E=P.reduce((l,p)=>l+p.words,0),B=P.reduce((l,p)=>l+p.pauses,0),O=L/60,J=O>0?B/O:12,W=O>0?E/O:0,N=Math.round(m(100-J*8,20,95)),F=Math.round(m(W/1.5,20,95)),ee=P.filter(l=>l.seconds>=8).length,z=P.length===0?30:Math.round(30+ee/P.length*70),f=Math.round(u===null?N*.4+F*.3+z*.3:u*.35+N*.25+F*.2+z*.2),T=f>=80?"B2":f>=55?"B1":"A2",R=[...Array.isArray(a.interests)?a.interests.filter(l=>typeof l=="string"&&l.length>0):[],a.social,a.rhythm].filter(l=>typeof l=="string"&&l.length>0);k.level=T,k.tags=R;const v=a.assess;if(typeof v?.comment=="string"){k.levelComment=v.comment;const l=nt.get(d)??[];l.push({source:"level",topic:"初始定级",strength:"",improvement:v.comment,at:Date.now()}),nt.set(d,l)}return k.selfDesc=String(a.selfDesc??""),k.assessed=1,{ok:!0,data:{ok:!0,level:T,tags:R,scores:{accuracy:u,fluency:N,rate:F,completion:z,overall:f}}}}if(s==="/register"){const d=String(a.account??"");if(He.some(m=>m.account===d))return{ok:!1,error:"该账号已被注册（演示模式只存在浏览器里）"};const k={account:d,password:String(a.password??""),level:"B1",tags:[],assessed:0};return He.push(k),st.set(d,[]),{ok:!0,data:{ok:!0,user:{account:d,level:k.level,tags:k.tags,assessed:0}}}}if(s==="/partners"){const d=i.get("mode")??"chill",k=(i.get("tags")??"").split(",").filter(Boolean),m=i.get("level")??"B1",q=Number(i.get("offset")??0)||0,u=is(d,k,m),y=u.length?q%u.length:0;return{ok:!0,data:{ok:!0,partners:[...u.slice(y),...u.slice(0,y)].slice(0,as),total:u.length,realCount:0}}}if(s==="/profile")return os(i.get("account")??"");if(s==="/practices"&&t===void 0){const d=i.get("account")??"";return{ok:!0,data:{ok:!0,practices:st.get(d)??[]}}}return s==="/feed"||s.startsWith("/posts")?{ok:!1,error:"静态演示模式：广场需要本地服务器"}:s.startsWith("/friends")||s.startsWith("/users")||s==="/peer-review"?{ok:!1,error:"静态演示模式：好友和互评需要本地服务器"}:s==="/messages"?{ok:!1,error:"静态演示模式：私信需要本地服务器"}:s.startsWith("/ai")?{ok:!1,error:"静态演示模式：AI 练习需要本地服务器（和 API key）"}:{ok:!1,error:"静态演示模式：这个功能需要本地服务器（房间、语音、匹配队列）"}}async function D(e,t){return cs(e,t)}const I={register:e=>D("/register",e),login:e=>D("/login",e),levelAssess:e=>D("/level/assess",e),level:e=>D("/level",e),partners:(e,t,s,o,i=0,a="")=>D(`/partners?mode=${encodeURIComponent(t)}&tags=${encodeURIComponent(s.join(","))}&level=${encodeURIComponent(o)}&offset=${i}&account=${encodeURIComponent(e)}&topic=${encodeURIComponent(a)}`),practices:e=>D(`/practices?account=${encodeURIComponent(e)}`),addPractice:e=>D("/practices",e),profile:e=>D(`/profile?account=${encodeURIComponent(e)}`),roomInvite:e=>D("/room/invite",e),roomJoin:e=>D("/room/join",e),roomState:(e,t)=>D(`/room/state?roomId=${encodeURIComponent(e)}&clientId=${encodeURIComponent(t)}`),roomLeave:e=>D("/room/leave",e),queueJoin:e=>D("/queue",e),queueLeave:e=>D("/queue/leave",e),presence:e=>D("/presence",e),inviteSend:e=>D("/invite",e),invites:e=>D(`/invites?account=${encodeURIComponent(e)}`),inviteRespond:e=>D("/invite/respond",e),roomCreate:e=>D("/room/create",e),saveTranscript:e=>D("/transcript",e),aiStatus:()=>D("/ai/status"),aiSession:e=>D("/ai/session",e),aiChat:e=>D("/ai/chat",e),aiReview:e=>D("/ai/review",e),friends:e=>D(`/friends?account=${encodeURIComponent(e)}`),friendRequest:e=>D("/friends/request",e),friendRespond:e=>D("/friends/respond",e),friendRemove:e=>D("/friends/remove",e),friendSearch:(e,t)=>D(`/friends/search?q=${encodeURIComponent(e)}&account=${encodeURIComponent(t)}`),userView:(e,t)=>D(`/users/view?account=${encodeURIComponent(e)}&viewer=${encodeURIComponent(t)}`),peerReview:e=>D("/peer-review",e),peerLatest:(e,t)=>D(`/peer-review/latest?to=${encodeURIComponent(e)}&from=${encodeURIComponent(t)}`),messages:(e,t)=>D(`/messages?account=${encodeURIComponent(e)}&with=${encodeURIComponent(t)}`),sendMessage:e=>D("/messages",e),feed:(e,t={})=>D(`/feed?account=${encodeURIComponent(e)}&topic=${encodeURIComponent(t.topic??"")}&friends=${t.friends?"1":"0"}&offset=${t.offset??0}`),createPost:e=>D("/posts",e),likePost:(e,t)=>D("/posts/like",{account:t}),deletePost:(e,t)=>D("/posts/delete",{account:t}),signalSend:e=>D("/signal",e),signalPoll:(e,t)=>D(`/signal?roomId=${encodeURIComponent(e)}&since=${t}`)},at="linguamate.session";function re(){const e=localStorage.getItem(at);if(!e)return null;try{return JSON.parse(e)}catch{return null}}function it(e){localStorage.setItem(at,JSON.stringify(e))}function rs(e){const t=re();if(!t)return null;const s={...t,...e};return it(s),s}function Ht(){localStorage.removeItem(at)}async function ls(e){const t=await I.register(e);return t.ok?(it(t.data.user),{ok:!0}):{ok:!1,msg:t.error}}async function ds(e,t){const s=await I.login({account:e,password:t});return s.ok?(it(s.data.user),{ok:!0}):{ok:!1,msg:s.error}}const It="lm.client";function ke(){let e=sessionStorage.getItem(It);return e||(e=crypto.randomUUID(),sessionStorage.setItem(It,e)),e}let ot=[];function Oe(e){ot.push(e)}function us(){for(const e of ot)try{e()}catch{}ot=[]}const jt={最近一次旅行:{title:"最近一次旅行",words:["trip","scenery","crowded","get away","book a ticket","local food"],phrases:["I went to … for a few days.","The thing I remember most is …","I'd go back tomorrow if I could."],questions:["Where did you go and who did you go with?","Was there anything you would do differently?"],sample:"Last spring I went to a small town near the mountains with two friends. We stayed for three days and mostly walked around. The thing I remember most is the morning market — it was noisy but the food was amazing. I would go back, but next time I would go on a weekday.",tips:["trip 的 /tr/ 不要读成「吹」","scenery 重音在第一个音节"],background:"小城/小镇话题在英国口语里很常见，说具体细节比说形容词更容易听懂。",followUps:["Would you go again?","Do you prefer cities or small towns?"]},你最近在追的剧:{title:"你最近在追的剧",words:["episode","plot","character","hooked","recommend","binge-watch"],phrases:["I'm three episodes in and already hooked.","The plot is simple, but the acting carries it.","No spoilers, I promise."],questions:["What are you watching right now?","Would you recommend it to a beginner?"],sample:"I'm watching a crime series at the moment. I'm only three episodes in, but I'm already hooked. The plot is not very original, but the main character is really well written. I'd recommend it if you like slow stories.",tips:["character 的 ch 读 /k/","hooked 结尾的 /t/ 要轻"],background:"聊剧最容易冷场在「剧名」——准备一句剧情概括比记住剧名更有用。",followUps:["Who is your favourite character?","Do you watch with subtitles?"]},一个让你开心的周末:{title:"一个让你开心的周末",words:["weekend","sleep in","hang out","unexpected","make my day","chill"],phrases:["I slept in and then …","Out of nowhere, …","It still makes me smile."],questions:["What did you do last weekend?","What makes a weekend good for you?"],sample:"Last weekend I did almost nothing, and that was the point. I slept in, made a late breakfast, and then walked to a park nearby. Out of nowhere, I met a friend I had not seen for months. We just sat and talked for two hours.",tips:["slept 的 /pt/ 连读要轻","weekend 重音在第一音节"],background:"「什么都不做」也是好答案，比硬编行程更自然。",followUps:["Do you prefer busy or quiet weekends?","What did you do on Sunday?"]},你最拿手的一道菜:{title:"你最拿手的一道菜",words:["recipe","ingredient","stir-fry","season","boil","taste"],phrases:["It only takes about ten minutes.","The key is to …","I learned it from …"],questions:["What can you cook well?","How did you learn to make it?"],sample:"The one thing I can cook well is tomato and egg noodles. It only takes about ten minutes. The key is to stir-fry the egg first, then take it out before you cook the tomato. I learned it from my mother, and I still make it the same way.",tips:["ingredient 重音在第二个音节","recipe 读 /ˈresəpi/，不是「瑞赛普」"],background:"讲菜谱时用 first / then / after that，比背单词更像「会说」。",followUps:["Is it easy for a beginner?","What food do you miss from home?"]},通勤路上你做什么:{title:"通勤路上你做什么",words:["commute","subway","traffic","podcast","on the way","rush hour"],phrases:["It takes me about … minutes.","I usually listen to …","The worst part is …"],questions:["How do you get to work or school?","What do you do on the way?"],sample:"I take the subway, and it takes about forty minutes. On the way I usually listen to a podcast or review vocabulary. The worst part is rush hour — sometimes I have to wait for two or three trains.",tips:["commute 重音在第二个音节","usually 读 /ˈjuːʒuəli/，别读成「优苏里」"],background:"通勤是雅思 part 1 高频题，说清楚「多久 + 干什么 + 最烦哪一段」就够。",followUps:["Would you rather drive?","What do you do when the train is late?"]},"手机里最常用的三个 App":{title:"手机里最常用的三个 App",words:["app","notification","screen time","useful","annoying","delete"],phrases:["I use it mostly for …","I should probably spend less time on …","It's useful but distracting."],questions:["Which apps do you use the most?","Is there one you would like to use less?"],sample:"The three apps I use most are a chat app, a map app and a video app. I use the map app mostly for commuting, and the video app when I am too tired to read. Honestly, I should spend less time on the video app. It is useful but distracting.",tips:["apps 的复数 /s/ 要出来","distracting 重音在第二个音节"],background:"这类题好答，因为例子是你自己的日常，词汇不够也能说清楚。",followUps:["Which one could you live without?","Do you turn off notifications?"]},你最近在学什么:{title:"你最近在学什么",words:["practise","struggle with","get the hang of","progress","step by step","routine"],phrases:["I've been learning it for about two months.","The hardest part is …","I try to practise a little every day."],questions:["What are you learning these days?","What is the hardest part of it?"],sample:"I've been learning English speaking for about two months. The hardest part is not grammar — it is speaking without planning first. I try to practise ten minutes every day, and I record myself once a week to hear the difference.",tips:["practise 重音在第一个音节","months 结尾的 /θs/ 别省略"],background:"「在学什么」几乎必被追问「难在哪」，先想好一句「难在哪」。",followUps:["How do you practise?","What would you like to learn next?"]},工作或学习里最烦的事:{title:"工作或学习里最烦的事",words:["deadline","handle","figure out","delay","pressure","give up"],phrases:["The most annoying thing is …","I haven't figured out how to …","I try not to give up."],questions:["What is the most annoying part of your week?","How do you usually deal with it?"],sample:"The most annoying thing for me is waiting for other people to finish their part. I cannot start until they do, so everything gets pushed back. I have not figured out a good way to handle it yet. Usually I just make a list and do what I can.",tips:["figured 的 /g/ 不要吞掉","pressure 读 /ˈpreʃə/"],background:"抱怨类话题最容易说成抱怨，加一句「我怎么处理」会显得成熟。",followUps:["Does it affect your sleep?","What would you change about it?"]},一张你舍不得删的照片:{title:"一张你舍不得删的照片",words:["photo","memory","blurry","take a picture","look back","moment"],phrases:["It's not even a good photo — it's blurry.","Whenever I look at it, I remember …","I keep it because …"],questions:["What is one photo you would never delete?","Why does it matter to you?"],sample:"It's a photo of my grandparents' kitchen, and it is honestly blurry. I took it by accident one summer. Whenever I look at it, I remember the noise and the smell of that kitchen. I keep it because nobody cooks there anymore.",tips:["photo 的 /f/ 用上牙轻碰下唇","blurry 重音在第一音节"],background:"讲照片=讲一个小故事，用「时间 + 谁 + 为什么留着」三段就够。",followUps:["Do you print photos?","Do you take many photos?"]},如果明天放假一天:{title:"如果明天放假一天",words:["day off","plan","spontaneous","somewhere","relax","waste"],phrases:["If I had a day off tomorrow, I would …","I'd probably end up …","I would not plan anything."],questions:["What would you do with a free day?","Would you plan it or just go?"],sample:"If I had a day off tomorrow, I would not plan anything. I would probably sleep in, then take a train somewhere near the city and walk around. I would end up in a small restaurant and waste the whole afternoon there.",tips:["would 的 /d/ 轻轻带出即可","I'd 读成一个音节"],background:"虚拟语气（would）用错也不影响交流，敢用就比不用强。",followUps:["Would you go alone or with someone?","What would you avoid doing?"]}},ps=["最近一次旅行","你最近在追的剧","你最拿手的一道菜","通勤路上你做什么","如果明天放假一天"],hs={电影迷:["你最近在追的剧","一张你舍不得删的照片"],科技控:["手机里最常用的三个 App","你最近在学什么"],旅行党:["最近一次旅行","如果明天放假一天"],社会派:["工作或学习里最烦的事","通勤路上你做什么"],摄影:["一张你舍不得删的照片","最近一次旅行"],健身:["你最拿手的一道菜","通勤路上你做什么"],宠物:["一张你舍不得删的照片","一个让你开心的周末"],动漫:["你最近在追的剧","一张你舍不得删的照片"],咖啡:["你最拿手的一道菜","通勤路上你做什么"],露营:["最近一次旅行","如果明天放假一天"],音乐虫:["你最近在追的剧","一张你舍不得删的照片"],美食家:["你最拿手的一道菜","最近一次旅行"],游戏党:["你最近在追的剧","手机里最常用的三个 App"],读书人:["你最近在学什么","一张你舍不得删的照片"]},ms=["工作或学习里最烦的事","你最近在学什么"];function vs(e){const t=[];for(const s of e)for(const o of hs[s]??[])t.includes(o)||t.push(o);for(const s of ms)t.includes(s)||t.push(s);return t.slice(0,4)}function ct(e){return jt[e]??null}const fs=[],Be=[{title:"最近一件让你开心的小事",en:"A small thing that made your day",tips:[{en:"Honestly, the smallest thing made my day yesterday.",cn:"说真的，昨天一件极小的事让我开心了一整天。"},{en:"It's nothing special, but it still makes me smile.",cn:"没什么特别的，但想起来还是会笑。"},{en:"I guess small things hit harder than big ones.",cn:"我觉得小事反而比大事更打动人。"},{en:"I almost missed it, but then I noticed and felt great.",cn:"我差点错过，但注意到之后心情特别好。"}]},{title:"你最近在追的剧或游戏",en:"What you are binge-watching lately",tips:[{en:"I'm three episodes in and already hooked.",cn:"我才看了三集就已经上头了。"},{en:"The plot is simple, but the acting carries it.",cn:"剧情一般，但演技撑住了。"},{en:"I'd recommend it if you like slow stories.",cn:"如果你喜欢慢节奏的故事，我推荐。"},{en:"No spoilers, I promise.",cn:"放心，我不剧透。"}]},{title:"如果能立刻去一个地方",en:"One place you would go tomorrow",tips:[{en:"If I could teleport, I would be on a beach right now.",cn:"要是能瞬移，我现在就在海滩上了。"},{en:"I have been saving a trip for months.",cn:"我为一个旅行攒了好几个月的钱。"},{en:"I prefer small towns to big cities.",cn:"比起大城市，我更喜欢小镇。"},{en:"The food is honestly half the reason.",cn:"说真的，吃占了一半的理由。"}]}],Q=e=>document.querySelector(e),bs={chill:"轻松闲聊",stretch:"挑战进阶"};function Dt(e){return`
    <div class="topic-head">
      <span class="badge">今日推荐话题</span>
      <h2>${e.title}</h2>
      <p class="sub">${e.en}</p>
    </div>
    <ul class="tips">
      ${e.tips.map(t=>`<li><b>${t.en}</b><span>${t.cn}</span></li>`).join("")}
    </ul>`}function gs(){const e=re();return`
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
          <div id="topic-box">${Dt(Be[0])}</div>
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
  </div>`}function ys(){const e=re(),t=e?.tags??fs,s=e?.level??"B1";let o="";const i=g=>{try{speechSynthesis.cancel();const H=new SpeechSynthesisUtterance(g);H.lang="en-US",H.rate=.9,window.setTimeout(()=>{try{speechSynthesis.speak(H)}catch{}},20)}catch{}},a=Q("#stage"),d=Q("#stage-head"),k=Q("#modes"),m=Q("#search-area"),q=Q("#results"),u=Q("#topic-box"),y=Q("#invite-mask"),P=Q("#invite-list");let L=null,E=0,B,O,J=0,W=0,N=0,F=0;const ee=()=>{B!==void 0&&(window.clearInterval(B),B=void 0)},z=()=>{u.innerHTML=Dt(Be[J])},f=()=>{if(!L){m.innerHTML="";return}m.innerHTML=`
      <div class="bar">
        <span class="search-dot"></span>
        <b>正在找「${bs[L]}」的语伴…</b>
        <span class="muted">已等待 <span id="wait">${E}</span> 秒</span>
        <button class="btn ghost sm" type="button" id="cancel">取消匹配</button>
      </div>
      <p class="ai-hint" id="ai-hint" ${E<15?"hidden":""}>
        还没找到合适的？<button class="link" type="button" id="ai">换 AI 练习 →</button>
      </p>`,Q("#cancel").onclick=l,Q("#ai").onclick=()=>{ee(),I.queueLeave({clientId:ke()}),sessionStorage.setItem("lm.ai.start",JSON.stringify({mode:L??"chill",topic:o})),location.hash="#/ai"}},T=g=>{if(g.length===0){q.innerHTML='<div class="empty-box">这个模式里现在没有人，等一会儿再试</div>';return}const H=g.length-F,j=N>H;q.innerHTML=`
      ${j?'<div class="results-bar"><button class="btn ghost sm" type="button" id="reshuffle">换一批</button></div>':""}
      <div class="grid-mates">
        ${g.map($=>{const be=$.online?$.sameTopic?'<span class="shared same">同话题</span>':'<span class="shared">在线</span>':L==="chill"?`<span class="shared">共同标签 ${$.shared.length}</span>`:$.diff.length>=2?`<span class="shared diff">话题差异 ${$.diff.length}</span>`:$.diff.length===1?`<span class="shared diff">新话题 ${$.diff[0]}</span>`:'<span class="shared diff">等级更高</span>',ge=$.online?`<button class="btn sm" type="button" data-invite-user="${$.name}">邀请</button>`:'<span class="muted">示例语伴</span>';return`
          <article class="mate">
            <div class="mate-head">
              <span class="ava" style="background:${$.color}">${$.name[0]}</span>
              <div><b>${$.name}</b><span class="muted">${$.level}</span></div>
              ${be}
            </div>
            <div class="tags">
              ${$.tags.map(Te=>`<span class="tag ${$.shared.includes(Te)?"hit":""}">${Te}</span>`).join("")}
            </div>
            <div class="mate-actions">${ge}</div>
          </article>`}).join("")}
      </div>`,q.querySelectorAll("[data-invite-user]").forEach($=>{$.onclick=async()=>{if(!e)return;$.disabled=!0,$.textContent="邀请中…";const be=await I.inviteSend({fromAccount:e.account,fromClientId:ke(),toAccount:$.dataset.inviteUser??""});if(!be.ok){$.disabled=!1,$.textContent="邀请",q.insertAdjacentHTML("beforeend",`<div class="empty-box">${be.error}</div>`);return}location.hash="#/wait/"+be.data.roomId}});const X=document.querySelector("#reshuffle");X&&(X.onclick=()=>{C(W+4)})},C=async g=>{const H=L;if(!H||!e)return;const j=await I.partners(e.account,H,t,s,g,o);if(!(!L||L!==H)){if(!j.ok){q.innerHTML=`<div class="empty-box">${j.error}</div>`;return}N=j.data.total,F=j.data.realCount,W=N?g%N:0,T(j.data.partners)}},R=async g=>{e&&await I.presence({account:e.account,clientId:ke()})},v=async(g,H)=>{L=g,o=H,E=0,ee(),a.classList.add("is-searching"),d.hidden=!0,k.hidden=!0,f(),q.innerHTML="";const j=document.querySelector("#wait");j&&(j.textContent="0"),B=window.setInterval(()=>{E++;const X=document.querySelector("#wait");X&&(X.textContent=String(E)),E===15&&f()},1e3),W=0,N=0,F=0,await R(),await C(0),window.clearInterval(O),O=window.setInterval(()=>{L&&C(W)},3e3)};function l(){ee(),window.clearInterval(O),L&&I.queueLeave({clientId:ke()}),L=null,E=0,W=0,N=0,F=0,m.innerHTML="",q.innerHTML="",a.classList.remove("is-searching"),d.hidden=!1,k.hidden=!1,R()}const p=g=>{if(e){if(g.length===0){y.hidden=!0,P.innerHTML="";return}y.hidden=!1,P.innerHTML=g.map(H=>`
        <div class="invite-row" data-invite="${H.id}">
          <b class="invite-name">${H.from}</b>
          <div class="tags">
            ${H.tags.map(j=>`<span class="tag ${t.includes(j)?"hit":""}">${j}</span>`).join("")}
          </div>
          <div class="invite-row-actions">
            <button class="btn sm" type="button" data-accept="${H.id}">接受</button>
            <button class="btn ghost sm" type="button" data-decline="${H.id}">拒绝</button>
          </div>
        </div>`).join(""),P.querySelectorAll("[data-accept]").forEach(H=>{H.onclick=async()=>{const j=await I.inviteRespond({inviteId:H.dataset.accept??"",account:e.account,clientId:ke()});j.ok&&j.data.roomId&&(y.hidden=!0,location.hash="#/room/"+j.data.roomId)}}),P.querySelectorAll("[data-decline]").forEach(H=>{H.onclick=async()=>{await I.inviteRespond({inviteId:H.dataset.decline??"",account:e.account,clientId:ke()}),await M()}})}},M=async()=>{if(!e)return;const g=await I.invites(e.account);g.ok&&p(g.data.invites)},r=Q("#prep-mask"),x=Q("#prep-title"),w=Q("#prep-body"),se=Q("#prep-actions");let ne,K="match",h="chill",b="";const U=()=>{window.clearInterval(ne),r.hidden=!0,w.innerHTML="",se.innerHTML=""};Q("#prep-close").onclick=()=>{U(),R()};const _=async(g,H)=>{if(!e)return;const j=await I.roomCreate({account:e.account,clientId:ke()});if(!j.ok){q.innerHTML=`<div class="empty-box">${j.error}</div>`;return}location.hash="#/room/"+j.data.roomId},oe=()=>{const g=b,H=h,j=K;U(),j==="create"?_():v(H,g)},ve=()=>{const g=ct(b);if(!g){w.innerHTML='<p class="muted">这个话题还没有预习内容</p>';return}w.innerHTML=`
      <div class="prep-scroll">
        <div class="prep-line"><h5>背景</h5><p>${g.background}</p></div>
        <div class="prep-line"><h5>6 个词</h5><div class="words">${g.words.map($=>`<button class="word" type="button" data-say="${$}">${$}</button>`).join("")}</div></div>
        <div class="prep-line"><h5>3 个句型</h5>${g.phrases.map($=>`<div class="phrase" data-say="${$}"><span class="en">${$}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
        <div class="prep-line"><h5>示范回答</h5><div class="phrase" data-say="${g.sample}"><span class="en">${g.sample}</span><button class="say" type="button">🔊</button></div></div>
        <div class="prep-line"><h5>发音提醒</h5><ul class="prep-list">${g.tips.map($=>`<li>${$}</li>`).join("")}</ul></div>
        <div class="prep-line"><h5>可以问对方</h5>${g.questions.map($=>`<div class="phrase" data-say="${$}"><span class="en">${$}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
        <div class="prep-line"><h5>可能被追问</h5><ul class="prep-list">${g.followUps.map($=>`<li>${$}</li>`).join("")}</ul></div>
      </div>
      <p class="prep-tip">点 🔊 听读音；再点同一个可以停止朗读。</p>`;let H=null;w.querySelectorAll("[data-say]").forEach($=>{$.onclick=be=>{if(be.stopPropagation(),H===$&&speechSynthesis.speaking){speechSynthesis.cancel(),H=null;return}H=$,i($.dataset.say??"")}});let j=20;const X=()=>{se.innerHTML=`
        <button class="btn ghost sm" id="prep-skip" type="button">跳过预习</button>
        <button class="btn sm" id="prep-go" type="button" ${j>0?"disabled":""}>${j>0?`开始（${j}s）`:"开始"}</button>`,Q("#prep-skip").onclick=oe,Q("#prep-go").onclick=oe};X(),window.clearInterval(ne),ne=window.setInterval(()=>{j-=1,j<=0&&(j=0,window.clearInterval(ne)),X()},1e3)},ue=(g,H)=>{K=H,h=g;const j=g==="chill"?ps:vs(t);x.textContent=g==="chill"?"轻松闲聊：先选一个话题":"挑战进阶：按你的标签推荐",se.innerHTML="",w.innerHTML=`
      <p class="prep-note">选好话题后先看预习素材，20 秒后可开始（也可跳过）。</p>
      <div class="topic-grid">
        ${j.map(X=>`<button class="topic-card" type="button" data-topic="${X}">${X}</button>`).join("")}
      </div>`,w.querySelectorAll("[data-topic]").forEach(X=>{X.onclick=()=>{b=X.dataset.topic??j[0],x.textContent=b,ve()}}),r.hidden=!1},Y=Q("#room-menu");let fe;const le=()=>{window.clearTimeout(fe),Y.classList.add("open")},Me=()=>{window.clearTimeout(fe),fe=window.setTimeout(()=>Y.classList.remove("open"),800)},xe=()=>{window.clearTimeout(fe),Y.classList.remove("open")};Y.addEventListener("mouseenter",le),Y.addEventListener("mouseleave",Me),document.addEventListener("click",xe),Q("#room-menu-btn").onclick=g=>{g.stopPropagation(),Y.classList.toggle("open")};const V=Q("#new-room-mask");document.querySelectorAll("[data-room]").forEach(g=>{g.onclick=()=>{if(g.dataset.room==="join"){location.hash="#/join";return}V.hidden=!1}}),V.querySelectorAll("[data-new-mode]").forEach(g=>{g.onclick=()=>{V.hidden=!0,ue(g.dataset.newMode??"chill","create")}}),Q("#new-room-cancel").onclick=()=>{V.hidden=!0},Q("#lobby-logout").onclick=()=>{Ht(),location.hash="#/login"},Q("#topic-next").onclick=()=>{if(Be.length<2)return;let g=J;for(;g===J;)g=Math.floor(Math.random()*Be.length);J=g,z()},k.querySelectorAll(".mode").forEach(g=>{g.onclick=()=>ue(g.dataset.mode??"chill","match")});const G=window.setInterval(()=>{R()},3e3),pe=window.setInterval(()=>{M()},2e3);R(),M(),Oe(()=>{window.clearInterval(G),window.clearInterval(pe),window.clearInterval(O),window.clearTimeout(fe),document.removeEventListener("click",xe),Y.removeEventListener("mouseenter",le),Y.removeEventListener("mouseleave",Me),ee(),R()})}const St=e=>document.querySelector(e),xt=["#7c6cf6","#12b3a6","#ff6b4a","#f0a91b","#0ea5e9","#8b5cf6","#ef4444","#14b8a6"];function ws(e){let t=0;for(const s of e)t+=s.charCodeAt(0);return xt[t%xt.length]}function rt(e){const t=new Date(e);return`${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}const We=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t),ks={room:"真人练习",ai:"AI 练习",level:"初始定级"};function $s(e){if(!e)return`<div class="review-card">
      <div class="review-head"><b>评语</b></div>
      <p class="review-empty">还没有评语。完成一次练习或重新定级后，这里会显示最近一次的建议。</p>
    </div>`;const t=ks[e.source]??"练习";return`<div class="review-card">
    <div class="review-head">
      <b>评语</b>
      <span class="review-meta">${rt(e.at)} · ${t}${e.topic?` · ${We(e.topic)}`:""}</span>
    </div>
    ${e.strength?`<div class="rv"><b>优点</b><span>${We(e.strength)}</span></div>`:""}
    <div class="rv"><b>改进</b><span>${We(e.improvement)}</span></div>
  </div>`}function Is(e){if(e.length===0)return'<div class="empty-box">还没有练习记录，去大厅找一个语伴吧</div>';const t=[];let s=-1;for(const o of e.slice(0,20)){const i=new Date(o.at).getFullYear();i!==s&&(t.push(`<li class="year-row">${i} 年</li>`),s=i);const a=o.mode==="chill"?'<span class="mode-badge chill">闲聊</span>':o.mode==="stretch"?'<span class="mode-badge stretch">进阶</span>':"";t.push(`<li class="p-row">
      <span class="r-date">${rt(o.at)}</span>
      <span class="r-who">${o.partner}</span>
      ${a}
      <span class="r-min ${o.minutes<3?"short":""}">${o.minutes} 分钟</span>
      <span class="r-tags">${o.tags.map(d=>`<i>${d}</i>`).join("")}</span>
    </li>`)}return`<ul class="recent-list">${t.join("")}</ul>`}const Ss={电影迷:"影视",科技控:"科技",旅行党:"旅行",社会派:"社会",音乐虫:"音乐",美食家:"美食",游戏党:"游戏",读书人:"读书"};function xs(e){const t=e.length,s=300,o=150,i=100,a=Math.max(...e.map(L=>L.minutes),1),d=(L,E)=>{const B=-Math.PI/2+L*2*Math.PI/t;return[o+Math.cos(B)*E,o+Math.sin(B)*E]},k=[.25,.5,.75,1].map(L=>`<polygon points="${e.map((E,B)=>d(B,i*L).join(",")).join(" ")}" fill="none" stroke="#e6e7eb" />`).join(""),m=e.map((L,E)=>{const[B,O]=d(E,i);return`<line x1="${o}" y1="${o}" x2="${B}" y2="${O}" stroke="#e6e7eb" />`}).join(""),q=e.map(L=>L.minutes>0?Math.max(i*.1,L.minutes/a*i):0),u=e.map((L,E)=>d(E,q[E]).join(",")).join(" "),y=e.map((L,E)=>{const[B,O]=d(E,q[E]);return`<circle cx="${B}" cy="${O}" r="3" fill="#12b3a6" />`}).join(""),P=e.map((L,E)=>{const[B,O]=d(E,i+26);return`<text x="${B}" y="${O}" text-anchor="middle" dominant-baseline="middle" font-size="11" fill="#6b7280">${Ss[L.tag]??L.tag}</text>`}).join("");return`<svg class="radar" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
    ${k}${m}
    <polygon points="${u}" fill="rgba(18,179,166,0.16)" stroke="#12b3a6" stroke-width="2" stroke-linejoin="round" />
    ${y}${P}
  </svg>`}function Ts(e){if(e.length===0)return'<div class="empty-box">还没有练习记录，聊过一次就会有图</div>';if(e.length<3)return`<ul class="topic-bars">${e.map(s=>`<li><span>${s.tag}</span><b>${s.minutes} 分钟</b></li>`).join("")}</ul>`;const t=e.slice(0,3).map(s=>`${s.tag} ${s.minutes}′`).join(" · ");return`<div class="radar-wrap">${xs(e)}</div><p class="topic-top">聊得最多：${t}</p>`}function Ls(e){const t=e.user,s=e.recent??[],o=e.topics??[],i=e.badges??[],a=s.length?rt(s[0].at):"—";return`
    <section class="card pcard">
      <div class="pcard-head">
        <span class="ava big" style="background:${ws(t.account)}">${t.account[0]}</span>
        <div class="pcard-who">
          <h1>${t.account}</h1>
          <span class="level-badge">${t.level}</span>
        </div>
      </div>

      <div class="tags">
        ${t.tags.map(d=>`<span class="tag">${d}</span>`).join("")}
      </div>

      ${$s(e.lastReview)}

      ${t.selfDesc?`<p class="self-desc">${We(t.selfDesc)}</p>`:""}

      <div class="stats">
        <div class="stat"><b>${e.stats.totalMinutes}</b><span>累计练习分钟</span></div>
        <div class="stat"><b>${e.stats.sessions}</b><span>练习次数</span></div>
        <div class="stat"><b>${a}</b><span>最近一次</span></div>
      </div>
    </section>

    <section class="card recent">
      <h2>最近练习</h2>
      ${Is(s)}
    </section>

    <section class="card growth">
      <h2>成长图谱</h2>
      <p class="sub">按聊过的话题统计（分钟）</p>
      ${Ts(o)}
    </section>

    <section class="card badges-card">
      <h2>成就墙</h2>
      <div class="badge-grid">
        ${i.map(d=>`<div class="badge ${d.unlocked?"":"lock"}"><b>${d.title}</b><span>${d.unlocked?"已解锁":"未解锁"}</span></div>`).join("")}
      </div>
    </section>`}function Cs(){return`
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
      ${re()?'<div class="card"><div class="empty-box">正在加载…</div></div>':'<div class="card"><div class="empty-box">未登录</div></div>'}
    </div>
  </div>`}function Ms(){const e=St("#profile-body"),t=re();if(St("#profile-logout").onclick=()=>{Ht(),location.hash="#/login"},!t)return;(async()=>{const o=await I.profile(t.account);if(!o.ok){e.innerHTML=`<div class="card"><div class="empty-box">${o.error}</div></div>`;return}try{e.innerHTML=Ls(o.data)}catch(i){console.error("[profile] 渲染失败",i),e.innerHTML='<div class="card"><div class="empty-box">页面数据不完整，刷新试试；还不行就把这里的情况告诉开发者</div></div>'}})()}const we=e=>document.querySelector(e),Tt=45,Qe=20,Lt="My name is Alex and I live in a small city near the sea. On weekdays I study in the morning and work in a small cafe in the afternoon. In the evening I usually go running by the river, and then I read for half an hour before bed.",Ct=["What do you usually do on a normal weekday?","What is one thing you would like to change about your daily routine?"],qs=["电影迷","科技控","旅行党","社会派"],Es=["破冰者","慢热型","倾听者"],As=["短平快","深聊派"];function Rs(){return`<div class="level-shell">
    <div class="level-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions"><span class="muted">${re()?.account??"未登录"}</span></div>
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
  </div>`}function Hs(e,t,s=12){return new Promise(o=>{const i=document.createElement("div");i.className="mask",i.innerHTML=`<div class="modal ask-modal">
      <h3>${e}</h3>
      <input id="ask-input" maxlength="${s}" placeholder="${t}" />
      <div class="ask-actions">
        <button class="btn ghost sm" type="button" data-cancel>取消</button>
        <button class="btn sm" type="button" data-ok>确定</button>
      </div>
    </div>`,document.body.appendChild(i);const a=i.querySelector("#ask-input"),d=k=>{i.remove(),o(k)};a.focus(),i.querySelector("[data-ok]").addEventListener("click",()=>d(a.value.trim()||null)),i.querySelector("[data-cancel]").addEventListener("click",()=>d(null)),a.addEventListener("keydown",k=>{k.key==="Enter"&&d(a.value.trim()||null)})})}function js(){const e=re();if(!e){location.hash="#/login";return}const t=we("#level-body"),s=we("#side-body"),o=we(".level-grid"),i=we(".level-side");let a=null,d=null,k=null,m=!1,q=null;const u=[],y=f=>{i.hidden=!f,i.style.display=f?"":"none",o.classList.toggle("full",!f)},P=()=>{s.innerHTML=`
      <h3>朗读提示</h3>
      <ul class="side-list">
        <li>不用读快，<b>清楚</b>比快重要。</li>
        <li>读错了继续往下读，不用回头改。</li>
        <li>遇到不会的词，跳过去就好。</li>
        <li>读完按「我读完了」。</li>
      </ul>`},L=f=>{s.innerHTML=`
      <h3>第 ${f+1} 题怎么答</h3>
      <ul class="side-list">
        <li>先用一句话回答，再补一个<b>细节</b>或例子。</li>
        <li>最多 ${Qe} 秒，够了就点「说完了」。</li>
        <li>不会的词，用简单的词绕着说。</li>
        <li>可以说 "um…" 停顿，但别一直沉默。</li>
      </ul>`},E=()=>{d&&(d.close().catch(()=>{}),d=null)},B=async()=>a||(a=await navigator.mediaDevices.getUserMedia({audio:!0}),a),O=async(f,T)=>{const C=await B();let R=0,v=0,l=!1,p=0,M=!1,r="",x="";return await new Promise(w=>{let se=0,ne;const K=()=>{if(M)return;M=!0,window.clearInterval(se),ne&&window.clearInterval(ne),E();const b=(r||x).trim();w({seconds:R,text:b,words:b.split(/\s+/).filter(Boolean).length,pauses:v})};k=K;const h=window.SpeechRecognition??window.webkitSpeechRecognition;if(h)try{const b=new h;b.lang="en-US",b.continuous=!0,b.interimResults=!0,b.onresult=U=>{const _=U;let oe="";for(let ve=_.resultIndex;ve<_.results.length;ve++){const ue=_.results[ve];ue.isFinal?r=`${r} ${ue[0].transcript}`.trim():oe+=ue[0].transcript}x=oe.trim()},b.onerror=()=>{},b.onend=()=>{},b.start(),Re=b}catch{Re=null}try{d=new AudioContext;const b=d.createMediaStreamSource(C),U=d.createAnalyser();U.fftSize=512,b.connect(U);const _=new Float32Array(U.fftSize);ne=window.setInterval(()=>{U.getFloatTimeDomainData(_);let oe=0;for(let Y=0;Y<_.length;Y++)oe+=_[Y]*_[Y];const ve=Math.sqrt(oe/_.length)>.02,ue=Date.now();ve?(p=ue,l=!0):l&&ue-p>1200&&(l=!1,v++)},100)}catch{}se=window.setInterval(()=>{R++,T(R),R>=f&&K()},1e3),T(0)}).finally(()=>{try{Re?.stop()}catch{}Re=null,k=null})},J=()=>{y(!0),P(),t.innerHTML=`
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

      <div class="steps-hint">第 1 步 / 共 3 步</div>`,we("#rec-go").onclick=async()=>{const f=we("#rec-err");try{if(!navigator.mediaDevices?.getUserMedia){f.textContent="这个浏览器不支持麦克风，换 Edge 或 Chrome",f.hidden=!1;return}await B()}catch(C){const R=C instanceof DOMException?C.name:"";f.textContent=R==="NotAllowedError"?"你拒绝了麦克风权限：点地址栏左边的锁，把麦克风改成允许":"打不开麦克风",f.hidden=!1;return}we("#rec-go").hidden=!0;const T=we("#rec-stop");T.hidden=!1,T.onclick=()=>k?.(),q=await O(Tt,C=>{const R=document.querySelector("#rec-timer");R&&(R.textContent=Mt(C))}),!m&&W(0)}},W=f=>{y(!0),L(f),t.innerHTML=`
      <div class="passage">
        <div class="passage-label">第 ${f+1} 题（限时 ${Qe} 秒）</div>
        <p class="question">${Ct[f]}</p>
      </div>

      <div class="rec-stage small">
        <div class="rec-timer" id="rec-timer">00:00</div>
      </div>

      <button class="btn" id="ans-go" type="button">开始回答</button>
      <button class="btn ghost" id="ans-stop" type="button" hidden>说完了</button>

      <div class="steps-hint">第 ${f+2} 步 / 共 3 步</div>`,we("#ans-go").onclick=async()=>{we("#ans-go").hidden=!0;const T=we("#ans-stop");T.hidden=!1,T.onclick=()=>k?.();const C=await O(Qe,R=>{const v=document.querySelector("#rec-timer");v&&(v.textContent=Mt(R))});m||(u.push(C),f+1<Ct.length?W(f+1):F())}},N=async()=>{const f=u.map(C=>C.text).filter(Boolean);if(!q&&f.length===0)return null;const T=await I.levelAssess({readingText:q?.text??"",answers:f});return T.ok?T.data:null},F=async()=>{y(!1),t.innerHTML=`
      <div class="analyzing">
        <div class="dots"><i></i><i></i><i></i></div>
        <p class="sub">正在分析你的朗读和回答……</p>
      </div>`;const[f]=await Promise.all([N(),new Promise(T=>setTimeout(T,1200))]);m||z(f)},ee=f=>{const T=qt(f);if(T.length<3)return null;const C=new Map;for(const l of T)C.set(l,(C.get(l)??0)+1);const R=qt(Lt);let v=0;for(const l of R){const p=C.get(l)??0;p>0&&(v++,C.set(l,p-1))}return Math.round(v/R.length*100)},z=f=>{y(!1);const T=q??{seconds:0,text:"",words:0,pauses:0},C=ee(T.text),R=u.reduce((V,G)=>V+G.seconds,0),v=u.reduce((V,G)=>V+G.words,0),l=u.reduce((V,G)=>V+G.pauses,0),p=R/60,M=p>0?l/p:12,r=p>0?v/p:0,x=(V,G,pe)=>Math.max(G,Math.min(pe,V)),w=Math.round(x(100-M*8,20,95)),se=Math.round(x(r/1.5,20,95)),ne=u.filter(V=>V.seconds>=8).length,K=u.length===0?30:Math.round(30+ne/u.length*70),h=Math.round(C===null?w*.4+se*.3+K*.3:C*.35+w*.25+se*.2+K*.2),b=h>=80?"B2":h>=55?"B1":"A2",U=f?.level??b,_=[],oe=[...qs],ve=[...Es],ue=[...As];let Y="",fe="";const le=(V,G,pe="")=>`
      <div class="metric">
        <div class="metric-row"><span>${V}</span><b>${G===null?"—":G+pe}</b></div>
        <div class="metric-bar"><i style="width:${G??0}%"></i></div>
      </div>`,Me=()=>`
      <div class="qblock">
        <div class="q">① 休息时你最愿意点开什么？<span class="q-hint">可多选</span></div>
        <div class="opts" data-group="interest">
          ${[...oe,"__other__"].map(V=>V==="__other__"?'<button class="opt other" type="button" data-other="interest">+ 其他</button>':`<button class="opt ${_.includes(V)?"on":""}" type="button">${V}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">② 走进一个全是陌生人的房间，你会？</div>
        <div class="opts" data-group="social">
          ${[...ve,"__other__"].map(V=>V==="__other__"?'<button class="opt other" type="button" data-other="social">+ 其他</button>':`<button class="opt ${Y===V?"on":""}" type="button">${V}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">③ 一次练习你想聊多久？</div>
        <div class="opts" data-group="rhythm">
          ${[...ue,"__other__"].map(V=>V==="__other__"?'<button class="opt other" type="button" data-other="rhythm">+ 其他</button>':`<button class="opt ${fe===V?"on":""}" type="button">${V}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">④ 你认为你是……<span class="q-hint">可以不填</span></div>
        <input class="self-input" id="self-desc" maxlength="40" placeholder="比如：大三学生 / 程序员 / 话痨但怕生（可留空）" />
      </div>`,xe=()=>{t.innerHTML=`
        <div class="result-head">
          <div>
            <div class="sub">初步等级</div>
            <div class="grade"><b>${U}</b></div>
          </div>
          <div class="result-meta">
            <div>朗读 <b>${T.seconds}</b> 秒 · 停顿 <b>${T.pauses}</b> 次</div>
            <div>回答 <b>${ne}</b> / ${u.length} 题达标（≥8 秒）</div>
            <div class="muted">评分来自：朗读准确度、停顿、语速、完成度</div>
          </div>
        </div>

        <div class="metrics">
          ${le("朗读准确度",C,"%")}
          ${le("流利度（停顿）",w)}
          ${le("语速",se)}
          ${le("完成度",K)}
          ${f?le("语法（模型）",f.grammar):""}
          ${f?le("词汇（模型）",f.vocabulary):""}
          ${f?le("连贯（模型）",f.coherence):""}
        </div>

        <p class="ai-comment">${f?.comment?`📝 ${f.comment.replace(/[<>&]/g,G=>({"<":"&lt;",">":"&gt;","&":"&amp;"})[G]??G)}`:"这次没有拿到模型评分，上面是规则分（时长、停顿、语速、准确度）。"}</p>

        <div class="quiz" id="quiz">${Me()}</div>
        <p class="err" id="level-err" hidden></p>
        <button class="btn" id="level-done" type="button">完成，进入大厅</button>`,t.querySelectorAll(".opts").forEach(G=>{G.onclick=async pe=>{const g=pe.target,H=g.closest("[data-other]");if(H){const be=H.dataset.other,ge=await Hs("自己写一个标签","最多 12 个字",12);if(!ge)return;be==="interest"?(oe.includes(ge)||oe.push(ge),_.includes(ge)||_.push(ge)):be==="social"?(ve.includes(ge)||ve.push(ge),Y=ge):(ue.includes(ge)||ue.push(ge),fe=ge),xe();return}const j=g.closest(".opt");if(!j)return;const X=G.dataset.group,$=j.textContent?.trim()??"";if(X==="interest"){const be=_.indexOf($);be>=0?_.splice(be,1):_.push($)}else X==="social"?Y=Y===$?"":$:fe=fe===$?"":$;xe()}});const V=t.querySelector("#self-desc");we("#level-done").onclick=async()=>{const G=we("#level-err");if(_.length===0||!Y){G.textContent="第 ① 题至少选一个、第 ② 题选一个，我们才知道给你配谁",G.hidden=!1;return}const pe=await I.level({account:e.account,readingSeconds:T.seconds,readingAccuracy:C,readingWords:T.words,answers:u.map(g=>({seconds:g.seconds,words:g.words,pauses:g.pauses})),interests:_,social:Y,rhythm:fe,selfDesc:V?.value.trim()??"",assess:f?{level:f.level,comment:f.comment}:void 0});if(!pe.ok){G.textContent=pe.error,G.hidden=!1;return}rs({level:pe.data.level,tags:pe.data.tags,assessed:1}),location.hash="#/app"}};xe()};J(),window.addEventListener("hashchange",()=>{m=!0,k?.();try{Re?.stop()}catch{}E(),a?.getTracks().forEach(f=>f.stop()),a=null},{once:!0})}let Re=null;const Mt=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,qt=e=>e.toLowerCase().replace(/[^a-z'\s]/g," ").split(/\s+/).filter(Boolean),ce=e=>document.querySelector(e),Ds="lm.ai.start";function Ut(){try{const e=sessionStorage.getItem(Ds);if(e)return JSON.parse(e)}catch{}return{mode:"chill",topic:"最近一件让你开心的小事"}}function Us(){const e=re();return`<div class="ai-shell">
    <div class="ai-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${Ut().topic}</span>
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
  </div>`}function Ps(){const e=re();if(!e){location.hash="#/login";return}const t=Ut(),s=ce("#ai-stream"),o=ce("#ai-text"),i=ce("#ai-send"),a=ce("#ai-err"),d=ce("#ai-status"),k=ce("#ai-tts"),m=ce("#ai-mic"),q=ce("#ai-hold-row"),u=ce("#ai-text-row"),y=ce("#ai-hint");let P="",L="AI 语伴",E=!1;const B=[];let O=null;const J=()=>{try{const h=speechSynthesis.getVoices().filter(b=>b.lang.toLowerCase().startsWith("en"));O=h.find(b=>!/online|natural/i.test(b.name))??h[0]??null}catch{O=null}},W=h=>{if(k.checked)try{speechSynthesis.cancel();const b=new SpeechSynthesisUtterance(h);b.lang="en-US",b.rate=.92,O&&(b.voice=O),window.setTimeout(()=>{try{speechSynthesis.speak(b)}catch{}},20)}catch{}};J();try{speechSynthesis.onvoiceschanged=J;const h=new SpeechSynthesisUtterance(" ");h.volume=0,speechSynthesis.speak(h),window.setTimeout(()=>speechSynthesis.cancel(),30)}catch{}const N=(h,b)=>{const U=document.createElement("div");U.className=`ai-msg ${b?"self":""}`,U.innerHTML='<div class="ai-bub"></div>';const _=U.querySelector(".ai-bub");_.textContent=h,s.appendChild(U),s.scrollTop=s.scrollHeight,B.push(`${b?"我":L}：${h}`)},F=h=>{a.textContent=h,a.hidden=!1},ee=async()=>{const h=e.tags.find(U=>["破冰者","慢热型","倾听者"].includes(U))??"",b=await I.aiSession({account:e.account,topic:t.topic,mode:t.mode,social:h});if(!b.ok){d.textContent="启动失败",F(b.error);return}P=b.data.sessionId,L=b.data.persona,d.textContent=`AI 语伴：${L} · ${b.data.aiEnabled?"已连接（DeepSeek）":"本地规则版"}`,N(b.data.greeting,!1),W(b.data.greeting)},z=async h=>{const b=h.trim();if(!b||!P||E||E)return;E=!0,a.hidden=!0,N(b,!0),d.textContent="对方正在思考…";const U=await I.aiChat({});if(E=!1,!U.ok){d.textContent=`AI 语伴：${L}`,F(U.error);return}d.textContent=`AI 语伴：${L}`,N(U.data.reply,!1),W(U.data.reply)};i.onclick=()=>{const h=o.value;o.value="",z(h)},o.onkeydown=h=>{h.key==="Enter"&&i.click()};const f=window.SpeechRecognition??window.webkitSpeechRecognition;let T=null,C=!1,R="";const v=()=>{if(!(C||E)){if(!f){F("这个浏览器不支持语音识别，点「改用打字」");return}R="",C=!0,m.classList.add("rec"),m.textContent="🎤 松开结束",y.textContent="正在听……松开鼠标就发送";try{const h=new f;h.lang="en-US",h.continuous=!0,h.interimResults=!0,h.onresult=b=>{const U=b;for(let _=U.resultIndex;_<U.results.length;_++){const oe=U.results[_];oe.isFinal&&(R=`${R} ${oe[0].transcript}`.trim())}},h.onerror=()=>{F("语音识别出错了，点「改用打字」继续")},h.onend=()=>{},h.start(),T=h}catch{C=!1,m.classList.remove("rec"),m.textContent="🎤 按住说话",F("打不开语音识别，点「改用打字」")}}},l=async()=>{if(!C)return;C=!1,m.classList.remove("rec"),m.textContent="🎤 按住说话",y.textContent="按住麦克风说话，松开自动发送；说错了松开后重来。";try{T?.stop()}catch{}T=null,await new Promise(b=>setTimeout(b,350));const h=R.trim();if(R="",!h){F("没听清，再说一次或点「改用打字」");return}await z(h)};m.addEventListener("pointerdown",h=>{h.preventDefault(),m.setPointerCapture?.(h.pointerId),v()}),m.addEventListener("pointerup",()=>{l()}),m.addEventListener("pointercancel",()=>{l()}),m.addEventListener("pointerleave",()=>{l()});let p=!1;window.addEventListener("keydown",h=>{h.code==="Space"&&!u.hidden&&h.target?.tagName!=="INPUT"&&(h.preventDefault(),p||(p=!0,v()))}),window.addEventListener("keyup",h=>{h.code==="Space"&&p&&(p=!1,l())});const M=ce("#ai-mode"),r=h=>{u.hidden=!h,q.hidden=h,M.textContent=h?"改用语音":"改用打字",y.textContent=h?"打字模式：回车发送。点「改用语音」切回麦克风。":"按住麦克风说话，松开自动发送；说错了松开后重来。",h&&o.focus()};M.onclick=()=>r(u.hidden);const x=ce("#ai-review-mask"),w=ce("#ai-review-box"),se=ce("#ai-sum-meta"),ne=ce("#ai-review-tip");ce("#ai-review-close").onclick=()=>{location.hash="#/app"};const K=(h,b)=>{w.innerHTML="<div><b>优点</b><span></span></div><div><b>改进</b><span></span></div>";const U=w.querySelectorAll("span");U[0].textContent=h,U[1].textContent=b};ce("#ai-end").onclick=async()=>{if(!x.hidden)return;if(!P){location.hash="#/app";return}const h=ce("#ai-end");h.disabled=!0,d.textContent="正在生成评语…";const b=B.filter(_=>_.startsWith("我：")).length;se.textContent=`话题：${t.topic} · 你说 ${b} 句`,K("正在生成…","正在生成…");const U=await I.aiReview({account:e.account,topic:t.topic});U.ok?(K(U.data.strength,U.data.improvement),ne.textContent="文字记录已保存，点右上角 × 返回大厅。"):(K("这次评语没生成出来。",U.error),ne.textContent="点右上角 × 返回大厅。"),x.hidden=!1,d.textContent="已结束",h.disabled=!1,B.length>0&&I.saveTranscript({account:e.account,mode:t.mode})},ee()}const de=e=>document.querySelector(e),ae=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t);function Bs(e){const t=Math.round(e);return`${"★".repeat(t)}${"☆".repeat(Math.max(0,5-t))}`}function Et(e){const t=new Date(e),s=o=>String(o).padStart(2,"0");return`${s(t.getMonth()+1)}-${s(t.getDate())} ${s(t.getHours())}:${s(t.getMinutes())}`}function Ws(){return`<div class="friends-shell">
    <div class="friends-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${re()?.account??""}</span>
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
  </div>`}function _s(){const e=re();if(!e){location.hash="#/login";return}const t=de("#fr-requests"),s=de("#fr-list"),o=de("#fr-count"),i=de("#fr-results"),a=de("#fr-q"),d=de("#fr-view-mask"),k=de("#fr-view-body"),m=de("#fr-chat-mask"),q=de("#fr-chat-title"),u=de("#fr-chat-list"),y=de("#fr-chat-text");let P="",L;const E=(v,l)=>`
    <div class="fr-item">
      <div class="fr-ava">${ae(v.account[0]??"?")}</div>
      <div class="fr-main">
        <div class="fr-name">
          ${ae(v.account)} <span class="level-badge">${ae(v.level)}</span>
          ${v.unread?`<span class="badge-new">${v.unread} 条新私信</span>`:""}
        </div>
        <div class="fr-tags">${v.tags.map(p=>`<span class="tag">${ae(p)}</span>`).join("")}</div>
        <div class="fr-meta">${v.sessions} 次练习 · ${v.minutes} 分钟</div>
      </div>
      <div class="fr-actions">${l}</div>
    </div>`,B=v=>{const l=document.createElement("div");l.className="toast",l.textContent=v,document.body.appendChild(l),window.setTimeout(()=>{l.classList.add("gone"),window.setTimeout(()=>l.remove(),300)},3600)};let O=0,J=!0;const W=async()=>{const v=await I.friends(e.account);if(!v.ok){s.innerHTML=`<div class="empty-box">${v.error}</div>`;return}const{friends:l,incoming:p}=v.data;o.textContent=l.length?`${l.length} 位`:"";const M=l.reduce((r,x)=>r+(x.unread??0),0);if(M>O&&!J?B(`你有 ${M} 条新私信`):M>0&&J&&B(`有 ${M} 条未读私信`),O=M,J=!1,p.length?(t.hidden=!1,t.innerHTML=`<h2>好友请求</h2>${p.map(r=>E(r,`<button class="btn sm" data-accept="${ae(r.account)}" type="button">接受</button>
             <button class="btn ghost sm" data-reject="${ae(r.account)}" type="button">拒绝</button>`)).join("")}`,t.querySelectorAll("[data-accept]").forEach(r=>{r.onclick=async()=>{await I.friendRespond({account:e.account,from:r.dataset.accept??""}),W()}}),t.querySelectorAll("[data-reject]").forEach(r=>{r.onclick=async()=>{await I.friendRespond({account:e.account,from:r.dataset.reject??""}),W()}})):(t.hidden=!0,t.innerHTML=""),l.length===0){s.innerHTML='<div class="empty-box">还没有好友。练完一次可以一键加对方，也能在上面搜账号。</div>';return}s.innerHTML=l.map(r=>E(r,`<button class="btn ghost sm" data-view="${ae(r.account)}" type="button">资料</button>
           <button class="btn ghost sm" data-chat="${ae(r.account)}" type="button">私信</button>
           <button class="btn sm" data-invite="${ae(r.account)}" type="button">邀约</button>`)).join(""),s.querySelectorAll("[data-view]").forEach(r=>{r.onclick=()=>{F(r.dataset.view??"")}}),s.querySelectorAll("[data-chat]").forEach(r=>{r.onclick=()=>{f(r.dataset.chat??"")}}),s.querySelectorAll("[data-invite]").forEach(r=>{r.onclick=()=>{N(r.dataset.invite??"")}})},N=async v=>{const l=await I.roomInvite({account:e.account,tags:e.tags,clientId:ke()});if(!l.ok){alert(l.error);return}location.hash="#/wait/"+l.data.roomId},F=async v=>{k.innerHTML='<p class="muted">正在加载…</p>',d.hidden=!1;const l=await I.userView(v,e.account);if(!l.ok){k.innerHTML=`<p class="err">${l.error}</p>`;return}const p=l.data.user,M=l.data.peer,r=[["流利度",M.avg.fluency],["发音",M.avg.pronunciation],["词汇",M.avg.vocabulary],["内容",M.avg.content]];k.innerHTML=`
      <div class="pv-head">
        <div class="fr-ava big">${ae(p.account[0]??"?")}</div>
        <div>
          <h3>${ae(p.account)} <span class="level-badge">${ae(p.level)}</span></h3>
          <div class="fr-tags">${p.tags.map(w=>`<span class="tag">${ae(w)}</span>`).join("")}</div>
          <p class="muted">${p.sessions} 次练习 · ${p.minutes} 分钟</p>
        </div>
      </div>

      <div class="pv-peer">
        <h4>同伴互评 ${M.count?`（${M.count} 份）`:""}</h4>
        ${M.count?r.map(([w,se])=>`<div class="pv-row"><span>${w}</span><span class="pv-stars">${Bs(se)}</span></div>`).join(""):'<p class="muted">还没有人评价过 TA。</p>'}
        ${M.comments.map(w=>`<p class="pv-comment">「${ae(w.comment)}」 · ${ae(w.from_account)} · ${Et(w.created_at)}</p>`).join("")}
      </div>

      <div class="pv-actions">
        ${l.data.isFriend?"":'<button class="btn sm" id="pv-add" type="button">加为好友</button>'}
        <button class="btn ghost sm" id="pv-chat" type="button">私信</button>
        <button class="btn ghost sm" id="pv-invite" type="button">邀约练习</button>
      </div>`;const x=document.querySelector("#pv-add");x&&(x.onclick=async()=>{const w=await I.friendRequest({account:e.account,target:p.account});x.textContent=w.ok?w.data.accepted?"已成为好友":"请求已发出":"发送失败",x.disabled=!0,W()}),de("#pv-chat").onclick=()=>{d.hidden=!0,f(p.account)},de("#pv-invite").onclick=()=>{N(p.account)}},ee=v=>{u.innerHTML=v.length===0?'<p class="muted">还没有消息，打个招呼吧。</p>':v.map(l=>`<div class="chat-row ${l.from_account===e.account?"self":""}">
                   <div class="chat-bub">${ae(l.text)}</div>
                   <span class="chat-time">${Et(l.created_at)}</span>
                 </div>`).join(""),u.scrollTop=u.scrollHeight},z=async()=>{const v=await I.messages(e.account,P);v.ok&&ee(v.data.messages)},f=async v=>{P=v,q.textContent=`与 ${v} 的私信`,m.hidden=!1,u.innerHTML='<p class="muted">正在加载…</p>',await z(),window.clearInterval(L),L=window.setInterval(()=>{z()},3e3),y.focus()},T=async()=>{if(!y.value.trim()||!P)return;y.value="",(await I.sendMessage({from:e.account})).ok&&await z()};de("#fr-chat-send").onclick=()=>{T()},y.onkeydown=v=>{v.key==="Enter"&&T()},de("#fr-chat-close").onclick=()=>{window.clearInterval(L),m.hidden=!0},de("#fr-view-close").onclick=()=>{d.hidden=!0};const C=async()=>{const v=a.value.trim();if(!v){i.innerHTML="";return}i.innerHTML='<p class="muted">搜索中…</p>';const l=await I.friendSearch(v,e.account);if(!l.ok){i.innerHTML=`<div class="empty-box">${l.error}</div>`;return}if(l.data.users.length===0){i.innerHTML='<div class="empty-box">没找到这个账号</div>';return}i.innerHTML=l.data.users.map(p=>{const M=p.state==="friend"?'<span class="muted">已是好友</span>':p.state==="outgoing"?'<span class="muted">等待对方确认</span>':p.state==="incoming"?`<button class="btn sm" data-accept-search="${ae(p.account)}" type="button">接受请求</button>`:`<button class="btn sm" data-add="${ae(p.account)}" type="button">加好友</button>`;return E(p,`${M}<button class="btn ghost sm" data-view="${ae(p.account)}" type="button">资料</button>`)}).join(""),i.querySelectorAll("[data-add]").forEach(p=>{p.onclick=async()=>{const M=await I.friendRequest({account:e.account,target:p.dataset.add??""});p.textContent=M.ok?M.data.accepted?"已成为好友":"已发出":"失败",p.disabled=!0,W()}}),i.querySelectorAll("[data-accept-search]").forEach(p=>{p.onclick=async()=>{await I.friendRespond({account:e.account,from:p.dataset.acceptSearch??""}),C(),W()}}),i.querySelectorAll("[data-view]").forEach(p=>{p.onclick=()=>{F(p.dataset.view??"")}})};de("#fr-go").onclick=()=>{C()},a.onkeydown=v=>{v.key==="Enter"&&C()},W();const R=window.setInterval(()=>{W()},5e3);Oe(()=>window.clearInterval(R))}const he=e=>document.querySelector(e),Ie=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t);function Os(e){const t=new Date(e),s=o=>String(o).padStart(2,"0");return`${s(t.getMonth()+1)}-${s(t.getDate())} ${s(t.getHours())}:${s(t.getMinutes())}`}const Ns=Object.keys(jt);function Vs(){return`<div class="feed-shell">
    <div class="feed-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${re()?.account??""}</span>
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
          ${Ns.map(t=>`<option value="${Ie(t)}">${Ie(t)}</option>`).join("")}
        </select>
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
        <textarea class="fd-quote-input" id="fd-quote" maxlength="200" placeholder="一句英文 + 中文也行，比如：Small steps still count. 小步也算数。"></textarea>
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
  </div>`}function Fs(){const e=re();if(!e){location.hash="#/login";return}const t=he("#fd-list"),s=he("#fd-chips"),o=he("#fd-only-friends"),i=he("#fd-err"),a=he("#fd-rec"),d=he("#fd-rec-hint"),k=he("#fd-preview"),m=he("#fd-audio"),q=he("#fd-caption"),u=he("#fd-quote"),y=he("#fd-topic"),P=he("#fd-post"),L=he("#fd-more");let E="voice",B="",O=0,J="",W=0,N=null,F=[],ee=null,z=0,f;const T=r=>{i.textContent=r,i.hidden=!r},C=r=>new Promise(x=>{const w=new FileReader;w.onload=()=>x(String(w.result)),w.readAsDataURL(r)}),R=async()=>{if(!N)return;const r=N;N=null,window.clearInterval(f),await new Promise(w=>{r.onstop=()=>w();try{r.stop()}catch{w()}}),ee?.getTracks().forEach(w=>w.stop()),ee=null,a.classList.remove("rec"),a.textContent="🎤 按住录音（最长 60 秒）";const x=new Blob(F,{type:r.mimeType||"audio/webm"});if(x.size<500){d.textContent="太短了，再按住说一句。";return}W=Math.max(1,Math.round((Date.now()-z)/1e3)),J=await C(x),m.src=J,k.hidden=!1,d.textContent=`录好了：${W} 秒。可以试听，或点「重录」。`},v=async()=>{if(N)return;T("");try{ee=await navigator.mediaDevices.getUserMedia({audio:!0})}catch{T("打不开麦克风：检查浏览器权限");return}F=[];const r=MediaRecorder.isTypeSupported("audio/webm;codecs=opus")?"audio/webm;codecs=opus":"";N=new MediaRecorder(ee,r?{mimeType:r}:void 0),N.ondataavailable=x=>{x.data.size&&F.push(x.data)},N.start(),z=Date.now(),a.classList.add("rec"),a.textContent="🔴 松开发布",f=window.setInterval(()=>{const x=Math.round((Date.now()-z)/1e3);d.textContent=`正在录：${x} 秒（最长 60 秒）`,x>=60&&R()},250)};a.addEventListener("pointerdown",r=>{r.preventDefault(),v()}),a.addEventListener("pointerup",()=>{R()}),a.addEventListener("pointercancel",()=>{R()}),a.addEventListener("pointerleave",()=>{R()}),he("#fd-redo").onclick=()=>{J="",W=0,k.hidden=!0,m.src="",d.textContent="按住开始，松开结束；到 60 秒会自动停。"},P.onclick=async()=>{if(T(""),y.value,E==="voice"){if(!J){T("先按住录音");return}P.disabled=!0;const w=await I.createPost({account:e.account,text:q.value.trim()});if(P.disabled=!1,!w.ok){T(w.error);return}J="",W=0,k.hidden=!0,q.value="",d.textContent="已发布。再录一条？",M(!0);return}if(!u.value.trim()){T("写一句再发");return}P.disabled=!0;const x=await I.createPost({account:e.account});if(P.disabled=!1,!x.ok){T(x.error);return}u.value="",M(!0)};const l=r=>`
    <article class="post" data-post="${r.id}">
      <header class="post-head">
        <span class="post-ava">${Ie(r.account[0]??"?")}</span>
        <div class="post-who">
          <b>${Ie(r.account)}</b>
          <span class="level-badge">${Ie(r.authorLevel)}</span>
          <div class="post-meta">${Os(r.at)}${r.topic?` · ${Ie(r.topic)}`:""}</div>
        </div>
        ${r.mine?`<button class="post-del" data-del="${r.id}" type="button">删除</button>`:""}
      </header>
      ${r.kind==="voice"?`<audio class="post-audio" controls src="${Ie(r.audio)}"></audio>`:""}
      ${r.text?`<p class="post-text">${Ie(r.text)}</p>`:""}
      <footer class="post-foot">
        <button class="like ${r.liked?"on":""}" data-like="${r.id}" type="button">♥ ${r.likes}</button>
        ${r.kind==="voice"?`<span class="post-dur">${r.duration} 秒语音</span>`:""}
      </footer>
    </article>`,p=()=>{t.querySelectorAll("[data-like]").forEach(r=>{r.onclick=async()=>{const x=Number(r.dataset.like),w=await I.likePost(x,e.account);w.ok&&(r.classList.toggle("on",w.data.liked),r.textContent=`♥ ${w.data.likes}`)}}),t.querySelectorAll("[data-del]").forEach(r=>{r.onclick=async()=>{const x=Number(r.dataset.del);if(!confirm("删掉这条帖子？"))return;const w=await I.deletePost(x,e.account);w.ok?M(!0):T(w.error)}})},M=async r=>{r&&(O=0);const x=await I.feed(e.account,{topic:B,friends:o.checked,offset:O});if(!x.ok){t.innerHTML=`<div class="empty-box">${x.error}</div>`,L.hidden=!0;return}const w=x.data.posts;r?t.innerHTML=w.length?w.map(l).join(""):'<div class="empty-box">广场还很安静，发第一条吧。</div>':t.insertAdjacentHTML("beforeend",w.map(l).join("")),O+=w.length,L.hidden=w.length<10,p();const se=s.querySelector('[data-topic=""]');x.data.topics.map(K=>K.topic).length?(s.innerHTML=`<button class="chip ${B?"":"on"}" data-topic="" type="button">全部</button>`+x.data.topics.map(K=>`<button class="chip ${B===K.topic?"on":""}" data-topic="${Ie(K.topic)}" type="button">${Ie(K.topic)} ${K.c}</button>`).join(""),s.querySelectorAll(".chip").forEach(K=>{K.onclick=()=>{B=K.dataset.topic??"",M(!0)}})):se&&(se.onclick=()=>{B="",M(!0)})};L.onclick=()=>{M(!1)},o.onchange=()=>{M(!0)},document.querySelectorAll("[data-tab]").forEach(r=>{r.onclick=()=>{E=r.dataset.tab==="quote"?"quote":"voice",document.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("on",x===r)),he("#fd-voice").hidden=E!=="voice",he("#fd-quote").hidden=E!=="quote",T("")}}),M(!0)}const A=e=>document.querySelector(e),et=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function zs(e){try{speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="en-US",t.rate=.9,window.setTimeout(()=>{try{speechSynthesis.speak(t)}catch{}},20)}catch{}}const Ys={new:"准备中",connecting:"正在连接…",connected:"已连接",disconnected:"连接中断",failed:"连接失败",closed:"已关闭"},Js={最近一件让你开心的小事:{words:["honestly","tiny","unexpected","make my day","cheer up"],phrases:["The smallest thing made my day.","Out of nowhere, something good happened.","It still makes me smile when I think about it."],questions:["What was the last small thing that made you happy?","Do small things matter more than big ones?"]},你最近在追的剧或游戏:{words:["episode","plot twist","hooked","character","recommend"],phrases:["I'm three episodes in and already hooked.","The plot is simple, but the acting carries it.","I'd recommend it if you like slow stories."],questions:["What are you watching or playing right now?","Would you recommend it to a beginner?"]},如果能立刻去一个地方:{words:["somewhere","beach","crowded","get away","someday"],phrases:["If I could teleport, I would be on a beach right now.","I prefer small towns to big cities.","I have been saving for that trip for months."],questions:["Where would you go tomorrow if you could?","Do you prefer cities or small towns?"]},你最近在学什么:{words:["practise","struggle with","get the hang of","progress","step by step"],phrases:["I've been learning it for about two months.","The hardest part is remembering new words.","I try to practise a little every day."],questions:["What are you learning these days?","What is the hardest part of it?"]},工作或学习里最烦的事:{words:["annoying","deadline","handle","figure out","give up"],phrases:["The most annoying thing is waiting for others.","I haven't figured out a good way to handle it.","I try not to give up, but sometimes I do."],questions:["What is the most annoying part of your week?","How do you usually deal with it?"]}};function Pt(e){return`<div class="room-top">
    <div class="brand"><span class="logo">L</span>LinguaMate</div>
    <div class="top-actions">${e}</div>
  </div>`}function Ks(e){return`<div class="room-shell">
    ${Pt('<a class="pill-link" href="#/app">返回大厅</a>')}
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
  </div>`}function Gs(e){const t=A("#wait-code");let s=!1,o;A("#wait-copy").onclick=()=>{navigator.clipboard?.writeText(e),A("#wait-copy").textContent="已复制"},A("#wait-cancel").onclick=()=>{s=!0,o&&window.clearInterval(o),I.roomLeave({clientId:ke()}),location.hash="#/app"};const i=async()=>{if(s)return;const a=await I.roomState(e,ke());if(!a.ok){t.textContent="房间已结束",A("#wait-cancel").textContent="返回大厅";return}a.data.room.guest&&(s=!0,o&&window.clearInterval(o),location.hash="#/room/"+e)};i(),o=window.setInterval(()=>{i()},1e3),Oe(()=>{s=!0,o&&window.clearInterval(o)})}function Zs(){return`<div class="room-shell">
    ${Pt('<a class="pill-link" href="#/app">返回大厅</a>')}
    <section class="card waiting">
      <h1>加入房间</h1>
      <p class="sub">输入对方给你的 6 位房间号</p>
      <label class="field">房间号
        <input id="join-code" maxlength="6" placeholder="例如 A1B2C3" autocomplete="off" />
      </label>
      <p class="err" id="join-err" hidden></p>
      <button class="btn" id="join-go" type="button">加入</button>
    </section>
  </div>`}function Xs(){const e=re();if(!e){location.hash="#/login";return}const t=A("#join-code"),s=A("#join-err"),o=async()=>{const a=t.value.trim().toUpperCase();if(a.length!==6){s.textContent="房间号是 6 位",s.hidden=!1;return}const d=await I.roomJoin({account:e.account,clientId:ke()});if(!d.ok){s.textContent=d.error,s.hidden=!1;return}i(d.data.room.topic||"最近一件让你开心的小事",()=>{location.hash="#/room/"+a})},i=(a,d)=>{const k=ct(a),m=document.createElement("div");m.className="mask",m.innerHTML=`<div class="modal prep-modal">
      <h3>进房前先看一眼：${a}</h3>
      ${k?`<div class="prep-scroll">
              <div class="prep-line"><h5>背景</h5><p>${k.background}</p></div>
              <div class="prep-line"><h5>6 个词</h5><div class="words">${k.words.map(y=>`<button class="word" type="button" data-say="${y}">${y}</button>`).join("")}</div></div>
              <div class="prep-line"><h5>3 个句型</h5>${k.phrases.map(y=>`<div class="phrase" data-say="${y}"><span class="en">${y}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
              <div class="prep-line"><h5>可以问对方</h5>${k.questions.map(y=>`<div class="phrase" data-say="${y}"><span class="en">${y}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
            </div>
            <p class="prep-tip">点 🔊 听读音；再点同一个可以停止朗读。</p>`:'<p class="muted">这个话题还没有预习内容</p>'}
      <div class="prep-actions">
        <button class="btn ghost sm" id="jp-skip" type="button">跳过，直接进房</button>
        <button class="btn sm" id="jp-go" type="button">继续进房</button>
      </div>
    </div>`,document.body.appendChild(m);let q=null;m.querySelectorAll("[data-say]").forEach(y=>{y.onclick=P=>{if(P.stopPropagation(),q===y&&speechSynthesis.speaking){speechSynthesis.cancel(),q=null;return}q=y,zs(y.dataset.say??"")}});const u=()=>{m.remove(),d()};m.querySelector("#jp-skip").onclick=u,m.querySelector("#jp-go").onclick=u};A("#join-go").onclick=()=>{o()},t.onkeydown=a=>{a.key==="Enter"&&o()}}function Qs(e){return`<div class="room-shell">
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
  </div>`}function en(e){const t=re();if(!t){location.hash="#/login";return}const s=ke();let o=0,i="chill",a,d=!0;const k=new URLSearchParams(location.search).get("fast")==="1",m=t.level??"B1",q=m==="A2"?2:m==="B1"?5:10,u=k?q*6:q*60,y=Math.round(u/2),P=A("#r-goal");P&&(P.textContent=`最低 ${et(y)} · 目标 ${et(u)}${k?" · 测试模式":""}`);const L=A("#r-link"),E=A("#r-live"),B=A("#r-mic"),O=A("#r-ear"),J=A("#r-remote");J.muted=!0;let W=null,N=!1,F=!1;const ee=()=>{E.textContent=`麦克风${N?"已开启":"未开启"} · 听筒${F?"已开":"关闭"}${N?" · 转写由浏览器提供，需联网":""}`};ee();const z=A("#r-stream"),f=A("#r-rescue"),T=A("#r-rescue-text");let C="对方",R=Date.now(),v=!1;const l=["Honestly, the smallest thing made my day…","That reminds me of something that happened last week.","I can't remember the word, but it's like…","What about you? Has anything like that happened to you?"];let p=null;const M=()=>{try{const n=speechSynthesis.getVoices().filter(c=>c.lang.toLowerCase().startsWith("en"));p=n.find(c=>!/online|natural/i.test(c.name))??n[0]??null}catch{p=null}},r=n=>{try{speechSynthesis.paused&&speechSynthesis.resume(),speechSynthesis.cancel();const c=new SpeechSynthesisUtterance(n);c.lang="en-US",c.rate=.9,p&&(c.voice=p),window.setTimeout(()=>{try{speechSynthesis.speak(c)}catch{}},20)}catch{}},x=()=>{try{M();const n=new SpeechSynthesisUtterance(" ");n.volume=0,n.rate=2,p&&(n.voice=p),speechSynthesis.speak(n),window.setTimeout(()=>{try{speechSynthesis.cancel()}catch{}},30)}catch{}};M(),x();try{speechSynthesis.onvoiceschanged=()=>{M(),x()}}catch{}document.addEventListener("pointerdown",x,{once:!0});const w=()=>{R=Date.now(),v&&(v=!1,f.hidden=!0)},se=[],ne=n=>n.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]??c),K=(n,c,S="")=>{z.querySelector(".stream-empty")?.remove();const te=document.createElement("div");te.className=`msg ${c?"self":""}`;const ye=c?t?.account?.[0]??"我":C[0]??"对",ie=S?`<div class="bub"><b class="bub-text">${ne(S)}</b><span class="tr">🎤 ${n} 秒</span></div>`:`<div class="bub voice">🎤 ${n} 秒<span class="tr">（没识别到文字）</span></div>`;te.innerHTML=`<span class="m-ava" style="background:${c?"#ff6b4a":"#7c6cf6"}">${ye}</span>${ie}`,z.appendChild(te),z.scrollTop=z.scrollHeight,S&&se.push(`${c?"我":C}：${S}`)},h=n=>{z.querySelector(".stream-empty")?.remove();const c=document.createElement("div");c.className="sys-row",c.textContent=n,z.appendChild(c),z.scrollTop=z.scrollHeight};let b=null;const U=n=>{if(!n){b?.remove(),b=null;return}z.querySelector(".stream-empty")?.remove(),b||(b=document.createElement("div"),b.className="msg self draft",b.innerHTML=`<span class="m-ava" style="background:#ff6b4a">${t?.account?.[0]??"我"}</span><div class="bub draft-bub"></div>`,z.appendChild(b));const c=b.querySelector(".draft-bub");c&&(c.textContent=n),z.scrollTop=z.scrollHeight},_=A("#r-banner");let oe;const ve=(n,c,S)=>{_.textContent=n,_.className=`rbanner ${c}`,_.hidden=!1,_.onclick=S??null,oe&&window.clearTimeout(oe),oe=window.setTimeout(()=>{_.hidden=!0},c==="strong"?9e3:6e3)},ue=["最近一件让你开心的小事","你最近在追的剧或游戏","如果能立刻去一个地方","你最近在学什么","工作或学习里最烦的事"],Y=A("#r-topic");let fe=0,le=[];const Me=A("#r-rescue-ideas"),xe=n=>{const c=ct(n);if(c)return[c.questions[0],c.followUps[0],c.phrases[1]].filter(Boolean);const S=Js[n];return S?S.questions:[]},V=()=>{fe=(fe+1)%ue.length;const n=ue[fe];Y.textContent=n,h(`已切换到话题：${n}`),le=[],I.signalSend({}),w()},G=()=>{const n=Date.now();le=le.filter(c=>n-c<6e4),le.push(n),le.length>=3&&(ve("连着卡住几次了 · 点这里换个话题","hint",V),le=[])},pe=window.setInterval(()=>{if(!o||v||Date.now()-R<8e3)return;v=!0,T.textContent=l[Math.floor(Math.random()*l.length)];const n=xe(Y.textContent??"");Me.innerHTML=n.map(c=>`<li>${c}</li>`).join(""),f.hidden=!1,G()},1e3),g=window.SpeechRecognition??window.webkitSpeechRecognition;let H=null,j=!1,X="",$="";const be=()=>{if(!(!g||H))try{const n=new g;n.lang="en-US",n.continuous=!0,n.interimResults=!0,n.onresult=c=>{const S=c;let te="";for(let ye=S.resultIndex;ye<S.results.length;ye++){const ie=S.results[ye];ie.isFinal?X=`${X} ${ie[0].transcript}`.trim():te+=ie[0].transcript}$=te.trim(),U($)},n.onerror=()=>{},n.onend=()=>{if(j)try{n.start()}catch{}},n.start(),H=n,j=!0}catch{H=null}},ge=()=>{j=!1;try{H?.stop()}catch{}H=null,X="",$="",U("")};document.querySelectorAll("[data-say]").forEach(n=>{const c=()=>r(n.dataset.say??"");n.querySelector(".say")?.addEventListener("click",S=>{S.stopPropagation(),c()}),n.addEventListener("click",c)}),A("#r-rescue-say").onclick=()=>r(T.textContent??"");let Te=null,Ce=null,je,Ee=!1,lt=0,Ne=0;const Ot=n=>{try{Te=new AudioContext;const S=Te.createMediaStreamSource(n);Ce=Te.createAnalyser(),Ce.fftSize=512,S.connect(Ce)}catch{return}const c=new Float32Array(Ce.fftSize);je=window.setInterval(()=>{if(!Ce)return;Ce.getFloatTimeDomainData(c);let S=0;for(let ie=0;ie<c.length;ie++)S+=c[ie]*c[ie];const te=Math.sqrt(S/c.length),ye=Date.now();if(te>.02)Ne=ye,w(),Ee||(Ee=!0,lt=ye);else if(Ee&&ye-Ne>600){Ee=!1;const ie=Ne-lt;if(ie>=700){const ts=String(Math.max(1,Math.round(ie/1e3))),ss=(X||$).trim();X="",$="",U(""),K(ts,!0,ss),I.signalSend({})}}},100)},Nt=()=>{je&&window.clearInterval(je),je=void 0,Ce=null,Te?.close().catch(()=>{}),Te=null,Ee=!1};let Z=null,Le=null,Ve=!1,De=[],Fe=0;const dt=()=>{const n=Z?.connectionState??"new";L.textContent=`连接：${Ys[n]??n}`},ze=()=>{Z?.close(),Z=null,Le=null},ut=async()=>{if(Z){for(const n of De)try{await Z.addIceCandidate(n)}catch{}De=[]}},Ye=()=>{ze(),Z=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]}),Le=null,Ve=!1,De=[],Z.ontrack=n=>{J.srcObject=n.streams[0]??new MediaStream([n.track]),J.muted=!F},Z.onicecandidate=n=>{n.candidate&&I.signalSend({data:n.candidate.toJSON()})},Z.onconnectionstatechange=dt,dt()};Ye();const Ue=async()=>{if(!Z)return;const n=Z.getTransceivers(),c=n.find(S=>S.mid!==null)??n[0];if(c&&(c.direction!=="sendrecv"&&(c.direction="sendrecv"),Le=c.sender,W)){const S=W.getAudioTracks()[0];S&&await Le.replaceTrack(S).catch(()=>{})}},Vt=async()=>{if(!Z||Ve)return;Ve=!0,Z.getTransceivers().length===0&&Z.addTransceiver("audio",{direction:"sendrecv"}),await Ue();const n=await Z.createOffer();await Z.setLocalDescription(n),await Ue(),await I.signalSend({data:Z.localDescription})},Ft=async(n,c)=>{if(Z){if(n==="offer"){await Z.setRemoteDescription(c),await Ue(),await ut();const S=await Z.createAnswer();await Z.setLocalDescription(S),await I.signalSend({data:Z.localDescription})}else if(n==="answer")await Z.setRemoteDescription(c),await Ue(),await ut();else if(n==="ice")if(Z.remoteDescription)try{await Z.addIceCandidate(c)}catch{}else De.push(c);else if(n==="retry")Ye();else if(n==="bubble"){const S=c;K(String(S.seconds??1),!1,typeof S.text=="string"?S.text:""),w()}else if(n==="topic"){const S=c;S.name&&(Y.textContent=S.name,h(`对方切换了话题：${S.name}`),w())}}};let pt=!1,ht=!1;const Je=n=>{ht||(ht=!0,A("#left-text").textContent=n,A("#left-mask").hidden=!1)},mt=async()=>{if(!d)return;const n=await I.roomState(e,s);if(!n.ok){Je("房间已结束");return}const c=n.data.room,S=n.data.role==="host";if(i=c.mode==="stretch"?"stretch":"chill",c.topic&&Y.textContent!==c.topic&&(Y.textContent=c.topic),n.data.role==="none"){Je("你已不在这个房间里");return}const te=S?c.guest?.account:c.host.account;if(te&&(C=te),A("#r-peer").textContent=c.guest?`对方已进入：${te??""}`:"等待对方进入…",c.guest&&(pt=!0),S&&pt&&!c.guest){Je("对方已离开房间");return}c.startedAt&&!o&&(o=c.startedAt,a=window.setInterval(zt,1e3)),S&&c.guest&&await Vt();const ye=await I.signalPoll(e,Fe);if(ye.ok)for(const ie of ye.data.messages)Fe=Math.max(Fe,ie.seq),ie.from!==s&&await Ft(ie.kind,ie.data)};let vt=!1,ft=!1;const zt=()=>{if(!o)return;const n=Math.floor((Date.now()-o)/1e3);A("#r-clock").textContent=et(n),A("#r-bar").style.width=`${Math.min(100,n/u*100)}%`,!vt&&n>=y&&(vt=!0,ve("已聊满最低时间，保持住","soft")),!ft&&n>=u&&(ft=!0,ve(`${q} 分钟达成，这次练得很扎实 🎉`,"strong"),h(`🎉 达到目标时间：${q} 分钟`))},Ke=async()=>{Nt(),ge(),W?.getTracks().forEach(n=>n.stop()),W=null,N=!1,Le&&await Le.replaceTrack(null).catch(()=>{}),B.textContent="麦克风",ee()};B.onclick=async()=>{if(N){await Ke();return}try{if(!navigator.mediaDevices?.getUserMedia){E.textContent="这个浏览器不支持麦克风";return}W=await navigator.mediaDevices.getUserMedia({audio:!0});const n=W.getAudioTracks()[0];Le&&await Le.replaceTrack(n),Ot(W),be(),N=!0,B.textContent="关闭麦克风",ee()}catch(n){const c=n instanceof DOMException?n.name:"";E.textContent=c==="NotAllowedError"?"你拒绝了麦克风权限：点地址栏左边的锁，把麦克风改成允许":c==="NotFoundError"?"没检测到麦克风设备":"开启麦克风失败，看控制台报错"}},O.onclick=()=>{F=!F,J.muted=!F,O.textContent=F?"听筒已开":"听筒",ee()},A("#r-retry").onclick=()=>{Ye(),I.signalSend({})},A("#r-switch").onclick=()=>V();const Ge=A("#save-mask"),Yt=A("#sum-meta"),Pe=A("#sum-comment"),Jt=A("#peer-box"),bt=A("#peer-rows"),gt=A("#peer-comment"),Kt=[{key:"fluency",label:"流利度"},{key:"pronunciation",label:"发音"},{key:"vocabulary",label:"词汇"},{key:"content",label:"内容"}],qe={fluency:0,pronunciation:0,vocabulary:0,content:0},yt=()=>{bt.innerHTML=Kt.map(n=>`<div class="peer-row">
        <span>${n.label}</span>
        <span class="peer-stars">${[1,2,3,4,5].map(c=>`<button class="star ${qe[n.key]>=c?"on":""}" type="button" data-dim="${n.key}" data-n="${c}">★</button>`).join("")}</span>
      </div>`).join(""),bt.querySelectorAll(".star").forEach(n=>{n.onclick=()=>{const c=n.dataset.dim??"";qe[c]=Number(n.dataset.n??0),yt()}})},Gt=()=>{const n=C!=="对方"&&C.length>0;Jt.hidden=!n;const c=A("#peer-inbox");if(c.hidden=!n,!n)return;yt(),Xt(),A("#peer-send").onclick=async()=>{const te=A("#peer-send");te.disabled=!0;const ye=await I.peerReview({from:t.account,fluency:qe.fluency||3,pronunciation:qe.pronunciation||3,vocabulary:qe.vocabulary||3,content:qe.content||3,comment:gt.value.trim()});te.textContent=ye.ok?"已提交":"提交失败",ye.ok&&(gt.value="")};const S=A("#friend-add");S.onclick=async()=>{S.disabled=!0;const te=await I.friendRequest({account:t.account});S.textContent=te.ok?te.data.accepted?"已成为好友":"请求已发出":te.error},I.userView(C,t.account).then(te=>{te.ok&&te.data.isFriend&&(S.textContent="已是好友",S.disabled=!0)})};let Ae;const Zt=n=>{const c=A("#peer-inbox-body");if(c){if(!n){c.innerHTML='<p class="peer-wait">对方还没给你评价，提交后这里会自动出现。</p>';return}c.innerHTML=`
      <div class="peer-stars-line">${"★".repeat(Math.round(n.fluency))}${"☆".repeat(Math.max(0,5-Math.round(n.fluency)))} 流利 · ${Ze(n.pronunciation)} 发音</div>
      <div class="peer-stars-line">${Ze(n.vocabulary)} 词汇 · ${Ze(n.content)} 内容</div>
      ${n.comment?`<p class="peer-comment-text">「${ne(n.comment)}」</p>`:""}`}},Ze=n=>`${"★".repeat(Math.round(n))}${"☆".repeat(Math.max(0,5-Math.round(n)))}`,Xt=()=>{window.clearInterval(Ae);const n=async()=>{const c=await I.peerLatest(t.account,C);c.ok&&(Zt(c.data.review),c.data.review&&window.clearInterval(Ae))};n(),Ae=window.setInterval(()=>{n()},3e3)},Qt=async()=>{a&&window.clearInterval(a),window.clearInterval(pe),window.clearInterval(Ae);const n=Math.max(1,Math.round((Date.now()-o)/6e4)),c=i==="stretch"?"挑战进阶":"轻松闲聊";if(Yt.textContent=`已练 ${n} 分钟 · ${c} · 话题：${Y.textContent??""}`,Ge.hidden=!1,Gt(),se.length===0){Pe.textContent="这次没有识别到文字，评语略过。";return}Pe.textContent="正在生成评语…";const S=await I.aiReview({account:t.account,topic:Y.textContent??""});S.ok?Pe.innerHTML=`<span class="rv"><b>优点</b>${ne(S.data.strength)}</span><span class="rv"><b>改进</b>${ne(S.data.improvement)}</span>`:Pe.textContent=`评语生成失败：${S.error}`},Xe=n=>{n&&se.length>0&&I.saveTranscript({account:t.account}),d=!1,Ke(),ze(),a&&window.clearInterval(a),window.clearInterval(pe),I.roomLeave({}),location.hash="#/app"},wt=()=>{if(o){Qt();return}Xe(!1)};A("#save-yes").onclick=()=>{Ge.hidden=!0,Xe(!0)},A("#save-no").onclick=()=>{Ge.hidden=!0,Xe(!1)},A("#r-copy").onclick=()=>{navigator.clipboard?.writeText(e),A("#r-copy").textContent="已复制"},A("#r-end").onclick=wt,A("#left-go").onclick=wt,mt();const es=window.setInterval(()=>{mt()},800);Oe(()=>{d=!1,Ke(),ze(),a&&window.clearInterval(a),window.clearInterval(es),window.clearInterval(pe),window.clearInterval(Ae)})}const tn=document.querySelector("#app"),At="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let _e="";function Bt(){_e=Array.from({length:4},()=>At[Math.floor(Math.random()*At.length)]).join("")}const me=e=>document.querySelector(e);function Se(e,t){t?(e.textContent=t,e.hidden=!1):(e.textContent="",e.hidden=!0)}function sn(){return`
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
  </div>`}function nn(){return`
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
            <button class="code" type="button" id="r-refresh" title="点一下换一个">${_e}</button>
          </div>
        </label>
        <p class="err" id="r-err" hidden></p>
        <button class="btn" type="submit">注册并登录</button>
        <div class="row"><a class="link" href="#/login">已有账号，去登录</a></div>
      </form>
    </div>
  </div>`}function on(){const e=me("#login-form"),t=me("#l-err");e.addEventListener("submit",async s=>{s.preventDefault();const o=e.querySelector('button[type="submit"]'),i=me("#l-account").value.trim(),a=me("#l-pass").value;if(!i||!a)return Se(t,"请输入账号和密码");o.disabled=!0;const d=await ds(i,a);if(o.disabled=!1,!d.ok)return Se(t,d.msg);Wt()}),me("#l-forgot").addEventListener("click",()=>{me("#l-note").hidden=!1})}function an(){const e=me("#reg-form"),t=me("#r-err");me("#r-refresh").addEventListener("click",()=>{Bt(),me("#r-refresh").textContent=_e}),e.addEventListener("submit",async s=>{s.preventDefault();const o=e.querySelector('button[type="submit"]'),i=me("#r-account").value.trim(),a=me("#r-pass").value,d=me("#r-pass2").value,k=me("#r-phone").value.trim(),m=me("#r-email").value.trim(),q=me("#r-code").value.trim();if(!/^[A-Za-z0-9_]{2,20}$/.test(i))return Se(t,"账号要 2–20 位字母、数字或下划线");if(a.length<6)return Se(t,"密码至少 6 位");if(a!==d)return Se(t,"两次输入的密码不一致");if(!/^1[3-9]\d{9}$/.test(k))return Se(t,"手机号格式不对");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m))return Se(t,"邮箱格式不对");if(q.toUpperCase()!==_e)return Se(t,"验证码不对");o.disabled=!0;const u=await ls({account:i,password:a});if(o.disabled=!1,!u.ok)return Se(t,u.msg);Wt()})}function $e(e,t){us(),tn.innerHTML=e,t()}function Wt(){const e=re();location.hash=e&&!e.assessed?"#/level":"#/app"}function _t(){const e=location.hash.replace(/^#\/?/,""),[t="login",s=""]=e.split("/");if(t==="register"){Bt(),$e(nn(),an);return}if((t==="app"||t==="me"||t==="level"||t==="ai"||t==="friends"||t==="feed"||t==="wait"||t==="join"||t==="room")&&!re()){location.hash="#/login";return}if(t==="feed"){$e(Vs(),Fs);return}if(t==="friends"){$e(Ws(),_s);return}if(t==="ai"){$e(Us(),Ps);return}if(t==="level"){$e(Rs(),js);return}if(t==="app"){const i=re();if(i&&!i.assessed){location.hash="#/level";return}$e(gs(),ys);return}if(t==="me"){$e(Cs(),Ms);return}if(t==="wait"&&s){$e(Ks(s),()=>Gs(s));return}if(t==="join"){$e(Zs(),Xs);return}if(t==="room"&&s){$e(Qs(s),()=>en(s));return}$e(sn(),on)}window.addEventListener("hashchange",_t);_t();{const e=document.createElement("div");e.className="demo-banner",e.textContent="静态演示版 · 演示账号 demo / 123456 · 房间与语音需在本地运行完整版",document.body.prepend(e),document.body.classList.add("has-demo-banner")}
