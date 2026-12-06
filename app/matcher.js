// 纯前端中文句子规律诊断与个人例句库检索模块（零外部依赖，兼容静态网页）
(function () {
  "use strict";

  // 按语义权重设计的 23 条规律中文触发特征库
  // 每个规则支持多个 detector：re 匹配句中值得注意的片段，tip 给出针对该片段的转换提醒，weight 控制排序权重
  const DETECTORS = [
    {
      ruleId: "P16", // 连词只用一个（成对关联词优先级最高，防硬伤）
      patterns: [
        {
          re: /(?:虽然|尽管|虽说|明明|就算|哪怕)[^。！？；]{1,36}?(?:但是|但|可是|却|不过|还是|也)/g,
          weight: 10,
          tip: "中文成对关联词（虽然…但 / 就算…也）→ 英文只能留 1 个连词！写了 Although / Even if 后，绝不能再写 but（可加副词 still）。"
        },
        {
          re: /(?:因为|由于|既然)[^。！？；]{1,36}?(?:所以|因此|于是|才)/g,
          weight: 10,
          tip: "中文「因为…所以」成对出现 → 英文严禁双写！保留 Because 就删掉 so，保留 so 就删掉 Because。"
        },
        {
          re: /除非[^。！？；]{1,24}?(?:不然|否则)/g,
          weight: 10,
          tip: "「除非…不然」同属双连词陷阱 → 英文用了 Unless（= if not），后面绝不能再加 or / otherwise。"
        },
        {
          re: /不是[^。！？；]{1,24}?而是/g,
          weight: 8,
          tip: "「不是…而是…」是合法平行对比结构，直接对应 not A, but B。"
        },
        {
          re: /虽然|尽管|就算|哪怕|除非/g,
          weight: 5,
          onlyIfRuleNotHit: true,
          tip: "从属连词（Although / Even if / Unless）引导从句后，主句开头绝不再加 but / so。"
        }
      ]
    },
    {
      ruleId: "P19", // “把”字句翻转
      patterns: [
        {
          re: /把(?![伞椅子刀火把握手戏脉])(?=[一-龥a-zA-Z0-9])/g,
          weight: 9,
          tip: "英文没有「把」字 → 删掉「把」，先把后面的动词提到前面再跟对象；表办妥可用 get + 宾语 + 过去分词（如 get it fixed）。"
        }
      ]
    },
    {
      ruleId: "P21", // “让”字怎么分
      patterns: [
        {
          re: /让(?:ai|gpt|codex|deepseek|gemini|豆包|他们|我们|咱们|同学|舍友|室友|朋友|老师|导师|别人|他|她|它|我|你)/gi,
          weight: 9,
          tip: "中文「让」绝不能一律翻成 let！派活给 AI/服务方用 have…do / get…to do；请朋友帮忙用 ask…to do；放行允许才用 let。"
        },
        {
          re: /让人/g,
          weight: 7,
          tip: "先看「让」的真实关系：准许放行才用 let，引发状态或情绪用 make，积极助力用 help。"
        }
      ]
    },
    {
      ruleId: "P23", // 口语退路与转折词
      patterns: [
        {
          re: /反正|大不了|总不能/g,
          weight: 9,
          tip: "高频口语心理词别逐字查字典：反正 → anyway / either way；大不了 → worst case；总不能 → there's no way / can't possibly。"
        },
        {
          re: /本来(?:就|打算|想|不想|没|是|定)?/g,
          weight: 8,
          tip: "区分两种「本来」：原计划被打断用 was gonna（无需再翻“本来”）；原本打一开始就如此用 in the first place。"
        },
        {
          re: /算了|干脆|索性|横竖|顶多/g,
          weight: 8,
          tip: "妥协建议「干脆……算了」→ 固定用 might as well just …；放弃纠结用 Forget it / Oh well。"
        }
      ]
    },
    {
      ruleId: "P20", // 程度与结果补语
      patterns: [
        {
          re: /[听看找买用吃睡起赶抢装打下连登搜记想弄搞拿搬走停拉换读说写学记住][不得](?:见|到|着|了|上|完|开|出来|进去|下去|过来|懂|住|清|下|过|及)/g,
          weight: 9,
          tip: "可能补语（V不得/不了/不上）→ 英文把能力否定提前，拆成 can't + 动词；物件不配合（打不开/弄不动）用 won't + 动词。"
        },
        {
          re: /(?:吓|累|气|笑|急|饿|困|耗|跑|写|说|做|打|拉|卖|长|离|起|来|用|改|讲|听|看)得[^，。！？；,\s]{1,8}/g,
          weight: 8,
          tip: "「V 得……」程度/结果补语 → 英文不能在动词后直接粘补语，按情况拆成动词 + 副词、so…that 结果句或 too…to。"
        },
        {
          re: /比[^，。！？；,\s]{1,6}都?(?:清楚|快|慢|好|差|多|少|高|低|贵|便宜|方便|难|简单)/g,
          weight: 7,
          tip: "程度比较补语 → 英文用副词/形容词比较级 + than…（如 remember it better than I do），注意补全及物宾语。"
        }
      ]
    },
    {
      ruleId: "P14", // 真假设与假假设
      patterns: [
        {
          re: /要不是|要是没|如果没有|换做|换成|早知道|早点知道/g,
          weight: 9,
          tip: "反事实假设（与过去或现在事实相反）→ 英文必须把时态往过去退格（If I hadn't…, I would've… / If I were…, I would…）。"
        },
        {
          re: /要是[^，。！？；]{1,14}就好了/g,
          weight: 9,
          tip: "「要是……就好了」表与现实相反的愿望 → 用 I wish + 过去式/could（如 I wish I could…）。"
        },
        {
          re: /如果|要是|假如|倘若|万一/g,
          weight: 7,
          tip: "先给条件站队：真有可能发生用一般现在时（if 从句绝不加 will）；纯属脑补反事实再退过去时。「万一」常用 What if…。"
        }
      ]
    },
    {
      ruleId: "P01", // 形式主语 it
      patterns: [
        {
          re: /下雨|下雪|打雷|刮风|阴天|天黑|天亮|太冷|太热|很冷|很热|降温|升温|起雾/g,
          weight: 8,
          tip: "天气/冷暖/环境无施动者 → 英文主语槽位不能空，开口第一个词直接说 It's …（rain 本身已含天气，勿说 weather is raining）。"
        },
        {
          re: /(?:增大|增加|降低|减少)[^，。！？；]{1,8}(?:难度|成本)|方便(?:多了|很多|很多了)?/g,
          weight: 8,
          tip: "形式宾语黄金句型 → 拆成 make / find + it + 形容词 (easier / harder / convenient) + (for sb.) to do。"
        },
        {
          re: /无所谓|没关系|挺舒服|太舒服|很难|太难|不容易|很麻烦|挺麻烦|有必要|没必要|很重要|值得|花[了过]?[一二两三四五六七八九十半\d几多]|弄[了一]?[晚天小时分钟]/g,
          weight: 6,
          tip: "讲评价、耗时或内容太长时，先用 It's … / It takes … 占住主语位，把真正笨重的动作甩到句尾。"
        }
      ]
    },
    {
      ruleId: "P22", // 口语推测刻度
      patterns: [
        {
          re: /应该差不多|看着好像|听着好像|感觉好像|说不定|大概率|八成|多半|估计|看来|好像|似乎|没准|可能|大概/g,
          weight: 8,
          tip: "别把所有推测全翻成 Maybe！按把握刻度选词：十拿九稳 I bet / must，按理应该 should，大概率 probably，看迹象 looks/seems like，说不定 might just。"
        }
      ]
    },
    {
      ruleId: "P15", // 过去时更客气
      patterns: [
        {
          re: /能不能|能否|可不可以|麻烦|帮我|帮忙|请问|想问|问一下|方便的话|好不好意思|提个.{0,2}建议|是不是太/g,
          weight: 8,
          tip: "请人帮忙或委婉提建议 → 把 can / will / want 往过去退半格变成 Could you / Would you / I was wondering if…，留出礼貌缓冲。"
        }
      ]
    },
    {
      ruleId: "P09", // 万能动词
      patterns: [
        {
          re: /按照[^，。！？；]{1,8}来|照着[^，。！？；]{1,6}来/g,
          weight: 9,
          tip: "「按照…来」别直译成 according to…come！按动作换成 go with / stick to / follow。"
        },
        {
          re: /弄[好完出清不咋啥]|弄一[下晚天]|搞[不定懂出大活]|搞个|整[一治个明白]|办理/g,
          weight: 8,
          tip: "「弄/搞/整」是中文万能泛动词 → 别一律翻成 do / make，按真实画面换成 build / fix / sort out / figure out / wrap up。"
        }
      ]
    },
    {
      ruleId: "P10", // 小动词加介词
      patterns: [
        {
          re: /穿上|脱下|脱掉|打开|关上|关掉|连上|断开|拉满|调出来|挤下来|挤在一块|抽身出来|弹出来|收进来|拿出来|放进去|放回去|划掉|删掉|退出|重启|脱口而出/g,
          weight: 8,
          tip: "带空间方向感的日常动作 → 英文用基础小动词 + 空间介词（put on / turn on / pull up / crank up / pop up）；开关电器和软件模式勿用 open。"
        }
      ]
    },
    {
      ruleId: "P11", // 去掉名词外壳
      patterns: [
        {
          re: /处于[^，。！？；]{1,8}状态|增大[^，。！？；]{1,8}难度|有效率|有难度|有必要|有道理|没问题|出问题|啥情况|基本情况|说话方式/g,
          weight: 8,
          tip: "中文抽象外壳词（状态/情况/难度/有+名词）→ 英文先剥壳，直接还原成鲜活动词或形容词（what's going on / feel off / tricky / efficient）。"
        },
        {
          re: /情况|状态|方面|趋势|形式|途径|进行|实现|开展|作出/g,
          weight: 6,
          tip: "遇到「情况/状态/方面/进行/实现」先试着删掉不翻，让里面的真动作或形容词直接露面。"
        }
      ]
    },
    {
      ruleId: "P06", // 修饰语放后面
      patterns: [
        {
          re: /(?:我在|网上|闲鱼上|超市|隐藏在|图书馆|手机上|电脑上)[^，。！？；的]{1,10}的(?![一不没还已很太真都就也])[\u4e00-\u9fa5a-zA-Z]{1,5}/g,
          weight: 9,
          tip: "长串「……的 + 核心词」→ 英文 180° 倒序：先把「的」后面的核心名词抛出来，再把前面修饰变成从句、分词或介词短语挂在右边。"
        },
        {
          re: /(?:买的|说的|写的|做的|找到的|搜到的|下载的|叫[\u4e00-\u9fa5a-zA-Z]{1,8}的|没有[\u4e00-\u9fa5]{1,6}过的)(?:那[个本件款些位]|这[个本件款些位]|(?![一不没还已很太真都就也打用])[\u4e00-\u9fa5]{1,4})/g,
          weight: 7,
          tip: "带动作的前置定语（「买的/搜到的/叫…的 + X」）→ 英文先说核心名词 X，再把修饰语挂到后面。"
        }
      ]
    },
    {
      ruleId: "P03", // 去掉话题外壳
      patterns: [
        {
          re: /出现一种[^，。！？；]{1,6}就是|有一种情况|关于[^，。！？；]{1,10}|[^，。！？；]{1,6}方面/g,
          weight: 8,
          tip: "中文爱先抛话题框（关于…/…方面/出现一种…就是）→ 英文直接剥掉外壳，锁定真正发出动作的主语。"
        },
        {
          re: /(?:^|[，,；;]\s*)(?:我?这|那)[个家件款位块趟次]?[\u4e00-\u9fa5a-zA-Z]{1,6}(?:我|你|他|她)/g,
          weight: 8,
          tip: "中文双名词话题起手（把对象顶在句首再说「我…」）→ 英文只留施动者作主语，把对象挪回动词或介词后面。"
        }
      ]
    },
    {
      ruleId: "P02", // 让事情当主语
      patterns: [
        {
          re: /决定|影响|导致|引发|引起|造成|害得|搞得|逼得|给我吓|让我惊喜|让我.{1,4}(?:变|白|累|烦|开心|难受)/g,
          weight: 7,
          tip: "不必句句拿「我/我们」开头 → 谁真正引发了结果，就让那件事或动名词（Doing sth.）直接坐主语位驱动动词。"
        }
      ]
    },
    {
      ruleId: "P04", // 补全省掉的主语
      patterns: [
        {
          re: /(?:^|[，,；;]\s*)(?:就是因为|是因为|而是因为|不是因为)/g,
          weight: 8,
          tip: "逗号后绝不能裸写 is because！删掉 is 直接接 because，或另起一句补主语说 That's because / It's not that…。"
        },
        {
          re: /^(?:不知道|感觉|觉得|睡不够|不够用|用的久|刚点|做好了|改好了|弄好了|装好了|解决了|没电了|用完了|只要|一旦)/g,
          weight: 7,
          tip: "中文这里自然省略了主语 → 英文每个带时态的分句必须补齐主语（I / 泛指 you / it / they），或切为完成/被动状态。"
        }
      ]
    },
    {
      ruleId: "P05", // 只留一个谓语
      patterns: [
        {
          re: /(?:去|来|回去|跑去|出门)[^，。！？；,\s]{0,5}(?:买|吃|看|拿|取|找|问|查|改|做|办|修|送|接|玩|喝|学)/g,
          weight: 8,
          tip: "连动结构（去某地做某事）→ 英文单句只留 1 个带时态的谓语（如 I'm heading to…），后面表目的的动作加 to 降级（to grab…）。"
        },
        {
          re: /打开[^，。！？；]{0,5}(?:发|看|改|调)|找个时间|忙着[^，。！？；]{1,6}(?:在|站|坐|写)|为了[^，。！？；]{1,10}(?:失去|放弃|去|把)|发微信让|打电话让/g,
          weight: 8,
          tip: "一句话叠了多个动作 → 先挑 1 个核心谓语，其余动作按关系降级：目的加 to，同时伴随或自然结果变 -ing，先后平级用 and。"
        }
      ]
    },
    {
      ruleId: "P07", // 结论先说
      patterns: [
        {
          re: /^(?:因为|由于|如果|要是|假如|昨天|今天|明天|刚才|以后|以前|在[\u4e00-\u9fa5]{1,6}[里上中前后])[^。！？]{4,}[，,]/g,
          weight: 7,
          tip: "中文习惯把原因/条件/时间地点铺垫在句首 → 说英文试着把逗号后的主句结论提到最前面先说，状语顺手挂在句尾更不易卡壳。"
        },
        {
          re: /(?:昨天|今天|刚才|晚上|中午|明天)在[\u4e00-\u9fa5]{1,6}/g,
          weight: 6,
          tip: "中文把时间和地点全压在动词前面 → 英文先说主干动作，句尾按「地点在前、时间在后」顺排。"
        }
      ]
    },
    {
      ruleId: "P08", // 补全宾语
      patterns: [
        {
          re: /(?:退了|关了吧|关了|带上|发给我|发我|用不了|用不到|没看到|找不到|处理了|不想买|不用管|不改|就改|组成一句话)(?=[，。！？；,\s]|$)/g,
          weight: 8,
          tip: "中文靠语境省掉了「它/它们」→ 英文及物动词后绝不能空着收尾，必须补齐 it / them / any / one。"
        },
        {
          re: /(?:原来的|旧的|新的|好的|坏的|另一个|第一个|最后一个)(?=[，。！？；,\s]|给|退|处理|删|改|$)/g,
          weight: 6,
          tip: "中文「旧的/原来的」后面没名词 → 英文需补上代词 one / ones（如 the old ones / that one）填满宾语槽位。"
        }
      ]
    },
    {
      ruleId: "P12", // 冠词与单复数
      patterns: [
        {
          re: /软件|信息|建议|设备|代码|进展|进度|作业|素材|材料|精力|家具|行李|新闻|经验/g,
          weight: 7,
          tip: "高频不可数名词（software / information / advice / code / material / energy）→ 严禁加 a 或复数 -s！"
        },
        {
          re: /同一个|最[上下前后左右]面那个|一个|几个|一些|几篇|好多|无限的/g,
          weight: 5,
          tip: "名词安检：首次泛指单数加 a/an，双方特指或配 same 锁死 the（the same…），泛指一类直接用复数 -s。"
        }
      ]
    },
    {
      ruleId: "P13", // 时态是镜头
      patterns: [
        {
          re: /昨天|前天|刚才|刚刚|上次|去年|上个月|上周|当时|那时候|以前|之前/g,
          weight: 7,
          tip: "带有明确过去时间点（yesterday / just now / last time）→ 镜头锁死一般过去时 did，严禁用 have done。"
        },
        {
          re: /已经|还没|还没有|终于|刚[把点做买吃喝收发]/g,
          weight: 7,
          tip: "强调动作截止此刻结果已经生效（已经/还没）→ 首选现在完成时 have done / haven't … yet。"
        },
        {
          re: /正在|一直在|一般都|平时|明天|待会|一会|到时候|下周/g,
          weight: 5,
          tip: "按画面镜头选时态：正在持续用 be doing，日常习惯用一般现在时，面向未来用 will / be going to。"
        }
      ]
    },
    {
      ruleId: "P17", // 句子之间的衔接
      patterns: [
        {
          re: /这样|而且|并且|不过|不然|否则|另外|顺便|所以|于是|反而/g,
          weight: 6,
          tip: "口语黄金衔接钩子：这样 → That way；而且 → Plus / Besides；温和转折「不过」→ 句尾挂 though；不然 → Otherwise。"
        }
      ]
    },
    {
      ruleId: "P18", // 语气分寸
      patterns: [
        {
          re: /一下|一下子|要不要|咱俩要不|要不|赶紧|有点|稍微/g,
          weight: 7,
          tip: "中文靠「一下/要不/有点」软化棱角 → 英文动词前垫 Just，名词前加 quick（a quick look），提议用 Why don't we，降调用 a bit。"
        },
        {
          re: /(?:吧|呢|呗|哈|啊)(?=[？?！!。，,\s]|$)/g,
          weight: 5,
          tip: "英文没有句尾语气助词「吧/呢/哈」→ 确认核实用句尾 right? / huh?，叮嘱用 Make sure you…。"
        }
      ]
    }
  ];

  const STOP_CHARS = new Set(
    "的一是在不了有和人这中大为上个国我以要他时来用们生到作地于出就分对成会可主发年动同工也能下过子说产种面而方后多定行学法所民得经十三之进着等部度家电力里如水化高自二理起小物现实加量都两体制机当使点从业本去把性好应开它合还因由其些然前外天政四日那社义事平形相全表间样与关各重新线内数正心反你明看原又么利比或但质气第向道命此变条只没结解问意建月公无系军很情者最立代想已通并提直题党程展五果料象员革位入常文总次品式活设及管特件长求老头基资边流路级少图山统接知较将组见计别她手角期根论运农指几九区强放决西被干做必战先回则任取据处队南给色光门即保治北造百规热领七海口东导器压志世金增争济阶油思术极交受联什认六共权收证改清己美再采转更单风切打白教速花带安场身车例真务具万每目至达走积示议声报斗完类八离华名确才科张信马节话米整空元况今集温传土许步群广石记需段研界拉林律叫且究观越织装影算低持音众书布复容儿须际商非验连断深难近矿千周委素技备半办青省列习响约支般史感劳便团往酸历市克何除消构府称太准精值号率族维划选标写存候毛亲快效斯院查江型眼王按格养易置派层片始却专状育厂京识适属圆包火住调满县局照参红细引听该铁价严".split(
      ""
    )
  );

  function cleanCn(s) {
    return String(s || "").replace(/[\s，。,.!！?？、；;：:“”"'‘’（）()…\-—~～]/g, "").toLowerCase();
  }

  function makeBigrams(str) {
    const s = cleanCn(str);
    const set = new Set();
    for (let i = 0; i < s.length - 1; i++) {
      set.add(s.slice(i, i + 2));
    }
    return set;
  }

  function makeRareChars(str) {
    const s = cleanCn(str);
    const set = new Set();
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (!STOP_CHARS.has(ch)) set.add(ch);
    }
    return set;
  }

  // 构建统一例句索引（合并 23 篇规律里的 230 条原话 + 30 条表达互动卡）
  let cachedIndex = null;
  function getExampleIndex() {
    if (cachedIndex) return cachedIndex;
    const C = window.CONTENT;
    const map = new Map(); // normCn -> entry

    // 先装入「表达」互动卡（便于检索命中时直接跳去拆词块练习）
    (C.express || []).forEach((item, exIdx) => {
      const key = cleanCn(item.cn);
      if (!key) return;
      map.set(key, {
        cn: item.cn,
        en: item.en,
        note: item.spine,
        ruleIds: Array.isArray(item.rules) ? item.rules.slice() : [],
        expressIdx: exIdx,
        bigrams: makeBigrams(item.cn),
        rareChars: makeRareChars(item.cn),
        norm: key
      });
    });

    // 再装入 23 篇规律里的全部原话实例（230 条）
    (C.rules || []).forEach((r) => {
      (r.examples || []).forEach((ex) => {
        const key = cleanCn(ex.cn);
        if (!key) return;
        const existing = map.get(key);
        if (existing) {
          if (!existing.ruleIds.includes(r.id)) existing.ruleIds.push(r.id);
          if (!existing.note && ex.note) existing.note = ex.note;
          // 如果规律里的英文带重点加粗，优先用带加粗的版本
          if (ex.en && ex.en.includes("**")) existing.en = ex.en;
        } else {
          map.set(key, {
            cn: ex.cn,
            en: ex.en,
            note: ex.note || "",
            ruleIds: [r.id],
            expressIdx: null,
            bigrams: makeBigrams(ex.cn),
            rareChars: makeRareChars(ex.cn),
            norm: key
          });
        }
      });
    });

    cachedIndex = Array.from(map.values());
    return cachedIndex;
  }

  // 解析重叠高亮区间：保留不重叠、权重更高或更精准的词块标注
  function resolveHighlights(rawHits) {
    // 优先短小精准且权重高的词块，避免一个超长关联词整句吞掉里面的具体词（如把、一下、估计）
    const sorted = rawHits.slice().sort((a, b) => {
      const aLong = a.end - a.start > 14 ? 1 : 0;
      const bLong = b.end - b.start > 14 ? 1 : 0;
      if (aLong !== bLong) return aLong - bLong;
      if (b.weight !== a.weight) return b.weight - a.weight;
      return a.start - b.start;
    });

    const chosen = [];
    for (const h of sorted) {
      // 超长跨越型匹配（如“虽然……但是”）拆成首尾两个精准高亮词，不遮挡句中其他词！
      const overlap = chosen.some((c) => h.start < c.end && h.end > c.start);
      if (!overlap) chosen.push(h);
    }
    return chosen.sort((a, b) => a.start - b.start);
  }

  function analyze(rawText) {
    const text = String(rawText || "").trim();
    const C = window.CONTENT;
    const ruleMap = new Map((C.rules || []).map((r) => [r.id, r]));

    if (!text) {
      return { text: "", highlights: [], matchedRules: [], matchedExamples: [] };
    }

    const rawHits = [];
    const ruleBuckets = new Map(); // ruleId -> { rule, score, triggers: Set, tips: Set }

    for (const det of DETECTORS) {
      const ruleObj = ruleMap.get(det.ruleId);
      if (!ruleObj) continue;

      for (const pat of det.patterns) {
        if (pat.onlyIfRuleNotHit && ruleBuckets.has(det.ruleId)) continue;
        pat.re.lastIndex = 0;
        let m;
        while ((m = pat.re.exec(text)) !== null) {
          const phrase = m[0];
          if (!phrase) {
            pat.re.lastIndex++;
            continue;
          }
          // 若「所以/不过」已被 P16 成对连词吃掉，则不再在 P17 重复计数
          if (det.ruleId === "P17" && (phrase === "所以" || phrase === "不过") && ruleBuckets.has("P16")) {
            continue;
          }
          const start = m.index;
          const end = start + phrase.length;

          // 如果是成对关联词超长跨句匹配，把首尾关键词单独做成高亮片，既精准又不覆盖句中其他重点词
          if (det.ruleId === "P16" && phrase.length > 8) {
            const headM = phrase.match(/^(?:虽然|尽管|虽说|明明|就算|哪怕|因为|由于|既然|除非|不是)/);
            const tailM = phrase.match(/(?:但是|但|可是|却|不过|还是|也|所以|因此|于是|才|不然|否则|而是)$/);
            if (headM) {
              rawHits.push({
                start,
                end: start + headM[0].length,
                phrase: headM[0],
                displayPhrase: tailM ? `${headM[0]}…${tailM[0]}` : headM[0],
                ruleId: det.ruleId,
                weight: pat.weight + 2,
                tip: pat.tip
              });
            }
            if (tailM) {
              rawHits.push({
                start: end - tailM[0].length,
                end,
                phrase: tailM[0],
                displayPhrase: headM ? `${headM[0]}…${tailM[0]}` : tailM[0],
                ruleId: det.ruleId,
                weight: pat.weight + 2,
                tip: pat.tip
              });
            }
          } else if (det.ruleId === "P07" && phrase.length > 10) {
            // 句首状语只高亮开头的引导词/时间词
            const leadM = phrase.match(/^(?:因为|由于|如果|要是|假如|昨天|今天|明天|刚才|以后|以前|在[\u4e00-\u9fa5]{1,6}[里上中前后])/);
            if (leadM) {
              rawHits.push({
                start,
                end: start + leadM[0].length,
                phrase: leadM[0],
                displayPhrase: leadM[0] + "…",
                ruleId: det.ruleId,
                weight: pat.weight,
                tip: pat.tip
              });
            }
          } else {
            rawHits.push({
              start,
              end,
              phrase,
              displayPhrase: phrase,
              ruleId: det.ruleId,
              weight: pat.weight,
              tip: pat.tip
            });
          }

          if (!ruleBuckets.has(det.ruleId)) {
            ruleBuckets.set(det.ruleId, {
              rule: ruleObj,
              score: 0,
              triggers: new Set(),
              tips: new Set()
            });
          }
          const b = ruleBuckets.get(det.ruleId);
          b.score += pat.weight;
          const labelPhrase =
            det.ruleId === "P16" && phrase.length > 8
              ? (() => {
                  const h = phrase.match(/^(?:虽然|尽管|虽说|明明|就算|哪怕|因为|由于|既然|除非|不是)/);
                  const t = phrase.match(/(?:但是|但|可是|却|不过|还是|也|所以|因此|于是|才|不然|否则|而是)$/);
                  return h && t ? `${h[0]}…${t[0]}` : phrase.slice(0, 8);
                })()
              : phrase.length > 12
              ? phrase.slice(0, 12) + "…"
              : phrase;
          b.triggers.add(labelPhrase);
          b.tips.add(pat.tip);
        }
      }
    }

    const highlights = resolveHighlights(rawHits);

    // 整理命中的规律，按相关度降序（同分按规律顺序 01..23）
    const matchedRules = Array.from(ruleBuckets.values())
      .map((b) => ({
        rule: b.rule,
        score: b.score,
        triggers: Array.from(b.triggers).slice(0, 4),
        tips: Array.from(b.tips)
      }))
      .sort((a, b) => b.score - a.score || Number(a.rule.num) - Number(b.rule.num));

    // ---------- 检索个人例句库（260 条原话） ----------
    const qNorm = cleanCn(text);
    const qBigrams = makeBigrams(text);
    const qRare = makeRareChars(text);
    const matchedRuleScoreMap = new Map(matchedRules.map((mr) => [mr.rule.id, mr.score]));
    const triggerWords = [];
    matchedRules.forEach((mr) => {
      mr.triggers.forEach((tr) => {
        const cleaned = cleanCn(tr.replace(/…/g, ""));
        if (cleaned.length >= 1 && cleaned.length <= 6) triggerWords.push(cleaned);
      });
    });

    const index = getExampleIndex();
    const scoredExamples = [];

    for (const ex of index) {
      let score = 0;
      const sharedRuleIds = [];
      const sharedTerms = [];

      // 1. 精确包含或高度重合
      if (qNorm.length >= 4 && (ex.norm.includes(qNorm) || qNorm.includes(ex.norm))) {
        score += 30;
      }

      // 2. 共同命中的核心规律加分（确保结构同类例句优先浮现）
      for (const rid of ex.ruleIds) {
        const rs = matchedRuleScoreMap.get(rid);
        if (rs) {
          score += Math.min(rs, 12) * 1.1;
          sharedRuleIds.push(rid);
        }
      }

      // 3. 共同的规律触发词（如用户和原话都用了“把”“估计”“虽然…但”“算了”）
      for (const tw of triggerWords) {
        if (tw.length >= 2 && ex.norm.includes(tw)) {
          score += 5;
          if (!sharedTerms.includes(tw)) sharedTerms.push(tw);
        } else if (tw.length === 1 && "把让得吧".includes(tw) && ex.norm.includes(tw)) {
          score += 3;
        }
      }

      // 4. 中文 Bigram 词汇重叠
      let biHits = 0;
      for (const bg of qBigrams) {
        if (ex.bigrams.has(bg)) {
          biHits++;
          if (!sharedTerms.includes(bg) && sharedTerms.length < 4) sharedTerms.push(bg);
        }
      }
      score += biHits * 6;

      // 5. 关键实词字符重叠
      let rareHits = 0;
      for (const ch of qRare) {
        if (ex.rareChars.has(ch)) rareHits++;
      }
      score += rareHits * 2.5;

      if (score >= 6) {
        scoredExamples.push({
          ...ex,
          score,
          sharedRuleIds: sharedRuleIds.length ? sharedRuleIds : ex.ruleIds.slice(0, 2),
          sharedTerms
        });
      }
    }

    // 排序并做规律多样性平衡（避免前 6 条全挤在同一个规律里）
    scoredExamples.sort((a, b) => b.score - a.score);
    const picked = [];
    const ruleCap = new Map();
    for (const item of scoredExamples) {
      if (picked.length >= 8) break;
      const primaryRule = item.sharedRuleIds[0] || "OTHER";
      const cnt = ruleCap.get(primaryRule) || 0;
      // 如果匹配了多条规律，每条规律最多先取 2 条相似原话，让覆盖更全面
      if (matchedRules.length >= 3 && cnt >= 2 && item.score < 28) continue;
      ruleCap.set(primaryRule, cnt + 1);
      picked.push(item);
    }

    return {
      text,
      highlights,
      matchedRules,
      matchedExamples: picked
    };
  }

  window.SentenceMatcher = {
    analyze
  };
})();
