(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))a(c);new MutationObserver(c=>{for(const i of c)if(i.type==="childList")for(const u of i.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function s(c){const i={};return c.integrity&&(i.integrity=c.integrity),c.referrerPolicy&&(i.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?i.credentials="include":c.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(c){if(c.ep)return;c.ep=!0;const i=s(c);fetch(c.href,i)}})();const He=[{account:"demo",password:"123456",level:"B1",tags:["电影迷","慢热型"],assessed:1,levelComment:"表达连贯、语法基本准确；建议多补充细节，并注意过去时的动词形式。",selfDesc:"大三学生，想练口语但容易紧张"},{account:"test",password:"123456",level:"B2",tags:["科技控","破冰者"],assessed:1}],tt=[{name:"Mia",level:"B1",color:"#7c6cf6",tags:["电影迷","倾听者"]},{name:"Leo",level:"B1",color:"#12b3a6",tags:["科技控","破冰者"]},{name:"Sara",level:"B2",color:"#ff6b4a",tags:["社会派","深聊派"]},{name:"Ken",level:"A2",color:"#f0a91b",tags:["旅行党","慢热型"]},{name:"Ivy",level:"B1",color:"#0ea5e9",tags:["电影迷","深聊派"]},{name:"Noah",level:"B2",color:"#8b5cf6",tags:["科技控","短平快"]},{name:"Zoe",level:"A2",color:"#ef4444",tags:["旅行党","破冰者"]},{name:"Tom",level:"B2",color:"#14b8a6",tags:["社会派","倾听者"]},{name:"Lily",level:"B1",color:"#d946ef",tags:["读书人","慢热型"]},{name:"Owen",level:"A2",color:"#64748b",tags:["游戏党","倾听者"]},{name:"Emma",level:"B1",color:"#f59e0b",tags:["美食家","破冰者"]},{name:"Ryan",level:"B2",color:"#3b82f6",tags:["音乐虫","深聊派"]}],Rt=864e5;function kt(e){const t=[];for(let s=0;s<20;s++){const a=tt[s%tt.length],c=4+s*3%11;t.push({partner:a.name,minutes:c,at:Date.now()-s*Rt-36e5,mode:s%3===0?"stretch":"chill",tags:a.tags})}return e==="demo"?t:t.slice(0,4)}const st=new Map([["demo",kt("demo")],["test",kt("test")]]),nt=new Map([["demo",[{source:"room",topic:"最近一次旅行",strength:"能用具体细节支撑观点，表达自然。",improvement:"多用连接词把句子串起来，减少短句堆叠。",at:Date.now()-864e5}]]]),ns=new Set(["破冰者","慢热型","倾听者","深聊派"]);function os(e){const t=He.find(m=>m.account===e);if(!t)return{ok:!1,error:"账号不存在"};const s=st.get(e)??[],a=new Map;for(const m of s)for(const f of m.tags)ns.has(f)||a.set(f,(a.get(f)??0)+m.minutes);const c=[...a.entries()].map(([m,f])=>({tag:m,minutes:f})).sort((m,f)=>f.minutes-m.minutes),i=s.reduce((m,f)=>m+f.minutes,0),u=s.reduce((m,f)=>Math.max(m,f.minutes),0),$=new Set(s.map(m=>m.partner)).size,w=[...new Set(s.map(m=>new Date(m.at).toISOString().slice(0,10)))].sort().reverse();let C=w.length?1:0;for(let m=1;m<w.length;m++){const f=new Date(`${w[m-1]}T00:00:00Z`).getTime(),_=new Date(`${w[m]}T00:00:00Z`).getTime();if(f-_===Rt)C++;else break}return{ok:!0,data:{user:{account:t.account,level:t.level,tags:t.tags,levelComment:t.levelComment??"",selfDesc:t.selfDesc??""},stats:{totalMinutes:i,sessions:s.length},lastReview:(nt.get(t.account)??[]).sort((m,f)=>f.at-m.at)[0]??null,recent:s.slice(0,20),topics:c,badges:[{id:"first",title:"第一次开口",unlocked:s.length>=1},{id:"streak5",title:"连续 5 天",unlocked:C>=5},{id:"ten",title:"10 分钟不冷场",unlocked:u>=10},{id:"stretch",title:"完成进阶挑战",unlocked:s.some(m=>m.mode==="stretch")},{id:"min300",title:"累计 300 分钟",unlocked:i>=300},{id:"friends3",title:"交到 3 个语伴",unlocked:$>=3},{id:"b2",title:"等级升到 B2",unlocked:t.level==="B2"},{id:"review20",title:"回看 20 次",unlocked:!1}]}}}const $t={A2:1,B1:2,B2:3},as=4;function is(e,t,s){return tt.map(a=>({name:a.name,level:a.level,color:a.color,tags:a.tags,shared:a.tags.filter(c=>t.includes(c)),diff:a.tags.filter(c=>!t.includes(c)),online:!1})).filter(a=>e==="chill"?a.shared.length>0:a.diff.length===a.tags.length||($t[a.level]??0)>($t[s]??0))}async function cs(e,t){const[s,a=""]=e.split("?"),c=new URLSearchParams(a),i=t??{};if(s==="/login"){const u=String(i.account??""),$=String(i.password??""),w=He.find(C=>C.account===u);return!w||w.password!==$?{ok:!1,error:"账号或密码错误（演示账号 demo / 123456）"}:{ok:!0,data:{ok:!0,user:{account:w.account,level:w.level,tags:w.tags,assessed:w.assessed}}}}if(s==="/level/assess")return{ok:!1,error:"静态演示模式：模型评分需要本地服务器"};if(s==="/level"){const u=String(i.account??""),$=He.find(d=>d.account===u);if(!$)return{ok:!1,error:"账号不存在"};const w=(d,p,j)=>Math.max(p,Math.min(j,d)),C=d=>typeof d=="number"&&Number.isFinite(d)?d:0,m=typeof i.readingAccuracy=="number"?Math.round(w(i.readingAccuracy,0,100)):null,_=(Array.isArray(i.answers)?i.answers:[]).slice(0,4).map(d=>{const p=d??{};return{seconds:C(p.seconds),words:C(p.words),pauses:C(p.pauses)}}),M=_.reduce((d,p)=>d+p.seconds,0),E=_.reduce((d,p)=>d+p.words,0),N=_.reduce((d,p)=>d+p.pauses,0),F=M/60,X=F>0?N/F:12,V=F>0?E/F:0,K=Math.round(w(100-X*8,20,95)),W=Math.round(w(V/1.5,20,95)),te=_.filter(d=>d.seconds>=8).length,z=_.length===0?30:Math.round(30+te/_.length*70),g=Math.round(m===null?K*.4+W*.3+z*.3:m*.35+K*.25+W*.2+z*.2),H=g>=80?"B2":g>=55?"B1":"A2",B=[...Array.isArray(i.interests)?i.interests.filter(d=>typeof d=="string"&&d.length>0):[],i.social,i.rhythm].filter(d=>typeof d=="string"&&d.length>0);$.level=H,$.tags=B;const b=i.assess;if(typeof b?.comment=="string"){$.levelComment=b.comment;const d=nt.get(u)??[];d.push({source:"level",topic:"初始定级",strength:"",improvement:b.comment,at:Date.now()}),nt.set(u,d)}return $.selfDesc=String(i.selfDesc??""),$.assessed=1,{ok:!0,data:{ok:!0,level:H,tags:B,scores:{accuracy:m,fluency:K,rate:W,completion:z,overall:g}}}}if(s==="/register"){const u=String(i.account??"");if(He.some(w=>w.account===u))return{ok:!1,error:"该账号已被注册（演示模式只存在浏览器里）"};const $={account:u,password:String(i.password??""),level:"B1",tags:[],assessed:0};return He.push($),st.set(u,[]),{ok:!0,data:{ok:!0,user:{account:u,level:$.level,tags:$.tags,assessed:0}}}}if(s==="/partners"){const u=c.get("mode")??"chill",$=(c.get("tags")??"").split(",").filter(Boolean),w=c.get("level")??"B1",C=Number(c.get("offset")??0)||0,m=is(u,$,w),f=m.length?C%m.length:0;return{ok:!0,data:{ok:!0,partners:[...m.slice(f),...m.slice(0,f)].slice(0,as),total:m.length,realCount:0}}}if(s==="/profile")return os(c.get("account")??"");if(s==="/practices"&&t===void 0){const u=c.get("account")??"";return{ok:!0,data:{ok:!0,practices:st.get(u)??[]}}}return s==="/feed"||s.startsWith("/posts")?{ok:!1,error:"静态演示模式：广场需要本地服务器"}:s.startsWith("/friends")||s.startsWith("/users")||s==="/peer-review"?{ok:!1,error:"静态演示模式：好友和互评需要本地服务器"}:s==="/messages"?{ok:!1,error:"静态演示模式：私信需要本地服务器"}:s.startsWith("/ai")?{ok:!1,error:"静态演示模式：AI 练习需要本地服务器（和 API key）"}:{ok:!1,error:"静态演示模式：这个功能需要本地服务器（房间、语音、匹配队列）"}}async function P(e,t){return cs(e,t)}const x={register:e=>P("/register",e),login:e=>P("/login",e),levelAssess:e=>P("/level/assess",e),level:e=>P("/level",e),partners:(e,t,s,a,c=0,i="")=>P(`/partners?mode=${encodeURIComponent(t)}&tags=${encodeURIComponent(s.join(","))}&level=${encodeURIComponent(a)}&offset=${c}&account=${encodeURIComponent(e)}&topic=${encodeURIComponent(i)}`),practices:e=>P(`/practices?account=${encodeURIComponent(e)}`),addPractice:e=>P("/practices",e),profile:e=>P(`/profile?account=${encodeURIComponent(e)}`),roomInvite:e=>P("/room/invite",e),roomJoin:e=>P("/room/join",e),roomState:(e,t)=>P(`/room/state?roomId=${encodeURIComponent(e)}&clientId=${encodeURIComponent(t)}`),roomLeave:e=>P("/room/leave",e),queueJoin:e=>P("/queue",e),queueLeave:e=>P("/queue/leave",e),presence:e=>P("/presence",e),inviteSend:e=>P("/invite",e),invites:e=>P(`/invites?account=${encodeURIComponent(e)}`),inviteRespond:e=>P("/invite/respond",e),roomCreate:e=>P("/room/create",e),saveTranscript:e=>P("/transcript",e),aiStatus:()=>P("/ai/status"),aiSession:e=>P("/ai/session",e),aiChat:e=>P("/ai/chat",e),aiReview:e=>P("/ai/review",e),friends:e=>P(`/friends?account=${encodeURIComponent(e)}`),friendRequest:e=>P("/friends/request",e),friendRespond:e=>P("/friends/respond",e),friendRemove:e=>P("/friends/remove",e),friendSearch:(e,t)=>P(`/friends/search?q=${encodeURIComponent(e)}&account=${encodeURIComponent(t)}`),userView:(e,t)=>P(`/users/view?account=${encodeURIComponent(e)}&viewer=${encodeURIComponent(t)}`),peerReview:e=>P("/peer-review",e),peerLatest:(e,t)=>P(`/peer-review/latest?to=${encodeURIComponent(e)}&from=${encodeURIComponent(t)}`),messages:(e,t)=>P(`/messages?account=${encodeURIComponent(e)}&with=${encodeURIComponent(t)}`),sendMessage:e=>P("/messages",e),feed:(e,t={})=>P(`/feed?account=${encodeURIComponent(e)}&topic=${encodeURIComponent(t.topic??"")}&friends=${t.friends?"1":"0"}&offset=${t.offset??0}`),createPost:e=>P("/posts",e),likePost:(e,t)=>P("/posts/like",{account:t}),deletePost:(e,t)=>P("/posts/delete",{account:t}),commentPost:e=>P("/posts/comment",e),signalSend:e=>P("/signal",e),signalPoll:(e,t)=>P(`/signal?roomId=${encodeURIComponent(e)}&since=${t}`)},at="linguamate.session";function me(){const e=localStorage.getItem(at);if(!e)return null;try{return JSON.parse(e)}catch{return null}}function it(e){localStorage.setItem(at,JSON.stringify(e))}function rs(e){const t=me();if(!t)return null;const s={...t,...e};return it(s),s}function Ht(){localStorage.removeItem(at)}async function ls(e){const t=await x.register(e);return t.ok?(it(t.data.user),{ok:!0}):{ok:!1,msg:t.error}}async function ds(e,t){const s=await x.login({account:e,password:t});return s.ok?(it(s.data.user),{ok:!0}):{ok:!1,msg:s.error}}const It="lm.client";function Ie(){let e=sessionStorage.getItem(It);return e||(e=crypto.randomUUID(),sessionStorage.setItem(It,e)),e}let ot=[];function Oe(e){ot.push(e)}function us(){for(const e of ot)try{e()}catch{}ot=[]}const Dt={最近一次旅行:{title:"最近一次旅行",words:["trip","scenery","crowded","get away","book a ticket","local food"],phrases:["I went to … for a few days.","The thing I remember most is …","I'd go back tomorrow if I could."],questions:["Where did you go and who did you go with?","Was there anything you would do differently?"],sample:"Last spring I went to a small town near the mountains with two friends. We stayed for three days and mostly walked around. The thing I remember most is the morning market — it was noisy but the food was amazing. I would go back, but next time I would go on a weekday.",tips:["trip 的 /tr/ 不要读成「吹」","scenery 重音在第一个音节"],background:"小城/小镇话题在英国口语里很常见，说具体细节比说形容词更容易听懂。",followUps:["Would you go again?","Do you prefer cities or small towns?"]},你最近在追的剧:{title:"你最近在追的剧",words:["episode","plot","character","hooked","recommend","binge-watch"],phrases:["I'm three episodes in and already hooked.","The plot is simple, but the acting carries it.","No spoilers, I promise."],questions:["What are you watching right now?","Would you recommend it to a beginner?"],sample:"I'm watching a crime series at the moment. I'm only three episodes in, but I'm already hooked. The plot is not very original, but the main character is really well written. I'd recommend it if you like slow stories.",tips:["character 的 ch 读 /k/","hooked 结尾的 /t/ 要轻"],background:"聊剧最容易冷场在「剧名」——准备一句剧情概括比记住剧名更有用。",followUps:["Who is your favourite character?","Do you watch with subtitles?"]},一个让你开心的周末:{title:"一个让你开心的周末",words:["weekend","sleep in","hang out","unexpected","make my day","chill"],phrases:["I slept in and then …","Out of nowhere, …","It still makes me smile."],questions:["What did you do last weekend?","What makes a weekend good for you?"],sample:"Last weekend I did almost nothing, and that was the point. I slept in, made a late breakfast, and then walked to a park nearby. Out of nowhere, I met a friend I had not seen for months. We just sat and talked for two hours.",tips:["slept 的 /pt/ 连读要轻","weekend 重音在第一音节"],background:"「什么都不做」也是好答案，比硬编行程更自然。",followUps:["Do you prefer busy or quiet weekends?","What did you do on Sunday?"]},你最拿手的一道菜:{title:"你最拿手的一道菜",words:["recipe","ingredient","stir-fry","season","boil","taste"],phrases:["It only takes about ten minutes.","The key is to …","I learned it from …"],questions:["What can you cook well?","How did you learn to make it?"],sample:"The one thing I can cook well is tomato and egg noodles. It only takes about ten minutes. The key is to stir-fry the egg first, then take it out before you cook the tomato. I learned it from my mother, and I still make it the same way.",tips:["ingredient 重音在第二个音节","recipe 读 /ˈresəpi/，不是「瑞赛普」"],background:"讲菜谱时用 first / then / after that，比背单词更像「会说」。",followUps:["Is it easy for a beginner?","What food do you miss from home?"]},通勤路上你做什么:{title:"通勤路上你做什么",words:["commute","subway","traffic","podcast","on the way","rush hour"],phrases:["It takes me about … minutes.","I usually listen to …","The worst part is …"],questions:["How do you get to work or school?","What do you do on the way?"],sample:"I take the subway, and it takes about forty minutes. On the way I usually listen to a podcast or review vocabulary. The worst part is rush hour — sometimes I have to wait for two or three trains.",tips:["commute 重音在第二个音节","usually 读 /ˈjuːʒuəli/，别读成「优苏里」"],background:"通勤是雅思 part 1 高频题，说清楚「多久 + 干什么 + 最烦哪一段」就够。",followUps:["Would you rather drive?","What do you do when the train is late?"]},"手机里最常用的三个 App":{title:"手机里最常用的三个 App",words:["app","notification","screen time","useful","annoying","delete"],phrases:["I use it mostly for …","I should probably spend less time on …","It's useful but distracting."],questions:["Which apps do you use the most?","Is there one you would like to use less?"],sample:"The three apps I use most are a chat app, a map app and a video app. I use the map app mostly for commuting, and the video app when I am too tired to read. Honestly, I should spend less time on the video app. It is useful but distracting.",tips:["apps 的复数 /s/ 要出来","distracting 重音在第二个音节"],background:"这类题好答，因为例子是你自己的日常，词汇不够也能说清楚。",followUps:["Which one could you live without?","Do you turn off notifications?"]},你最近在学什么:{title:"你最近在学什么",words:["practise","struggle with","get the hang of","progress","step by step","routine"],phrases:["I've been learning it for about two months.","The hardest part is …","I try to practise a little every day."],questions:["What are you learning these days?","What is the hardest part of it?"],sample:"I've been learning English speaking for about two months. The hardest part is not grammar — it is speaking without planning first. I try to practise ten minutes every day, and I record myself once a week to hear the difference.",tips:["practise 重音在第一个音节","months 结尾的 /θs/ 别省略"],background:"「在学什么」几乎必被追问「难在哪」，先想好一句「难在哪」。",followUps:["How do you practise?","What would you like to learn next?"]},工作或学习里最烦的事:{title:"工作或学习里最烦的事",words:["deadline","handle","figure out","delay","pressure","give up"],phrases:["The most annoying thing is …","I haven't figured out how to …","I try not to give up."],questions:["What is the most annoying part of your week?","How do you usually deal with it?"],sample:"The most annoying thing for me is waiting for other people to finish their part. I cannot start until they do, so everything gets pushed back. I have not figured out a good way to handle it yet. Usually I just make a list and do what I can.",tips:["figured 的 /g/ 不要吞掉","pressure 读 /ˈpreʃə/"],background:"抱怨类话题最容易说成抱怨，加一句「我怎么处理」会显得成熟。",followUps:["Does it affect your sleep?","What would you change about it?"]},一张你舍不得删的照片:{title:"一张你舍不得删的照片",words:["photo","memory","blurry","take a picture","look back","moment"],phrases:["It's not even a good photo — it's blurry.","Whenever I look at it, I remember …","I keep it because …"],questions:["What is one photo you would never delete?","Why does it matter to you?"],sample:"It's a photo of my grandparents' kitchen, and it is honestly blurry. I took it by accident one summer. Whenever I look at it, I remember the noise and the smell of that kitchen. I keep it because nobody cooks there anymore.",tips:["photo 的 /f/ 用上牙轻碰下唇","blurry 重音在第一音节"],background:"讲照片=讲一个小故事，用「时间 + 谁 + 为什么留着」三段就够。",followUps:["Do you print photos?","Do you take many photos?"]},如果明天放假一天:{title:"如果明天放假一天",words:["day off","plan","spontaneous","somewhere","relax","waste"],phrases:["If I had a day off tomorrow, I would …","I'd probably end up …","I would not plan anything."],questions:["What would you do with a free day?","Would you plan it or just go?"],sample:"If I had a day off tomorrow, I would not plan anything. I would probably sleep in, then take a train somewhere near the city and walk around. I would end up in a small restaurant and waste the whole afternoon there.",tips:["would 的 /d/ 轻轻带出即可","I'd 读成一个音节"],background:"虚拟语气（would）用错也不影响交流，敢用就比不用强。",followUps:["Would you go alone or with someone?","What would you avoid doing?"]}},ps=["最近一次旅行","你最近在追的剧","你最拿手的一道菜","通勤路上你做什么","如果明天放假一天"],hs={电影迷:["你最近在追的剧","一张你舍不得删的照片"],科技控:["手机里最常用的三个 App","你最近在学什么"],旅行党:["最近一次旅行","如果明天放假一天"],社会派:["工作或学习里最烦的事","通勤路上你做什么"],摄影:["一张你舍不得删的照片","最近一次旅行"],健身:["你最拿手的一道菜","通勤路上你做什么"],宠物:["一张你舍不得删的照片","一个让你开心的周末"],动漫:["你最近在追的剧","一张你舍不得删的照片"],咖啡:["你最拿手的一道菜","通勤路上你做什么"],露营:["最近一次旅行","如果明天放假一天"],音乐虫:["你最近在追的剧","一张你舍不得删的照片"],美食家:["你最拿手的一道菜","最近一次旅行"],游戏党:["你最近在追的剧","手机里最常用的三个 App"],读书人:["你最近在学什么","一张你舍不得删的照片"]},ms=["工作或学习里最烦的事","你最近在学什么"];function vs(e){const t=[];for(const s of e)for(const a of hs[s]??[])t.includes(a)||t.push(a);for(const s of ms)t.includes(s)||t.push(s);return t.slice(0,4)}function ct(e){return Dt[e]??null}const fs=[],Be=[{title:"最近一件让你开心的小事",en:"A small thing that made your day",tips:[{en:"Honestly, the smallest thing made my day yesterday.",cn:"说真的，昨天一件极小的事让我开心了一整天。"},{en:"It's nothing special, but it still makes me smile.",cn:"没什么特别的，但想起来还是会笑。"},{en:"I guess small things hit harder than big ones.",cn:"我觉得小事反而比大事更打动人。"},{en:"I almost missed it, but then I noticed and felt great.",cn:"我差点错过，但注意到之后心情特别好。"}]},{title:"你最近在追的剧或游戏",en:"What you are binge-watching lately",tips:[{en:"I'm three episodes in and already hooked.",cn:"我才看了三集就已经上头了。"},{en:"The plot is simple, but the acting carries it.",cn:"剧情一般，但演技撑住了。"},{en:"I'd recommend it if you like slow stories.",cn:"如果你喜欢慢节奏的故事，我推荐。"},{en:"No spoilers, I promise.",cn:"放心，我不剧透。"}]},{title:"如果能立刻去一个地方",en:"One place you would go tomorrow",tips:[{en:"If I could teleport, I would be on a beach right now.",cn:"要是能瞬移，我现在就在海滩上了。"},{en:"I have been saving a trip for months.",cn:"我为一个旅行攒了好几个月的钱。"},{en:"I prefer small towns to big cities.",cn:"比起大城市，我更喜欢小镇。"},{en:"The food is honestly half the reason.",cn:"说真的，吃占了一半的理由。"}]}],Q=e=>document.querySelector(e),bs={chill:"轻松闲聊",stretch:"挑战进阶"};function jt(e){return`
    <div class="topic-head">
      <span class="badge">今日推荐话题</span>
      <h2>${e.title}</h2>
      <p class="sub">${e.en}</p>
    </div>
    <ul class="tips">
      ${e.tips.map(t=>`<li><b>${t.en}</b><span>${t.cn}</span></li>`).join("")}
    </ul>`}function gs(){const e=me();return`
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
          <div id="topic-box">${jt(Be[0])}</div>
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
  </div>`}function ws(){const e=me(),t=e?.tags??fs,s=e?.level??"B1";let a="";const c=h=>{try{speechSynthesis.cancel();const T=new SpeechSynthesisUtterance(h);T.lang="en-US",T.rate=.9,window.setTimeout(()=>{try{speechSynthesis.speak(T)}catch{}},20)}catch{}},i=Q("#stage"),u=Q("#stage-head"),$=Q("#modes"),w=Q("#search-area"),C=Q("#results"),m=Q("#topic-box"),f=Q("#invite-mask"),_=Q("#invite-list");let M=null,E=0,N,F,X=0,V=0,K=0,W=0;const te=()=>{N!==void 0&&(window.clearInterval(N),N=void 0)},z=()=>{m.innerHTML=jt(Be[X])},g=()=>{if(!M){w.innerHTML="";return}w.innerHTML=`
      <div class="bar">
        <span class="search-dot"></span>
        <b>正在找「${bs[M]}」的语伴…</b>
        <span class="muted">已等待 <span id="wait">${E}</span> 秒</span>
        <button class="btn ghost sm" type="button" id="cancel">取消匹配</button>
      </div>
      <p class="ai-hint" id="ai-hint" ${E<15?"hidden":""}>
        还没找到合适的？<button class="link" type="button" id="ai">换 AI 练习 →</button>
      </p>`,Q("#cancel").onclick=d,Q("#ai").onclick=()=>{te(),x.queueLeave({clientId:Ie()}),sessionStorage.setItem("lm.ai.start",JSON.stringify({mode:M??"chill",topic:a})),location.hash="#/ai"}},H=h=>{if(h.length===0){C.innerHTML='<div class="empty-box">这个模式里现在没有人，等一会儿再试</div>';return}const T=h.length-W,D=K>T;C.innerHTML=`
      ${D?'<div class="results-bar"><button class="btn ghost sm" type="button" id="reshuffle">换一批</button></div>':""}
      <div class="grid-mates">
        ${h.map(k=>{const ie=k.online?k.sameTopic?'<span class="shared same">同话题</span>':'<span class="shared">在线</span>':M==="chill"?`<span class="shared">共同标签 ${k.shared.length}</span>`:k.diff.length>=2?`<span class="shared diff">话题差异 ${k.diff.length}</span>`:k.diff.length===1?`<span class="shared diff">新话题 ${k.diff[0]}</span>`:'<span class="shared diff">等级更高</span>',ge=k.online?`<button class="btn sm" type="button" data-invite-user="${k.name}">邀请</button>`:'<span class="muted">示例语伴</span>';return`
          <article class="mate">
            <div class="mate-head">
              <span class="ava" style="background:${k.color}">${k.name[0]}</span>
              <div><b>${k.name}</b><span class="muted">${k.level}</span></div>
              ${ie}
            </div>
            <div class="tags">
              ${k.tags.map(Le=>`<span class="tag ${k.shared.includes(Le)?"hit":""}">${Le}</span>`).join("")}
            </div>
            <div class="mate-actions">${ge}</div>
          </article>`}).join("")}
      </div>`,C.querySelectorAll("[data-invite-user]").forEach(k=>{k.onclick=async()=>{if(!e)return;k.disabled=!0,k.textContent="邀请中…";const ie=await x.inviteSend({fromAccount:e.account,fromClientId:Ie(),toAccount:k.dataset.inviteUser??""});if(!ie.ok){k.disabled=!1,k.textContent="邀请",C.insertAdjacentHTML("beforeend",`<div class="empty-box">${ie.error}</div>`);return}location.hash="#/wait/"+ie.data.roomId}});const G=document.querySelector("#reshuffle");G&&(G.onclick=()=>{I(V+4)})},I=async h=>{const T=M;if(!T||!e)return;const D=await x.partners(e.account,T,t,s,h,a);if(!(!M||M!==T)){if(!D.ok){C.innerHTML=`<div class="empty-box">${D.error}</div>`;return}K=D.data.total,W=D.data.realCount,V=K?h%K:0,H(D.data.partners)}},B=async h=>{e&&await x.presence({account:e.account,clientId:Ie()})},b=async(h,T)=>{M=h,a=T,E=0,te(),i.classList.add("is-searching"),u.hidden=!0,$.hidden=!0,g(),C.innerHTML="";const D=document.querySelector("#wait");D&&(D.textContent="0"),N=window.setInterval(()=>{E++;const G=document.querySelector("#wait");G&&(G.textContent=String(E)),E===15&&g()},1e3),V=0,K=0,W=0,await B(),await I(0),window.clearInterval(F),F=window.setInterval(()=>{M&&I(V)},3e3)};function d(){te(),window.clearInterval(F),M&&x.queueLeave({clientId:Ie()}),M=null,E=0,V=0,K=0,W=0,w.innerHTML="",C.innerHTML="",i.classList.remove("is-searching"),u.hidden=!1,$.hidden=!1,B()}const p=h=>{if(e){if(h.length===0){f.hidden=!0,_.innerHTML="";return}f.hidden=!1,_.innerHTML=h.map(T=>`
        <div class="invite-row" data-invite="${T.id}">
          <b class="invite-name">${T.from}</b>
          <div class="tags">
            ${T.tags.map(D=>`<span class="tag ${t.includes(D)?"hit":""}">${D}</span>`).join("")}
          </div>
          <div class="invite-row-actions">
            <button class="btn sm" type="button" data-accept="${T.id}">接受</button>
            <button class="btn ghost sm" type="button" data-decline="${T.id}">拒绝</button>
          </div>
        </div>`).join(""),_.querySelectorAll("[data-accept]").forEach(T=>{T.onclick=async()=>{const D=await x.inviteRespond({inviteId:T.dataset.accept??"",account:e.account,clientId:Ie()});D.ok&&D.data.roomId&&(f.hidden=!0,location.hash="#/room/"+D.data.roomId)}}),_.querySelectorAll("[data-decline]").forEach(T=>{T.onclick=async()=>{await x.inviteRespond({inviteId:T.dataset.decline??"",account:e.account,clientId:Ie()}),await j()}})}},j=async()=>{if(!e)return;const h=await x.invites(e.account);h.ok&&p(h.data.invites)},A=Q("#prep-mask"),O=Q("#prep-title"),l=Q("#prep-body"),S=Q("#prep-actions");let q,le="match",oe="chill",U="";const ae=()=>{window.clearInterval(q),A.hidden=!0,l.innerHTML="",S.innerHTML=""};Q("#prep-close").onclick=()=>{ae(),B()};const Y=async(h,T)=>{if(!e)return;const D=await x.roomCreate({account:e.account,clientId:Ie()});if(!D.ok){C.innerHTML=`<div class="empty-box">${D.error}</div>`;return}location.hash="#/room/"+D.data.roomId},se=()=>{const h=U,T=oe,D=le;ae(),D==="create"?Y():b(T,h)},de=()=>{const h=ct(U);if(!h){l.innerHTML='<p class="muted">这个话题还没有预习内容</p>';return}l.innerHTML=`
      <div class="prep-scroll">
        <div class="prep-line"><h5>背景</h5><p>${h.background}</p></div>
        <div class="prep-line"><h5>6 个词</h5><div class="words">${h.words.map(k=>`<button class="word" type="button" data-say="${k}">${k}</button>`).join("")}</div></div>
        <div class="prep-line"><h5>3 个句型</h5>${h.phrases.map(k=>`<div class="phrase" data-say="${k}"><span class="en">${k}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
        <div class="prep-line"><h5>示范回答</h5><div class="phrase" data-say="${h.sample}"><span class="en">${h.sample}</span><button class="say" type="button">🔊</button></div></div>
        <div class="prep-line"><h5>发音提醒</h5><ul class="prep-list">${h.tips.map(k=>`<li>${k}</li>`).join("")}</ul></div>
        <div class="prep-line"><h5>可以问对方</h5>${h.questions.map(k=>`<div class="phrase" data-say="${k}"><span class="en">${k}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
        <div class="prep-line"><h5>可能被追问</h5><ul class="prep-list">${h.followUps.map(k=>`<li>${k}</li>`).join("")}</ul></div>
      </div>
      <p class="prep-tip">点 🔊 听读音；再点同一个可以停止朗读。</p>`;let T=null;l.querySelectorAll("[data-say]").forEach(k=>{k.onclick=ie=>{if(ie.stopPropagation(),T===k&&speechSynthesis.speaking){speechSynthesis.cancel(),T=null;return}T=k,c(k.dataset.say??"")}});let D=20;const G=()=>{S.innerHTML=`
        <button class="btn ghost sm" id="prep-skip" type="button">跳过预习</button>
        <button class="btn sm" id="prep-go" type="button" ${D>0?"disabled":""}>${D>0?`开始（${D}s）`:"开始"}</button>`,Q("#prep-skip").onclick=se,Q("#prep-go").onclick=se};G(),window.clearInterval(q),q=window.setInterval(()=>{D-=1,D<=0&&(D=0,window.clearInterval(q)),G()},1e3)},ue=(h,T)=>{le=T,oe=h;const D=h==="chill"?ps:vs(t);O.textContent=h==="chill"?"轻松闲聊：先选一个话题":"挑战进阶：按你的标签推荐",S.innerHTML="",l.innerHTML=`
      <p class="prep-note">选好话题后先看预习素材，20 秒后可开始（也可跳过）。</p>
      <div class="topic-grid">
        ${D.map(G=>`<button class="topic-card" type="button" data-topic="${G}">${G}</button>`).join("")}
      </div>`,l.querySelectorAll("[data-topic]").forEach(G=>{G.onclick=()=>{U=G.dataset.topic??D[0],O.textContent=U,de()}}),A.hidden=!1},J=Q("#room-menu");let pe;const ce=()=>{window.clearTimeout(pe),J.classList.add("open")},xe=()=>{window.clearTimeout(pe),pe=window.setTimeout(()=>J.classList.remove("open"),800)},ke=()=>{window.clearTimeout(pe),J.classList.remove("open")};J.addEventListener("mouseenter",ce),J.addEventListener("mouseleave",xe),document.addEventListener("click",ke),Q("#room-menu-btn").onclick=h=>{h.stopPropagation(),J.classList.toggle("open")};const o=Q("#new-room-mask");document.querySelectorAll("[data-room]").forEach(h=>{h.onclick=()=>{if(h.dataset.room==="join"){location.hash="#/join";return}o.hidden=!1}}),o.querySelectorAll("[data-new-mode]").forEach(h=>{h.onclick=()=>{o.hidden=!0,ue(h.dataset.newMode??"chill","create")}}),Q("#new-room-cancel").onclick=()=>{o.hidden=!0},Q("#lobby-logout").onclick=()=>{Ht(),location.hash="#/login"},Q("#topic-next").onclick=()=>{if(Be.length<2)return;let h=X;for(;h===X;)h=Math.floor(Math.random()*Be.length);X=h,z()},$.querySelectorAll(".mode").forEach(h=>{h.onclick=()=>ue(h.dataset.mode??"chill","match")});const v=window.setInterval(()=>{B()},3e3),y=window.setInterval(()=>{j()},2e3);B(),j(),Oe(()=>{window.clearInterval(v),window.clearInterval(y),window.clearInterval(F),window.clearTimeout(pe),document.removeEventListener("click",ke),J.removeEventListener("mouseenter",ce),J.removeEventListener("mouseleave",xe),te(),B()})}const St=e=>document.querySelector(e),xt=["#7c6cf6","#12b3a6","#ff6b4a","#f0a91b","#0ea5e9","#8b5cf6","#ef4444","#14b8a6"];function ys(e){let t=0;for(const s of e)t+=s.charCodeAt(0);return xt[t%xt.length]}function rt(e){const t=new Date(e);return`${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}const We=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t),ks={room:"真人练习",ai:"AI 练习",level:"初始定级"};function $s(e){if(!e)return`<div class="review-card">
      <div class="review-head"><b>评语</b></div>
      <p class="review-empty">还没有评语。完成一次练习或重新定级后，这里会显示最近一次的建议。</p>
    </div>`;const t=ks[e.source]??"练习";return`<div class="review-card">
    <div class="review-head">
      <b>评语</b>
      <span class="review-meta">${rt(e.at)} · ${t}${e.topic?` · ${We(e.topic)}`:""}</span>
    </div>
    ${e.strength?`<div class="rv"><b>优点</b><span>${We(e.strength)}</span></div>`:""}
    <div class="rv"><b>改进</b><span>${We(e.improvement)}</span></div>
  </div>`}function Is(e){if(e.length===0)return'<div class="empty-box">还没有练习记录，去大厅找一个语伴吧</div>';const t=[];let s=-1;for(const a of e.slice(0,20)){const c=new Date(a.at).getFullYear();c!==s&&(t.push(`<li class="year-row">${c} 年</li>`),s=c);const i=a.mode==="chill"?'<span class="mode-badge chill">闲聊</span>':a.mode==="stretch"?'<span class="mode-badge stretch">进阶</span>':"";t.push(`<li class="p-row">
      <span class="r-date">${rt(a.at)}</span>
      <span class="r-who">${a.partner}</span>
      ${i}
      <span class="r-min ${a.minutes<3?"short":""}">${a.minutes} 分钟</span>
      <span class="r-tags">${a.tags.map(u=>`<i>${u}</i>`).join("")}</span>
    </li>`)}return`<ul class="recent-list">${t.join("")}</ul>`}const Ss={电影迷:"影视",科技控:"科技",旅行党:"旅行",社会派:"社会",音乐虫:"音乐",美食家:"美食",游戏党:"游戏",读书人:"读书"};function xs(e){const t=e.length,s=300,a=150,c=100,i=Math.max(...e.map(M=>M.minutes),1),u=(M,E)=>{const N=-Math.PI/2+M*2*Math.PI/t;return[a+Math.cos(N)*E,a+Math.sin(N)*E]},$=[.25,.5,.75,1].map(M=>`<polygon points="${e.map((E,N)=>u(N,c*M).join(",")).join(" ")}" fill="none" stroke="#e6e7eb" />`).join(""),w=e.map((M,E)=>{const[N,F]=u(E,c);return`<line x1="${a}" y1="${a}" x2="${N}" y2="${F}" stroke="#e6e7eb" />`}).join(""),C=e.map(M=>M.minutes>0?Math.max(c*.1,M.minutes/i*c):0),m=e.map((M,E)=>u(E,C[E]).join(",")).join(" "),f=e.map((M,E)=>{const[N,F]=u(E,C[E]);return`<circle cx="${N}" cy="${F}" r="3" fill="#12b3a6" />`}).join(""),_=e.map((M,E)=>{const[N,F]=u(E,c+26);return`<text x="${N}" y="${F}" text-anchor="middle" dominant-baseline="middle" font-size="11" fill="#6b7280">${Ss[M.tag]??M.tag}</text>`}).join("");return`<svg class="radar" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
    ${$}${w}
    <polygon points="${m}" fill="rgba(18,179,166,0.16)" stroke="#12b3a6" stroke-width="2" stroke-linejoin="round" />
    ${f}${_}
  </svg>`}function Ts(e){if(e.length===0)return'<div class="empty-box">还没有练习记录，聊过一次就会有图</div>';if(e.length<3)return`<ul class="topic-bars">${e.map(s=>`<li><span>${s.tag}</span><b>${s.minutes} 分钟</b></li>`).join("")}</ul>`;const t=e.slice(0,3).map(s=>`${s.tag} ${s.minutes}′`).join(" · ");return`<div class="radar-wrap">${xs(e)}</div><p class="topic-top">聊得最多：${t}</p>`}function Ls(e){const t=e.user,s=e.recent??[],a=e.topics??[],c=e.badges??[],i=s.length?rt(s[0].at):"—";return`
    <section class="card pcard">
      <div class="pcard-head">
        <span class="ava big" style="background:${ys(t.account)}">${t.account[0]}</span>
        <div class="pcard-who">
          <h1>${t.account}</h1>
          <span class="level-badge">${t.level}</span>
        </div>
      </div>

      <div class="tags">
        ${t.tags.map(u=>`<span class="tag">${u}</span>`).join("")}
      </div>

      ${$s(e.lastReview)}

      ${t.selfDesc?`<p class="self-desc">${We(t.selfDesc)}</p>`:""}

      <div class="stats">
        <div class="stat"><b>${e.stats.totalMinutes}</b><span>累计练习分钟</span></div>
        <div class="stat"><b>${e.stats.sessions}</b><span>练习次数</span></div>
        <div class="stat"><b>${i}</b><span>最近一次</span></div>
      </div>
    </section>

    <section class="card recent">
      <h2>最近练习</h2>
      ${Is(s)}
    </section>

    <section class="card growth">
      <h2>成长图谱</h2>
      <p class="sub">按聊过的话题统计（分钟）</p>
      ${Ts(a)}
    </section>

    <section class="card badges-card">
      <h2>成就墙</h2>
      <div class="badge-grid">
        ${c.map(u=>`<div class="badge ${u.unlocked?"":"lock"}"><b>${u.title}</b><span>${u.unlocked?"已解锁":"未解锁"}</span></div>`).join("")}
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
      ${me()?'<div class="card"><div class="empty-box">正在加载…</div></div>':'<div class="card"><div class="empty-box">未登录</div></div>'}
    </div>
  </div>`}function Ms(){const e=St("#profile-body"),t=me();if(St("#profile-logout").onclick=()=>{Ht(),location.hash="#/login"},!t)return;(async()=>{const a=await x.profile(t.account);if(!a.ok){e.innerHTML=`<div class="card"><div class="empty-box">${a.error}</div></div>`;return}try{e.innerHTML=Ls(a.data)}catch(c){console.error("[profile] 渲染失败",c),e.innerHTML='<div class="card"><div class="empty-box">页面数据不完整，刷新试试；还不行就把这里的情况告诉开发者</div></div>'}})()}const ye=e=>document.querySelector(e),Tt=45,Qe=20,Lt="My name is Alex and I live in a small city near the sea. On weekdays I study in the morning and work in a small cafe in the afternoon. In the evening I usually go running by the river, and then I read for half an hour before bed.",Ct=["What do you usually do on a normal weekday?","What is one thing you would like to change about your daily routine?"],qs=["电影迷","科技控","旅行党","社会派"],As=["破冰者","慢热型","倾听者"],Es=["短平快","深聊派"];function Rs(){return`<div class="level-shell">
    <div class="level-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions"><span class="muted">${me()?.account??"未登录"}</span></div>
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
  </div>`}function Hs(e,t,s=12){return new Promise(a=>{const c=document.createElement("div");c.className="mask",c.innerHTML=`<div class="modal ask-modal">
      <h3>${e}</h3>
      <input id="ask-input" maxlength="${s}" placeholder="${t}" />
      <div class="ask-actions">
        <button class="btn ghost sm" type="button" data-cancel>取消</button>
        <button class="btn sm" type="button" data-ok>确定</button>
      </div>
    </div>`,document.body.appendChild(c);const i=c.querySelector("#ask-input"),u=$=>{c.remove(),a($)};i.focus(),c.querySelector("[data-ok]").addEventListener("click",()=>u(i.value.trim()||null)),c.querySelector("[data-cancel]").addEventListener("click",()=>u(null)),i.addEventListener("keydown",$=>{$.key==="Enter"&&u(i.value.trim()||null)})})}function Ds(){const e=me();if(!e){location.hash="#/login";return}const t=ye("#level-body"),s=ye("#side-body"),a=ye(".level-grid"),c=ye(".level-side");let i=null,u=null,$=null,w=!1,C=null;const m=[],f=g=>{c.hidden=!g,c.style.display=g?"":"none",a.classList.toggle("full",!g)},_=()=>{s.innerHTML=`
      <h3>朗读提示</h3>
      <ul class="side-list">
        <li>不用读快，<b>清楚</b>比快重要。</li>
        <li>读错了继续往下读，不用回头改。</li>
        <li>遇到不会的词，跳过去就好。</li>
        <li>读完按「我读完了」。</li>
      </ul>`},M=g=>{s.innerHTML=`
      <h3>第 ${g+1} 题怎么答</h3>
      <ul class="side-list">
        <li>先用一句话回答，再补一个<b>细节</b>或例子。</li>
        <li>最多 ${Qe} 秒，够了就点「说完了」。</li>
        <li>不会的词，用简单的词绕着说。</li>
        <li>可以说 "um…" 停顿，但别一直沉默。</li>
      </ul>`},E=()=>{u&&(u.close().catch(()=>{}),u=null)},N=async()=>i||(i=await navigator.mediaDevices.getUserMedia({audio:!0}),i),F=async(g,H)=>{const I=await N();let B=0,b=0,d=!1,p=0,j=!1,A="",O="";return await new Promise(l=>{let S=0,q;const le=()=>{if(j)return;j=!0,window.clearInterval(S),q&&window.clearInterval(q),E();const U=(A||O).trim();l({seconds:B,text:U,words:U.split(/\s+/).filter(Boolean).length,pauses:b})};$=le;const oe=window.SpeechRecognition??window.webkitSpeechRecognition;if(oe)try{const U=new oe;U.lang="en-US",U.continuous=!0,U.interimResults=!0,U.onresult=ae=>{const Y=ae;let se="";for(let de=Y.resultIndex;de<Y.results.length;de++){const ue=Y.results[de];ue.isFinal?A=`${A} ${ue[0].transcript}`.trim():se+=ue[0].transcript}O=se.trim()},U.onerror=()=>{},U.onend=()=>{},U.start(),Re=U}catch{Re=null}try{u=new AudioContext;const U=u.createMediaStreamSource(I),ae=u.createAnalyser();ae.fftSize=512,U.connect(ae);const Y=new Float32Array(ae.fftSize);q=window.setInterval(()=>{ae.getFloatTimeDomainData(Y);let se=0;for(let J=0;J<Y.length;J++)se+=Y[J]*Y[J];const de=Math.sqrt(se/Y.length)>.02,ue=Date.now();de?(p=ue,d=!0):d&&ue-p>1200&&(d=!1,b++)},100)}catch{}S=window.setInterval(()=>{B++,H(B),B>=g&&le()},1e3),H(0)}).finally(()=>{try{Re?.stop()}catch{}Re=null,$=null})},X=()=>{f(!0),_(),t.innerHTML=`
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

      <div class="steps-hint">第 1 步 / 共 3 步</div>`,ye("#rec-go").onclick=async()=>{const g=ye("#rec-err");try{if(!navigator.mediaDevices?.getUserMedia){g.textContent="这个浏览器不支持麦克风，换 Edge 或 Chrome",g.hidden=!1;return}await N()}catch(I){const B=I instanceof DOMException?I.name:"";g.textContent=B==="NotAllowedError"?"你拒绝了麦克风权限：点地址栏左边的锁，把麦克风改成允许":"打不开麦克风",g.hidden=!1;return}ye("#rec-go").hidden=!0;const H=ye("#rec-stop");H.hidden=!1,H.onclick=()=>$?.(),C=await F(Tt,I=>{const B=document.querySelector("#rec-timer");B&&(B.textContent=Mt(I))}),!w&&V(0)}},V=g=>{f(!0),M(g),t.innerHTML=`
      <div class="passage">
        <div class="passage-label">第 ${g+1} 题（限时 ${Qe} 秒）</div>
        <p class="question">${Ct[g]}</p>
      </div>

      <div class="rec-stage small">
        <div class="rec-timer" id="rec-timer">00:00</div>
      </div>

      <button class="btn" id="ans-go" type="button">开始回答</button>
      <button class="btn ghost" id="ans-stop" type="button" hidden>说完了</button>

      <div class="steps-hint">第 ${g+2} 步 / 共 3 步</div>`,ye("#ans-go").onclick=async()=>{ye("#ans-go").hidden=!0;const H=ye("#ans-stop");H.hidden=!1,H.onclick=()=>$?.();const I=await F(Qe,B=>{const b=document.querySelector("#rec-timer");b&&(b.textContent=Mt(B))});w||(m.push(I),g+1<Ct.length?V(g+1):W())}},K=async()=>{const g=m.map(I=>I.text).filter(Boolean);if(!C&&g.length===0)return null;const H=await x.levelAssess({readingText:C?.text??"",answers:g});return H.ok?H.data:null},W=async()=>{f(!1),t.innerHTML=`
      <div class="analyzing">
        <div class="dots"><i></i><i></i><i></i></div>
        <p class="sub">正在分析你的朗读和回答……</p>
      </div>`;const[g]=await Promise.all([K(),new Promise(H=>setTimeout(H,1200))]);w||z(g)},te=g=>{const H=qt(g);if(H.length<3)return null;const I=new Map;for(const d of H)I.set(d,(I.get(d)??0)+1);const B=qt(Lt);let b=0;for(const d of B){const p=I.get(d)??0;p>0&&(b++,I.set(d,p-1))}return Math.round(b/B.length*100)},z=g=>{f(!1);const H=C??{seconds:0,text:"",words:0,pauses:0},I=te(H.text),B=m.reduce((o,v)=>o+v.seconds,0),b=m.reduce((o,v)=>o+v.words,0),d=m.reduce((o,v)=>o+v.pauses,0),p=B/60,j=p>0?d/p:12,A=p>0?b/p:0,O=(o,v,y)=>Math.max(v,Math.min(y,o)),l=Math.round(O(100-j*8,20,95)),S=Math.round(O(A/1.5,20,95)),q=m.filter(o=>o.seconds>=8).length,le=m.length===0?30:Math.round(30+q/m.length*70),oe=Math.round(I===null?l*.4+S*.3+le*.3:I*.35+l*.25+S*.2+le*.2),U=oe>=80?"B2":oe>=55?"B1":"A2",ae=g?.level??U,Y=[],se=[...qs],de=[...As],ue=[...Es];let J="",pe="";const ce=(o,v,y="")=>`
      <div class="metric">
        <div class="metric-row"><span>${o}</span><b>${v===null?"—":v+y}</b></div>
        <div class="metric-bar"><i style="width:${v??0}%"></i></div>
      </div>`,xe=()=>`
      <div class="qblock">
        <div class="q">① 休息时你最愿意点开什么？<span class="q-hint">可多选</span></div>
        <div class="opts" data-group="interest">
          ${[...se,"__other__"].map(o=>o==="__other__"?'<button class="opt other" type="button" data-other="interest">+ 其他</button>':`<button class="opt ${Y.includes(o)?"on":""}" type="button">${o}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">② 走进一个全是陌生人的房间，你会？</div>
        <div class="opts" data-group="social">
          ${[...de,"__other__"].map(o=>o==="__other__"?'<button class="opt other" type="button" data-other="social">+ 其他</button>':`<button class="opt ${J===o?"on":""}" type="button">${o}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">③ 一次练习你想聊多久？</div>
        <div class="opts" data-group="rhythm">
          ${[...ue,"__other__"].map(o=>o==="__other__"?'<button class="opt other" type="button" data-other="rhythm">+ 其他</button>':`<button class="opt ${pe===o?"on":""}" type="button">${o}</button>`).join("")}
        </div>
      </div>

      <div class="qblock">
        <div class="q">④ 你认为你是……<span class="q-hint">可以不填</span></div>
        <input class="self-input" id="self-desc" maxlength="40" placeholder="比如：大三学生 / 程序员 / 话痨但怕生（可留空）" />
      </div>`,ke=()=>{t.innerHTML=`
        <div class="result-head">
          <div>
            <div class="sub">初步等级</div>
            <div class="grade"><b>${ae}</b></div>
          </div>
          <div class="result-meta">
            <div>朗读 <b>${H.seconds}</b> 秒 · 停顿 <b>${H.pauses}</b> 次</div>
            <div>回答 <b>${q}</b> / ${m.length} 题达标（≥8 秒）</div>
            <div class="muted">评分来自：朗读准确度、停顿、语速、完成度</div>
          </div>
        </div>

        <div class="metrics">
          ${ce("朗读准确度",I,"%")}
          ${ce("流利度（停顿）",l)}
          ${ce("语速",S)}
          ${ce("完成度",le)}
          ${g?ce("语法（模型）",g.grammar):""}
          ${g?ce("词汇（模型）",g.vocabulary):""}
          ${g?ce("连贯（模型）",g.coherence):""}
        </div>

        <p class="ai-comment">${g?.comment?`📝 ${g.comment.replace(/[<>&]/g,v=>({"<":"&lt;",">":"&gt;","&":"&amp;"})[v]??v)}`:"这次没有拿到模型评分，上面是规则分（时长、停顿、语速、准确度）。"}</p>

        <div class="quiz" id="quiz">${xe()}</div>
        <p class="err" id="level-err" hidden></p>
        <button class="btn" id="level-done" type="button">完成，进入大厅</button>`,t.querySelectorAll(".opts").forEach(v=>{v.onclick=async y=>{const h=y.target,T=h.closest("[data-other]");if(T){const ie=T.dataset.other,ge=await Hs("自己写一个标签","最多 12 个字",12);if(!ge)return;ie==="interest"?(se.includes(ge)||se.push(ge),Y.includes(ge)||Y.push(ge)):ie==="social"?(de.includes(ge)||de.push(ge),J=ge):(ue.includes(ge)||ue.push(ge),pe=ge),ke();return}const D=h.closest(".opt");if(!D)return;const G=v.dataset.group,k=D.textContent?.trim()??"";if(G==="interest"){const ie=Y.indexOf(k);ie>=0?Y.splice(ie,1):Y.push(k)}else G==="social"?J=J===k?"":k:pe=pe===k?"":k;ke()}});const o=t.querySelector("#self-desc");ye("#level-done").onclick=async()=>{const v=ye("#level-err");if(Y.length===0||!J){v.textContent="第 ① 题至少选一个、第 ② 题选一个，我们才知道给你配谁",v.hidden=!1;return}const y=await x.level({account:e.account,readingSeconds:H.seconds,readingAccuracy:I,readingWords:H.words,answers:m.map(h=>({seconds:h.seconds,words:h.words,pauses:h.pauses})),interests:Y,social:J,rhythm:pe,selfDesc:o?.value.trim()??"",assess:g?{level:g.level,comment:g.comment}:void 0});if(!y.ok){v.textContent=y.error,v.hidden=!1;return}rs({level:y.data.level,tags:y.data.tags,assessed:1}),location.hash="#/app"}};ke()};X(),window.addEventListener("hashchange",()=>{w=!0,$?.();try{Re?.stop()}catch{}E(),i?.getTracks().forEach(g=>g.stop()),i=null},{once:!0})}let Re=null;const Mt=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,qt=e=>e.toLowerCase().replace(/[^a-z'\s]/g," ").split(/\s+/).filter(Boolean),ne=e=>document.querySelector(e),js="lm.ai.start";function Ut(){try{const e=sessionStorage.getItem(js);if(e)return JSON.parse(e)}catch{}return{mode:"chill",topic:"最近一件让你开心的小事"}}function Us(){const e=me();return`<div class="ai-shell">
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
  </div>`}function Ps(){const e=me();if(!e){location.hash="#/login";return}const t=Ut(),s=ne("#ai-stream"),a=ne("#ai-text"),c=ne("#ai-send"),i=ne("#ai-err"),u=ne("#ai-status"),$=ne("#ai-tts"),w=ne("#ai-mic"),C=ne("#ai-hold-row"),m=ne("#ai-text-row"),f=ne("#ai-hint");let _="",M="AI 语伴",E=!1;const N=[];let F=null;const X=()=>{try{const o=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith("en"));F=o.find(v=>!/online|natural/i.test(v.name))??o[0]??null}catch{F=null}},V=(o,v)=>{if(!$.checked){v?.();return}try{speechSynthesis.cancel();const y=new SpeechSynthesisUtterance(o);y.lang="en-US",y.rate=.92,F&&(y.voice=F),v&&(y.onend=()=>v()),window.setTimeout(()=>{try{speechSynthesis.speak(y)}catch{v?.()}},20)}catch{v?.()}};X();try{speechSynthesis.onvoiceschanged=X;const o=new SpeechSynthesisUtterance(" ");o.volume=0,speechSynthesis.speak(o),window.setTimeout(()=>speechSynthesis.cancel(),30)}catch{}const K=(o,v)=>{const y=document.createElement("div");y.className=`ai-msg ${v?"self":""}`,y.innerHTML='<div class="ai-bub"></div>';const h=y.querySelector(".ai-bub");h.textContent=o,s.appendChild(y),s.scrollTop=s.scrollHeight,N.push(`${v?"我":M}：${o}`)},W=o=>{i.textContent=o,i.hidden=!1},te=async()=>{const o=e.tags.find(y=>["破冰者","慢热型","倾听者"].includes(y))??"",v=await x.aiSession({account:e.account,topic:t.topic,mode:t.mode,social:o});if(!v.ok){u.textContent="启动失败",W(v.error);return}_=v.data.sessionId,M=v.data.persona,u.textContent=`AI 语伴：${M} · ${v.data.aiEnabled?"已连接（DeepSeek）":"本地规则版"}`,K(v.data.greeting,!1),V(v.data.greeting)},z=async o=>{const v=o.trim();if(!v||!_||E||E)return;E=!0,i.hidden=!0,K(v,!0),u.textContent="对方正在思考…";const y=await x.aiChat({});if(E=!1,!y.ok){u.textContent=`AI 语伴：${M}`,W(y.error);return}u.textContent=`AI 语伴：${M}`,K(y.data.reply,!1),V(y.data.reply,()=>{p&&window.setTimeout(()=>{Y()},400)})};c.onclick=()=>{const o=a.value;a.value="",z(o)},a.onkeydown=o=>{o.key==="Enter"&&c.click()};const g=window.SpeechRecognition??window.webkitSpeechRecognition;let H=null,I=!1,B="";const b=()=>{if(!(I||E)){if(!g){W("这个浏览器不支持语音识别，点「改用打字」");return}B="",I=!0,w.classList.add("rec"),w.textContent="🎤 松开结束",f.textContent="正在听……松开鼠标就发送";try{const o=new g;o.lang="en-US",o.continuous=!0,o.interimResults=!0,o.onresult=v=>{const y=v;for(let h=y.resultIndex;h<y.results.length;h++){const T=y.results[h];T.isFinal&&(B=`${B} ${T[0].transcript}`.trim())}},o.onerror=()=>{W("语音识别出错了，点「改用打字」继续")},o.onend=()=>{},o.start(),H=o}catch{I=!1,w.classList.remove("rec"),w.textContent="🎤 按住说话",W("打不开语音识别，点「改用打字」")}}},d=async()=>{if(!I)return;I=!1,w.classList.remove("rec"),w.textContent="🎤 按住说话",f.textContent="按住麦克风说话，松开自动发送；说错了松开后重来。";try{H?.stop()}catch{}H=null,await new Promise(v=>setTimeout(v,350));const o=B.trim();if(B="",!o){W("没听清，再说一次或点「改用打字」");return}await z(o)};w.addEventListener("pointerdown",o=>{o.preventDefault(),w.setPointerCapture?.(o.pointerId),b()}),w.addEventListener("pointerup",()=>{d()}),w.addEventListener("pointercancel",()=>{d()}),w.addEventListener("pointerleave",()=>{d()});let p=!1,j=!1,A=null,O=null,l,S="";const q=ne("#ai-listen-row"),le=ne("#ai-pause"),oe=ne("#ai-handsfree"),U=async()=>{if(A)return!0;try{return A=await navigator.mediaDevices.getUserMedia({audio:!0}),!0}catch{return W("打不开麦克风：检查浏览器权限"),!1}},ae=async o=>{if(!j)return;j=!1,window.clearInterval(l);try{H?.stop()}catch{}H=null,q.hidden=!0,p?C.hidden=!0:C.hidden=!1,f.textContent=o?"正在发送…":"免提已暂停，勾选「免提对话」继续。",await new Promise(y=>setTimeout(y,380));const v=S.trim();if(S="",!!o){if(!v){f.textContent="没听清，再说一次",p&&window.setTimeout(()=>{Y()},700);return}await z(v),p&&!$.checked&&window.setTimeout(()=>{Y()},500)}},Y=async()=>{if(!(j||E||!_)&&await U()){if(!g){W("这个浏览器不支持语音识别，点「改用打字」");return}j=!0,S="",C.hidden=!0,q.hidden=!1,f.textContent="正在听……说完停 1 秒会自动发送";try{const o=new g;o.lang="en-US",o.continuous=!0,o.interimResults=!0,o.onresult=v=>{const y=v;for(let h=y.resultIndex;h<y.results.length;h++){const T=y.results[h];T.isFinal&&(S=`${S} ${T[0].transcript}`.trim())}},o.onerror=()=>{W("语音识别出错了，可以点「改用打字」")},o.start(),H=o}catch{await ae(!1);return}try{O=O??new AudioContext;const o=O.createMediaStreamSource(A),v=O.createAnalyser();v.fftSize=512,o.connect(v);const y=new Float32Array(v.fftSize);let h=!1,T=Date.now();l=window.setInterval(()=>{v.getFloatTimeDomainData(y);let D=0;for(let ie=0;ie<y.length;ie++)D+=y[ie]*y[ie];const G=Math.sqrt(D/y.length),k=Date.now();G>.025&&(h=!0,T=k),h&&k-T>1200&&ae(!0)},100)}catch{}}};oe.onchange=()=>{p=oe.checked,p?Y():ae(!1)},le.onclick=()=>{oe.checked=!1,p=!1,ae(!1)},window.addEventListener("hashchange",()=>{p=!1,window.clearInterval(l);try{H?.stop()}catch{}A?.getTracks().forEach(o=>o.stop()),A=null,O&&O.close().catch(()=>{}),O=null});let se=!1;window.addEventListener("keydown",o=>{o.code==="Space"&&!m.hidden&&o.target?.tagName!=="INPUT"&&(o.preventDefault(),se||(se=!0,b()))}),window.addEventListener("keyup",o=>{o.code==="Space"&&se&&(se=!1,d())});const de=ne("#ai-mode"),ue=o=>{m.hidden=!o,C.hidden=o,de.textContent=o?"改用语音":"改用打字",f.textContent=o?"打字模式：回车发送。点「改用语音」切回麦克风。":"按住麦克风说话，松开自动发送；说错了松开后重来。",o&&a.focus()};de.onclick=()=>ue(m.hidden);const J=ne("#ai-review-mask"),pe=ne("#ai-review-box"),ce=ne("#ai-sum-meta"),xe=ne("#ai-review-tip");ne("#ai-review-close").onclick=()=>{location.hash="#/app"};const ke=(o,v)=>{pe.innerHTML="<div><b>优点</b><span></span></div><div><b>改进</b><span></span></div>";const y=pe.querySelectorAll("span");y[0].textContent=o,y[1].textContent=v};ne("#ai-end").onclick=async()=>{if(!J.hidden)return;if(!_){location.hash="#/app";return}const o=ne("#ai-end");o.disabled=!0,u.textContent="正在生成评语…";const v=N.filter(h=>h.startsWith("我：")).length;ce.textContent=`话题：${t.topic} · 你说 ${v} 句`,ke("正在生成…","正在生成…");const y=await x.aiReview({account:e.account,topic:t.topic});y.ok?(ke(y.data.strength,y.data.improvement),xe.textContent="文字记录已保存，点右上角 × 返回大厅。"):(ke("这次评语没生成出来。",y.error),xe.textContent="点右上角 × 返回大厅。"),J.hidden=!1,u.textContent="已结束",o.disabled=!1,N.length>0&&x.saveTranscript({account:e.account,mode:t.mode})},te()}const ve=e=>document.querySelector(e),re=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t);function Bs(e){const t=Math.round(e);return`${"★".repeat(t)}${"☆".repeat(Math.max(0,5-t))}`}function At(e){const t=new Date(e),s=a=>String(a).padStart(2,"0");return`${s(t.getMonth()+1)}-${s(t.getDate())} ${s(t.getHours())}:${s(t.getMinutes())}`}function Ws(){return`<div class="friends-shell">
    <div class="friends-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${me()?.account??""}</span>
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
  </div>`}function _s(){const e=me();if(!e){location.hash="#/login";return}const t=ve("#fr-requests"),s=ve("#fr-list"),a=ve("#fr-count"),c=ve("#fr-results"),i=ve("#fr-q"),u=ve("#fr-view-mask"),$=ve("#fr-view-body"),w=ve("#fr-chat-mask"),C=ve("#fr-chat-title"),m=ve("#fr-chat-list"),f=ve("#fr-chat-text");let _="",M;const E=(b,d)=>`
    <div class="fr-item">
      <div class="fr-ava">${re(b.account[0]??"?")}</div>
      <div class="fr-main">
        <div class="fr-name">
          ${re(b.account)} <span class="level-badge">${re(b.level)}</span>
          ${b.unread?`<span class="badge-new">${b.unread} 条新私信</span>`:""}
        </div>
        <div class="fr-tags">${b.tags.map(p=>`<span class="tag">${re(p)}</span>`).join("")}</div>
        <div class="fr-meta">${b.sessions} 次练习 · ${b.minutes} 分钟</div>
      </div>
      <div class="fr-actions">${d}</div>
    </div>`,N=b=>{const d=document.createElement("div");d.className="toast",d.textContent=b,document.body.appendChild(d),window.setTimeout(()=>{d.classList.add("gone"),window.setTimeout(()=>d.remove(),300)},3600)};let F=0,X=!0;const V=async()=>{const b=await x.friends(e.account);if(!b.ok){s.innerHTML=`<div class="empty-box">${b.error}</div>`;return}const{friends:d,incoming:p}=b.data;a.textContent=d.length?`${d.length} 位`:"";const j=d.reduce((A,O)=>A+(O.unread??0),0);if(j>F&&!X?N(`你有 ${j} 条新私信`):j>0&&X&&N(`有 ${j} 条未读私信`),F=j,X=!1,p.length?(t.hidden=!1,t.innerHTML=`<h2>好友请求</h2>${p.map(A=>E(A,`<button class="btn sm" data-accept="${re(A.account)}" type="button">接受</button>
             <button class="btn ghost sm" data-reject="${re(A.account)}" type="button">拒绝</button>`)).join("")}`,t.querySelectorAll("[data-accept]").forEach(A=>{A.onclick=async()=>{await x.friendRespond({account:e.account,from:A.dataset.accept??""}),V()}}),t.querySelectorAll("[data-reject]").forEach(A=>{A.onclick=async()=>{await x.friendRespond({account:e.account,from:A.dataset.reject??""}),V()}})):(t.hidden=!0,t.innerHTML=""),d.length===0){s.innerHTML='<div class="empty-box">还没有好友。练完一次可以一键加对方，也能在上面搜账号。</div>';return}s.innerHTML=d.map(A=>E(A,`<button class="btn ghost sm" data-view="${re(A.account)}" type="button">资料</button>
           <button class="btn ghost sm" data-chat="${re(A.account)}" type="button">私信</button>
           <button class="btn sm" data-invite="${re(A.account)}" type="button">邀约</button>`)).join(""),s.querySelectorAll("[data-view]").forEach(A=>{A.onclick=()=>{W(A.dataset.view??"")}}),s.querySelectorAll("[data-chat]").forEach(A=>{A.onclick=()=>{g(A.dataset.chat??"")}}),s.querySelectorAll("[data-invite]").forEach(A=>{A.onclick=()=>{K(A.dataset.invite??"")}})},K=async b=>{const d=await x.roomInvite({account:e.account,tags:e.tags,clientId:Ie()});if(!d.ok){alert(d.error);return}location.hash="#/wait/"+d.data.roomId},W=async b=>{$.innerHTML='<p class="muted">正在加载…</p>',u.hidden=!1;const d=await x.userView(b,e.account);if(!d.ok){$.innerHTML=`<p class="err">${d.error}</p>`;return}const p=d.data.user,j=d.data.peer,A=[["流利度",j.avg.fluency],["发音",j.avg.pronunciation],["词汇",j.avg.vocabulary],["内容",j.avg.content]];$.innerHTML=`
      <div class="pv-head">
        <div class="fr-ava big">${re(p.account[0]??"?")}</div>
        <div>
          <h3>${re(p.account)} <span class="level-badge">${re(p.level)}</span></h3>
          <div class="fr-tags">${p.tags.map(l=>`<span class="tag">${re(l)}</span>`).join("")}</div>
          <p class="muted">${p.sessions} 次练习 · ${p.minutes} 分钟</p>
        </div>
      </div>

      <div class="pv-peer">
        <h4>同伴互评 ${j.count?`（${j.count} 份）`:""}</h4>
        ${j.count?A.map(([l,S])=>`<div class="pv-row"><span>${l}</span><span class="pv-stars">${Bs(S)}</span></div>`).join(""):'<p class="muted">还没有人评价过 TA。</p>'}
        ${j.comments.map(l=>`<p class="pv-comment">「${re(l.comment)}」 · ${re(l.from_account)} · ${At(l.created_at)}</p>`).join("")}
      </div>

      <div class="pv-actions">
        ${d.data.isFriend?"":'<button class="btn sm" id="pv-add" type="button">加为好友</button>'}
        <button class="btn ghost sm" id="pv-chat" type="button">私信</button>
        <button class="btn ghost sm" id="pv-invite" type="button">邀约练习</button>
      </div>`;const O=document.querySelector("#pv-add");O&&(O.onclick=async()=>{const l=await x.friendRequest({account:e.account,target:p.account});O.textContent=l.ok?l.data.accepted?"已成为好友":"请求已发出":"发送失败",O.disabled=!0,V()}),ve("#pv-chat").onclick=()=>{u.hidden=!0,g(p.account)},ve("#pv-invite").onclick=()=>{K(p.account)}},te=b=>{m.innerHTML=b.length===0?'<p class="muted">还没有消息，打个招呼吧。</p>':b.map(d=>`<div class="chat-row ${d.from_account===e.account?"self":""}">
                   <div class="chat-bub">${re(d.text)}</div>
                   <span class="chat-time">${At(d.created_at)}</span>
                 </div>`).join(""),m.scrollTop=m.scrollHeight},z=async()=>{const b=await x.messages(e.account,_);b.ok&&te(b.data.messages)},g=async b=>{_=b,C.textContent=`与 ${b} 的私信`,w.hidden=!1,m.innerHTML='<p class="muted">正在加载…</p>',await z(),window.clearInterval(M),M=window.setInterval(()=>{z()},3e3),f.focus()},H=async()=>{if(!f.value.trim()||!_)return;f.value="",(await x.sendMessage({from:e.account})).ok&&await z()};ve("#fr-chat-send").onclick=()=>{H()},f.onkeydown=b=>{b.key==="Enter"&&H()},ve("#fr-chat-close").onclick=()=>{window.clearInterval(M),w.hidden=!0},ve("#fr-view-close").onclick=()=>{u.hidden=!0};const I=async()=>{const b=i.value.trim();if(!b){c.innerHTML="";return}c.innerHTML='<p class="muted">搜索中…</p>';const d=await x.friendSearch(b,e.account);if(!d.ok){c.innerHTML=`<div class="empty-box">${d.error}</div>`;return}if(d.data.users.length===0){c.innerHTML='<div class="empty-box">没找到这个账号</div>';return}c.innerHTML=d.data.users.map(p=>{const j=p.state==="friend"?'<span class="muted">已是好友</span>':p.state==="outgoing"?'<span class="muted">等待对方确认</span>':p.state==="incoming"?`<button class="btn sm" data-accept-search="${re(p.account)}" type="button">接受请求</button>`:`<button class="btn sm" data-add="${re(p.account)}" type="button">加好友</button>`;return E(p,`${j}<button class="btn ghost sm" data-view="${re(p.account)}" type="button">资料</button>`)}).join(""),c.querySelectorAll("[data-add]").forEach(p=>{p.onclick=async()=>{const j=await x.friendRequest({account:e.account,target:p.dataset.add??""});p.textContent=j.ok?j.data.accepted?"已成为好友":"已发出":"失败",p.disabled=!0,V()}}),c.querySelectorAll("[data-accept-search]").forEach(p=>{p.onclick=async()=>{await x.friendRespond({account:e.account,from:p.dataset.acceptSearch??""}),I(),V()}}),c.querySelectorAll("[data-view]").forEach(p=>{p.onclick=()=>{W(p.dataset.view??"")}})};ve("#fr-go").onclick=()=>{I()},i.onkeydown=b=>{b.key==="Enter"&&I()},V();const B=window.setInterval(()=>{V()},5e3);Oe(()=>window.clearInterval(B))}const fe=e=>document.querySelector(e),$e=e=>e.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]??t);function Os(e){const t=new Date(e),s=a=>String(a).padStart(2,"0");return`${s(t.getMonth()+1)}-${s(t.getDate())} ${s(t.getHours())}:${s(t.getMinutes())}`}const Ns=Object.keys(Dt);function Fs(){return`<div class="feed-shell">
    <div class="feed-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${me()?.account??""}</span>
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
          ${Ns.map(t=>`<option value="${$e(t)}">${$e(t)}</option>`).join("")}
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
  </div>`}function Vs(){const e=me();if(!e){location.hash="#/login";return}const t=fe("#fd-list"),s=fe("#fd-chips"),a=fe("#fd-only-friends"),c=fe("#fd-err"),i=fe("#fd-rec"),u=fe("#fd-rec-hint"),$=fe("#fd-preview"),w=fe("#fd-audio"),C=fe("#fd-caption"),m=fe("#fd-quote-text"),f=fe("#fd-topic"),_=fe("#fd-other"),M=fe("#fd-post"),E=fe("#fd-more");let N="voice",F="",X=0,V="",K=0,W=null,te=[],z=null,g=0,H;const I=l=>{c.textContent=l,c.hidden=!l},B=l=>new Promise(S=>{const q=new FileReader;q.onload=()=>S(String(q.result)),q.readAsDataURL(l)}),b=async()=>{if(!W)return;const l=W;W=null,window.clearInterval(H),await new Promise(q=>{l.onstop=()=>q();try{l.stop()}catch{q()}}),z?.getTracks().forEach(q=>q.stop()),z=null,i.classList.remove("rec"),i.textContent="🎤 按住录音（最长 60 秒）";const S=new Blob(te,{type:l.mimeType||"audio/webm"});if(S.size<500){u.textContent="太短了，再按住说一句。";return}K=Math.max(1,Math.round((Date.now()-g)/1e3)),V=await B(S),w.src=V,$.hidden=!1,u.textContent=`录好了：${K} 秒。可以试听，或点「重录」。`},d=async()=>{if(W)return;I("");try{z=await navigator.mediaDevices.getUserMedia({audio:!0})}catch{I("打不开麦克风：检查浏览器权限");return}te=[];const l=MediaRecorder.isTypeSupported("audio/webm;codecs=opus")?"audio/webm;codecs=opus":"";W=new MediaRecorder(z,l?{mimeType:l}:void 0),W.ondataavailable=S=>{S.data.size&&te.push(S.data)},W.start(),g=Date.now(),i.classList.add("rec"),i.textContent="🔴 松开发布",H=window.setInterval(()=>{const S=Math.round((Date.now()-g)/1e3);u.textContent=`正在录：${S} 秒（最长 60 秒）`,S>=60&&b()},250)};i.addEventListener("pointerdown",l=>{l.preventDefault(),d()}),i.addEventListener("pointerup",()=>{b()}),i.addEventListener("pointercancel",()=>{b()}),i.addEventListener("pointerleave",()=>{b()}),fe("#fd-redo").onclick=()=>{V="",K=0,$.hidden=!0,w.src="",u.textContent="按住开始，松开结束；到 60 秒会自动停。"},f.onchange=()=>{_.hidden=f.value!=="其他",_.hidden||_.focus()};const p=()=>f.value!=="其他"?f.value:_.value.trim()||"其他";M.onclick=async()=>{if(I(""),p(),N==="voice"){if(!V){I("先按住录音");return}M.disabled=!0;const q=await x.createPost({account:e.account,text:C.value.trim()});if(M.disabled=!1,!q.ok){I(q.error);return}V="",K=0,$.hidden=!0,C.value="",u.textContent="已发布。再录一条？",O(!0);return}if(!m.value.trim()){I("写一句再发");return}M.disabled=!0;const S=await x.createPost({account:e.account});if(M.disabled=!1,!S.ok){I(S.error);return}m.value="",O(!0)};const j=l=>`
    <article class="post" data-post="${l.id}">
      <header class="post-head">
        <span class="post-ava">${$e(l.account[0]??"?")}</span>
        <div class="post-who">
          <b>${$e(l.account)}</b>
          <span class="level-badge">${$e(l.authorLevel)}</span>
          <div class="post-meta">${Os(l.at)}${l.topic?` · ${$e(l.topic)}`:""}</div>
        </div>
        ${l.mine?`<button class="post-del" data-del="${l.id}" type="button">删除</button>`:""}
      </header>
      ${l.kind==="voice"?`<audio class="post-audio" controls src="${$e(l.audio)}"></audio>`:""}
      ${l.text?`<p class="post-text">${$e(l.text)}</p>`:""}
      <footer class="post-foot">
        <button class="like ${l.liked?"on":""}" data-like="${l.id}" type="button">♥ ${l.likes}</button>
        <span class="post-cmt-count">💬 ${l.comments.length}</span>
        ${l.kind==="voice"?`<span class="post-dur">${l.duration} 秒语音</span>`:""}
      </footer>
      ${l.comments.length?`<div class="post-comments">${l.comments.map(S=>`<div class="pc-row"><b>${$e(S.account)}</b><span>${$e(S.text)}</span></div>`).join("")}</div>`:""}
      <div class="pc-input">
        <input data-comment="${l.id}" maxlength="200" placeholder="说一句…" />
        <button class="pc-send" data-send="${l.id}" type="button">发送</button>
      </div>
    </article>`,A=()=>{t.querySelectorAll("[data-like]").forEach(l=>{l.onclick=async()=>{const S=Number(l.dataset.like),q=await x.likePost(S,e.account);q.ok&&(l.classList.toggle("on",q.data.liked),l.textContent=`♥ ${q.data.likes}`)}}),t.querySelectorAll("[data-del]").forEach(l=>{l.onclick=async()=>{const S=Number(l.dataset.del);if(!confirm("删掉这条帖子？"))return;const q=await x.deletePost(S,e.account);q.ok?O(!0):I(q.error)}}),t.querySelectorAll("[data-send]").forEach(l=>{l.onclick=async()=>{const S=Number(l.dataset.send),q=t.querySelector(`[data-comment="${S}"]`);if(!(q?.value.trim()??""))return;const oe=await x.commentPost({account:e.account});if(!oe.ok){I(oe.error);return}q&&(q.value=""),await O(!0)}})},O=async l=>{l&&(X=0);const S=await x.feed(e.account,{topic:F,friends:a.checked,offset:X});if(!S.ok){t.innerHTML=`<div class="empty-box">${S.error}</div>`,E.hidden=!0;return}const q=S.data.posts;l?t.innerHTML=q.length?q.map(j).join(""):'<div class="empty-box">广场还很安静，发第一条吧。</div>':t.insertAdjacentHTML("beforeend",q.map(j).join("")),X+=q.length,E.hidden=q.length<10,A();const le=s.querySelector('[data-topic=""]');S.data.topics.map(U=>U.topic).length?(s.innerHTML=`<button class="chip ${F?"":"on"}" data-topic="" type="button">全部</button>`+S.data.topics.map(U=>`<button class="chip ${F===U.topic?"on":""}" data-topic="${$e(U.topic)}" type="button">${$e(U.topic)} ${U.c}</button>`).join(""),s.querySelectorAll(".chip").forEach(U=>{U.onclick=()=>{F=U.dataset.topic??"",O(!0)}})):le&&(le.onclick=()=>{F="",O(!0)})};E.onclick=()=>{O(!1)},a.onchange=()=>{O(!0)},document.querySelectorAll("[data-tab]").forEach(l=>{l.onclick=()=>{N=l.dataset.tab==="quote"?"quote":"voice",document.querySelectorAll("[data-tab]").forEach(S=>S.classList.toggle("on",S===l)),fe("#fd-voice").hidden=N!=="voice",fe("#fd-quote").hidden=N!=="quote",I("")}}),O(!0)}const R=e=>document.querySelector(e),et=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function zs(e){try{speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="en-US",t.rate=.9,window.setTimeout(()=>{try{speechSynthesis.speak(t)}catch{}},20)}catch{}}const Ys={new:"准备中",connecting:"正在连接…",connected:"已连接",disconnected:"连接中断",failed:"连接失败",closed:"已关闭"},Js={最近一件让你开心的小事:{words:["honestly","tiny","unexpected","make my day","cheer up"],phrases:["The smallest thing made my day.","Out of nowhere, something good happened.","It still makes me smile when I think about it."],questions:["What was the last small thing that made you happy?","Do small things matter more than big ones?"]},你最近在追的剧或游戏:{words:["episode","plot twist","hooked","character","recommend"],phrases:["I'm three episodes in and already hooked.","The plot is simple, but the acting carries it.","I'd recommend it if you like slow stories."],questions:["What are you watching or playing right now?","Would you recommend it to a beginner?"]},如果能立刻去一个地方:{words:["somewhere","beach","crowded","get away","someday"],phrases:["If I could teleport, I would be on a beach right now.","I prefer small towns to big cities.","I have been saving for that trip for months."],questions:["Where would you go tomorrow if you could?","Do you prefer cities or small towns?"]},你最近在学什么:{words:["practise","struggle with","get the hang of","progress","step by step"],phrases:["I've been learning it for about two months.","The hardest part is remembering new words.","I try to practise a little every day."],questions:["What are you learning these days?","What is the hardest part of it?"]},工作或学习里最烦的事:{words:["annoying","deadline","handle","figure out","give up"],phrases:["The most annoying thing is waiting for others.","I haven't figured out a good way to handle it.","I try not to give up, but sometimes I do."],questions:["What is the most annoying part of your week?","How do you usually deal with it?"]}};function Pt(e){return`<div class="room-top">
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
  </div>`}function Gs(e){const t=R("#wait-code");let s=!1,a;R("#wait-copy").onclick=()=>{navigator.clipboard?.writeText(e),R("#wait-copy").textContent="已复制"},R("#wait-cancel").onclick=()=>{s=!0,a&&window.clearInterval(a),x.roomLeave({clientId:Ie()}),location.hash="#/app"};const c=async()=>{if(s)return;const i=await x.roomState(e,Ie());if(!i.ok){t.textContent="房间已结束",R("#wait-cancel").textContent="返回大厅";return}i.data.room.guest&&(s=!0,a&&window.clearInterval(a),location.hash="#/room/"+e)};c(),a=window.setInterval(()=>{c()},1e3),Oe(()=>{s=!0,a&&window.clearInterval(a)})}function Zs(){return`<div class="room-shell">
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
  </div>`}function Xs(){const e=me();if(!e){location.hash="#/login";return}const t=R("#join-code"),s=R("#join-err"),a=async()=>{const i=t.value.trim().toUpperCase();if(i.length!==6){s.textContent="房间号是 6 位",s.hidden=!1;return}const u=await x.roomJoin({account:e.account,clientId:Ie()});if(!u.ok){s.textContent=u.error,s.hidden=!1;return}c(u.data.room.topic||"最近一件让你开心的小事",()=>{location.hash="#/room/"+i})},c=(i,u)=>{const $=ct(i),w=document.createElement("div");w.className="mask",w.innerHTML=`<div class="modal prep-modal">
      <h3>进房前先看一眼：${i}</h3>
      ${$?`<div class="prep-scroll">
              <div class="prep-line"><h5>背景</h5><p>${$.background}</p></div>
              <div class="prep-line"><h5>6 个词</h5><div class="words">${$.words.map(f=>`<button class="word" type="button" data-say="${f}">${f}</button>`).join("")}</div></div>
              <div class="prep-line"><h5>3 个句型</h5>${$.phrases.map(f=>`<div class="phrase" data-say="${f}"><span class="en">${f}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
              <div class="prep-line"><h5>可以问对方</h5>${$.questions.map(f=>`<div class="phrase" data-say="${f}"><span class="en">${f}</span><button class="say" type="button">🔊</button></div>`).join("")}</div>
            </div>
            <p class="prep-tip">点 🔊 听读音；再点同一个可以停止朗读。</p>`:'<p class="muted">这个话题还没有预习内容</p>'}
      <div class="prep-actions">
        <button class="btn ghost sm" id="jp-skip" type="button">跳过，直接进房</button>
        <button class="btn sm" id="jp-go" type="button">继续进房</button>
      </div>
    </div>`,document.body.appendChild(w);let C=null;w.querySelectorAll("[data-say]").forEach(f=>{f.onclick=_=>{if(_.stopPropagation(),C===f&&speechSynthesis.speaking){speechSynthesis.cancel(),C=null;return}C=f,zs(f.dataset.say??"")}});const m=()=>{w.remove(),u()};w.querySelector("#jp-skip").onclick=m,w.querySelector("#jp-go").onclick=m};R("#join-go").onclick=()=>{a()},t.onkeydown=i=>{i.key==="Enter"&&a()}}function Qs(e){return`<div class="room-shell">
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
  </div>`}function en(e){const t=me();if(!t){location.hash="#/login";return}const s=Ie();let a=0,c="chill",i,u=!0;const $=new URLSearchParams(location.search).get("fast")==="1",w=t.level??"B1",C=w==="A2"?2:w==="B1"?5:10,m=$?C*6:C*60,f=Math.round(m/2),_=R("#r-goal");_&&(_.textContent=`最低 ${et(f)} · 目标 ${et(m)}${$?" · 测试模式":""}`);const M=R("#r-link"),E=R("#r-live"),N=R("#r-mic"),F=R("#r-ear"),X=R("#r-remote");X.muted=!0;let V=null,K=!1,W=!1;const te=()=>{E.textContent=`麦克风${K?"已开启":"未开启"} · 听筒${W?"已开":"关闭"}${K?" · 转写由浏览器提供，需联网":""}`};te();const z=R("#r-stream"),g=R("#r-rescue"),H=R("#r-rescue-text");let I="对方",B=Date.now(),b=!1;const d=["Honestly, the smallest thing made my day…","That reminds me of something that happened last week.","I can't remember the word, but it's like…","What about you? Has anything like that happened to you?"];let p=null;const j=()=>{try{const n=speechSynthesis.getVoices().filter(r=>r.lang.toLowerCase().startsWith("en"));p=n.find(r=>!/online|natural/i.test(r.name))??n[0]??null}catch{p=null}},A=n=>{try{speechSynthesis.paused&&speechSynthesis.resume(),speechSynthesis.cancel();const r=new SpeechSynthesisUtterance(n);r.lang="en-US",r.rate=.9,p&&(r.voice=p),window.setTimeout(()=>{try{speechSynthesis.speak(r)}catch{}},20)}catch{}},O=()=>{try{j();const n=new SpeechSynthesisUtterance(" ");n.volume=0,n.rate=2,p&&(n.voice=p),speechSynthesis.speak(n),window.setTimeout(()=>{try{speechSynthesis.cancel()}catch{}},30)}catch{}};j(),O();try{speechSynthesis.onvoiceschanged=()=>{j(),O()}}catch{}document.addEventListener("pointerdown",O,{once:!0});const l=()=>{B=Date.now(),b&&(b=!1,g.hidden=!0)},S=[],q=n=>n.replace(/[&<>"]/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[r]??r),le=(n,r,L="")=>{z.querySelector(".stream-empty")?.remove();const ee=document.createElement("div");ee.className=`msg ${r?"self":""}`;const we=r?t?.account?.[0]??"我":I[0]??"对",he=L?`<div class="bub"><b class="bub-text">${q(L)}</b><span class="tr">🎤 ${n} 秒</span></div>`:`<div class="bub voice">🎤 ${n} 秒<span class="tr">（没识别到文字）</span></div>`;ee.innerHTML=`<span class="m-ava" style="background:${r?"#ff6b4a":"#7c6cf6"}">${we}</span>${he}`,z.appendChild(ee),z.scrollTop=z.scrollHeight,L&&S.push(`${r?"我":I}：${L}`)},oe=n=>{z.querySelector(".stream-empty")?.remove();const r=document.createElement("div");r.className="sys-row",r.textContent=n,z.appendChild(r),z.scrollTop=z.scrollHeight};let U=null;const ae=n=>{if(!n){U?.remove(),U=null;return}z.querySelector(".stream-empty")?.remove(),U||(U=document.createElement("div"),U.className="msg self draft",U.innerHTML=`<span class="m-ava" style="background:#ff6b4a">${t?.account?.[0]??"我"}</span><div class="bub draft-bub"></div>`,z.appendChild(U));const r=U.querySelector(".draft-bub");r&&(r.textContent=n),z.scrollTop=z.scrollHeight},Y=R("#r-banner");let se;const de=(n,r,L)=>{Y.textContent=n,Y.className=`rbanner ${r}`,Y.hidden=!1,Y.onclick=L??null,se&&window.clearTimeout(se),se=window.setTimeout(()=>{Y.hidden=!0},r==="strong"?9e3:6e3)},ue=["最近一件让你开心的小事","你最近在追的剧或游戏","如果能立刻去一个地方","你最近在学什么","工作或学习里最烦的事"],J=R("#r-topic");let pe=0,ce=[];const xe=R("#r-rescue-ideas"),ke=n=>{const r=ct(n);if(r)return[r.questions[0],r.followUps[0],r.phrases[1]].filter(Boolean);const L=Js[n];return L?L.questions:[]},o=()=>{pe=(pe+1)%ue.length;const n=ue[pe];J.textContent=n,oe(`已切换到话题：${n}`),ce=[],x.signalSend({}),l()},v=()=>{const n=Date.now();ce=ce.filter(r=>n-r<6e4),ce.push(n),ce.length>=3&&(de("连着卡住几次了 · 点这里换个话题","hint",o),ce=[])},y=window.setInterval(()=>{if(!a||b||Date.now()-B<8e3)return;b=!0,H.textContent=d[Math.floor(Math.random()*d.length)];const n=ke(J.textContent??"");xe.innerHTML=n.map(r=>`<li>${r}</li>`).join(""),g.hidden=!1,v()},1e3),h=window.SpeechRecognition??window.webkitSpeechRecognition;let T=null,D=!1,G="",k="";const ie=()=>{if(!(!h||T))try{const n=new h;n.lang="en-US",n.continuous=!0,n.interimResults=!0,n.onresult=r=>{const L=r;let ee="";for(let we=L.resultIndex;we<L.results.length;we++){const he=L.results[we];he.isFinal?G=`${G} ${he[0].transcript}`.trim():ee+=he[0].transcript}k=ee.trim(),ae(k)},n.onerror=()=>{},n.onend=()=>{if(D)try{n.start()}catch{}},n.start(),T=n,D=!0}catch{T=null}},ge=()=>{D=!1;try{T?.stop()}catch{}T=null,G="",k="",ae("")};document.querySelectorAll("[data-say]").forEach(n=>{const r=()=>A(n.dataset.say??"");n.querySelector(".say")?.addEventListener("click",L=>{L.stopPropagation(),r()}),n.addEventListener("click",r)}),R("#r-rescue-say").onclick=()=>A(H.textContent??"");let Le=null,Me=null,De,Ae=!1,lt=0,Ne=0;const Ot=n=>{try{Le=new AudioContext;const L=Le.createMediaStreamSource(n);Me=Le.createAnalyser(),Me.fftSize=512,L.connect(Me)}catch{return}const r=new Float32Array(Me.fftSize);De=window.setInterval(()=>{if(!Me)return;Me.getFloatTimeDomainData(r);let L=0;for(let he=0;he<r.length;he++)L+=r[he]*r[he];const ee=Math.sqrt(L/r.length),we=Date.now();if(ee>.02)Ne=we,l(),Ae||(Ae=!0,lt=we);else if(Ae&&we-Ne>600){Ae=!1;const he=Ne-lt;if(he>=700){const ts=String(Math.max(1,Math.round(he/1e3))),ss=(G||k).trim();G="",k="",ae(""),le(ts,!0,ss),x.signalSend({})}}},100)},Nt=()=>{De&&window.clearInterval(De),De=void 0,Me=null,Le?.close().catch(()=>{}),Le=null,Ae=!1};let Z=null,Ce=null,Fe=!1,je=[],Ve=0;const dt=()=>{const n=Z?.connectionState??"new";M.textContent=`连接：${Ys[n]??n}`},ze=()=>{Z?.close(),Z=null,Ce=null},ut=async()=>{if(Z){for(const n of je)try{await Z.addIceCandidate(n)}catch{}je=[]}},Ye=()=>{ze(),Z=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]}),Ce=null,Fe=!1,je=[],Z.ontrack=n=>{X.srcObject=n.streams[0]??new MediaStream([n.track]),X.muted=!W},Z.onicecandidate=n=>{n.candidate&&x.signalSend({data:n.candidate.toJSON()})},Z.onconnectionstatechange=dt,dt()};Ye();const Ue=async()=>{if(!Z)return;const n=Z.getTransceivers(),r=n.find(L=>L.mid!==null)??n[0];if(r&&(r.direction!=="sendrecv"&&(r.direction="sendrecv"),Ce=r.sender,V)){const L=V.getAudioTracks()[0];L&&await Ce.replaceTrack(L).catch(()=>{})}},Ft=async()=>{if(!Z||Fe)return;Fe=!0,Z.getTransceivers().length===0&&Z.addTransceiver("audio",{direction:"sendrecv"}),await Ue();const n=await Z.createOffer();await Z.setLocalDescription(n),await Ue(),await x.signalSend({data:Z.localDescription})},Vt=async(n,r)=>{if(Z){if(n==="offer"){await Z.setRemoteDescription(r),await Ue(),await ut();const L=await Z.createAnswer();await Z.setLocalDescription(L),await x.signalSend({data:Z.localDescription})}else if(n==="answer")await Z.setRemoteDescription(r),await Ue(),await ut();else if(n==="ice")if(Z.remoteDescription)try{await Z.addIceCandidate(r)}catch{}else je.push(r);else if(n==="retry")Ye();else if(n==="bubble"){const L=r;le(String(L.seconds??1),!1,typeof L.text=="string"?L.text:""),l()}else if(n==="topic"){const L=r;L.name&&(J.textContent=L.name,oe(`对方切换了话题：${L.name}`),l())}}};let pt=!1,ht=!1;const Je=n=>{ht||(ht=!0,R("#left-text").textContent=n,R("#left-mask").hidden=!1)},mt=async()=>{if(!u)return;const n=await x.roomState(e,s);if(!n.ok){Je("房间已结束");return}const r=n.data.room,L=n.data.role==="host";if(c=r.mode==="stretch"?"stretch":"chill",r.topic&&J.textContent!==r.topic&&(J.textContent=r.topic),n.data.role==="none"){Je("你已不在这个房间里");return}const ee=L?r.guest?.account:r.host.account;if(ee&&(I=ee),R("#r-peer").textContent=r.guest?`对方已进入：${ee??""}`:"等待对方进入…",r.guest&&(pt=!0),L&&pt&&!r.guest){Je("对方已离开房间");return}r.startedAt&&!a&&(a=r.startedAt,i=window.setInterval(zt,1e3)),L&&r.guest&&await Ft();const we=await x.signalPoll(e,Ve);if(we.ok)for(const he of we.data.messages)Ve=Math.max(Ve,he.seq),he.from!==s&&await Vt(he.kind,he.data)};let vt=!1,ft=!1;const zt=()=>{if(!a)return;const n=Math.floor((Date.now()-a)/1e3);R("#r-clock").textContent=et(n),R("#r-bar").style.width=`${Math.min(100,n/m*100)}%`,!vt&&n>=f&&(vt=!0,de("已聊满最低时间，保持住","soft")),!ft&&n>=m&&(ft=!0,de(`${C} 分钟达成，这次练得很扎实 🎉`,"strong"),oe(`🎉 达到目标时间：${C} 分钟`))},Ke=async()=>{Nt(),ge(),V?.getTracks().forEach(n=>n.stop()),V=null,K=!1,Ce&&await Ce.replaceTrack(null).catch(()=>{}),N.textContent="麦克风",te()};N.onclick=async()=>{if(K){await Ke();return}try{if(!navigator.mediaDevices?.getUserMedia){E.textContent="这个浏览器不支持麦克风";return}V=await navigator.mediaDevices.getUserMedia({audio:!0});const n=V.getAudioTracks()[0];Ce&&await Ce.replaceTrack(n),Ot(V),ie(),K=!0,N.textContent="关闭麦克风",te()}catch(n){const r=n instanceof DOMException?n.name:"";E.textContent=r==="NotAllowedError"?"你拒绝了麦克风权限：点地址栏左边的锁，把麦克风改成允许":r==="NotFoundError"?"没检测到麦克风设备":"开启麦克风失败，看控制台报错"}},F.onclick=()=>{W=!W,X.muted=!W,F.textContent=W?"听筒已开":"听筒",te()},R("#r-retry").onclick=()=>{Ye(),x.signalSend({})},R("#r-switch").onclick=()=>o();const Ge=R("#save-mask"),Yt=R("#sum-meta"),Pe=R("#sum-comment"),Jt=R("#peer-box"),bt=R("#peer-rows"),gt=R("#peer-comment"),Kt=[{key:"fluency",label:"流利度"},{key:"pronunciation",label:"发音"},{key:"vocabulary",label:"词汇"},{key:"content",label:"内容"}],qe={fluency:0,pronunciation:0,vocabulary:0,content:0},wt=()=>{bt.innerHTML=Kt.map(n=>`<div class="peer-row">
        <span>${n.label}</span>
        <span class="peer-stars">${[1,2,3,4,5].map(r=>`<button class="star ${qe[n.key]>=r?"on":""}" type="button" data-dim="${n.key}" data-n="${r}">★</button>`).join("")}</span>
      </div>`).join(""),bt.querySelectorAll(".star").forEach(n=>{n.onclick=()=>{const r=n.dataset.dim??"";qe[r]=Number(n.dataset.n??0),wt()}})},Gt=()=>{const n=I!=="对方"&&I.length>0;Jt.hidden=!n;const r=R("#peer-inbox");if(r.hidden=!n,!n)return;wt(),Xt(),R("#peer-send").onclick=async()=>{const ee=R("#peer-send");ee.disabled=!0;const we=await x.peerReview({from:t.account,fluency:qe.fluency||3,pronunciation:qe.pronunciation||3,vocabulary:qe.vocabulary||3,content:qe.content||3,comment:gt.value.trim()});ee.textContent=we.ok?"已提交":"提交失败",we.ok&&(gt.value="")};const L=R("#friend-add");L.onclick=async()=>{L.disabled=!0;const ee=await x.friendRequest({account:t.account});L.textContent=ee.ok?ee.data.accepted?"已成为好友":"请求已发出":ee.error},x.userView(I,t.account).then(ee=>{ee.ok&&ee.data.isFriend&&(L.textContent="已是好友",L.disabled=!0)})};let Ee;const Zt=n=>{const r=R("#peer-inbox-body");if(r){if(!n){r.innerHTML='<p class="peer-wait">对方还没给你评价，提交后这里会自动出现。</p>';return}r.innerHTML=`
      <div class="peer-stars-line">${"★".repeat(Math.round(n.fluency))}${"☆".repeat(Math.max(0,5-Math.round(n.fluency)))} 流利 · ${Ze(n.pronunciation)} 发音</div>
      <div class="peer-stars-line">${Ze(n.vocabulary)} 词汇 · ${Ze(n.content)} 内容</div>
      ${n.comment?`<p class="peer-comment-text">「${q(n.comment)}」</p>`:""}`}},Ze=n=>`${"★".repeat(Math.round(n))}${"☆".repeat(Math.max(0,5-Math.round(n)))}`,Xt=()=>{window.clearInterval(Ee);const n=async()=>{const r=await x.peerLatest(t.account,I);r.ok&&(Zt(r.data.review),r.data.review&&window.clearInterval(Ee))};n(),Ee=window.setInterval(()=>{n()},3e3)},Qt=async()=>{i&&window.clearInterval(i),window.clearInterval(y),window.clearInterval(Ee);const n=Math.max(1,Math.round((Date.now()-a)/6e4)),r=c==="stretch"?"挑战进阶":"轻松闲聊";if(Yt.textContent=`已练 ${n} 分钟 · ${r} · 话题：${J.textContent??""}`,Ge.hidden=!1,Gt(),S.length===0){Pe.textContent="这次没有识别到文字，评语略过。";return}Pe.textContent="正在生成评语…";const L=await x.aiReview({account:t.account,topic:J.textContent??""});L.ok?Pe.innerHTML=`<span class="rv"><b>优点</b>${q(L.data.strength)}</span><span class="rv"><b>改进</b>${q(L.data.improvement)}</span>`:Pe.textContent=`评语生成失败：${L.error}`},Xe=n=>{n&&S.length>0&&x.saveTranscript({account:t.account}),u=!1,Ke(),ze(),i&&window.clearInterval(i),window.clearInterval(y),x.roomLeave({}),location.hash="#/app"},yt=()=>{if(a){Qt();return}Xe(!1)};R("#save-yes").onclick=()=>{Ge.hidden=!0,Xe(!0)},R("#save-no").onclick=()=>{Ge.hidden=!0,Xe(!1)},R("#r-copy").onclick=()=>{navigator.clipboard?.writeText(e),R("#r-copy").textContent="已复制"},R("#r-end").onclick=yt,R("#left-go").onclick=yt,mt();const es=window.setInterval(()=>{mt()},800);Oe(()=>{u=!1,Ke(),ze(),i&&window.clearInterval(i),window.clearInterval(es),window.clearInterval(y),window.clearInterval(Ee)})}const tn=document.querySelector("#app"),Et="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let _e="";function Bt(){_e=Array.from({length:4},()=>Et[Math.floor(Math.random()*Et.length)]).join("")}const be=e=>document.querySelector(e);function Te(e,t){t?(e.textContent=t,e.hidden=!1):(e.textContent="",e.hidden=!0)}function sn(){return`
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
  </div>`}function on(){const e=be("#login-form"),t=be("#l-err");e.addEventListener("submit",async s=>{s.preventDefault();const a=e.querySelector('button[type="submit"]'),c=be("#l-account").value.trim(),i=be("#l-pass").value;if(!c||!i)return Te(t,"请输入账号和密码");a.disabled=!0;const u=await ds(c,i);if(a.disabled=!1,!u.ok)return Te(t,u.msg);Wt()}),be("#l-forgot").addEventListener("click",()=>{be("#l-note").hidden=!1})}function an(){const e=be("#reg-form"),t=be("#r-err");be("#r-refresh").addEventListener("click",()=>{Bt(),be("#r-refresh").textContent=_e}),e.addEventListener("submit",async s=>{s.preventDefault();const a=e.querySelector('button[type="submit"]'),c=be("#r-account").value.trim(),i=be("#r-pass").value,u=be("#r-pass2").value,$=be("#r-phone").value.trim(),w=be("#r-email").value.trim(),C=be("#r-code").value.trim();if(!/^[A-Za-z0-9_]{2,20}$/.test(c))return Te(t,"账号要 2–20 位字母、数字或下划线");if(i.length<6)return Te(t,"密码至少 6 位");if(i!==u)return Te(t,"两次输入的密码不一致");if(!/^1[3-9]\d{9}$/.test($))return Te(t,"手机号格式不对");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w))return Te(t,"邮箱格式不对");if(C.toUpperCase()!==_e)return Te(t,"验证码不对");a.disabled=!0;const m=await ls({account:c,password:i});if(a.disabled=!1,!m.ok)return Te(t,m.msg);Wt()})}function Se(e,t){us(),tn.innerHTML=e,t()}function Wt(){const e=me();location.hash=e&&!e.assessed?"#/level":"#/app"}function _t(){const e=location.hash.replace(/^#\/?/,""),[t="login",s=""]=e.split("/");if(t==="register"){Bt(),Se(nn(),an);return}if((t==="app"||t==="me"||t==="level"||t==="ai"||t==="friends"||t==="feed"||t==="wait"||t==="join"||t==="room")&&!me()){location.hash="#/login";return}if(t==="feed"){Se(Fs(),Vs);return}if(t==="friends"){Se(Ws(),_s);return}if(t==="ai"){Se(Us(),Ps);return}if(t==="level"){Se(Rs(),Ds);return}if(t==="app"){const c=me();if(c&&!c.assessed){location.hash="#/level";return}Se(gs(),ws);return}if(t==="me"){Se(Cs(),Ms);return}if(t==="wait"&&s){Se(Ks(s),()=>Gs(s));return}if(t==="join"){Se(Zs(),Xs);return}if(t==="room"&&s){Se(Qs(s),()=>en(s));return}Se(sn(),on)}window.addEventListener("hashchange",_t);_t();{const e=document.createElement("div");e.className="demo-banner",e.textContent="静态演示版 · 演示账号 demo / 123456 · 房间与语音需在本地运行完整版",document.body.prepend(e),document.body.classList.add("has-demo-banner")}
