/* 題庫：改題目只要改這裡。lv 1＝所有人，2＝義理／仁德，3＝智勇／小班長／講師 */
const API = "https://script.google.com/macros/s/AKfycbzGjzZ_O1D9t1u0iq7P0hhJax7ufI27uA9o96dDS_AbTleV6UkIEjq2eRfKKOn4DfdebA/exec";
const THEMES = [
  ["a", "道場日常", "Life at the temple"],
  ["b", "取捨", "Making choices"],
  ["c", "人", "People"],
  ["d", "仙佛", "The divine"]
];
const DECK = [
  { id: "a1", lv: 1, zh: "佛堂的課程，對你有什麼幫助？", en: "How have the classes at the temple helped you?" },
  { id: "a2", lv: 1, zh: "道場這麼好，為什麼很多人還不知道？", en: "If the Tao community is so good, why don't more people know about it?" },
  { id: "a3", lv: 1, zh: "朋友問你「心好就好，為什麼要吃素？」，你會怎麼說？", en: "A friend asks, \"If my heart is good, why be vegetarian?\" What would you say?" },
  { id: "a4", lv: 1, zh: "為什麼佛堂裡的大家都慈眉善目的？", en: "Why does everyone at the temple look so kind?" },
  { id: "c1", lv: 1, zh: "人性本善，還是本惡？", en: "Are people born good, or born bad?" },
  { id: "d1", lv: 1, zh: "真的有天堂與地獄嗎？", en: "Do heaven and hell really exist?" },
  { id: "d2", lv: 1, zh: "為什麼有人能夠這麼相信一個宗教？", en: "How can someone believe in a religion so deeply?" },

  { id: "a5", lv: 2, zh: "既然勸人為善，為什麼佛堂要一直上課，不多去做公益、救災？", en: "If the Tao teaches us to do good, why keep taking classes instead of doing more charity or disaster relief?" },
  { id: "a6", lv: 2, zh: "為什麼道場總是要人發愿？", en: "Why does the Tao community keep asking people to make vows?" },
  { id: "a7", lv: 2, zh: "我會自我覺察，工作家庭也順利，還需要來佛堂嗎？", en: "I'm self-aware, and work and family are going fine. Do I still need to come to the temple?" },
  { id: "b1", lv: 2, zh: "辦活動出錢又出力，為什麼大家還是願意？", en: "Running events takes money and effort. Why are people still willing to help?" },
  { id: "c2", lv: 2, zh: "家人對道場有刻板印象，你會怎麼開口？", en: "Your family has stereotypes about the Tao community. How would you bring it up?" },
  { id: "c3", lv: 2, zh: "求了道、也懂善言善行，為什麼有時還是會對家人說話帶刺？", en: "We've received the Tao and know about kind words. Why do we still sometimes speak sharply to family?" },
  { id: "d3", lv: 2, zh: "仙佛怎麼知道每個人在想什麼？", en: "How do the Buddhas and Immortals know what everyone is thinking?" },

  { id: "b2", lv: 3, zh: "工作、家人和佛堂，時間不夠時怎麼取捨？", en: "Work, family and the temple: how do you choose when there isn't enough time?" },
  { id: "b3", lv: 3, zh: "沒辦法常來佛堂，是不是道心不夠？", en: "If I can't come often, does it mean my heart for the Tao isn't strong enough?" },
  { id: "b4", lv: 3, zh: "課都有上，但行功了愿做得少，以後會不會被一筆一筆清算？", en: "I attend the classes but do little service. Will I be held to account for it one day?" },
  { id: "b5", lv: 3, zh: "什麼都答應，會不會變成濫好人？該怎麼選擇？", en: "If I say yes to everything, will people take me for granted? How should I choose?" },
  { id: "c4", lv: 3, zh: "都在修道了，為什麼還是會有摩擦和小團體？", en: "We're all cultivating the Tao, so why are there still conflicts and cliques?" },
  { id: "c5", lv: 3, zh: "合作的夥伴不積極，讓你很想生氣，怎麼辦？", en: "Your teammate isn't pulling their weight and you want to get angry. What do you do?" },
  { id: "d4", lv: 3, zh: "感受不到仙佛在身邊，要怎麼相信？", en: "If you can't feel the Buddhas and Immortals near you, how do you believe?" },
  { id: "d5", lv: 3, zh: "假如有一天仙佛不再臨壇，要怎麼堅持下去？", en: "If one day the Buddhas and Immortals no longer came to speak to us, how would you keep going?" }
];
const post = body => fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
