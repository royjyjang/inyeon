/* v49 · The long parts of a reading. src/read.js calls these with x (everything known about one chart) and K (its small helpers).
   __DEEP.picture(month branch, day stem): the free first part, one picture for each day stem in each season.
   __DEEP.parts: long parts, each given once per person. Seven come with the first reading; __DEEP.ROOT names the one that explains a kind of question.
   __DEEP.plan[kind]: three steps under every answer.   __DEEP.strip(): the next 12 months for this question.   */
(function(){
const SEASON=b=>[2,3,4].includes(b)?0:[5,6,7].includes(b)?1:[8,9,10].includes(b)?2:3;
const WHEN=b=>`${["early","mid","late"][(b+10)%3]}${(b+10)%3===1?"-":" "}${["spring","summer","autumn","winter"][SEASON(b)]}`;
/* day stem x season of birth (spring, summer, autumn, winter) */
const PIC=[
["a tall pine in spring. The sap is up and every branch wants to go somewhere at once. You start a lot of things, and standing still feels almost painful to you. Your growth is real. It needs someone to prune it now and then, and that someone is you.",
 "a tall pine in full summer. Everyone comes to sit in your shade: friends, family, people you barely know. You look like you never run out. But a tree in the heat drinks more than it shows, and you often give away water you needed yourself.",
 "a tall pine in autumn. The trees around you drop everything at once and you're still green, with the strong wood people build houses from. You were useful early in life. You had to be steady sooner than other people your age, and it made you look calmer than you feel.",
 "a tall pine in the snow. From outside it looks like nothing is happening. Inside, the roots are working. You've had long stretches when nobody saw your effort, maybe not even you. A tree that has stood through winter doesn't fall over in a normal storm."],
["ivy in spring, with something to climb on every side. You make friends quickly, you learn by trying, and you find a way around walls that stop louder people. The risk is growing in ten directions. Pick one wall and cover it.",
 "ivy in full summer, and people stopping to look. You're charming without trying, and you know how to make a place feel nice. But heat makes ivy thirsty. After a week of being nice to everyone, you need a day of being nice to no one.",
 "ivy in the autumn wind. You've learned to hold on tight. People think you're soft because you bend, and they haven't noticed that you're still here after the things that broke stronger people. Bending was never the weak part.",
 "ivy under snow. You look fragile, and you've heard that more than once. But ivy doesn't die in winter. It waits close to the wall. You can live on very little for a while, and then surprise everyone in spring."],
["the spring sun, the one people have been waiting for. Things grow when you walk in: moods, ideas, other people's courage. You're at your best when you're cheering someone on. Check now and then that the one you're warming is turning toward you, too.",
 "the sun at noon. Nobody can miss you. You do things at full power, love, work and arguments, and you expect the same back. People need you, and some days they need shade from you. Learning to be the evening sun is your life skill.",
 "the autumn sun, warm, golden and a little sad. You care about what's worth keeping, and you notice when something is about to end. People tell you their real stories because your light doesn't burn. Don't spend all of it before evening.",
 "the winter sun. Everyone wants you, and there are only a few hours of you a day. When you show up, it matters. Maybe you once felt your warmth wasn't enough to melt something. It wasn't you. It was January."],
["a lantern in the spring wind. There's plenty to burn, so ideas catch quickly, and the same wind that feeds you can blow you out. You do your best work in a small room, with a few people who protect the flame.",
 "a lantern on a bright summer day. Your light is real, but in full sun people don't always see it, and you've sometimes wondered if you matter. Wait for evening. You're the one people look for when the big lights go off.",
 "a lantern on an autumn night, the time lanterns are made for. You make a room feel safe, and you see small things others miss. People open up to you. You also burn down faster than you admit, so keep the last hour of the day for yourself.",
 "a lantern in the middle of winter. One small flame, and everyone in the room is sitting around it. You've often been the warm one in a cold place. It's a beautiful role and a tiring one. You're allowed to ask someone else to bring the wood."],
["a mountain in spring. Roots push through you, everything wants a piece of you, and you let it. People use your time because you never look busy. You don't have to move to say no. A mountain says no by staying where it is.",
 "a mountain in summer, hot and dry on top and full of life underneath. You carry a lot and you're proud of it. What people don't see is how rarely you cool down. A little rain, a little rest, and you turn green again in a week.",
 "a mountain in autumn, when the air is clear and people climb up for the view. You give good advice, and you've given a lot of it. Your own gold is inside, and you tend to mention it last. Mention it earlier.",
 "a mountain in the snow, quiet and white. People respect you before they know you, and some never come close enough to find the spring still running inside. Leave a path open. A small one is enough."],
["a garden in spring, when everyone wants to plant something in you: their ideas, their problems, their plans. You make things grow, and you're good at it. Keep one corner for seeds that are only yours.",
 "a garden in high summer, warm and full. You feed people, sometimes with food and sometimes with time. Soil that gives all summer gets dry, and dry soil cracks without a sound. If small things have been annoying you, that's what it is.",
 "a garden at harvest. You know what works because you've tried it, and you don't like waste. Other people dream. You ask what it costs and who's cooking. That practical eye is a gift. Let yourself want one thing that isn't practical.",
 "a garden under frost. People walk past and think nothing is there. You know better. You keep seeds for years: old plans, old names, old hurts. One of those seeds is ready now. Some of the others can go."],
["a sword in a field of flowers. Everything around you is soft, and you cut faster than you mean to. One honest sentence of yours has changed a whole evening before. You don't need to be less honest. You need to choose the moment.",
 "a sword still in the fire. The heat has been on you for a while: rules, pressure, people expecting a lot. It's uncomfortable, and it's also how good steel is made. You're tougher than you were three years ago. Step out of the fire sometimes. Steel needs that, too.",
 "a sword in autumn, the season of metal. This is you at full strength: clear, loyal, hard to fool. When you believe in something, you don't need company. The danger is that a sharp blade looks for something to cut. Choose the target before your mood does.",
 "a sword in cold water. It made you bright, quick and a little lonely. You think clearly when others panic. But cold metal is hard to hold, and people sometimes let go before they know you. Warm hands matter more to you than clever ones."],
["a small jewel in a spring field. The flowers get the attention and you get missed at first. The people who do find you don't forget it. You've learned to be patient about being noticed, and you don't trust people who shout.",
 "a jewel in the summer sun. You shine, and you also get hot. People notice how you look before they ask how you feel, so you've had to hold yourself together in front of them. What you need is shade, and someone who doesn't need you to sparkle.",
 "a jewel in autumn, clear and finished, when metal is at its best. You know your worth, and you can spot quality from across the room. The hard part is people who can't. You keep explaining yourself to them. You can stop.",
 "a jewel washed by cold water, clean and very bright. Your mind is quick and your words can be, too. You see what's wrong first. The people who last with you are the ones who understand that you only polish what you love."],
["the sea in spring, when everything drinks from it. You have enough ideas for five people, and five people use them. You slip into other people's plans easily. Once a month, look at where the water went, and ask if any of it came back.",
 "the sea in summer, the place everyone runs to. You make people feel lighter. Nobody asks what it's like to be the beach in August. The busy days take more from you than you notice, and you come back at night, when it's quiet.",
 "the sea in autumn, cool, clear and deep. Your mind is at its best here: you see patterns, you plan far, you remember. You also see the end of things early, and that can spoil the middle. Stay for the middle.",
 "the sea in winter, dark, wide and strong. Nothing about you is small: your plans, your moods, your loyalty. People admire it from the shore. A sea this big needs a harbor more than it needs more water. Pick one place or one person to come back to."],
["spring rain, the kind farmers wait for. You make things start. You're the one who sends the message, the link, the kind word, and then someone else gets the flower. Stay next time, and watch it open.",
 "rain in the hottest week of the year. Everyone is glad you came. You notice who's tired, who's upset, who hasn't eaten. But light rain dries quickly in that heat. When you feel empty by evening, it isn't weakness. It's weather.",
 "autumn rain, clear and thoughtful. You feel the change in people before they do, and you like a window between you and the noise. Long rain can make anyone heavy. Keep something in your week that makes you laugh out loud.",
 "winter rain, close to snow. Quiet, clean, easy to miss and impossible to hold. People find you calm. Inside, you're moving all the time. What you need is warmth that stays, not warmth that visits."]];
const picture=(mb,ds)=>`Now add the season. On the Korean calendar you were born in ${WHEN(mb)}, so picture ${PIC[ds][SEASON(mb)]}`;

/* ---------- the letters: most, none, and what wakes the chart up ---------- */
const MOST={Wood:"you start things, you grow by meeting people, and you hate the words “not yet.” Others feel pulled forward by you. The shadow side: you're already on the next branch when they finally catch up.",
 Fire:"feelings arrive fast and show on your face. You warm up a room, and you can also heat up an argument. The shadow side: when you stop caring, people feel the cold right away.",
 Earth:"you hold on: to people, to plans, to the old sweater. You're the one who remembers and the one who stays. The shadow side: you keep some things long after they've stopped keeping you.",
 Metal:"you judge quickly, and you're usually right. You like things clean: words, endings, kitchens. The shadow side: people hide their mistakes from you, and then you're the last to know.",
 Water:"you think around every corner, even when the road is straight. You understand people and you adapt. The shadow side: by the time you've seen all the options, someone else has picked one."};
const NONE={Wood:"There's no Wood at all. Starting is the hard part for you. Once somebody has opened the door, you walk through it just fine, so stop waiting for the mood and borrow someone else's push.",
 Fire:"There's no Fire at all. You feel a lot and people can't see it. They ask if you're okay on days when you're happy. Say the good things out loud, because nobody can read them on your face.",
 Earth:"There's no Earth at all. You can feel like a guest, even in your own home. Small routines look boring to you, and they're exactly what holds you: the same breakfast, the same walk, the same seat.",
 Metal:"There's no Metal at all. Ending things is hard: chats, jobs, arguments, the last page of a book. You keep people in your life because you never found the right sentence. A short one is enough.",
 Water:"There's no Water at all. Rest doesn't come to you by itself. You run until something stops you. Put quiet time in your calendar like a meeting, and don't cancel it for someone who asked late."};
const ALL="All five elements are in your chart. That's useful: you can talk to almost anyone, and you rarely fall apart completely. It also confuses people. They never know which version of you they'll get, and some days you don't either.";
const WAKE={Wood:"something green that moves. When it's around, you make plans again. When it isn't, every day looks like the one before.",
 Fire:"light and heat. When it's around, you talk, you laugh, you get noticed. When it isn't, you start to think you're boring. You're not boring. You're cold.",
 Earth:"solid ground. When it's around, you sleep well and finish things. When it isn't, everything feels like it could change by Friday.",
 Metal:"a clear edge. When it's around, you know what you want and you say it. When it isn't, you keep ten doors half open.",
 Water:"coolness and depth. When it's around, you think clearly and forgive quickly. When it isn't, you run hot and decide too fast."};

/* ---------- outside and inside: ten gods of the birth month stem and of the birth day branch ---------- */
const OUT=["easy and equal. You don't act above anyone, you split the bill, you talk like you've known them for years. They relax. They also assume you don't need anything.",
 "someone with a motor. You join in, you compete a little, you pay for the table and then wonder why. People like your speed. Some of them feel a race starting.",
 "comfortable. You know where the good food is, you don't rush anyone, and you're good with your hands or with words. People want to sit next to you.",
 "sharp and funny. You say what others only think, and you say it well. People remember you. The ones in charge remember you a little too well.",
 "open and generous. You know a lot of people, you say “let's do it,” and you mean it that day. They think you're richer, or braver, than you feel.",
 "sensible. You're on time, you read the details, you know what things cost. People hand you the keys, the budget and the group tickets.",
 "strong, even a little hard. You look like someone who has handled worse. So people bring you their emergencies and forget to ask about yours.",
 "proper. Polite, prepared, the one parents like. People trust you fast. They'd be surprised by what you say in the group chat.",
 "hard to read. You look at things from the side, you like what few people like, and you don't fill silence. People get curious. Some give up too early.",
 "kind and thoughtful. You listen, you know things, you don't push. People tell you their life story in an hour, and you go home full of it."];
const INS=["who needs their own key, their own money and their own hour. You love people best when nobody is holding your sleeve.",
 "who hates to lose, most of all to themselves. You go over it again in the shower. The people you love get the best and the worst of that drive.",
 "soft. You want good food, a quiet evening and a person who isn't in a hurry. When you're tired, you don't get angry. You get slow.",
 "whose feelings are much bigger than the jokes. You talk fast when you're hurt, and the sentence you regret is usually the first one.",
 "restless. You're happiest with a trip, a plan or a deal in the air, and a calm month makes you suspicious. You give big presents and forget small dates.",
 "careful. You count, you check, you keep receipts, also the emotional ones. You show love by taking care of boring things, and you'd like somebody to notice.",
 "who is much harder on themselves than on anyone else. You sleep with one eye open. When somebody finally says “I've got this,” you don't quite believe it.",
 "who needs to be proud of their life. A broken promise bothers you for days, even a small one, even your own. You'd like one place where you can be messy.",
 "with a whole private world: theories, songs, strange interests, a dream you've told nobody. You need doors that close. It isn't distance. It's where you charge.",
 "who wants to be looked after a little. A blanket, a soup, a “did you get home okay?” You ask for it by saying you're fine."];

/* ---------- the three years before last: something the reader can check ---------- */
const LOOK=[
 ["people carried you: friends, siblings or teammates. You met at least one person you still think about, and you stood up for yourself more than the year before.","people cost you something: time, money or trust. A friendship changed shape, or someone took the place you thought was yours."],
 ["you showed more of yourself. Something you made, said or posted got a reaction, and you felt lighter for it.","you gave out more than you got back. A lot of talking, helping and performing, and by December you were tired in a way sleep didn't fix."],
 ["money or chances moved. A new income, a good deal, someone interesting. You said yes more often, and it mostly paid.","money came and went. You paid for things you hadn't planned, or you wanted something that was always one step ahead."],
 ["you took on more, and it suited you: a new role, an exam, a title, someone serious. People started to treat you as older.","there was pressure. Rules, deadlines, someone above you, worry about how it all looked. You got through it, and nobody said well done. So: well done."],
 ["you learned something, or someone looked after you. A teacher, a parent, a course, a few quiet months that put you back together.","you thought too much and moved too little. Plans stayed plans. Someone's good advice kept you in place longer than you wanted."]];

/* ---------- the two strongest forces, as a pair (Peers 0, Expression 1, Wealth 2, Power 3, Resource 4) ---------- */
const PAIR={
 "01":"You have energy, and you have a way to let it out. This is the chart of someone who gets good by doing it in public, again and again. You don't need a better idea. You need more hours of showing the one you have. Money comes after people know your name.",
 "02":"Strong hands, and something valuable on the table. You're good at getting things, and people around you are good at getting them from you. You earn best with clear shares: who owns what, who gets how much, on paper. With that, you go far with friends. Without it, you can lose the money and the friend.",
 "03":"A strong will, and strong rules against it. You've spent a lot of time between “I'll do it my way” and “they expect me to.” Strangely, that's what makes you steady under pressure. You do best with a hard goal and nobody standing behind you.",
 "04":"A lot comes in: knowledge, support, your own strength. Not enough goes out. You prepare more than you show, and you've watched less careful people get there first. Your engine starts when you make something and hand it over, finished or not.",
 "12":"In Korea this is a famous pair: skill that turns into money. What you make or say has a price, and people pay it. Output matters more for you than luck. One good thing, offered often, beats ten ideas. Rest is part of the machine, so plan it.",
 "13":"A free mouth and a strict frame, in one person. You see what's wrong with the system and you're good enough to fix it. So rules annoy you, and bosses need you. Pick places where results count more than manners. Say it once, say it well, then show it.",
 "14":"You take in a lot and you give out a lot: the teacher, the writer, the friend who explains it best. This pair makes hard ideas easy to understand. Your trap is changing it one more time. Someone needed the version you had last week.",
 "23":"You understand money and you understand responsibility, so people give you both. It's the chart of managers, owners and the friend who books everything. It's also heavy. Fewer, bigger things suit you better than being needed everywhere.",
 "24":"One hand on what pays, one hand on what's true. You want to earn, and you want it to mean something, and the two keep interrupting each other. Do them in order: learn it properly first, then sell it. People like you get paid well for knowing one thing deeply.",
 "34":"The classic Korean reading for this pair: pressure that turns into skill. Hard years teach you more than easy ones. You do well with exams, titles, teachers and long roads. Don't look for a job with no stress. Look for one where the stress teaches you something."};

/* ---------- the force behind the question: how much of it this chart has (0, 1, 2, 3 or more), then whether it helps ---------- */
const N=["none","one","two","three","four","five","six"];
const ROOTS={
 "d-job":{g:3,e:"🏛️",t:"What work is in your chart",a:el=>`In saju, a job with a title is Power, and in your chart that's ${el}.`,
  n:["You have none of it. You can work hard for anyone, but you never really believed in bosses. You do best where results speak and nobody counts your hours. A bigger title won't change how a job feels to you. More freedom will.",
   "You have one letter of it, and one is the classic number: one job, one boss, one promise at a time. You take it seriously and people see that. Give you two roles, or two people with orders, and you lose sleep.",
   "You have two letters of it. You're responsible almost by reflex, and work finds you even on holiday. People promote you because you don't drop things. Your question is rarely “can I do it?” It's “why is it always me?”",
   c=>`You have ${c} letters of it. That's a lot of weight on one person. You've lived with orders, deadlines or eyes on you for a long time, and you became strong there. You can also mistake pressure for meaning. A calmer job can be the bigger one.`],
  y:"Power helps your chart. A clear role makes you better, so don't pick a job only because it's loose and easy.",z:"Power costs your chart energy, so a job has to give something back: learning, good people, or evenings that are really yours."},
 "d-voice":{g:1,e:"🎤",t:"What talent is in your chart",a:el=>`In saju, showing what's inside you is Expression, and in your chart that's ${el}.`,
  n:["You have none of it. You think it, you feel it, and then you wait for someone to ask. People are surprised when they finally see what you can do. So borrow a stage: a partner, a deadline, a group that expects you on Tuesday.",
   "You have one letter of it. It's a real talent, small and clean, and it comes out best in one form. Don't try three things in the same month. Choose the one that makes you forget lunch.",
   "You have two letters of it. Making and telling come naturally to you, and people feel lighter around your work. You get bored once it's good, so write down what worked before you run to the next thing.",
   c=>`You have ${c} letters of it. It pours out of you: words, ideas, opinions, food. You can live from it. Having something to say was never the problem. Rest is, and so is finishing.`],
  y:"Expression balances your chart. Showing your work is how you recover, not only how you get noticed.",z:"Expression uses up your chart's energy, so show less and show it better. Keep a quiet day after every big day."},
 "d-learn":{g:4,e:"📖",t:"What learning is in your chart",a:el=>`In saju, learning is Resource, and in your chart that's ${el}.`,
  n:["You have none of it. You don't learn from books first. You learn by doing it wrong, twice, and then never again. So study with your hands: teach it to a friend, do old tests, say it out loud.",
   "You have one letter of it. You learn well from one good teacher and badly from five. Find the person or the book that makes sense to you, and stay with it to the end.",
   "You have two letters of it. You understand quickly, and you like to understand everything before you start. That's your strength and your delay. Begin before it's clear.",
   c=>`You have ${c} letters of it. You could study forever, and some days it looks like that's the plan. You know more than you think. What you need now is fewer books and one date on the calendar.`],
  y:"Resource helps your chart, so study gives you calm, not only grades.",z:"Your chart already has plenty coming in, so spend half your study time on practice, out loud or on paper."},
 "d-people":{g:0,e:"👭",t:"What friends are in your chart",a:el=>`In saju, friends are Peers, and they share your own element, ${el}.`,
  n:["Apart from you, there's none of it in your chart. You often feel a little different from the group, even from a group that likes you. A few deep friendships suit you better than a big circle. One person who gets it is enough.",
   "Apart from you, there's one letter of it: one close friend, sibling or rival who matters more than all the others. That person can lift you or cost you a whole year. Choose well, and talk early when something is off.",
   "Apart from you, there are two letters of it. You're good in a team, and you hate losing to it. You share easily and you also keep count, mostly in silence. Say the number out loud once in a while.",
   c=>`Apart from you, there are ${c} letters of it. You're surrounded: friends, siblings, people who want what you want. It gives you strength. It also makes you forget what you want when nobody's watching.`],
  y:"Peers help your chart. You really do get stronger with the right people around you.",z:"Your chart already runs on its own strength, so more people doesn't mean more energy. Keep the circle small and honest."}};
/* which of them belongs to which kind of question */
const ROOT={quit:"d-job",hold:"d-job",hired:"d-job",raise:"d-job",path:"d-job",biz:"d-voice",stage:"d-voice",exam:"d-learn",study:"d-learn",friend:"d-people",clash:"d-people",meet:"d-love",feel:"d-love",back:"d-love",stay:"d-love",marry:"d-love",trust:"d-love",lonely:"d-people"};

/* ---------- what you've been carrying: strongest force x strong or light chart ---------- */
const CARRY=[
 ["You learned to be your own backup. At some point you counted on someone and it didn't work, so you made a rule: I'll do it myself. The rule worked. It got you through things people still don't know about.","But you've been standing guard over a house that's safe now. You can sit down. Nobody will take it."],
 ["You've spent years comparing your inside with other people's outside. They looked faster, closer to each other, more sure. You ran after them and told nobody you were out of breath.","You were never behind. You were carrying more, on a smaller frame, over the same distance."],
 ["You've been the fun one, the helpful one, the one with something to say. It made people come, and you were never sure they'd come without it. On quiet days that thought still visits.","So hear it from your chart: the talent is yours, and it was never the rent you pay to be loved."],
 ["You give like someone with twice your energy. You explain, you cheer people up, you answer the late message. Then the door closes and there's nothing left for you. You've called it being lazy or moody.","It's neither. It's an empty glass that poured all day."],
 ["You've been the practical one for a long time. You looked at the price before you looked at the dress, and not only with money. You learned that things can be taken away, so you hold them tight.","You did a lot with a little. You're allowed to enjoy something before it's completely safe."],
 ["You've had your eyes on a lot: the chance, the bill, the next thing, what others need. Wanting that much on so little sleep is tiring, and you've been hard on yourself for not catching all of it.","Nobody could. Some of those chances weren't yours. Letting two of them go isn't failing."],
 ["You grew up fast. People said you were mature, and you took it as a compliment, and it was also a job. You learned to read what was expected and be it before anyone asked.","The strict voice in your head isn't really yours. It belongs to someone who was scared for you. You can thank it and turn it down."],
 ["You've lived with pressure for so long that you call it normal. Being watched, being graded, being the one who mustn't make a mistake. You kept going on very little.","From outside it may look like an ordinary life. From inside it took a lot of courage. Your chart shows it."],
 ["You became someone who understands before they act. Books, screens, long thoughts at night. And some evenings you wonder if life is happening in another room.","It isn't too late, and you didn't waste the time. You were collecting. Now open the box."],
 ["You needed someone to say it was going to be okay, and you often had to say it to yourself. So you got good at understanding: people, moods, silences. You carry other people's reasons around with you.","Put a few down. Not everyone who hurt you had a reason worth keeping."]];

/* ---------- the best decade ahead, by what it brings ---------- */
const BEST=["You stop doing it alone. Good people, shared work, and more courage than you have today.","What you make finds its people. It's the decade to be known for something.","The work of earlier years turns into something you can hold: a home, savings, a thing that runs without you.","You're trusted with something big, and this time you're ready for it.","Life gets kinder. You learn, you teach, and people take care of you for a change."];

/* the key of PAIR for this chart: its strongest force and the next one after it */
const pairOf=(x,K)=>{const g=[0,0,0,0,0],P=x.P;[P.year,P.month,P.hour].filter(Boolean).forEach(z=>g[K.grpOf(x.me,K.sEl(z[0]))]++);[P.year,P.month,P.day,P.hour].filter(Boolean).forEach(z=>g[K.grpOf(x.me,K.bEl(z[1]))]++);
 const mg=K.grpOf(x.me,K.bEl(P.month[1]));let s=[0,1,2,3,4].filter(i=>i!==x.dom).sort((a,b)=>g[b]-g[a]||(b===mg)-(a===mg)||a-b)[0];if(!g[s])s=x.us!==x.dom?x.us:(x.dom+1)%5;return [x.dom,s].sort().join("")};

const parts=Object.keys(ROOTS).map(k=>{const R=ROOTS[k];return {k,e:R.e,l:"Your question",t:R.t,f:x=>{const e=x.el(R.g),c=x.cnt[e]-(R.g?0:1);
   return [`${R.a(e)} ${c>2?R.n[3](N[c]||c):R.n[c]}`,x.fav(e)?R.y:R.z]}}}).concat([
 /* 2027 is one of the years (1907, 1967, 2027, 2087) whose March, April and May are written with the letters of the years 2023, 2024 and 2025 */
 {k:"d-past",e:"⏪",l:"Once in 60 years",t:"2027 replays your last three years",f:(x,K)=>{
   const one=([y,b,m])=>{const L=LOOK[K.grpOf(x.me,K.bEl(b))][x.fav(K.bEl(b))?0:1],a=K.ANI[b];
     const s=b===x.har?` The ${a} pairs with your ${x.ani} day, so someone came close, or came back.`:b===x.opp?` The ${a} stands opposite your ${x.ani} day, so something at home, in love or in your routine moved, whether you liked it or not.${x.hard.b===b&&x.hard.y===2027?` That's why ${m} is your slow month in this reading.`:""}`:b===x.db?` It was your own sign, so everything felt personal.`:"";
     return `<b>${y}, the ${a}. Back in ${m}.</b> In your chart it was a year when ${L}${s}`};
   return ["This happens once in sixty years. In 2027 the months are written with the same two letters as whole years: March like 2023, April like 2024, May like 2025. One month each. So the best forecast for your spring is your own memory.",
     one([2023,3,"March"]),one([2024,4,"April"]),one([2025,5,"May"]),
     "You won't live the same year twice. But you'll know the weather when it comes, and this time you'll have a coat.",
     {h:`<p class="do"><b>Do this</b> ${(window.__AT||Date.now())<Date.UTC(2027,2,4)?"Tonight, write one line for each year: what changed, and who was there. Put the three lines in your calendar on March 6, April 5 and May 6, the days these months begin.":"Write one line for each year: what changed, and who was there. Then write what the same month of 2027 brought back."}</p>`}]}},
 {k:"d-letters",e:"🔎",l:"Your chart, up close",t:"What your chart has, and what it's missing",f:(x,K)=>{
   const c=x.cnt,L=K.EL.slice().sort((a,b)=>c[b]-c[a]),tot=L.reduce((s,e)=>s+c[e],0),lead=L[0],gone=K.EL.filter(e=>!c[e]),miss=gone.includes(x.ue)?x.ue:gone[0],jong=(window.__GEOK||{}).jong;
   const tie=L.filter(e=>c[e]===c[lead]),open=tie.length>2?`${lead} and others share the lead. The ${lead} side means `:tie.length>1?`${K.and(tie)} lead together. The ${lead} side means `:c[lead]>2?`A lot of ${lead} means `:`${lead} leads, but only just. It means `;
   return [`Your birthday gives ${tot} letters: ${K.and(L.filter(e=>c[e]).map(e=>`${c[e]} ${e}`))}. ${open}${MOST[lead]}`,miss?NONE[miss]+(gone.length>1?` ${K.and(gone.filter(e=>e!==miss))} ${gone.length>2?"are":"is"} missing, too.`:""):ALL,
     `What wakes your chart up is <b>${x.ue}</b>: ${WAKE[x.ue]}${jong&&x.ue===lead?" You already have a lot of it. Yours is one of the rare charts that win by going with their strongest side.":""}`]}},
 {k:"d-faces",e:"🧥",l:"Who you are",t:"What people see first, and what they find later",f:(x,K)=>{
   const a=x.ten(x.P.month[0]),b=x.ten(K.BM[x.db]);
   return [`At first, people see someone ${OUT[a]}`.replace("someone someone","someone"),`Later they find someone ${INS[b]}`,
     (a>>1)===(b>>1)?"With you the two are close together, which is rare. What people see is mostly what they get.":"The distance between those two people is why friends say “you're not what I expected.” Let the right ones in a little faster.",
     `<span class="src">The first comes from your birth month, the second from your birth day, the ${x.ani}.</span>`]}},
 {k:"d-love",e:"💗",l:"Love",t:"Where love sits in your chart",f:(x,K)=>{
   const P=x.P,is=e=>x.ls.includes(e),at={day:is(K.bEl(P.day[1])),month:is(K.sEl(P.month[0]))||is(K.bEl(P.month[1])),hour:!!P.hour&&(is(K.sEl(P.hour[0]))||is(K.bEl(P.hour[1]))),year:is(K.sEl(P.year[0]))||is(K.bEl(P.year[1]))},n=x.ls.reduce((s,e)=>s+x.cnt[e],0)-(x.ls.includes(x.me)?1:0),st=K.or(x.ls),two=x.ls.length>1;
   const w=n>=(two?5:4)?"many":["day","month","hour","year"].find(z=>at[z])||"none";
   return [({
     none:`Your love star, ${st}, doesn't appear in your chart. That doesn't mean no love. It means love doesn't hit you like lightning. It comes in through something else: a class, a job, a friend's sofa. And when a year or a month brings the star from outside, you feel it more than others do.`,
     many:`You have ${n} letters of your love star, ${st}. People notice you, and there's often more than one story going on. Finding someone was never the problem. Many doors make a small room. You'll be happiest on the day you stop comparing.`,
     day:`Your love star, ${st}, sits right under you, in your birth day, the seat of your partner. Koreans like this placement. It says the one who stays will really be at home with you. It also means a relationship changes you more than it changes most people, so choose like it matters.`,
     month:`Your love star, ${st}, sits in your birth month, the seat of study, work and people your age. You don't meet people by looking for them. You meet them while you're busy with something. The line between “friend” and “more” gets blurry for you, and you usually know before they do.`,
     hour:`Your love star, ${st}, sits in your birth hour, the seat of later life and private wishes. Love gets better for you with time. The early ones teach you, the later ones fit you. Don't worry if everyone else seems to be ahead.`,
     year:`Your love star, ${st}, sits in your birth year, the seat of family and early life. You learned early what love should look like. You're drawn to people who feel familiar: the same town, the same jokes, a friend of your cousin. Old names tend to come back in your story.`})[w],
    x.strong?"Your chart runs strong, so you need someone who can say no to you and smile while saying it. The ones who always agree lose you in a month.":"Your chart runs light, so the right person makes you feel rested, not only excited. If you come home more tired each time, believe it.",
    w==="none"&&!P.hour?"One honest note: we don't have your birth hour, and it could still be hiding there. Add it if you find it.":""].filter(Boolean)}},
 {k:"d-engine",e:"⚙️",l:"Work",t:x=>x.S.work==="student"?"The engine under everything you do":"The engine under your work",f:(x,K)=>{const k=pairOf(x,K),o=+k[0]===x.dom?+k[1]:+k[0];
   return [`The two forces doing most of the work in your chart are ${K.GR[x.dom]} and ${K.GR[o]}.`,PAIR[k],
     x.strong?"Your chart runs strong, so you can push this engine hard. What stops it is boredom, more than tiredness.":"Your chart runs light, so this engine needs fuel before it needs speed. One good partner or one good night of sleep does more for you than another hour of work."]}},
 {k:"d-carry",e:"🫂",l:"For you",t:"What you've been carrying",f:x=>CARRY[x.dom*2+(x.strong?0:1)]},
 {k:"d-road",e:"🛤️",l:"Your road",t:"Your whole life, ten years at a time",f:(x,K)=>{
   const L=x.decades(),now=x.C?L.findIndex(d=>d.a0===x.C.a0):-1,mx=Math.max(...L.map(d=>d.v)),mn=Math.min(...L.map(d=>d.v)),h=d=>30+Math.round(70*(d.v-mn)/((mx-mn)||1));
   const next=L.filter((d,i)=>i>now),mid=next.filter(d=>d.a0<65),cand=(mid.length?mid:next).slice().sort((a,b)=>b.v-a.v||a.a0-b.a0),best=cand[0],low=cand.length>1?cand[cand.length-1]:null,good=now>=0&&L[now].v>0&&(!best||L[now].v>=best.v),age=d=>`age ${d.a0} to ${d.a0+9}`;
   const bar=`<div class="road" role="img" aria-label="Your life in ten-year steps.${best?` Steadiest ahead: ${age(best)}.`:""}${low?` Heaviest ahead: ${age(low)}.`:""}">${L.map((d,i)=>`<span class="${i===now?"now ":""}${d===best?"hi":""}"><i style="--h:${h(d)}px"></i><small>${d.a0}</small></span>`).join("")}</div>`;
   if(now>=0&&x.age>=70){const past=L.slice(0,now+1).filter(d=>d.a0>=15).sort((a,b)=>b.v-a.v||a.a0-b.a0)[0];
    return [{h:bar.replace(/ aria-label="[^"]*"/,' aria-label="Your life in ten-year steps."').replace(/hi"/,'"')},"Each bar is ten years. Taller means the years carried you, lower means you carried them. The dark one is now.",
     `Your strongest stretch was <b>${age(past)}</b>, ${K.an(past.e)} decade. Tell somebody younger what you did in it. That's the part of your life they'll want to keep.`,
     "The years from here are for choosing what stays: the people, the habits, and the one story you want told right."]}
   return [{h:bar},`Each bar is ten years. Taller means the years carry you, lower means you carry them.${now>=0?" The dark one is now.":""}`,
     good?"You're standing in one of your best stretches right now, so don't save it for later.":"",
     !best?"":best.v>0?`${good?"The best one still ahead is":"Your best stretch ahead is"} <b>${age(best)}</b>, ${K.an(best.e)} decade. ${BEST[K.grpOf(x.me,best.e)]}`
      :`From here the road goes uphill more than downhill, and it's better to hear that now than later. The steadiest stretch is <b>${age(best)}</b>, ${K.an(best.e)} decade. What makes the difference is what you bring into it: savings, sleep and a few people who know you well.`,
     !low||low===best?"":best.v>0?`The one to respect is ${age(low)}. ${low.v>0?"It isn't bad, only slower than the rest.":"It isn't a bad decade, it's a heavy one. Go into it with savings, sleep and two people you can call."}`:`The steepest one is ${age(low)}. Don't start it tired or in debt.`].filter(Boolean)}}]);

/* ---------- three steps under every answer: this week, before the month, in the month ---------- */
const plan={
 meet:["Tell two friends you'd like to meet someone. Most people never say it out loud.","Go to the same place three times: a class, a café, a run club. Familiar faces start talking.","Say yes to the plan you'd normally skip, and be the one who asks for a number."],
 feel:["Ask them one small question that needs a real answer. See if they ask one back.","Meet once in daylight, just the two of you. Twenty minutes is enough.","Say it in one sentence. “I like spending time with you” does the job."],
 back:["Write down the three things that hurt. Keep the list where you can find it.","Live one normal month without checking their page. Notice what gets easier.","If you still want it, meet in person for an hour and talk about what has changed."],
 stay:["Tell them one thing you need, with one example. No history.","Do something new together once. New places show you who they are now.","Look at the facts: what changed, what didn't. Then choose, and stop voting every night."],
 marry:["Say your own answer out loud first: what kind of life, where, with how much money.","Have the boring talk once: savings, debts, children, parents.","Ask, or say you'd like to be asked. Someone has to go first."],
 trust:["Write down only what you saw and heard. Leave out what you imagined.","Tell one person you trust, so you don't carry it alone.","Decide what you'd need to feel safe again, and say it as a request."],
 lonely:["Scroll through your last ten chats. Write back to the person who made you feel better.","Find one thing that happens every week and go four times, even when you don't feel like it.","Invite someone, not everyone. One table, two chairs."],
 friend:["Notice who you want to text first when something good happens. Start there.","Say the small thing while it's still small.","Make one plan with the friend you keep postponing."],
 family:["Ask them what life was like at your age. Then just listen.","Do one thing they've asked for, without being reminded. It buys you a calm room.","Tell them your decision in three sentences. Stop before the fourth."],
 baby:["Say out loud what you want and what you're afraid of, to someone who loves you.","Take health questions to a doctor. A chart can't answer those.","Plan one thing that's only joy, with no goal in it."],
 quit:["Count how many months you could live on your savings. Write the number down.","Have three talks with people who already do what you want to do.","Move with something signed, not with something promised."],
 hold:["List what you finished in the last three months. You'll need it.","Ask your boss one question: “What matters most this quarter?” Do that first.","Have the honest talk about your place there, with your list in your hand."],
 hired:["Rewrite the top five lines of your CV. That's all most people read.","Send ten good applications, not fifty fast ones. Ask one person for an introduction.","Answer every message the same day, and keep two clear mornings a week for interviews."],
 raise:["Start a file called “proof” and put one number in it every Friday.","Find out what the job pays elsewhere. Say that number aloud until it sounds normal.","Ask for a meeting, say the number, then stay quiet."],
 biz:["Sell it once, to one person, before you build any more of it.","Try a slightly higher price on the next three customers and see who stays.","Open with the smallest version you're not ashamed of."],
 stage:["Post the thing you've been saving. It won't get better in your drafts.","Pick one kind of post and repeat it twenty times. People follow what they recognize.","Put your best work out, and spend an hour answering every comment."],
 path:["Write down three days when you lost track of time. Look for what they share.","Try it small: one project, one course, one weekend.","Choose the one you'd still do when nobody claps."],
 study:["Ask a student who's already there what they'd do differently.","Finish the papers first. Good students lose places over missing papers.","Send it a week early, and stop rereading it."],
 exam:["Do one full practice test now, badly. It shows you what to study.","Start each day with your weakest topic, while you're fresh.","Sleep at the same hour for ten days before it. That's worth more than the last chapter."],
 money:["Write down every fixed cost. Cancel one today.","Move a small amount the day your money comes in, before you see it.","Ask for more once: a raise, a price, an old debt."],
 house:["Add up the real monthly cost, with repairs and travel, not only the rent or the loan.","See ten places before you love one.","Read every page before you sign, with someone who has done it before."],
 move:["List what you'd miss. If it's people, plan how you'd see them.","Go for two weeks first, and live there like it's a normal Tuesday.","Book the date. Moves without a date stay dreams."],
 rest:["Keep one evening this week completely empty.","Go to bed thirty minutes earlier for two weeks. Change nothing else.","Drop one duty for good. If things stay heavy for weeks, please talk to a doctor."],
 fan:["Decide what you really want: the ticket, the photo, or the night with friends.","Get everything ready early: account, payment, alarm.","Go with someone who screams as loud as you do."],
 luck:["Make more chances: one application, one message, one new room.","Say yes to something free and slightly strange.","Keep it light: fewer bets, more people."],
 self:["Ask two friends what they come to you for. Write down their exact words.","Do one thing a week that you're bad at. It loosens the rest.","Say one true thing you usually keep to yourself."],
 clash:["Say nothing for two days. Write the whole thing down instead.","Talk to them alone, sitting down, with one clear request.","If it's still the same, change the distance, not the person."],
 decide:["Give the question a deadline. Put it in your calendar.","Test the smallest version of “yes” for one week.","Choose, tell one person, and stop asking for opinions."],
 when:["Write down what “done” looks like. You can't see it arrive if you haven't named it.","Clear away one thing that's in the way, every week.","Leave some room. New things don't fit into a full week."],
 year:["Pick one word for the year and write it where you'll see it.","Start the thing you want to have finished by December.","Ask for the big thing then. You'll rarely get a better month."],
 open:["Say the question out loud to someone who won't try to fix it.","Change one small thing and see if the question changes, too.","Decide with a clear head, in the morning."]};
/* m: the month in the answer. For a hard month (fights, shaky jobs) the last step comes in the steady month instead. */
function steps(kind,m,x,K){const L=plan[kind]||plan.open,t=["This week",x.LV[0].k===m.k?"Next":`Before ${K.mName(m)}`,`In ${K.mName(m)}`];
 return `<ul class="plan">${L.map((s,i)=>`<li><b>${t[i]}</b><span>${s}</span></li>`).join("")}</ul>`}
/* bars for the next twelve months; the month in the answer is always the tallest and the hard month the lowest */
function strip(x,K,m,score){const L=x.LV,s=L.map(score),o=L.map((z,i)=>i).filter(i=>L[i]!==m&&L[i]!==x.hard),mx=Math.max(...o.map(i=>s[i])),mn=Math.min(...o.map(i=>s[i]));
 return `<div class="mon12" role="img" aria-label="The next 12 months for this question. Strongest: ${K.mFull(m)}. Slowest: ${K.mFull(x.hard)}."><p class="cap">Your next 12 months for this question</p><div class="b">${L.map((z,i)=>`<span class="${z===m?"hi":z===x.hard?"lo":""}"><i style="--h:${z===m?100:z===x.hard?14:Math.round(32+38*(s[i]-mn)/((mx-mn)||1))}px"></i><small>${K.MONL[z.mi].slice(0,1)}</small></span>`).join("")}</div><p class="key"><i class="hi"></i>${K.mFull(m)}<i class="lo"></i>${K.mFull(x.hard)}, go slow</p></div>`}
window.__DEEP={picture,parts,steps,strip,plan,ROOT,pair:pairOf};
})();
