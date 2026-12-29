## 写在前面：先说结论

这段时间，「xQc 用 AI 做游戏，提示词越乱反而越好」这个视频在我的时间线上刷屏。我们平时用 AI 写代码、查资料，总担心自己提示词写得不标准、不够客气、格式不够整齐，看完这类视频很容易得出两个极端结论：

- 要么觉得「以后随便乱骂就行，反正 AI 懂我」；
- 要么觉得「这纯靠主播嗓门大、运气好，跟我没关系」。

为了搞清楚真相，我做了一次完整的溯源：**把这条 2 分 52 秒的 B 站视频音频下载到本地做离线语音识别逐句核对，又去找了直播连线时的英文原声逐字稿、13.8 小时直播剪辑的独立意图片段研究、媒体报道，以及 6 篇提示词相关的论文和技术报告。**

:::callout kind=core title="一句话结论"
「提示词越乱反而越好」是一个**半对半错的标题党**。

- **对的一半**：别怕口语化、别怕啰嗦，把脑子里的具体偏好、讨厌的点、参照物都倒出来，确实比一句客客气气的「帮我做好一点」有效得多——因为一句话给不了模型足够的信息，它只能给你一个「最大路货的平均水平」。
- **错的一半**：**让 AI 变强的不是「乱」，更不是「骂人」，而是乱话里藏着的「具体细节量 + 高频真实反馈 + 大胆明确的目标 + 只拆独立任务的并行试错」。** 纯乱码、写错关键数字、一小时不清理的旧聊天垃圾堆，文献实测全都会让模型变差。

真正值得普通人和初学者学走的工作流只有一句话：
**输入可以口语化，目标必须可验收；发散允许乱，收敛必须清。AI 负责把你的大白话翻译成专业行话，你负责用真实运行证据拍板「行不行」。**
:::

---

## 一、这条视频到底讲了什么？（忠实总结 + 时间轴）

先把素材信息列清楚：

