/* 題庫：和投影上牌堆裡的問題一字不差，card 是牌堆裡那張卡的編號，英文用下面的 Q_EN。lv 1＝所有人，2＝義理／仁德（也會抽到 1），3＝智勇／小班長／講師 */
const API = "https://script.google.com/macros/s/AKfycbzGjzZ_O1D9t1u0iq7P0hhJax7ufI27uA9o96dDS_AbTleV6UkIEjq2eRfKKOn4DfdebA/exec";
const THEMES = [
  ["1", "本性", "Human nature"],
  ["2", "相信/堅持", "Belief and perseverance"],
  ["3", "感受", "What we feel"],
  ["4", "道心道志", "Heart and resolve for the Tao"],
  ["5", "聖凡", "Temple and daily life"],
  ["6", "人事", "People and relationships"],
  ["7", "吃素", "Being vegetarian"],
  ["8", "仙佛", "Buddhas and Immortals"]
];
const DECK = [
  { id: "1a", card: "k2gpfg9rbbq", lv: 1, zh: "人性本善還是本惡" },
  { id: "2a", card: "d9k4jcullv1k", lv: 3, zh: "仙佛臨壇\n假如有一天仙佛不來了 要如何繼續堅持下去" },
  { id: "2b", card: "x0re95yw4ohf", lv: 1, zh: "為何能夠如此相信某個宗教？" },
  { id: "3a", card: "glu1iz14d5n71", lv: 3, zh: "每次仙佛臨壇的時候，都會覺得很像假的，因為沒有感受到仙佛在身邊的感覺，但這卻又是真真實實假不了的，直到看到三才比著仙佛的手勢，才真真切切相信" },
  { id: "3b", card: "g6w1gm1j78su4", lv: 2, zh: "為什麼使用三寶和叩首可以讓自己更清明，常常說都在拜自己的自性佛，但其實沒甚麼感受，只知道前輩這麼說，何謂明心見性?" },
  { id: "3c", card: "wkw4413v15ij", lv: 1, zh: "為什麼大家都慈眉善目的？" },
  { id: "4a", card: "1v7j09s53dzhi", lv: 3, zh: "所謂的\"退志\"到底是什麼？不想去佛堂、忘記三寶、討厭道場、不再出現在佛堂算退志嗎？如果一個人雖然不在佛堂出現，他可能不喜歡佛堂這個地方，也不願意和大家一起上課。但他卻依然相信仙佛，那這算退志嗎？" },
  { id: "4b", card: "1h3g2re1w103ia", lv: 3, zh: "我都有認真來上進階班和班期，但在行功了愿這方面卻做得比較少。\n不知道以後回理天，會不會被一筆一筆清算我的偷懶\n也不是不想做，只是自己能力所及，能做的也有限。" },
  { id: "4c", card: "16q5y2ufoqdoq", lv: 3, zh: "如果我沒辦法一直來，會不會被說道心不夠？" },
  { id: "5a", card: "9jbcls1e67ve2", lv: 3, zh: "工作為重，還是佛堂為重？養不活自己還要堅持嗎？" },
  { id: "5b", card: "up9h111i67805", lv: 3, zh: "要怎麼在道務跟自己的生活中做取捨呢？\n好像來者不拒的人會被當成濫好人，但這些也是一個學習成長的機會，雖然可能會多花時間和精力，要怎麼在這些事情中做選擇呢" },
  { id: "5c", card: "1k1vmjnjogmi5", lv: 3, zh: "既然來佛堂是為了幫助眾生，但我一直都在佛堂，反而沒有時間去照顧到我的家人，他們也是眾生，但我把時間花在其他的眾生身上，反而忽略他們，有什麼好方法可以兼顧兩邊嗎" },
  { id: "5d", card: "12asv8u1adxmri", lv: 1, zh: "這麼多要辦的活動，有時候還要繳錢，為甚麼大家還是願意來幫忙? 出錢又出力?" },
  { id: "6a", card: "1662sl4vj1q82", lv: 2, zh: "明明都求道了，也知道善言善行，但還是會有人說話帶刺、自我中心的對待家人。" },
  { id: "6b", card: "1cbo47d18wava5", lv: 3, zh: "為什麼在道場那麼久，裡面的人還是有很多的自私自利、自滿、懶散、謾罵、看不起、講壞話、小團體之類的事情呢？難道不該大家一起同心嗎？\n（我自己想法是，可能是人還是人，總是會有這些考驗，目的就是要借事煉心的）\n但難道沒有什麼辦法可以減少這種互相攻擊的情況嗎" },
  { id: "6c", card: "1gnbfqs1rthuas", lv: 2, zh: "家人的觀點一直卡住，想協助但沒有方向；舊物捨不得丟棄，偏偏那些是我不要的、已經不建議使用的物品（穿了多年磨平的舊鞋、洗爛泛黃的衣服）。" },
  { id: "6d", card: "hfj9qk1ady7u0", lv: 3, zh: "如果因為一個人真的很不想參與佛堂的事 也不想被講成看人修 因為那人就真的很討厭 我不理他他還一直來嗆我" },
  { id: "6e", card: "4iv3p7yjw0ld", lv: 3, zh: "有時候很想要對夥伴生氣怎麼辦? 或是我們是合作的關係，但對方很不積極。我可以用什麼樣的方法或是態度?" },
  { id: "7a", card: "vbxlvmohr6f8", lv: 1, zh: "為什麼要吃素？為什麼要清口？要怎麼跟別人解釋？" },
  { id: "7b", card: "1uyrexm1ssherq", lv: 2, zh: "為什麼沒有清口進階班上到一定程度就不能升班了，為什麼有些班期一定要清口了才能上" },
  { id: "8a", card: "qls2j51spns0r", lv: 1, zh: "仙佛怎麼知道每個人在想什麼？" },
  { id: "8b", card: "aq43o0smkvuw", lv: 2, zh: "為什麼法律主叫法律主" },
  { id: "8c", card: "3v6wt19fygxj", lv: 3, zh: "懺悔時，懺悔自述的最後是俯伏千叩，可是只有叩五百叩首，那俯伏千叩是只這個叩首嗎？還是怎麼解釋俯伏千叩？" }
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
DECK.forEach(d => { d.en = Q_EN[d.card]; });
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
