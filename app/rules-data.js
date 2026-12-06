// 23 条核心规律完整笔记数据源（网页「规律」栏完整渲染，并同源生成 核心规律笔记/*.md）
// 铁律：所有例句 100% 取自用户本人语料库原话；每句必配紧扣本篇规律主题的一句话短解。
window.RULES_DATA = [
  // ==================== 第一关 · 主语（01 - 04） ====================
  {
    id: "P01",
    stage: "G1",
    short: "形式主语 it",
    file: "主语槽位契约与形式占位机制",
    spine: "主语和宾语位不能空。没人做动作，或内容太长挡路时，先用 it 占位。",
    why: "中文讲天气环境可以无主语（“下雨了”），也可以把一整件事直接摆在句首。英文谓语前必须有词占座，同时嫌长主语或长宾语挡在前面头重脚轻，所以先放一个无实义的 it 占住槽位，把真正笨重的内容挪到句尾。",
    table: {
      headers: ["占位场景", "你的原话", "地道英文"],
      rows: [
        ["环境无施动者", "外面天气在下雨。", "**It**'s raining outside."],
        ["长主语后甩", "下雨睡觉也挺舒服的。", "**It**'s pretty cozy to sleep when **it** rains."],
        ["长宾语后甩", "这样反而会增大我拆解你意思的难度。", "Doing so makes **it** harder for me to unpack what you mean."]
      ],
      summary: "三种情况本质是同一件事：it 在前头占座，没施动者就顶缸，内容太长就往后甩。"
    },
    examples: [
      {
        cn: "我去，外面下雨了。",
        en: "Oh man, **it's** raining outside.",
        note: "天气现象找不到做动作的人，英文不能空着主语位，用 it 顶缸占座。"
      },
      {
        cn: "现在不打雷了吧？",
        en: "**It's** not thundering anymore, is **it**?",
        note: "“打雷”同样是无施动者的自然现象，不能拿 sky 或 weather 当主语，直接用 it。"
      },
      {
        cn: "外面还是太冷了。",
        en: "**It's** still way too cold outside.",
        note: "中文拿地点“外面”起头当话题；英文用 It's too cold 立主干，outside 挪到句尾。"
      },
      {
        cn: "阴天要下雨了。",
        en: "**It's** overcast and looks like **it's** about to rain.",
        note: "阴天、快下雨都是环境状态，主句和从句的主语槽位都靠 it 填满。"
      },
      {
        cn: "下雨睡觉也挺舒服的。",
        en: "**It's** actually really cozy **to sleep in the rain**.",
        note: "真正的主语是“雨天睡觉”，放在句首用 It's really cozy 先亮评价，动作后置。"
      },
      {
        cn: "这样反而会增大我拆解你意思的难度。",
        en: "Doing so actually makes **it** harder **for me to unpack what you mean**.",
        note: "形式宾语：用 it 先占住 makes 后的宾语位好让 harder 立刻出场，长动作甩到句尾。"
      },
      {
        cn: "弄一晚上终于好了。",
        en: "**It** took me all night, but I finally got it working.",
        note: "表达“耗费多少时间精力”时，固定用 It takes / took … 起手占住主语位。"
      },
      {
        cn: "搭不搭无所谓吧。",
        en: "**It** doesn't really matter **whether they match**.",
        note: "真正讨论的事是“搭不搭（whether they match）”，用 It doesn't matter 先占座表态。"
      },
      {
        cn: "我发现用器械比哑铃方便。",
        en: "I find **it** much more convenient **to use machines than dumbbells**.",
        note: "find + it + 形容词 + to do：it 替后面的不定式在句中占住宾语位。"
      },
      {
        cn: "这次更新增加了中文介绍，方便中文用户快速掌握项目。",
        en: "This update adds a Chinese guide, making **it** easier **for Chinese users to grasp the project**.",
        note: "中文动词“方便某人做某事”，英文没有对应及物动词，统一转成 make it easier for sb. to do。"
      }
    ],
    reading: {
      rule: "阅读遇到 take / make / find / consider + it + 形容词，it 不是往前指代名词，而是向后指代真正的 that 或 to do 内容。",
      en: "Many learners take **it** for granted **that memorizing vocabulary alone is enough**.",
      cn: "许多学习者想当然地认为，光背单词就够了。"
    },
    remember: [
      "讲天气、冷暖、时间、距离、花多久：开口第一个词直接说 **It's …** 或 **It takes …**。",
      "遇到中文“方便某人做 / 增大做某事的难度”：直接套 **make it easier / harder (for sb.) to do**。"
    ]
  },

  {
    id: "P02",
    stage: "G1",
    short: "让事情当主语",
    file: "人称视角与无灵主语转换",
    spine: "不必句句拿“我、我们”开头；直接让事情、动作或原因本身当主语，句子立刻精简。",
    why: "中文习惯从“人”的感受说起（“我一看到……就……”“我们在讨论时决定了……”），顺着“人”直译往往要套两层从句。英文里任何事件名词或动名词（doing）都能直接坐上主语位去驱动结果。",
    table: {
      headers: ["主语类型", "你的原话", "地道英文（事当主语）"],
      rows: [
        ["事件名词当主语", "刚开始的这部分讨论，会决定项目未来的发展。", "**These early discussions** will shape where this project goes."],
        ["动作 doing 当主语", "感觉健身让我的皮肤都白亮了。", "**Working out** has made my skin look brighter."],
        ["原因条件当主语", "要是没有标点符号影响我，打字速度绝对上100了。", "**Skipping punctuation** would easily push my typing speed over 100."]
      ],
      summary: "背后只有一条判断标准：谁真正引发了结果，就让谁直接坐主语位。"
    },
    examples: [
      {
        cn: "我们刚开始的这部分讨论，很大概率会决定这个项目未来长久的发展。",
        en: "**These early discussions** will largely shape where this project goes in the long run.",
        note: "不绕成 When we discuss, we will decide…，直接让“早期讨论”做主语驱动动词 shape。"
      },
      {
        cn: "感觉健身让我的皮肤都白亮了。",
        en: "I feel like **working out** has made my skin brighter and clearer.",
        note: "引发变化的原因是“健身”，直接用动名词 working out 作从句主语。"
      },
      {
        cn: "你刚才那么一说都让我惊喜一下。",
        en: "**What you just said** actually gave me a nice surprise.",
        note: "把“你刚才说的话（What you just said）”打包推上主语位，直接驱动 gave me a surprise。"
      },
      {
        cn: "刚才最严重的时候也给我吓一跳。",
        en: "**The worst part just now** really gave me a scare.",
        note: "中文省了主语说“给我吓一跳”，英文让“刚才最凶险那一刻”直接做主语。"
      },
      {
        cn: "比让一个ai一直改效率高多了。",
        en: "**Splitting the work** is way faster than having one AI revise it endlessly.",
        note: "中文省掉主语靠上下文指代做法，英文直接提炼动作做主语立住比较骨架。"
      },
      {
        cn: "临时过来是不是太赶了？",
        en: "Wouldn't **coming over on such short notice** be too rushed?",
        note: "不造 if you come over 从句，直接拿动名词短语 coming over… 当主语。"
      },
      {
        cn: "本来还在生气，看到照片就严肃不起来了。",
        en: "I was still mad at first, but **seeing that photo** cracked me up.",
        note: "后半句改用动名词 seeing that photo 作主语驱动“逗笑我（cracked me up）”，比 when I saw 更地道。"
      },
      {
        cn: "现在只要长时间戴耳机，就觉得耳朵里面湿湿的。",
        en: "**Wearing earbuds for too long** always leaves my ears feeling damp.",
        note: "把“只要长时间戴耳机”这个条件直接压成动名词主语 Wearing earbuds for too long。"
      },
      {
        cn: "这样非常贴近生活，而且出自我们的口，印象也深刻。",
        en: "**Using our own everyday words** feels super relatable and makes the examples stick.",
        note: "拿做法本身当主语，一连串驱动 feels relatable 和 makes…stick 两个结果。"
      },
      {
        cn: "要是没有标点符号影响我，分均打字速度绝对上100了。",
        en: "Without **punctuation slowing me down**, my typing speed would easily top 100 WPM.",
        note: "主句直接拿 my typing speed 做主语配动词 top（突破），干脆利落。"
      }
    ],
    reading: {
      rule: "阅读遇到“无生命名词 + 动作动词（force / allow / prevent / see）+ 人”，顺着译成“因为……，某人……”。",
      en: "**Years of relying on guesswork** prevented him from noticing how strict English syntax is.",
      cn: "因为多年来习惯靠猜，他一直没注意到英文句法有多严密。"
    },
    remember: [
      "想说“因为做了某事，让我……”时，直接拿 **`Doing sth.`** 当主语开口。",
      "常用因果驱动词：`shape`（决定走向）、`leave sb. adj.`（让某人处于某状态）、`keep sb. from`（阻碍）。"
    ]
  },

  {
    id: "P03",
    stage: "G1",
    short: "去掉话题外壳",
    file: "话题评论结构与主谓锁定",
    spine: "中文常先抛话题框再评论；转英文要先剥掉外壳，直接锁定真正配得上谓语的主语。",
    why: "中文是“话题优先”语言，想到什么先摆在句首（“我这座位我找了半天”“这家店挺精致”“出现一种尴尬就是……”）。英文是“主语优先”语言，句首名词如果不能直接执行后面的谓语动词，就会造成双主语或双谓语病句。",
    table: {
      headers: ["中文话题起手", "怎么剥壳重构", "地道英文"],
      rows: [
        ["**出现一种尴尬就是**，认识词组不成句", "删掉外壳，人直接作主语", "**I** often know the words yet can't form a sentence."],
        ["**我这座位**我找了半天没看到", "话题挪回宾语位，只留真主语 I", "**I** looked all over **for my seat** and couldn't spot it."],
        ["**这么火爆吗**这家店？", "倒装话题归位成正常主语", "Is **this place** really that popular?"]
      ],
      summary: "核心动作只有一个：别管中文开头先提了谁，找出真正能发出动作的那个主语。"
    },
    examples: [
      {
        cn: "我常常会出现一种尴尬就是，我明明知道相应英文单词的意思，但是无法组成一句话。",
        en: "**I** often find myself knowing all the words, yet unable to weave them into a sentence.",
        note: "剥掉“会出现一种尴尬就是”这层中文话题外壳，直接拿 I 作主语，避免 appear…is 双谓语撞车。"
      },
      {
        cn: "我这座位我找了半天没看到。",
        en: "**I** looked all over **for my seat** and still couldn't spot it.",
        note: "中文句首连摆“我这座位”和“我”两个名词；英文只留施动者 I 当主语，my seat 归位做宾语。"
      },
      {
        cn: "就最后这个软件给我下载得头疼。",
        en: "**Downloading this last piece of software** gave me a massive headache.",
        note: "中文先抛话题“最后这个软件”；英文锁定真正引发头疼的动作 Downloading… 作主语。"
      },
      {
        cn: "这个汽车工程学我网上都搜不到课程。",
        en: "**I** can't even find any courses online **for Automotive Engineering**.",
        note: "中文把受事话题“汽车工程学”顶在最前；英文由真主语 I 起手，科目用 for 挂到句尾。"
      },
      {
        cn: "这天气躺床上挺舒服的。",
        en: "It's so cozy lying in bed **in weather like this**.",
        note: "“这天气”在中文里像主语，实际只是环境背景；英文变成介词短语 in weather like this 放句尾。"
      },
      {
        cn: "这么火爆吗这家店？",
        en: "Is **this place** really that popular?",
        note: "中文口语常先甩评价再补话题“这家店”；英文疑问句必须先把主语 this place 归位。"
      },
      {
        cn: "这两天我感觉我的皮肤光光滑滑的。",
        en: "**My skin** has felt super smooth **the past couple of days**.",
        note: "剥掉开头的“这两天我感觉”层层铺垫，直接拿核心对象 My skin 做主语配系动词 felt。"
      },
      {
        cn: "现在命名问题解决了，我们重点来探讨一下内容方面。",
        en: "Now that we've sorted out the name, let's focus on **the content**.",
        note: "删掉中文话题后缀词“方面”，直接用 the content 作宾语，干净利落。"
      },
      {
        cn: "重点给我搜索三个方面的工具：AI方面的，科研方面的，实用工具方面的。",
        en: "Focus on finding tools **for AI, research, and everyday productivity**.",
        note: "中文连用四个“方面”框定范围；英文全部剥掉，直接用介词 for 接核心领域词。"
      },
      {
        cn: "这个字数挺多的，我看看它智不智能。",
        en: "**This text** is pretty long — let me see how smart the model handles it.",
        note: "“这个字数挺多的”话题套主谓（这个→字数→多），英文直接压成单主谓 This text is pretty long。"
      }
    ],
    reading: {
      rule: "英文若想提前抛出话题，必须显式加上 When it comes to … 或 As for … 隔离，绝不会直接硬接主句。",
      en: "**When it comes to** daily expression, sentence structure matters far more than rare words.",
      cn: "说到日常表达，句子结构远比生僻词重要。"
    },
    remember: [
      "开口前主动砍掉中文里的“关于……”“……方面”“出现一种情况是……”。",
      "如果句首名词并不是做动作的人，把它挪回动词或介词后面去。"
    ]
  },

  {
    id: "P04",
    stage: "G1",
    short: "补全省掉的主语",
    file: "隐身主语补全与语态视角切换",
    spine: "中文连续分句常隐去主语或暗含被动；英文每个带时态的分句都必须把主语补齐。",
    why: "中文靠上下文默契，主语能省就省（“睡不够眼睛就肿”“不够用可以降档”），或在逗号后直接接“就是因为……”，或不说“被”字暗含受事（“已经安装好了”）。英文每个有限从句都要求主语显式在场。",
    table: {
      headers: ["中文省略类型", "你的原话", "怎么补齐主语"],
      rows: [
        ["省略泛指人称", "睡不够眼睛就是肿的。", "补泛指 **you**：If **you** don't get enough sleep, **your** eyes get puffy."],
        ["逗号裸接“是因为”", "而是因为根本没放票。", "补指代主语 **It's**：**It's** because **they** never released the tickets."],
        ["不说“被”的受事句", "我的软件已经做好了。", "转被动或完成态：My app **is all built** / **I've finished** building it."]
      ],
      summary: "中文没主语的地方，转英文只有三招：补泛指 you/they、补形式词 it/that、或切被动状态。"
    },
    examples: [
      {
        cn: "很多时候中文说多了，不知道怎么转化成英语表达，就是因为底层的这套转化规则根本不互通。",
        en: "Often, when **you** speak Chinese all the time, **you** get stuck switching to English — simply because the underlying rules don't align.",
        note: "中文连省两处“人”，第三句直接接“就是因为”；英文补齐两个泛指 you，并去掉违法的 is because。"
      },
      {
        cn: "睡不够眼睛就是肿的。",
        en: "When **you** don't get enough sleep, **your** eyes get puffy.",
        note: "讲普遍生活经验中文完全无主语；英文前半句补泛指主语 you，后半句补所属格 your。"
      },
      {
        cn: "只要保证睡眠时长就不算失眠。",
        en: "As long as **you** get enough hours of sleep, **it** doesn't count as insomnia.",
        note: "前半句补泛指施动者 you，后半句补指代这种现象的主语 it，两个分句主语各司其职。"
      },
      {
        cn: "不够用可以降到轻度。",
        en: "If **your quota** runs low, **you** can dial it down to light mode.",
        note: "短短八个汉字隐去了两个不同主语（额度不够用 → 你可以调低），英文必须分别显式补出。"
      },
      {
        cn: "用的久的话，我先吃个饭再过去。",
        en: "If **it's** going to take a while, **I'll** grab a bite first before heading over.",
        note: "前半句“用的久”省了主语“这件事”，英文必须补上 it's going to take a while。"
      },
      {
        cn: "不是因为被抢完了，而是因为根本没放票。",
        en: "**It's** not that **they** sold out — **they** never released the tickets in the first place.",
        note: "中文既省了主语又直上“是因为”；英文用 It's not that… 立主干，用泛指官方的 they 补齐放票方。"
      },
      {
        cn: "只要ip不跳变就没关系。",
        en: "As long as **your IP** doesn't jump around, **it's** totally fine.",
        note: "后半句“就没关系”中文无主语，英文主句不能裸写 is fine，必须补 it's fine 或 you're fine。"
      },
      {
        cn: "刚点就做好了。",
        en: "**I** barely placed the order and **it was** already ready.",
        note: "前半是“我点单”，后半暗换主语成“餐做好了”；英文必须把 I 和 it 两边的主语都亮出来。"
      },
      {
        cn: "这个卖得真好。",
        en: "This one **sells** really well.",
        note: "中文受事放句首不说“被卖”；描述商品自身好卖、耐洗等属性时，英文用主动形式表被动含义（中动语态）。"
      },
      {
        cn: "不知道为啥有时候光线就这样。",
        en: "**I** have no idea why the lighting gets like this sometimes.",
        note: "中文口语常省掉句首第一人称“我”（“不知道…”“感觉…”）；英文陈述句必须把 I 补回句首。"
      }
    ],
    reading: {
      rule: "英文用泛指的 you、we 或 they（指代官方/店家）填补主语槽位时，读成中文不必死译“你/他们”，顺着译成中文无主句最地道。",
      en: "Once **you** spot the finite verb, the rest of the sentence falls into place.",
      cn: "一旦找准有限谓语动词，整句话的脉络就清楚了。"
    },
    remember: [
      "讲普遍经验中文没主语时，英文张嘴先拿泛指的 **`you`** 起头最省力。",
      "绝不在逗号后裸写 **`, is because …`**，删掉 `is` 直接接 `because`，或另起一句说 **`That's because …`**。"
    ]
  },

  // ==================== 第二关 · 骨架与语序（05 - 10） ====================
  {
    id: "P05",
    stage: "G2",
    short: "只留一个谓语",
    file: "单核谓语铁律与多动词降级术",
    spine: "一个简单句只留一个带时态的谓语动词，其余动作全部降级成 to do、-ing 或介词短语。",
    why: "中文动词没有变形，三四个动作按时间顺序排成一串（连动流水句）完全合法。英文靠唯一的谓语动词锁定全句时态；如果一句话里没有连词却出现两个原形动词，句子结构立刻崩溃。",
    table: {
      headers: ["次要动作关系", "你的原话", "英文降级方式（粗体为唯一谓语）"],
      rows: [
        ["表目的（去干嘛）", "我的手柄没电了，去超市**买**个电池。", "I'm **heading** to the store **to grab** a battery."],
        ["表伴随或自然结果", "对比总结差异，**帮助**我学好英语。", "I **want** to compare them, **helping** me learn better."],
        ["次要动作转介词", "待会**出去**看看梯子速度。", "I'll **step out** later **to check** the VPN speed."]
      ],
      summary: "遇到一串中文动词时只有两步：一选核心动词当唯一谓语，二把其余动词全部卸掉时态。"
    },
    examples: [
      {
        cn: "我想用来重点对比学习归纳总结中英文的语言表达差异，帮助我更好的学习英语。",
        en: "I **want** to use this project to compare and sum up how Chinese and English differ, **helping** me learn English better.",
        note: "原句叠了九个动词词素；英文只留 want 作唯一谓语，后续目的加 to，句尾结果降级为 helping。"
      },
      {
        cn: "我的手柄电池没电，现在去超市买个电池。",
        en: "My controller battery **is** dead, so I'**m heading** to the store **to grab** a new one.",
        note: "后半句“去超市”与“买电池”不能连写 go buy；留 am heading 作谓语，“买”加 to 降级表目的。"
      },
      {
        cn: "下午三点上课，我打算先去吃点东西。",
        en: "Class **starts** at 3 p.m., so I **plan** to go grab a bite first.",
        note: "两个分句用 so 连接，各自只留一个带时态的谓语（starts 与 plan），其余动作由 to 连接。"
      },
      {
        cn: "你打开截图发我看看。",
        en: "**Open** it, **take** a screenshot, and **send** it over **for me to see**.",
        note: "中文四个动词挤在一起；英文前三个平级动作用逗号+and 合法并列，末尾“看看”降级为 for me to see。"
      },
      {
        cn: "刚才忙着回你消息一直在外面站着。",
        en: "I **was standing** outside the whole time, busy **replying** to your messages.",
        note: "“站着”和“回消息”同时发生：选 was standing 立为唯一谓语，“回消息”降级为 -ing 伴随状态。"
      },
      {
        cn: "我直接去接你就不用坐公交了。",
        en: "I'**ll** just **pick** you up **so** you **don't have to** take the bus.",
        note: "中文无连词一气呵成；英文两个带时态动作之间必须用连词 so 隔开，不能直接粘连。"
      },
      {
        cn: "去超市买杯酒去。",
        en: "I'**m heading** to the store **to grab** a drink.",
        note: "中文头尾两个“去”加中间一个“买”；英文只留 am heading 立主干，“买”变 to grab。"
      },
      {
        cn: "找个时间去医院看看。",
        en: "You **should find** some time **to go get** it checked out.",
        note: "只留情态谓语 should find，后面的“去看看”整体降级成不定式 to go get it checked。"
      },
      {
        cn: "把后台调出来看看。",
        en: "**Pull** up the backend **to take** a look.",
        note: "祈使句留第一个动作 Pull up 作主干谓语，后面的“看看”表目的降级成 to take a look。"
      },
      {
        cn: "反而为了迁就我失去了平衡，失去了你自己原来的想法。",
        en: "**Don't lose** your balance or your original ideas just **to accommodate** me.",
        note: "中文先说“迁就”再说“失去”；英文锁定核心结果 Don't lose 作唯一谓语，“为了迁就”降级成 to accommodate 放句尾。"
      }
    ],
    reading: {
      rule: "阅读长难句时，先把所有 to do、-ing、介词短语和无助动词的 -ed 全部跳过，剩下的那个词就是全句唯一主干谓语。",
      en: "*Trained to memorize isolated word lists*, many students **struggle** *to form complete sentences*.",
      cn: "由于被训练去背孤立的单词表，许多学生很难组出完整的句子。（唯一谓语只有 struggle。）"
    },
    remember: [
      "嘴里同时涌出好几个动词时，先停半秒挑出**唯一一个核心谓语**。",
      "剩下的动词：表目的加 **`to`**，同时发生或自然结果变 **`-ing`**，多个先后动作用 **`and`** 连接。"
    ]
  },

  {
    id: "P06",
    stage: "G2",
    short: "修饰语放后面",
    file: "核心前置与修饰语后置悬挂",
    spine: "先说核心名词，超过两个词的修饰语一律排到它后面。",
    why: "中文不管修饰语有多长，都用一个个“的”字打包压在核心名词前面，听到最后才知道说的是什么。英文要求核心靶心先出场，把长修饰语像挂车厢一样排在它右边，语序与中文正好 180 度相反。",
    table: {
      headers: ["后置挂接方式", "你的原话（核心词在最后）", "地道英文（核心词在最前）"],
      rows: [
        ["挂从句（常省 that）", "我对你所有对话内说**的话**", "**everything** I say to you in our chats"],
        ["挂过去分词", "隐藏在一篇文档背后**的逻辑主线**", "**the logical spine** hidden behind a document"],
        ["挂介词短语", "生活超市买**的洗面奶**", "**the facial cleanser** from the campus market"]
      ],
      summary: "所有长“……的 X”短语转英文只有一招：先抓末尾的 X 说出口，再从右往左把修饰挂上去。"
    },
    examples: [
      {
        cn: "我对你所有对话内说的话都是一份非常丰富的材料。",
        en: "**Everything** *I say to you across all our chats* is rich raw material.",
        note: "中文第 11 个字才出现的靶心词“话”，英文第一个词就扔出来（Everything），三层修饰依次往右挂。"
      },
      {
        cn: "更为重要的是隐藏在一篇文档背后的逻辑主线。",
        en: "What matters far more is **the logical spine** *hidden behind a document*.",
        note: "先亮出核心名词 the logical spine，再把“隐藏在文档背后的”变成过去分词短语挂在右边。"
      },
      {
        cn: "创造一些没有人做过的东西。",
        en: "Build **something** *no one has ever built before*.",
        note: "先说靶心词 something，“没有人做过的”变成定语从句挂到后面。"
      },
      {
        cn: "一条足够贯穿全文、足够简明扼要的清晰的逻辑主线。",
        en: "**a clear, concise logical spine** *strong enough to run through the entire text*.",
        note: "短形容词（clear, concise）留前面，带动作程度的长修饰“足够贯穿全文的”必须甩到核心词后面。"
      },
      {
        cn: "我发现我在那个生活超市买的洗面奶真有用。",
        en: "**The facial cleanser** *I bought at that grocery store* actually works wonders.",
        note: "严禁顺着说 I at that store bought cleanser；先抓“洗面奶”放最前，再紧跟 I bought at… 修饰它。"
      },
      {
        cn: "闲鱼上买了个二手的人体工学椅。",
        en: "I bought **a secondhand ergonomic chair** *on Xianyu*.",
        note: "中文把购买渠道“闲鱼上”压在前面；英文先说完“二手人体工学椅”，渠道介词 on Xianyu 挂末尾。"
      },
      {
        cn: "需要先去一个叫github的网站上。",
        en: "You need to go to **a website** *called GitHub* first.",
        note: "“一个叫 GitHub 的［网站］”：先说 a website，后面紧贴过去分词 called GitHub。"
      },
      {
        cn: "所以wos搜到的文献有的能下载，有的不能。",
        en: "So some of **the papers** *found on Web of Science* can be downloaded, while others can't.",
        note: "“WOS 搜到的［文献］”：核心词 the papers 先行，found on Web of Science 后挂。"
      },
      {
        cn: "那就是我说的那个。",
        en: "That's **the exact one** *I was talking about*.",
        note: "“我说的［那个］”：先立住代词靶心 the one，再往后挂 I was talking about。"
      },
      {
        cn: "等我买的防滑贴到了，给你的也贴上。",
        en: "Once **the grip tape** *I ordered* arrives, I'll put some on yours too.",
        note: "“我买的［防滑贴］”：先说 the grip tape，后面紧跟接触从句 I ordered。"
      }
    ],
    reading: {
      rule: "阅读遇到一连串后置的 of / in / that / -ed 修饰链，切忌倒着往回硬翻成一句超长中文，顺着从左往右断开理解。",
      en: "Many speakers lack **practice** / *in fitting loose thoughts* / *into frameworks* / *that demand clear hierarchy*.",
      cn: "许多人缺少练习 —— 把松散想法装进去的练习 —— 装进框架里的练习 —— 那种要求清晰层级的框架。"
    },
    remember: [
      "脑子里一出现“［好几个字］的 X”，**刹住别翻前面，直接跳到后面先说 X**。",
      "说完 X 后，看修饰内容顺手挂上 **`(that) 从句`**、**`doing / done`** 或 **`介词短语`**。"
    ]
  },

  {
    id: "P07",
    stage: "G2",
    short: "结论先说",
    file: "主干先行与状语挂尾",
    spine: "开口先砸主句核心结论，把原因、条件、时间和目的顺手挂在后面。",
    why: "中文习惯“铺垫在前、结论在后”（先说因为什么、如果怎样、昨天在哪，最后才亮出结果）。照这个顺序说英文，大脑一边算从句时态一边还得记着主句没说，极易半路卡壳。先把主句结论说出来，语法树前三秒就稳了。",
    table: {
      headers: ["状语类型", "你的原话（铺垫或混排）", "地道英文（主句结论先行）"],
      rows: [
        ["原因挂尾", "因为这里的午饭很贵，（所以不在这吃。）", "**I skip lunch here** *because it's way too pricey*."],
        ["条件挂尾", "如果你严格按照我的要求来，我们只会陷入死胡同。", "**We'll only hit a dead end** *if you strictly stick to what I ask*."],
        ["时间条件挂尾", "以后第二天有课的话就不健身了。", "**I'm skipping the gym** *whenever I have class the next day*."]
      ],
      summary: "把“先交代背景再说结果”倒过来变成“先给结论再打补丁”，口语算力负担直接减半。"
    },
    examples: [
      {
        cn: "我需要你来帮我拓宽思路，因为我并没有一个明确的计划或目标。",
        en: "**I need you to help me broaden my thinking**, *because I don't have a clear plan or goal yet*.",
        note: "这句原话正好符合英文最顺畅的顺序：前六个词立稳核心诉求，后面从容接 because 解释原因。"
      },
      {
        cn: "如果你严格按照我的要求来的话，我们只会陷入一个死胡同。",
        en: "**We'll only hit a dead end** *if you strictly stick to what I ask*.",
        note: "把中文放在后半句的核心警告提到最前面先砸出来，if 条件从句轻松挂在句尾。"
      },
      {
        cn: "以后第二天有课的话就不健身了。",
        en: "**I won't work out anymore** *if I have class the next morning*.",
        note: "不必先凑“以后第二天有课的话”，先说决定 I won't work out，再接条件 if…，零卡壳。"
      },
      {
        cn: "如果那个期刊有特别多你需要的文献，就可以在淘宝上专门买那个期刊的。",
        en: "**You can just buy access to that specific journal on Taobao** *if it has tons of papers you need*.",
        note: "中文长条件压在前面长达 16 个字；英文先把解决方案说完，再接 if 说明前提。"
      },
      {
        cn: "要是不讨厌以后就用这个了。",
        en: "**We'll stick with this one from now on** *if you don't mind it*.",
        note: "先亮决定 We'll stick with this one，再挂条件尾巴 if you don't mind it。"
      },
      {
        cn: "昨天在电脑跟前坐一整天。",
        en: "**I sat in front of my computer** *all day yesterday*.",
        note: "中文把时间“昨天”和地点“在电脑前”全塞在动词“坐”前面；英文先说动作 I sat，地点、时间依次挂句尾。"
      },
      {
        cn: "如果是一般的任务，用哪个都一样。",
        en: "**Either one works the same** *for routine tasks*.",
        note: "先给核心判断 Either one works the same，适用范围 for routine tasks 放末尾。"
      },
      {
        cn: "你的如果可以通过验证的话，就用你的账号开通吧。",
        en: "**Let's activate it with your account** *if yours passes verification*.",
        note: "先说行动建议 Let's activate it with your account，条件 if… 自然收尾。"
      },
      {
        cn: "创造一些没有人做过的东西，哪怕没有什么意义。",
        en: "**Let's build something no one has ever made before**, *even if it turns out to mean nothing*.",
        note: "核心号召在最前，让步条件 even if 挂在最后，语气果断有力。"
      },
      {
        cn: "因为某个ai自己的思路是确定的，你让它自己查，查不出来大问题。",
        en: "**An AI can rarely spot major flaws in its own work**, *since its line of thinking is already set*.",
        note: "把最后的核心结论提到句首立为主干，前面的“因为思路确定”用 since 挂到句尾水到渠成。"
      }
    ],
    reading: {
      rule: "英文只有在刻意对比上文或强调前提时才把状语从句放句首；读常规句子直接抓前半句主干就能拿走核心意思。",
      en: "**The deployment failed on the first push** *because GitHub Pages hadn't been enabled in settings yet*.",
      cn: "首次推送时部署失败了 —— 因为当时设置里还没开启 GitHub Pages。"
    },
    remember: [
      "嘴边刚想说“因为……”“如果……”“昨天在……”时，**先咽回去，先把后面的结果拿到第一句说**。",
      "句尾多个状语的自然顺序：**地点在前，时间在后**（如 `at my desk all day yesterday`）。"
    ]
  },

  {
    id: "P08",
    stage: "G2",
    short: "补全宾语",
    file: "及物边界与强制宾语补全",
    spine: "中文只要意思懂就能省掉“它、它们”；英文及物动词后必须把宾语填满。",
    why: "中文是高语境语言，上文提过的东西，下文做动作时一律省略（“认识单词却无法组成一句话［省了它们］”“太难了我真退了［省了它］”）。英文动词有严格的及物边界：及物动词后缺了 it / them 直接语法违法；不及物动词带宾语则必须加介词。",
    table: {
      headers: ["及物边界类型", "你的原话", "地道英文（注意补出的宾语/介词）"],
      rows: [
        ["补复数代词 them", "认识单词，但无法组成一句话。", "I know the words, yet can't weave **them** into a sentence."],
        ["补单数代词 it", "太难了我真退了。", "It's way too hard — I'm dropping **it**."],
        ["不及物动词必挂介词", "我这座位我找了半天。", "I looked **for** my seat for ages."]
      ],
      summary: "说完英文动作动词准备停顿前，必须下意识自问半秒：漏没漏掉 it、them 或固定介词？"
    },
    examples: [
      {
        cn: "我明明知道相应英文单词的意思，但是我无法有机的组成一句话。",
        en: "Even though I know what the words mean, I can't weave **them** together into a sentence.",
        note: "中文“组成一句话”自然省掉了“把那些单词”；英文 weave / put ___ together 中间的 them 绝不能漏。"
      },
      {
        cn: "太难了我真退了。",
        en: "This course is brutal — I'm actually dropping **it**.",
        note: "退课、退货的 drop / return 是及物动词，不能光说 I'm dropping，必须补上指代那门课的 it。"
      },
      {
        cn: "关了吧，我也不知道干啥的，但是用不到。",
        en: "Just turn **it** off — I don't know what **it's** for, and we don't need **it**.",
        note: "中文连着三个分句全省了“这个功能（它）”；英文三处槽位（turn it off / what it's for / need it）全要填满！"
      },
      {
        cn: "直接给那个退了。",
        en: "Just return **that one**（或 cancel **it**）.",
        note: "中文用“给”引出处置对象，英文直接用及物动词 return / cancel + 明确宾语。"
      },
      {
        cn: "你发给我，我用不了好像。",
        en: "Even if you send **it** to me, I don't think I can use **it**.",
        note: "“发给我”省了发什么，“用不了”省了用什么；英文 send 和 use 后面两个 it 一个都不能省。"
      },
      {
        cn: "围巾也可以带上。",
        en: "You can bring your scarf along, too.（或 Bring **it** along.）",
        note: "中文受事提前说“围巾带上”；若上文已提围巾，英文说 Bring it along 绝不能省掉中间的 it。"
      },
      {
        cn: "让它自己思考对不对，对的就改，不对的就不改。",
        en: "Have it check whether that's right — apply **it** if it makes sense, and skip **it** if it doesn't.",
        note: "中文“对的就改、不对就不改”全省略宾语；英文及物动词 apply / skip 后必须挂上 it。"
      },
      {
        cn: "不用，我先研究研究我的号能不能转。",
        en: "No need — let me figure out if I can transfer **my account** first.",
        note: "如果只说 if mine can transfer 容易歧义，把宾语补全为 transfer my account 结构最稳。"
      },
      {
        cn: "想玩点游戏，但是不想买。",
        en: "I feel like playing some games, but I don't want to buy **any**.",
        note: "中文“不想买”直接收尾；英文否定句里 buy 后补上不定代词 any（代指 games）才完整地道。"
      },
      {
        cn: "帮我把原来的处理了吧。",
        en: "Go ahead and clean **the old ones** up for me.",
        note: "中文“原来的”省掉了中心名词；英文必须补上代词 ones（the old ones）填满宾语槽位。"
      }
    ],
    reading: {
      rule: "记动词别只背中文词义，必须连着它右侧的“参数签名”一起记：及物直接带宾语（discuss / contact / enter），不及物必带固定介词（listen to / wait for / reply to）。",
      en: "We **discussed** the issue and **replied to** every user who **contacted** us.",
      cn: "我们讨论了该问题，并回复了每一位联系我们的用户。（discuss 和 contact 绝不加介词，reply 必加 to。）"
    },
    remember: [
      "每次说出 `put / turn / use / buy / drop / fix` 这类动作词，嘴巴自动检查有没有跟上 **`it / them / one`**。",
      "中文“好的/旧的/原来的”后面没名词时，英文要补 **`the good one / the old ones`**。"
    ]
  },

  {
    id: "P19",
    stage: "G2",
    short: "“把”字句翻转",
    file: "把字句翻转",
    spine: "英文没有“把”字。删掉“把”，先把后面的动作提到前面，再跟上被处置的对象和结果位置。",
    why: "中文用“把 + 宾语 + 动词 + 结果”先把要处理的东西抓在手里，最后才出动作（如“把窗户打开”“把你的发给我”）。英文完全没有对应“把”的介词，必须 180 度翻转回“动词 + 宾语 + 结果补语/去向”。",
    table: {
      headers: ["把字句结构", "你的原话（先抓对象再做动作）", "地道英文（先出动词再跟对象）"],
      rows: [
        ["把 A + 动作 + 给 B", "把你的谷歌邮箱**发**给我。", "**Send** me your Gmail address."],
        ["把 A + 动作 + 状态补语", "把这个界面**调出来**。", "**Pull** this screen **up**."],
        ["把 A + 弄成某结果", "把我的椅子**改造了一下**。", "I **modded** my chair a bit."]
      ],
      summary: "遇到“把”字句只有一步翻转：直接跳过“把 XX”，先找后面的动词开口说。"
    },
    examples: [
      {
        cn: "把你的谷歌邮箱发给我。",
        en: "**Send** me **your Gmail address**.",
        note: "中文先说“把邮箱”最后说“发”；英文跳过“把”，第一个词直接出动词 Send。"
      },
      {
        cn: "你把这个界面调出来。",
        en: "**Pull up** **this screen**（或 **Pull** **this screen** **up**）.",
        note: "删掉“把”，动词 pull 先行，结果方向“出来”用副词 up 收尾。"
      },
      {
        cn: "没事，把窗户打开。",
        en: "It's fine — just **open** **the window**.",
        note: "“把窗户打开”不能找词翻“把”，直接还原成最基础的动宾结构 open the window。"
      },
      {
        cn: "刚把衣服收了。",
        en: "I just **brought** **the laundry** **in**.",
        note: "先出动词 brought，中间放对象 the laundry，末尾用小品词 in 表“收进来”的结果。"
      },
      {
        cn: "我把毛衣穿上了。",
        en: "I **put** **my sweater** **on**.",
        note: "中文“把毛衣穿上”是［把+物+穿+上］；英文翻转为 put + 物 + on。"
      },
      {
        cn: "直接把图片发给他，然后说照着这个来。",
        en: "Just **send** **the picture** **to him** and tell him to follow it.",
        note: "“把图片发给他”翻转为［动词 send + 物 + to 人］，彻底卸掉“把”字负担。"
      },
      {
        cn: "你把整个路线分享给我。",
        en: "**Share** **the whole route** **with me**.",
        note: "跳过开头的“把整个路线”，直接拿动词 Share 起手，对象和 with me 顺排在后。"
      },
      {
        cn: "我们宿舍把窗帘拉住、窗户关上，啥也听不见。",
        en: "Once our dorm **draws** **the curtains** and **shuts** **the windows**, you can't hear a thing.",
        note: "连续两个把字短语，在英文里整齐翻转成两组“动词 + 宾语”（draws the curtains / shuts the windows）。"
      },
      {
        cn: "我发现这好像不止把我的音色复制下来了。",
        en: "Looks like it didn't just **clone** **my voice**.",
        note: "“把音色复制下来”直接压缩成一个精准及物动词 clone + 宾语 my voice。"
      },
      {
        cn: "对，而且我把键盘上的字母也对应上了。",
        en: "Yeah, and I **mapped** **the letters on the keyboard** **out** too.",
        note: "先出动作 mapped，再放对象 the letters，“对应上”的结果感交给末尾的 out。"
      }
    ],
    reading: {
      rule: "阅读遇到 get / have / keep / leave + 宾语 + 形容词或过去分词（如 get the bug fixed / leave the door open），顺手译成中文的“把……弄好 / 把……留着”最自然。",
      en: "Let's **get the core framework locked down** before adding extra examples.",
      cn: "在加更多例子之前，咱们先把核心框架定死。"
    },
    remember: [
      "嘴边一冒出“把”字，**立刻吞回去，跳到后面先把动作动词抓出来说**。",
      "想强调“把某事办妥了”，最万能的口语骨架是 **`get + 宾语 + 过去分词`**（如 `get it done`）。"
    ]
  },

  {
    id: "P20",
    stage: "G2",
    short: "程度与结果补语",
    file: "程度与结果补语",
    spine: "英文动词后面不能直接粘“得…… / 不了 / 不上”，要拆成情态词、副词或 so…that 结果句。",
    why: "中文极爱在动词后紧贴补语：用“得”带出程度或结果（“吓得不敢拍”“耗得越快”），用“得/不”夹在中间表能不能做到（“听不见”“吃得完”“搜不到”）。英文动词后没有这种粘着槽位，必须把“动作”与“结果/可能性”拆开表达。",
    table: {
      headers: ["中文补语类型", "你的原话", "地道英文拆解法"],
      rows: [
        ["可能补语（V不/得R）", "啥也**听不见** / 你**吃得完**吗", "**can't** hear a thing / **Can** you **finish** it?"],
        ["结果补语（V得……）", "**吓得**我不敢拍了", "It scared me **so much that** I didn't dare film."],
        ["程度补语（V得怎样）", "拉得越高，**耗得越快**", "The higher you crank it, **the faster** it drains."]
      ],
      summary: "拆解口诀：能不能做成拆出 can / can't；程度多重改用副词；引发后果套 so…that 或 too…to。"
    },
    examples: [
      {
        cn: "我们宿舍把窗帘拉住窗户关上，啥也听不见。",
        en: "With the curtains drawn and windows shut, we **can't hear** a thing.",
        note: "中文“听不见”把可能补语粘在动词后；英文把“能不能”前置成 can't，动作只留 hear。"
      },
      {
        cn: "你吃得完吗？",
        en: "**Can** you **finish** all that?",
        note: "“吃得完”不是 eat + finish 连写，而是用情态词 Can 表能力，及物动词 finish 直接包揽“吃完”。"
      },
      {
        cn: "这个月用不完，下个月不清零。",
        en: "Whatever you **don't use up** this month rolls over to the next.",
        note: "“用完”由短语动词 use up 承担，“用不完”转成否定结构 don't / can't use up。"
      },
      {
        cn: "打得菜的我看不下去。",
        en: "I **can't stand watching** people who play terribly.",
        note: "两个补语：“打得菜”转成副词 play terribly；“看不下去”转成心理忍受极限 can't stand watching。"
      },
      {
        cn: "图片看不出来壮。",
        en: "You **can't tell** how built he is **from the photo**.",
        note: "中文“看不出来”是视觉判断补语；英文拆成固定搭配 can't tell…from the photo。"
      },
      {
        cn: "当时给我吓得以为出啥事了。",
        en: "It startled me **so badly (that)** I thought something had gone wrong.",
        note: "中文“吓得以为……”用“得”直连结果；英文用 so badly (that)… 把程度和引发的念头桥接起来。"
      },
      {
        cn: "吓得我不敢拍了。",
        en: "It scared me **too much to** keep filming.",
        note: "“……得不敢/不能做某事”，用 too…to do 比写长从句更紧凑地道。"
      },
      {
        cn: "那个程度拉得越高，耗得越快。",
        en: "**The higher** you crank the level, **the faster** your quota drains.",
        note: "两个“得”引导联动程度变化，英文直接用 The + 比较级…, the + 比较级… 对称呈现。"
      },
      {
        cn: "摆弄了一下发现头发还湿着，弄不到后面。",
        en: "I messed with my hair a bit, but it's still damp so it **won't stay swept back**.",
        note: "客观物品“弄不到/关不上/打不开”不配合时，英文用 won't + 动词原形表“怎么弄也不肯就范”。"
      },
      {
        cn: "最后一节课用软件操作，一直弄不出来。",
        en: "In the last session we had to run the software, and I just **couldn't get it to work**.",
        note: "“弄不出来”拆成过去能力否定 couldn't + 使役结果 get it to work。"
      }
    ],
    reading: {
      rule: "阅读遇到 won't budge / won't open / can't make out / so…that，不要字面硬译“将不会”，直接译成中文带“得/不”的补语（推不动、打不开、看不清、……得……）。",
      en: "The file was **too corrupted to recover**, and the backup **wouldn't load** either.",
      cn: "文件损坏得没法恢复，而且备份也加载不出来。"
    },
    remember: [
      "“听不见 / 找不到 / 吃不完” → 全部把“不”提到前面说 **`can't hear / can't find / can't finish`**。",
      "东西拧不开、网页打不开、软件跑不通 → 用 **`won't open / won't load / won't work`** 最地道。"
    ]
  },

  // ==================== 第三关 · 选词（11 - 15） ====================
  {
    id: "P09",
    stage: "G3",
    short: "万能动词",
    file: "中文万能泛动词与范畴词的拆解",
    spine: "中文一个“弄、搞、办、整”包打天下；英文要看后面宾语到底发生了什么变化来换具体动词。",
    why: "中文高度依赖宾语语义，前面随便放个万能泛动词“弄/搞”（弄文献、弄头发、搞个 App、搞不懂、搞活动），听者都能自动脑补具体动作。英文没有能通吃一切的 `do/make`，直译成 `do papers / make hair` 轻则滑稽、重则意思全错。",
    table: {
      headers: ["中文泛动词搭配", "你的原话", "按真实画面换成的英文动词"],
      rows: [
        ["弄 + 文档/任务", "文献还没**弄好**呢。", "I haven't **sorted out** the papers yet."],
        ["搞 + 产品/项目", "我现在也可以**搞**个 app 出来了。", "I can actually **build** an app now."],
        ["弄/搞 + 认知理解", "我真**搞不懂**了。", "I really can't **figure this out**."]
      ],
      summary: "换词窍门：先忘掉汉字“弄/搞”，问自己这个对象最后变成了什么样，直奔结果选词。"
    },
    examples: [
      {
        cn: "文献还没弄好呢。",
        en: "I haven't **sorted out**（或 **finished organizing**）the papers yet.",
        note: "“弄文献”真实动作是整理筛选完毕，换用 sort out，绝不说 do the papers。"
      },
      {
        cn: "我现在也可以搞个app出来了。",
        en: "I can actually **build**（或 **whip up**）an app myself now.",
        note: "“搞出一个软件”核心是开发搭建，用 build 或口语轻快的 whip up。"
      },
      {
        cn: "我真搞不懂了。",
        en: "I honestly can't **wrap my head around** this（或 **figure this out**）.",
        note: "“搞懂/搞不懂”是理清逻辑，英文对应 figure out 或 wrap one's head around。"
      },
      {
        cn: "弄清楚了很多东西。",
        en: "I've **cleared up**（或 **figured out**）a whole lot of things.",
        note: "把原本模糊的事理清，用 clear up 或 get to the bottom of，摆脱泛泛的 know。"
      },
      {
        cn: "在思考怎么弄出中分。",
        en: "I'm trying to figure out how to **part my hair down the middle**.",
        note: "“弄中分”在英文里“分头发”本身就是动词 part，无需再套一层 make。"
      },
      {
        cn: "最近steam在大搞折扣。",
        en: "Steam is **running** a massive sale right now.",
        note: "平台“搞活动、搞促销”，英文固定由动词 run 或 hold 承担。"
      },
      {
        cn: "我也忘记咋弄的了。",
        en: "I forgot how I **set it up**（或 **did it**）too.",
        note: "指代配置软件或操作步骤的“咋弄的”，用 set it up 或 pull it off 比单纯 do 更贴切。"
      },
      {
        cn: "不太好弄，有点麻烦。",
        en: "It's pretty **tricky to pull off** — kind of a hassle.",
        note: "“不好弄”形容操作棘手，直接用 tricky to handle / pull off。"
      },
      {
        cn: "你看看能不能弄好。",
        en: "See if you can **get it fixed**（或 **get it working**）.",
        note: "面对出故障的东西说“弄好”，本质是让它恢复正常运转，用 get it working 万能又精准。"
      },
      {
        cn: "反正九月底必须弄好。",
        en: "Either way, I have to **wrap it up** by the end of September.",
        note: "针对阶段性任务收尾的“弄好”，地道口语首选 wrap up。"
      }
    ],
    reading: {
      rule: "英文喜欢把具体工具、部位或方式直接当动词用（如 hammer 锤、button 扣扣子、eye 打量、ship 上线发布），读的时候顺着画面补出中文动作即可。",
      en: "We **shipped** the new webpage and **ironed out** the numbering bug in ten minutes.",
      cn: "我们在十分钟内上线了新网页，并搞定了序号跳变的问题。"
    },
    remember: [
      "想说“弄/搞”时先按暂停键，用这四个高频词救急：搞定任务 **`wrap up`**、修好跑通 **`get it working`**、想明白 **`figure out`**、搭建开发 **`build`**。",
      "尽量别拿 `make` 和 `do` 硬配抽象名词。"
    ]
  },

  {
    id: "P10",
    stage: "G3",
    short: "小动词加介词",
    file: "弱动词加空间介词",
    spine: "日常口语少背生僻大词；用 get / put / turn / pull 加空间小介词，靠画面感拼出动作。",
    why: "我们学英语常以为越正式的单字大词越好（如 put on 不说非找 don，turn on 不说乱用 open）。其实母语者日常口语 80% 的核心动作，都是用十几个基础小动词加上 `up / down / on / off / in / out / over / through` 拼出来的空间画面。",
    table: {
      headers: ["空间小词意象", "你的原话", "基础小动词 + 空间介词"],
      rows: [
        ["**on / off**（接触接通 / 断开）", "可以把梯子**连上** / **关了**吧", "**turn on** the VPN / **turn** it **off**"],
        ["**up**（浮现出来 / 推到顶）", "把这个轻度打开**拉满**", "**crank** light mode **all the way up**"],
        ["**out / over**（向外清理 / 跨过来）", "重新**打开**一遍 / 先吃饭再**过去**", "**relaunch** or **start over** / **head over**"]
      ],
      summary: "记短语动词别死背中文释义，抓住末尾小介词的“空间箭头”，成串动作自动打通。"
    },
    examples: [
      {
        cn: "秋裤都穿上了。",
        en: "I've even **put on** my thermal pants.",
        note: "衣物贴到身体表面是接触面 on：穿上是 put on，穿在身上状态是 have…on。"
      },
      {
        cn: "感觉红裙子你穿着好看。",
        en: "I feel like that red dress **looks great on** you.",
        note: "不说 you wear good；衣服在人身上显好看，直接用空间介词短语 look great on sb.。"
      },
      {
        cn: "你把这个轻度打开，拉满。",
        en: "**Turn on** light mode and **crank** it **all the way up**.",
        note: "开关接通用 on（绝不用 open），数值推到顶格用空间向上的 all the way up。"
      },
      {
        cn: "可以把梯子连上。",
        en: "You can **hook up**（或 **turn on**）your VPN.",
        note: "网络、设备挂接连通，口语常用 hook up 或 switch on。"
      },
      {
        cn: "我会直接退出重新打开一遍。",
        en: "I usually just **quit out** and **boot** it **back up**.",
        note: "退出去是 out，系统重新拉起来是 back up，全是直观的空间位移。"
      },
      {
        cn: "我咋被挤下来了？",
        en: "How did I **get bumped off**（或 **pushed out**）?",
        note: "从在线状态、榜单或座位上被挤掉，脱离原有平台表面就是 off。"
      },
      {
        cn: "直接脱口而出顺出来的。",
        en: "It just **slipped right out** naturally.",
        note: "话从嘴里溜出来：slip（滑）+ right out（径直往外），比背 blurt 更鲜活好记。"
      },
      {
        cn: "让你从过去的感觉里面抽身出来。",
        en: "It helps you **step out of** those old feelings.",
        note: "把情绪当成房间，走出来就是 step out of / snap out of。"
      },
      {
        cn: "不怕挤在一块吗？",
        en: "Aren't you worried about everyone **cramming in together**?",
        note: "往狭小空间里塞满用 cram in，空间画面一目了然。"
      },
      {
        cn: "运行一下就打开了。",
        en: "Just run it and it'll **pop right up**.",
        note: "软件界面在屏幕上弹出来，母语者最爱用 pop up（冒上来），而不是泛泛的 open。"
      }
    ],
    reading: {
      rule: "阅读遇到不认识的短语动词，先看后面的空间介词猜八分：up 常表“出现/彻底/耗尽”，out 表“向外/查明/熄灭”，off 表“脱离/取消”，through 表“熬过/走完流程”。",
      en: "Once we **ironed out** the edge cases, the whole workflow **went through** smoothly.",
      cn: "一旦我们把边界情况熨平（解决），整个工作流就顺畅跑通了。"
    },
    remember: [
      "开关电器、软件模式、网络开关一律用 **`turn on / turn off`**，`open` 只留给门窗、瓶盖、文件和页面。",
      "把 **`up / out / off / on / over`** 当成方向箭头用，比背四六级大词地道十倍。"
    ]
  },

  {
    id: "P11",
    stage: "G3",
    short: "去掉名词外壳",
    file: "名词化压缩与去外壳化",
    spine: "嘴上说英文砍掉“情况、状态、问题、方面、进行”等空壳词，直接还原成具体动词或形容词。",
    why: "现代中文常染上公文腔和抽象壳词（“进行探讨”“实现新想法”“处于戒备状态”“存在难度问题”）。如果顺着把这些空壳词全翻成 `situation / state / problem / aspect / conduct`，整句英文就会显得臃肿死板。反过来，英文正式阅读又极爱把真动词压成名词，一去一留正好互为镜像。",
    table: {
      headers: ["中文空壳词", "你的原话", "剥壳后的清爽英文"],
      rows: [
        ["**进行 / 实现** + 动作", "让 AI 帮我**实现新想法**。", "Have AI help me **bring new ideas to life**."],
        ["处于……**状态**", "心里不自觉就**处于戒备状态**。", "I instinctively **put my guard up**."],
        ["……的**问题 / 情况**", "我问问 gpt **啥情况**。", "Let me ask GPT **what's going on**."]
      ],
      summary: "说英文做减法：把“名词外壳”捏碎，让里面的真动作、真形容词直接露出来。"
    },
    examples: [
      {
        cn: "我问问gpt啥情况。",
        en: "Let me ask GPT **what's going on**.",
        note: "“啥情况”千万别翻成 what situation，直接还原成动态短语 what's going on / what happened。"
      },
      {
        cn: "让他了解我的基本情况。",
        en: "Let it get to know **my background**（或 **where I'm coming from**）.",
        note: "剥掉泛泛的“基本情况”，换用具体的 my background 或从句。"
      },
      {
        cn: "面对陌生人我心里不自觉就处于戒备状态。",
        en: "Around strangers, I instinctively **have my guard up**（或 **get defensive**）.",
        note: "砍掉“处于……状态（in a state of）”，直接用短语 have my guard up 或形容词 defensive。"
      },
      {
        cn: "你最近状态是不是本来就有点不太好？",
        en: "Have you been **feeling a bit off** lately anyway?",
        note: "人的“状态不好”不是 bad state，口语直接用形容词 off（不在状态）最地道。"
      },
      {
        cn: "一直提示我手机设备有问题。",
        en: "It keeps saying **something's wrong with my phone**.",
        note: "砍掉冗余词“设备”与名词“有问题”，用 something's wrong with my phone 简洁自然。"
      },
      {
        cn: "八成是网的问题。",
        en: "Chances are **it's the Wi-Fi acting up**.",
        note: "与其干巴巴说 problem of the network，不如直接让“网络抽风（acting up）”动起来。"
      },
      {
        cn: "咋感觉挺有难度呢？",
        en: "Why does this feel **so tricky**（或 **pretty tough**）?",
        note: "“有难度（have difficulty）”直接剥壳成单字形容词 tricky / tough。"
      },
      {
        cn: "还怪有效率的。",
        en: "That's actually **surprisingly efficient**.",
        note: "中文“有 + 名词（有效率/有必要/有道理）”，英文一律脱壳还原成对应形容词 efficient / necessary。"
      },
      {
        cn: "咱们这睡眠能力没问题。",
        en: "We **have zero trouble sleeping**.",
        note: "删掉生造感极强的 sleeping ability，直接用动词形式 sleeping。"
      },
      {
        cn: "我有那个额度监听器，到时候可以自动让任务继续进行。",
        en: "I have that quota monitor, so it can automatically **keep the task running**.",
        note: "“继续进行”里的“进行”是纯空壳词，英文直接用 keep…running 收尾。"
      }
    ],
    reading: {
      rule: "反过来读英文学术或技术文档时，遇到一串 -tion / -ment / -ance 抽象名词（名词化压缩），脑子里要把它拆回“谁做了什么动作”才好懂。",
      en: "**Premature optimization** often leads to **code readability degradation**.",
      cn: "过早去优化代码，往往会让代码变得更难读。（把两个大名词拆回动作就瞬间通透。）"
    },
    remember: [
      "开口看到“**情况、状态、问题、方面、进行**”这五个词，默认先删掉不翻，直接说动作或形容词。",
      "“有 + 名词”（有用/有难度/有效率）一律转英文形容词（**`useful / tricky / efficient`**）。"
    ]
  },

  {
    id: "P12",
    stage: "G3",
    short: "冠词与单复数",
    file: "冠词与单复数的边界感",
    spine: "英文每说出一个名词前都得过一遍安检：能不能数？第一次提还是双方都懂的那一个？",
    why: "中文名词没有单复数变形，也不用冠词（“下载软件”“买个电池”“点最下面那个”全凭语境）。英文可数名词单数绝不允许裸奔——要么加 `a/an`（泛指任意一个），要么加 `the/my`（特指双方心知肚明的那一个），要么直接变复数 `-s` 表泛指一类；而 `software / advice / information` 等不可数集合词又严禁加 `a` 或 `-s`。",
    table: {
      headers: ["名词边界类型", "你的原话", "英文冠词与数标记"],
      rows: [
        ["首次提起单数个体", "马上你也买**一个（软件/账号）**", "create **an account** / grab **a copy**"],
        ["双方特指的那一个", "点最下面的**那个**。", "Click **the one** at the very bottom."],
        ["不可数集合名词", "下载**软件**就是麻烦。", "Downloading **software** is always **a** hassle."]
      ],
      summary: "一条铁律防 90% 漏词错：可数单数名词绝不裸奔；不可数名词绝不加 s。"
    },
    examples: [
      {
        cn: "下载软件就是麻烦。",
        en: "Downloading **software** is always **a hassle**.",
        note: "经典双对比：software 在英文里是不可数集合词（不加 a 也不加 s），而 hassle 在这作可数单数（加 a）。"
      },
      {
        cn: "不然你重新注册一个账号算了。",
        en: "Why don't you just sign up for **a new account**?",
        note: "account 可数且泛指新建一个，元音前用 an account，加了 new 用 a new account。"
      },
      {
        cn: "点最下面的那个。",
        en: "Click **the one** at the very bottom.",
        note: "屏幕上双方都能唯一定位到的目标，必须加定冠词 the。"
      },
      {
        cn: "然后再让他问我一些问题确认我的需求。",
        en: "Then have it ask me **a few questions** to confirm **my requirements**.",
        note: "问题和具体需求在真实场景里通常不止一条，顺手养成用复数 questions / requirements 的习惯。"
      },
      {
        cn: "用同一个ip就行了。",
        en: "Just stick to **the same IP**.",
        note: "same 只要出场，前面 99% 锁死定冠词 the（the same…）。"
      },
      {
        cn: "我发现只要能连上梯子登上外网，就有无限的资源和方法。",
        en: "Once you connect to **a VPN** and access **the open web**, there are endless **resources and methods**.",
        note: "任意一个梯子用 a VPN；独一无二的互联网用 the web；泛指海量的资源方法直接用裸复数。"
      },
      {
        cn: "比让一个ai一直改效率高多了。",
        en: "It's way more efficient than having **a single AI** revise it over and over.",
        note: "中文强调数量“一个”对比“多个”时，英文用 a single… 比轻读的 a 更有对比力度。"
      },
      {
        cn: "而且，真实的生活和相处，不可能都是没有一点磕碰的。",
        en: "**Real life** and relationships can't be completely free of **bumps**.",
        note: "泛指抽象概念“真实生活（real life）”不加 the；泛指日常磕碰用可数复数 bumps。"
      },
      {
        cn: "我想问导师要几篇文献。",
        en: "I want to ask my advisor for **a few papers**.",
        note: "注意 paper 的两副面孔：当“纸”讲不可数；当“论文/文献”讲完全可数，必须说 a paper 或 papers！"
      },
      {
        cn: "这是当时考研录人脸信息，为了不剪头发找人给我抓的露额头的发型。",
        en: "This was **a forehead-baring hairstyle** I got styled for **facial recognition** so I wouldn't have to get **a haircut**.",
        note: "一种发型（a hairstyle）、理一次发（get a haircut）按单次个体加 a；人脸识别是抽象技术不可数。"
      }
    ],
    reading: {
      rule: "同一个词加不加冠词意思常大变：go to school（去上学，指功能）vs go to the school（去学校那栋建筑）；experience（不可数的经验）vs an experience（一次具体经历）。",
      en: "Writing **code** requires patience, and fixing **the code** from yesterday took **an hour**.",
      cn: "写代码（泛指不可数）需要耐心，而修昨天那段代码（特指加 the）花了一个小时。"
    },
    remember: [
      "高频不可数黑名单（**严禁加 `a` 或 `-s`**）：`software / information / advice / equipment / code / progress / homework`。",
      "泛指一类可数事物时，**直接说复数 `-s`**（如 `I love dogs`）最稳妥，不会漏冠词。"
    ]
  },

  {
    id: "P21",
    stage: "G3",
    short: "“让”字怎么分",
    file: "使役与让字结构",
    spine: "中文一个“让”横跨五种关系；英文必须看清是“派活、允许、强迫、建议还是引起”再选词，绝不乱用 let。",
    why: "中文里使人做某事全叫“让”（让 GPT 改报告、让我进去、让老师逼着操作、让皮肤变白）。很多学习者不管三七二十一全翻成 `let`；但英文 `let` 只表示“准许、放行（别人本来就想做，你不拦着）”。如果你说 `I let GPT do my homework`，听起来就像 GPT 苦苦哀求要做你的作业而你恩准了它！",
    table: {
      headers: ["“让”的真实关系", "你的原话", "地道英文选词"],
      rows: [
        ["安排/交办任务（最常用）", "**让** gpt 给我改了一下报告。", "I **had** GPT tweak my report."],
        ["准许/放行（遂对方愿）", "**让**我也钻进去。", "**Let** me squeeze in too."],
        ["请求/拜托同辈帮忙", "**让**同学帮我跟老师说一声。", "I **asked** a classmate **to** tell the prof."]
      ],
      summary: "分流铁律：派活给 AI 或服务方用 have / get；放行允许才用 let；客观引发变化用 make。"
    },
    examples: [
      {
        cn: "刚才让gpt给我又改了一下报告。",
        en: "I just **had** GPT **revise** my report again.",
        note: "给 AI、助手或维修店派活儿，最地道的中性词是 have + 对象 + 动词原形，绝不用 let！"
      },
      {
        cn: "让ai给我做了个网站。",
        en: "I **had** AI **build** a website for me（或 **got** AI **to build**…）.",
        note: "同样是安排执行任务：have sb. do 或更口语的 get sb. to do（注意 get 后面要带 to）。"
      },
      {
        cn: "你让codex试试能不能替你提取。",
        en: "**Have** Codex **try** extracting it for you.",
        note: "调度工具干活，祈使句直接用 Have Codex try…，专业又自然。"
      },
      {
        cn: "我半夜的时候发微信，让同学帮我跟老师说没赶上车。",
        en: "I texted a classmate at midnight **to ask him to tell** the professor I missed my train.",
        note: "平辈之间请人帮忙，不是上下级派活也不是恩准，用 ask sb. to do 最得体。"
      },
      {
        cn: "进去就让购买。",
        en: "The moment you open it, it **makes** you **pay**（或 **prompts** you **to buy**）.",
        note: "软件弹窗强制要求付费，违背用户意愿，用强制使役 make sb. do 或软件术语 prompt sb. to do。"
      },
      {
        cn: "让我也钻进去。",
        en: "**Let** me squeeze in there too!",
        note: "这才是真正该用 let 的场景：我想进去，请求你放行允许。"
      },
      {
        cn: "主要这是我做的软件，太想让你看看了。",
        en: "Mainly because I built this app myself, and I really **want you to see** it（或 **want to show** you）.",
        note: "中文客气说“想让你看看”，英文别说 want to let you see，直接说 want you to see 或 want to show you。"
      },
      {
        cn: "让你从过去的感觉里面抽身出来。",
        en: "It **helps** you **step out of** those past feelings.",
        note: "带有积极助力效果的“让”，换用 help sb. (to) do 比生硬的 make 更柔和准确。"
      },
      {
        cn: "让舍友帮帮你呢？",
        en: "Why not **get** your roommate **to give** you a hand?",
        note: "口语里“请/动员身边人帮个忙”，get sb. to do 带有“说动某人去做”的鲜活感。"
      },
      {
        cn: "我让豆包分析一下去。",
        en: "I'm gonna **get** Doubao **to analyze** this（或 **run** this **by** Doubao）.",
        note: "把材料交给 AI 分析，用 get…to analyze 或地道短语 run this by…。"
      }
    ],
    reading: {
      rule: "注意区分 have sth. done 的两层常见含义：既可以是主动“请人/让工具把某事办了”（I had my hair cut 剪了头发），也可以是不幸“遭遇某事”（had his wallet stolen 钱包被偷了）。",
      en: "Instead of rewriting everything manually, he **had a script generate** all 23 notes.",
      cn: "他没有手动重写所有内容，而是让脚本自动生成了全部 23 篇笔记。"
    },
    remember: [
      "只要你想说“**让 AI / 让软件 / 让人帮我干某事**”，脑子里把 `let` 划掉，换成 **`have … do`** 或 **`get … to do`**。",
      "只有“放我走、让我进去、别拦着”（`Let me in / Let it go`）才用 **`let`**。"
    ]
  },

  // ==================== 第四关 · 时态与语气（16 - 19） ====================
  {
    id: "P13",
    stage: "G4",
    short: "时态是镜头",
    file: "时态的镜头本质",
    spine: "中文一个“了”既能指过去也能指现在；英文必须分清是“过去翻篇的事（did）”还是“对现在仍有影响的结果（have done）”。",
    why: "中文动词不变形，加个“了 / 过 / 已经”就万事大吉。很多同学一听见中文有“了”就全写成一般过去时 `did`；但在英文里，`did` 是一张已经切断与现在联系的旧照片（常带具体过去时间），而 `have done` 强调“截止此刻结果已经生效、对眼下有直接影响”。",
    table: {
      headers: ["镜头焦点", "你的原话（都带“了”）", "英文时态镜头选择"],
      rows: [
        ["结果对此刻有效（完成时）", "我已经把聊天记录**提取**到语料库**了**。", "I'**ve extracted** the chat logs into my corpus."],
        ["锁死过去某刻（过去时）", "**昨天**我刷视频**刷到了**美杜莎。", "I **saw** a video about Medusa **yesterday**."],
        ["当时正在进行（过去进行）", "**刚才**一直在外面**站着**。", "I **was standing** outside the whole time **just now**."]
      ],
      summary: "判断金线：句子里只要带昨天、刚才、上次等具体过去时间点，一律锁死过去时 did；关心“现在弄好没”，一律用 have done。"
    },
    examples: [
      {
        cn: "我已经把聊天记录提取到个人语料库了。",
        en: "I'**ve** already **extracted** the chat logs into my personal corpus.",
        note: "言下之意是“现在语料库齐了，咱们可以接着往下做了”——结果作用于当下，用现在完成时 have extracted。"
      },
      {
        cn: "新仓库已经创建好。",
        en: "I'**ve set up** the new repository（或 The new repo **is** ready）.",
        note: "向对方汇报当前就绪状态，不提具体几点建的，用 have set up 聚焦眼下可用的结果。"
      },
      {
        cn: "还没收到验证码。",
        en: "I **haven't gotten** the verification code **yet**.",
        note: "中文“还没……”，表示截止说话这一秒仍在等待，英文固定对应 haven't done yet。"
      },
      {
        cn: "昨天我刷视频刷到了蛇发美杜莎。",
        en: "I **came across** a video on Medusa **yesterday**.",
        note: "一旦出现具体过去时间词 yesterday，严禁用 have seen，必须切回一般过去时 came across。"
      },
      {
        cn: "我上次就是在手机上签名的。",
        en: "I **signed** it right on my phone **last time**.",
        note: "带有 last time（上次），镜头锁死在过去那一次经历，直接用一般过去时 signed。"
      },
      {
        cn: "刚才我的额度就用光了。",
        en: "My quota **ran out** **just now**.",
        note: "易错点：just now（刚才）指几分钟前那个具体时刻，配一般过去时 ran out；单独用 just 才配完成时。"
      },
      {
        cn: "刚才忙着回你消息，一直在外面站着。",
        en: "I **was standing** outside the whole time just now, busy replying to your messages.",
        note: "重现刚才某段时间里正在持续的画面背景，用过去进行时 was standing 镜头感最强。"
      },
      {
        cn: "我一般都是一点吃午饭。",
        en: "I usually **eat** lunch around 1 p.m.",
        note: "日常习惯与常态不局限于今天，用最朴素的一般现在时 eat。"
      },
      {
        cn: "一个室友已经回家了。",
        en: "One of my roommates **has** already **gone** home.",
        note: "强调此刻人已经不在寝室了（结果持续到现在），用 has gone home，区别于去过又回来的 has been。"
      },
      {
        cn: "九月底之前应该会上传。",
        en: "They'**ll** probably **upload** it before the end of September.",
        note: "面向未来的预计动作，用 will + 动词原形把镜头推向将来。"
      }
    ],
    reading: {
      rule: "阅读遇到 had done（过去完成时），别被“过去的过去”绕晕，它只是作者在讲过去故事时插播的一段“更早之前已经发生的前情提要”。",
      en: "The first push **failed** because GitHub Pages **hadn't been enabled** yet.",
      cn: "第一次推送失败了（过去故事主线），因为在那之前 Pages 功能还没开（更早的前情）。"
    },
    remember: [
      "看见 **`yesterday / last time / just now / ago`** → 闭眼直接用过去时 **`did`**，绝不用 `have done`。",
      "汇报进度“**已经弄好了 / 还没收到**” → 直接用 **`I've done / I haven't … yet`**。"
    ]
  },

  {
    id: "P14",
    stage: "G4",
    short: "真假设与假假设",
    file: "真假假设与条件时态",
    spine: "中文都说“如果、要是”；英文必须先站队：真有可能发生用现在时，纯属脑补反事实必须把时态往过去退一格。",
    why: "中文不管事情有几成把握，全用“如果/要是”一词通吃（“如果你发现地区给我看一下”vs“要是我的脖子能像海豹一样伸缩就好了”）。英文听者靠从句时态在第一秒判断你是在谈正事方案，还是在开脑洞感慨——真条件连 `will` 都不加，假条件必须用过去时拉开现实距离。",
    table: {
      headers: ["假设性质", "你的原话", "英文条件句时态站队"],
      rows: [
        ["真可能发生（谈方案）", "**如果**可以通过验证，就用你的开通。", "If yours **passes** verification, we'**ll** use yours."],
        ["与现在事实相反（脑洞）", "我的脖子**要是**能像海豹这样伸缩就好了。", "I wish my neck **could** stretch like a seal's."],
        ["与过去事实相反（后怕）", "**要不是**订了闹钟，课都赶不上。", "If I **hadn't set** an alarm, I **would've missed** class."]
      ],
      summary: "一条分界线：真有可能发生的条件用一般现在时（主将从现）；违背事实的脑补一律往过去退时态。"
    },
    examples: [
      {
        cn: "如果你发现有选择地区的时候，给我看一下。",
        en: "**If** you **see** an option to pick a region, show it to me.",
        note: "完全可能发生的真实操作：if 从句直接用一般现在时 see，不加 will。"
      },
      {
        cn: "你的如果可以通过验证的话，就用你的账号开通吧。",
        en: "**If** your account **passes** verification, let's activate it with yours.",
        note: "真实的备选方案，从句用现在时 passes 表将来可能达成的条件。"
      },
      {
        cn: "万一要点名回答问题咋办？",
        en: "**What if** the professor **calls** roll and asks questions?",
        note: "担心真有可能发生的意外（“万一……咋办”），用 What if + 一般现在时最干脆。"
      },
      {
        cn: "要是我自己吃的话，大概率烤盘饭。",
        en: "**If** I'm **eating** on my own, I'll probably go for grilled rice.",
        note: "日常真实习惯推演，用现在时态保持现实感。"
      },
      {
        cn: "如果你在旁边，我就能用你电脑自己操作不用麻烦你了。",
        en: "**If** you **were** right here, I **could** just do it on your laptop myself without bugging you.",
        note: "事实是对方此刻不在旁边！违背眼下事实，从句退成过去式 were，主句退成 could。"
      },
      {
        cn: "我的脖子要是能像海豹这样伸缩就好了。",
        en: "I wish my neck **could** stretch in and out like a seal's!",
        note: "脖子不可能像海豹——纯脑洞愿望，wish 后面的 can 必须退一格变成过去式 could。"
      },
      {
        cn: "要是没有标点符号影响我，分均打字速度绝对上100了。",
        en: "**If** punctuation **weren't** slowing me down, my typing speed **would** easily top 100 WPM.",
        note: "实际打字得打标点，这是反事实假设，用 weren't + would top 拉开与现实的距离。"
      },
      {
        cn: "要是我，肯定能不去就不去。",
        en: "**If** I **were** you, I'**d** definitely skip it if I could.",
        note: "我不可能变成你，永远的反事实经典句型：If I were you, I'd…。"
      },
      {
        cn: "要不是我订了一点的闹钟，课都赶不上。",
        en: "**If** I **hadn't set** an alarm for 1 p.m., I **would've missed** class completely.",
        note: "事情已经发生在过去（闹钟订了、课赶上了），对过去的后怕必须再退一格用 hadn't done + would've done！"
      },
      {
        cn: "如果换做是以前的我，可能真的会再争论一番。",
        en: "**If** this **had been** the old me, I probably **would've argued** all over again.",
        note: "拿“过去的旧我”做反事实推演，主句用 would've done 精准传递“但现在的我已经不会了”的言外之意。"
      }
    ],
    reading: {
      rule: "阅读里只要在主句看到 would / could / might have done，作者一定在说“本来会……（但实际上并没有发生）”，读的时候直接把这层反事实潜台词译出来。",
      en: "Without automated deployment, updating 23 notes **would have been** a nightmare.",
      cn: "要是没有自动部署，手动更新 23 篇笔记本来会是一场噩梦（潜台词：幸亏有了自动部署）。"
    },
    remember: [
      "谈正事计划（真可能）→ **`If it works, we'll …`**（`if` 里绝不塞 `will`）。",
      "开脑洞感慨当下 → **`If I were / had …, I would …`**；庆幸或懊悔过去 → **`If I had done …, I would've done …`**。"
    ]
  },

  {
    id: "P15",
    stage: "G4",
    short: "过去时更客气",
    file: "时态后退与礼貌距离",
    spine: "请人帮忙或提敏感请求时，把 can / will / want 往过去退半格变成 could / would / was wondering，不是指过去，而是留出礼貌缓冲。",
    why: "中文表客气靠加词（“请问”“麻烦”“能不能……一下”“不好意思”）。英文除了说 please，最核心的礼貌机制是“用时间距离换心理距离”：现在时 `Can you / I want` 显得步步紧逼；退成过去形式 `Could you / Would you / I was hoping` 则给对方留出了体面拒绝的台阶。",
    table: {
      headers: ["客气梯度", "你的原话", "英文时态退格软化"],
      rows: [
        ["熟人随口拜托", "**帮我**也注册一个。", "**Could** you sign me up for one too?"],
        ["对外咨询/正式请求", "那个网页**能否**成为公开状态？", "**Could** that webpage be made public?"],
        ["怕打扰对方的试探", "**我想问**导师要几篇文献。", "I **was wondering if** I **could** ask my advisor for a few papers."]
      ],
      summary: "过去形式在这与“昨天”毫无关系：时态退后一步，语气就客气三分。"
    },
    examples: [
      {
        cn: "那个网页能否成为公开状态？",
        en: "**Could** we make that webpage public?",
        note: "中文用书面词“能否”显客气；英文把 Can 退半格成 Could，立刻从生硬质问变成礼貌商量。"
      },
      {
        cn: "你帮我下载一下那个工具吧，顺便存储位置也找好。",
        en: "**Could** you download that tool for me and pick a good folder for it too?",
        note: "中文靠“一下”“吧”软化祈使语气；英文句首放一个 Could you，整句指令瞬间温和得体。"
      },
      {
        cn: "能不能直接约直营店？",
        en: "**Could** we book an appointment directly at an official store?",
        note: "日常询问可行性与提议，用 Could we… 比 Can we… 更留余地。"
      },
      {
        cn: "能不能向上面反映一下？",
        en: "**Would** it be possible to bring this up with management?",
        note: "涉及跨级沟通或敏感诉求，用 Would it be possible to… 拉足礼貌分寸。"
      },
      {
        cn: "帮我也注册一个。",
        en: "**Would** you mind signing me up for one too?（熟人：**Could** you grab me one too?）",
        note: "哪怕是很熟的朋友，顺嘴把祈使句换成 Could you… 听感也舒服得多。"
      },
      {
        cn: "我想问导师要几篇文献。",
        en: "I **was thinking of** asking my advisor for a few papers.（对导师开口：I **was wondering if** you could share a few papers.）",
        note: "向师长开口时，黄金起手式 I was wondering if… 用过去进行时把压迫感降到最低。"
      },
      {
        cn: "以后方便的话，可以直接来这个门。",
        en: "Whenever it works for you, **you could** just come straight to this gate.",
        note: "中文说“方便的话”；英文用 could 给出轻柔建议（“你可以考虑这么走”），完全不强人所难。"
      },
      {
        cn: "感觉麻烦你的。",
        en: "I **hate to** bother you, though（或 Sorry to trouble you, I **was hoping**…）.",
        note: "中文常说“太麻烦你了”；英文一面说 Sorry to bother you，一面把诉求放进 I was hoping… 退格句里。"
      },
      {
        cn: "我把卡给你，你看看能不能直接进来。",
        en: "I'll give you my card — see if you **can**（或委婉试探 **could**）just swipe right in.",
        note: "陈述客观门禁权限用 can，若是礼貌请对方试一下则常顺口带出 could。"
      },
      {
        cn: "二手帮我挑一下啊。",
        en: "**Could** you help me pick out a good secondhand one?",
        note: "中文句尾“一下啊”的熟稔请求感，英文靠 Could you help me… 自然承接。"
      }
    ],
    reading: {
      rule: "在邮件、客服对话或学术审稿意见里读到 I thought I would ask / We were hoping you might…，千万别以为对方改变主意不问了——他此刻正在向你提出请求，只是极其客气！",
      en: "We **were wondering if** you **might** have a moment to review the draft today.",
      cn: "不知您今天是否方便抽空审阅一下这份初稿？（现在正在诚恳请求。）"
    },
    remember: [
      "开口请人帮忙，把嘴边的 `Can you` 自动升级成 **`Could you …?`**，把 `I want` 升级成 **`I'd like …`**。",
      "发邮件或找老师/前辈开口，闭眼背熟一句王牌：**`I was wondering if you could …`**。"
    ]
  },

  {
    id: "P22",
    stage: "G4",
    short: "口语推测刻度",
    file: "口语推测刻度",
    spine: "别把所有“可能、估计、好像、说不定”全翻成 maybe；英文靠情态动词和小短语精细标出你有几成把握。",
    why: "中文口语推测词极其丰富（“八成”“应该差不多”“估计”“看着好像”“说不定”），如果到英文里不管三成还是九成把握全在句首贴一个 `Maybe`，你的表达就会失去层次感。英文母语者用 `must / should / probably / seems like / might` 组成了一把精准的把握度标尺。",
    table: {
      headers: ["把握度刻度", "你的原话", "地道英文推测词"],
      rows: [
        ["八九成（按常理应该）", "半小时**应该差不多**。", "Half an hour **should** do it."],
        ["六七成（大概率估计）", "上传信息都比较慢吧**估计**。", "Uploading info **probably** takes a while."],
        ["三五成（看迹象好像/说不定）", "**看着好像**有浴缸 / **说不定**就过了。", "**Looks like** it has a tub / It **might just** pass."]
      ],
      summary: "先掂量心里有几分底：十拿九稳 must/bet，按理应该 should，大概率 probably，看迹象 looks/seems like，撞大运说不定 might just。"
    },
    examples: [
      {
        cn: "半小时应该差不多。",
        en: "Half an hour **should** be about right.",
        note: "按经验推算“八九不离十、按理足够”，英文用 should（而非只表义务的“必须”），刻度最准。"
      },
      {
        cn: "要是我自己吃的话，大概率烤盘饭。",
        en: "If I'm eating solo, I'll **probably**（或 **most likely**）get sizzling rice.",
        note: "六到八成把握的“大概率、估计”，用副词 probably 插在助动词后最顺口。"
      },
      {
        cn: "等太久了，下一班车估计就是末班车了。",
        en: "We've waited forever — **I bet** the next bus is the last one.",
        note: "口语里带点笃定直觉的“我估计八成是……”，母语者极爱用 I bet… 起头，比 I estimate 自然百倍！"
      },
      {
        cn: "看着好像有浴缸。",
        en: "**Looks like** there's a bathtub.",
        note: "凭眼前照片或界面迹象判断的“看着好像”，直接用 (It) looks like + 完整句。"
      },
      {
        cn: "但是好像漏风。",
        en: "Though **it feels like** there's a draft coming through.",
        note: "凭体感察觉的“好像”，把泛泛的 seems 换成感官动词 feels like / sounds like 画面更真切。"
      },
      {
        cn: "好像都还没吃饭。",
        en: "**Seems like** nobody has eaten yet.",
        note: "综合印象觉得“好像……”，句首放 Seems like… 是最高频的口语起手。"
      },
      {
        cn: "提交那个图片说不定就过了。",
        en: "Submit that image and it **might just** go through.",
        note: "“说不定（撞大运真成了）”在英文里的灵魂搭档是 might just + 动词！"
      },
      {
        cn: "说不定真是这样。",
        en: "You know what, that **could actually** be it.",
        note: "顺着对方的话突然觉得“诶，还真有可能”，用 could actually 表敞开可能性。"
      },
      {
        cn: "这样，那估计不行。",
        en: "Oh, in that case, it **probably won't** work（或 **I doubt** that'll work）.",
        note: "对事情做负向推测“估计悬/不行”，用 probably won't 或更地道的 I doubt…。"
      },
      {
        cn: "之后熟了估计会聊吧。",
        en: "Once we know each other better, we'll **probably** end up chatting.",
        note: "中文句中“估计”+ 句尾“吧”双重软化，英文一个 probably 就把这层分寸稳稳托住。"
      }
    ],
    reading: {
      rule: "注意英文对过去事情做推测的固定公式：must have done（当时肯定……了）、might have done（当时可能……了）、couldn't have done（当时绝不可能……）。",
      en: "He **must have hit** the wrong button — the entire folder vanished.",
      cn: "他刚才肯定是按错键了——整个文件夹都没了。"
    },
    remember: [
      "戒掉句句开头贴 `Maybe` 的习惯，换成这四个高频梯度：**`I bet …`**（八成笃定）、**`should`**（按理差不多）、**`probably`**（大概率估计）、**`might just`**（说不定就成了）。",
      "“看着/听着好像”直接张嘴说 **`Looks like … / Sounds like …`**。"
    ]
  },

  // ==================== 第五关 · 逻辑与分寸（20 - 23） ====================
  {
    id: "P16",
    stage: "G5",
    short: "连词只用一个",
    file: "显性逻辑路标与双连词排斥铁律",
    spine: "中文爱说“虽然……但是”“因为……所以”成双配对；英文一个主从复合句里只能留一个连词，多写必错。",
    why: "中文用成对关联词首尾呼应来稳住节奏；但在英文句法里，一旦前句加了从属连词 `although / because / unless`，这句话就降级成了从句，后半句必须做独立主句撑起全句——如果你在后半句再加 `but / so`，两半都成了残缺结构，造出最典型的中式语法硬伤。",
    table: {
      headers: ["中文成对习惯", "你的原话", "英文合法二选一（严禁双写）"],
      rows: [
        ["**虽然**……**但是**……", "**虽然**下面的规律是新增的，**但是**序号不能跳变吧？", "**Although** the rules below are new, the numbers shouldn't jump."],
        ["**因为**……**所以**……", "**因为**我在改代码，**所以**额度耗得快。", "**Because** I'm editing code, my quota drains fast."],
        ["**就算**……**也/但**……", "**就算**真的发生了，**但**根本不会有什么影响。", "**Even if** they do happen, they won't really affect anything."]
      ],
      summary: "保命铁律：有了 although / even if 绝不写 but（但可配副词 still / yet）；有了 because / since 绝不写 so。"
    },
    examples: [
      {
        cn: "虽然下面的规律是新增的，但是你摆放在一起序号不能跳变吧？",
        en: "**Although** the rules below were newly added, the numbering shouldn't jump around when they're placed together, right?",
        note: "保留句首 Although 后，后半句开头的“但是”绝对不能写成 but，直接出主句主语 the numbering！"
      },
      {
        cn: "我明明知道相应英文单词的意思，但是无法组成一句话。",
        en: "I clearly know what the English words mean, **yet**（或 **but**）I can't put them together into a sentence.",
        note: "中文“明明……但是……”同属让步转折：要么句首用 Even though，要么中间留 yet / but，二选一。"
      },
      {
        cn: "因为我在改代码，所以额度耗得快。",
        en: "I'm editing code, **so** my quota is draining fast.（或 **Because** I'm editing code, my quota…）",
        note: "口语里留中间的 so 最轻快；如果开头说了 Because，逗号后面必须忍住把 so 吞回去。"
      },
      {
        cn: "就算这些事情真的没操心到发生了，但根本不会有什么影响。",
        en: "**Even if** those things slip through and actually happen, they won't really make any difference.",
        note: "中文口语常顺嘴说出“就算……但……”；英文用了 Even if，后半句严禁再塞 but。"
      },
      {
        cn: "就算是开卷，那也得知道哪里有啥吧。",
        en: "**Even if** it's open-book, you **still** need to know where everything is.",
        note: "想保留中文“那也……”的强调劲儿？用副词 still 插在主句谓语前完全合法，因为它不是连词！"
      },
      {
        cn: "就算我没带，大不了也就是在超市再买一把伞。",
        en: "**Even if** I forget to bring one, worst case I'll just buy another umbrella at the store.",
        note: "Even if 引导让步从句，主句直接用 worst case I'll… 立住主干。"
      },
      {
        cn: "除非提前懂行，不然根本看不懂。",
        en: "**Unless** you already know the ropes, you won't make sense of it.（或 Know the ropes, **otherwise**…）",
        note: "中文“除非……不然……”也是双连词陷阱：英文用了 Unless（= if not），后面绝不再加 or / otherwise。"
      },
      {
        cn: "不是因为被抢完了，而是因为根本没放票。",
        en: "It's **not** because they sold out, **but** because they never released the tickets.",
        note: "唯一的固定成对结构是平行并列的 not A, but B（不是 A 而是 B），它连接两个对等成分，合法！"
      },
      {
        cn: "就算攒着也不知道干啥。",
        en: "**Even if** I save the money up, I **still** wouldn't know what to spend it on.",
        note: "用 Even if… + still… 完美复刻中文“就算……也……”的语气，同时严守单连词铁律。"
      },
      {
        cn: "说不定就是因为这情况才没人报。",
        en: "Maybe **that's why** nobody signed up for it.",
        note: "中文“因为……才……”不必硬套 because…so…，直接用 that's why 一招打通因果。"
      }
    ],
    reading: {
      rule: "英文不仅排斥双连词，相反还强制要求“两个独立句子之间必须有连词或分号”——中文可以用一个逗号把两句话粘在一起（逗号粘连），英文如果中间没 and / but / so 直接打逗号就是语法错误。",
      en: "The logic was crystal clear**; however,** the wording still needed trimming.",
      cn: "逻辑已经非常清晰了，但措辞还需要精简。（注意 however 是副词不是连词，前面必须用分号或句号！）"
    },
    remember: [
      "写完 **`Although / Even though / Even if`**，右手按住删除键，绝对不准在逗号后敲 `but`（实在憋得慌就敲 **`still`**）。",
      "写完 **`Because / Since`**，逗号后绝对不准敲 `so`。"
    ]
  },

  {
    id: "P17",
    stage: "G5",
    short: "句子之间的衔接",
    file: "句间衔接与指代钩子",
    spine: "中文靠意合短句一块块往上叠；英文靠 this / which 指代钩子和轻巧路标词把前后句咬合在一起。",
    why: "中文像竹节，三四个短分句不用连接词也能靠语境顺下来（“不用管了，那个验证码就是实时更新的”）。如果说英文也拆成一地互不咬合的碎短句，听起来就会像机器电报；学会用 `which`、`that way`、`plus`、`though` 勾住上一句，表达立刻连贯丝滑。",
    table: {
      headers: ["衔接钩子类型", "你的原话", "地道英文咬合方式"],
      rows: [
        ["指代动作带来好处", "**这样**就没有风险了。", "**That way**, there's zero risk."],
        ["顺手补充递进理由", "**而且**做的时候很解压。", "**Plus**, it's super relaxing to make."],
        ["后置轻巧小转折", "**不过**整体的感觉是一样的。", "The overall vibe is the same, **though**."]
      ],
      summary: "四个口语黄金胶水词：承接效果用 That way，补充好处用 Plus，轻微转折句尾挂 though，解释原因破折号直接跟。"
    },
    examples: [
      {
        cn: "这样就没有风险了。",
        en: "**That way**, there's no risk at all.",
        note: "中文句首高频词“这样（按刚才说的做）”，千万别直译成 Like this，地道母语衔接锁死 That way！"
      },
      {
        cn: "这样就不用过马路了，肯德基也在。",
        en: "**That way** we don't have to cross the street — **plus**, KFC is right there too.",
        note: "一句里连用两个黄金钩子：That way 承接上文方案的效果，plus 顺手补上额外好处。"
      },
      {
        cn: "而且做的时候很解压。",
        en: "**Plus**, it's really therapeutic while you're doing it.",
        note: "日常聊天别总搬出书面沉重的 Moreover / Furthermore，一个轻巧的 Plus 或 On top of that 最自然。"
      },
      {
        cn: "而且我也不高强度使用。",
        en: "**Besides**, I'm not a heavy user anyway.",
        note: "补充一个“退一步讲还有这层理由”时，句首用 Besides 承上启下恰到好处。"
      },
      {
        cn: "不过整体的感觉是一样的。",
        en: "The overall vibe is pretty much the same, **though**.",
        note: "中文句首温和的“不过……”，英文最喜欢把 though 轻轻挂在句尾，比生硬的 But 起头高级得多。"
      },
      {
        cn: "不过效果应该不错吧。",
        en: "The results should be pretty solid, **though**.",
        note: "同样是补充修正语气，说完主干在句尾轻点一个 though，节奏极稳。"
      },
      {
        cn: "不用管了，那个验证码就是实时更新的。",
        en: "Don't worry about it **—** that code refreshes in real time anyway.",
        note: "中文两句直接逗号相连解释原因；英文无需硬加 because，中间一个破折号（口语半秒停顿）直接咬合。"
      },
      {
        cn: "不然就容易出问题。",
        en: "**Otherwise**, things can easily go sideways.",
        note: "紧扣上文指令说明反面后果（“不然的话”），用 Otherwise 一词勾住前句条件。"
      },
      {
        cn: "所以去掉这件事，最近其实很少发生吧。",
        en: "**Aside from that**, it's barely happened lately, right?",
        note: "用指代短语 Aside from that（把上文刚提的那件事打包扣掉），前后段过渡干净利落。"
      },
      {
        cn: "这样非常贴近生活，而且出自我们的口，印象也深刻。",
        en: "**This** keeps things super relatable — and since they come straight from our own mouths, they really stick.",
        note: "句首一个代词 This 把前面整套做法浓缩接住，再串联递进因果，整句浑然一体。"
      }
    ],
    reading: {
      rule: "阅读遇到逗号后面的 `, which …`，它往往不是修饰前面某一个单词，而是回钩指代前面整句话所发生的事（可顺译为“这件事使得……”）。",
      en: "Raw chat files are excluded in `.gitignore`**, which keeps private data off GitHub**.",
      cn: "原始聊天文件已在 `.gitignore` 中排除——这保证了隐私数据绝不会上传到 GitHub。"
    },
    remember: [
      "中文开口说“**这样就能……**” → 英文条件反射说 **`That way, …`**。",
      "口语里想说“**而且**”用 **`Plus,`**；想说温和的“**不过**”试着把 **`though`** 放到句尾。"
    ]
  },

  {
    id: "P18",
    stage: "G5",
    short: "语气分寸",
    file: "语用分寸与指令软化",
    spine: "中文靠句尾“吧、呗、哈、一下”柔化棱角；英文没有语气助词，靠附加疑问、kind of 和句首缓冲垫来控温。",
    why: "把中文里的“一下、吧、呢”删掉后直接翻成英文裸祈使句或绝对判断句，在母语者耳朵里往往像冷冰冰的命令或武断指责。中文放在句尾语气词里的那层体贴与商量感，在英文里要拆进句首软垫（`Why don't we / Just`）、句中降调词（`a bit / kind of`）和句尾反问钩（`right?`）里。",
    table: {
      headers: ["中文句尾柔化词", "你的原话", "地道英文控温手段"],
      rows: [
        ["动作 + **一下**", "把这个解压**一下** / 截图我看**一下**", "**Just** unzip this / Send me a **quick** screenshot"],
        ["商量提议 + **吧 / 要不**", "咱俩**要不**去看演唱会**吧**？", "**Why don't we** go to a concert?"],
        ["确认试探 + **吧**", "你的网速**有点**慢**吧**？", "Your internet is **a bit** slow, **isn't it**?"]
      ],
      summary: "三大控温神器：对应“一下”用 just / quick；对应“要不……吧”用 Why don't we / How about；对应确认“吧”用 right?"
    },
    examples: [
      {
        cn: "把这个解压一下。",
        en: "**Just** unzip this folder.",
        note: "如果干巴巴说 Unzip this 像军官下令；前面垫一个轻读的 Just，完美对应中文“顺手弄一下”的轻松感。"
      },
      {
        cn: "截图我看一下。",
        en: "Send me a **quick** screenshot（或 Let me take a **quick** look at a screenshot）.",
        note: "中文动词后的“一下”，在英文名词前变成一个形容词 quick（a quick look / a quick screenshot），地道极了！"
      },
      {
        cn: "今天专门来试一下。",
        en: "I came here today specifically to **give it a try**.",
        note: "把单个动词 try 延展成短语 give it a try / give it a shot，语气立刻松弛自然。"
      },
      {
        cn: "照着操作一下。",
        en: "**Go ahead and** follow those steps.",
        note: "鼓励对方放心操作时的“……一下吧”，句首加 Go ahead and… 最温和顺耳。"
      },
      {
        cn: "咱俩要不去看演唱会？",
        en: "**Why don't we** go see a concert?（或 **How about** going to a concert?）",
        note: "中文“要不咱们……”是商量式提议，用 Why don't we… 比硬邦邦的 Let's… 更有征求对方意见的分寸。"
      },
      {
        cn: "要不要去健身？",
        en: "**Feel like** hitting the gym?（或 **Up for** a workout?）",
        note: "熟人日常邀约千万别说 Do you want or not want，一句轻快的 Feel like…? 或 Up for…? 最地道。"
      },
      {
        cn: "你的网速有点慢吧？",
        en: "Your connection is **a little** slow, **huh**?（或 **isn't it**?）",
        note: "点出对方小问题时，句中用 a little / kind of 降调，句尾加 huh? 或 right? 替代中文的“吧”。"
      },
      {
        cn: "应该没啥大事吧。",
        en: "**I don't think** it's anything serious, **though**.",
        note: "中文说“应该没大事吧”；英文习惯把否定转移到前面说 I don't think…，听起来更委婉客观。"
      },
      {
        cn: "五点下课就没课了吧？",
        en: "You're done for the day after your 5 p.m. class, **right**?",
        note: "核实信息类的句尾“吧？”，英文最通用省力的尾巴就是逗号加 right?。"
      },
      {
        cn: "你赶紧多喝水吧。",
        en: "**Make sure** you drink plenty of water!",
        note: "关心叮嘱别人的“赶紧……吧”，如果只说 Drink more water 像命令，加 Make sure you… 关切感瞬间拉满。"
      }
    ],
    reading: {
      rule: "注意母语者的“英式/美式委婉潜台词”：当老外对你的方案说 `It's quite interesting` 或 `We might want to rethink a bit`，这里的 `a bit / might` 不是真的只改一点点，而是客气地表达“这里问题很大，建议重改”！",
      en: "**You might want to** double-check line 42 before pushing to production.",
      cn: "在推上生产环境前，你最好赶紧检查一下第 42 行。（委婉提醒：第 42 行有 Bug！）"
    },
    remember: [
      "中文里的“**一下**” = 动词前加 **`just`**，或把动作变成 **`take a quick look / give it a try`**。",
      "提醒建议别人时，多用 **`You might want to …`**（你不妨……）代替居高临下的 `You should`。"
    ]
  },

  {
    id: "P23",
    stage: "G5",
    short: "口语退路与转折词",
    file: "口语退路与转折词",
    spine: "真实聊天充满“反正、本来、算了、大不了、总不能”这类心理退路词——它们在词典里查不到单字对应，却是口语最活的灵魂。",
    why: "课本只教标准的因果和转折，但你日常最爱说的其实是给自己找台阶、兜底线或拉回主线的“口语态度词”（你看自己的聊天记录里满屏都是“反正”“本来”“算了”）。卡在这些词上，整句话就会在嘴边憋死；打通这五个固定槽位，日常闲聊立刻活过来。",
    table: {
      headers: ["中文退路词", "你的原话", "地道英文灵魂对应"],
      rows: [
        ["**反正**（不管怎样兜底）", "**反正**英语挺重要的。", "English is super important **anyway**."],
        ["**本来**（原计划 vs 原本属性）", "**本来**打算吃个这就行 / 这课**本来就**不想开", "I **was gonna** just eat this / **never** wanted to in the first place"],
        ["**算了 / 大不了 / 总不能**", "**算了**还是去吧 / **大不了**再买一把", "**Screw it**, let's go / **Worst case**, I'll buy another"]
      ],
      summary: "这五个词别按字面拆解，直接按“心理动作”整块认领：兜底用 anyway / either way，原计划用 was gonna，原本如此用 in the first place，放弃纠结用 forget it，最坏打算用 worst case。"
    },
    examples: [
      {
        cn: "反正英语挺重要的。",
        en: "English is super important **anyway**.",
        note: "跳过复杂争论直接给兜底结论的“反正”，放到英文句尾就是一个干净的 anyway！"
      },
      {
        cn: "反正九月底必须弄好。",
        en: "**Either way**, it has to be wrapped up by the end of September.",
        note: "表示“不管前面选哪条路，横竖结果都一样”的“反正”，句首用 Either way 或 Regardless 最地道。"
      },
      {
        cn: "本来打算吃个这就行了。",
        en: "I **was originally just gonna** grab this and call it a meal.",
        note: "“本来打算（后来改主意了）”：英文根本不用翻“本来”二字，一个过去将来时 was gonna 直接自带“原计划落空”的潜台词！"
      },
      {
        cn: "本来不想起来，但是想上个厕所。",
        en: "I **wasn't gonna** get up, **until** nature called.",
        note: "同样用 wasn't gonna 精准传达“原本没打算起来”的心理转折。"
      },
      {
        cn: "对，这老师本来就不想开课。",
        en: "Yeah, this professor **never** wanted to offer the course **in the first place**.",
        note: "注意区分第二种“本来”——不是计划改变，而是“打从一开始底色就是这样”，英文固定用 in the first place！"
      },
      {
        cn: "算了，还是去吧。",
        en: "**Oh well**（或 **Forget it**）, let's just go.",
        note: "放弃纠结、一拍大腿妥协的“算了”，口语直接说 Oh well / Forget it / Might as well just go。"
      },
      {
        cn: "不然你重新注册一个账号算了。",
        en: "Why don't you just sign up for a new account **and be done with it**?（或 **You might as well** just make a new one.）",
        note: "句尾表“干脆一了百了省事”的“……算了”，英文灵魂句式是 might as well…（干脆不妨……）。"
      },
      {
        cn: "就算我没带，大不了也就是在超市再买一把伞。",
        en: "Even if I forget it, **worst case (scenario)**, I'll just buy another umbrella at the store.",
        note: "给自己心理兜底的“大不了……”，英文口语最地道高频的短语就是 Worst case, …！"
      },
      {
        cn: "总不能连续点两次吧？",
        en: "I **can't possibly** have clicked it twice in a row, right?（或 You **can't just** order the same thing twice, right?）",
        note: "排除离谱情况的“总不能……吧？”，按语境拆成“不可能发生（can't possibly）”或“哪能这么干（can't just）”。"
      },
      {
        cn: "闻着有股酸味，总不能是馊了吧？",
        en: "It smells kinda sour — **there's no way** it went bad already, right?",
        note: "带着难以置信推测“总不能是坏了吧”，用 there's no way…, right? 语气活灵活现。"
      }
    ],
    reading: {
      rule: "在美剧、播客或母语者帖子中见到 `might as well`（干脆……算了）、`in the first place`（本来打一开始）、`for what it's worth`（不管有没有用反正提一嘴），把它们对应回这组中文口语词，语感瞬间打通。",
      en: "Since we're already downtown, we **might as well** grab dinner before heading back.",
      cn: "既然咱们都已经到市中心了，干脆吃个晚饭再回去算了。"
    },
    remember: [
      "区分两种“本来”：原计划没成直接说 **`I was gonna …`**；原本打一开始就这样句尾加 **`in the first place`**。",
      "三大口语救场词：**`Anyway`**（反正）、**`Worst case`**（大不了）、**`Might as well`**（干脆……算了）。"
    ]
  }
];