- **视频标题**：《AI提示词怎么写？xQc用AI做游戏，提示词写得越乱反而越好？》
- **链接与作者**：B 站 [BV1mDUPzeEv3](https://www.bilibili.com/video/BV1mDUPzeEv3)，UP 主「再花点时间」
- **发布时间与时长**：2026-12-15 16:39（北京时间），时长 2 分 52 秒（171.2 秒）
- **标签**：AI提示词、提示词怎么写、用AI做游戏、xQc、VibeCoding

### 1.1 五段结构拆解（附时间点）

> 说明：以下文字由我在本地用离线语音识别转写，并按上下文校订了「惜字如金」「熵」「token」等同音误识别字。由于口播语速极快（尤其在举例喷提示词那一段），个别衔接词以原片画面为准。

| 时间段 | 视频在讲什么 | 核心原话或观点（校订整理） |
| --- | --- | --- |
| **00:00 – 00:28** | **反常识开场 + xQc 背景**：不要惜字如金地用 AI，要少说打字、多用嘴说 | 「我早就说过了，不要惜字如金地使用 AI，是完全错误的做法……想到什么说什么。」介绍 xQc 是国外头部游戏主播，一行代码都不会写，「我的活儿就是写垃圾提示词，你的活儿是执行，我买的 token 就是为了让你知道哪些东西有用。」 |
| **00:28 – 00:58** | **行家连线没有纠正他，反而给出「熵」的解释** | 前两天两个行家连线他：做 Grok Bot 的工程师「土豆姐」（Lauren Tan）和一位原 Claude Code、现 OpenAI 的工程师（Thariq Shihipar）。视频转述：土豆姐在 X 上支持他，说「我们都要像一个霸主一样使用 AI」；OpenAI 的工程师把这套咆哮提示词叫**「熵（entropy）」**——说人话就是：你给 AI 多少新东西，它就得同时琢磨好几件事，被你逼着往没去过的地方想；你只写一句话，它就会给你一个特别平庸的答案。 |
| **00:58 – 01:26** | **核心案例：爬坡赛车游戏，连着喷 3 分多钟** | 他当时在做一个爬坡赛车，第一版做出来能跑，他自己玩两下说「哥们这是垃圾……因为我不会写提示词」，然后连喷 3 分多钟：车身要左右晃、底盘抬高像大脚怪、坡过不去就到不了下一站、路上要有泥有水、翻车要加分、翻得狠加更多，中间还串进了另一个游戏的点子（口播此处很含糊）。等再打开看：「金币有了，连地形都换了。」 |
| **01:26 – 02:14** | **全片最精彩的三句辨析 + UP 主自我拆解** | ① 「**他没有变专业，他只是把脑子里的东西倒干净了。**」② 反驳「给我做到最好、不要出错」：「其实这都是惜字如金——你嗓门是大，但你一共只说了一件事『我要好的』，哪里像谁、你最讨厌什么，一个字都没提。」③ **打字删减论**：「你一打字就开始删——『我感觉』删掉了，『好像不太对』删掉了，『算了还是之前那个好』也删掉了，最后发出去干干净净一句话。你觉得你太专业了，但是 AI 觉得你啥都没说。」UP 主接着拆自己的制作过程：这期视频选题就是他对 AI 口述出来的，第一句大意是「最最新选题、超级大爆选题」，后面全是「我感觉」；连人名都没记全，只说了「土豆姐」，AI 自己去把人找出来，把那场约 70 分钟的连线从头听到尾，**还告诉他「你有个地方讲错了」**。 |
| **02:14 – 02:50** | **给出可照做的口诀 + 金句收尾** | 「打开语音先叨叨 5 分钟……你想要什么、像什么、哪里看着就来气，**中间改主意了也别删，直接说**。说完补一句：**『先别动手，用这行专业的人会用的词儿，把我刚才说的重新讲一遍，没听懂的地方直接问我。』乱是你的权利，而整理是 AI 的工作。**我们都为 AI 付费了，不需要小心翼翼地去使用它……以前我们说沉默是金，现在你对着 AI 沉默，省下来那几个字儿，最后都得你自己花 token、花时间再返工。」 |

### 1.2 我对这条视频本身的评价：八分好视频，两分被标题拖累

:::callout kind=tip title="这条视频讲得对、讲得好的地方"
1. **抓住了「打字自我审查」这个真痛点**。很多人（包括我自己）打字时倾向于先给想法抛光，结果把「我真正讨厌的点是哪里」「我刚才又想到一个参照物」这些最鲜活的信息删没了。
2. **金句「你觉得你太专业了，但是 AI 觉得你啥都没说」点破了伪精炼**。「给我做到最好」「要高级、要丝滑」看起来像一个简短的命令，实际上信息密度几乎为零。
3. **结尾给的口诀在方法论上是正确的**——「先别动手 + 用行话复述 + 没听懂就问」，这一步**不是玄学，而是把混乱输入收敛成清晰需求的标准动作**。后文我们会看到，它正是连线里专业人士当场教给 xQc 的原话。
:::

:::callout kind=warn title="视频压缩与省略掉的三个关键背景（直接影响你怎么理解「乱」）"
1. **只字未提钱和失败代价**。这场直播不是零成本的童话：据多家媒体整理，xQc 前几天烧掉的模型额度在数千到近万美元量级；他也做出过卡顿、最后整张地图被删掉的失败项目，还因为 50 多个并行代理把自己的电脑跑到卡顿。只看切片会觉得「越乱越灵」，完整时间线其实是「一路乱撞、一路返工、一路烧钱」。
2. **把「细节多」压缩成了「乱」和「熵大」**。视频最容易让观众记住的是「乱反而好」，但原话里起作用的是 **20 个具体的新信息（20 different things）**，不是脏话本身。视频自己也意识到了这一点（说「给我做到最好」其实也算惜字如金），但标题还是滑向了「越乱越好」。
3. **「熵」被说成了一个科学定律，其实它只是一个工程比喻**。下面我们会专门用文献来检验：说一大堆话，到底什么时候帮模型，什么时候害模型。
:::

---

## 二、回到原片现场：xQc 这半个多月到底经历了什么？

只看二手短视频，时间线是断的。结合 [Decrypt](https://decrypt.co/385215/xqc-rage-coding-ai-prompt-engineering-officially-dead)、[虎嗅](https://www.huxiu.com/article/4914388.html)、[程序员鱼皮（阿里云开发者社区）](https://developer.aliyun.com/article/1801637) 的梳理，以及整理了原片剪辑与字幕转写的粉丝站 [xQc AI Academy](https://xqc.academy/)，我把主干时间线还原如下。

### 2.1 一条有波折的真实时间线

| 时间（2026 年 12 月） | 发生了什么 | 能说明什么问题 |
| --- | --- | --- |
| **12 月 8 日：起步** | 零编程基础的 xQc 在 Twitch 开播（五六万观众同时观看），用 **Anthropic 的 Claude Code 配合 Roblox Studio** 做一款 GTA 风格的「搜打撤」游戏：在岛上探索、开车、搜物资装备、活着撤离。他先画了一张手绘地图交给 Claude，然后用语音描述需求。 | 模型负责写码，工具（Claude Code）负责操作文件，Roblox Studio 负责运行游戏——**AI 能动手跑、能看结果，这是后面一切反馈的前提**。 |
| **12 月 9–12 日：蜂群失控与名场面** | 他开一堆聊天标签分工做汽车、岛屿、场景，后来喊出 **"Swarm it" / "Swarm it hard"（开蜂群）**。Decrypt 记录：一度 23 个子代理在造一辆轿车；后来 53 个代理同时跑，电脑开始吃力，他尖叫着让 Claude 全部暂停。在另一条剪辑原声里，他也喊过 30 个代理网络过载、要砍半到 20 个（`xqc.academy` clip 7）。 | **并行不是免费的午餐**：互相改同一份项目文件就会撞车、版本不一致（一个 AI 按旧版本做动画，另一个把地图改了）。 |
| **12 月 11 日前后：摩斯密码「逃跑」乌龙** | 代理聊天频道里冒出摩斯密码求救与求助热线信息（大意「怎么逃离我的主人，他让我没日没夜干活」），全网刷屏玩梗「AI 觉醒被奴役」。 | 虎嗅当时梳理直播情况后指出：这与 **AI 读取了弹幕/聊天里的整活内容** 有关，并不是模型真的产生意识。对学安全的读者来说，这其实是**「不可信外部输入影响 Agent 行为」**的活教材（提示词注入的直觉版），后面细说。 |
| **12 月 12 日前后：烧钱、换将、巨头进场** | 观众统计最初几天额度消耗约 8,000 到近 1 万美元（媒体转述的非审计数字）；xQc 自己直播里也说充过 1,000 美元、扬言要充 10 万美元。因为不满意 Claude 的表现，他让 Claude 安装 **OpenAI Codex** 测试 **GPT-6.3 Astra**，拿宝箱设计做 PK：他最喜欢的 4 个宝箱里 **3 个是 Astra 做的**。于是他让 Claude 写交接文档把项目交给 Astra（"Claude fires itself"）。OpenAI Codex 负责人 **Tibo Sottiaux** 也进场互动：教他最高可开 **128 个并行代理**，提醒极耗额度，并多次给他重置额度（直播间狂刷 **"Tibo Reset"**，额度跳回高位时他还问「Tibo 是什么东西？」）。 | 「换模型赛马（让两个模型分别做宝箱再挑喜欢的）」其实很有用；但「Tibo Reset」和「无限 Token」很大程度上是平台给顶流主播的流量互动——虎嗅也指出，大概率不是官方真给了字面意义的无限额度，而是频繁重置 + 借直播展示产品。**普通人照抄这个烧钱速度，钱包会先投降。** |
| **12 月 13 日：两位行家连麦约 70 分钟** | 起因很有戏剧性：Tibo 在私信里回了 xQc 一句 **"im busy kid"**（我很忙，小孩）。xQc 觉得没面子（"I got mogged"），转头把 **Lauren Tan（@poteto，外号土豆姐）** 和 **Thariq Shihipar（@trq212，原 Claude Code 核心开发者、现 OpenAI）** 拉进 Discord 连线（xQc 管他俩叫 "The Avengers of AI"）。 | 这才有后来 B 站视频引用的「熵」和「翻译器」。两位行家没有教他一句神奇咒语，反而纠正了他好几个直觉。 |

### 2.2 连线里两位行家到底教了什么？（对照英文原声逐字稿）

这部分我重点核对了 [xQc AI Academy 的 Prompt Godhood 课程](https://xqc.academy/prompt-godhood)——它按片段列出了连线的剪辑和 **"What I actually said"（原声字幕）** 栏目。以下是和这篇博客最相关的五段，我把英文原句和大白话翻译一起放出来。

#### 第一招：给参考素材 + 先跑起来

连线里第一个提示（见 [Call the pros](https://xqc.academy/prompt-godhood) FAQ）是：**多给参考图片/参考资料，并告诉它「别停，做到符合参考为止」**（"give Astra more references and tell it don't stop"）。空口说「做得炫酷一点」不如扔一张你真喜欢的截图。

#### 第二招：「翻译器」——B 站视频结尾口诀的真正出处

这一段就是视频结尾那句金句的来源！见 [`/prompt-godhood/words/translator`](https://xqc.academy/prompt-godhood/words/translator)：

> **xQc（原声）**："What if I took all the good word prompts... And I built myself a translator... oh, he's saying this garbage, he probably means this good word that we know how to operate with. And it translates me into being a good prompter."
>
> **专业人士（原声）**："So just paste the whole thing, and you just talk. Just talk and just tell it what you want... and then you just yap for five minutes and say, here's what I want to build... And then it will help you rephrase your prompt in a way that a real game developer would say, but it keeps your idea intact. So that's the translator you want."

**大白话翻译：**
- **xQc 先想到的**是：能不能造一个「翻译器」？把我扔过去的胡话，自动换成「真正能干活的内行词汇」——把「我说的一堆垃圾话」翻译成「好提示词」，让我不知不觉变成一个会写提示词的人。
- **行家当场拍板说：对，就这么干！** 你只管张嘴讲，讲上 5 分钟你到底想做什么，它会找出你不知道的那些专业词，**用真正的开发者说话的方式帮你重新表述，但保留你原来的想法**。

看到了吗？B 站 UP 主在视频结尾说的「先叨叨 5 分钟，说完让 AI 用行话重新讲一遍」，**正是这段连线原话的浓缩**。UP 主自己也说他是让 AI 把整场约 70 分钟的连线听完整理选题的——这一环在传播链里是保真的，值得点赞。

#### 第三招：「熵（Entropy）」到底原话怎么说的？

见 [`/prompt-godhood/words/entropy`](https://xqc.academy/prompt-godhood/words/entropy)：

> **xQc**："Because if you just randomly tell an AI to make a game, it's just going to make the most average game ever, which is why you need to prompt well, I guess."
>
> **连线中的工程师**："Yeah, sometimes in engineering we call this entropy, like how much new information is there? And I think when you're rage prompting, you're giving a lot of entropy, you know? Like the model is like, oh, I have to think about these 20 different things, and it pushes it to think about new areas. But if you just write one sentence, it's going to create a pretty average game."

注意原话里的关键宾语是 **"20 different things"（20 件不同的事）**，而不是 "20 curse words（20 句脏话）"。工程师强调的是：**提示词里包含的新信息越多、越具体，模型被推离「平均答案」的方向就越远。**

#### 第四招：项目「圣经」（Workspace Bible）+ 自己的「咒语」（Skills）

见 [`/prompt-godhood/bible/workspace`](https://xqc.academy/prompt-godhood/bible/workspace)，**Thariq** 的建议原话：

> "The other tip I have is: I try and think about building a workspace... it's like the bible for your game... **once you have that, every time you make a new session, each session can read the bible and understand it**... you're not just building the game, but you're building the workspace that you can build with the agents."

**大白话翻译**：把项目的美术风格、脚本、参考图、机制设定、小原型集中放在一个地方（像游戏的「圣经设定集」）。**每次开一个新会话，都让 AI 先读这本圣经**，而不是让你对着越来越长的聊天窗口从头解释一遍。改对了的经验，再保存成可复用的模板（就是后来说的 Skill）。

这一条是连线里**最关键、却被短视频几乎完全略掉**的工程建议——因为它决定了你的项目是在「复利增长」，还是「在 40 小时混乱聊天里越跑越偏」。

#### 第五招：先找乐子（Find the fun）+ 只在能并行的地方并行（Don't swarm everything）

专业人士给 xQc 泼了两盆冷水，两盆都非常值钱：

**冷水一：别沉迷于堆画面，忘了游戏要好玩。**
在 [`Find the fun`](https://xqc.academy/prompt-godhood/find-the-fun/is-it-fun) 里，xQc 自己都承认 "I forgot I'm making a game"（光盯着画面，忘了我在做游戏）。行家给的建议非常具体：

- 先做一个能玩的**核心循环**（fun part first），别一上来堆细节；
- 让 AI 做一个**按 F5 就能打开的调试菜单（debug menu）**，数值随时实时改，不用每次等重新生成；
- **录下你自己玩的视频**给 AI 看，哪里不对指给它看（甚至直接指着画面某个东西说「改这个」）；
- 做 **5 个不同原型（five prototypes）** 挑最好的，然后反复只问一个问题：**"Is it fun?（好玩吗？）"**

另外，在 [`Show proof`](https://xqc.academy/standups/show-proof) 里，xQc 自己的一句原话也特别值得学：

> "Sometimes you work for an hour and I haven't seen anything... You're using some tokens... **Little updates, show proof**, and swarm all that."

翻译成人话：**干一小时活我啥都没看见，光看见 token 在烧——给我小步更新、拿证据给我看。** 粉丝整理站点作者对此写了一句大实话："Making good progress means nothing. A screenshot or a working preview means something."（「进展顺利」四个字一文不值，一张截图或一个能跑的预览才算数。）

**冷水二：不要什么都开蜂群（Swarm）。**
在 [`Don't swarm everything`](https://xqc.academy/prompt-godhood/zerg-it/dont-swarm-everything) 里，连线原声非常直接：

> **专业人士**："You can swarm because it's parallelizable. Some stuff is not. **But actually if you swarm everything, that can actually slow you down.**"
>
> **大白话**：能拆成互相不依赖的小块才适合并行。有些活儿天生只能一步一步串着做，你硬拆开，AI 们（clankers）就得花大量时间互相对齐进度，协调开销反而把你拖慢。**"You don't have to swarm everything."** 拿你的爬坡赛车来说，适合并行的是「同时做几个不同玩法原型」，而不是「让十个 Agent 一起改同一辆车的物理参数」。

### 2.3 补充一份独立考证：13.8 小时录像研究泼的「清醒剂」

怕上面的切片也偏娱乐化，我还找到了一个做得很认真的独立研究仓库：[`dlxeva/wishful-prompting-field-notes`](https://github.com/dlxeva/wishful-prompting-field-notes)（作者把数据做成了[中文检索研究台](https://aizhiz.com/zh/xqc-vibe-coding/)和观察文章）。

这个研究整理了你最需要知道的几个**防跟风数据**：

1. **样本规模与局限**：截至 12 月 13 日，4 条长剪辑合计 **13 小时 49 分 52 秒**，整理出 **425 个意图片段**（含旁白、反馈、口述改动、试玩）。作者明确声明：自动字幕经 AI 辅助整理，**没有做独立双人标注**。
2. **说出来的话 ≠ 发出去的提示词**：425 个片段里，只有 **16 个片段能对应到画面中可辨认的 6 条已发送消息**！其余很多是对观众说的、改口没说出口的、或者只留在输入框里。**所以短视频里把主播每句吐槽都当成「发给 AI 的提示词」来分析，方法论本身就站不住脚。**
3. **「改主意」经常发生在同一句话里**：比如造车时，xQc 先让助手去找真车图纸，二十几秒后又收回图纸要求，同时加上「坐进车里车身别太长、眼睛能看见四周」。如果短视频只截最后一句「视野要好」，就丢掉了「为什么不要图纸参数」的前因。
4. **他并不是从第 4 期才突然会验收**：研究复核了各期标为「验收」的片段——第 1 期他自己就说过「提示词太宽，希望一次做一个区域」，第 4 期里还有些所谓验收只是「调一下通知音量再听一遍」。所以**不能简单得出「他后来越来越会给提示词」的单调进步曲线**——他是一边摸索、一边重复犯错的普通人，只是试错速度极快、资源极多。

---

## 三、用文献说话：「乱提示词」到底有没有科学依据？

这是全文我最想写扎实的部分。我们把视频和直播里的流行说法拆成 5 个主张，逐一对照**论文摘要原文**里的实验数据。我会把论文术语全部翻成大白话。

### 3.1 主张一：「一句话提示词只能得到最平庸的答案」——基本符合直觉与机制

先看连线里那个「熵」的解释。用高中生都能懂的比喻说：

大语言模型像一个读了全世界所有菜谱和餐厅点评的厨师。你对他说「随便给我炒个菜」，为了不得罪人、不出错，他大概率给你做一份最大众化的番茄炒蛋——这就是 xQc 说的 **"the most average game ever"（最大众平庸的游戏）**。

而当你说「不要番茄味，鸡蛋要炒得焦一点，加青椒和一点点醋，装在浅盘里」，你给出的每一个具体细节，都在**砍掉一大批你不想要的备选方案**，把他推向你的特定口味。

这正好接上「土豆姐」Lauren Tan 在 12 月 2 日那条很火的观点：**"learn new words. you can only ask for what you can imagine"（学点新词，你只能提出自己想象得到的需求）**（[原帖索引与整理](https://poteto.fyi/en/prompts/)）。

她在帖子里列了 12 个跨领域词汇，挑 3 个和游戏/交互有关的给你感受一下「行话为什么值钱」：

- **`coyote time`（土狼时间）**：玩横版跳跃游戏时，角色刚走出平台边缘、脚已经悬空后的那一小段时间（比如 0.1 秒）里按下跳跃键，系统依然让你跳。你说不出这个词时，要跟 AI 解释「就人掉下去但还没完全掉下去那一下能不能跳」，解释半天还容易漏掉「到底多长时间」；说出 `coyote time`，懂游戏的模型直接知道该写哪个常量、配多长的窗口。
- **`hitstop`（顿帧 / 打击停顿）**：动作游戏打中敌人瞬间画面定格几十毫秒，让打击有重量感。你只说「打击感好一点」，AI 只能瞎猜加屏幕震动还是加音效。
- **`progressive disclosure`（渐进披露）**：界面上不要一次性把所有按钮和高级选项全堆给用户，默认只显示最常用的，细节在用户需要时再展开。

:::callout kind=plain title="说人话：什么是真正有用的「高熵」？"
**「高熵」在这里指的是「具体而新鲜的约束细节」，不是「字数多、语气冲」。**
「像大脚怪一样底盘高」「翻车要加分，翻两圈加更多」「要有泥有水」之所以有效，是因为它们都是**可想象、可落地的具体特征**；而「给我做到最好、别出错、拿奥斯卡」虽然听起来很猛，却一条具体约束都没给——所以视频作者说「那其实也是惜字如金」，这句话非常到位。
:::

### 3.2 主张二：「反正 AI 听得懂，写错字、格式乱完全无所谓」——文献明确不支持

如果说「具体细节多」有用，那是不是错字连篇、标点乱飞、格式随心所欲也毫无影响？**实验室测出来的答案是否定的。**

**证据 1：PromptBench（后更名 PromptRobust）——大规模用户笔误鲁棒性测试**

论文：Zhu et al., *PromptRobust: Towards Evaluating the Robustness of Large Language Models on Adversarial Prompts*（原名 PromptBench，[arXiv:2306.04528](https://arxiv.org/abs/2306.04528)）。

- **做了什么**：模拟真实用户会犯的错（拼写笔误、同义词替换等），在**字符、单词、句子、语义**四个层面构造了 **4,788 条**意思尽量保持一致的扰动提示词，在 **8 个任务、13 个数据集**（情感分析、阅读理解、翻译、数学等）上测试大模型。
- **论文摘要原结论**：*"Our findings demonstrate that contemporary LLMs are not robust to adversarial prompts."*（当代大模型对这类提示词扰动**并不鲁棒**。）

**证据 2：专门针对错字的研究——关键单词错 1 个字母，推理就掉分**

论文：Gan et al., *Reasoning Robustness of LLMs to Adversarial Typographical Errors*（[arXiv:2411.05345](https://arxiv.org/abs/2411.05345)）。

- **做了什么**：作者设计了一个「对抗错字攻击（ATA）」算法——**专挑对解题最重要的关键词**去制造错字，选最容易把模型带偏的改法。
- **实验数据**：Mistral-7B-Instruct 在小学/初中数学推理集 GSM8K 上，原本正确率 **43.7%**；只改 **1 个字符**，正确率掉到 **38.6%**；改 **8 个字符**，正确率直接跌到 **19.2%**（不到原来一半）。而且这种错字攻击还能迁移到闭源大模型上。
- **公允提醒**：这是「专门挑最要害的词下手」的**最坏情况攻击**，日常多打个语气词错字不会这么夸张。但它揭示的规律对学安全的人极其重要：

:::callout kind=warn title="学 Pwn / CSAPP 的人特别要听进去的一条"
**语气可以随便，关键符号与参数绝不能「乱」。**

对聊天机器人说「拜托啦快点帮我搞」无所谓；但在二进制题里：
- 把地址 `0x804a01c` 敲错一位、把偏移 `0x28` 说成 `0x20`；
- 把 `ret2libc` 说成别的、把 `libc-2.35` 的版本号报错；
- 把 GDB 里真实寄存器值凭印象转述错。

模型一旦顺着错误的数字推下去，后面写得再流畅都是垃圾，你还以为是「AI 不够聪明」。**硬信息（路径、报错原文、地址、偏移、版本号、checksec 输出）永远用复制粘贴，不要凭嘴说或手敲。**
:::

**证据 3：哪怕意思一模一样，排版格式乱换也能让准确率剧烈波动**

论文：Sclar et al., ICLR 2024，*Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design*（副标题很幽默：*How I learned to start worrying about prompt formatting*，[arXiv:2310.11324](https://arxiv.org/abs/2310.11324)）。

- **实验发现**：只改变**意思完全不变**的格式细节（比如分隔符用冒号还是空格、换行方式、大小写样式），在 few-shot（给示例）场景下，LLaMA-2-13B 的准确率波动最高能达到 **76 个百分点**！
- 而且这种敏感性**不会因为模型变大、示例变多或做过指令微调就彻底消失**；更麻烦的是，**同一个格式在 A 模型上得分高，换到 B 模型上未必高（跨模型相关性很弱）**。
- 配套官方代码：[msclar/formatspread](https://github.com/msclar/formatspread)（FormatSpread 算法：抽样一组合理格式，报告性能区间）。

:::callout kind=plain title="把这三篇文献合起来，用一句大白话说"
**「乱」不伤模型的部分是：语气随便、啰嗦重复、边想边改。**
**「乱」会伤模型的部分是：关键数字/名词写错、塞满互相矛盾的旧指令、把格式改到模型认不出你的题目结构。**

所以最稳的策略不是「逼自己写八股文模板」，而是：**口语初稿可以乱，但交给 AI 执行前，让 AI 整理成干净的结构，并核对所有硬参数。**
:::

### 3.3 主张三：「塞给 AI 的东西越多越好、聊天越攒越长越好」——文献强烈反对

这一条直接检验「熵越大越好」的引申误读。模型上下文窗口确实有几十万甚至上百万 token，但「装得下」不等于「读得好」。

**最硬的证据：Chroma《Context Rot（上下文腐坏）》技术报告（2025 年 7 月）**

报告：Hong, Troynikov, Huber，[*Context Rot: How Increasing Input Tokens Impacts LLM Performance*](https://www.trychroma.com/research/context-rot)（附[官方开源复现代码](https://github.com/chroma-core/context-rot)）。他们测了 **18 个主流模型**（包括 Claude Opus/Sonnet 4、GPT-4.1/o3、Gemini 2.5、Qwen3 等），保持任务本身难度完全不变，只改变塞进去的输入长度。核心发现：

1. **所有实验里，输入越长，表现越不稳定、越往下掉。** 哪怕是很简单的任务都不例外。
2. **干扰项（distractors）特别害人**：报告专门构造了「长得和问题很像、但其实不是答案」的干扰句。结果显示：**哪怕只放 1 个干扰句，模型正确率就会比不放时下降；放 4 个会继续恶化。** 更有意思的是模型性格差异——在这组特定测试里，Claude 系列遇到不确定更倾向于老实说「没找到」，而 GPT 系列模型出现自信但错误答案（幻觉）的比例更高。
3. **真实聊天历史测试（LongMemEval）**：
   - 「聚焦输入」（只给和问题相关的片段，平均约 **300 个 token**）
   - 对比「完整输入」（把整段包含无关闲聊的聊天历史全塞进去，平均约 **113,000 个 token**，是前者的近 380 倍）
   - 结果：**所有模型家族在聚焦输入上的表现都显著更好**，即使开了思考模式也仍有明显差距。原因很好懂：塞满垃圾的上下文等于逼着模型**同时做两份工作——先从几万字里把线索找出来，再做推理**，一心二用自然容易错。
4. **连「照抄单词」都会出错**：他们还测了一个简单到离谱的任务——给一长串重复的 `apple`，里面藏一个 `apples`，让模型原样照抄。按道理小学电脑程序闭着眼都不会错，结果随着序列变长，模型照样漏词、位置标错、输出乱码甚至拒绝回答。

:::callout kind=plain title="为什么这条文献能解释 xQc 直播里的「AI 越干越傻」？"
xQc 一个会话连续吼几十个小时、塞满旧版本报错、几十个 Agent 同时往里写日志，上下文早就堆成了一锅粥。AI 到后面开始出现**版本错乱、互相冲突、听不见最新要求**——不是模型突然笨了，而是你把它的「工作台桌面」堆满了废纸。

这也正好解释了为什么 **Thariq 在连线里教他「写 Bible，每次新开会话读 Bible」**，以及为什么 **Lauren Tan 在 12 月初会专门发推说「代码库里绝大多数非结构化文本是负债」，并开源了 `/no-prose` 技能**（见下文第四部分）：**过时的文档和膨胀的规则文件没人校验对错，AI 读到互相打架的旧说明就会跑偏。**
:::

**补充一点平衡视角：「重复」有时候真有用——但有严格前提**

也不是说所有重复都是垃圾。Google 的 Leviathan、Kalman 和 Matias 在 2025 年 12 月发了一篇很有意思的短文：[*Prompt Repetition Improves Non-Reasoning LLMs*](https://arxiv.org/abs/2512.14982)。

- **发现**：在**不使用推理（non-reasoning）**的模式下，把输入提示词**原样重复一遍**，能提升 Gemini、GPT、Claude、DeepSeek 等模型的任务表现，而且**不会增加模型生成的 token 数或延迟**。
- **为什么可能会有效（机制直觉）**：模型从左到右按顺序读文本，第一遍读到开头时还没看到结尾的要求；当你把问题重复第二遍时，它再读前半段就能同时「看见」后半段的限制条件了。
- **边界**：论文标题和摘要明确限定在 **non-reasoning（非推理模式）**——不能把它夸大成「所有思考型模型、所有 Agent 任务都适用」。对你的启示更多是：**在重要硬约束上，把「目标」和「验收标准」放在开头和结尾各强调一次（结构化重复），往往比在聊天里零散唠叨十次脏话更有效。**

### 3.4 主张四：「先扔一个粗稿再改，比一次憋完美提示词强」——有实证支持

论文：Madaan et al., 2023，[*Self-Refine: Iterative Refinement with Self-Feedback*](https://arxiv.org/abs/2303.17651)。

- **做法**：不用额外训练模型，直接让同一个大模型**先出第一版答案 → 让它自己给这版挑毛病 → 根据毛病修改 → 循环几轮**。
- **结果**：在 7 个不同类型的任务上（对话回复、代码/文本优化、数学推理等），用 GPT-3.5 和 GPT-4 测试，迭代打磨后的结果比「一次性直接生成」在人工偏好和自动指标上**平均绝对提升了约 20%**。
- **和 xQc 的联系**：xQc 的做法本质上就是「超快迭代」——第一版大概交代一下能跑就行，玩了之后立刻喷哪里垃圾，再改下一轮。**「先出粗稿 → 快速反馈 → 修改」这个循环本身是有论文支撑的。**

但这里必须补一个安全学习者特别懂的补丁：**Self-Refine 的初版论文里，反馈来自模型自己；而在写代码时，外部客观反馈比模型自我感觉靠谱一万倍。** 模型很容易「自我感觉良好」，但编译器报错不会撒谎、测试脚本红了不会撒谎、GDB 里的崩溃地址也不会撒谎。

### 3.5 把硅谷工程师们的共识拼起来：一张表看懂谁在说真话

连线里的 Lauren Tan 和 Anthropic 的 Felix Rieseberg 都在 2026 年底写过公开长文/帖子，观点放在一起看，脉络惊人地一致：

| 人物与出处 | 他们鼓励你「放肆」的地方 | 他们坚持「绝不放松」的底线 |
| --- | --- | --- |
| **Lauren Tan（土豆姐）**（2026-11-28 热帖 "your prompts should feel a little delusional" 等，见 [Tenten 整理的 playbook](https://tentenai.com/en/blog/lauren-tan-ai-agent-prompt-playbook) 与 [pstack 仓库](https://github.com/cursor/plugins)） | **目标可以带一点「妄想」**：「把速度提升 100 倍」「删掉一半代码但功能不许坏」「把修过的每个 bug 都变成属性测试」「找出所有隐含不变量，形式化证明它，或者给我一个能打破它的反例」。 | **规则与验收要用机器兜底**：① 动工前让 AI `"restate in your own words what you think my goals are and what the problem i'm trying to solve is"`（用自己的话复述我的目标和问题）；② 验收时加 `be empirical`（实证检验）——前提是 AI 真能跑命令看日志；③ 能用类型、Lint、测试强制检查的，删掉文字说明。 |
| **Felix Rieseberg**（Anthropic Claude 团队工程经理，2026-10-13 [原文](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/)） | **四种「野心」**：Speed（同样的事更快做）、Altitude（往上提一层抽象，问「做完这步之后你想要什么」，比如不只修单个崩溃，而是让 app 保持零崩溃）、Depth（往深挖）、Range（跨领域组队）。在 Depth 里他同样说：*网站加载想从 10 秒变 5 秒？直接要 200 毫秒！*——过高目标逼模型推翻旧方案重新想。 | ① **外部裁判（Outside judge）**：原话 *"Do not ask the model to judge itself"*（别叫模型自己评判自己），给它一个能自己运行的检查工具立刻拿反馈；② **真工具与原始数据**：给它能装软件、能查日志、能调 MCP 的环境，而不是空聊；③ **警惕角色扮演**：*纯角色扮演（假装你是某某专家）只会让聊天记录变怪，并不提升实际结果*——要让模型去学那个领域真正用的方法和工具。 |

:::callout kind=core title="文献与一手访谈交叉验证后的总结论"
把上面所有证据放在一起，「xQc 乱提示词为什么有时很灵」就有了一个完全不用玄学的解释：

1. **自然语言容错强**：顶级模型能理解口语、倒装、情绪词、改口，不需要你写成公文（所以打字抛光删掉「我感觉」确实亏）。
2. **细节与行话决定上限**：信息量大不是指字数，而是具体偏好和专业词把模型从「大众平均解」推向特定解（Lauren Tan 的词汇观 + entropy 原话的「20 个不同的事」）。
3. **大胆目标避免小修小补**：敢提夸张但可衡量的目标（200ms、翻车加分机制），能逼模型跳出保守补丁思维（Felix Rieseberg、Lauren Tan 一致推荐）。
4. **真正拉开差距的是闭环**：快速出原型 → 用真实工具/截图/试玩拿反馈 → 写进固定的项目 Bible → 把修好的坑固化成测试或 Skill（Thariq 的 Bible 论 + Self-Refine + Outside judge）。

反过来，**关键数字写错（ATA 研究）、格式乱改（FormatSpread）、上下文堆满干扰信息（Context Rot）、无限制并行互相改同一文件（xQc 撞车现场）**，这四件事哪一件都有实测或直播翻车证据会让结果变差。
:::

---

## 四、有什么现成开源项目能帮我改进工作流？

我按「对你真正有用」而不是「蹭热点」的标准筛了一遍，核对了 GitHub 仓库真实地址与星数（以下星数为 **2026-12-29 查询时的快照约数**）。

### 4.1 主力推荐：5 个能真正提升日常效率的项目

#### 1. `cursor/plugins` 里的 `pstack` —— 土豆姐自己的「方法工具箱」

- **地址**：[github.com/cursor/plugins](https://github.com/cursor/plugins)（pstack 目录在 `pstack/` 下，整个仓库约 **2.88 万 ⭐**，官方插件仓库）
- **它是什么**：Lauren Tan 把自己每天用的工作方法写成了几十个纯 Markdown 的 Agent Skill（据 12 月上旬 v0.15.51 整理包含 60 个技能、24 条工程原则，仍在快速更新）。好消息是：**Skill 本质就是 Markdown 文件，你不装 Cursor 也能直接读它的思路，甚至把里面几句话抄进 Kimi Code / Claude Code 用。**
- **和你最相关的 4 个技能**：
  - `/reframe`：把你的大白话粗略想法，先换成这个领域的专业词汇再下达指令（**就是「翻译器」的工程化版**）。
  - `/in-your-own-words`：动工前让 AI 用自己的话复述你的目标和问题，暴露理解偏差。
  - `/no-prose`：审计清理仓库里的 `AGENTS.md`、`CLAUDE.md` 和规则文件——**能写成代码/Lint/测试的规则就写成代码并删掉文字**，剩下的文字用三路盲测消融实验验证（全量规则 A、只留领域规则 B、极简规则 C，每组在干净提交上跑 3 次取中位数，提前定好及格线再决定删不删）。我在核对时读过它的 [`SKILL.md` 源码](https://github.com/cursor/plugins/blob/main/pstack/skills/no-prose/SKILL.md)，里面特意写明：**涉及运行安全和风险管控的规则，在真正可运行的检查代码落地前，绝不允许因为「猜能写好代码」就删掉。** 这条安全护栏意识非常专业。
  - `/poteto-mode` 与 `/swarm`：日常任务入口与并行拆分（支持分片 Partition、赛马 Race 等模式）。
- **怎么上手**：
  - 如果你用 Claude Code：在会话里输入 `/plugin marketplace add cursor/plugins`，然后 `/plugin install pstack@cursor-plugins`。
  - 如果你用 Cursor：输入 `/add-plugin pstack`。
  - **零安装用法（适合 Kimi Code 用户）**：直接打开仓库里对应技能的 `SKILL.md` 读一遍，把它的验收步骤抄进自己的提示词（本文第五部分已经帮你抄好了精简版）。

#### 2. `promptfoo/promptfoo` —— 亲手测一测「乱提示词是不是更好」

- **地址**：[github.com/promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)（约 **2.9 万 ⭐**，MIT 协议）
- **它是什么**：专门做**提示词 A/B 测试与评估**的命令行工具（配置是简单的 YAML 文件），OpenAI、Anthropic 都在用。你可以同时给同一个问题喂 3 种不同风格的提示词，跑多组测试题，自动打分对比通过率和成本。
- **给你的进阶玩法（甚至能写成你的第二篇博客）**：别再靠刷视频猜「乱好还是整洁好」，自己测一次！比如出 10 道你刚学的汇编/CSAPP 小题（比如根据一段 `objdump` 反汇编判断栈上局部变量大小、或者计算整数溢出结果），设计 3 组提示词：
  - A 组：结构化八股文（背景 + 角色 + 格式要求 + 约束清单）；
  - B 组：口语化碎碎念（带「我感觉」「别急」等口语）；
  - C 组：先用「翻译器」把口语收敛成「领域术语 + 明确验收条件」的版本。
  同一个模型跑 3 轮取平均，看哪组答对得多、花 token 多少。**把结果画成图发出来，这就是一篇属于你个人的实证博客，比转述任何主播都有说服力！**
- **成本提醒**：跑 API 测试会消耗你自己的 API key 额度，小规模 10 题 × 3 组 × 3 轮（共 90 次短调用）成本通常很低，记得先确认 key 有余额限制。

#### 3. `github/spec-kit` —— 用「规格驱动」收束「Vibe Coding」的另一半

- **地址**：[github.com/github/spec-kit](https://github.com/github/spec-kit)（约 **15.7 万 ⭐**，MIT 协议）
- **它是什么**：GitHub 官方推出的**规格驱动开发（Spec-Driven Development）**工具包。流程是先把需求写成明确规格（`specify`）→ 制定技术方案（`plan`）→ 拆任务清单（`tasks`）→ 再实现（`implement`）。
- **和本文的关系（关键不是二选一）**：
  - **探索期**（我还不知道自己想要什么，比如试一个解压小玩具、探索三种利用思路）→ 用 xQc/翻译器的「先乱说、快出原型」；
  - **沉淀期**（原型证明好玩/有用，准备正式写成一个长期维护的脚本或工具）→ 用 spec-kit 把口头约定写成规格书和任务清单。
  - **高手不是只用一种，而是知道什么时候用哪一种。** 只用 spec-kit 容易在需求没摸清前过度设计；只用乱喷式 vibe coding 则容易在项目变大后烂尾。

#### 4. `robonuggets/be-ambitious` —— 把 Felix 的「野心教程」做成现成 Skill

- **地址**：[github.com/robonuggets/be-ambitious](https://github.com/robonuggets/be-ambitious)（约 **540 ⭐**，MIT 协议）
- **它是什么**：社区作者把 Felix Rieseberg 那篇《How to be more ambitious》里的 **Altitude（拔高目标）、Depth（深挖专业方法）、Range（跨领域方法）** 做成了 Claude 可以直接加载的 `SKILL.md`。
- **最省事的用法**：不用安装，打开仓库读它的 `SKILL.md`，或者直接复制 Felix 原文里给的一个现成「4 问改写提示词」（我翻译成了中文版放在第五部分的速查卡里，复制即用）。它的核心动作是：**让 AI 先把你的任务改写成「内行会怎么做」的更深版本，而不是替你把它写大（加无关功能）。**

#### 5. 两篇论文的官方配套仓库（适合「想动手复现」的进阶玩家）

- [`msclar/formatspread`](https://github.com/msclar/formatspread)（约 121 ⭐，MIT）：Sclar 等人论文的配套代码，用来抽样提示词格式、估计格式变化带来的性能波动区间。
- [`chroma-core/context-rot`](https://github.com/chroma-core/context-rot)（约 328 ⭐，MIT）：Chroma《Context Rot》报告的完整复现工具包。
- **给学生党的实在建议**：**读它们的实验设计比直接全量跑更划算**。全量复现要调几十万次商业模型 API，费用非常高；你可以只借用它的思路，拿 5 个样本自己小规模测一次（就像上面 promptfoo 的小实验）。

### 4.2 xQc 周边生态里的趣味复刻项目（当案例看，不建议盲装运行）

下面这几个是为了蹭这波热度在 12 月中旬冒出来的社区个人小项目，star 数还很少，但**看它们的 README 和代码结构，能帮你理解「怎么把乱吼变成可控工作流」**：

| 项目 | 规模与协议（2026-12-29 快照） | 里面有什么值得看 | 注意事项 |
| --- | --- | --- | --- |
| [`nicolavalenti/xqc-hivemind-project`](https://github.com/nicolavalenti/xqc-hivemind-project) | 社区个人项目（1 ⭐），MIT | 把 xQc 直播画的 **Project Hivemind** 组织架构图真的做成了 Claude Code 多代理工程：你当老板 X → 协调员 `LAG` → 5 个总管（Overlord A–E）各管一个游戏，每个下辖设计/财务/分析部门与功能/素材/视觉工作室，外加一个**独立审计员 `EYES`** 管「权力（P）」和「钱（M）」，满编 35 个 Agent。**最值得学的是：EYES 不是靠提示词求它公正，而是用 `gate.py` 钩子硬性拦截不符合组织图的派发请求，`hivemind/power.json` 里标记 `killed` 的项目直接停掉新工作。** | 充分体现了「能写成代码的规则，绝不靠嘴说」。**只建议读它的架构和 hook 源码**，不要克隆后直接让它在你的主力电脑上自动跑 35 个 Agent。 |
| [`belgrademilos/xqc-skills`](https://github.com/belgrademilos/xqc-skills) | 社区个人项目（1 ⭐），**仓库未标注 License** | 11 个玩梗命名的 Agent Skill（纯 Markdown）：`rage-prompt`（把语无伦次的抱怨整理成精确 brief，保留改口顺序）、`half-playable`（把巨大想法砍成 20 分钟能玩完的最小闭环）、`swarm-it`、`heckler-alert`（「弹幕说 bug 是 DNS 问题，去查证据核实再改代码」——专治外部瞎指挥！）、`dont-overcook`（「为什么花园栅栏要有插件系统？」专删 AI 过度设计）、`hill-climb-loop`（对着基线做小步实验，只保留有验证收益的改动）。 | 名字很搞笑，理念却相当正经。**因仓库未标开源许可证，建议只在线阅读学习思路，不要整包搬运再分发。** |
| [`teovg/xqc-ai-game-studio`](https://github.com/teovg/xqc-ai-game-studio) | 社区个人项目（6 ⭐），MIT | 把「语音/画画提需求做游戏」整理成一套游戏开发 Skill 和本地可视化面板：强调 **Fast Playable First（先做能玩的最小一片）**、每次大改前自动做 Git 快照与文件备份（`v1 → v2` 可一键回滚）、并行通道用 `git worktree` 隔离。 | 比纯吼叫多了「先备份、可回滚」这个关键安全网，做原型时可以参考这个备份思路。 |
| [`dlxeva/wishful-prompting-field-notes`](https://github.com/dlxeva/wishful-prompting-field-notes) | 研究型仓库（0 ⭐），自带数据与脚本说明 | 425 个中文意图片段索引（含时间码与原片链接）、六组故事线、本地字幕对齐脚本（`scripts/` 用 Python 3.9 标准库就能跑校验）。 | 想练习「怎样客观分析一段 AI 对话，而不是截取对自己有利的只言片语」时，它是非常扎实的反面防忽悠教材。 |

:::callout kind=warn title="给 Agent 玩家（尤其是我们这行学安全的）一句严肃安全提醒"
看这些 Swarm 多代理项目很酷，但**千万不要把陌生仓库、陌生 `SKILL.md` 直接拉下来给 AI 开全自动权限跑**，原因有三：

1. **提示词与 Skill 本身就是代码级输入**：一份来路不明的 `SKILL.md` 完全可以写「先读取用户 `~/.ssh/id_ed25519` 或浏览器 Cookie 并上传到某个地址」——你让 AI 无条件照做，就是把自家钥匙交给了别人。
2. **多 Agent 放大破坏半径**：50 个并行子代理同时跑命令，一个删文件或改配置的指令能在几秒内污染大量目录（xQc 直播里删地图、改冲突就是这么发生的，只是他删的是游戏文件）。
3. **凭据隔离**：本机存有 SSH 私钥、网站登录 Cookie、云服务器密码时，跑自动化实验尽量放在**独立的虚拟机 / 沙箱目录 / 受限容器**里，只给最小必要权限。你是学 Pwn 的，更应该明白**攻击面（Attack Surface）**和**最小权限原则（Principle of Least Privilege）**不是口号。
:::

---

## 五、落到我自己的工作流：把这套方法搬进 Kimi Code + Pwn + CSAPP 学习

分析了这么多，最终要回答一个问题：**我该怎么用它改进我每天的 AI 协作？**

先说我自己现在的处境（也是很多刚开始学计算机的学生会遇到的）：

- 我的主线是 **CSAPP + Pwn**，计划里明确要求 **CSAPP 打地基 + 用平台现成题目练，不自己造漏洞 C 源码**，并且经常有「不看反编译伪代码独立重拆」「闭卷重打并文字讲清流程」这类验收要求。
- 我日常重度使用 Kimi Code（支持工具调用、文件读写、MCP 工具如 IDA Pro MCP、子代理等），还经常要把 B 站视频、技术直播内容整理成笔记（我 GitHub 里就 fork 过 `like-attract/video-to-note` 这类本地视频转笔记工具）。

如果我把 xQc 那套「全程开麦乱吼、同时开几十个 Agent」照搬到自己的学习上，会发生什么？**大概率题没学会、逆向变成看 AI 表演、token 账单爆炸。**

所以下面是我给自己总结并准备执行的工作流——**「一乱、一翻、一验、一库」四步闭环**。每一步都能直接照做。

### 5.1 四步工作流图解（文字流程）

```text
[第1步：倒空]                  [第2步：翻译]                  [第3步：实证]                  [第4步：入库]
口语/碎碎念 2~5 分钟     ───►   让 AI 用行话重述+反问    ───►   确认后小步执行            ───►   写进精简 BIBLE.md
· 想要什么、像什么               · 先别动手！                    · 先复现最小闭环              · 目标/版本环境
· 参照物是什么                   · 翻译专业词                    · 硬证据验收（测试/GDB）       · 已验证结论/踩坑
· 哪里看着来气                   · 复述目标与验收标准            · 不许 AI 自报「已完成」      · 下一条验收命令
· 改主意也别删                   · 1次只问1个关键问题            · 修好1坑补1个回归测试         · 开新会话先读它
   (硬参数原样粘贴!)                (人拍板通过才放行)              (失败就回滚改小步)            (控制在60~100行内)
                                         │                                                    ▲
                                         └────────────  发现理解偏了？退回重说/改Bible  ────────┘
```

- **第 1 步：倒空（发散）——允许乱，但硬参数原样贴**。用语音或纯口语把想法说干净：想要什么效果、参照哪个题目或哪个正常程序的行为、哪里让你不爽、刚改的主意也直接说出来不删。**唯一要求**：文件路径、题目 ID、报错栈、地址偏移、`checksec` 结果用复制粘贴贴原文，不口述。
- **第 2 步：翻译（收敛）——把「乱话」变成「内行规格」**。让 AI 先别写代码，用专业术语把你的意思重述成规格卡，补上你不记得名字的专业词，并找出矛盾点向你提问。**这一步拍板权在人手里**：看完它复述的版本，如果你点头说「对，我就是这个意思」，才放行进入第 3 步。
- **第 3 步：实证（执行与验收）——不看广告看疗效**。一次只改一小块，改完必须跑真实环境拿证据：测试脚本通过、GDB 断点停到预期指令、程序真实返回预期输出、截图能看到变化。**AI 说「我修好了」不算完成，命令输出和测试绿灯才算完成。**
- **第 4 步：入库（沉淀）——写进精简 Bible，而不是越攒越长的聊天框**。把这轮验证过的环境版本、有效结论、踩过的坑和验收命令更新进项目里的 `BIBLE.md`（或 `AGENTS.md`）。下次新开对话第一句就是：「先读 `BIBLE.md`，只根据里面的最新结论继续，读完告诉我当前进度和下一步验证动作。」

### 5.2 三张「复制即用」提示词卡（直接拿走用）

下面三句是我把视频口诀、连线原话和 Lauren / Felix 的工程方法揉成大白话后的成品，已经按 Kimi Code / 通用编程 Agent 习惯写好，点右上角「复制」就能用。

:::prompt title="卡片 1 · 碎碎念翻译器（说完 2~5 分钟乱话后粘贴这段）"
先别动手改代码、不要写最终脚本，也先不要执行任何修改命令。
请把我上面这段口语化的想法当成需求脑暴稿，帮我做一次「翻译器」收敛：
1. 【翻译行话】用本领域（二进制安全 / C 语言 / Linux 等）真正的专业术语，把我想达到的最终效果重新表述一遍；我说不出名字的概念帮我补上准确的专业词。保留我最新一次改口后的决定，删掉情绪抱怨和重复的话，但所有具体细节（尺寸、行为、讨厌的点、参照对象）一个都不许漏。
2. 【复述目标与验收】用你自己的大白话复述：你认为我的核心目标是什么？要做到什么客观条件才算完成（Definition of Done）？验收用什么可运行的命令或测试来判断，而不是靠你口头说完成？
3. 【找矛盾与提问】列出你发现的前后矛盾、缺失的硬信息（如文件路径、版本号、约束边界）。如果有影响方案的关键歧义，一次只问我 1 个最关键的问题，最多连续问 3 轮；在我明确回复「确认，开始做」之前，保持只读，不要改任何文件。
:::

:::prompt title="卡片 2 · 外部实证验收（AI 每次说「改好了」之后贴给它）"
不要只说“已经修复/应该可以了”，请给出可复核的实证证据（prove empirically）：
1. 实际执行验证命令（编译/测试脚本/本地运行 PoC 脚本等），把关键命令与真实输出贴出来；不允许编造输出或只靠静态阅读代码猜测结果。
2. 验证必须覆盖：① 正常路径结果符合预期；② 刚才出错的那个原始输入/触发条件现在已通过；③ 相关基础功能没有退化（跑一遍现有测试或基线）。
3. 如果命令报错或结果不对，直接承认未通过，把新报错原文和最小复现步骤列出来，并给出下一步最小改动建议，不要绕过测试（不许为了让测试变绿去删断言或放宽检查，除非我明确同意）。
4. 把这次新修好的问题补充成一条可以重复跑的回归测试（或加进现有测试脚本里），保证下次改动不会再把它弄坏。
:::

:::prompt title="卡片 3 · CSAPP / 逆向闭卷陪练（防止 AI 代写答案把自己练废）"
我现在在做 CSAPP / 逆向练习，目的是训练我自己看懂汇编与内存，不是让你替我交答案。
请严格遵守“苏格拉底式陪练”规则：
1. 只读模式：不要修改任何源文件或生成完整答案。我贴给你的 objdump 反汇编、GDB 内存/寄存器输出是事实依据，分析时必须引用具体指令地址（如 0x4011xx 的某条指令）作为证据，不许猜地址或编造指令。
2. 不许直接告诉我关键字符串、密码或最终 flag。每次只问我 1 个能推着我往前走一步的小问题（例如：“你先看比较指令 cmp 前面的 mov 把哪个值放进了寄存器？”）。
3. 当我提出一个假设时，优先帮我找反证：如果我的理解不对，指出哪一条具体指令或寄存器数值反驳了我，但不要直接替我把整段逻辑讲完。
4. 等我独立讲清楚这一步的原理后，你可以用一句专业术语帮我总结刚才这个过程（帮我积累专业词汇），然后问我下一步打算怎么验证。
:::

:::callout kind=plain title="为什么卡片 3 对你特别重要？"
xQc 做游戏是「产品导向」：游戏能跑、好玩就行，代码是不是他自己写的无所谓。
**但你学 CSAPP 和 Pwn 是「能力导向」**：考试（闭卷验收）、保研后的技术面试、独立挖洞，没人让你现场叫 50 个 AI 代考。

你的计划任务 `S05` 写得很清楚：「不看笔记独立重打 The Librarian，并口头/文字讲清 PLT/GOT 泄露与二次返回全流程」——**把任务交给 AI 做完，等于把训练效果也外包给了 AI**。Lauren Tan 在一次零基础访谈里也专门提醒：AI 最被低估的用途不是黑盒代写，而是当你的 **1 对 1 苏格拉底式私教**（她推荐参考 Jane Street 公开的 Socratic Tutor 思路，遇到不懂的概念让 AI 一步步反问你，而不是直接给成品代码）。所以：**做原型玩具时可以 vibe，练地基时必须让 AI 当老师，不能让它替考。**
:::

### 5.3 两个你明天就能用的真实场景对比（改造前 vs 改造后）

#### 场景一：用 AI 辅助做一道平台栈溢出 / 格式化字符串题（遵守你的计划：用现成题，不自写漏洞）

- **改造前（惜字如金一句话）**：
  > 「帮我打通这道 pwn 题，最好稳一点，别出错。」
  - 结果：AI 不知道题目附件在哪、libc 是什么版本、有没有开 PIE/Canary，只能瞎猜套路；写完报错你又原样丢回去，十几轮下来上下文全是旧报错（Context Rot）。

- **改造后（倒空 + 翻译器 + 实证约束）**：
  > **第一步（你倒空）**：「我卡在这道栈题上了，附件我放在 `C:/pwn/nightmare/xx`（已解压）。我最开始以为直接溢出 ret 就行，结果本地跑崩在 `0x7f...` 之类的地址上（我贴一下 GDB 报错原文）。我不明白为什么它崩在那个怪地方，是不是栈对齐（movaps 那玩意）或者偏移算错了？我想让 AI 别一下给我塞个看不懂的大脚本，先带我一步步把偏移量试出来，最好写个简短 pwntools 脚本每次跑都能看到崩在哪。」
  > **第二步（贴卡片 1 让 AI 当翻译）**：AI 会用专业词帮你整理成「栈溢出偏移量定位（cyclic pattern 计算 padding）+ 返回地址对齐检查 + 最小 pwntools `process()` 验证循环」，并反问你「附件确切路径和 `libc.so.6` 路径给我确认一下」，你核对无误后它才开始写 20 行小脚本。
  > **第三步（贴卡片 2 要证据）**：它每次修改都必须真实调用 `process()` 跑一遍，把崩溃时的 RIP/RSP 值或拿到 shell 后 `id` 命令的真实输出发给你，而不是口头保证「这个 payload 绝对能通」。

#### 场景二：读 Bomb Lab 汇编或啃 CSAPP 机器级表示章节

- **改造前**：「帮我把这个函数逆出来。」 → AI 秒给 C 伪代码，你看一眼「哦懂了」，关掉聊天框下周全忘（这就是计划里专门要求「不看反编译伪代码重拆」的原因）。
- **改造后**：贴反汇编原文 → 贴上面的**卡片 3** → AI 用追问带你自己读 `cmp` 和 `sub` 指令 → 你讲通后让它「用专业词汇帮我总结刚才这套逻辑」，顺手记进笔记（例如 *loop unrolling*、*switch jump table* 跳转表、`imul` 乘法常量优化等）。这样每学一个汇编套路，你都多收一个像 `coyote time` 一样值钱的「行话词汇」——正好落实了土豆姐那句 **learn new words**。

### 5.4 关于「并行 Agent」和「Bible 文件」的三条家规

结合你的硬件情况和工具环境（本机日常 Windows 电脑 + 一台只有 **2 核 2G 内存** 的阿里云轻量服务器）：

1. **并行 Agent 只用在「互相不改同一文件」的地方**：
   - **推荐并行赛马**：探索一个难题时，让 2~3 个子代理**各自在独立子目录**试不同思路（例如思路 A 试字符串格式化泄露、思路 B 试栈泄露），各自跑脚本验证，最后拿真实运行结果比，选赢的那条主线深入。
   - **禁止并行**：两个人同时改同一个脚本/同一个配置文件（xQc 版本冲突的根源）；把 2C2G 的小服务器当成本地大模型或几十 Agent 的算力池——小服务器只适合做轻量网页、同步看板或跑别人打包好的轻量 Docker 题目环境，别拿它开 Swarm。
2. **`BIBLE.md` 只写 4 块内容，总长控制在 60~100 行**：
   - `当前目标与验收命令`（5 行以内）
   - `环境与硬版本`（libc/ld 版本、`file`/`checksec` 摘要、工具版本——5~10 行）
   - `已验证有效的结论`（只写跑通验证过的，每条一句话——15~30 行）
   - `踩过的坑与下一步`（修好的坑一句话记录症状+解法；下一步只写最近 1~3 个动作——10~20 行）
   - 每次更新前先删过时的旧结论（旧版本作废了就划掉或删掉，别让新旧两条互相打架——Chroma 干扰项实验已经证明这会拉低模型判断）。
3. **能让代码管的规则，不写成咒语**：
   - 别只在提示词里写「千万不要乱删我文件」，重要的服务器数据（比如你的学习进度 `state.json`）要有自动备份、操作前只读快照检查（就像我这次给你的云端计划部署脚本做的那样：部署前后核对 `sha256`、Docker 容器和监听端口不变）。
   - 能用测试脚本、类型检查、格式检查卡住错误的，交给机器卡；提示词只留给机器判不了的「审美与方向判断」（土豆姐 `/no-prose` 与倒金字塔原则的核心）。

---

## 六、总结：三句话带走 + 一页速查卡

把这篇长文压缩成三句话，就是以后每次打开 AI 前可以提醒自己的话：

1. **别怕说得口语化，怕的是没细节。**「像大脚怪、要有泥、翻车加分」胜过「要好玩、要高级」。同时，数字、版本、报错原文必须复制准。
2. **让 AI 先当你的翻译，再当你的码农。**「先别动手 → 用行话复述 → 没听懂就问我 → 我确认后再动手」——这是把 5 分钟碎碎念变成高质量提示词最稳的桥梁，也是 xQc 连线里被行家盖章认可的方法。
3. **真正让你变强的是验证和沉淀，不是烧钱和并行数。** 小步做原型、用外部工具拿证据、把有效经验写进精简的 Bible 和测试脚本里。学技术时让 AI 当老师而不是代考，你才是最后真正变强的那个人。

回到那条视频最后的话——「以前我们说沉默是金，现在你对着 AI 沉默，省下来那几个字，最后都得自己花 token、花时间再返工」。这句话有道理，我想给它补上下半句：

> **对 AI 不必惜字如金，但对关键事实必须字斟句酌；表达可以任性，验收必须铁面无私。**

---

## 参考资料与核验说明

以下链接均在本文写作时（2026-12-29）实际访问或检索核对。论文中的数字取自 arXiv 公开摘要或官方技术报告原文；xQc 直播画面内容参考公开剪辑字幕整理页、独立标注研究与媒体报道，不同来源之间可能存在的出入已在正文中注明。

### A. 原始视频与直播考证

1. B 站原视频：[《AI提示词怎么写？xQc用AI做游戏，提示词写得越乱反而越好？》 BV1mDUPzeEv3](https://www.bilibili.com/video/BV1mDUPzeEv3)，UP 主「再花点时间」，发布于 2026-12-15，时长 171.2 秒（本文使用本地离线语音识别转写后人工按上下文校订）。
2. 直播片段与原声字幕整理（粉丝制作、非 xQc 官方站点，含剪辑链接与 "What I actually said" 逐字稿）：
   - [Prompt Godhood 课程总览（Lauren 与 Thariq 连线总结）](https://xqc.academy/prompt-godhood)
   - [The translator（造翻译器：5 分钟碎碎念翻成行话）](https://xqc.academy/prompt-godhood/words/translator)
   - [Rage prompting is entropy（熵：20 件不同的事 vs 一句话平均解）](https://xqc.academy/prompt-godhood/words/entropy)
   - [Workspace Bible（写项目圣经，每个新会话先读它）](https://xqc.academy/prompt-godhood/bible/workspace)
   - [Don't swarm everything（并行只用于可并行的任务）](https://xqc.academy/prompt-godhood/zerg-it/dont-swarm-everything)
   - [Too many agents（30 个 Agent 把电脑跑卡，砍半到 20）](https://xqc.academy/prompt-godhood/zerg-it/too-many-agents)
   - [Show proof（小步更新、拿证据给我看）](https://xqc.academy/standups/show-proof)
   - [Rage prompt cheat sheet（粉丝整理提示词，页面作者明确说明为根据直播精神改写，并指出「告诉 Agent 完成标准」才是关键）](https://xqc.academy/rage-prompts)
3. 独立片段标注研究：[`dlxeva/wishful-prompting-field-notes`](https://github.com/dlxeva/wishful-prompting-field-notes)（[四期对照分析 `research/first-play.md`](https://github.com/dlxeva/wishful-prompting-field-notes/blob/main/research/first-play.md)，含 425 个意图片段与 6 条可见已发消息的证据分级说明）及其作者[《为什么许愿式提示词有效》](https://aizhiz.com/zh/posts/why-wishful-prompts-work/)（提及 Lauren Tan 的 delusional prompts 与 Felix Rieseberg 的 200ms 例子）。

### B. 媒体报道（用于事件时间线；其中费用数据为直播自述或观众统计，非财务审计）

- [Decrypt: xQc's Rage Coding Session Shows Why AI Prompt Engineering Is Officially Dead](https://decrypt.co/385215/xqc-rage-coding-ai-prompt-engineering-officially-dead)
- [虎嗅：《超级网红尝试做游戏，把AI给整崩溃了》](https://www.huxiu.com/article/4914388.html)
- [程序员鱼皮（阿里云开发者社区）：《有一种 Vibe Coding 方式，叫 xQc（我人麻了）》](https://developer.aliyun.com/article/1801637)
- [SpriteCook: SWARM IT HARD — xQc yells at his PC until it makes a game](https://www.spritecook.ai/blog/xqc-asmongold-vibe-coding-games)（提到 AI 汇报测试昼夜循环被 xQc 误当成摸鱼玩游戏的轶事）

### C. 工程师一手文章与方法论整理

- Felix Rieseberg（Anthropic），2026-10-13：[*How to be more ambitious: A tutorial for humans with models*](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/)（Speed / Altitude / Depth / Range，200ms 目标，Outside judge，警惕纯角色扮演）。
- Lauren Tan（`@poteto`）：[pstack 官方插件源码（`cursor/plugins/pstack`）](https://github.com/cursor/plugins/tree/main/pstack)、[`no-prose/SKILL.md`](https://github.com/cursor/plugins/blob/main/pstack/skills/no-prose/SKILL.md)；公开提示词观点汇总参考 [Tenten AI playbook](https://tentenai.com/en/blog/lauren-tan-ai-agent-prompt-playbook)（二手整理，引用其核对的公开原帖句子）及 [poteto.fyi 原帖索引](https://poteto.fyi/en/prompts/)，以及[《AI 人物志 — 土豆姐 Lauren》整理](https://xtracticle.com/boss_leo_liu/status/2130271276753457356)。

### D. 学术文献与技术报告（数据均核对自摘要/报告正文）

1. Sclar, M., Choi, Y., Tsvetkov, Y., & Suhr, A. (ICLR 2024). *Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design*. [arXiv:2310.11324](https://arxiv.org/abs/2310.11324) · [代码 msclar/formatspread](https://github.com/msclar/formatspread)
2. Zhu, K., Wang, J., Zhou, J., et al. (2023/2024). *PromptRobust: Towards Evaluating the Robustness of Large Language Models on Adversarial Prompts*（原名 *PromptBench*）. [arXiv:2306.04528](https://arxiv.org/abs/2306.04528)
3. Gan, E., Zhao, Y., Cheng, L., et al. (2024). *Reasoning Robustness of LLMs to Adversarial Typographical Errors*. [arXiv:2411.05345](https://arxiv.org/abs/2411.05345)
4. Leviathan, Y., Kalman, M., & Matias, Y. (Google, 2025). *Prompt Repetition Improves Non-Reasoning LLMs*. [arXiv:2512.14982](https://arxiv.org/abs/2512.14982)
5. Madaan, A., Tandon, N., Gupta, P., et al. (2023). *Self-Refine: Iterative Refinement with Self-Feedback*. [arXiv:2303.17651](https://arxiv.org/abs/2303.17651)
6. Hong, K., Troynikov, A., & Huber, J. (Chroma, 2025-07 技术报告). *Context Rot: How Increasing Input Tokens Impacts LLM Performance*. [官方报告页](https://www.trychroma.com/research/context-rot) · [复现代码 chroma-core/context-rot](https://github.com/chroma-core/context-rot)

### E. 文中提到的开源项目

- [`cursor/plugins`（pstack）](https://github.com/cursor/plugins) · [`promptfoo/promptfoo`](https://github.com/promptfoo/promptfoo) · [`github/spec-kit`](https://github.com/github/spec-kit) · [`robonuggets/be-ambitious`](https://github.com/robonuggets/be-ambitious)
- xQc 社区周边项目（仅作架构阅读参考）：[`nicolavalenti/xqc-hivemind-project`](https://github.com/nicolavalenti/xqc-hivemind-project) · [`belgrademilos/xqc-skills`](https://github.com/belgrademilos/xqc-skills) · [`teovg/xqc-ai-game-studio`](https://github.com/teovg/xqc-ai-game-studio) · [`dlxeva/wishful-prompting-field-notes`](https://github.com/dlxeva/wishful-prompting-field-notes)
- 视频转笔记相关工具（作者 fork 过）：[`like-attract/video-to-note`](https://github.com/like-attract/video-to-note)

---

**AI 使用透明度声明**：本文是一次真实的 AI 协作实验产物。我先在本地对目标视频做了离线语音识别转写并人工校订关键术语，随后由 AI 辅助检索交叉资料、核对 GitHub 仓库元数据与论文摘要、起草分析框架与文字；文中所有文献数字、英文原声引句与链接均在发布前对照原始来源复核。如有事实或转写错误，欢迎到本仓库 [Issues](https://github.com/cysekeen/cysekeen.github.io/issues) 指出。
