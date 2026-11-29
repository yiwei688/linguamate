(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();const qe=[{account:"demo",password:"123456",level:"B1",tags:["电影迷","慢热型"],assessed:1,levelComment:"表达连贯、语法基本准确；建议多补充细节，并注意过去时的动词形式。",selfDesc:"大三学生，想练口语但容易紧张"},{account:"test",password:"123456",level:"B2",tags:["科技控","破冰者"],assessed:1}],Qe=[{name:"Mia",level:"B1",color:"#7c6cf6",tags:["电影迷","倾听者"]},{name:"Leo",level:"B1",color:"#12b3a6",tags:["科技控","破冰者"]},{name:"Sara",level:"B2",color:"#ff6b4a",tags:["社会派","深聊派"]},{name:"Ken",level:"A2",color:"#f0a91b",tags:["旅行党","慢热型"]},{name:"Ivy",level:"B1",color:"#0ea5e9",tags:["电影迷","深聊派"]},{name:"Noah",level:"B2",color:"#8b5cf6",tags:["科技控","短平快"]},{name:"Zoe",level:"A2",color:"#ef4444",tags:["旅行党","破冰者"]},{name:"Tom",level:"B2",color:"#14b8a6",tags:["社会派","倾听者"]},{name:"Lily",level:"B1",color:"#d946ef",tags:["读书人","慢热型"]},{name:"Owen",level:"A2",color:"#64748b",tags:["游戏党","倾听者"]},{name:"Emma",level:"B1",color:"#f59e0b",tags:["美食家","破冰者"]},{name:"Ryan",level:"B2",color:"#3b82f6",tags:["音乐虫","深聊派"]}],Et=864e5;function wt(e){const t=[];for(let n=0;n<20;n++){const o=Qe[n%Qe.length],i=4+n*3%11;t.push({partner:o.name,minutes:i,at:Date.now()-n*Et-36e5,mode:n%3===0?"stretch":"chill",tags:o.tags})}return e==="demo"?t:t.slice(0,4)}const et=new Map([["demo",wt("demo")],["test",wt("test")]]),tt=new Map([["demo",[{source:"room",topic:"最近一次旅行",strength:"能用具体细节支撑观点，表达自然。",improvement:"多用连接词把句子串起来，减少短句堆叠。",at:Date.now()-864e5}]]]),es=new Set(["破冰者","慢热型","倾听者","深聊派"]);function ts(e){const t=qe.find(d=>d.account===e);if(!t)return{ok:!1,error:"账号不存在"};const n=et.get(e)??[],o=new Map;for(const d of n)for(const g of d.tags)es.has(g)||o.set(g,(o.get(g)??0)+d.minutes);const i=[...o.entries()].map(([d,g])=>({tag:d,minutes:g})).sort((d,g)=>g.minutes-d.minutes),r=n.reduce((d,g)=>d+g.minutes,0),l=n.reduce((d,g)=>Math.max(d,g.minutes),0),y=new Set(n.map(d=>d.partner)).size,f=[...new Set(n.map(d=>new Date(d.at).toISOString().slice(0,10)))].sort().reverse();let x=f.length?1:0;for(let d=1;d<f.length;d++){const g=new Date(`${f[d-1]}T00:00:00Z`).getTime(),B=new Date(`${f[d]}T00:00:00Z`).getTime();if(g-B===Et)x++;else break}return{ok:!0,data:{user:{account:t.account,level:t.level,tags:t.tags,levelComment:t.levelComment??"",selfDesc:t.selfDesc??""},stats:{totalMinutes:r,sessions:n.length},lastReview:(tt.get(t.account)??[]).sort((d,g)=>g.at-d.at)[0]??null,recent:n.slice(0,20),topics:i,badges:[{id:"first",title:"第一次开口",unlocked:n.length>=1},{id:"streak5",title:"连续 5 天",unlocked:x>=5},{id:"ten",title:"10 分钟不冷场",unlocked:l>=10},{id:"stretch",title:"完成进阶挑战",unlocked:n.some(d=>d.mode==="stretch")},{id:"min300",title:"累计 300 分钟",unlocked:r>=300},{id:"friends3",title:"交到 3 个语伴",unlocked:y>=3},{id:"b2",title:"等级升到 B2",unlocked:t.level==="B2"},{id:"review20",title:"回看 20 次",unlocked:!1}]}}}const yt={A2:1,B1:2,B2:3},ss=4;function ns(e,t,n){return Qe.map(o=>({name:o.name,level:o.level,color:o.color,tags:o.tags,shared:o.tags.filter(i=>t.includes(i)),diff:o.tags.filter(i=>!t.includes(i)),online:!1})).filter(o=>e==="chill"?o.shared.length>0:o.diff.length===o.tags.length||(yt[o.level]??0)>(yt[n]??0))}async function os(e,t){const[n,o=""]=e.split("?"),i=new URLSearchParams(o),r=t??{};if(n==="/login"){const l=String(r.account??""),y=String(r.password??""),f=qe.find(x=>x.account===l);return!f||f.password!==y?{ok:!1,error:"账号或密码错误（演示账号 demo / 123456）"}:{ok:!0,data:{ok:!0,user:{account:f.account,level:f.level,tags:f.tags,assessed:f.assessed}}}}if(n==="/level/assess")return{ok:!1,error:"静态演示模式：模型评分需要本地服务器"};if(n==="/level"){const l=String(r.account??""),y=qe.find(c=>c.account===l);if(!y)return{ok:!1,error:"账号不存在"};const f=(c,u,H)=>Math.max(u,Math.min(H,c)),x=c=>typeof c=="number"&&Number.isFinite(c)?c:0,d=typeof r.readingAccuracy=="number"?Math.round(f(r.readingAccuracy,0,100)):null,B=(Array.isArray(r.answers)?r.answers:[]).slice(0,4).map(c=>{const u=c??{};return{seconds:x(u.seconds),words:x(u.words),pauses:x(u.pauses)}}),T=B.reduce((c,u)=>c+u.seconds,0),M=B.reduce((c,u)=>c+u.words,0),P=B.reduce((c,u)=>c+u.pauses,0),_=T/60,Q=_>0?P/_:12,O=_>0?M/_:0,Y=Math.round(f(100-Q*8,20,95)),V=Math.round(f(O/1.5,20,95)),ie=B.filter(c=>c.seconds>=8).length,F=B.length===0?30:Math.round(30+ie/B.length*70),b=Math.round(d===null?Y*.4+V*.3+F*.3:d*.35+Y*.25+V*.2+F*.2),q=b>=80?"B2":b>=55?"B1":"A2",R=[...Array.isArray(r.interests)?r.interests.filter(c=>typeof c=="string"&&c.length>0):[],r.social,r.rhythm].filter(c=>typeof c=="string"&&c.length>0);y.level=q,y.tags=R;const m=r.assess;if(typeof m?.comment=="string"){y.levelComment=m.comment;const c=tt.get(l)??[];c.push({source:"level",topic:"初始定级",strength:"",improvement:m.comment,at:Date.now()}),tt.set(l,c)}return y.selfDesc=String(r.selfDesc??""),y.assessed=1,{ok:!0,data:{ok:!0,level:q,tags:R,scores:{accuracy:d,fluency:Y,rate:V,completion:F,overall:b}}}}if(n==="/register"){const l=String(r.account??"");if(qe.some(f=>f.account===l))return{ok:!1,error:"该账号已被注册（演示模式只存在浏览器里）"};const y={account:l,password:String(r.password??""),level:"B1",tags:[],assessed:0};return qe.push(y),et.set(l,[]),{ok:!0,data:{ok:!0,user:{account:l,level:y.level,tags:y.tags,assessed:0}}}}if(n==="/partners"){const l=i.get("mode")??"chill",y=(i.get("tags")??"").split(",").filter(Boolean),f=i.get("level")??"B1",x=Number(i.get("offset")??0)||0,d=ns(l,y,f),g=d.length?x%d.length:0;return{ok:!0,data:{ok:!0,partners:[...d.slice(g),...d.slice(0,g)].slice(0,ss),total:d.length,realCount:0}}}if(n==="/profile")return ts(i.get("account")??"");if(n==="/practices"&&t===void 0){const l=i.get("account")??"";return{ok:!0,data:{ok:!0,practices:et.get(l)??[]}}}return n.startsWith("/friends")||n.startsWith("/users")||n==="/peer-review"?{ok:!1,error:"静态演示模式：好友和互评需要本地服务器"}:n==="/messages"?{ok:!1,error:"静态演示模式：私信需要本地服务器"}:n.startsWith("/ai")?{ok:!1,error:"静态演示模式：AI 练习需要本地服务器（和 API key）"}:{ok:!1,error:"静态演示模式：这个功能需要本地服务器（房间、语音、匹配队列）"}}async function j(e,t){return os(e,t)}const $={register:e=>j("/register",e),login:e=>j("/login",e),levelAssess:e=>j("/level/assess",e),level:e=>j("/level",e),partners:(e,t,n,o,i=0,r="")=>j(`/partners?mode=${encodeURIComponent(t)}&tags=${encodeURIComponent(n.join(","))}&level=${encodeURIComponent(o)}&offset=${i}&account=${encodeURIComponent(e)}&topic=${encodeURIComponent(r)}`),practices:e=>j(`/practices?account=${encodeURIComponent(e)}`),addPractice:e=>j("/practices",e),profile:e=>j(`/profile?account=${encodeURIComponent(e)}`),roomInvite:e=>j("/room/invite",e),roomJoin:e=>j("/room/join",e),roomState:(e,t)=>j(`/room/state?roomId=${encodeURIComponent(e)}&clientId=${encodeURIComponent(t)}`),roomLeave:e=>j("/room/leave",e),queueJoin:e=>j("/queue",e),queueLeave:e=>j("/queue/leave",e),presence:e=>j("/presence",e),inviteSend:e=>j("/invite",e),invites:e=>j(`/invites?account=${encodeURIComponent(e)}`),inviteRespond:e=>j("/invite/respond",e),roomCreate:e=>j("/room/create",e),saveTranscript:e=>j("/transcript",e),aiStatus:()=>j("/ai/status"),aiSession:e=>j("/ai/session",e),aiChat:e=>j("/ai/chat",e),aiReview:e=>j("/ai/review",e),friends:e=>j(`/friends?account=${encodeURIComponent(e)}`),friendRequest:e=>j("/friends/request",e),friendRespond:e=>j("/friends/respond",e),friendRemove:e=>j("/friends/remove",e),friendSearch:(e,t)=>j(`/friends/search?q=${encodeURIComponent(e)}&account=${encodeURIComponent(t)}`),userView:(e,t)=>j(`/users/view?account=${encodeURIComponent(e)}&viewer=${encodeURIComponent(t)}`),peerReview:e=>j("/peer-review",e),peerLatest:(e,t)=>j(`/peer-review/latest?to=${encodeURIComponent(e)}&from=${encodeURIComponent(t)}`),messages:(e,t)=>j(`/messages?account=${encodeURIComponent(e)}&with=${encodeURIComponent(t)}`),sendMessage:e=>j("/messages",e),signalSend:e=>j("/signal",e),signalPoll:(e,t)=>j(`/signal?roomId=${encodeURIComponent(e)}&since=${t}`)},nt="linguamate.session";function he(){const e=localStorage.getItem(nt);if(!e)return null;try{return JSON.parse(e)}catch{return null}}function ot(e){localStorage.setItem(nt,JSON.stringify(e))}function as(e){const t=he();if(!t)return null;const n={...t,...e};return ot(n),n}function qt(){localStorage.removeItem(nt)}async function is(e){const t=await $.register(e);return t.ok?(ot(t.data.user),{ok:!0}):{ok:!1,msg:t.error}}async function rs(e,t){const n=await $.login({account:e,password:t});return n.ok?(ot(n.data.user),{ok:!0}):{ok:!1,msg:n.error}}const kt="lm.client";function ye(){let e=sessionStorage.getItem(kt);return e||(e=crypto.randomUUID(),sessionStorage.setItem(kt,e)),e}let st=[];function We(e){st.push(e)}function cs(){for(const e of st)try{e()}catch{}st=[]}const ls={最近一次旅行:{title:"最近一次旅行",words:["trip","scenery","crowded","get away","book a ticket","local food"],phrases:["I went to … for a few days.","The thing I remember most is …","I'd go back tomorrow if I could."],questions:["Where did you go and who did you go with?","Was there anything you would do differently?"],sample:"Last spring I went to a small town near the mountains with two friends. We stayed for three days and mostly walked around. The thing I remember most is the morning market — it was noisy but the food was amazing. I would go back, but next time I would go on a weekday.",tips:["trip 的 /tr/ 不要读成「吹」","scenery 重音在第一个音节"],background:"小城/小镇话题在英国口语里很常见，说具体细节比说形容词更容易听懂。",followUps:["Would you go again?","Do you prefer cities or small towns?"]},你最近在追的剧:{title:"你最近在追的剧",words:["episode","plot","character","hooked","recommend","binge-watch"],phrases:["I'm three episodes in and already hooked.","The plot is simple, but the acting carries it.","No spoilers, I promise."],questions:["What are you watching right now?","Would you recommend it to a beginner?"],sample:"I'm watching a crime series at the moment. I'm only three episodes in, but I'm already hooked. The plot is not very original, but the main character is really well written. I'd recommend it if you like slow stories.",tips:["character 的 ch 读 /k/","hooked 结尾的 /t/ 要轻"],background:"聊剧最容易冷场在「剧名」——准备一句剧情概括比记住剧名更有用。",followUps:["Who is your favourite character?","Do you watch with subtitles?"]},一个让你开心的周末:{title:"一个让你开心的周末",words:["weekend","sleep in","hang out","unexpected","make my day","chill"],phrases:["I slept in and then …","Out of nowhere, …","It still makes me smile."],questions:["What did you do last weekend?","What makes a weekend good for you?"],sample:"Last weekend I did almost nothing, and that was the point. I slept in, made a late breakfast, and then walked to a park nearby. Out of nowhere, I met a friend I had not seen for months. We just sat and talked for two hours.",tips:["slept 的 /pt/ 连读要轻","weekend 重音在第一音节"],background:"「什么都不做」也是好答案，比硬编行程更自然。",followUps:["Do you prefer busy or quiet weekends?","What did you do on Sunday?"]},你最拿手的一道菜:{title:"你最拿手的一道菜",words:["recipe","ingredient","stir-fry","season","boil","taste"],phrases:["It only takes about ten minutes.","The key is to …","I learned it from …"],questions:["What can you cook well?","How did you learn to make it?"],sample:"The one thing I can cook well is tomato and egg noodles. It only takes about ten minutes. The key is to stir-fry the egg first, then take it out before you cook the tomato. I learned it from my mother, and I still make it the same way.",tips:["ingredient 重音在第二个音节","recipe 读 /ˈresəpi/，不是「瑞赛普」"],background:"讲菜谱时用 first / then / after that，比背单词更像「会说」。",followUps:["Is it easy for a beginner?","What food do you miss from home?"]},通勤路上你做什么:{title:"通勤路上你做什么",words:["commute","subway","traffic","podcast","on the way","rush hour"],phrases:["It takes me about … minutes.","I usually listen to …","The worst part is …"],questions:["How do you get to work or school?","What do you do on the way?"],sample:"I take the subway, and it takes about forty minutes. On the way I usually listen to a podcast or review vocabulary. The worst part is rush hour — sometimes I have to wait for two or three trains.",tips:["commute 重音在第二个音节","usually 读 /ˈjuːʒuəli/，别读成「优苏里」"],background:"通勤是雅思 part 1 高频题，说清楚「多久 + 干什么 + 最烦哪一段」就够。",followUps:["Would you rather drive?","What do you do when the train is late?"]},"手机里最常用的三个 App":{title:"手机里最常用的三个 App",words:["app","notification","screen time","useful","annoying","delete"],phrases:["I use it mostly for …","I should probably spend less time on …","It's useful but distracting."],questions:["Which apps do you use the most?","Is there one you would like to use less?"],sample:"The three apps I use most are a chat app, a map app and a video app. I use the map app mostly for commuting, and the video app when I am too tired to read. Honestly, I should spend less time on the video app. It is useful but distracting.",tips:["apps 的复数 /s/ 要出来","distracting 重音在第二个音节"],background:"这类题好答，因为例子是你自己的日常，词汇不够也能说清楚。",followUps:["Which one could you live without?","Do you turn off notifications?"]},你最近在学什么:{title:"你最近在学什么",words:["practise","struggle with","get the hang of","progress","step by step","routine"],phrases:["I've been learning it for about two months.","The hardest part is …","I try to practise a little every day."],questions:["What are you learning these days?","What is the hardest part of it?"],sample:"I've been learning English speaking for about two months. The hardest part is not grammar — it is speaking without planning first. I try to practise ten minutes every day, and I record myself once a week to hear the difference.",tips:["practise 重音在第一个音节","months 结尾的 /θs/ 别省略"],background:"「在学什么」几乎必被追问「难在哪」，先想好一句「难在哪」。",followUps:["How do you practise?","What would you like to learn next?"]},工作或学习里最烦的事:{title:"工作或学习里最烦的事",words:["deadline","handle","figure out","delay","pressure","give up"],phrases:["The most annoying thing is …","I haven't figured out how to …","I try not to give up."],questions:["What is the most annoying part of your week?","How do you usually deal with it?"],sample:"The most annoying thing for me is waiting for other people to finish their part. I cannot start until they do, so everything gets pushed back. I have not figured out a good way to handle it yet. Usually I just make a list and do what I can.",tips:["figured 的 /g/ 不要吞掉","pressure 读 /ˈpreʃə/"],background:"抱怨类话题最容易说成抱怨，加一句「我怎么处理」会显得成熟。",followUps:["Does it affect your sleep?","What would you change about it?"]},一张你舍不得删的照片:{title:"一张你舍不得删的照片",words:["photo","memory","blurry","take a picture","look back","moment"],phrases:["It's not even a good photo — it's blurry.","Whenever I look at it, I remember …","I keep it because …"],questions:["What is one photo you would never delete?","Why does it matter to you?"],sample:"It's a photo of my grandparents' kitchen, and it is honestly blurry. I took it by accident one summer. Whenever I look at it, I remember the noise and the smell of that kitchen. I keep it because nobody cooks there anymore.",tips:["photo 的 /f/ 用上牙轻碰下唇","blurry 重音在第一音节"],background:"讲照片=讲一个小故事，用「时间 + 谁 + 为什么留着」三段就够。",followUps:["Do you print photos?","Do you take many photos?"]},如果明天放假一天:{title:"如果明天放假一天",words:["day off","plan","spontaneous","somewhere","relax","waste"],phrases:["If I had a day off tomorrow, I would …","I'd probably end up …","I would not plan anything."],questions:["What would you do with a free day?","Would you plan it or just go?"],sample:"If I had a day off tomorrow, I would not plan anything. I would probably sleep in, then take a train somewhere near the city and walk around. I would end up in a small restaurant and waste the whole afternoon there.",tips:["would 的 /d/ 轻轻带出即可","I'd 读成一个音节"],background:"虚拟语气（would）用错也不影响交流，敢用就比不用强。",followUps:["Would you go alone or with someone?","What would you avoid doing?"]}},ds=["最近一次旅行","你最近在追的剧","你最拿手的一道菜","通勤路上你做什么","如果明天放假一天"],us={电影迷:["你最近在追的剧","一张你舍不得删的照片"],科技控:["手机里最常用的三个 App","你最近在学什么"],旅行党:["最近一次旅行","如果明天放假一天"],社会派:["工作或学习里最烦的事","通勤路上你做什么"],摄影:["一张你舍不得删的照片","最近一次旅行"],健身:["你最拿手的一道菜","通勤路上你做什么"],宠物:["一张你舍不得删的照片","一个让你开心的周末"],动漫:["你最近在追的剧","一张你舍不得删的照片"],咖啡:["你最拿手的一道菜","通勤路上你做什么"],露营:["最近一次旅行","如果明天放假一天"],音乐虫:["你最近在追的剧","一张你舍不得删的照片"],美食家:["你最拿手的一道菜","最近一次旅行"],游戏党:["你最近在追的剧","手机里最常用的三个 App"],读书人:["你最近在学什么","一张你舍不得删的照片"]},ps=["工作或学习里最烦的事","你最近在学什么"];function hs(e){const t=[];for(const n of e)for(const o of us[n]??[])t.includes(o)||t.push(o);for(const n of ps)t.includes(n)||t.push(n);return t.slice(0,4)}function at(e){return ls[e]??null}const ms=[],De=[{title:"最近一件让你开心的小事",en:"A small thing that made your day",tips:[{en:"Honestly, the smallest thing made my day yesterday.",cn:"说真的，昨天一件极小的事让我开心了一整天。"},{en:"It's nothing special, but it still makes me smile.",cn:"没什么特别的，但想起来还是会笑。"},{en:"I guess small things hit harder than big ones.",cn:"我觉得小事反而比大事更打动人。"},{en:"I almost missed it, but then I noticed and felt great.",cn:"我差点错过，但注意到之后心情特别好。"}]},{title:"你最近在追的剧或游戏",en:"What you are binge-watching lately",tips:[{en:"I'm three episodes in and already hooked.",cn:"我才看了三集就已经上头了。"},{en:"The plot is simple, but the acting carries it.",cn:"剧情一般，但演技撑住了。"},{en:"I'd recommend it if you like slow stories.",cn:"如果你喜欢慢节奏的故事，我推荐。"},{en:"No spoilers, I promise.",cn:"放心，我不剧透。"}]},{title:"如果能立刻去一个地方",en:"One place you would go tomorrow",tips:[{en:"If I could teleport, I would be on a beach right now.",cn:"要是能瞬移，我现在就在海滩上了。"},{en:"I have been saving a trip for months.",cn:"我为一个旅行攒了好几个月的钱。"},{en:"I prefer small towns to big cities.",cn:"比起大城市，我更喜欢小镇。"},{en:"The food is honestly half the reason.",cn:"说真的，吃占了一半的理由。"}]}],G=e=>document.querySelector(e),vs={chill:"轻松闲聊",stretch:"挑战进阶"};function Rt(e){return`
    <div class="topic-head">
      <span class="badge">今日推荐话题</span>
      <h2>${e.title}</h2>
      <p class="sub">${e.en}</p>
    </div>
    <ul class="tips">
      ${e.tips.map(t=>`<li><b>${t.en}</b><span>${t.cn}</span></li>`).join("")}
    </ul>`}function fs(){const e=he();return`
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
          <div id="topic-box">${Rt(De[0])}</div>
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
  </div>`}function bs(){const e=he(),t=e?.tags??ms,n=e?.level??"B1";let o="";const i=v=>{try{speechSynthesis.cancel();const C=new SpeechSynthesisUtterance(v);C.lang="en-US",C.rate=.9,window.setTimeout(()=>{try{speechSynthesis.speak(C)}catch{}},20)}catch{}},r=G("#stage"),l=G("#stage-head"),y=G("#modes"),f=G("#search-area"),x=G("#results"),d=G("#topic-box"),g=G("#invite-mask"),B=G("#invite-list");let T=null,M=0,P,_,Q=0,O=0,Y=0,V=0;const ie=()=>{P!==void 0&&(window.clearInterval(P),P=void 0)},F=()=>{d.innerHTML=Rt(De[Q])},b=()=>{if(!T){f.innerHTML="";return}f.innerHTML=`
      <div class="bar">
        <span class="search-dot"></span>
        <b>正在找「${vs[T]}」的语伴…</b>
        <span class="muted">已等待 <span id="wait">${M}</span> 秒</span>
        <button class="btn ghost sm" type="button" id="cancel">取消匹配</button>
      </div>
      <p class="ai-hint" id="ai-hint" ${M<15?"hidden":""}>
        还没找到合适的？<button class="link" type="button" id="ai">换 AI 练习 →</button>
      </p>`,G("#cancel").onclick=c,G("#ai").onclick=()=>{ie(),$.queueLeave({clientId:ye()}),sessionStorage.setItem("lm.ai.start",JSON.stringify({mode:T??"chill",topic:o})),location.hash="#/ai"}},q=v=>{if(v.length===0){x.innerHTML='<div class="empty-box">这个模式里现在没有人，等一会儿再试</div>';return}const C=v.length-V,A=Y>C;x.innerHTML=`
      ${A?'<div class="results-bar"><button class="btn ghost sm" type="button" id="reshuffle">换一批</button></div>':""}
      <div class="grid-mates">
        ${v.map(w=>{const fe=w.online?w.sameTopic?'<span class="shared same">同话题</span>':'<span class="shared">在线</span>':T==="chill"?`<span class="shared">共同标签 ${w.shared.length}</span>`:w.diff.length>=2?`<span class="shared diff">话题差异 ${w.diff.length}</span>`:w.diff.length===1?`<span class="shared diff">新话题 ${w.diff[0]}</span>`:'<span class="shared diff">等级更高</span>',be=w.online?`<button class="btn sm" type="button" data-invite-user="${w.name}">邀请</button>`:'<span class="muted">示例语伴</span>';return`
          <article class="mate">
            <div class="mate-head">
              <span class="ava" style="background:${w.color}">${w.name[0]}</span>
              <div><b>${w.name}</b><span class="muted">${w.level}</span></div>
              ${fe}
            </div>
            <div class="tags">
              ${w.tags.map(Se=>`<span class="tag ${w.shared.includes(Se)?"hit":""}">${Se}</span>`).join("")}
            </div>
            <div class="mate-actions">${be}</div>
          </article>`}).join("")}
      </div>`,x.querySelectorAll("[data-invite-user]").forEach(w=>{w.onclick=async()=>{if(!e)return;w.disabled=!0,w.textContent="邀请中…";const fe=await $.inviteSend({fromAccount:e.account,fromClientId:ye(),toAccount:w.dataset.inviteUser??""});if(!fe.ok){w.disabled=!1,w.textContent="邀请",x.insertAdjacentHTML("beforeend",`<div class="empty-box">${fe.error}</div>`);return}location.hash="#/wait/"+fe.data.roomId}});const K=document.querySelector("#reshuffle");K&&(K.onclick=()=>{S(O+4)})},S=async v=>{const C=T;if(!C||!e)return;const A=await $.partners(e.account,C,t,n,v,o);if(!(!T||T!==C)){if(!A.ok){x.innerHTML=`<div class="empty-box">${A.error}</div>`;return}Y=A.data.total,V=A.data.realCount,O=Y?v%Y:0,q(A.data.partners)}},R=async v=>{e&&await $.presence({account:e.account,clientId:ye()})},m=async(v,C)=>{T=v,o=C,M=0,ie(),r.classList.add("is-searching"),l.hidden=!0,y.hidden=!0,b(),x.innerHTML="";const A=document.querySelector("#wait");A&&(A.textContent="0"),P=window.setInterval(()=>{M++;const K=document.querySelector("#wait");K&&(K.textContent=String(M)),M===15&&b()},1e3),O=0,Y=0,V=0,await R(),await S(0),window.clearInterval(_),_=window.setInterval(()=>{T&&S(O)},3e3)};function c(){ie(),window.clearInterval(_),T&&$.queueLeave({clientId:ye()}),T=null,M=0,O=0,Y=0,V=0,f.innerHTML="",x.innerHTML="",r.classList.remove("is-searching"),l.hidden=!1,y.hidden=!1,R()}const u=v=>{if(e){if(v.length===0){g.hidden=!0,B.innerHTML="";return}g.hidden=!1,B.innerHTML=v.map(C=>`
        <div class="invite-row" data-invite="${C.id}">
          <b class="invite-name">${C.from}</b>
          <div class="tags">
            ${C.tags.map(A=>`<span class="tag ${t.includes(A)?"hit":""}">${A}</span>`).join("")}
          </div>
          <div class="invite-row-actions">
            <button class="btn sm" type="button" data-accept="${C.id}">接受</button>
            <button class="btn ghost sm" type="button" data-decline="${C.id}">拒绝</button>
          </div>
        </div>`).join(""),B.querySelectorAll("[data-accept]").forEach(C=>{C.onclick=async()=>{const A=await $.inviteRespond({inviteId:C.dataset.accept??"",account:e.account,clientId:ye()});A.ok&&A.data.roomId&&(g.hidden=!0,location.hash="#/room/"+A.data.roomId)}}),B.querySelectorAll("[data-decline]").forEach(C=>{C.onclick=async()=>{await $.inviteRespond({inviteId:C.dataset.decline??"",account:e.account,clientId:ye()}),await H()}})}},H=async()=>{if(!e)return;const v=await $.invites(e.account);v.ok&&u(v.data.invites)},L=G("#prep-mask"),Z=G("#prep-title"),W=G("#prep-body"),ne=G("#prep-actions");let ee,le="match",p="chill",h="";const E=()=>{window.clearInterval(ee),L.hidden=!0,W.innerHTML="",ne.innerHTML=""};G("#prep-close").onclick=()=>{E(),R()};const U=async(v,C)=>{if(!e)return;const A=await $.roomCreate({account:e.account,clientId:ye()});if(!A.ok){x.innerHTML=`<div class="empty-box">${A.error}</div>`;return}location.hash="#/room/"+A.data.roomId},te=()=>{const v=h,C=p,A=le;E(),A==="create"?U():m(C,v)},me=()=>{const v=at(h);if(!v){W.innerHTML='<p class="muted">这个话题还没有预习内容</p>';return}W.innerHTML=`
      <div class="prep-scroll">
        <div class="prep-line"><h5>背景</h5><p>${v.background}</p></div>
        <div class="prep-line"><h5>6 个词</h5><div class="words">${v.words.map(w=>`<button class="word" type="button" data-say="${w}">${w}</button>`).join("")}</div></div>
        <div class="prep-line"><h5>3 个句型</h5>${v.phrases.map(w=>`<div class="phrase" data-say="${w}"><span class="en">${w}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
        <div class="prep-line"><h5>示范回答</h5><div class="phrase" data-say="${v.sample}"><span class="en">${v.sample}</span><button class="say" type="button">🔊</button></div></div>
        <div class="prep-line"><h5>发音提醒</h5><ul class="prep-list">${v.tips.map(w=>`<li>${w}</li>`).join("")}</ul></div>
        <div class="prep-line"><h5>可以问对方</h5>${v.questions.map(w=>`<div class="phrase" data-say="${w}"><span class="en">${w}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
        <div class="prep-line"><h5>可能被追问</h5><ul class="prep-list">${v.followUps.map(w=>`<li>${w}</li>`).join("")}</ul></div>
      </div>
      <p class="prep-tip">点 🔊 听读音；再点同一个可以停止朗读。</p>`;let C=null;W.querySelectorAll("[data-say]").forEach(w=>{w.onclick=fe=>{if(fe.stopPropagation(),C===w&&speechSynthesis.speaking){speechSynthesis.cancel(),C=null;return}C=w,i(w.dataset.say??"")}});let A=20;const K=()=>{ne.innerHTML=`
        <button class="btn ghost sm" id="prep-skip" type="button">跳过预习</button>
        <button class="btn sm" id="prep-go" type="button" ${A>0?"disabled":""}>${A>0?`开始（${A}s）`:"开始"}</button>`,G("#prep-skip").onclick=te,G("#prep-go").onclick=te};K(),window.clearInterval(ee),ee=window.setInterval(()=>{A-=1,A<=0&&(A=0,window.clearInterval(ee)),K()},1e3)},de=(v,C)=>{le=C,p=v;const A=v==="chill"?ds:hs(t);Z.textContent=v==="chill"?"轻松闲聊：先选一个话题":"挑战进阶：按你的标签推荐",ne.innerHTML="",W.innerHTML=`
      <p class="prep-note">选好话题后先看预习素材，20 秒后可开始（也可跳过）。</p>
      <div class="topic-grid">
        ${A.map(K=>`<button class="topic-card" type="button" data-topic="${K}">${K}</button>`).join("")}
      </div>`,W.querySelectorAll("[data-topic]").forEach(K=>{K.onclick=()=>{h=K.dataset.topic??A[0],Z.textContent=h,me()}}),L.hidden=!1},N=G("#room-menu");let ve;const re=()=>{window.clearTimeout(ve),N.classList.add("open")},Le=()=>{window.clearTimeout(ve),ve=window.setTimeout(()=>N.classList.remove("open"),800)},Ie=()=>{window.clearTimeout(ve),N.classList.remove("open")};N.addEventListener("mouseenter",re),N.addEventListener("mouseleave",Le),document.addEventListener("click",Ie),G("#room-menu-btn").onclick=v=>{v.stopPropagation(),N.classList.toggle("open")};const D=G("#new-room-mask");document.querySelectorAll("[data-room]").forEach(v=>{v.onclick=()=>{if(v.dataset.room==="join"){location.hash="#/join";return}D.hidden=!1}}),D.querySelectorAll("[data-new-mode]").forEach(v=>{v.onclick=()=>{D.hidden=!0,de(v.dataset.newMode??"chill","create")}}),G("#new-room-cancel").onclick=()=>{D.hidden=!0},G("#lobby-logout").onclick=()=>{qt(),location.hash="#/login"},G("#topic-next").onclick=()=>{if(De.length<2)return;let v=Q;for(;v===Q;)v=Math.floor(Math.random()*De.length);Q=v,F()},y.querySelectorAll(".mode").forEach(v=>{v.onclick=()=>de(v.dataset.mode??"chill","match")});const z=window.setInterval(()=>{R()},3e3),ue=window.setInterval(()=>{H()},2e3);R(),H(),We(()=>{window.clearInterval(z),window.clearInterval(ue),window.clearInterval(_),window.clearTimeout(ve),document.removeEventListener("click",Ie),N.removeEventListener("mouseenter",re),N.removeEventListener("mouseleave",Le),ie(),R()})}const $t=e=>document.querySelector(e),It=["#7c6cf6","#12b3a6","#ff6b4a","#f0a91b","#0ea5e9","#8b5cf6","#ef4444","#14b8a6"];function gs(e){let t=0;for(const n of e)t+=n.charCodeAt(0);return It[t%It.length]}function it(e){const t=new Date(e);return`${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}const Be=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t),ws={room:"真人练习",ai:"AI 练习",level:"初始定级"};function ys(e){if(!e)return`<div class="review-card">
      <div class="review-head"><b>评语</b></div>
      <p class="review-empty">还没有评语。完成一次练习或重新定级后，这里会显示最近一次的建议。</p>
    </div>`;const t=ws[e.source]??"练习";return`<div class="review-card">
    <div class="review-head">
      <b>评语</b>
      <span class="review-meta">${it(e.at)} · ${t}${e.topic?` · ${Be(e.topic)}`:""}</span>
    </div>
    ${e.strength?`<div class="rv"><b>优点</b><span>${Be(e.strength)}</span></div>`:""}
    <div class="rv"><b>改进</b><span>${Be(e.improvement)}</span></div>
  </div>`}function ks(e){if(e.length===0)return'<div class="empty-box">还没有练习记录，去大厅找一个语伴吧</div>';const t=[];let n=-1;for(const o of e.slice(0,20)){const i=new Date(o.at).getFullYear();i!==n&&(t.push(`<li class="year-row">${i} 年</li>`),n=i);const r=o.mode==="chill"?'<span class="mode-badge chill">闲聊</span>':o.mode==="stretch"?'<span class="mode-badge stretch">进阶</span>':"";t.push(`<li class="p-row">
      <span class="r-date">${it(o.at)}</span>
      <span class="r-who">${o.partner}</span>
      ${r}
      <span class="r-min ${o.minutes<3?"short":""}">${o.minutes} 分钟</span>
      <span class="r-tags">${o.tags.map(l=>`<i>${l}</i>`).join("")}</span>
    </li>`)}return`<ul class="recent-list">${t.join("")}</ul>`}const $s={电影迷:"影视",科技控:"科技",旅行党:"旅行",社会派:"社会",音乐虫:"音乐",美食家:"美食",游戏党:"游戏",读书人:"读书"};function Is(e){const t=e.length,n=300,o=150,i=100,r=Math.max(...e.map(T=>T.minutes),1),l=(T,M)=>{const P=-Math.PI/2+T*2*Math.PI/t;return[o+Math.cos(P)*M,o+Math.sin(P)*M]},y=[.25,.5,.75,1].map(T=>`<polygon points="${e.map((M,P)=>l(P,i*T).join(",")).join(" ")}" fill="none" stroke="#e6e7eb" />`).join(""),f=e.map((T,M)=>{const[P,_]=l(M,i);return`<line x1="${o}" y1="${o}" x2="${P}" y2="${_}" stroke="#e6e7eb" />`}).join(""),x=e.map(T=>T.minutes>0?Math.max(i*.1,T.minutes/r*i):0),d=e.map((T,M)=>l(M,x[M]).join(",")).join(" "),g=e.map((T,M)=>{const[P,_]=l(M,x[M]);return`<circle cx="${P}" cy="${_}" r="3" fill="#12b3a6" />`}).join(""),B=e.map((T,M)=>{const[P,_]=l(M,i+26);return`<text x="${P}" y="${_}" text-anchor="middle" dominant-baseline="middle" font-size="11" fill="#6b7280">${$s[T.tag]??T.tag}</text>`}).join("");return`<svg class="radar" width="${n}" height="${n}" viewBox="0 0 ${n} ${n}">
    ${y}${f}
    <polygon points="${d}" fill="rgba(18,179,166,0.16)" stroke="#12b3a6" stroke-width="2" stroke-linejoin="round" />
    ${g}${B}
  </svg>`}function Ss(e){if(e.length===0)return'<div class="empty-box">还没有练习记录，聊过一次就会有图</div>';if(e.length<3)return`<ul class="topic-bars">${e.map(n=>`<li><span>${n.tag}</span><b>${n.minutes} 分钟</b></li>`).join("")}</ul>`;const t=e.slice(0,3).map(n=>`${n.tag} ${n.minutes}′`).join(" · ");return`<div class="radar-wrap">${Is(e)}</div><p class="topic-top">聊得最多：${t}</p>`}function xs(e){const t=e.user,n=e.recent??[],o=e.topics??[],i=e.badges??[],r=n.length?it(n[0].at):"—";return`
    <section class="card pcard">
      <div class="pcard-head">
        <span class="ava big" style="background:${gs(t.account)}">${t.account[0]}</span>
        <div class="pcard-who">
          <h1>${t.account}</h1>
          <span class="level-badge">${t.level}</span>
        </div>
      </div>

      <div class="tags">
        ${t.tags.map(l=>`<span class="tag">${l}</span>`).join("")}
      </div>

      ${ys(e.lastReview)}

      ${t.selfDesc?`<p class="self-desc">${Be(t.selfDesc)}</p>`:""}

      <div class="stats">
        <div class="stat"><b>${e.stats.totalMinutes}</b><span>累计练习分钟</span></div>
        <div class="stat"><b>${e.stats.sessions}</b><span>练习次数</span></div>
        <div class="stat"><b>${r}</b><span>最近一次</span></div>
      </div>
    </section>

    <section class="card recent">
      <h2>最近练习</h2>
      ${ks(n)}
    </section>

    <section class="card growth">
      <h2>成长图谱</h2>
      <p class="sub">按聊过的话题统计（分钟）</p>
      ${Ss(o)}
    </section>

    <section class="card badges-card">
      <h2>成就墙</h2>
      <div class="badge-grid">
        ${i.map(l=>`<div class="badge ${l.unlocked?"":"lock"}"><b>${l.title}</b><span>${l.unlocked?"已解锁":"未解锁"}</span></div>`).join("")}
      </div>
    </section>`}function Ts(){return`
  <div class="profile">
    <div class="profile-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <a class="pill-link" href="#/app">返回大厅</a>
        <a class="pill-link" href="#/friends">好友</a>
        <button class="link-quit" type="button" id="profile-logout">退出</button>
      </div>
    </div>

    <div id="profile-body">
      ${he()?'<div class="card"><div class="empty-box">正在加载…</div></div>':'<div class="card"><div class="empty-box">未登录</div></div>'}
    </div>
  </div>`}function Ls(){const e=$t("#profile-body"),t=he();if($t("#profile-logout").onclick=()=>{qt(),location.hash="#/login"},!t)return;(async()=>{const o=await $.profile(t.account);if(!o.ok){e.innerHTML=`<div class="card"><div class="empty-box">${o.error}</div></div>`;return}try{e.innerHTML=xs(o.data)}catch(i){console.error("[profile] 渲染失败",i),e.innerHTML='<div class="card"><div class="empty-box">页面数据不完整，刷新试试；还不行就把这里的情况告诉开发者</div></div>'}})()}const we=e=>document.querySelector(e),St=45,Ze=20,xt="My name is Alex and I live in a small city near the sea. On weekdays I study in the morning and work in a small cafe in the afternoon. In the evening I usually go running by the river, and then I read for half an hour before bed.",Tt=["What do you usually do on a normal weekday?","What is one thing you would like to change about your daily routine?"],Cs=["电影迷","科技控","旅行党","社会派"],Ms=["破冰者","慢热型","倾听者"],As=["短平快","深聊派"];function Es(){return`<div class="level-shell">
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
  </div>`}function qs(e,t,n=12){return new Promise(o=>{const i=document.createElement("div");i.className="mask",i.innerHTML=`<div class="modal ask-modal">
      <h3>${e}</h3>
      <input id="ask-input" maxlength="${n}" placeholder="${t}" />
      <div class="ask-actions">
        <button class="btn ghost sm" type="button" data-cancel>取消</button>
        <button class="btn sm" type="button" data-ok>确定</button>
      </div>
    </div>`,document.body.appendChild(i);const r=i.querySelector("#ask-input"),l=y=>{i.remove(),o(y)};r.focus(),i.querySelector("[data-ok]").addEventListener("click",()=>l(r.value.trim()||null)),i.querySelector("[data-cancel]").addEventListener("click",()=>l(null)),r.addEventListener("keydown",y=>{y.key==="Enter"&&l(r.value.trim()||null)})})}function Rs(){const e=he();if(!e){location.hash="#/login";return}const t=we("#level-body"),n=we("#side-body"),o=we(".level-grid"),i=we(".level-side");let r=null,l=null,y=null,f=!1,x=null;const d=[],g=b=>{i.hidden=!b,i.style.display=b?"":"none",o.classList.toggle("full",!b)},B=()=>{n.innerHTML=`
      <h3>朗读提示</h3>
      <ul class="side-list">
        <li>不用读快，<b>清楚</b>比快重要。</li>
        <li>读错了继续往下读，不用回头改。</li>
        <li>遇到不会的词，跳过去就好。</li>
        <li>读完按「我读完了」。</li>
      </ul>`},T=b=>{n.innerHTML=`
      <h3>第 ${b+1} 题怎么答</h3>
      <ul class="side-list">
        <li>先用一句话回答，再补一个<b>细节</b>或例子。</li>
        <li>最多 ${Ze} 秒，够了就点「说完了」。</li>
        <li>不会的词，用简单的词绕着说。</li>
        <li>可以说 "um…" 停顿，但别一直沉默。</li>
      </ul>`},M=()=>{l&&(l.close().catch(()=>{}),l=null)},P=async()=>r||(r=await navigator.mediaDevices.getUserMedia({audio:!0}),r),_=async(b,q)=>{const S=await P();let R=0,m=0,c=!1,u=0,H=!1,L="",Z="";return await new Promise(W=>{let ne=0,ee;const le=()=>{if(H)return;H=!0,window.clearInterval(ne),ee&&window.clearInterval(ee),M();const h=(L||Z).trim();W({seconds:R,text:h,words:h.split(/\s+/).filter(Boolean).length,pauses:m})};y=le;const p=window.SpeechRecognition??window.webkitSpeechRecognition;if(p)try{const h=new p;h.lang="en-US",h.continuous=!0,h.interimResults=!0,h.onresult=E=>{const U=E;let te="";for(let me=U.resultIndex;me<U.results.length;me++){const de=U.results[me];de.isFinal?L=`${L} ${de[0].transcript}`.trim():te+=de[0].transcript}Z=te.trim()},h.onerror=()=>{},h.onend=()=>{},h.start(),Ee=h}catch{Ee=null}try{l=new AudioContext;const h=l.createMediaStreamSource(S),E=l.createAnalyser();E.fftSize=512,h.connect(E);const U=new Float32Array(E.fftSize);ee=window.setInterval(()=>{E.getFloatTimeDomainData(U);let te=0;for(let N=0;N<U.length;N++)te+=U[N]*U[N];const me=Math.sqrt(te/U.length)>.02,de=Date.now();me?(u=de,c=!0):c&&de-u>1200&&(c=!1,m++)},100)}catch{}ne=window.setInterval(()=>{R++,q(R),R>=b&&le()},1e3),q(0)}).finally(()=>{try{Ee?.stop()}catch{}Ee=null,y=null})},Q=()=>{g(!0),B(),t.innerHTML=`
      <div class="passage">
        <div class="passage-label">请朗读下面这段话（限时 ${St} 秒）</div>
        <p>${xt}</p>
      </div>

      <div class="rec-stage small">
        <div class="rec-timer" id="rec-timer">00:00</div>
      </div>

      <button class="btn" id="rec-go" type="button">开始朗读</button>
      <button class="btn ghost" id="rec-stop" type="button" hidden>我读完了</button>
      <p class="err" id="rec-err" hidden></p>

      <div class="steps-hint">第 1 步 / 共 3 步</div>`,we("#rec-go").onclick=async()=>{const b=we("#rec-err");try{if(!navigator.mediaDevices?.getUserMedia){b.textContent="这个浏览器不支持麦克风，换 Edge 或 Chrome",b.hidden=!1;return}await P()}catch(S){const R=S instanceof DOMException?S.name:"";b.textContent=R==="NotAllowedError"?"你拒绝了麦克风权限：点地址栏左边的锁，把麦克风改成允许":"打不开麦克风",b.hidden=!1;return}we("#rec-go").hidden=!0;const q=we("#rec-stop");q.hidden=!1,q.onclick=()=>y?.(),x=await _(St,S=>{const R=document.querySelector("#rec-timer");R&&(R.textContent=Lt(S))}),!f&&O(0)}},O=b=>{g(!0),T(b),t.innerHTML=`
      <div class="passage">
        <div class="passage-label">第 ${b+1} 题（限时 ${Ze} 秒）</div>
        <p class="question">${Tt[b]}</p>
      </div>

      <div class="rec-stage small">
        <div class="rec-timer" id="rec-timer">00:00</div>
      </div>

      <button class="btn" id="ans-go" type="button">开始回答</button>
      <button class="btn ghost" id="ans-stop" type="button" hidden>说完了</button>

      <div class="steps-hint">第 ${b+2} 步 / 共 3 步</div>`,we("#ans-go").onclick=async()=>{we("#ans-go").hidden=!0;const q=we("#ans-stop");q.hidden=!1,q.onclick=()=>y?.();const S=await _(Ze,R=>{const m=document.querySelector("#rec-timer");m&&(m.textContent=Lt(R))});f||(d.push(S),b+1<Tt.length?O(b+1):V())}},Y=async()=>{const b=d.map(S=>S.text).filter(Boolean);if(!x&&b.length===0)return null;const q=await $.levelAssess({readingText:x?.text??"",answers:b});return q.ok?q.data:null},V=async()=>{g(!1),t.innerHTML=`
      <div class="analyzing">
        <div class="dots"><i></i><i></i><i></i></div>
        <p class="sub">正在分析你的朗读和回答……</p>
      </div>`;const[b]=await Promise.all([Y(),new Promise(q=>setTimeout(q,1200))]);f||F(b)},ie=b=>{const q=Ct(b);if(q.length<3)return null;const S=new Map;for(const c of q)S.set(c,(S.get(c)??0)+1);const R=Ct(xt);let m=0;for(const c of R){const u=S.get(c)??0;u>0&&(m++,S.set(c,u-1))}return Math.round(m/R.length*100)},F=b=>{g(!1);const q=x??{seconds:0,text:"",words:0,pauses:0},S=ie(q.text),R=d.reduce((D,z)=>D+z.seconds,0),m=d.reduce((D,z)=>D+z.words,0),c=d.reduce((D,z)=>D+z.pauses,0),u=R/60,H=u>0?c/u:12,L=u>0?m/u:0,Z=(D,z,ue)=>Math.max(z,Math.min(ue,D)),W=Math.round(Z(100-H*8,20,95)),ne=Math.round(Z(L/1.5,20,95)),ee=d.filter(D=>D.seconds>=8).length,le=d.length===0?30:Math.round(30+ee/d.length*70),p=Math.round(S===null?W*.4+ne*.3+le*.3:S*.35+W*.25+ne*.2+le*.2),h=p>=80?"B2":p>=55?"B1":"A2",E=b?.level??h,U=[],te=[...Cs],me=[...Ms],de=[...As];let N="",ve="";const re=(D,z,ue="")=>`
      <div class="metric">
        <div class="metric-row"><span>${D}</span><b>${z===null?"—":z+ue}</b></div>
        <div class="metric-bar"><i style="width:${z??0}%"></i></div>
      </div>`,Le=()=>`
      <div class="qblock">
        <div class="q">① 休息时你最愿意点开什么？<span class="q-hint">可多选</span></div>
        <div class="opts" data-group="interest">
          ${[...te,"__other__"].map(D=>D==="__other__"?'<button class="opt other" type="button" data-other="interest">+ 其他</button>':`<button class="opt ${U.includes(D)?"on":""}" type="button">${D}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">② 走进一个全是陌生人的房间，你会？</div>
        <div class="opts" data-group="social">
          ${[...me,"__other__"].map(D=>D==="__other__"?'<button class="opt other" type="button" data-other="social">+ 其他</button>':`<button class="opt ${N===D?"on":""}" type="button">${D}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">③ 一次练习你想聊多久？</div>
        <div class="opts" data-group="rhythm">
          ${[...de,"__other__"].map(D=>D==="__other__"?'<button class="opt other" type="button" data-other="rhythm">+ 其他</button>':`<button class="opt ${ve===D?"on":""}" type="button">${D}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">④ 你认为你是……<span class="q-hint">可以不填</span></div>
        <input class="self-input" id="self-desc" maxlength="40" placeholder="比如：大三学生 / 程序员 / 话痨但怕生（可留空）" />
      </div>`,Ie=()=>{t.innerHTML=`
        <div class="result-head">
          <div>
            <div class="sub">初步等级</div>
            <div class="grade"><b>${E}</b></div>
          </div>
          <div class="result-meta">
            <div>朗读 <b>${q.seconds}</b> 秒 · 停顿 <b>${q.pauses}</b> 次</div>
            <div>回答 <b>${ee}</b> / ${d.length} 题达标（≥8 秒）</div>
            <div class="muted">评分来自：朗读准确度、停顿、语速、完成度</div>
          </div>
        </div>

        <div class="metrics">
          ${re("朗读准确度",S,"%")}
          ${re("流利度（停顿）",W)}
          ${re("语速",ne)}
          ${re("完成度",le)}
          ${b?re("语法（模型）",b.grammar):""}
          ${b?re("词汇（模型）",b.vocabulary):""}
          ${b?re("连贯（模型）",b.coherence):""}
        </div>

        <p class="ai-comment">${b?.comment?`📝 ${b.comment.replace(/[<>&]/g,z=>({"<":"&lt;",">":"&gt;","&":"&amp;"})[z]??z)}`:"这次没有拿到模型评分，上面是规则分（时长、停顿、语速、准确度）。"}</p>

        <div class="quiz" id="quiz">${Le()}</div>
        <p class="err" id="level-err" hidden></p>
        <button class="btn" id="level-done" type="button">完成，进入大厅</button>`,t.querySelectorAll(".opts").forEach(z=>{z.onclick=async ue=>{const v=ue.target,C=v.closest("[data-other]");if(C){const fe=C.dataset.other,be=await qs("自己写一个标签","最多 12 个字",12);if(!be)return;fe==="interest"?(te.includes(be)||te.push(be),U.includes(be)||U.push(be)):fe==="social"?(me.includes(be)||me.push(be),N=be):(de.includes(be)||de.push(be),ve=be),Ie();return}const A=v.closest(".opt");if(!A)return;const K=z.dataset.group,w=A.textContent?.trim()??"";if(K==="interest"){const fe=U.indexOf(w);fe>=0?U.splice(fe,1):U.push(w)}else K==="social"?N=N===w?"":w:ve=ve===w?"":w;Ie()}});const D=t.querySelector("#self-desc");we("#level-done").onclick=async()=>{const z=we("#level-err");if(U.length===0||!N){z.textContent="第 ① 题至少选一个、第 ② 题选一个，我们才知道给你配谁",z.hidden=!1;return}const ue=await $.level({account:e.account,readingSeconds:q.seconds,readingAccuracy:S,readingWords:q.words,answers:d.map(v=>({seconds:v.seconds,words:v.words,pauses:v.pauses})),interests:U,social:N,rhythm:ve,selfDesc:D?.value.trim()??"",assess:b?{level:b.level,comment:b.comment}:void 0});if(!ue.ok){z.textContent=ue.error,z.hidden=!1;return}as({level:ue.data.level,tags:ue.data.tags,assessed:1}),location.hash="#/app"}};Ie()};Q(),window.addEventListener("hashchange",()=>{f=!0,y?.();try{Ee?.stop()}catch{}M(),r?.getTracks().forEach(b=>b.stop()),r=null},{once:!0})}let Ee=null;const Lt=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,Ct=e=>e.toLowerCase().replace(/[^a-z'\s]/g," ").split(/\s+/).filter(Boolean),ae=e=>document.querySelector(e),Hs="lm.ai.start";function Ht(){try{const e=sessionStorage.getItem(Hs);if(e)return JSON.parse(e)}catch{}return{mode:"chill",topic:"最近一件让你开心的小事"}}function js(){const e=he();return`<div class="ai-shell">
    <div class="ai-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${Ht().topic}</span>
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
  </div>`}function Us(){const e=he();if(!e){location.hash="#/login";return}const t=Ht(),n=ae("#ai-stream"),o=ae("#ai-text"),i=ae("#ai-send"),r=ae("#ai-err"),l=ae("#ai-status"),y=ae("#ai-tts"),f=ae("#ai-mic"),x=ae("#ai-hold-row"),d=ae("#ai-text-row"),g=ae("#ai-hint");let B="",T="AI 语伴",M=!1;const P=[];let _=null;const Q=()=>{try{const p=speechSynthesis.getVoices().filter(h=>h.lang.toLowerCase().startsWith("en"));_=p.find(h=>!/online|natural/i.test(h.name))??p[0]??null}catch{_=null}},O=p=>{if(y.checked)try{speechSynthesis.cancel();const h=new SpeechSynthesisUtterance(p);h.lang="en-US",h.rate=.92,_&&(h.voice=_),window.setTimeout(()=>{try{speechSynthesis.speak(h)}catch{}},20)}catch{}};Q();try{speechSynthesis.onvoiceschanged=Q;const p=new SpeechSynthesisUtterance(" ");p.volume=0,speechSynthesis.speak(p),window.setTimeout(()=>speechSynthesis.cancel(),30)}catch{}const Y=(p,h)=>{const E=document.createElement("div");E.className=`ai-msg ${h?"self":""}`,E.innerHTML='<div class="ai-bub"></div>';const U=E.querySelector(".ai-bub");U.textContent=p,n.appendChild(E),n.scrollTop=n.scrollHeight,P.push(`${h?"我":T}：${p}`)},V=p=>{r.textContent=p,r.hidden=!1},ie=async()=>{const p=e.tags.find(E=>["破冰者","慢热型","倾听者"].includes(E))??"",h=await $.aiSession({account:e.account,topic:t.topic,mode:t.mode,social:p});if(!h.ok){l.textContent="启动失败",V(h.error);return}B=h.data.sessionId,T=h.data.persona,l.textContent=`AI 语伴：${T} · ${h.data.aiEnabled?"已连接（DeepSeek）":"本地规则版"}`,Y(h.data.greeting,!1),O(h.data.greeting)},F=async p=>{const h=p.trim();if(!h||!B||M||M)return;M=!0,r.hidden=!0,Y(h,!0),l.textContent="对方正在思考…";const E=await $.aiChat({});if(M=!1,!E.ok){l.textContent=`AI 语伴：${T}`,V(E.error);return}l.textContent=`AI 语伴：${T}`,Y(E.data.reply,!1),O(E.data.reply)};i.onclick=()=>{const p=o.value;o.value="",F(p)},o.onkeydown=p=>{p.key==="Enter"&&i.click()};const b=window.SpeechRecognition??window.webkitSpeechRecognition;let q=null,S=!1,R="";const m=()=>{if(!(S||M)){if(!b){V("这个浏览器不支持语音识别，点「改用打字」");return}R="",S=!0,f.classList.add("rec"),f.textContent="🎤 松开结束",g.textContent="正在听……松开鼠标就发送";try{const p=new b;p.lang="en-US",p.continuous=!0,p.interimResults=!0,p.onresult=h=>{const E=h;for(let U=E.resultIndex;U<E.results.length;U++){const te=E.results[U];te.isFinal&&(R=`${R} ${te[0].transcript}`.trim())}},p.onerror=()=>{V("语音识别出错了，点「改用打字」继续")},p.onend=()=>{},p.start(),q=p}catch{S=!1,f.classList.remove("rec"),f.textContent="🎤 按住说话",V("打不开语音识别，点「改用打字」")}}},c=async()=>{if(!S)return;S=!1,f.classList.remove("rec"),f.textContent="🎤 按住说话",g.textContent="按住麦克风说话，松开自动发送；说错了松开后重来。";try{q?.stop()}catch{}q=null,await new Promise(h=>setTimeout(h,350));const p=R.trim();if(R="",!p){V("没听清，再说一次或点「改用打字」");return}await F(p)};f.addEventListener("pointerdown",p=>{p.preventDefault(),f.setPointerCapture?.(p.pointerId),m()}),f.addEventListener("pointerup",()=>{c()}),f.addEventListener("pointercancel",()=>{c()}),f.addEventListener("pointerleave",()=>{c()});let u=!1;window.addEventListener("keydown",p=>{p.code==="Space"&&!d.hidden&&p.target?.tagName!=="INPUT"&&(p.preventDefault(),u||(u=!0,m()))}),window.addEventListener("keyup",p=>{p.code==="Space"&&u&&(u=!1,c())});const H=ae("#ai-mode"),L=p=>{d.hidden=!p,x.hidden=p,H.textContent=p?"改用语音":"改用打字",g.textContent=p?"打字模式：回车发送。点「改用语音」切回麦克风。":"按住麦克风说话，松开自动发送；说错了松开后重来。",p&&o.focus()};H.onclick=()=>L(d.hidden);const Z=ae("#ai-review-mask"),W=ae("#ai-review-box"),ne=ae("#ai-sum-meta"),ee=ae("#ai-review-tip");ae("#ai-review-close").onclick=()=>{location.hash="#/app"};const le=(p,h)=>{W.innerHTML="<div><b>优点</b><span></span></div><div><b>改进</b><span></span></div>";const E=W.querySelectorAll("span");E[0].textContent=p,E[1].textContent=h};ae("#ai-end").onclick=async()=>{if(!Z.hidden)return;if(!B){location.hash="#/app";return}const p=ae("#ai-end");p.disabled=!0,l.textContent="正在生成评语…";const h=P.filter(U=>U.startsWith("我：")).length;ne.textContent=`话题：${t.topic} · 你说 ${h} 句`,le("正在生成…","正在生成…");const E=await $.aiReview({account:e.account,topic:t.topic});E.ok?(le(E.data.strength,E.data.improvement),ee.textContent="文字记录已保存，点右上角 × 返回大厅。"):(le("这次评语没生成出来。",E.error),ee.textContent="点右上角 × 返回大厅。"),Z.hidden=!1,l.textContent="已结束",p.disabled=!1,P.length>0&&$.saveTranscript({account:e.account,mode:t.mode})},ie()}const ce=e=>document.querySelector(e),se=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t);function Ds(e){const t=Math.round(e);return`${"★".repeat(t)}${"☆".repeat(Math.max(0,5-t))}`}function Mt(e){const t=new Date(e),n=o=>String(o).padStart(2,"0");return`${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`}function Bs(){return`<div class="friends-shell">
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
  </div>`}function Ps(){const e=he();if(!e){location.hash="#/login";return}const t=ce("#fr-requests"),n=ce("#fr-list"),o=ce("#fr-count"),i=ce("#fr-results"),r=ce("#fr-q"),l=ce("#fr-view-mask"),y=ce("#fr-view-body"),f=ce("#fr-chat-mask"),x=ce("#fr-chat-title"),d=ce("#fr-chat-list"),g=ce("#fr-chat-text");let B="",T;const M=(m,c)=>`
    <div class="fr-item">
      <div class="fr-ava">${se(m.account[0]??"?")}</div>
      <div class="fr-main">
        <div class="fr-name">
          ${se(m.account)} <span class="level-badge">${se(m.level)}</span>
          ${m.unread?`<span class="badge-new">${m.unread} 条新私信</span>`:""}
        </div>
        <div class="fr-tags">${m.tags.map(u=>`<span class="tag">${se(u)}</span>`).join("")}</div>
        <div class="fr-meta">${m.sessions} 次练习 · ${m.minutes} 分钟</div>
      </div>
      <div class="fr-actions">${c}</div>
    </div>`,P=m=>{const c=document.createElement("div");c.className="toast",c.textContent=m,document.body.appendChild(c),window.setTimeout(()=>{c.classList.add("gone"),window.setTimeout(()=>c.remove(),300)},3600)};let _=0,Q=!0;const O=async()=>{const m=await $.friends(e.account);if(!m.ok){n.innerHTML=`<div class="empty-box">${m.error}</div>`;return}const{friends:c,incoming:u}=m.data;o.textContent=c.length?`${c.length} 位`:"";const H=c.reduce((L,Z)=>L+(Z.unread??0),0);if(H>_&&!Q?P(`你有 ${H} 条新私信`):H>0&&Q&&P(`有 ${H} 条未读私信`),_=H,Q=!1,u.length?(t.hidden=!1,t.innerHTML=`<h2>好友请求</h2>${u.map(L=>M(L,`<button class="btn sm" data-accept="${se(L.account)}" type="button">接受</button>
             <button class="btn ghost sm" data-reject="${se(L.account)}" type="button">拒绝</button>`)).join("")}`,t.querySelectorAll("[data-accept]").forEach(L=>{L.onclick=async()=>{await $.friendRespond({account:e.account,from:L.dataset.accept??""}),O()}}),t.querySelectorAll("[data-reject]").forEach(L=>{L.onclick=async()=>{await $.friendRespond({account:e.account,from:L.dataset.reject??""}),O()}})):(t.hidden=!0,t.innerHTML=""),c.length===0){n.innerHTML='<div class="empty-box">还没有好友。练完一次可以一键加对方，也能在上面搜账号。</div>';return}n.innerHTML=c.map(L=>M(L,`<button class="btn ghost sm" data-view="${se(L.account)}" type="button">资料</button>
           <button class="btn ghost sm" data-chat="${se(L.account)}" type="button">私信</button>
           <button class="btn sm" data-invite="${se(L.account)}" type="button">邀约</button>`)).join(""),n.querySelectorAll("[data-view]").forEach(L=>{L.onclick=()=>{V(L.dataset.view??"")}}),n.querySelectorAll("[data-chat]").forEach(L=>{L.onclick=()=>{b(L.dataset.chat??"")}}),n.querySelectorAll("[data-invite]").forEach(L=>{L.onclick=()=>{Y(L.dataset.invite??"")}})},Y=async m=>{const c=await $.roomInvite({account:e.account,tags:e.tags,clientId:ye()});if(!c.ok){alert(c.error);return}location.hash="#/wait/"+c.data.roomId},V=async m=>{y.innerHTML='<p class="muted">正在加载…</p>',l.hidden=!1;const c=await $.userView(m,e.account);if(!c.ok){y.innerHTML=`<p class="err">${c.error}</p>`;return}const u=c.data.user,H=c.data.peer,L=[["流利度",H.avg.fluency],["发音",H.avg.pronunciation],["词汇",H.avg.vocabulary],["内容",H.avg.content]];y.innerHTML=`
      <div class="pv-head">
        <div class="fr-ava big">${se(u.account[0]??"?")}</div>
        <div>
          <h3>${se(u.account)} <span class="level-badge">${se(u.level)}</span></h3>
          <div class="fr-tags">${u.tags.map(W=>`<span class="tag">${se(W)}</span>`).join("")}</div>
          <p class="muted">${u.sessions} 次练习 · ${u.minutes} 分钟</p>
        </div>
      </div>

      <div class="pv-peer">
        <h4>同伴互评 ${H.count?`（${H.count} 份）`:""}</h4>
        ${H.count?L.map(([W,ne])=>`<div class="pv-row"><span>${W}</span><span class="pv-stars">${Ds(ne)}</span></div>`).join(""):'<p class="muted">还没有人评价过 TA。</p>'}
        ${H.comments.map(W=>`<p class="pv-comment">「${se(W.comment)}」 · ${se(W.from_account)} · ${Mt(W.created_at)}</p>`).join("")}
      </div>

      <div class="pv-actions">
        ${c.data.isFriend?"":'<button class="btn sm" id="pv-add" type="button">加为好友</button>'}
        <button class="btn ghost sm" id="pv-chat" type="button">私信</button>
        <button class="btn ghost sm" id="pv-invite" type="button">邀约练习</button>
      </div>`;const Z=document.querySelector("#pv-add");Z&&(Z.onclick=async()=>{const W=await $.friendRequest({account:e.account,target:u.account});Z.textContent=W.ok?W.data.accepted?"已成为好友":"请求已发出":"发送失败",Z.disabled=!0,O()}),ce("#pv-chat").onclick=()=>{l.hidden=!0,b(u.account)},ce("#pv-invite").onclick=()=>{Y(u.account)}},ie=m=>{d.innerHTML=m.length===0?'<p class="muted">还没有消息，打个招呼吧。</p>':m.map(c=>`<div class="chat-row ${c.from_account===e.account?"self":""}">
                   <div class="chat-bub">${se(c.text)}</div>
                   <span class="chat-time">${Mt(c.created_at)}</span>
                 </div>`).join(""),d.scrollTop=d.scrollHeight},F=async()=>{const m=await $.messages(e.account,B);m.ok&&ie(m.data.messages)},b=async m=>{B=m,x.textContent=`与 ${m} 的私信`,f.hidden=!1,d.innerHTML='<p class="muted">正在加载…</p>',await F(),window.clearInterval(T),T=window.setInterval(()=>{F()},3e3),g.focus()},q=async()=>{if(!g.value.trim()||!B)return;g.value="",(await $.sendMessage({from:e.account})).ok&&await F()};ce("#fr-chat-send").onclick=()=>{q()},g.onkeydown=m=>{m.key==="Enter"&&q()},ce("#fr-chat-close").onclick=()=>{window.clearInterval(T),f.hidden=!0},ce("#fr-view-close").onclick=()=>{l.hidden=!0};const S=async()=>{const m=r.value.trim();if(!m){i.innerHTML="";return}i.innerHTML='<p class="muted">搜索中…</p>';const c=await $.friendSearch(m,e.account);if(!c.ok){i.innerHTML=`<div class="empty-box">${c.error}</div>`;return}if(c.data.users.length===0){i.innerHTML='<div class="empty-box">没找到这个账号</div>';return}i.innerHTML=c.data.users.map(u=>{const H=u.state==="friend"?'<span class="muted">已是好友</span>':u.state==="outgoing"?'<span class="muted">等待对方确认</span>':u.state==="incoming"?`<button class="btn sm" data-accept-search="${se(u.account)}" type="button">接受请求</button>`:`<button class="btn sm" data-add="${se(u.account)}" type="button">加好友</button>`;return M(u,`${H}<button class="btn ghost sm" data-view="${se(u.account)}" type="button">资料</button>`)}).join(""),i.querySelectorAll("[data-add]").forEach(u=>{u.onclick=async()=>{const H=await $.friendRequest({account:e.account,target:u.dataset.add??""});u.textContent=H.ok?H.data.accepted?"已成为好友":"已发出":"失败",u.disabled=!0,O()}}),i.querySelectorAll("[data-accept-search]").forEach(u=>{u.onclick=async()=>{await $.friendRespond({account:e.account,from:u.dataset.acceptSearch??""}),S(),O()}}),i.querySelectorAll("[data-view]").forEach(u=>{u.onclick=()=>{V(u.dataset.view??"")}})};ce("#fr-go").onclick=()=>{S()},r.onkeydown=m=>{m.key==="Enter"&&S()},O();const R=window.setInterval(()=>{O()},5e3);We(()=>window.clearInterval(R))}const I=e=>document.querySelector(e),Xe=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function Ws(e){try{speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="en-US",t.rate=.9,window.setTimeout(()=>{try{speechSynthesis.speak(t)}catch{}},20)}catch{}}const _s={new:"准备中",connecting:"正在连接…",connected:"已连接",disconnected:"连接中断",failed:"连接失败",closed:"已关闭"},Os={最近一件让你开心的小事:{words:["honestly","tiny","unexpected","make my day","cheer up"],phrases:["The smallest thing made my day.","Out of nowhere, something good happened.","It still makes me smile when I think about it."],questions:["What was the last small thing that made you happy?","Do small things matter more than big ones?"]},你最近在追的剧或游戏:{words:["episode","plot twist","hooked","character","recommend"],phrases:["I'm three episodes in and already hooked.","The plot is simple, but the acting carries it.","I'd recommend it if you like slow stories."],questions:["What are you watching or playing right now?","Would you recommend it to a beginner?"]},如果能立刻去一个地方:{words:["somewhere","beach","crowded","get away","someday"],phrases:["If I could teleport, I would be on a beach right now.","I prefer small towns to big cities.","I have been saving for that trip for months."],questions:["Where would you go tomorrow if you could?","Do you prefer cities or small towns?"]},你最近在学什么:{words:["practise","struggle with","get the hang of","progress","step by step"],phrases:["I've been learning it for about two months.","The hardest part is remembering new words.","I try to practise a little every day."],questions:["What are you learning these days?","What is the hardest part of it?"]},工作或学习里最烦的事:{words:["annoying","deadline","handle","figure out","give up"],phrases:["The most annoying thing is waiting for others.","I haven't figured out a good way to handle it.","I try not to give up, but sometimes I do."],questions:["What is the most annoying part of your week?","How do you usually deal with it?"]}};function jt(e){return`<div class="room-top">
    <div class="brand"><span class="logo">L</span>LinguaMate</div>
    <div class="top-actions">${e}</div>
  </div>`}function Ns(e){return`<div class="room-shell">
    ${jt('<a class="pill-link" href="#/app">返回大厅</a>')}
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
  </div>`}function Vs(e){const t=I("#wait-code");let n=!1,o;I("#wait-copy").onclick=()=>{navigator.clipboard?.writeText(e),I("#wait-copy").textContent="已复制"},I("#wait-cancel").onclick=()=>{n=!0,o&&window.clearInterval(o),$.roomLeave({clientId:ye()}),location.hash="#/app"};const i=async()=>{if(n)return;const r=await $.roomState(e,ye());if(!r.ok){t.textContent="房间已结束",I("#wait-cancel").textContent="返回大厅";return}r.data.room.guest&&(n=!0,o&&window.clearInterval(o),location.hash="#/room/"+e)};i(),o=window.setInterval(()=>{i()},1e3),We(()=>{n=!0,o&&window.clearInterval(o)})}function Fs(){return`<div class="room-shell">
    ${jt('<a class="pill-link" href="#/app">返回大厅</a>')}
    <section class="card waiting">
      <h1>加入房间</h1>
      <p class="sub">输入对方给你的 6 位房间号</p>
      <label class="field">房间号
        <input id="join-code" maxlength="6" placeholder="例如 A1B2C3" autocomplete="off" />
      </label>
      <p class="err" id="join-err" hidden></p>
      <button class="btn" id="join-go" type="button">加入</button>
    </section>
  </div>`}function zs(){const e=he();if(!e){location.hash="#/login";return}const t=I("#join-code"),n=I("#join-err"),o=async()=>{const r=t.value.trim().toUpperCase();if(r.length!==6){n.textContent="房间号是 6 位",n.hidden=!1;return}const l=await $.roomJoin({account:e.account,clientId:ye()});if(!l.ok){n.textContent=l.error,n.hidden=!1;return}i(l.data.room.topic||"最近一件让你开心的小事",()=>{location.hash="#/room/"+r})},i=(r,l)=>{const y=at(r),f=document.createElement("div");f.className="mask",f.innerHTML=`<div class="modal prep-modal">
      <h3>进房前先看一眼：${r}</h3>
      ${y?`<div class="prep-scroll">
              <div class="prep-line"><h5>背景</h5><p>${y.background}</p></div>
              <div class="prep-line"><h5>6 个词</h5><div class="words">${y.words.map(g=>`<button class="word" type="button" data-say="${g}">${g}</button>`).join("")}</div></div>
              <div class="prep-line"><h5>3 个句型</h5>${y.phrases.map(g=>`<div class="phrase" data-say="${g}"><span class="en">${g}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
              <div class="prep-line"><h5>可以问对方</h5>${y.questions.map(g=>`<div class="phrase" data-say="${g}"><span class="en">${g}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
            </div>
            <p class="prep-tip">点 🔊 听读音；再点同一个可以停止朗读。</p>`:'<p class="muted">这个话题还没有预习内容</p>'}
      <div class="prep-actions">
        <button class="btn ghost sm" id="jp-skip" type="button">跳过，直接进房</button>
        <button class="btn sm" id="jp-go" type="button">继续进房</button>
      </div>
    </div>`,document.body.appendChild(f);let x=null;f.querySelectorAll("[data-say]").forEach(g=>{g.onclick=B=>{if(B.stopPropagation(),x===g&&speechSynthesis.speaking){speechSynthesis.cancel(),x=null;return}x=g,Ws(g.dataset.say??"")}});const d=()=>{f.remove(),l()};f.querySelector("#jp-skip").onclick=d,f.querySelector("#jp-go").onclick=d};I("#join-go").onclick=()=>{o()},t.onkeydown=r=>{r.key==="Enter"&&o()}}function Ys(e){return`<div class="room-shell">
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
  </div>`}function Js(e){const t=he();if(!t){location.hash="#/login";return}const n=ye();let o=0,i="chill",r,l=!0;const y=new URLSearchParams(location.search).get("fast")==="1",f=t.level??"B1",x=f==="A2"?2:f==="B1"?5:10,d=y?x*6:x*60,g=Math.round(d/2),B=I("#r-goal");B&&(B.textContent=`最低 ${Xe(g)} · 目标 ${Xe(d)}${y?" · 测试模式":""}`);const T=I("#r-link"),M=I("#r-live"),P=I("#r-mic"),_=I("#r-ear"),Q=I("#r-remote");Q.muted=!0;let O=null,Y=!1,V=!1;const ie=()=>{M.textContent=`麦克风${Y?"已开启":"未开启"} · 听筒${V?"已开":"关闭"}${Y?" · 转写由浏览器提供，需联网":""}`};ie();const F=I("#r-stream"),b=I("#r-rescue"),q=I("#r-rescue-text");let S="对方",R=Date.now(),m=!1;const c=["Honestly, the smallest thing made my day…","That reminds me of something that happened last week.","I can't remember the word, but it's like…","What about you? Has anything like that happened to you?"];let u=null;const H=()=>{try{const s=speechSynthesis.getVoices().filter(a=>a.lang.toLowerCase().startsWith("en"));u=s.find(a=>!/online|natural/i.test(a.name))??s[0]??null}catch{u=null}},L=s=>{try{speechSynthesis.paused&&speechSynthesis.resume(),speechSynthesis.cancel();const a=new SpeechSynthesisUtterance(s);a.lang="en-US",a.rate=.9,u&&(a.voice=u),window.setTimeout(()=>{try{speechSynthesis.speak(a)}catch{}},20)}catch{}},Z=()=>{try{H();const s=new SpeechSynthesisUtterance(" ");s.volume=0,s.rate=2,u&&(s.voice=u),speechSynthesis.speak(s),window.setTimeout(()=>{try{speechSynthesis.cancel()}catch{}},30)}catch{}};H(),Z();try{speechSynthesis.onvoiceschanged=()=>{H(),Z()}}catch{}document.addEventListener("pointerdown",Z,{once:!0});const W=()=>{R=Date.now(),m&&(m=!1,b.hidden=!0)},ne=[],ee=s=>s.replace(/[&<>"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[a]??a),le=(s,a,k="")=>{F.querySelector(".stream-empty")?.remove();const X=document.createElement("div");X.className=`msg ${a?"self":""}`;const ge=a?t?.account?.[0]??"我":S[0]??"对",oe=k?`<div class="bub"><b class="bub-text">${ee(k)}</b><span class="tr">🎤 ${s} 秒</span></div>`:`<div class="bub voice">🎤 ${s} 秒<span class="tr">（没识别到文字）</span></div>`;X.innerHTML=`<span class="m-ava" style="background:${a?"#ff6b4a":"#7c6cf6"}">${ge}</span>${oe}`,F.appendChild(X),F.scrollTop=F.scrollHeight,k&&ne.push(`${a?"我":S}：${k}`)},p=s=>{F.querySelector(".stream-empty")?.remove();const a=document.createElement("div");a.className="sys-row",a.textContent=s,F.appendChild(a),F.scrollTop=F.scrollHeight};let h=null;const E=s=>{if(!s){h?.remove(),h=null;return}F.querySelector(".stream-empty")?.remove(),h||(h=document.createElement("div"),h.className="msg self draft",h.innerHTML=`<span class="m-ava" style="background:#ff6b4a">${t?.account?.[0]??"我"}</span><div class="bub draft-bub"></div>`,F.appendChild(h));const a=h.querySelector(".draft-bub");a&&(a.textContent=s),F.scrollTop=F.scrollHeight},U=I("#r-banner");let te;const me=(s,a,k)=>{U.textContent=s,U.className=`rbanner ${a}`,U.hidden=!1,U.onclick=k??null,te&&window.clearTimeout(te),te=window.setTimeout(()=>{U.hidden=!0},a==="strong"?9e3:6e3)},de=["最近一件让你开心的小事","你最近在追的剧或游戏","如果能立刻去一个地方","你最近在学什么","工作或学习里最烦的事"],N=I("#r-topic");let ve=0,re=[];const Le=I("#r-rescue-ideas"),Ie=s=>{const a=at(s);if(a)return[a.questions[0],a.followUps[0],a.phrases[1]].filter(Boolean);const k=Os[s];return k?k.questions:[]},D=()=>{ve=(ve+1)%de.length;const s=de[ve];N.textContent=s,p(`已切换到话题：${s}`),re=[],$.signalSend({}),W()},z=()=>{const s=Date.now();re=re.filter(a=>s-a<6e4),re.push(s),re.length>=3&&(me("连着卡住几次了 · 点这里换个话题","hint",D),re=[])},ue=window.setInterval(()=>{if(!o||m||Date.now()-R<8e3)return;m=!0,q.textContent=c[Math.floor(Math.random()*c.length)];const s=Ie(N.textContent??"");Le.innerHTML=s.map(a=>`<li>${a}</li>`).join(""),b.hidden=!1,z()},1e3),v=window.SpeechRecognition??window.webkitSpeechRecognition;let C=null,A=!1,K="",w="";const fe=()=>{if(!(!v||C))try{const s=new v;s.lang="en-US",s.continuous=!0,s.interimResults=!0,s.onresult=a=>{const k=a;let X="";for(let ge=k.resultIndex;ge<k.results.length;ge++){const oe=k.results[ge];oe.isFinal?K=`${K} ${oe[0].transcript}`.trim():X+=oe[0].transcript}w=X.trim(),E(w)},s.onerror=()=>{},s.onend=()=>{if(A)try{s.start()}catch{}},s.start(),C=s,A=!0}catch{C=null}},be=()=>{A=!1;try{C?.stop()}catch{}C=null,K="",w="",E("")};document.querySelectorAll("[data-say]").forEach(s=>{const a=()=>L(s.dataset.say??"");s.querySelector(".say")?.addEventListener("click",k=>{k.stopPropagation(),a()}),s.addEventListener("click",a)}),I("#r-rescue-say").onclick=()=>L(q.textContent??"");let Se=null,Te=null,Re,Me=!1,rt=0,_e=0;const Pt=s=>{try{Se=new AudioContext;const k=Se.createMediaStreamSource(s);Te=Se.createAnalyser(),Te.fftSize=512,k.connect(Te)}catch{return}const a=new Float32Array(Te.fftSize);Re=window.setInterval(()=>{if(!Te)return;Te.getFloatTimeDomainData(a);let k=0;for(let oe=0;oe<a.length;oe++)k+=a[oe]*a[oe];const X=Math.sqrt(k/a.length),ge=Date.now();if(X>.02)_e=ge,W(),Me||(Me=!0,rt=ge);else if(Me&&ge-_e>600){Me=!1;const oe=_e-rt;if(oe>=700){const Xt=String(Math.max(1,Math.round(oe/1e3))),Qt=(K||w).trim();K="",w="",E(""),le(Xt,!0,Qt),$.signalSend({})}}},100)},Wt=()=>{Re&&window.clearInterval(Re),Re=void 0,Te=null,Se?.close().catch(()=>{}),Se=null,Me=!1};let J=null,xe=null,Oe=!1,He=[],Ne=0;const ct=()=>{const s=J?.connectionState??"new";T.textContent=`连接：${_s[s]??s}`},Ve=()=>{J?.close(),J=null,xe=null},lt=async()=>{if(J){for(const s of He)try{await J.addIceCandidate(s)}catch{}He=[]}},Fe=()=>{Ve(),J=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]}),xe=null,Oe=!1,He=[],J.ontrack=s=>{Q.srcObject=s.streams[0]??new MediaStream([s.track]),Q.muted=!V},J.onicecandidate=s=>{s.candidate&&$.signalSend({data:s.candidate.toJSON()})},J.onconnectionstatechange=ct,ct()};Fe();const je=async()=>{if(!J)return;const s=J.getTransceivers(),a=s.find(k=>k.mid!==null)??s[0];if(a&&(a.direction!=="sendrecv"&&(a.direction="sendrecv"),xe=a.sender,O)){const k=O.getAudioTracks()[0];k&&await xe.replaceTrack(k).catch(()=>{})}},_t=async()=>{if(!J||Oe)return;Oe=!0,J.getTransceivers().length===0&&J.addTransceiver("audio",{direction:"sendrecv"}),await je();const s=await J.createOffer();await J.setLocalDescription(s),await je(),await $.signalSend({data:J.localDescription})},Ot=async(s,a)=>{if(J){if(s==="offer"){await J.setRemoteDescription(a),await je(),await lt();const k=await J.createAnswer();await J.setLocalDescription(k),await $.signalSend({data:J.localDescription})}else if(s==="answer")await J.setRemoteDescription(a),await je(),await lt();else if(s==="ice")if(J.remoteDescription)try{await J.addIceCandidate(a)}catch{}else He.push(a);else if(s==="retry")Fe();else if(s==="bubble"){const k=a;le(String(k.seconds??1),!1,typeof k.text=="string"?k.text:""),W()}else if(s==="topic"){const k=a;k.name&&(N.textContent=k.name,p(`对方切换了话题：${k.name}`),W())}}};let dt=!1,ut=!1;const ze=s=>{ut||(ut=!0,I("#left-text").textContent=s,I("#left-mask").hidden=!1)},pt=async()=>{if(!l)return;const s=await $.roomState(e,n);if(!s.ok){ze("房间已结束");return}const a=s.data.room,k=s.data.role==="host";if(i=a.mode==="stretch"?"stretch":"chill",a.topic&&N.textContent!==a.topic&&(N.textContent=a.topic),s.data.role==="none"){ze("你已不在这个房间里");return}const X=k?a.guest?.account:a.host.account;if(X&&(S=X),I("#r-peer").textContent=a.guest?`对方已进入：${X??""}`:"等待对方进入…",a.guest&&(dt=!0),k&&dt&&!a.guest){ze("对方已离开房间");return}a.startedAt&&!o&&(o=a.startedAt,r=window.setInterval(Nt,1e3)),k&&a.guest&&await _t();const ge=await $.signalPoll(e,Ne);if(ge.ok)for(const oe of ge.data.messages)Ne=Math.max(Ne,oe.seq),oe.from!==n&&await Ot(oe.kind,oe.data)};let ht=!1,mt=!1;const Nt=()=>{if(!o)return;const s=Math.floor((Date.now()-o)/1e3);I("#r-clock").textContent=Xe(s),I("#r-bar").style.width=`${Math.min(100,s/d*100)}%`,!ht&&s>=g&&(ht=!0,me("已聊满最低时间，保持住","soft")),!mt&&s>=d&&(mt=!0,me(`${x} 分钟达成，这次练得很扎实 🎉`,"strong"),p(`🎉 达到目标时间：${x} 分钟`))},Ye=async()=>{Wt(),be(),O?.getTracks().forEach(s=>s.stop()),O=null,Y=!1,xe&&await xe.replaceTrack(null).catch(()=>{}),P.textContent="麦克风",ie()};P.onclick=async()=>{if(Y){await Ye();return}try{if(!navigator.mediaDevices?.getUserMedia){M.textContent="这个浏览器不支持麦克风";return}O=await navigator.mediaDevices.getUserMedia({audio:!0});const s=O.getAudioTracks()[0];xe&&await xe.replaceTrack(s),Pt(O),fe(),Y=!0,P.textContent="关闭麦克风",ie()}catch(s){const a=s instanceof DOMException?s.name:"";M.textContent=a==="NotAllowedError"?"你拒绝了麦克风权限：点地址栏左边的锁，把麦克风改成允许":a==="NotFoundError"?"没检测到麦克风设备":"开启麦克风失败，看控制台报错"}},_.onclick=()=>{V=!V,Q.muted=!V,_.textContent=V?"听筒已开":"听筒",ie()},I("#r-retry").onclick=()=>{Fe(),$.signalSend({})},I("#r-switch").onclick=()=>D();const Je=I("#save-mask"),Vt=I("#sum-meta"),Ue=I("#sum-comment"),Ft=I("#peer-box"),vt=I("#peer-rows"),ft=I("#peer-comment"),zt=[{key:"fluency",label:"流利度"},{key:"pronunciation",label:"发音"},{key:"vocabulary",label:"词汇"},{key:"content",label:"内容"}],Ce={fluency:0,pronunciation:0,vocabulary:0,content:0},bt=()=>{vt.innerHTML=zt.map(s=>`<div class="peer-row">
        <span>${s.label}</span>
        <span class="peer-stars">${[1,2,3,4,5].map(a=>`<button class="star ${Ce[s.key]>=a?"on":""}" type="button" data-dim="${s.key}" data-n="${a}">★</button>`).join("")}</span>
      </div>`).join(""),vt.querySelectorAll(".star").forEach(s=>{s.onclick=()=>{const a=s.dataset.dim??"";Ce[a]=Number(s.dataset.n??0),bt()}})},Yt=()=>{const s=S!=="对方"&&S.length>0;Ft.hidden=!s;const a=I("#peer-inbox");if(a.hidden=!s,!s)return;bt(),Kt(),I("#peer-send").onclick=async()=>{const X=I("#peer-send");X.disabled=!0;const ge=await $.peerReview({from:t.account,fluency:Ce.fluency||3,pronunciation:Ce.pronunciation||3,vocabulary:Ce.vocabulary||3,content:Ce.content||3,comment:ft.value.trim()});X.textContent=ge.ok?"已提交":"提交失败",ge.ok&&(ft.value="")};const k=I("#friend-add");k.onclick=async()=>{k.disabled=!0;const X=await $.friendRequest({account:t.account});k.textContent=X.ok?X.data.accepted?"已成为好友":"请求已发出":X.error},$.userView(S,t.account).then(X=>{X.ok&&X.data.isFriend&&(k.textContent="已是好友",k.disabled=!0)})};let Ae;const Jt=s=>{const a=I("#peer-inbox-body");if(a){if(!s){a.innerHTML='<p class="peer-wait">对方还没给你评价，提交后这里会自动出现。</p>';return}a.innerHTML=`
      <div class="peer-stars-line">${"★".repeat(Math.round(s.fluency))}${"☆".repeat(Math.max(0,5-Math.round(s.fluency)))} 流利 · ${Ke(s.pronunciation)} 发音</div>
      <div class="peer-stars-line">${Ke(s.vocabulary)} 词汇 · ${Ke(s.content)} 内容</div>
      ${s.comment?`<p class="peer-comment-text">「${ee(s.comment)}」</p>`:""}`}},Ke=s=>`${"★".repeat(Math.round(s))}${"☆".repeat(Math.max(0,5-Math.round(s)))}`,Kt=()=>{window.clearInterval(Ae);const s=async()=>{const a=await $.peerLatest(t.account,S);a.ok&&(Jt(a.data.review),a.data.review&&window.clearInterval(Ae))};s(),Ae=window.setInterval(()=>{s()},3e3)},Gt=async()=>{r&&window.clearInterval(r),window.clearInterval(ue),window.clearInterval(Ae);const s=Math.max(1,Math.round((Date.now()-o)/6e4)),a=i==="stretch"?"挑战进阶":"轻松闲聊";if(Vt.textContent=`已练 ${s} 分钟 · ${a} · 话题：${N.textContent??""}`,Je.hidden=!1,Yt(),ne.length===0){Ue.textContent="这次没有识别到文字，评语略过。";return}Ue.textContent="正在生成评语…";const k=await $.aiReview({account:t.account,topic:N.textContent??""});k.ok?Ue.innerHTML=`<span class="rv"><b>优点</b>${ee(k.data.strength)}</span><span class="rv"><b>改进</b>${ee(k.data.improvement)}</span>`:Ue.textContent=`评语生成失败：${k.error}`},Ge=s=>{s&&ne.length>0&&$.saveTranscript({account:t.account}),l=!1,Ye(),Ve(),r&&window.clearInterval(r),window.clearInterval(ue),$.roomLeave({}),location.hash="#/app"},gt=()=>{if(o){Gt();return}Ge(!1)};I("#save-yes").onclick=()=>{Je.hidden=!0,Ge(!0)},I("#save-no").onclick=()=>{Je.hidden=!0,Ge(!1)},I("#r-copy").onclick=()=>{navigator.clipboard?.writeText(e),I("#r-copy").textContent="已复制"},I("#r-end").onclick=gt,I("#left-go").onclick=gt,pt();const Zt=window.setInterval(()=>{pt()},800);We(()=>{l=!1,Ye(),Ve(),r&&window.clearInterval(r),window.clearInterval(Zt),window.clearInterval(ue),window.clearInterval(Ae)})}const Ks=document.querySelector("#app"),At="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let Pe="";function Ut(){Pe=Array.from({length:4},()=>At[Math.floor(Math.random()*At.length)]).join("")}const pe=e=>document.querySelector(e);function $e(e,t){t?(e.textContent=t,e.hidden=!1):(e.textContent="",e.hidden=!0)}function Gs(){return`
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
  </div>`}function Zs(){return`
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
            <button class="code" type="button" id="r-refresh" title="点一下换一个">${Pe}</button>
          </div>
        </label>
        <p class="err" id="r-err" hidden></p>
        <button class="btn" type="submit">注册并登录</button>
        <div class="row"><a class="link" href="#/login">已有账号，去登录</a></div>
      </form>
    </div>
  </div>`}function Xs(){const e=pe("#login-form"),t=pe("#l-err");e.addEventListener("submit",async n=>{n.preventDefault();const o=e.querySelector('button[type="submit"]'),i=pe("#l-account").value.trim(),r=pe("#l-pass").value;if(!i||!r)return $e(t,"请输入账号和密码");o.disabled=!0;const l=await rs(i,r);if(o.disabled=!1,!l.ok)return $e(t,l.msg);Dt()}),pe("#l-forgot").addEventListener("click",()=>{pe("#l-note").hidden=!1})}function Qs(){const e=pe("#reg-form"),t=pe("#r-err");pe("#r-refresh").addEventListener("click",()=>{Ut(),pe("#r-refresh").textContent=Pe}),e.addEventListener("submit",async n=>{n.preventDefault();const o=e.querySelector('button[type="submit"]'),i=pe("#r-account").value.trim(),r=pe("#r-pass").value,l=pe("#r-pass2").value,y=pe("#r-phone").value.trim(),f=pe("#r-email").value.trim(),x=pe("#r-code").value.trim();if(!/^[A-Za-z0-9_]{2,20}$/.test(i))return $e(t,"账号要 2–20 位字母、数字或下划线");if(r.length<6)return $e(t,"密码至少 6 位");if(r!==l)return $e(t,"两次输入的密码不一致");if(!/^1[3-9]\d{9}$/.test(y))return $e(t,"手机号格式不对");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f))return $e(t,"邮箱格式不对");if(x.toUpperCase()!==Pe)return $e(t,"验证码不对");o.disabled=!0;const d=await is({account:i,password:r});if(o.disabled=!1,!d.ok)return $e(t,d.msg);Dt()})}function ke(e,t){cs(),Ks.innerHTML=e,t()}function Dt(){const e=he();location.hash=e&&!e.assessed?"#/level":"#/app"}function Bt(){const e=location.hash.replace(/^#\/?/,""),[t="login",n=""]=e.split("/");if(t==="register"){Ut(),ke(Zs(),Qs);return}if((t==="app"||t==="me"||t==="level"||t==="ai"||t==="friends"||t==="wait"||t==="join"||t==="room")&&!he()){location.hash="#/login";return}if(t==="friends"){ke(Bs(),Ps);return}if(t==="ai"){ke(js(),Us);return}if(t==="level"){ke(Es(),Rs);return}if(t==="app"){const i=he();if(i&&!i.assessed){location.hash="#/level";return}ke(fs(),bs);return}if(t==="me"){ke(Ts(),Ls);return}if(t==="wait"&&n){ke(Ns(n),()=>Vs(n));return}if(t==="join"){ke(Fs(),zs);return}if(t==="room"&&n){ke(Ys(n),()=>Js(n));return}ke(Gs(),Xs)}window.addEventListener("hashchange",Bt);Bt();{const e=document.createElement("div");e.className="demo-banner",e.textContent="静态演示版 · 演示账号 demo / 123456 · 房间与语音需在本地运行完整版",document.body.prepend(e),document.body.classList.add("has-demo-banner")}
