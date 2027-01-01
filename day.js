/* one day for one person, the way a daily reading is laid out: love, money, work. The day's element is one of five things to the person's own: a peer (비겁), what they make (식상), what they earn (재성), what they answer to (관성), what feeds them (인성). Whether that element is good for the chart gives the first or the second half of a row. No numbers of our own: the strength of each comes from these two only */
const Day = (() => {
  "use strict";
  const EL = ["Wood", "Fire", "Earth", "Metal", "Water"];
  /* [love, money, work], each: [strength out of five, two sentences that take turns] */
  const T = [
    [ // peers: friends, equals, sharing
      [[4, "Bring a friend along. The right person may know them", "You’re at your best with friends around today, so let them see that side"], [3, "Split the bill evenly and nobody will feel it", "A friend knows a cheaper way. Ask before you buy"], [5, "Team up. Two of you could be done by lunch", "Somebody on your level wants to help, so let them"]],
      [[2, "Don’t compare them with anyone today", "Give each other an evening off. It’ll do you both good"], [1, "Lend nothing you’d miss", "Leave the group order to someone else today"], [3, "Someone wants the same thing you do. Let them hurry", "Do your own part first, then look at theirs"]]],
    [ // expression: talk, charm, making
      [[5, "Say the nice thing first. You sound like yourself today", "You’re funny today, and they notice"], [4, "Something you make could sell. Show it to someone", "Put your price on it and say it out loud"], [4, "Pitch the idea. People are listening", "Make the first version today, the pretty one later"]],
      [[3, "You’re fun to be around. Let them finish their story, too", "Read the text once more before you send it"], [2, "A small treat is fine. Sleep on anything bigger", "You’ll want to buy for everyone. Pick one person"], [3, "Finish the one idea you can finish today", "Say less in the meeting and write the rest down"]]],
    [ // wealth: money, results, the practical
      [[4, "Plan something real: a place, a time, a table for two", "Small, useful kindness works better than big words today"], [5, "Ask for the price you want. It’s a good day for it", "Check what you’re owed and ask for it nicely"], [4, "Count results today. You have more than you think", "Close one thing that’s almost done"]],
      [[2, "Don’t keep score with them today", "They want your time more than a present"], [2, "Read the small print, then read it again", "Leave the cart full and come back tomorrow"], [3, "Too many errands today, so do the three that matter", "Say what you can really deliver, then stop there"]]],
    [ // power: duty, rank, being seen
      [[4, "Keep the promise you made. They remember it", "Someone serious may be looking your way"], [3, "Steady wins today, so pay the bill and feel light", "Money follows your good name today. Look after it"], [5, "The person above you is watching, so do it well", "Take the hard task. It has your name on it"]],
      [[2, "You’re tense, and it isn’t about them. Tell them so", "Don’t test them today. Just ask"], [3, "Pay what’s due and skip the rest", "A deadline costs less than a late fee. Check the dates"], [2, "Hand it in as it is. Nobody’s asking for extra today", "Carry your own bag, not everybody’s"]]],
    [ // resource: rest, learning, people who look after you
      [[4, "Let someone take care of you for once", "Listen tonight. You’ll hear what they really mean"], [3, "A good day for papers: forms, contracts, refunds", "Learn how it works before you pay for it"], [4, "Look it up before you start. It’ll be quicker", "Study day. What you read today, you’ll use this week"]],
      [[3, "Stay under the blanket, and call them from there", "They can’t read your mind, so give them one hint"], [2, "Wait for the full picture before you pay", "Thinking about it is free. Keep it that way today"], [2, "Done beats perfect today", "Close three tabs and start with the fourth"]]],
  ];
  const SHAKY = [[2, "Something small may set you off. Answer after dinner"], [2, "Not the day for a big purchase"], [2, "Plans may move around. Leave gaps between them"]], NAMES = ["Love", "Money", "Work"];
  /* own: the element of the day the visitor was born. t: what today() of the engine gave */
  const parts = (own, t) => { const g = (EL.indexOf(t.day.element) - EL.indexOf(own) + 5) % 5, L = T[g][t.good ? 0 : 1], k = Math.floor((t.day.no - 1) / 10) % 2; return NAMES.map((name, i) => t.shaky ? { name, level: SHAKY[i][0], text: SHAKY[i][1] } : { name, level: L[i][0], text: L[i][1 + k] }); };
  /* what goes on the picture for a friend. It is worked out from two card numbers, the visitor's own and the day's, and from nothing else: whether the day suits the whole chart (good) narrows a birthday down, so that stays on the phone. [face, title, line, what the character says] */
  const SENT = [
    ["wave", "Today’s about my friends", "So, what are you doing later?", "I already told everyone you’re coming"],
    ["fist", "Today’s about sharing", "You can have half of my fries", "I’m on your team and I brought snacks"],
    ["wow", "I should make something today", "Dinner counts. Are you hungry?", "I want to see it when it’s done"],
    ["heart", "I have a lot to say today", "Consider yourself warned", "I brought popcorn for this"],
    ["wow", "Money’s on my mind today", "Talk me out of buying something", "I looked at your day and gasped a little"],
    ["wave", "I’m counting coins today", "Every receipt gets a second look", "I kept all of mine, ask me anything"],
    ["fist", "Today wants a lot from me", "Wish me luck with the hard part", "Ready? I’ll count to three"],
    ["wave", "I’m on my best behavior today", "Somebody important may be looking", "I fixed my hood for this"],
    ["wow", "My head is full today", "Ask me about the odd idea", "I had the same one, weird, right?"],
    ["heart", "I need looking after today", "Soup is welcome", "Five more minutes, then soup"]], WOBBLE = ["hush", "My plans may wobble today", "Let’s make it tomorrow", "I’m not coming out until then"];
  const brief = (no, day) => { const a = no - 1, b = day - 1, g = (Math.floor((b % 10) / 2) - Math.floor((a % 10) / 2) + 5) % 5, [face, title, line, says] = Math.abs((a % 12) - (b % 12)) === 6 ? WOBBLE : SENT[g * 2 + (a % 2 === b % 2 ? 0 : 1)]; return { face, title, line, says }; };
  return { parts, brief };
})();
