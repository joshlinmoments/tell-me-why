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

/* 課前問題的英文（投影用），對應 hash(原文) */
const Q_EN = {
  "wkw4413v15ij": "Why does everyone at the temple look so kind?",
  "16q5y2ufoqdoq": "If I can't come regularly, will people say my heart for the Tao isn't strong enough?",
  "hfj9qk1ady7u0": "What if I don't want to join in because of one person I really can't stand, and they keep provoking me even when I ignore them?",
  "1v7j09s53dzhi": "What does it really mean to \"give up on the Tao\"? If someone stops coming to the temple but still believes in the Buddhas and Immortals, does that count?",
  "3v6wt19fygxj": "The repentance text ends with \"a thousand kowtows\", but we only do five hundred. How should we understand that?",
  "aq43o0smkvuw": "Why is Fa Lü Zhu called by that title?",
  "1uyrexm1ssherq": "Why can't I move up to the next class without taking the vegetarian vow? Why do some classes require it?",
  "1k1vmjnjogmi5": "I come to the temple to help all beings, but then I have no time for my family, and they are beings too. How can I care for both?",
  "up9h111i67805": "How do I choose between temple work and my own life? If I say yes to everything, people may take me for granted, yet it's also a chance to grow.",
  "12asv8u1adxmri": "There are so many events, and sometimes we even pay to take part. Why are people still willing to give both money and effort?",
  "9jbcls1e67ve2": "Which comes first, work or the temple? If I can't support myself, should I still keep going?",
  "x0re95yw4ohf": "How can someone believe in a religion so deeply?",
  "k2gpfg9rbbq": "Are people born good, or born bad?",
  "g6w1gm1j78su4": "Why do the Three Treasures and kowtowing make us clearer? We're told we bow to our own Buddha nature, but I don't feel much. What does it mean to see one's true nature?",
  "glu1iz14d5n71": "When the Buddhas and Immortals come to speak, it feels unreal because I can't sense them beside me. Only when I saw the Sancai's hand gestures did I truly believe.",
  "vbxlvmohr6f8": "Why be vegetarian? Why take the vegetarian vow? How do I explain it to others?",
  "1h3g2re1w103ia": "I attend all the classes but do little service. When I return to Heaven, will I be held to account for it? It's not that I don't want to; I can only do so much.",
  "qls2j51spns0r": "How do the Buddhas and Immortals know what everyone is thinking?",
  "d9k4jcullv1k": "If one day the Buddhas and Immortals no longer came to speak to us, how would we keep going?",
  "1gnbfqs1rthuas": "My family is stuck in their ways and won't let go of old things. I want to help but don't know how.",
  "1662sl4vj1q82": "We've received the Tao and know about kind words and deeds. Why do some of us still speak sharply and act selfishly toward family?",
  "1cbo47d18wava5": "Why is there still selfishness, gossip and cliques among people who have been here so long? Shouldn't we be of one heart? Is there any way to have less of it?",
  "4iv3p7yjw0ld": "What do I do when I want to get angry at a teammate, or when the person I work with isn't pulling their weight?",
  "zih3a39ux7ih": "Why do we keep taking classes? If the Tao teaches us to do good, why not do more charity and disaster relief?",
  "di7cbc2v1x8c": "There are so many classes at the temple. How do they actually help me?",
  "1stkxro1af8xcc": "If the Tao community is so good, why don't more people know about it?",
  "l6telgkxlikg": "What does I-Kuan Tao worship? How is it different from Confucianism, Buddhism and Taoism?",
  "8hhaax157n4id": "I love learning, I'm self-aware, and work and family are going fine. Do I still need to come to the temple?",
  "1woyvlc7f4yn2": "Do heaven and hell really exist?",
  "1efqfme1cijr5e": "If my heart is good, do I really have to be vegetarian?",
  "1tiquhc8ql0l": "Why does the Tao community keep asking people to make vows?",
  "hapcs16hn5rg": "My family has stereotypes about the Tao community. How do I bring it up?"
};
const NAME_EN = { "道氣": "The spirit of the Tao", "道心": "A heart for the Tao", "相信/堅持": "Belief and perseverance", "道心道志": "Heart and resolve for the Tao", "道學": "Teachings of the Tao", "進階": "Moving forward", "聖凡": "Temple and daily life", "相信": "Belief", "本性": "Human nature", "感受": "What we feel", "吃素": "Being vegetarian", "功德": "Merit", "仙佛": "Buddhas and Immortals", "人事": "People and relationships", "上課": "Taking classes" };
/* 問卷原始問題 → 問題卡（牌堆整理頁和投影畫面共用） */
const hash = s => { let a = 2166136261, b = 5381; for (const c of s) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 16777619); b = Math.imul(b, 33) ^ n; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
// 顯示時的文字修改（試算表裡的原文不變）
const shown_ = t => t.replace("對賢德的夥伴", "對夥伴");
function readCards(d) {
  const m = new Map(), tail = s => s.replace(/\s+/g, "").slice(-40);
  const rows = [...d.items].reverse();
  for (const i of rows) {
    const t = i.t.trim(), id = hash(t);
    // 同一個人在兩關寫了同一題，只留一張
    if (i.src === "問點傳師" && tail(t).length === 40 && rows.some(x => x !== i && x.src !== i.src && x.nick === i.nick && tail(x.t) === tail(t))) continue;
    const who = i.nick + (i.rank ? "・" + i.rank : "");
    if (m.has(id)) m.get(id).who += "、" + who; else m.set(id, { id, t: shown_(t), who });
  }
  [...d.cards].sort((a, b) => b.yes / (b.yes + b.no || 1) - a.yes / (a.yes + a.no || 1)).forEach(c => m.set(hash(c.q), { id: hash(c.q), t: c.q, who: `滑卡・${c.yes + c.no} 人中有 ${c.yes} 人也想問` }));
  return m;
}
