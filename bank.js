// 每行一条搭配。方括号标出目标词，下划线标出两句例句的空位。
const bankText = `
#动词与介词
look forward [to] doing sth.|期待做某事|for at on|这里的 to 是介词，所以说 to hearing，不用 to hear。|I look forward _ hearing from you.|我期待收到你的来信。|We look forward _ meeting the team.|我们期待与队员们见面。
depend [on] sth.|取决于某事|in for at|把 on 想成支点。depend on 和 rely on 都有依靠的意思。|Our trip will depend _ the weather.|能否出游取决于天气。|Your final grade depends _ your project.|你的期末成绩取决于这项课题。
succeed [in] doing sth.|成功做成某事|to on for|成功做成用 succeed in doing，设法做成用 manage to do。|She succeeded _ solving the puzzle.|她成功解开了谜题。|Did they succeed _ raising enough money?|他们成功筹到足够的钱了吗？
prevent sb. [from] doing sth.|阻止某人做某事|to of with|prevent、stop 和 keep 都能接 sb. from doing。|The rain prevented us _ going out.|大雨让我们没法出门。|What prevents you _ trying again?|是什么让你没能再试一次？
contribute [to] sth.|促成某事|for in with|to 指向结果，后面可以接名词或动名词。|Daily walks contribute _ better sleep.|每天散步有助于改善睡眠。|Cars contribute _ air pollution.|汽车是造成空气污染的因素之一。
apply [for] sth.|申请某物|in from at|申请的东西用 for，递交申请的机构用 to。|I plan to apply _ a scholarship.|我打算申请奖学金。|You can apply _ a visa online.|你可以在线申请签证。
belong [to] sb.|属于某人|for by at|物品作主语，主人放在 to 后，不用被动语态。|Who does this notebook belong _?|这本笔记本是谁的？|These keys belong _ our coach.|这些钥匙是我们教练的。
focus [on] sth.|专注于某事|at for by|把注意力像镜头一样对准目标，记住 focus on。|Try to focus _ one task at a time.|试着一次专注于一项任务。|This chapter focuses _ climate change.|这一章重点讨论气候变化。
result [in] sth.|导致某种结果|from at with|in 后面是结果，from 后面是原因。|The storm resulted _ several delays.|暴风雨导致了多次延误。|A small error can result _ a big loss.|一个小错误可能造成巨大损失。
result [from] sth.|由某事引起|in for with|结果放句首，from 带出它的来源。|The delay resulted _ heavy snow.|延误是大雪造成的。|Many accidents result _ careless driving.|很多事故源于粗心驾驶。
insist [on] doing sth.|坚持做某事|in for to|on 后接动名词，也可以说 insist that 加从句。|He insisted _ paying the bill.|他坚持要买单。|I insist _ checking every detail.|我坚持核对每个细节。
refer [to] sth.|查阅或提及某物|at with for|查阅字典用 refer to a dictionary，查单词用 look up a word。|Please refer _ the map on page ten.|请查阅第十页的地图。|Which event does the writer refer _?|作者提到了哪件事？
recover [from] sth.|从某事中恢复|of by for|from 带出刚刚经历的疾病、伤害或挫折。|It took weeks to recover _ the flu.|流感过了好几周才好。|The town is recovering _ the flood.|这座小镇正从洪灾中恢复过来。
dream [of] doing sth.|梦想做某事|for to at|表示向往时，把 dream of 和后面的动名词一起读。|I dream _ becoming a pilot.|我梦想成为飞行员。|She dreams _ opening a bakery.|她梦想开一家面包店。
deal [with] sth.|处理某事|in to at|怎么处理可说 how to deal with，也可说 what to do with。|How do you deal _ stress?|你怎样应对压力？|We need to deal _ this problem today.|我们今天得处理这个问题。
object [to] doing sth.|反对做某事|for against on|object 在这里是动词，to 是介词。|Some students object _ wearing uniforms.|一些学生反对穿校服。|I object _ cutting down these trees.|我反对砍掉这些树。
adapt [to] sth.|适应某事|on for at|人适应新环境用 adapt to，改编给某类读者用 adapt for。|It takes time to adapt _ a new school.|适应新学校需要时间。|Animals must adapt _ changes in climate.|动物必须适应气候变化。
consist [of] sth.|由某物组成|in from with|整体在前，组成部分跟在 of 后。也可用 be made up of。|The team consists _ six students.|这个团队由六名学生组成。|The test consists _ three parts.|考试由三部分组成。
remind sb. [of] sth.|让某人想起某事|for to at|想起旧事用 of，提醒去做某事用 to do。|This song reminds me _ home.|这首歌让我想起家。|The smell reminded her _ her childhood.|这种气味让她想起童年。
provide sb. [with] sth.|为某人提供某物|for to of|人放前面用 with，物放前面用 for。|The library provides us _ free Wi-Fi.|图书馆为我们提供免费无线网络。|They provided the hikers _ warm clothes.|他们给徒步者提供了保暖衣物。
mistake A [for] B|把 A 错认成 B|as by with|把某人当成别人，就用 mistake 后接人再接 for。|People often mistake me _ my twin sister.|人们常把我错认成我的双胞胎姐姐。|I mistook the light _ a star.|我把那束光错当成了一颗星星。
accuse sb. [of] sth.|指控某人做了某事|for with on|accuse 配 of，charge 表示指控时配 with。|They accused him _ cheating.|他们指控他作弊。|She was accused _ breaking the rules.|她被指控违反规定。
apologize [to] sb.|向某人道歉|with at from|向谁道歉用 to，为什么道歉用 for。|I must apologize _ you for being late.|我得为迟到向你道歉。|He apologized _ his sister for shouting.|他为大声嚷嚷向妹妹道了歉。
prefer A [to] B|比起 B 更喜欢 A|than with for|记成 prefer A to B，两边的语法形式保持一致。|I prefer reading _ watching TV.|比起看电视，我更喜欢阅读。|She prefers tea _ coffee.|比起咖啡，她更喜欢茶。
#形容词搭配
be proud [of] sth.|为某事感到自豪|in at for|形容词 proud 配 of，名词 pride 配 take pride in。|You should be proud _ your progress.|你应该为自己的进步感到骄傲。|We are proud _ our school.|我们为学校感到自豪。
be responsible [for] sth.|对某事负责|to in of|负责的事情放在 for 后，向谁负责用 to。|Who is responsible _ this project?|谁负责这个项目？|We are responsible _ our own choices.|我们要为自己的选择负责。
be familiar [with] sth.|熟悉某物|to for by|人熟悉事物用 with，事物为人所熟悉用 to。|Are you familiar _ this song?|你熟悉这首歌吗？|I am familiar _ the bus routes here.|我熟悉这里的公交线路。
be similar [to] sth.|与某物相似|as with for|相似用 similar to，相同用 the same as。|My idea is similar _ yours.|我的想法和你的相似。|This design is similar _ the first one.|这个设计与第一个相似。
be interested [in] sth.|对某事感兴趣|on to with|人感兴趣用 interested in，事物有趣用 interesting。|Are you interested _ photography?|你对摄影感兴趣吗？|She is interested _ learning French.|她对学法语感兴趣。
be good [at] sth.|擅长某事|to for with|擅长技能用 at，有益于用 for，对人好用 to。|He is good _ telling stories.|他擅长讲故事。|I am good _ solving problems.|我擅长解决问题。
be aware [of] sth.|意识到某事|for with in|of 后接意识到的事，也可用 aware that 加从句。|Are you aware _ the risks?|你意识到这些风险了吗？|We became aware _ a strange smell.|我们察觉到一股怪味。
be full [of] sth.|充满某物|with by in|full 配 of，filled 配 with，成对记。|The hall was full _ people.|大厅里挤满了人。|Her diary is full _ funny stories.|她的日记里满是有趣的故事。
be filled [with] sth.|满是某物|of by on|主动形式是 fill A with B，被动保留 with。|The air was filled _ music.|空中回荡着音乐。|The box was filled _ old letters.|盒子里装满了旧信。
be famous [for] sth.|因某事闻名|as of in|闻名的原因用 for，身份用 as。|The town is famous _ its tea.|这个小镇因茶叶而闻名。|The park is famous _ its ancient trees.|这座公园以古树闻名。
be different [from] sth.|与某物不同|with as for|把 different from 和 similar to 放在一起记。|My answer is different _ yours.|我的答案和你的不同。|Life here is different _ life at home.|这里的生活与家里的生活不同。
be satisfied [with] sth.|对某事满意|of to for|with 后接评价的对象，pleased with 也可表示满意。|Are you satisfied _ the result?|你对结果满意吗？|Our coach was satisfied _ our performance.|教练对我们的表现很满意。
be capable [of] doing sth.|有能力做某事|to for in|capable of doing 和 able to do 意思相近，形式不同。|You are capable _ doing better.|你有能力做得更好。|This bird is capable _ flying backwards.|这种鸟能倒着飞。
be eager [to] do sth.|渴望做某事|for in at|动词原形前用 to，名词前用 for。|We are eager _ see the results.|我们迫切想看到结果。|He was eager _ join the team.|他渴望加入球队。
be fond [of] sth.|喜爱某物|in on for|fond of 和 keen on 都能表示喜欢，留意不同的介词。|My grandpa is fond _ gardening.|我爷爷喜欢园艺。|She is fond _ classical music.|她喜欢古典音乐。
be absent [from] sth.|缺席某项活动|in of at|缺席用 absent from，出席用 present at。|Why were you absent _ class?|你为什么没来上课？|He was absent _ the meeting yesterday.|他昨天没出席会议。
be rich [in] sth.|富含某物|of for on|说食物含有营养或地区拥有资源时，用 rich in。|Oranges are rich _ vitamin C.|橙子富含维生素 C。|The region is rich _ natural resources.|这个地区自然资源丰富。
be used [to] doing sth.|习惯于做某事|for in on|习惯做用 be used to doing，过去常做用 used to do。|I am used _ getting up early.|我习惯早起。|She is used _ working alone.|她习惯独自工作。
be likely [to] do sth.|很可能做某事|for in of|人或物都能作主语，likely 后用不定式。|It is likely _ rain tonight.|今晚很可能下雨。|They are likely _ arrive early.|他们很可能早到。
be short [of] sth.|缺少某物|for with to|short of 表示不够用，short for 表示是某词的缩写。|We are short _ time.|我们时间不够了。|The hospital is short _ nurses.|这家医院缺少护士。
be suitable [for] sb.|适合某人|of on with|for 引出适用的人群或场合。|Is this book suitable _ beginners?|这本书适合初学者吗？|The walk is suitable _ young children.|这条步行路线适合小孩子。
be grateful [to] sb.|感激某人|with at by|感谢的人用 to，感谢的事用 for。|I am grateful _ you for your help.|我很感谢你的帮助。|We are grateful _ our teachers for their support.|我们感激老师们的支持。
be strict [with] sb.|对某人严格|in of for|对人严格用 with，对某方面要求严格常用 in。|Our teacher is strict _ us.|老师对我们要求很严。|She is strict _ herself.|她对自己要求很严。
be busy [with] sth.|忙于某事|on of to|名词前加 with，动名词可以直接接 busy。|I am busy _ my homework.|我正忙着做作业。|He is busy _ the school play.|他正忙着筹备校园剧。
#动词与名词
[make] progress|取得进步|do take get|progress 表示进步时不可数，说 make great progress。|You can _ progress with daily practice.|每天练习就能取得进步。|How can I _ progress in writing?|我怎样才能在写作上取得进步？
[take] part in sth.|参加某项活动|join make do|part 是角色，take part in 强调亲身参与活动。|Would you like to _ part in the race?|你想参加这场比赛吗？|We will _ part in a debate.|我们将参加一场辩论。
[pay] attention to sth.|注意某事|do make put|把注意力当成要付出的东西，记 pay attention to。|Please _ attention to the signs.|请留意标志。|We should _ more attention to spelling.|我们应该更注重拼写。
[make] a difference|产生影响|do take have|difference 前可以加 big，也可以说 make no difference。|One small act can _ a difference.|一个小小的举动也能带来改变。|Your words can _ a real difference.|你的话真能产生影响。
[take] advantage of sth.|利用某物|make do catch|advantage 前用 take，换成 use 就说 make use of。|Let's _ advantage of the sunshine.|让我们好好利用这阳光吧。|You should _ advantage of this chance.|你应该利用这次机会。
[draw] a conclusion|得出结论|do give put|draw 有引出的意思，想象从证据中引出结论。|Can we _ a conclusion from the data?|我们能从数据中得出结论吗？|Don't _ a conclusion too soon.|别太早下结论。
[keep] a promise|信守诺言|save hold leave|许诺用 make，守诺用 keep，失信可用 break。|It takes courage to _ a promise.|信守诺言需要勇气。|I always try to _ my promises.|我总是尽力信守诺言。
[take] measures|采取措施|do get bring|措施 measures 和行动 action 都可以跟在 take 后。|We must _ measures to save water.|我们必须采取措施节水。|The school will _ measures to reduce waste.|学校将采取措施减少浪费。
[make] use of sth.|利用某物|take do give|可在 use 前加 good 或 full，表示好好利用或充分利用。|We should _ good use of our time.|我们应该好好利用时间。|How can we _ full use of this room?|我们怎样才能充分利用这个房间？
[catch] sight of sth.|突然看到某物|take make do|突然看见用 catch sight of，看不见了用 lose sight of。|Did you _ sight of the deer?|你瞥见那只鹿了吗？|We might _ sight of a whale.|我们可能会突然看到鲸鱼。
[play] a role in sth.|在某事中起作用|do make hold|role 是角色，像演员一样用 play 来扮演。|Sleep can _ a role in learning.|睡眠会影响学习。|Parents _ a key role in early education.|父母在早期教育中起关键作用。
[lose] heart|灰心|drop miss fail|灰心说 lose heart，后面不加冠词。|Don't _ heart after one failure.|别因一次失败就灰心。|It is easy to _ heart when progress is slow.|进步缓慢时很容易灰心。
[make] an effort|努力|do cost pay|努力去做某事可以说 make an effort to do sth.。|Please _ an effort to arrive on time.|请尽力准时到达。|We all need to _ an effort to listen.|我们都需要努力倾听。
[raise] awareness of sth.|提高对某事的认识|rise lift grow|raise 后能直接接宾语，rise 通常没有宾语。|The posters _ awareness of road safety.|这些海报提高了人们的道路安全意识。|We hope to _ awareness of food waste.|我们希望大家更加关注食物浪费问题。
[do] harm to sth.|对某物有害|make take play|harm 在这里是名词，也可改写成 be harmful to。|Too much sun can _ harm to your skin.|日晒过多会伤害皮肤。|These chemicals may _ harm to fish.|这些化学品可能危害鱼类。
[take] care of sb.|照顾某人|make do look|take care of 和 look after 意思相近，别混用开头。|Can you _ care of my cat?|你能照顾一下我的猫吗？|Remember to _ good care of yourself.|记得好好照顾自己。
[make] up one's mind|下定决心|take put set|mind 前的人称随主语变化，I 用 my，she 用 her。|I can't _ up my mind.|我拿不定主意。|She needs to _ up her mind by Friday.|她需要在周五前拿定主意。
[keep] in touch with sb.|与某人保持联系|hold save take|开始联系用 get in touch，保持联系用 keep in touch。|Let's _ in touch after graduation.|毕业后我们保持联系吧。|I _ in touch with my cousins by email.|我通过邮件与表亲们保持联系。
[set] an example|树立榜样|do build put|set 有立起的意思，想象把榜样立起来。|Older students should _ a good example.|高年级学生应该树立好榜样。|You can _ an example by recycling.|你可以通过回收物品树立榜样。
[take] pride in sth.|为某事自豪|make put get|pride 是名词，换成形容词就说 be proud of。|We _ pride in our work.|我们为自己的工作自豪。|You can _ pride in your honesty.|你可以为自己的诚实感到骄傲。
[make] a mistake|犯错|do take put|把 mistake 当成做出来的错误，和 make 搭配。|Anyone can _ a mistake.|谁都有可能犯错。|I often _ mistakes with prepositions.|我常在介词上犯错。
[have] difficulty doing sth.|做某事有困难|make take do|difficulty 后可直接接动名词，也可以加 in 再接动名词。|I _ difficulty remembering names.|我记人名有困难。|Do you _ difficulty falling asleep?|你入睡有困难吗？
[reach] an agreement|达成协议|arrive take do|reach 后直接接宾语，arrive 则要加 at。|Can they _ an agreement today?|他们今天能达成协议吗？|Both sides hope to _ an agreement soon.|双方希望尽快达成协议。
[take] place|发生或举行|make do hold|事件作主语，take place 不用被动语态。|The final will _ place on Friday.|决赛将于周五举行。|Where will the meeting _ place?|会议将在哪里举行？
#短语动词
give [up] doing sth.|放弃做某事|off away out|give up 后用动名词。give away 则表示赠送或泄露。|Don't give _ trying.|别放弃尝试。|He decided to give _ smoking.|他决定戒烟。
put [off] doing sth.|推迟做某事|up out on|off 有往后推的感觉，后面接动名词。|We had to put _ leaving until noon.|我们不得不把出发时间推迟到中午。|Don't put _ doing your homework.|别拖着不做作业。
come [up] with sth.|想出某事|out down in|想法浮上来，记住 up，后面再用 with 引出想法。|Can you come _ with a better plan?|你能想出更好的计划吗？|She came _ with a clever solution.|她想出了一个聪明的解决办法。
run [out] of sth.|用完某物|off away up|人用完某物说 run out of，物耗尽说 run out。|We have run _ of milk.|我们的牛奶用完了。|Hurry, or we'll run _ of time.|快点，否则时间就不够了。
look [after] sb.|照料某人|for into at|after 表示跟在后面，想象跟着孩子照看他。|Can you look _ my little brother?|你能照看我弟弟吗？|She looks _ sick animals.|她照料生病的动物。
look [up] sth.|查阅某项信息|out after through|宾语是代词时放在中间，记住 look it up。|Look _ the word in a dictionary.|在词典里查查这个词。|I'll look the address _ online.|我会上网查一下地址。
turn [down] sth.|拒绝某事|up on into|down 还能表示调低，遇到 offer 或 invitation 常表示拒绝。|Why did you turn _ the offer?|你为什么拒绝了这个提议？|I had to turn _ the invitation.|我只好谢绝了邀请。
break [down]|出故障|up out into|机器停摆用 break down，战争或火灾爆发用 break out。|Our car broke _ on the way home.|回家路上我们的车抛锚了。|What if the lift breaks _?|如果电梯出故障怎么办？
carry [out] sth.|执行某事|away off up|把计划变成行动，常跟 plan、survey 或 experiment。|We will carry _ a survey.|我们将开展一项调查。|They carried _ the plan in May.|他们在五月实施了这项计划。
pick [up] sth.|无意中学会某事|out off at|顺手捡起是 pick up，引申为不经意间学会。|She picked _ some Italian in Rome.|她在罗马顺便学了些意大利语。|You can pick _ new words from films.|你能从电影中学到新词。
put [up] with sth.|忍受某事|off down out|三个词整体记。put up 是搭建，加上 with 才是忍受。|I can't put _ with this noise.|我受不了这噪声。|How do you put _ with the heat?|你怎么忍受这酷热的？
get [along] with sb.|与某人相处|off over through|along 有同行的感觉，相处融洽可说 get along well with。|I get _ well with my classmates.|我和同学们相处融洽。|Does she get _ with her roommate?|她和室友合得来吗？
take [off]|起飞|up in over|飞机离开地面用 off，反过来降落用 land。|The plane will take _ at six.|飞机将在六点起飞。|We watched the plane take _.|我们看着飞机起飞。
take [up] sth.|开始从事某事|off after down|拿起一项新爱好用 take up，也可表示占用时间或空间。|I want to take _ painting.|我想开始学画画。|He took _ swimming last year.|他去年开始学游泳。
make [up] for sth.|弥补某事|off out in|make up 有补足的意思，for 后面接需要弥补的事情。|We must make _ for lost time.|我们必须弥补失去的时间。|Can money make _ for the loss?|钱能弥补这次损失吗？
cut [down] on sth.|减少某物的用量|off out up|用量往下降是 down，再用 on 接具体对象。|I need to cut _ on sugar.|我需要减少糖的摄入。|Let's cut _ on plastic waste.|让我们减少塑料垃圾吧。
look [into] sth.|调查某事|up for after|向里面看，表示深入调查，常与问题或原因搭配。|The police will look _ the case.|警方将调查这个案子。|We need to look _ the cause of the fire.|我们需要调查火灾原因。
set [up] sth.|建立某物|off out down|把机构搭建起来用 set up，出发则常用 set off。|Let's set _ a reading club.|我们成立一个读书会吧。|They set _ a local charity.|他们成立了一家当地慈善机构。
work [out] sth.|算出或想出某事|up off at|out 强调得出了结果，work on 强调还在做。|Can you work _ the total cost?|你能算出总费用吗？|We finally worked _ the answer.|我们终于算出了答案。
turn [to] sb. for help|向某人求助|for with on|转向谁用 to，寻求什么用 for。|Who can I turn _ for help?|我可以向谁求助？|He turned _ a teacher for help.|他向一位老师求助了。
go [over] sth.|复习某事|off away up|把内容从头到尾过一遍，记 go over。|Let's go _ our notes before the test.|考试前我们复习一下笔记吧。|Please go _ the rules once more.|请再复习一遍规则。
keep [up] with sb.|跟上某人|off away out|保持同样的速度用 keep up，落后再追上用 catch up。|I can't keep _ with the runners.|我跟不上那些跑步的人。|Read daily to keep _ with the class.|每天阅读，跟上班级进度。
give [away] sth.|赠送某物|in up off|away 表示离开自己，想象把东西送出去。|We gave _ our old books for free.|我们把旧书免费送人了。|The store will give _ free samples.|这家商店会免费赠送样品。
stand [for] sth.|代表某种含义|by in out|问缩写的含义时，常用 What does … stand for? |What does AI stand _?|AI 代表什么？|The stars stand _ hope.|这些星星象征希望。
#介词短语与连接表达
[in] spite of sth.|尽管某事|on at by|in spite of 是三个词，换成 despite 就不加 of。|We went out _ spite of the rain.|尽管下雨，我们还是出门了。|She finished _ spite of the pain.|尽管疼痛，她还是完成了任务。
as a result [of] sth.|由于某事|in from for|有原因跟在后面要加 of，单独表示因此就用 as a result。|The game was canceled as a result _ rain.|比赛因下雨取消了。|He improved as a result _ daily practice.|由于每天练习，他进步了。
[in] addition to sth.|除某事之外还|on by with|to 是介词，后面接名词或动名词。|_ addition to English, I study French.|除了英语，我还学法语。|_ addition to swimming, she enjoys running.|除了游泳，她还喜欢跑步。
[on] behalf of sb.|代表某人|at for with|替一群人发言时，先说 on behalf of 再接群体。|I spoke _ behalf of our class.|我代表全班发言。|_ behalf of the team, I thank you.|我代表团队向你致谢。
[in] order to do sth.|为了做某事|on by for|in order to 后用动词原形，in order that 后接句子。|I left early _ order to catch the bus.|我早出门是为了赶上公交车。|_ order to save time, we took a taxi.|为了节省时间，我们打了车。
[by] accident|偶然地|in for at|by accident 和 by chance 都表示偶然，故意则是 on purpose。|We met _ accident on a train.|我们在火车上偶遇。|I found this photo _ accident.|我偶然发现了这张照片。
[on] purpose|故意地|at by for|purpose 是目的，有意为之就说 on purpose。|Did you do that _ purpose?|你是故意那样做的吗？|He left the door open _ purpose.|他故意没关门。
[in] advance|提前|at on by|提前安排用 in advance，也可以说 ahead of time。|Please book your tickets _ advance.|请提前订票。|Let me know _ advance if you can come.|如果你能来，请提前告诉我。
[at] present|目前|on for by|at 指一个时间点，present 在这里表示现在。|No seats are available _ present.|目前没有空位。|_ present, I live near the school.|我目前住在学校附近。
[on] the other hand|另一方面|at to for|两面都用 on，记 on the one hand 和 on the other hand。|_ the other hand, it costs more.|另一方面，它花费更高。|_ the other hand, we could save time.|另一方面，我们能节省时间。
[in] other words|换句话说|by at on|用另一种说法表达同一个意思，words 用复数。|_ other words, we need more time.|换句话说，我们需要更多时间。|_ other words, the plan worked.|换句话说，计划奏效了。
[for] example|例如|by in as|举例时用 for example 或 for instance。|Take this painting, _ example.|就拿这幅画来说吧。|_ example, you can walk to school.|例如，你可以步行上学。
according [to] sth.|根据某事|with by on|according to 后接信息来源，如报道、地图或调查。|According _ the map, we are close.|根据地图，我们就快到了。|According _ the report, sales rose.|根据报告，销量上升了。
because [of] sth.|因为某事|for from with|because 后接完整句子，because of 后接名词性成分。|We stayed home because _ the snow.|因为下雪，我们待在家里。|She was late because _ heavy traffic.|她因交通拥堵而迟到。
thanks [to] sth.|多亏某事|for with by|表示受益的原因用 thanks to，道谢则说 thanks for。|Thanks _ your advice, I passed.|多亏你的建议，我通过了。|Thanks _ the rain, our plants survived.|多亏这场雨，我们的植物活了下来。
instead [of] doing sth.|替代做某事|to for with|instead 单独用，后面带替代的对象时加 of。|We walked instead _ taking a taxi.|我们走着去了，没打车。|Try asking instead _ guessing.|试着问一问，别靠猜。
regardless [of] sth.|不管某事|for to with|形容词 regardless 后用 of 引出不受影响的因素。|Everyone can join regardless _ age.|不论年龄，人人都能参加。|We will go regardless _ the weather.|不管天气如何，我们都会去。
[in] terms of sth.|就某方面而言|on at for|引出比较维度时用 in terms of，terms 用复数。|_ terms of cost, this is better.|就成本而言，这个更好。|They differ _ terms of size.|它们在大小方面有所不同。
[in] charge of sth.|负责某事|on at by|人负责事情用 in charge of，事情由人负责用 in the charge of。|Who is _ charge of the club?|谁负责这个社团？|She is _ charge of ticket sales.|她负责售票。
[under] pressure|承受压力|at on by|想象压力压在身上，人就在压力之下。|I work well _ pressure.|我在压力下也能表现出色。|The team is _ pressure to win.|这支队伍承受着必须获胜的压力。
[at] risk|处于危险中|on for by|at risk 表示有危险，at risk of 后接具体的风险。|These birds are _ risk of extinction.|这些鸟面临灭绝的风险。|The flood put homes _ risk.|洪水让许多房屋陷入危险。
[in] public|在公共场合|on at with|公开用 in public，私下用 in private。|She enjoys speaking _ public.|她喜欢当众演讲。|Please don't shout _ public.|请不要在公共场合大喊。
[by] the time|到……的时候|at on for|by 表示截至某时，主句常用完成时。|_ the time I arrived, the bus had left.|等我赶到时，公交车已经走了。|_ the time we woke up, it had stopped raining.|等我们睡醒时，雨已经停了。
as soon [as] possible|尽快|than so for|as 和 as 把 soon 夹在中间，还可以换成 early。|Please reply as soon _ possible.|请尽快回复。|We need to leave as soon _ possible.|我们得尽快离开。
#动词与介词进阶
agree [with]|赞同|in by at|同意某人用 with，同意某项安排用 to，就某事达成一致用 on。|We agree _ your view.|我们赞同你的观点。|Do you agree _ the coach?|你赞同教练吗？
agree [on]|就……达成一致|by in for|双方协商的具体事项用 on，也可以用 upon。|Can we agree _ a date?|我们能把日期定下来吗？|They failed to agree _ a price.|他们没能就价格达成一致。
listen [to]|听|on with from|Listen 强调主动听，hear 表示听见。|They plan to listen _ the recording.|他们打算听录音。|They hope to listen _ the guide.|他们希望听导游讲解。
wait [for]|等待|at to with|等人或物用 for，等着做某事用 to do。|I want to wait _ the results.|我想等待结果。|We can wait _ the next bus.|我们可以等待下一班公交车。
prepare [for]|为……做准备|of to with|Prepare dinner 是准备晚饭，prepare for dinner 是为吃晚饭做准备。|We need to prepare _ the interview.|我们需要为面试做准备。|Will you prepare _ the final?|你打算为决赛做准备吗？
search [for]|寻找|from of to|Search a place 表示搜查地方，for 后才是寻找目标。|They hope to search _ clues.|他们希望寻找线索。|I decided to search _ a missing dog.|我决定寻找一只走失的狗。
ask [for]|请求|on in from|Ask sb. for sth. 中，人放在 for 前面。|We can ask _ help.|我们可以请求帮助。|We should ask _ permission.|我们应该请求许可。
care [for]|照顾|of on at|照料可换成 look after。care about 侧重在意。|Will you care _ injured birds?|你打算照顾受伤的鸟吗？|Can you care _ elderly neighbors?|你能照顾年迈的邻居吗？
care [about]|关心|to of by|About 后是关心的话题。|They care _ animal welfare.|他们关心动物福利。|We care _ your feelings.|我们关心你的感受。
pay [for]|支付|from of to|Pay for 后接购买的东西，pay sb. 后接收款人。|Let’s pay _ the tickets.|让我们支付票款。|I want to pay _ lunch.|我想支付午餐费。
learn [from]|向……学习|to for on|From 引出知识或经验的来源。|We should learn _ our rivals.|我们应该向对手学习。|We need to learn _ local artists.|我们需要向当地艺术家学习。
believe [in]|信任|at by of|Believe sb. 指相信某人说的话，believe in sb. 指信任其能力或品格。|Do they believe _ our team?|他们信任我们的团队吗？|Do you believe _ our captain?|你信任队长吗？
rely [on]|依靠|at to by|和 depend on 一样，on 后接所依靠的人或事物。|We rely _ public transport.|我们依靠公共交通。|Do you rely _ the Internet?|你依靠互联网吗？
concentrate [on]|专心于|of in at|可换成 focus on，后接动名词时保留 on。|I want to concentrate _ revision.|我想专心于复习。|We can concentrate _ the main point.|我们可以专心于重点。
comment [on]|评论|of in at|名词用法是 make a comment on。|We need to comment _ this issue.|我们需要评论这个问题。|Will you comment _ the design?|你打算评论这项设计吗？
participate [in]|参加|for on at|与 take part in 同义，区别于 join a club。|They hope to participate _ the discussion.|他们希望参加讨论。|I decided to participate _ the festival.|我决定参加文化节。
compete [with]|与……竞争|to of on|竞争对手用 with 或 against，争夺的东西用 for。|We can compete _ other schools.|我们可以与其他学校竞争。|Let’s compete _ the best players.|让我们与最优秀的选手竞争。
compete [for]|争夺|by to of|For 后是想赢得的东西。|Will you compete _ the title?|你打算争夺冠军吗？|We should compete _ a place on the team.|我们应该争夺一个入队名额。
cooperate [with]|与……合作|by on from|与谁合作用 with，合作事项可用 on。|I decided to cooperate _ the volunteers.|我决定与志愿者合作。|They plan to cooperate _ the research team.|他们打算与研究团队合作。
communicate [with]|和……交流|on by for|With 引出交流对象，名词形式是 communication。|Let’s communicate _ foreign visitors.|让我们和外国游客交流。|I want to communicate _ our parents.|我想和父母交流。
connect [with]|与……建立联系|in by for|表示与人建立联系时常用 with。|We should connect _ readers.|我们应该与读者建立联系。|We need to connect _ local people.|我们需要与当地居民建立联系。
apologize [for]|为……道歉|by on from|向某人道歉用 to，原因用 for。|Can you apologize _ being late?|你能为迟到道歉吗？|They hope to apologize _ the confusion.|他们希望为造成的混乱道歉。
respond [to]|回应|at of for|Respond to a question 相当于 answer a question。|They plan to respond _ the request.|他们打算回应请求。|We can respond _ his question.|我们可以回应他的问题。
reply [to]|回复|in on with|Reply 是动词时也要保留 to。|I want to reply _ the email.|我想回复邮件。|Will you reply _ her invitation?|你打算回复她的邀请吗？
stick [to]|坚持|in on with|To 是介词，后接动名词。过去式和过去分词都是 stuck。|We need to stick _ the plan.|我们需要坚持计划。|Will you stick _ the rules?|你打算坚持规则吗？
suffer [from]|患有|of at by|Suffer from 后接疾病或长期困扰。|Did you suffer _ headaches?|你有没有患有头痛？|You might suffer _ sleep problems.|你可能会患有睡眠问题。
benefit [from]|受益于|for to by|受益者作主语用 benefit from，直接跟人则表示使某人受益。|They often benefit _ regular exercise.|他们经常受益于规律锻炼。|He began to benefit _ this policy.|他开始受益于这项政策。
run [into]|偶遇|in over by|这里的 run into 表示意外遇见，可换成 come across。|I sometimes run _ old friends.|我有时会偶遇老朋友。|We may run _ a former teacher.|我们可能会偶遇以前的老师。
come [across]|偶然发现|up along down|Across 让人想到路上碰到，强调偶然。|You might come _ rare coins.|你可能会偶然发现稀有硬币。|Did you come _ useful articles?|你有没有偶然发现有用的文章？
worry [about]|担心|on at with|Worry about 和 be worried about 都能表达担心。|He began to worry _ money.|他开始担心钱。|They often worry _ the future.|他们经常担心未来。
complain [about]|抱怨|at in by|向谁抱怨用 to，抱怨的事用 about。|We may complain _ the noise.|我们可能会抱怨噪声。|You might complain _ long waits.|你可能会抱怨漫长的等待。
laugh [at]|嘲笑|on in to|Laugh with 是一起笑，laugh at 才有嘲笑的意思。|Did you laugh _ others?|你有没有嘲笑别人？|He began to laugh _ my mistakes.|他开始嘲笑我的错误。
stare [at]|盯着|to of by|Stare 是长时间看，glance 是瞥一眼，两者都可接 at。|They often stare _ the screen.|他们经常盯着屏幕。|We may stare _ the ceiling.|我们可能会盯着天花板。
glance [at]|瞥一眼|in of for|At 后是目光短暂停留的目标。|I sometimes glance _ the clock.|我有时会瞥一眼时钟。|Did you glance _ the notice?|你有没有瞥一眼通知？
hear [from]|收到……的消息|to of on|Hear from 是收到消息，hear of 是听说过。|You might hear _ old friends.|你可能会收到老朋友的消息。|They often hear _ the editor.|他们经常收到编辑的消息。
think [of]|想起|to in for|Come to mind 也表示浮现在脑海中。|The song made me think _ home.|这首歌让我想起家乡。|I sometimes think _ my first race.|我有时会想起我的第一场比赛。
reflect [on]|反思|for of in|On 后接思考的内容，也可用 upon。|We can reflect _ past mistakes.|我们可以反思过去的错误。|Let’s reflect _ this experience.|让我们反思这次经历。
vote [for]|投票支持|to with by|支持用 for，反对用 against。|Will you vote _ this proposal?|你打算投票支持这项提议吗？|We should vote _ the new rule.|我们应该投票支持新规定。
fight [against]|抗击|of at to|Fight for 后接争取的目标，against 后接要对抗的事物。|I decided to fight _ pollution.|我决定抗击污染。|Can you fight _ poverty?|你能抗击贫困吗？
aim [at]|瞄准|by for on|Aim at 后接目标，aim to do 表示力求做某事。|Let’s aim _ the target.|让我们瞄准靶子。|They plan to aim _ the center.|他们打算瞄准中心。
sign [up] for|报名参加|away over by|Up 后用 for 引出活动，接动作时用 to do。|We should sign _ for the workshop.|我们应该报名参加研习班。|I want to sign _ for a tour.|我想报名参加参观活动。
account [for]|解释|on from of|后接现象时表示解释，后接百分比时常表示占比。|Can you account _ the delay?|你能解释延误吗？|We need to account _ the difference.|我们需要解释差异。
appeal [to]|向……呼吁|in on by|对象用 to，诉求用 for。|They plan to appeal _ the public.|他们打算向公众呼吁。|We can appeal _ local officials.|我们可以向当地官员呼吁。
call [for]|呼吁|by on from|Call on sb. to do 是呼吁某人去做，call for 后直接接诉求。|I want to call _ action.|我想呼吁行动。|Will you call _ equal rights?|你打算呼吁平等权利吗？
call [on]|拜访|in for at|拜访人用 on，造访某处可用 at。|We need to call _ our neighbors.|我们需要拜访邻居。|I decided to call _ a local writer.|我决定拜访一位本地作家。
approve [of]|赞成|with in by|Approve a plan 是正式批准，approve of 表示个人赞同。|Do you approve _ this decision?|你赞成这项决定吗？|My parents approve _ the change.|我父母赞成这项改变。
apply [to]|向……提出申请|at by from|机构用 to，希望得到的职位或资助用 for。|We can apply _ a university.|我们可以向一所大学提出申请。|We should apply _ a local bank.|我们应该向一家本地银行提出申请。
subscribe [to]|订阅|in on with|Subscribe 的名词是 subscription，搭配的介词也是 to。|Will you subscribe _ a science magazine?|你打算订阅一本科学杂志吗？|Can you subscribe _ the newsletter?|你能订阅简报吗？
adjust [to]|适应|at of for|和 adapt to 一样，后接动名词时保留 to。|I decided to adjust _ a new timetable.|我决定适应新作息。|Can you adjust _ the heat?|你能适应炎热天气吗？
attend [to]|处理|in on with|Attend a meeting 表示出席，attend to 表示处理或照顾。|Let’s attend _ urgent matters.|让我们处理紧急事务。|They plan to attend _ customer requests.|他们打算处理顾客的要求。
look [for]|寻找|on from of|寻找用 look for，找到用 find。|We should look _ a quiet spot.|我们应该寻找一个安静的地方。|I want to look _ the entrance.|我想寻找入口。
look [at]|看|by for on|Look 指看的动作，at 带出具体目标。|Can you look _ the diagram?|你能看示意图吗？|We need to look _ these photos.|我们需要看这些照片。
look [through]|浏览|up after out|Through 表示从头到尾过一遍。|They plan to look _ the report.|他们打算浏览报告。|They hope to look _ the files.|他们希望浏览文件。
look [back] on|回顾|up away down|Back 提示回到过去，on 后接回顾的内容。|I want to look _ on the past.|我想回顾过去。|We can look _ on our school days.|我们可以回顾学生时代。
look [up] to|敬佩|away on over|向上看引申为敬仰，轻视用 look down on。|We look _ to our coach.|我们敬佩教练。|My friends look _ to these pioneers.|我的朋友们敬佩这些先驱。
look [out] for|留意|on away down|Out 后用 for 引出需要提防或注意的对象。|They hope to look _ for cyclists.|他们希望留意骑车的人。|Let’s look _ for warning signs.|让我们留意警示牌。
get [rid] of|摆脱|far lost wrong|三个词连起来读，of 引出想摆脱的东西。|Will you get _ of bad habits?|你打算摆脱坏习惯吗？|Can you get _ of unnecessary stress?|你能摆脱不必要的压力吗？
put [emphasis] on|强调|notice care time|Emphasis 是名词，动词可直接用 emphasize。|We put _ on safety.|我们强调安全。|Teachers put great _ on practice.|老师们非常重视实践。
keep [track] of|记录|pace time sight|Track 表示踪迹，跟踪变化就说 keep track of。|We should keep _ of spending.|我们应该记录开支。|I want to keep _ of our progress.|我想记录我们的进度。
differ [in]|在……方面有差异|with to by|具体差异的方面用 in，比较对象用 from。|The players differ _ age.|运动员们在年龄方面有差异。|The two groups differ _ size.|两组人在体型方面有差异。
differ [from]|不同于|in for on|换成形容词可用 be different from。|They differ _ other teams.|他们不同于其他团队。|Do they differ _ our parents?|他们不同于父母吗？
lead [to]|导致|at of for|To 后是结果，表示原因可用 result from。|Such actions may lead _ delays.|这样的举动可能会导致延误。|This could lead _ serious problems.|这可能会导致严重的问题。
add [to]|增加|in on with|Add to 是增加，add up to 是合计。|It can add _ the cost.|这能增加成本。|Small changes can add _ our stress.|小变化能增加我们的压力。
interfere [with]|妨碍|for by to|妨碍正常过程用 with，干涉他人事务常用 in。|These changes may interfere _ sleep.|这些变化可能会妨碍睡眠。|Will this interfere _ learning?|这会妨碍学习吗？
bring [about]|带来|in down against|About 在这里与 bring 一起表示使某事发生。|This could bring _ change.|这可能会带来变化。|It can bring _ improvements.|这能带来改善。
give [rise] to|引起|raise room hope|Rise 是名词，to 之后才是结果。|Small changes can give _ to doubts.|小变化能引起疑虑。|These changes may give _ to new problems.|这些变化可能会引起新问题。
#形容词与情绪
be afraid [of]|害怕|at for to|害怕某事用 of，因害怕而不敢做用 be afraid to do。|We are afraid _ heights.|我们害怕高处。|They are afraid _ making mistakes.|他们害怕犯错。
be scared [of]|害怕|for with to|把形容词和 of 当作一个整体，再说出引起这种感受的人或事。|She is scared _ spiders.|她害怕蜘蛛。|I am scared _ flying.|我害怕坐飞机。
be tired [of]|厌倦|at on to|Of 强调厌烦，from 强调累的原因。|Are you tired _ waiting?|你厌倦等待吗？|He was tired _ the routine.|他当时厌倦一成不变的日常。
be sick [of]|厌烦|with in by|把形容词和 of 当作一个整体，再说出引起这种感受的人或事。|They are sick _ excuses.|他们厌烦借口。|We are sick _ the noise.|我们厌烦噪声。
be ashamed [of]|为……感到羞愧|at for to|把形容词和 of 当作一个整体，再说出引起这种感受的人或事。|I am ashamed _ lying.|我为说谎感到羞愧。|She is ashamed _ the mistake.|她为这个错误感到羞愧。
be jealous [of]|嫉妒|to with in|把形容词和 of 当作一个整体，再说出引起这种感受的人或事。|He was jealous _ her success.|他嫉妒她的成功。|Are you jealous _ his talent?|你嫉妒他的天赋吗？
be confident [of]|对……有信心|at to by|后接名词或动名词，也可接 that 从句。|We are confident _ success.|我们对成功有信心。|I am confident _ winning.|我对获胜有信心。
be certain [of]|确信|for on by|Certain of 后接名词，certain to 后接动词原形。|She is certain _ victory.|她确信胜利。|He was certain _ the result.|他当时确信结果。
be conscious [of]|意识到|for to with|把形容词和 of 当作一个整体，再说出引起这种感受的人或事。|Are you conscious _ the danger?|你意识到危险吗？|We are conscious _ the risks.|我们意识到风险。
be guilty [of]|有……的过错|for to with|Guilty of 表示确实做了某事，feel guilty about 表示感到内疚。|He was guilty _ cheating.|他确实作弊了。|I was guilty _ wasting food.|我犯了浪费食物的错误。
be independent [of]|不依赖|to by for|与 depend on 相对。|I am independent _ others.|我不依赖他人。|Are you independent _ outside help?|你不依赖外界帮助吗？
be worthy [of]|值得|in by at|Worthy of 后接名词，worth 后可直接接 doing。|He was worthy _ respect.|他当时值得尊重。|They are worthy _ praise.|他们值得表扬。
be anxious [about]|担心|at to with|Anxious about 是担心，anxious to do 是急切想做。|We are anxious _ the exam.|我们担心考试。|They are anxious _ his health.|他们担心他的健康。
be excited [about]|为……感到兴奋|with to of|人兴奋用 excited，事物令人兴奋用 exciting。|She is excited _ the trip.|她为旅行感到兴奋。|I am excited _ moving house.|我为搬家感到兴奋。
be curious [about]|对……好奇|in by with|把形容词和 about 当作一个整体，再说出引起这种感受的人或事。|Are you curious _ space?|你对太空好奇吗？|He was curious _ local customs.|他当时对当地习俗好奇。
be nervous [about]|对……感到紧张|by with for|接动作时用动名词。|They are nervous _ public speaking.|他们对当众演讲感到紧张。|We are nervous _ the interview.|我们对面试感到紧张。
be serious [about]|认真对待|in by with|About 是介词，后接动名词。|I am serious _ training.|我认真对待训练。|She is serious _ this project.|她认真对待这个项目。
be enthusiastic [about]|热衷于|in by with|把形容词和 about 当作一个整体，再说出引起这种感受的人或事。|He was enthusiastic _ science.|他当时热衷于科学。|Are you enthusiastic _ volunteering?|你热衷于志愿服务吗？
be optimistic [about]|对……感到乐观|to for on|把形容词和 about 当作一个整体，再说出引起这种感受的人或事。|We are optimistic _ the future.|我们对未来感到乐观。|I am optimistic _ the results.|我对结果感到乐观。
be concerned [about]|关心|by to at|About 表示关切，with 常表示涉及。|She is concerned _ air quality.|她关心空气质量。|He was concerned _ road safety.|他当时关心道路安全。
be particular [about]|对……挑剔|by with to|把形容词和 about 当作一个整体，再说出引起这种感受的人或事。|Are you particular _ food?|你对食物挑剔吗？|We are particular _ details.|我们对细节挑剔。
be passionate [about]|热爱|by with to|把形容词和 about 当作一个整体，再说出引起这种感受的人或事。|They are passionate _ music.|他们热爱音乐。|She is passionate _ teaching.|她热爱教学。
be hesitant [about]|对……犹豫不决|with to for|把形容词和 about 当作一个整体，再说出引起这种感受的人或事。|I am hesitant _ leaving.|我对离开犹豫不决。|Are you hesitant _ the offer?|你对这份邀约犹豫不决吗？
be angry [with]|生……的气|to of by|对人发火常用 with，因某事生气用 about。|He was angry _ him.|他当时生他的气。|They are angry _ the referee.|他们生裁判的气。
be pleased [with]|对……满意|of for to|也可说 satisfied with。|We are pleased _ the service.|我们对服务满意。|They are pleased _ the outcome.|他们对结果满意。
be disappointed [with]|对……失望|of to for|对事情失望也可用 by 或 at。|She is disappointed _ the result.|她对结果失望。|I am disappointed _ the ending.|我对结局失望。
be bored [with]|对……感到厌倦|to for at|人觉得无聊用 bored，事物令人无聊用 boring。|Are you bored _ the game?|你对游戏感到厌倦吗？|He was bored _ the lectures.|他当时对这些讲座感到厌倦。
be impressed [by]|对……印象深刻|of for to|也可用 impressed with。|They are impressed _ her courage.|他们对她的勇气印象深刻。|We are impressed _ the view.|我们对景色印象深刻。
be shocked [by]|对……感到震惊|of to for|by 引出令人震惊的原因，at 也可表示对某事感到震惊。|I am shocked _ the news.|我对消息感到震惊。|She is shocked _ the damage.|她对损失感到震惊。
be amazed [at]|惊叹于|to of for|也可用 amazed by。|He was amazed _ the speed.|他当时惊叹于速度。|Are you amazed _ the scenery?|你惊叹于风景吗？
be surprised [at]|对……感到意外|of for to|也可用 surprised by。|We are surprised _ the price.|我们对价格感到意外。|I am surprised _ his reply.|我对他的答复感到意外。
be disappointed [in]|对某人失望|of to for|对人的表现失望可用 in 或 with。|I am disappointed _ my teammates.|我对队友感到失望。|She was disappointed _ her brother.|她对她弟弟感到失望。
be patient [with]|对……有耐心|from to of|把形容词和 with 当作一个整体，再说出引起这种感受的人或事。|Are you patient _ young children?|你对小孩子有耐心吗？|We are patient _ beginners.|我们对初学者有耐心。
be popular [with]|受……欢迎|by to of|表示在群体中受欢迎也可用 among。|They are popular _ students.|他们受学生欢迎。|She is popular _ visitors.|她受游客欢迎。
be content [with]|满足于|from to of|把形容词和 with 当作一个整体，再说出引起这种感受的人或事。|I am content _ a simple life.|我满足于简单的生活。|Are you content _ the arrangement?|你满足于这项安排吗？
be honest [with]|对……坦诚|of for by|对人用 with，对事用 about。|He was honest _ our parents.|他当时对父母坦诚。|They are honest _ our captain.|他们对队长坦诚。
be polite [to]|礼貌对待|for of by|有礼貌和没礼貌都可接 to，分别用 polite 和 rude。|We are polite _ strangers.|我们礼貌对待陌生人。|They are polite _ customers.|他们礼貌对待顾客。
be kind [to]|善待|for in on|把形容词和 to 当作一个整体，再说出引起这种感受的人或事。|She is kind _ animals.|她善待动物。|I am kind _ new students.|我善待新同学。
be friendly [to]|友好对待|by for of|也可用 towards 或 toward。|Are you friendly _ visitors?|你友好对待访客吗？|He was friendly _ our neighbors.|他当时友好对待邻居。
be close [to]|与……亲近|for in on|把形容词和 to 当作一个整体，再说出引起这种感受的人或事。|They are close _ my family.|他们与我的家人亲近。|We are close _ our coach.|我们与教练亲近。
be loyal [to]|忠于|from at of|把形容词和 to 当作一个整体，再说出引起这种感受的人或事。|I am loyal _ the team.|我忠于团队。|She is loyal _ our friends.|她忠于朋友。
be sensitive [to]|对……敏感|from at of|把形容词和 to 当作一个整体，再说出引起这种感受的人或事。|He was sensitive _ noise.|他当时对噪声敏感。|Are you sensitive _ sunlight?|你对阳光敏感吗？
be opposed [to]|反对|from at of|Opposed 后的 to 是介词，动词 oppose 可直接接宾语。|We are opposed _ the plan.|我们反对这个计划。|I am opposed _ wasting time.|我反对浪费时间。
be devoted [to]|致力于|with from at|To 后接名词或动名词。|She is devoted _ teaching.|她致力于教学。|He was devoted _ protecting wildlife.|他当时致力于保护野生动物。
be committed [to]|致力于|at of for|Commit oneself to doing 也能表达相同意思。|Are you committed _ the project?|你致力于这个项目吗？|We are committed _ saving energy.|我们致力于节能。
be addicted [to]|沉迷于|from at of|To 是介词，后接活动时用动名词。|They are addicted _ video games.|他们沉迷于电子游戏。|She is addicted _ short videos.|她沉迷于短视频。
be accustomed [to]|习惯于|at of for|与 be used to doing 同义。|I am accustomed _ city life.|我习惯于城市生活。|Are you accustomed _ working late?|你习惯于工作到很晚吗？
be exposed [to]|接触到|on with from|主动形式为 expose sb. to sth.|He was exposed _ loud noise.|他当时接触到强噪声。|They are exposed _ new ideas.|他们接触到新想法。
be equal [to]|能胜任|in of for|指能力足以应付时，to 后接任务。|We are equal _ the task.|我们能胜任这项任务。|They are equal _ the challenge.|他们能胜任这项挑战。
be senior [to]|资历高于|than of with|Senior 本身有比较含义，后接 to 而非 than。|She is senior _ him.|她资历高于他。|I am senior _ the new members.|我资历高于新成员。
be open [to]|愿意接受|at of for|把形容词和 to 当作一个整体，再说出引起这种感受的人或事。|Are you open _ suggestions?|你愿意接受建议吗？|He was open _ change.|他当时愿意接受变化。
be grateful [for]|感激|with by on|为某事感谢用 for，感谢某人用 to。|They are grateful _ your help.|他们感激你的帮助。|We are grateful _ this opportunity.|我们感激这个机会。
be ready [for]|已准备好应对|to with by|名词前用 for，动词原形前用 to。|I am ready _ the exam.|我已准备好应对考试。|She is ready _ the challenge.|她已准备好应对挑战。
be eager [for]|渴望|with by on|Eager for 后接名词，eager to 后接动词。|He was eager _ success.|他当时渴望成功。|Are you eager _ more freedom?|你渴望更多自由吗？
be sorry [for]|为……感到抱歉|to of with|For 后接名词或动名词。|She is sorry _ the delay.|她为延误感到抱歉。|He was sorry _ being late.|他当时为迟到感到抱歉。
be fit [for]|适合|to with by|把形容词和 for 当作一个整体，再说出引起这种感受的人或事。|Are you fit _ the job?|你适合这份工作吗？|We are fit _ the role.|我们适合这个角色。
be qualified [for]|有资格担任|with by on|把形容词和 for 当作一个整体，再说出引起这种感受的人或事。|They are qualified _ the position.|他们有资格担任这个职位。|She is qualified _ the post.|她有资格担任这个岗位。
be late [for]|参加活动或上课迟到|on from of|活动、课程前用 for，表示参加这件事迟到了。|I was late _ class.|我上课迟到了。|Were you late _ practice?|你训练迟到了吗？
be well prepared [for]|已为……做好准备|to with by|把形容词和 for 当作一个整体，再说出引起这种感受的人或事。|He was well prepared _ the contest.|他当时已为比赛做好准备。|They are well prepared _ the test.|他们已为测验做好准备。
be thankful [for]|感激|from of to|把形容词和 for 当作一个整体，再说出引起这种感受的人或事。|We are thankful _ the support.|我们感激支持。|They are thankful _ your advice.|他们感激你的建议。
be keen [on]|喜欢|by for of|Keen on doing 表示喜欢做，keen to do 表示渴望做。|She is keen _ hiking.|她喜欢徒步旅行。|I am keen _ jazz.|我喜欢爵士乐。
be dependent [on]|依赖|at to by|动词 depend 和形容词 dependent 都可搭配 on。|Are you dependent _ technology?|你依赖技术吗？|He was dependent _ public transport.|他当时依赖公共交通。
be based [in]|常驻|by for of|所在地点用 in，以某事为基础用 on。|They are based _ Shenzhen.|他们常驻深圳。|We are based _ Nanshan.|我们常驻南山。
be active [in]|积极参与|to for on|把形容词和 in 当作一个整体，再说出引起这种感受的人或事。|I am active _ sports.|我积极参与体育运动。|She is active _ community work.|她积极参与社区工作。
be involved [in]|参与|to for of|In 后说明参与的事情。|He was involved _ the event.|他当时参与这项活动。|Are you involved _ the study?|你参与这项研究吗？
be experienced [in]|在……方面有经验|of on for|把形容词和 in 当作一个整体，再说出引起这种感受的人或事。|We are experienced _ teaching.|我们在教学方面有经验。|I am experienced _ design.|我在设计方面有经验。
be successful [in]|成功地|on for by|动词 succeed 和形容词 successful 都可搭配 in。|She is successful _ raising funds.|她成功地筹到了资金。|He was successful _ solving the problem.|他当时成功地解决了问题。
be skilled [at]|擅长|for on by|Skilled 后也可用 in。|Are you skilled _ drawing?|你擅长绘画吗？|We are skilled _ repairing bikes.|我们擅长修自行车。
be weak [in]|不擅长|for of by|Weak 表示某方面薄弱，可搭配 in 或 at。|They are weak _ math.|他们不擅长数学。|She is weak _ spelling.|她不擅长拼写。
be free [from]|不受……困扰|in for to|From 表示摆脱，也可用 of。|I am free _ pain.|我不受疼痛困扰。|Are you free _ worry?|你不受忧虑困扰吗？
be safe [from]|免受……的威胁|with in of|把形容词和 from 当作一个整体，再说出引起这种感受的人或事。|He was safe _ the storm.|他当时免受暴风雨的威胁。|They are safe _ the fire.|他们免受大火的威胁。
be responsible [to]|向……负责|by of on|向谁负责用 to，对什么事负责用 for。|We are responsible _ the manager.|我们向经理负责。|They are responsible _ the board.|他们向董事会负责。
#短语动词拓展
bring [up]|提出|off down away|还可表示抚养。代词放中间，如 bring it up。|We should bring _ a question.|我们应该提出一个问题。|I want to bring _ the issue.|我想提出这个议题。
bring [back]|带回|down out up|Back 表示回到原来的地方。|Can you bring _ souvenirs?|你能带回纪念品吗？|We need to bring _ the books.|我们需要带回书。
bring [in]|引进|down away back|In 提示从外部引入。|They plan to bring _ new technology.|他们打算引进新技术。|They hope to bring _ foreign talent.|他们希望引进海外人才。
break [up]|拆散|off in on|Break up 也可表示关系破裂。|I want to break _ the group.|我想拆散小组。|We can break _ the crowd.|我们可以拆散人群。
break [through]|突破|off in out|Through 有穿过阻碍的意思。|We need to break _ the barrier.|我们需要突破障碍。|Will you break _ the defense?|你打算突破防线吗？
break [away] from|摆脱|up out back|From 后是要离开的团体或束缚。|They hope to break _ from old habits.|他们希望摆脱旧习惯。|I decided to break _ from tradition.|我决定摆脱传统。
break [into]|分成|off over by|Break into 还可指强行闯入。|Please break _ small groups.|请分成小组。|We broke _ pairs for the task.|我们两人一组完成任务。
build [up]|增强|away off out|强调逐步积累。|Will you build _ confidence?|你打算增强信心吗？|Can you build _ strength?|你能增强力量吗？
call [off]|取消|down over away|Call off 是取消，put off 是推迟。|I decided to call _ the match.|我决定取消比赛。|They plan to call _ the trip.|他们打算取消旅行。
call [up]|给……打电话|out off in|Call up 也有唤起回忆的意思。|Let’s call _ my cousin.|让我们给我的表亲打电话。|I want to call _ the office.|我想给办公室打电话。
call [back]|给……回电话|off down away|代词放中间，如 call me back。|We should call _ the customer.|我们应该给顾客回电话。|We need to call _ the doctor.|我们需要给医生回电话。
call [in]|请来|down off away|In 表示请人进来帮忙。|Can you call _ an expert?|你能请来一位专家吗？|They hope to call _ a doctor.|他们希望请来一名医生。
carry [on] with|继续|away back off|后接动词可以直接用 carry on doing。|They plan to carry _ with the work.|他们打算继续工作。|They hope to carry _ with the discussion.|他们希望继续讨论。
catch [up] with|赶上|on over off|追上用 catch up，跟上用 keep up。|I want to catch _ with the class.|我想赶上全班。|We can catch _ with the leaders.|我们可以赶上领先者。
check [out]|查看|up off down|也可表示办理退房。|We need to check _ the website.|我们需要查看网站。|Will you check _ the schedule?|你打算查看时间表吗？
check [in] at|在……办理登记|away on up|入住用 in，退房用 out。|Please check _ at the front desk.|请在前台登记入住。|We checked _ at our hotel.|我们在酒店办了入住手续。
clean [up]|清理|away on by|注意小品词 up。读完句子，再连着说一遍 clean up。|We can clean _ the beach.|我们可以清理海滩。|Let’s clean _ the classroom.|让我们清理教室。
clear [up]|澄清|on down off|天气作主语时表示放晴。|Will you clear _ a misunderstanding?|你打算澄清一场误会吗？|We should clear _ the confusion.|我们应该澄清疑惑。
come [up] to|走到……跟前|in out off|Up to 表示靠近，也能表示达到某标准。|A boy came _ to me.|一个男孩走到我跟前。|She came _ to the desk and smiled.|她走到桌前笑了笑。
come [back] to|回到|of for on|Back 表示返回。|Let’s come _ to Shenzhen.|让我们回到深圳。|I want to come _ to our topic.|我想回到我们的话题。
count [on]|依靠|at in of|与 rely on 相近。|We should count _ our team.|我们应该依靠团队。|We need to count _ our captain.|我们需要依靠队长。
cut [off]|切断|up back in|Off 表示断开。|Can you cut _ the power?|你能切断电源吗？|They hope to cut _ the water supply.|他们希望切断供水。
cut [out]|剪下|up in on|还可表示删掉不需要的部分。|They plan to cut _ the picture.|他们打算剪下这张图。|We can cut _ a paper star.|我们可以剪下一颗纸星星。
cut [up]|切碎|off on in|Up 强调整体分成小块。|I want to cut _ the fruit.|我想切碎水果。|Will you cut _ the vegetables?|你打算切碎蔬菜吗？
cut [down]|砍倒|on out in|Cut down trees 是砍树，cut down on sugar 是少吃糖。|We need to cut _ a dead tree.|我们需要砍倒一棵枯树。|Will you cut _ the old trees?|你打算砍倒那些老树吗？
dig [up]|挖出|over off out|注意小品词 up。读完句子，再连着说一遍 dig up。|They hope to dig _ old coins.|他们希望挖出古钱币。|I decided to dig _ the roots.|我决定挖出树根。
do [away] with|废除|back down in|With 后接要取消的事物。|We can do _ with the rule.|我们可以废除这条规则。|Let’s do _ with unnecessary steps.|让我们废除不必要的步骤。
end [up] with|最终得到|on over off|End up doing 表示最终做了某事。|I sometimes end _ with a new friend.|我有时会最终得到一位新朋友。|We may end _ with a different answer.|我们可能会最终得到一个不同的答案。
figure [out]|弄明白|off up down|Out 强调想出了结果。|I decided to figure _ the reason.|我决定弄明白原因。|Can you figure _ the rules?|你能弄明白规则吗？
fill [in]|填写|on away off|填表也常用 fill out a form。|Let’s fill _ the form.|让我们填写表格。|They plan to fill _ the details.|他们打算填写详细信息。
find [out]|查明|up off over|强调通过调查弄清楚。|We should find _ the truth.|我们应该查明真相。|We need to find _ the cause.|我们需要查明原因。
fit [in] with|融入|out away down|Fit in 也可单独表示合群。|Can you fit _ with the class?|你能融入班集体吗？|They hope to fit _ with the local community.|他们希望融入当地社区。
get [across]|表达清楚|up off in|也可说 get the point across。|I tried to get my point _.|我试着把观点表达清楚。|How can we get the message _?|我们怎样才能把信息传达清楚？
get [over]|克服|off up along|Over 像跨过障碍，也可以指从疾病中恢复。|I want to get _ fear.|我想克服恐惧。|Will you get _ the difficulty?|你打算克服困难吗？
get [through]|熬过|off away along|Through 有从头到尾经历的意思。|We need to get _ a hard winter.|我们需要熬过一个寒冬。|I decided to get _ the tough times.|我决定熬过艰难时期。
get [back] to|回到|up in out|也可表示稍后回复某人。|They hope to get _ to work.|他们希望回到工作。|Let’s get _ to the point.|让我们回到正题。
get [off]|走下|over on up|上下公交车用 on 和 off，上下小汽车常用 in 和 out of。|We can get _ the bus.|我们可以走下公交车。|Let’s get _ the train.|让我们走下火车。
get [on]|登上|over off away|强调上车或登机。|We got _ the train at Futian.|我们在福田上了火车。|Where did you get _ the bus?|你在哪里上的公交车？
get [away] from|远离|out back down|注意小品词 away。读完句子，再连着说一遍 get away from。|I decided to get _ from the crowds.|我决定远离人群。|Can you get _ from the noise?|你能远离喧嚣吗？
get [down] to|着手做|off on out|这里的 to 是介词，后接名词或动名词。|Let’s get _ to business.|让我们着手做正事。|They plan to get _ to writing the report.|他们打算着手做写报告。
give [out]|分发|in off over|分发还可以说 hand out。|We should give _ leaflets.|我们应该分发传单。|I want to give _ prizes.|我想分发奖品。
give [in] to|向……屈服|of to for|Give up 是放弃，give in 是让步。|Never give _ to pressure.|永远不要屈服于压力。|He finally gave _ to their demands.|他最终向他们的要求让步了。
give [back]|归还|in up off|Back 表示归还原主。|They plan to give _ the keys.|他们打算归还钥匙。|We can give _ the money.|我们可以归还钱。
go [after]|追求|to down off|After 后接追赶或争取的对象。|I want to go _ a dream.|我想追求梦想。|Will you go _ a goal?|你打算追求目标吗？
go [against]|违背|off about at|Against 表示与之相反。|This would go _ the rules.|这会违反规则。|He chose to go _ tradition.|他选择打破传统。
go [on] with|继续|up off away|Go on doing 继续原来的事，go on to do 转去做另一件事。|They hope to go _ with the lesson.|他们希望继续这节课。|Let’s go _ with the experiment.|让我们继续实验。
go [ahead] with|继续推进|away back over|Ahead 指向前推进。|We can go _ with the plan.|我们可以继续推进计划。|We should go _ with the project.|我们应该继续推进项目。
go [beyond]|超越|under against off|Beyond 指超出范围。|Will you go _ expectations?|你打算超越预期吗？|Can you go _ the textbook?|你能超越课本吗？
hand [in]|提交|up away out|上交用 in，分发用 out。|I decided to hand _ the report.|我决定提交报告。|Can you hand _ the homework?|你能提交作业吗？
hand [out]|分发|in up down|代词放中间，如 hand them out。|Let’s hand _ maps.|让我们分发地图。|They plan to hand _ worksheets.|他们打算分发练习纸。
hand [over]|移交|away off up|交给某人时在后面加 to sb.|We should hand _ the keys.|我们应该移交钥匙。|I want to hand _ control.|我想移交控制权。
hang [up]|挂断|in out down|打电话时 hang up 表示结束通话。|Can you hang _ the phone?|你能挂断电话吗？|We need to hang _ the receiver.|我们需要挂断听筒。
help [out]|帮助……渡过难关|away off down|还可说 help sb. out。|They plan to help _ a friend.|他们打算帮助一位朋友渡过难关。|They hope to help _ a neighbor.|他们希望帮助一位邻居渡过难关。
hold [back]|忍住|over up off|Back 表示把感情控制住。|I want to hold _ tears.|我想忍住眼泪。|We can hold _ laughter.|我们可以忍住笑声。
hold [on] to|紧紧抓住|up off in|也写作 hold onto，表示抓紧不放。|We need to hold _ to the rope.|我们需要紧紧抓住绳子。|I decided to hold _ to the rail.|我决定紧紧抓住栏杆。
keep [away] from|远离|over up out|注意小品词 away。读完句子，再连着说一遍 keep away from。|They hope to keep _ from the edge.|他们希望远离边缘。|Let’s keep _ from the fire.|让我们远离火源。
keep [on]|继续|off away down|后接动名词，强调持续或反复。|We can keep _ trying.|我们可以继续尝试。|We should keep _ practicing.|我们应该继续练习。
keep [up]|保持|off in down|keep up the pace 表示保持速度，keep up the good work 用于鼓励。|Will you keep _ the pace?|你打算保持速度吗？|Can you keep _ the good work?|你能保持良好表现吗？
knock [down]|拆掉|away in off|还可表示撞倒。|I decided to knock _ the wall.|我决定拆掉这堵墙。|They plan to knock _ the old building.|他们打算拆掉那栋旧楼。
lay [out]|布置|off on down|也可表示清楚地列出计划。|Let’s lay _ the room.|让我们布置房间。|I want to lay _ the garden.|我想布置花园。
leave [out]|省略|down up over|Out 表示没有包含在内。|We should leave _ details.|我们应该省略细节。|I want to leave _ the last paragraph.|我想省略最后一段。
let [go] of|松开|run put make|Go 用原形，后接 of。|Please let _ of my hand.|请松开我的手。|Do not let _ of the rope.|别松开绳子。
live [up] to|不辜负|away off out|Up to 表示达到预期标准。|They plan to live _ to our parents' hopes.|他们打算不辜负父母的期望。|They hope to live _ to their expectations.|他们希望不辜负他们的期待。
look [around]|参观|under down after|Around 表示四处看看，英式英语也用 round。|I want to look _ the campus.|我想参观校园。|We can look _ the old town.|我们可以参观古镇。
make [out]|辨认出|up back off|指费力看清或听清。|Can you make _ the words?|你能认出这些字吗？|I could barely make _ the lights.|我勉强能辨认出那些灯光。
make [up]|编造|out on away|还可指化妆或构成，要结合宾语判断。|They hope to make _ a story.|他们希望编造一个故事。|I decided to make _ an excuse.|我决定编造一个借口。
pass [on]|传递|up off out|传给某人用 pass sth. on to sb.|We can pass _ the message.|我们可以传递消息。|We should pass _ the tradition.|我们应该传递传统。
pay [back]|偿还|up out away|Pay back 强调归还，pay off 强调还清。|Will you pay _ the loan?|你打算偿还贷款吗？|Can you pay _ the money?|你能偿还钱吗？
pay [off]|还清|up away out|努力作主语时表示取得回报。|I decided to pay _ the debt.|我决定还清债务。|They plan to pay _ the loan.|他们打算还清贷款。
pick [out]|挑出|down on off|Out 强调从一组中选出。|Let’s pick _ the best photo.|让我们挑出最好的照片。|I want to pick _ a gift.|我想挑出一件礼物。
point [out]|指出|up off in|指出事实还可用 point out that。|We should point _ the problem.|我们应该指出问题。|We need to point _ the differences.|我们需要指出差别。
put [away]|收好|off in out|Away 表示放回原处。|Can you put _ the toys?|你能收好玩具吗？|They hope to put _ the tools.|他们希望收好工具。
put [down]|放下|up away off|也能表示写下，注意语境。|They plan to put _ the bag.|他们打算放下包。|They hope to put _ the phone.|他们希望放下电话。
put [forward]|提出|away off down|Forward 表示把想法拿出来供讨论。|I want to put _ a proposal.|我想提出一项提议。|We can put _ a new theory.|我们可以提出一种新理论。
put [on]|穿上|up out off|Put on 强调动作，wear 强调状态。|We need to put _ a coat.|我们需要穿上外套。|Will you put _ gloves?|你打算穿上手套吗？
put [out]|扑灭|up away on|Out 表示火熄灭。|They hope to put _ the fire.|他们希望扑灭大火。|I decided to put _ the flames.|我决定扑灭火焰。
put [up]|张贴|off away down|还可以指搭建帐篷。|We can put _ posters.|我们可以张贴海报。|Let’s put _ a notice.|让我们张贴一张通知。
put [together]|组装|out off forward|Together 表示把零件组合起来。|Will you put _ the model?|你打算组装模型吗？|We should put _ the shelf.|我们应该组装架子。
reach [out] to|主动联系|up in over|Out to 表示主动建立联系。|I decided to reach _ to new students.|我决定主动联系新同学。|They plan to reach _ to our neighbors.|他们打算主动联系邻居。
roll [up]|卷起|down away in|Up 表示卷成一卷。|Let’s roll _ the map.|让我们卷起地图。|I want to roll _ the poster.|我想卷起海报。
seek [out]|寻找|up off in|Out 表示主动寻找并找到。|We should seek _ experts.|我们应该寻找专家。|We need to seek _ new opportunities.|我们需要寻找新机会。
send [out]|发出|up away down|Out 表示向外发送。|Can you send _ invitations?|你能发出邀请吗？|They hope to send _ a warning.|他们希望发出警告。
set [aside]|留出|out off up|Aside 表示留作他用。|They plan to set _ time.|他们打算留出时间。|We can set _ some money.|我们可以留出一笔钱。
set [off] for|动身前往|up down in|表示出发也可用 set out for。|I want to set _ for Dapeng.|我想动身前往大鹏。|Will you set _ for the airport?|你打算动身前往机场吗？
set [out] to|着手做某事|in up down|Set out to do 与 set about doing 形式不同。|We need to set _ to solve the problem.|我们需要着手解决这个问题。|Will you set _ to solve the puzzle?|你打算着手解决这个谜题吗？
show [off]|炫耀|on away down|Off 在这里表示刻意展示。|He likes to show _ his medal.|他喜欢炫耀自己的奖牌。|She showed _ her new skills.|她展示了一番自己的新技能。
sort [out]|整理|up off on|也能表示解决问题。|We can sort _ the files.|我们可以整理文件。|Let’s sort _ the notes.|让我们整理笔记。
speak [up] for|为……发声|off away down|Up 强调勇敢说出来。|Will you speak _ for others?|你打算为他人发声吗？|We should speak _ for our classmates.|我们应该为同学们发声。
speed [up]|加快|out away off|加速用 speed up，减速用 slow down。|I decided to speed _ the process.|我决定加快进程。|Can you speed _ the recovery?|你能加快恢复速度吗？
stand [up] for|维护|down off in|Up for 表示站出来捍卫。|Let’s stand _ for our rights.|让我们维护我们的权利。|They plan to stand _ for the truth.|他们打算维护真理。
switch [off]|关闭|up in on|打开用 on，关闭用 off。|We should switch _ the lights.|我们应该关闭灯。|We need to switch _ the computer.|我们需要关闭电脑。
take [after]|与长辈相像|off up on|表示与家中长辈相像。|I take _ my mother.|我像我妈妈。|Does he take _ his father?|他像他爸爸吗？
take [apart]|拆开|in over off|Apart 强调分成零件。|They plan to take _ the clock.|他们打算拆开时钟。|We can take _ the machine.|我们可以拆开机器。
take [down]|记下|on up over|也可以说 write down。|I want to take _ the address.|我想记下地址。|Will you take _ his number?|你打算记下他的号码吗？
take [in]|吸收|away off out|也能表示收留或欺骗，结合宾语判断。|We need to take _ new ideas.|我们需要吸收新想法。|I decided to take _ information.|我决定吸收信息。
take [on]|承担|in off away|还可指雇用或呈现。|They hope to take _ responsibility.|他们希望承担责任。|Let’s take _ a new task.|让我们承担一项新任务。
take [over]|接管|in off away|Over 表示控制权发生转移。|We can take _ the company.|我们可以接管公司。|Let’s take _ the project.|让我们接管项目。
throw [away]|扔掉|on in up|也可用 throw out。|Will you throw _ old magazines?|你打算扔掉旧杂志吗？|We should throw _ broken toys.|我们应该扔掉坏玩具。
try [on]|试穿|in up off|代词放中间，如 try them on。|I decided to try _ this jacket.|我决定试穿这件夹克。|Can you try _ these shoes?|你能试穿这双鞋吗？
try [out]|测试|on in up|Try out for 后接想加入的队伍。|Let’s try _ the new method.|让我们测试新方法。|They plan to try _ this app.|他们打算测试这个应用。
turn [into]|变成|on down off|强调发生变化。|You might turn _ a different person.|你可能会变成另一个人。|Did you turn _ a better listener?|你有没有变成更善于倾听的人？
turn [over]|翻转|in off up|代词放在中间，如 turn it over。|Can you turn _ the card?|你能翻转卡片吗？|We need to turn _ the page.|我们需要翻转书页。
turn [on]|打开|down off up|与 turn off 相对。|They plan to turn _ the light.|他们打算打开灯。|We can turn _ the fan.|我们可以打开风扇。
turn [off]|关掉|on over up|与 turn on 相对。|I want to turn _ the radio.|我想关掉收音机。|Will you turn _ the tap?|你打算关掉水龙头吗？
wake [up]|叫醒|out down away|人自然醒来也可直接说 wake up。|We need to wake _ my brother.|我们需要叫醒我的弟弟。|I decided to wake _ the children.|我决定叫醒孩子们。
work [on]|致力于|in away off|On 表示持续投入，out 强调得到结果。|They hope to work _ the project.|他们希望致力于这个项目。|Let’s work _ a new design.|让我们致力于一项新设计。
work [with]|与……共事|to by of|With 表示合作对象。|We can work _ local teachers.|我们可以与当地老师共事。|We should work _ engineers.|我们应该与工程师共事。
write [down]|写下|off on out|代词放中间，如 write them down。|Will you write _ the key points?|你打算写下要点吗？|Can you write _ your ideas?|你能写下你的想法吗？
#动词与名词进阶
[make] a decision|作决定|do put hold|也可说 decide to do；决定做某事用 make a decision to do。|We should _ a decision before noon.|我们应该中午前作决定。|I want to _ a decision by Friday.|我想周五前作决定。
[make] a good impression|留下好印象|do get set|给某人留下印象用 on sb.|They plan to _ a good impression during the interview.|他们打算面试时留下好印象。|They hope to _ a good impression on the first day.|他们希望第一天留下好印象。
[make] friends|交朋友|do take put|交朋友用复数 friends，和谁交朋友用 with sb.|I want to _ friends on campus.|我想在校园里交朋友。|We can _ friends in the community.|我们可以在社区里交朋友。
[make] a choice|作出选择|do hold put|把 make a choice 作为一个整体回忆，特别注意名词前是否有冠词。|We need to _ a choice this time.|我们需要这次作出选择。|Will you _ a choice next time?|你打算下次作出选择吗？
[make] preparations|做准备|do take get|常用复数 preparations，准备做某事可说 prepare to do。|They hope to _ preparations for the event.|他们希望为这次活动做准备。|I decided to _ preparations for the festival.|我决定为这个节日做准备。
[make] an announcement|发布通知|take do put|Announcement 开头是元音音素，前面用 an。|We can _ an announcement at the meeting.|我们可以在会上发布通知。|Let’s _ an announcement in public.|让我们当众发布通知。
[make] a suggestion|提出建议|do get put|Suggestion 可数，advice 不可数。|Will you _ a suggestion in class?|你打算在课堂上提出建议吗？|We should _ a suggestion after school.|我们应该放学后提出建议。
[make] a speech|发表演讲|do take put|发表演讲还可用 give 或 deliver。|I decided to _ a speech at the meeting.|我决定在会上发表演讲。|Can you _ a speech in public?|你能当众发表演讲吗？
[make] a promise|许下诺言|do take put|许诺用 make，履行用 keep，违背用 break。|I sometimes _ a promise at the meeting.|我有时会在会上许下诺言。|We may _ a promise in public.|我们可能会当众许下诺言。
[make] a change|作出改变|do set put|把 make a change 作为一个整体回忆，特别注意名词前是否有冠词。|We should _ a change this time.|我们应该这次作出改变。|I want to _ a change next time.|我想下次作出改变。
[make] a list|列清单|do stay catch|列出具体内容用 a list of。|Can you _ a list at school?|你能在学校列清单吗？|We need to _ a list at home.|我们需要在家列清单。
[make] a profit|盈利|do set put|Profit 指利润，常与 make 或 earn 连用。|We hope to _ a profit this term.|我们希望本学期盈利。|Can we _ a profit next year?|我们能明年盈利吗？
[make] a living|谋生|do hold put|靠某种方式谋生用 make a living by doing。|Many artists _ a living in Shenzhen.|许多艺术家在深圳谋生。|How does she _ a living?|她靠什么谋生？
[make] an attempt|作出尝试|do take put|Attempt 后可接 to do，也可用 at doing。|We need to _ an attempt this term.|我们需要本学期作出尝试。|Will you _ an attempt next year?|你打算明年作出尝试吗？
[make] an observation|进行观察|do put set|动词形式是 observe。|They hope to _ an observation in the lab.|他们希望在实验室里进行观察。|I decided to _ an observation during the field trip.|我决定在实地考察时进行观察。
[make] a noise|发出声响|do get take|Noise 也可作不可数名词，如 make too much noise。|Don't _ a noise in the library.|在图书馆里不要出声。|The door may _ a noise.|这扇门可能会发出声响。
[make] arrangements|作出安排|do take put|Arrangements 表示具体安排时常用复数。|Will you _ arrangements for the event?|你打算为这次活动作出安排吗？|We should _ arrangements for the festival.|我们应该为这个节日作出安排。
[make] a plan|制订计划|do take hold|动词 plan 后可接不定式。|They want to _ a plan as a team.|他们想以团队的形式制订计划。|Our team aims to _ a plan with our partners.|我们队力争和伙伴一起制订计划。
[make] the most of the time|充分利用时间|do put hold|The most 也可换成 the best。|Let’s _ the most of the time before the exam.|让我们考前充分利用时间。|They plan to _ the most of the time during the competition.|他们打算比赛时充分利用时间。
[make] sense of the data|弄懂数据|do take get|Make sense 是讲得通，后跟理解的对象时加 of。|We should _ sense of the data this time.|我们应该这次弄懂数据。|I want to _ sense of the data next time.|我想下次弄懂数据。
[make] room for new members|为新成员腾出位置|take do put|Room 表示空间时不可数。|Can you _ room for new members this term?|你能本学期为新成员腾出位置吗？|We need to _ room for new members next year.|我们需要明年为新成员腾出位置。
[make] contributions|作贡献|do take put|表示为某事作贡献用 contributions to。|They plan to _ contributions on campus.|他们打算在校园里作贡献。|They hope to _ contributions in the community.|他们希望在社区里作贡献。
[take] action|采取行动|do put bring|Action 表示行动时常不加冠词。|I want to _ action before noon.|我想中午前采取行动。|We can _ action by Friday.|我们可以周五前采取行动。
[take] notes|记笔记|do get put|常用复数 notes，记下某事还可说 note sth. down。|We need to _ notes in class.|我们需要在课堂上记笔记。|Will you _ notes after school?|你打算放学后记笔记吗？
[take] a break|休息一下|do give put|也可说 have a break。|They hope to _ a break before we leave.|他们希望出发前休息一下。|I decided to _ a break after lunch.|我决定午饭后休息一下。
[take] a deep breath|深吸一口气|do make put|Breath 是名词，breathe 是动词。|We can _ a deep breath before the exam.|我们可以考前深吸一口气。|Let’s _ a deep breath during the competition.|让我们比赛时深吸一口气。
[take] photos|拍照|do give put|给某人拍照可以说 take photos of sb.|Will you _ photos for the event?|你打算为这次活动拍照吗？|We should _ photos for the festival.|我们应该为这个节日拍照。
[take] responsibility|承担责任|put do bring|负责的事用 for 引出。|I decided to _ responsibility at work.|我决定在工作中承担责任。|Can you _ responsibility during training?|你能在训练时承担责任吗？
[take] a risk|冒险|make do put|也可用 take risks，risk 作动词后可接 doing。|Let’s _ a risk this time.|让我们这次冒险。|They plan to _ a risk next time.|他们打算下次冒险。
[take] precautions|采取预防措施|do make get|Precautions 常用复数。|We should _ precautions after the storm.|我们应该暴风雨过后采取预防措施。|I want to _ precautions in an emergency.|我想在紧急情况下采取预防措施。
[take] turns|轮流|do make get|轮流做某事可说 take turns doing 或 take turns to do。|We _ turns feeding the cat.|我们轮流喂猫。|Please _ turns to speak.|请轮流发言。
[take] control|掌握控制权|give do put|接对象时说 take control of。|They plan to _ control under pressure.|他们打算承受压力时掌握控制权。|They hope to _ control in a crisis.|他们希望危急时刻掌握控制权。
[take] charge|负责|do put bring|负责某事用 take charge of，不加 the。|I want to _ charge under pressure.|我想承受压力时负责。|We can _ charge in a crisis.|我们可以危急时刻负责。
[take] the lead|取得领先|do put keep|这里的 lead 是名词，前面有 the。|We need to _ the lead on the field.|我们需要在赛场上取得领先。|Will you _ the lead in the final?|你打算在决赛中取得领先吗？
[take] a seat|坐下|do make put|比 sit down 更委婉。|They hope to _ a seat before we leave.|他们希望出发前坐下。|I decided to _ a seat after lunch.|我决定午饭后坐下。
[take] a look|看一看|do make put|后接对象时用 at。|We can _ a look in class.|我们可以在课堂上看一看。|Let’s _ a look after school.|让我们放学后看一看。
[take] a walk|散步|make do put|还可以说 go for a walk。|Will you _ a walk every morning?|你打算每天早上散步吗？|We should _ a walk on weekends.|我们应该周末散步。
[take] the trouble to explain|费心解释|do make get|Take the trouble to do 表示不辞辛劳做某事。|Let’s _ the trouble to explain in class.|让我们在课堂上费心解释。|They plan to _ the trouble to explain after school.|他们打算放学后费心解释。
[take] time to relax|抽时间放松|do bring put|也可说 make time to do。|We should _ time to relax before the exam.|我们应该考前抽时间放松。|I want to _ time to relax during the competition.|我想比赛时抽时间放松。
[take] safety seriously|认真对待安全问题|do make get|Take sth. seriously 中间放重视的事。|Can you _ safety seriously at work?|你能在工作中认真对待安全问题吗？|We need to _ safety seriously during training.|我们需要在训练时认真对待安全问题。
[take] the test|参加测试|make put get|参加考试用 take，考试通过才用 pass。|They plan to _ the test this term.|他们打算本学期参加测试。|They hope to _ the test next year.|他们希望明年参加测试。
[take] effect|生效|do make get|规章、措施生效，不加冠词。|The new rules take _ on Friday.|新规定周五生效。|When will the changes take _?|这些变动什么时候生效？
[do] my best|尽我所能|make take give|表示尽力做某事用 do one's best to do。|I'll _ my best this time.|这次我会尽全力。|I promise to _ my best next time.|我保证下次会竭尽全力。
[do] housework|做家务|make take put|Housework 不可数，不说 houseworks。|They hope to _ housework every morning.|他们希望每天早上做家务。|I decided to _ housework on weekends.|我决定周末做家务。
[do] homework|做作业|make take put|Homework 是不可数名词。|We can _ homework at school.|我们可以在学校做作业。|Let’s _ homework at home.|让我们在家做作业。
[do] research|做研究|give put hold|研究某个课题用 research on。|Will you _ research in the lab?|你打算在实验室里做研究吗？|We should _ research during the field trip.|我们应该在实地考察时做研究。
[do] volunteer work|做志愿工作|make take put|work 表示工作时不可数，注意 volunteer 在这里修饰 work。|I decided to _ volunteer work on campus.|我决定在校园里做志愿工作。|Can you _ volunteer work in the community?|你能在社区里做志愿工作吗？
[do] exercise|锻炼身体|make give put|Exercise 表示锻炼时不可数，练习题则可数。|We _ some exercise every day.|我们每天都锻炼一下。|How often do you _ exercise?|你多久锻炼一次？
[do] the right thing|做正确的事|make take put|把 do the right thing 作为一个整体回忆，特别注意名词前是否有冠词。|We should _ the right thing as a team.|我们应该以团队的形式做正确的事。|I want to _ the right thing with our partners.|我想和伙伴一起做正确的事。
[give] a talk|作报告|take build put|主题用 on 引出。|Can you _ a talk at the meeting?|你能在会上作报告吗？|We need to _ a talk in public.|我们需要当众作报告。
[give] an example|举例|take do put|接具体内容时用 an example of。|They plan to _ an example in class.|他们打算在课堂上举例。|They hope to _ an example after school.|他们希望放学后举例。
[give] a presentation|做展示|take bring put|还可用 deliver a presentation。|I want to _ a presentation at the meeting.|我想在会上做展示。|We can _ a presentation in public.|我们可以当众做展示。
[give] an explanation|作出解释|take do put|Explanation 的动词是 explain。|We need to _ an explanation at the meeting.|我们需要在会上作出解释。|Will you _ an explanation in public?|你打算当众作出解释吗？
[give] a clear answer|明确作答|do take put|对问题的回答用 an answer to。|They hope to _ a clear answer during the interview.|他们希望面试时明确作答。|I decided to _ a clear answer on the first day.|我决定第一天明确作答。
[give] advice|给出建议|do take make|一条建议用 a piece of advice。|We can _ advice at the meeting.|我们可以在会上给出建议。|Let’s _ advice in public.|让我们当众给出建议。
[keep] calm|保持冷静|make do take|Keep 后接形容词表示保持某状态。|Will you _ calm under pressure?|你打算承受压力时保持冷静吗？|We should _ calm in a crisis.|我们应该危急时刻保持冷静。
[keep] quiet|保持安静|make do take|Quiet 是形容词，quite 是副词。|I decided to _ quiet in the library.|我决定在图书馆里保持安静。|Can you _ quiet on the train?|你能在火车上保持安静吗？
[keep] a diary|记日记|make take do|Keep 强调持续记录。|Let’s _ a diary this term.|让我们本学期记日记。|They plan to _ a diary next year.|他们打算明年记日记。
[keep] a record|做记录|do take put|记录某事用 keep a record of。|We should _ a record at school.|我们应该在学校做记录。|I want to _ a record at home.|我想在家做记录。
[keep] an eye on the exits|留意出口|make hold put|注意 eye 用单数，on 后接留意的对象。|Can you _ an eye on the exits under pressure?|你能承受压力时留意出口吗？|We need to _ an eye on the exits in a crisis.|我们需要危急时刻留意出口。
[keep] pace with the class|跟上班级进度|do take make|Pace 前没有冠词，和 keep up with 意思相近。|I can _ pace with the class now.|我现在能跟上班级进度了。|It is hard to _ pace with the class.|跟上班级进度很难。
[keep] a balance|保持平衡|do put take|两者之间用 a balance between A and B。|I want to _ a balance at work.|我想在工作中保持平衡。|We can _ a balance during training.|我们可以在训练时保持平衡。
[hold] a meeting|开会|make do put|还可以说 have a meeting。|We need to _ a meeting for the event.|我们需要为这次活动开会。|Will you _ a meeting for the festival?|你打算为这个节日开会吗？
[hold] an exhibition|举办展览|make do take|展出某物可说 put sth. on display。|They hope to _ an exhibition on campus.|他们希望在校园里举办展览。|I decided to _ an exhibition in the community.|我决定在社区里举办展览。
[hold] a different view|持不同观点|do make put|View 表示观点时是可数名词。|Some experts _ a different view.|一些专家持不同观点。|I _ a different view on homework.|我对家庭作业有不同看法。
[break] a record|打破纪录|do take put|创造纪录用 set，打破纪录用 break。|Can we _ a record on the field?|我们能在赛场上打破纪录吗？|They want to _ a record in the final.|他们想在决赛中打破纪录。
[set] a new record|创造新纪录|take do put|Set 的过去式和过去分词仍是 set。|We hope to _ a new record on the field.|我们希望在赛场上创造新纪录。|Can we _ a new record in the final?|我们能在决赛中创造新纪录吗？
[set] a goal|设定目标|take do put|设定用 set，达到目标用 reach 或 achieve。|Let’s _ a goal this term.|让我们本学期设定目标。|They plan to _ a goal next year.|他们打算明年设定目标。
[set] a deadline|设定截止日期|do put take|赶上截止日期用 meet the deadline。|We should _ a deadline before noon.|我们应该中午前设定截止日期。|I want to _ a deadline by Friday.|我想周五前设定截止日期。
[meet] the deadline|按时完成任务|do get put|Miss the deadline 表示错过截止日期。|Can we _ the deadline this time?|我们能这次按时完成任务吗？|They want to _ the deadline next time.|他们想下次按时完成任务。
[meet] the requirements|达到要求|give take put|也可用 satisfy the requirements。|They plan to _ the requirements at work.|他们打算在工作中达到要求。|They hope to _ the requirements during training.|他们希望在训练时达到要求。
[meet] their needs|满足他们的需求|give take put|Meet 在这里表示满足。|I want to _ their needs this time.|我想这次满足他们的需求。|We can _ their needs next time.|我们可以下次满足他们的需求。
[draw] a comparison|作比较|give take put|常用 draw a comparison between A and B。|We need to _ a comparison in the essay.|我们需要在文章里作比较。|Will you _ a comparison in the report?|你打算在报告中作比较吗？
[draw] attention to the problem|引起对问题的关注|take do put|自己留意用 pay attention to，引起关注用 draw attention to。|They hope to _ attention to the problem in the essay.|他们希望在文章里引起对问题的关注。|I decided to _ attention to the problem in the report.|我决定在报告中引起对问题的关注。
[raise] a question|提出问题|rise grow lift|及物动词 raise 后可直接接宾语，rise 不行。|We can _ a question during the debate.|我们可以在辩论时提出问题。|Let’s _ a question in the discussion.|让我们在讨论中提出问题。
[raise] funds|筹款|rise grow lift|用 for 引出筹款目的。|Will you _ funds on campus?|你打算在校园里筹款吗？|We should _ funds in the community.|我们应该在社区里筹款。
[raise] money|募捐|rise lift grow|Money 不可数，筹款也用 raise funds。|I decided to _ money on campus.|我决定在校园里募捐。|Can you _ money in the community?|你能在社区里募捐吗？
[gain] experience|积累经验|do put make|经验不可数，一次经历是 an experience。|Let’s _ experience at work.|让我们在工作中积累经验。|They plan to _ experience during training.|他们打算在训练时积累经验。
[gain] confidence|增强信心|do put make|常搭配 gain 或 build。|We should _ confidence during the interview.|我们应该面试时增强信心。|I want to _ confidence on the first day.|我想第一天增强信心。
[build] trust|建立信任|do put take|Trust 常作不可数名词。|Can you _ trust as a team?|你能以团队的形式建立信任吗？|We need to _ trust with our partners.|我们需要和伙伴一起建立信任。
[face] a challenge|面对挑战|do put give|主动说 face a challenge，被动结构是 be faced with a challenge。|You might _ a challenge at work.|你可能会在工作中面对挑战。|Did you _ a challenge during training?|你有没有在训练时面对挑战？
[win] the game|赢得比赛|beat hit do|赢得比赛用 win，打败对手用 beat。|Can our team _ the game?|我们队能赢下比赛吗？|One point could _ the game.|再拿一分就能赢得比赛。
[win] a medal|赢得奖牌|beat hit do|金牌是 a gold medal。|We hope to _ a medal on the field.|我们希望在赛场上赢得奖牌。|Can we _ a medal in the final?|我们能在决赛中赢得奖牌吗？
[score] a goal|进球|do give put|Score 这里是动词。|Our team aims to _ a goal on the field.|我们队力争在赛场上进球。|We hope to _ a goal in the final.|我们希望在决赛中进球。
[solve] the problem|解决问题|reply attend answer|Solution to the problem 是名词结构。|We can _ the problem this time.|我们可以这次解决问题。|Let’s _ the problem next time.|让我们下次解决问题。
[conduct] an experiment|做实验|give take put|也可说 do 或 carry out an experiment。|Will you _ an experiment in the lab?|你打算在实验室里做实验吗？|We should _ an experiment during the field trip.|我们应该在实地考察时做实验。
[conduct] a survey|开展调查|give take put|名词 survey 前用 a。|I decided to _ a survey on campus.|我决定在校园里开展调查。|Can you _ a survey in the community?|你能在社区里开展调查吗？
[reach] a conclusion|得出结论|arrive do take|还可用 draw a conclusion。|Let’s _ a conclusion in the essay.|让我们在文章里得出结论。|They plan to _ a conclusion in the report.|他们打算在报告中得出结论。
[reach] a compromise|达成妥协|arrive give do|Reach 后直接接宾语，come 后需加 to。|We should _ a compromise during the debate.|我们应该在辩论时达成妥协。|I want to _ a compromise in the discussion.|我想在讨论中达成妥协。
[share] ideas|交流想法|do take put|和某人分享用 share sth. with sb.|Can you _ ideas as a team?|你能以团队的形式交流想法吗？|We need to _ ideas with our partners.|我们需要和伙伴一起交流想法。
[develop] a habit|养成习惯|do put take|习惯做某事用 the habit of doing。|It takes time to _ a habit.|养成习惯需要时间。|Try to _ a habit of reading.|试着养成阅读的习惯。
[form] good habits|养成好习惯|do take put|Form 作动词，表示形成。|I want to _ good habits at school.|我想在学校养成好习惯。|We can _ good habits at home.|我们可以在家养成好习惯。
[offer] help|主动提供帮助|take do make|主动提出做某事用 offer to do。|We need to _ help for the event.|我们需要为这次活动主动提供帮助。|Will you _ help for the festival?|你打算为这个节日主动提供帮助吗？
[follow] instructions|按说明操作|make put get|Instructions 表示操作说明时常用复数。|They hope to _ instructions at work.|他们希望在工作中按说明操作。|I decided to _ instructions during training.|我决定在训练时按说明操作。
[learn] a lesson|吸取教训|do put hold|从某事中吸取教训用 learn a lesson from。|We may _ a lesson this time.|我们可能会这次吸取教训。|I sometimes _ a lesson next time.|我有时会下次吸取教训。
[save] energy|节约能源|hold take leave|与 waste energy 相对。|Will you _ energy on campus?|你打算在校园里节约能源吗？|We should _ energy in the community.|我们应该在社区里节约能源。
[provide] support|提供支持|do make put|Provide support for sb. 也可改成 provide sb. with support。|I decided to _ support for the event.|我决定为这次活动提供支持。|Can you _ support for the festival?|你能为这个节日提供支持吗？
[express] thanks|表达感谢|do put take|Thanks 用复数，向某人致谢用 to。|Let’s _ thanks at the meeting.|让我们在会上表达感谢。|They plan to _ thanks in public.|他们打算当众表达感谢。
[show] respect|表示尊重|make do take|对某人表示尊重用 show respect for sb.|We should _ respect at the meeting.|我们应该在会上表示尊重。|I want to _ respect in public.|我想当众表示尊重。
[earn] respect|赢得尊重|do put make|靠表现赢得可用 earn、gain 或 win。|Can you _ respect at work?|你能在工作中赢得尊重吗？|We need to _ respect during training.|我们需要在训练时赢得尊重。
[tell] the truth|说实话|say talk put|说实话和说谎都用 tell。|They plan to _ the truth at the meeting.|他们打算在会上说实话。|They hope to _ the truth in public.|他们希望当众说实话。
[tell] a story|讲故事|say speak talk|讲故事用 tell，发表演讲用 give。|I want to _ a story on stage.|我想在舞台上讲故事。|We can _ a story in front of the class.|我们可以在全班面前讲故事。
[ask] a question|提问|do take put|Ask sb. a question 中间直接放人。|We need to _ a question in class.|我们需要在课堂上提问。|Will you _ a question after school?|你打算放学后提问吗？
[pay] a compliment|称赞别人|do set put|Pay sb. a compliment 表示称赞某人。|How do you _ a compliment in English?|用英语怎么夸人？|I wanted to _ a compliment to our host.|我想赞美一下主人。
[seek] help|寻求帮助|do make put|Seek 可以直接接宾语，不必再加 for。|Will you _ help after the storm?|你打算暴风雨过后寻求帮助吗？|We should _ help in an emergency.|我们应该在紧急情况下寻求帮助。
[spread] the word|传播消息|do get take|Word 在此表示消息。|I decided to _ the word on campus.|我决定在校园里传播消息。|Can you _ the word in the community?|你能在社区里传播消息吗？
[follow] a routine|按惯例行事|do make put|Routine 表示日常惯例。|Let’s _ a routine every morning.|让我们每天早上按惯例行事。|They plan to _ a routine on weekends.|他们打算周末按惯例行事。
#语法填空·非谓语
enjoy [doing] sth.|喜欢某事|play plays played|Enjoy 后接动名词，不能接不定式。|We enjoy _ chess.|我们喜欢下棋。|Do you enjoy _ tennis?|你喜欢打网球吗？
avoid [doing] sth.|避免某事|make makes made|这里用动名词，连读 avoid making。|I avoid _ noise.|我避免制造噪声。|My friends avoid _ mistakes.|我的朋友们避免犯错。
consider [doing] sth.|考虑某事|study studies studied|考虑做某事是 consider doing，把某人看作是 consider sb. to be。|They consider _ abroad.|他们考虑出国留学。|Do they consider _ history?|他们考虑学历史吗？
suggest [doing] sth.|建议某事|start starts started|Suggest 后接 doing，或用 that 从句。|Do you suggest _ early?|你建议早点开始吗？|We suggest _ a club.|我们建议成立社团。
finish [doing] sth.|做完某事|write writes wrote|这里用动名词，连读 finish writing。|Did you finish _ the report?|你写完报告了吗？|I must finish _ my story.|我必须写完我的故事。
practice [doing] sth.|练习某事|speak speaks spoke|这里用动名词，连读 practice speaking。|Do they practice _ English?|他们练习说英语吗？|They practice _ in public.|他们练习当众讲话。
imagine [doing] sth.|想象某事|live lives lived|这里用动名词，连读 imagine living。|We imagine _ on Mars.|我们想象在火星上生活。|Do you imagine _ by the sea?|你想象住在海边吗？
mind [doing] sth.|介意某事|share shares shared|Would you mind 后也接动名词。|I mind _ a room.|我介意与人同住一间房。|My friends mind _ a desk.|我的朋友们介意共用一张桌子。
miss [doing] sth.|怀念某事|play plays played|这里用动名词，连读 miss playing。|They miss _ outside.|他们怀念在户外玩。|Do they miss _ in the park?|他们怀念在公园玩吗？
risk [doing] sth.|冒险做某事|lose loses lost|这里用动名词，连读 risk losing。|You risk _ money.|你有赔钱的风险。|We risk _ everything.|我们面临失去一切的风险。
admit [doing] sth.|承认某事|take takes took|这里用动名词，连读 admit taking。|My friends admit _ the money.|我的朋友们承认拿了钱。|I admit _ the key.|我承认拿了钥匙。
deny [doing] sth.|否认某事|see sees saw|这里用动名词，连读 deny seeing。|Do they deny _ the note?|他们否认见过那张字条吗？|They deny _ the accident.|他们否认目睹过事故。
delay [doing] sth.|推迟某事|leave leaves left|这里用动名词，连读 delay leaving。|We delay _ home.|我们推迟离家。|Do you delay _ the city?|你推迟离开城市吗？
postpone [doing] sth.|推迟某事|hold holds held|这里用动名词，连读 postpone holding。|I postpone _ the meeting.|我推迟开会。|My friends postpone _ the race.|我的朋友们推迟举办比赛。
dislike [doing] sth.|不喜欢某事|wait waits waited|这里用动名词，连读 dislike waiting。|They dislike _ in line.|他们不喜欢排队等候。|Do they dislike _ outside?|他们不喜欢在外面等吗？
appreciate [doing] sth.|感激能做某事|have has had|这里用动名词，连读 appreciate having。|I appreciate _ this opportunity.|我很感激能有这个机会。|We appreciate _ time together.|我们很珍惜相聚的时光。
recommend [doing] sth.|建议某事|visit visits visited|这里用动名词，连读 recommend visiting。|My friends recommend _ the museum.|我的朋友们建议参观博物馆。|I recommend _ Dapeng.|我建议游览大鹏。
resist [doing] sth.|忍住不做某事|buy buys bought|这里用动名词，连读 resist buying。|I could not resist _ a snack.|我忍不住买了零食。|She tried to resist _ more clothes.|她努力忍住不再买衣服。
quit [doing] sth.|停止某事|play plays played|这里用动名词，连读 quit playing。|We quit _ video games.|我们停止打电子游戏。|Do you quit _ cards?|你停止打牌吗？
keep [doing] sth.|坚持某事|try tries tried|这里用动名词，连读 keep trying。|I keep _ new things.|我坚持尝试新事物。|My friends keep _ different methods.|我的朋友们坚持尝试不同方法。
feel like [doing] sth.|想要某事|go goes went|Like 在这里是介词，后接动名词。|They feel like _ out.|他们想要出去。|Do they feel like _ for a walk?|他们想要散步吗？
spend time [doing] sth.|花时间某事|learn learns learned|Spend time doing 也可以加 in。|Do you spend time _ English?|你花时间学英语吗？|We spend time _ to cook.|我们花时间学做饭。
have trouble [doing] sth.|在某事时遇到困难|find finds found|Trouble 后可用 in doing，in 常省略。|My friends have trouble _ the way.|我的朋友们在找路时遇到困难。|I have trouble _ a seat.|我在找座位时遇到困难。
can't help [doing] sth.|忍不住做某事|laugh laughs laughed|忍不住做某事用 doing，不能帮忙做某事用 do。|I can't help _ at his jokes.|他一讲笑话我就忍不住笑。|We can't help _ at the scene.|看到这一幕我们忍不住笑了。
be busy [doing] sth.|忙着某事|prepare prepares prepared|Busy 后直接接动名词，接名词则用 with。|We are busy _ lessons.|我们忙着备课。|They are busy _ dinner.|他们忙着准备晚饭。
get used to [doing] sth.|逐渐习惯某事|live lives lived|强调从不习惯到习惯的变化。|My friends get used to _ alone.|我的朋友们逐渐习惯独自生活。|I get used to _ in a city.|我逐渐习惯住在城市里。
stop [doing] sth.|不再某事|talk talks talked|Stop doing 表示停止原来的动作。|We stop _ in class.|我们不再课上说话。|Do you stop _ about it?|你不再谈论这件事吗？
stop to [do] sth.|停下来某事|talking talks talked|Stop to do 是停下手头的事，转而去做另一件事。|I stop to _ to the guide.|我停下来与导游交谈。|My friends stop to _ to a friend.|我的朋友们停下来和朋友交谈。
remember [doing] sth.|记得曾经某事|meet meets met|记得做过用 doing，事情已经发生。|They remember _ the writer.|他们记得曾经见过那位作家。|Do they remember _ the coach?|他们记得曾经见过教练吗？
remember to [do] sth.|记得要某事|locking locks locked|记得去做用 to do，强调没有忘记任务。|Do you remember to _ the door?|你记得要锁门吗？|We remember to _ the bike.|我们记得要锁自行车。
forget [doing] sth.|忘记曾经某事|tell tells told|忘记做过用 doing，事情实际发生过。|My friends forget _ him.|我的朋友们忘记曾经告诉过他。|I forget _ the class.|我忘记曾经告诉过全班。
forget to [do] sth.|忘记要某事|turning turns turned|忘记去做用 to do，动作没有完成。|Do they forget to _ off the lights?|他们忘记要关灯吗？|They forget to _ off the tap.|他们忘记要关水龙头。
regret [doing] sth.|后悔某事|say says said|Regret doing 表示对已发生的事后悔。|We regret _ that.|我们后悔说了那番话。|Do you regret _ no?|你后悔拒绝了吗？
regret to [do] sth.|很遗憾地某事|informing informs informed|正式通知坏消息时常用 regret to inform。|I regret to _ you of the delay.|我很遗憾地通知你延期。|My friends regret to _ you of the change.|我的朋友们很遗憾地通知你变动。
try [doing] sth.|尝试某事|use uses used|Try doing 强调试用一种方法。|They try _ a map.|他们尝试使用地图。|Do they try _ a new tool?|他们尝试使用新工具吗？
try to [do] sth.|尽力某事|solving solves solved|Try to do 强调努力争取做成。|Do you try to _ the puzzle?|你尽力解开谜题吗？|We try to _ the problem.|我们尽力解决问题。
go on [doing] sth.|继续某事|discuss discusses discussed|继续原来的事用 doing。|My friends go on _ the plan.|我的朋友们继续讨论计划。|I go on _ the issue.|我继续讨论这个问题。
go on to [do] sth.|接着做另一件事|discussing discusses discussed|做完一件事接着做另一件事用 to do。|We then went on to _ costs.|然后我们转而讨论费用。|She went on to _ the results.|接下来她开始讨论结果。
mean to [do] sth.|打算某事|helping helps helped|Mean to do 表示打算，mean doing 表示意味着。|We mean to _ you.|我们打算帮助你。|Do you mean to _ the team?|你打算帮助团队吗？
hope to [do] sth.|希望某事|visiting visits visited|不定式 to 后接动词原形，连读 hope to visit。|I hope to _ Shenzhen.|我希望游览深圳。|My friends hope to _ the show.|我的朋友们希望参观展览。
wish to [do] sth.|希望某事|seeing sees saw|不定式 to 后接动词原形，连读 wish to see。|They wish to _ you again.|他们希望再见到你。|Do they wish to _ the world?|他们希望看看世界吗？
plan to [do] sth.|计划某事|starting starts started|不定式 to 后接动词原形，连读 plan to start。|Do you plan to _ a business?|你计划创业吗？|We plan to _ a band.|我们计划组建乐队。
decide to [do] sth.|决定某事|joining joins joined|不定式 to 后接动词原形，连读 decide to join。|My friends decide to _ the club.|我的朋友们决定加入社团。|I decide to _ the team.|我决定加入球队。
agree to [do] sth.|同意某事|sharing shares shared|不定式 to 后接动词原形，连读 agree to share。|Do they agree to _ the cost?|他们同意分摊费用吗？|They agree to _ the prize.|他们同意分享奖品。
refuse to [do] sth.|拒绝某事|giving gives gave|不定式 to 后接动词原形，连读 refuse to give。|We refuse to _ up.|我们拒绝放弃。|Do you refuse to _ an answer?|你拒绝给出回答吗？
manage to [do] sth.|设法做成某事|getting gets got|Manage to do 强调最终做成了，try to do 不一定成功。|How did you manage to _ home?|你是怎么设法回到家的？|We managed to _ tickets.|我们设法买到了票。
fail to [do] sth.|没能某事|meeting meets met|不定式 to 后接动词原形，连读 fail to meet。|They fail to _ the deadline.|他们没能赶上截止日期。|Do they fail to _ the standard?|他们没能达到标准吗？
promise to [do] sth.|承诺某事|coming comes came|不定式 to 后接动词原形，连读 promise to come。|Do you promise to _ back?|你承诺回来吗？|We promise to _ on time.|我们承诺准时到。
offer to [do] sth.|主动提出某事|carrying carries carried|不定式 to 后接动词原形，连读 offer to carry。|My friends offer to _ the bags.|我的朋友们主动提出提包。|I offer to _ the box.|我主动提出搬箱子。
expect to [do] sth.|预计某事|winning wins won|不定式 to 后接动词原形，连读 expect to win。|Do they expect to _ the match?|他们预计赢得比赛吗？|They expect to _ a medal.|他们预计赢得奖牌。
tend to [do] sth.|往往会某事|getting gets got|不定式 to 后接动词原形，连读 tend to get。|We tend to _ nervous.|我们往往会感到紧张。|Do you tend to _ tired?|你往往会感到疲倦吗？
choose to [do] sth.|选择某事|staying stays stayed|不定式 to 后接动词原形，连读 choose to stay。|I choose to _ here.|我选择留在这里。|My friends choose to _ silent.|我的朋友们选择保持沉默。
learn to [do] sth.|学习某事|swimming swims swam|不定式 to 后接动词原形，连读 learn to swim。|They learn to _ safely.|他们学习安全游泳。|Do they learn to _ faster?|他们学习游得更快吗？
pretend to [do] sth.|假装某事|being is been|不定式 to 后接动词原形，连读 pretend to be。|Do you pretend to _ asleep?|你假装睡着了吗？|We pretend to _ busy.|我们假装忙碌。
appear to [do] sth.|似乎某事|being is been|不定式 to 后接动词原形，连读 appear to be。|My friends appear to _ ready.|我的朋友们似乎准备好了。|I appear to _ tired.|我似乎累了。
seem to [do] sth.|似乎某事|knowing knows knew|不定式 to 后接动词原形，连读 seem to know。|Do they seem to _ the answer?|他们似乎知道答案吗？|They seem to _ the truth.|他们似乎知道真相。
volunteer to [do] sth.|自愿某事|helping helps helped|不定式 to 后接动词原形，连读 volunteer to help。|We volunteer to _ at the library.|我们自愿在图书馆帮忙。|Do you volunteer to _ with the event?|你自愿协助活动吗？
arrange to [do] sth.|安排某事|meeting meets met|不定式 to 后接动词原形，连读 arrange to meet。|I arrange to _ at noon.|我安排中午碰面。|My friends arrange to _ at the gate.|我的朋友们安排在门口见面。
hesitate to [do] sth.|犹豫着要不要某事|asking asks asked|不定式 to 后接动词原形，连读 hesitate to ask。|They hesitate to _ for help.|他们犹豫着要不要求助。|Do they hesitate to _ a question?|他们犹豫着要不要提问吗？
threaten to [do] sth.|威胁要某事|leaving leaves left|不定式 to 后接动词原形，连读 threaten to leave。|Do you threaten to _ the team?|你威胁要离队吗？|We threaten to _ the meeting.|我们威胁要退席。
prepare to [do] sth.|准备某事|leaving leaves left|不定式 to 后接动词原形，连读 prepare to leave。|My friends prepare to _ early.|我的朋友们准备早点离开。|I prepare to _ for school.|我准备动身上学。
aim to [do] sth.|力争某事|reducing reduces reduced|不定式 to 后接动词原形，连读 aim to reduce。|Do they aim to _ waste?|他们力争减少浪费吗？|They aim to _ costs.|他们力争降低成本。
struggle to [do] sth.|努力某事|finding finds found|不定式 to 后接动词原形，连读 struggle to find。|We struggle to _ work.|我们努力找工作。|Do you struggle to _ time?|你努力挤出时间吗？
can afford to [do] sth.|负担得起某事|buying buys bought|常用 can afford to do 表示有能力负担。|They can afford to _ a car.|他们负担得起买车。|The students can afford to _ a house.|同学们负担得起买房。
intend to [do] sth.|打算某事|studying studies studied|不定式 to 后接动词原形，连读 intend to study。|They intend to _ art.|他们打算学美术。|Do they intend to _ medicine?|他们打算学医吗？
desire to [do] sth.|渴望某事|traveling travels traveled|不定式 to 后接动词原形，连读 desire to travel。|Do you desire to _ abroad?|你渴望出国旅行吗？|We desire to _ alone.|我们渴望独自旅行。
happen to [do] sth.|碰巧某事|knowing knows knew|不定式 to 后接动词原形，连读 happen to know。|My friends happen to _ her.|我的朋友们碰巧认识她。|I happen to _ the area.|我碰巧熟悉这片区域。
be willing to [do] sth.|愿意某事|working works worked|不定式 to 后接动词原形，连读 be willing to work。|He was willing to _ together.|他当时愿意一起工作。|Are you willing to _ hard?|你愿意努力工作吗？
be able to [do] sth.|能够某事|solves solved solving|不定式 to 后接动词原形，连读 be able to solve。|We are able to _ the puzzle.|我们能够解开谜题。|They are able to _ the problem.|他们能够解决问题。
be determined to [do] sth.|下定决心某事|winning wins won|不定式 to 后接动词原形，连读 be determined to win。|She is determined to _ the race.|她下定决心赢得比赛。|I am determined to _ the prize.|我下定决心赢得奖项。
be expected to [do] sth.|按要求应当某事|arriving arrives arrived|不定式 to 后接动词原形，连读 be expected to arrive。|Are you expected to _ early?|你按要求应当提前到吗？|He was expected to _ by noon.|他当时按要求应当中午前到。
be supposed to [do] sth.|按理应该某事|wearing wears wore|不定式 to 后接动词原形，连读 be supposed to wear。|They are supposed to _ a uniform.|他们按理应该穿制服。|We are supposed to _ a helmet.|我们按理应该戴头盔。
be allowed to [do] sth.|获准某事|using uses used|不定式 to 后接动词原形，连读 be allowed to use。|I am allowed to _ phones.|我获准使用手机。|She is allowed to _ the library.|她获准使用图书馆。
be required to [do] sth.|按要求必须某事|showing shows showed|不定式 to 后接动词原形，连读 be required to show。|He was required to _ an ID.|他当时按要求必须出示证件。|Are you required to _ a ticket?|你按要求必须出示门票吗？
be encouraged to [do] sth.|受到鼓励去某事|asking asks asked|不定式 to 后接动词原形，连读 be encouraged to ask。|We are encouraged to _ questions.|我们受到鼓励去提问。|They are encouraged to _ for help.|他们受到鼓励去寻求帮助。
be forced to [do] sth.|被迫某事|changing changes changed|不定式 to 后接动词原形，连读 be forced to change。|She is forced to _ plans.|她被迫改变计划。|I am forced to _ schools.|我被迫转学。
be invited to [do] sth.|受邀某事|giving gives gave|不定式 to 后接动词原形，连读 be invited to give。|Are you invited to _ a speech?|你受邀发表演讲吗？|He was invited to _ a talk.|他当时受邀作报告。
be advised to [do] sth.|被建议某事|taking takes took|不定式 to 后接动词原形，连读 be advised to take。|They are advised to _ a break.|他们被建议休息一下。|We are advised to _ the train.|我们被建议坐火车。
be ready to [do] sth.|准备好某事|starts started starting|不定式 to 后接动词原形，连读 be ready to start。|I am ready to _ work.|我准备好开始工作。|She is ready to _ the game.|她准备好开始比赛。
#名词与介词
access [to]|进入或使用的机会|in on with|Access 在这里不可数，常用 have access to。|We have access _ the lab.|我们可以使用实验室。|Do visitors have access _ Wi-Fi?|访客能使用无线网络吗？
the key [to]|……的关键|of for in|To 是介词，后面可以接动名词。|Practice is the key _ fluency.|流利表达的关键是练习。|What is the key _ success?|成功的关键是什么？
a solution [to]|解决方案|in at from|Solution 配 to，动词 solve 直接跟宾语。|Find a solution _ the problem.|找出问题的解决方案。|We need a solution _ traffic congestion.|我们需要一个缓解交通拥堵的方案。
the answer [to]|……的答案|from at of|先说名词，再用 to 接出它所指的对象。|I know the answer _ this question.|我知道这道题的答案。|Did she find the answer _ the puzzle?|她找到谜底了吗？
an approach [to]|……的方法|with from at|To 是介词，后面用 doing。|Try an approach _ language learning.|试试一种语言学习方法。|We need a new approach _ teaching.|我们需要一种新的教学方法。
an attitude [towards]|对…的态度|for at by|也可以用 toward 或 to。|What is your attitude _ change?|你对变化持什么态度？|Her attitude _ work changed.|她对工作的态度变了。
an invitation [to]|……的邀请|at of for|先说名词，再用 to 接出它所指的对象。|I received an invitation _ a concert.|我收到了音乐会邀请。|He sent me an invitation _ the opening.|他邀请我参加开幕式。
a reply [to]|对…的回复|from at of|先说名词，再用 to 接出它所指的对象。|We got a reply _ our letter.|我们收到了回信。|She wrote a reply _ the email.|她回复了那封邮件。
a response [to]|对…的反应|at of for|先说名词，再用 to 接出它所指的对象。|This is a response _ the crisis.|这是对危机的回应。|The school issued a response _ the report.|学校回应了那篇报道。
a threat [to]|对…的威胁|at of for|先说名词，再用 to 接出它所指的对象。|Waste is a threat _ wildlife.|垃圾威胁野生动物。|Is this a threat _ public health?|这会威胁公众健康吗？
damage [to]|对…的损害|with from at|先说名词，再用 to 接出它所指的对象。|The flood caused damage _ roads.|洪水损坏了道路。|Sunlight can cause damage _ paintings.|阳光可能损坏画作。
a contribution [to]|对…的贡献|from at of|先说名词，再用 to 接出它所指的对象。|She made a contribution _ science.|她为科学作出了贡献。|Every step is a contribution _ our goal.|每一步都有助于实现目标。
a visit [to]|去…参观|for in on|先说名词，再用 to 接出它所指的对象。|We paid a visit _ the farm.|我们参观了农场。|I planned a visit _ the palace.|我计划去参观宫殿。
a guide [to]|……指南|in on by|先说名词，再用 to 接出它所指的对象。|This is a guide _ local food.|这是当地美食指南。|She wrote a guide _ birdwatching.|她写了一本观鸟指南。
an exception [to]|……的例外|of for in|先说名词，再用 to 接出它所指的对象。|Is there an exception _ this rule?|这条规则有例外吗？|He was an exception _ the trend.|他是这一趋势的例外。
a witness [to]|……的目击者|in for by|也常说 a witness to an event。|I was a witness _ the accident.|我目睹了事故。|They found a witness _ the theft.|他们找到了盗窃案的目击者。
a barrier [to]|……的障碍|for in on|先说名词，再用 to 接出它所指的对象。|Cost is a barrier _ entry.|费用是入门的障碍。|Fear can be a barrier _ learning.|恐惧可能阻碍学习。
a link [between]|……之间的联系|of for among|两者用 between A and B。|There is a link _ sleep and memory.|睡眠和记忆之间有联系。|They found a link _ diet and health.|他们发现饮食与健康之间有关联。
a balance [between]|……之间的平衡|among of by|Between 与 and 配对。|Find a balance _ work and rest.|在工作与休息之间找到平衡。|We need a balance _ speed and safety.|我们要兼顾速度和安全。
the difference [between]|……的区别|in of among|Between 后也可接 the two。|What is the difference _ fact and opinion?|事实和观点有什么区别？|I see the difference _ the two designs.|我看出了这两种设计的差异。
the reason [for]|……的原因|with by on|Reason 后用 for，cause 后用 of。|What is the reason _ the delay?|延误的原因是什么？|He explained the reason _ his choice.|他解释了选择的理由。
the cause [of]|……的起因|in by at|Cause 表示起因，结果是 effect。|They found the cause _ the fire.|他们查明了火灾起因。|What was the cause _ the crash?|碰撞是什么原因造成的？
a demand [for]|对…的需求|to with by|先说名词，再用 for 接出它所指的对象。|There is a demand _ clean energy.|人们对清洁能源有需求。|We see a growing demand _ housing.|我们看到住房需求日益增加。
a need [for]|对…的需要|of to with|先说名词，再用 for 接出它所指的对象。|There is a need _ more space.|还需要更多空间。|Do you see a need _ change?|你认为需要改变吗？
a talent [for]|……方面的天赋|of to with|先说名词，再用 for 接出它所指的对象。|She has a talent _ painting.|她有绘画天赋。|He showed a talent _ languages.|他表现出了语言天赋。
a gift [for]|……方面的天赋|of to with|先说名词，再用 for 接出它所指的对象。|I have a gift _ music.|我有音乐天赋。|She has a gift _ telling stories.|她有讲故事的天赋。
a passion [for]|对…的热爱|from of to|先说名词，再用 for 接出它所指的对象。|We share a passion _ art.|我们都热爱艺术。|He developed a passion _ cooking.|他渐渐爱上了烹饪。
a preference [for]|对…的偏爱|to with by|先说名词，再用 for 接出它所指的对象。|She has a preference _ tea.|她偏爱茶。|They expressed a preference _ smaller classes.|他们表示更喜欢小班教学。
a desire [for]|对…的渴望|with by on|先说名词，再用 for 接出它所指的对象。|He has a desire _ knowledge.|他求知欲强。|We share a desire _ peace.|我们都渴望和平。
respect [for]|对…的尊重|to with by|先说名词，再用 for 接出它所指的对象。|Show respect _ other cultures.|尊重其他文化。|They have great respect _ her.|他们很尊敬她。
a reputation [for]|以…闻名|by on from|先说名词，再用 for 接出它所指的对象。|The city has a reputation _ innovation.|这座城市以创新闻名。|He earned a reputation _ honesty.|他靠诚实赢得了好名声。
a lack [of]|缺少|at for to|先说名词，再用 of 接出它所指的对象。|The main problem is a lack _ time.|主要问题是时间不足。|Plants suffer from a lack _ light.|植物缺光长不好。
a sense [of]|……感|with in by|先说名词，再用 of 接出它所指的对象。|We felt a sense _ relief.|我们如释重负。|She has a sense _ humor.|她有幽默感。
a variety [of]|各种各样的|for to with|先说名词，再用 of 接出它所指的对象。|We offer a variety _ courses.|我们开设了各种课程。|I tried a variety _ dishes.|我尝了多种菜。
a wide range [of]|范围广泛的|for to with|先说名词，再用 of 接出它所指的对象。|We sell a wide range _ books.|我们出售种类繁多的书。|The club offers a wide range _ activities.|社团提供多种活动。
a knowledge [of]|对…的了解|with in by|先说名词，再用 of 接出它所指的对象。|A good knowledge _ history helps.|熟悉历史很有帮助。|This job requires a knowledge _ English.|这份工作需要懂英语。
the importance [of]|……的重要性|with in by|先说名词，再用 of 接出它所指的对象。|He stressed the importance _ sleep.|他强调睡眠的重要性。|We discussed the importance _ teamwork.|我们讨论了团队合作的重要性。
the possibility [of]|……的可能性|to with in|先说名词，再用 of 接出它所指的对象。|Consider the possibility _ failure.|考虑失败的可能性。|We discussed the possibility _ moving.|我们讨论了搬家的可能性。
an increase [in]|……的增长|on at by|In 后接发生变化的指标，of 可引出变化幅度。|We saw an increase _ sales.|我们看到了销售额的增长。|There was an increase _ costs.|成本上升了。
a change [in]|……的变化|by on at|先说名词，再用 in 接出它所指的对象。|There was a change _ temperature.|气温变了。|I noticed a change _ his voice.|我注意到他的声音变了。
interest [in]|对…的兴趣|of to for|先说名词，再用 in 接出它所指的对象。|She showed interest _ science.|她对科学表现出兴趣。|We share an interest _ art.|我们都对艺术感兴趣。
confidence [in]|对…的信心|at by of|先说名词，再用 in 接出它所指的对象。|Have confidence _ yourself.|对自己有信心。|We have confidence _ our coach.|我们相信教练。
an effect [on]|对…的影响|by for of|Effect 是名词，动词 affect 直接接宾语。|Music has an effect _ mood.|音乐会影响情绪。|Does sleep have an effect _ memory?|睡眠会影响记忆吗？
an impact [on]|对…的影响|to by for|先说名词，再用 on 接出它所指的对象。|Travel has an impact _ the environment.|旅行会影响环境。|The book had an impact _ me.|这本书影响了我。
an influence [on]|对…的影响|of in at|先说名词，再用 on 接出它所指的对象。|Friends have an influence _ choices.|朋友会影响选择。|Her teacher had an influence _ her.|老师影响了她。
a ban [on]|对…的禁令|by for of|先说名词，再用 on 接出它所指的对象。|The city introduced a ban _ smoking.|这座城市发布了禁烟令。|They support a ban _ hunting.|他们支持禁止狩猎。
a shortage [of]|短缺|at for to|先说名词，再用 of 接出它所指的对象。|There is a shortage _ water.|水资源短缺。|The team faces a shortage _ staff.|团队面临人手短缺。
a series [of]|一系列|at for to|先说名词，再用 of 接出它所指的对象。|We ran a series _ tests.|我们开展了一系列测试。|He wrote a series _ articles.|他写了一系列文章。
a number [of]|许多|in by at|A number of 接复数名词，谓语通常用复数。|A number _ birds appeared.|许多鸟出现了。|A number _ students are away.|许多学生不在。
the number [of]|……的数量|in by at|主语中心是 number，谓语用单数。|The number _ visitors is rising.|游客数量在上升。|The number _ seats is limited.|座位数量有限。
a great deal [of]|大量的|at for to|后接不可数名词。|It takes a great deal _ time.|这需要大量时间。|We saved a great deal _ water.|我们节约了大量水。
plenty [of]|充足的|to with in|先说名词，再用 of 接出它所指的对象。|We have plenty _ time.|我们有充足的时间。|Drink plenty _ water.|多喝水。
dozens [of]|几十个|by at for|具体数词后用 dozen，如 two dozen eggs。|We planted dozens _ trees.|我们种了几十棵树。|I received dozens _ emails.|我收到了几十封邮件。
hundreds [of]|数以百计的|with in by|确切数字后用 hundred，如 three hundred。|We saw hundreds _ birds.|我们看见数百只鸟。|There were hundreds _ visitors.|有数百名游客。
one [of]|……之一|to with in|后接复数名词，主语 one 对应单数谓语。|She is one _ my friends.|她是我的一位朋友。|Shenzhen is one _ my favorite cities.|深圳是我最喜欢的城市之一。
a pair [of]|一双或一副|by at for|先说名词，再用 of 接出它所指的对象。|I bought a pair _ shoes.|我买了一双鞋。|He wore a pair _ glasses.|他戴着一副眼镜。
a piece [of]|一条或一件|by at for|Advice、evidence 和 information 都常用 piece 计量。|Can I offer a piece _ advice?|我能提条建议吗？|We found a piece _ evidence.|我们找到了一条证据。
in response [to]|回应|from at of|先说名词，再用 to 接出它所指的对象。|In response _ requests, we added seats.|应大家要求我们增加了座位。|He nodded in response _ my question.|他点头回应了我的问题。
in contrast [to]|与…形成对比|by of for|也可用 in contrast with。|Her coat was bright in contrast _ mine.|和我的相比她的外套很鲜艳。|In contrast _ Tom, Li is quiet.|与汤姆相比小李很安静。
in relation [to]|关于|in on with|先说名词，再用 to 接出它所指的对象。|We spoke in relation _ the budget.|我们谈到了预算。|He asked a question in relation _ the plan.|他就计划提了一个问题。
with regard [to]|关于|from at of|先说名词，再用 to 接出它所指的对象。|I am writing with regard _ the event.|我写信是想谈谈这次活动。|Do you have questions with regard _ the trip?|关于旅行你有问题吗？
#语法填空·重点结构
so … [that]|如此……以至于|where whether which|So 后接形容词或副词，that 后接结果。|I was so tired _ I fell asleep.|我累得睡着了。|It was so dark _ we got lost.|天太黑了以至于我们迷了路。
such … [that]|如此……以至于|how where whether|Such 后接名词短语，注意 such a good book 的词序。|It was such a hot day _ we stayed in.|天气太热我们没出门。|She spoke with such speed _ I got lost.|她说得太快我没跟上。
so [that]|以便|what how where|先找主句和从句，补全 so that，再读一遍整句。|Speak up so _ everyone can hear.|大声点以便大家听清。|I left early so _ I could catch the bus.|我提前走以便赶上公交车。
in order [that]|为了|how where whether|后接从句，接动词原形时改为 in order to。|We met early in order _ we could practice.|我们早点见面好练习。|He whispered in order _ nobody else would hear.|他低声说话以免别人听见。
too … [to]|太……而不能|on with from|Too 加形容词或副词，再接不定式。|It was too late _ call.|打电话已经太晚了。|He was too shy _ speak.|他太害羞了不敢说话。
enough [to]|足够……可以做|for in on|Enough 放在形容词之后。|She is old enough _ vote.|她到了可以投票的年龄。|The bag is light enough _ carry.|包很轻可以提着走。
as … [as]|和……一样|for with at|先找主句和从句，补全 as … as，再读一遍整句。|She runs as fast _ I do.|她跑得和我一样快。|This box is as heavy _ that one.|这个箱子和那个一样重。
not as … [as]|不如|by of in|先找主句和从句，补全 not as … as，再读一遍整句。|It is not as easy _ it looks.|这不像看起来那么容易。|I am not as tall _ my brother.|我没有哥哥高。
the same [as]|和……一样|in for with|先找主句和从句，补全 the same as，再读一遍整句。|My score is the same _ yours.|我的分数和你的一样。|The price is the same _ before.|价格与之前相同。
as well [as]|也，还|for with at|连接两个主语时谓语通常与前者一致。|He plays tennis as well _ football.|除了踢足球他还打网球。|She speaks Spanish as well _ English.|除了英语她还会说西班牙语。
as long [as]|只要|at by of|表示条件时相当于 provided that。|You can go as long _ you call.|只要打电话就可以去。|I will help as long _ I can.|只要力所能及我就会帮忙。
as soon [as]|一……就|in for with|表示将来时时间从句用一般现在时。|Call me as soon _ you arrive.|你一到就打给我。|I ran as soon _ I heard the bell.|一听到铃声我就跑了。
as far [as]|就……而言|by of in|先找主句和从句，补全 as far as，再读一遍整句。|As far _ I know, she is right.|据我所知她是对的。|As far _ I can tell, it works.|依我看它有效。
as [if]|仿佛|that which where|可以换成 as though。|He looked as _ he had seen a ghost.|他看上去像见了鬼。|She smiled as _ nothing had happened.|她微笑着仿佛什么都没发生。
even [if]|即使|that which as|If 表假设，though 通常引出事实。|I will go even _ it rains.|即使下雨我也会去。|Even _ you fail, try again.|即使失败了也再试一次。
even [though]|尽管|that which as|Though 引出已经发生的事实。|Even _ he was tired, he kept going.|尽管很累他还是继续了。|She came even _ it was raining.|尽管下雨她还是来了。
rather [than]|而不是|as that then|Than 两边的成分应尽量平行。|I walked rather _ took a taxi.|我走着去了而没打车。|Choose quality rather _ quantity.|选质量而非数量。
other [than]|除了|as that then|先找主句和从句，补全 other than，再读一遍整句。|No one other _ Mia knew.|除了米娅没人知道。|I have no choice other _ to wait.|我别无选择只能等待。
more [than]|多于|to as that|先找主句和从句，补全 more than，再读一遍整句。|It took more _ a week.|这花了一个多星期。|We sold more _ fifty tickets.|我们卖出了五十多张票。
less [than]|少于|for to as|先找主句和从句，补全 less than，再读一遍整句。|It costs less _ ten yuan.|这不到十元。|We had less _ an hour.|我们剩下不到一小时。
no more [than]|仅仅|then for to|先找主句和从句，补全 no more than，再读一遍整句。|There were no more _ five seats.|只有五个座位。|He had no more _ a minute.|他只有一分钟。
the more … [the] more|越……越……|a an that|两边都用 the 加比较级。|The more I read, _ more I learn.|我读得越多学得越多。|The more we share, _ more we gain.|我们分享越多收获越多。
both … [and]|两者都|or but nor|先找主句和从句，补全 both … and，再读一遍整句。|Both Li _ Chen agreed.|小李和小陈都同意了。|She can both sing _ dance.|她既会唱歌又会跳舞。
either … [or]|要么……要么|and but nor|先找主句和从句，补全 either … or，再读一遍整句。|Either call _ write.|要么打电话要么写信。|We can meet either today _ tomorrow.|我们可以今天或明天见面。
neither … [nor]|既不……也不|or and but|先找主句和从句，补全 neither … nor，再读一遍整句。|Neither Tom _ Amy came.|汤姆和埃米都没来。|It is neither cheap _ useful.|它既不便宜也没用。
not only … [but] also|不仅……而且|so yet nor|先找主句和从句，补全 not only … but also，再读一遍整句。|She not only sings _ also dances.|她不仅唱歌还跳舞。|It saves not only time _ also money.|它既省时间又省钱。
whether … [or]|不管……还是|yet so and|先找主句和从句，补全 whether … or，再读一遍整句。|Whether we win _ lose, we will learn.|不管输赢我们都会有收获。|Tell me whether you agree _ not.|告诉我你是否同意。
not … [but]|不是……而是|so yet nor|先找主句和从句，补全 not … but，再读一遍整句。|It was not luck _ hard work.|靠的是努力而非运气。|I need not money _ time.|我需要的是时间而非金钱。
not … [until]|直到……才|after since when|Until 后可以接时间点或从句。|I did not leave _ noon.|我到中午才走。|She did not speak _ he left.|他走后她才说话。
no sooner … [than]|刚……就|that then for|句首用部分倒装，no sooner 配 than。|No sooner had I sat down _ it rang.|我刚坐下铃就响了。|No sooner had we left _ it rained.|我们刚离开就下雨了。
hardly … [when]|刚……就|than that where|Hardly 配 when，no sooner 配 than。|Hardly had we arrived _ it began.|我们刚到活动就开始了。|Hardly had I finished _ he called.|我刚完成他就打来电话。
It is … [that]|强调结构|what where how|去掉 It is 和 that 后主句仍然成立。|It is practice _ makes a difference.|正是练习带来了变化。|It was here _ we met.|我们正是在这里认识的。
find [it] difficult to|发现做某事很难|that this which|It 是形式宾语，真正的宾语是后面的不定式。|I find _ difficult to focus.|我发现很难集中注意力。|They find _ difficult to agree.|他们发现很难达成一致。
make [it] possible to|使做某事成为可能|what there that|It 是形式宾语，possible 是宾语补足语。|Apps make _ possible to study anywhere.|应用让随处学习成为可能。|Bikes make _ possible to travel cheaply.|自行车使低成本出行成为可能。
take [it] for granted|认为理所当然|this which what|It 可提前指代后面的 that 从句。|Don't take _ for granted.|别觉得这理所当然。|We took _ for granted that he knew.|我们想当然地以为他知道。
[it] takes time to|做某事需要时间|he there what|不定式是真正的主语，大写 It 作形式主语。|_ takes time to build trust.|建立信任需要时间。|_ takes time to heal.|康复需要时间。
It is time [to]|该做某事了|of for in|先找主句和从句，补全 It is time to，再读一遍整句。|It is time _ leave.|该出发了。|It is time _ take action.|该行动了。
It is no use [doing] sth.|做某事没有用|wait waits waited|No use 后接动名词，wait 要变成 waiting。|It is no use _ here.|在这等没用。|It is no use _ any longer.|继续等也没用。
be worth [doing] sth.|值得做某事|read reads reader|worth 后面用动名词，主动形式表示被动含义。|This book is worth _.|这本书值得读。|The article is worth _ twice.|这篇文章值得读两遍。
there is no doubt [that]|毫无疑问|which what how|否定 doubt 常用 that，肯定 doubt 常用 whether。|There is no doubt _ she is right.|毫无疑问她是对的。|There is no doubt _ we need help.|毫无疑问我们需要帮助。
there is no need [to]|没必要|of for in|先找主句和从句，补全 there is no need to，再读一遍整句。|There is no need _ rush.|没必要着急。|There is no need _ worry.|没必要担心。
have no choice [but] to|别无选择只好|and so yet|But 后保留 to，注意与 do nothing but do 区别。|We had no choice _ to wait.|我们只好等。|I have no choice _ to leave.|我只能离开。
would rather … [than]|宁愿……也不|to as that|两边用动词原形。|I would rather walk _ drive.|我宁愿走路也不开车。|She would rather read _ watch TV.|她宁愿看书也不看电视。
had [better]|最好|best well good|Had better 后用动词原形，否定在 better 后加 not。|You had _ get some rest.|你最好休息一下。|We had _ hurry.|我们最好快点。
used [to] do sth.|过去常常|on with from|过去习惯用 used to do，习惯于用 be used to doing。|I used _ live here.|我以前住这里。|She used _ cycle to school.|她以前常骑车上学。
be about [to]|即将|at of for|先找主句和从句，补全 be about to，再读一遍整句。|I was about _ leave when he called.|我正要走他就来电话了。|The train is about _ depart.|火车即将出发。
be due [to] do sth.|按计划要做某事|of for in|后接动词原形指预定，后接名词时 due to 可表示由于。|We are due _ arrive at six.|我们预计六点到。|The film is due _ start soon.|电影按计划快开始了。
be said [to]|据说|on with from|先找主句和从句，补全 be said to，再读一遍整句。|She is said _ be a writer.|据说她是作家。|The bridge is said _ be ancient.|据说这座桥很古老。
be known [as]|作为……而闻名|for with at|As 后面接身份，for 后面接原因。|He is known _ a poet.|他以诗人身份出名。|The area is known _ a tech hub.|这一带以科技中心闻名。
be made [of]|由……制成|in up for|能直接看出材料时常用 of。|The ring is made _ gold.|戒指是金子做的。|The desk is made _ wood.|桌子是木头做的。
be made [from]|由……制成|by up with|强调原料经过转化时常用 from。|Paper is made _ wood.|纸由木材制成。|Cheese is made _ milk.|奶酪由牛奶制成。
be made [up] of|由……组成|on over off|与 consist of 同义，注意被动形式。|Our group is made _ of six people.|我们组由六人组成。|Water is made _ of hydrogen and oxygen.|水由氢和氧组成。
be based [on]|以……为基础|of in at|先找主句和从句，补全 be based on，再读一遍整句。|This film is based _ a true story.|这部影片基于真实故事。|Decisions should be based _ facts.|决定应基于事实。
be connected [with]|与……有关|of by for|表示有关联也可用 to。|Is this connected _ the case?|这与案子有关吗？|Health is connected _ diet.|健康与饮食有关。
be related [to]|与……有关|for in on|先找主句和从句，补全 be related to，再读一遍整句。|Sleep is related _ memory.|睡眠与记忆有关。|The topics are related _ science.|这些话题与科学有关。
be divided [into]|被分成|from over off|先找主句和从句，补全 be divided into，再读一遍整句。|We were divided _ pairs.|我们被分成两人组。|The book is divided _ six parts.|书分成六部分。
be covered [with]|被……覆盖|for to of|也可用 covered in。|The hills were covered _ snow.|山丘被雪覆盖。|Her desk was covered _ papers.|她桌上铺满了纸。
be surrounded [by]|被……包围|in of on|被动语态用 by 引出围绕者。|The lake is surrounded _ trees.|湖边环绕着树木。|We were surrounded _ fans.|我们被粉丝围住了。
be regarded [as]|被视为|by of in|先找主句和从句，补全 be regarded as，再读一遍整句。|He is regarded _ a hero.|他被视为英雄。|It is regarded _ a success.|这被视为一次成功。
be recognized [as]|被公认为|in for with|先找主句和从句，补全 be recognized as，再读一遍整句。|She is recognized _ a leader.|她被公认为领袖。|It is recognized _ a classic.|它被公认为经典。
be equipped [with]|配备|of for by|先找主句和从句，补全 be equipped with，再读一遍整句。|The lab is equipped _ computers.|实验室配有电脑。|Each bike is equipped _ lights.|每辆车都装有灯。
be located [in]|位于|to of from|In 后接区域，at 后常接具体地址。|The museum is located _ Futian.|博物馆位于福田。|Our school is located _ Shenzhen.|我们学校位于深圳。
be translated [into]|被翻译成|at with on|先找主句和从句，补全 be translated into，再读一遍整句。|It was translated _ Chinese.|它被翻译成了中文。|The novel was translated _ French.|小说被译成法语。
be known [to] sb.|为某人所知|for in of|To 后接知道这件事的人。|The fact is known _ us all.|这一事实众所周知。|His name was known _ everyone.|所有人都知道他的名字。
#阅读与七选五
[in] fact|事实上|at by of|先判断上下文的逻辑关系，再把 in fact 整体放回句子。|_ fact, I was wrong.|事实上，我错了。|_ fact, nobody knew the truth.|事实上，没人知道真相。
[as] a matter of fact|事实上|with at by|先判断上下文的逻辑关系，再把 as a matter of fact 整体放回句子。|_ a matter of fact, it is free.|事实上，它是免费的。|_ a matter of fact, she wrote both books.|事实上，两本书都是她写的。
[in] reality|实际上|at by of|先判断上下文的逻辑关系，再把 in reality 整体放回句子。|_ reality, it took weeks.|实际上，这用了好几周。|_ reality, the opposite is true.|实际上，事实恰恰相反。
[in] general|一般来说|of to for|先判断上下文的逻辑关系，再把 in general 整体放回句子。|_ general, cats sleep a lot.|一般来说，猫睡得很多。|_ general, the buses run on time.|一般来说，公交车很准时。
[on] the whole|总体来说|by for of|先判断上下文的逻辑关系，再把 on the whole 整体放回句子。|_ the whole, I enjoyed the trip.|总体来说，我喜欢这次旅行。|_ the whole, the plan worked.|总体来说，计划奏效了。
[in] particular|尤其|on at by|强调某个具体细节。|_ particular, I enjoyed the music.|尤其，我喜欢那里的音乐。|_ particular, we need more volunteers.|尤其，我们需要更多志愿者。
[in] brief|简而言之|for on at|用于概括前面的内容。|_ brief, we need time.|简而言之，我们需要时间。|_ brief, the policy failed.|简而言之，这项政策失败了。
[in] short|总之|of to for|先判断上下文的逻辑关系，再把 in short 整体放回句子。|_ short, it was worth it.|总之，这很值得。|_ short, we should start now.|总之，我们该马上开始了。
[in] conclusion|总之|on at by|常引出末段的结论。|_ conclusion, the benefits are clear.|总之，好处很明显。|_ conclusion, more research is needed.|总之，还需要更多研究。
[to] sum up|总而言之|at of for|先判断上下文的逻辑关系，再把 to sum up 整体放回句子。|_ sum up, health comes first.|总而言之，健康第一。|_ sum up, we all have a role.|总而言之，我们都有一份责任。
above [all]|最重要的是|most whole every|用来强调最重要的一点。|Above _, stay safe.|最重要的是，注意安全。|Above _, be honest with yourself.|最重要的是，对自己诚实。
after [all]|毕竟|whole both every|补充理由或提醒对方考虑某个事实。|After _, we are human.|毕竟，我们都是普通人。|After _, it was her first try.|毕竟，这是她第一次尝试。
first [of] all|首先|with in by|先判断上下文的逻辑关系，再把 first of all 整体放回句子。|First _ all, wash your hands.|首先，请洗手。|First _ all, let me introduce myself.|首先，让我介绍一下自己。
[to] begin with|首先|from at of|先判断上下文的逻辑关系，再把 to begin with 整体放回句子。|_ begin with, check the figures.|首先，核对数据。|_ begin with, we need a map.|首先，我们需要一张地图。
for [one] thing|一方面|first once each|常与 for another 连用，列举第二个理由。|For _ thing, it saves time.|一方面，这样能节省时间。|For _ thing, the tickets are expensive.|一方面，票很贵。
[on] the one hand|一方面|by for of|下文常接 on the other hand。|_ the one hand, the app is useful.|一方面，这个应用很有用。|_ the one hand, we need more space.|一方面，我们需要更多空间。
[on] the contrary|恰恰相反|in at to|用来反驳前面的说法。|_ the contrary, it became easier.|恰恰相反，事情变简单了。|_ the contrary, she looked pleased.|恰恰相反，她看起来很高兴。
[by] contrast|相比之下|for at on|与前一个对象对照，也可用 in contrast。|_ contrast, the second group improved.|相比之下，第二组进步了。|_ contrast, our room was quiet.|相比之下，我们的房间很安静。
[in] comparison|相比之下|on for at|比较对象可由 with 或 to 引出。|_ comparison, mine looked tiny.|相比之下，我的显得很小。|_ comparison, the bus is cheap.|相比之下，公交车很便宜。
[at] the same time|与此同时|in to of|先判断上下文的逻辑关系，再把 at the same time 整体放回句子。|_ the same time, we must cut costs.|与此同时，我们必须降低成本。|_ the same time, her confidence grew.|与此同时，她的信心增强了。
[in] the meantime|在此期间|by of to|先判断上下文的逻辑关系，再把 in the meantime 整体放回句子。|_ the meantime, I cooked dinner.|在此期间，我做了晚饭。|_ the meantime, please wait here.|在此期间，请在这里等候。
[in] addition|此外|for on at|单独连接句子不加 to。|_ addition, parking is free.|此外，停车免费。|_ addition, we offer free meals.|此外，我们提供免费餐食。
what [is] more|而且|are was has|常缩写为 what's more。|What _ more, it is cheaper.|而且，它更便宜。|What _ more, she speaks French.|而且，她还会说法语。
worse [still]|更糟的是|more most also|相当于 worse yet。|Worse _, it started to rain.|更糟的是，开始下雨了。|Worse _, we had no map.|更糟的是，我们没有地图。
[as] a result|因此|for with at|后接整个句子时不用 of。|_ a result, we missed the train.|因此，我们错过了火车。|_ a result, sales doubled.|因此，销量翻了一番。
[in] turn|进而|by of to|可承接前面的结果，另有轮流的意思。|_ turn, this creates jobs.|进而，这创造了就业机会。|_ turn, this affects sleep.|进而，这会影响睡眠。
[in] this way|这样一来|on at by|先判断上下文的逻辑关系，再把 in this way 整体放回句子。|_ this way, we save water.|这样一来，我们能节水。|_ this way, everyone can join.|这样一来，每个人都能参与。
[in] that case|那样的话|by of to|先判断上下文的逻辑关系，再把 in that case 整体放回句子。|_ that case, let's leave now.|那样的话，我们现在就走吧。|_ that case, I will call later.|那样的话，我晚点打电话。
[in] any case|无论如何|for on at|先判断上下文的逻辑关系，再把 in any case 整体放回句子。|_ any case, we should try.|无论如何，我们应该试试。|_ any case, the choice is yours.|无论如何，决定权在你。
[in] other respects|在其他方面|on at by|先判断上下文的逻辑关系，再把 in other respects 整体放回句子。|_ other respects, the plans are similar.|在其他方面，计划很相似。|_ other respects, the design works well.|在其他方面，设计效果很好。
[to] some extent|在某种程度上|with from at|先判断上下文的逻辑关系，再把 to some extent 整体放回句子。|_ some extent, I agree.|在某种程度上，我同意。|_ some extent, it depends on luck.|在某种程度上，这取决于运气。
[in] a sense|从某种意义上说|on at by|先判断上下文的逻辑关系，再把 in a sense 整体放回句子。|_ a sense, we both won.|从某种意义上说，我们都赢了。|_ a sense, failure is useful.|从某种意义上说，失败是有用的。
[in] principle|原则上|at by of|先判断上下文的逻辑关系，再把 in principle 整体放回句子。|_ principle, everyone can join.|原则上，人人都可以参加。|_ principle, we support the idea.|原则上，我们支持这个想法。
[in] practice|在实际操作中|to for on|先判断上下文的逻辑关系，再把 in practice 整体放回句子。|_ practice, this is difficult.|在实际操作中，这很难。|_ practice, the rule saves time.|在实际操作中，这条规则节省时间。
[in] theory|理论上|by of to|先判断上下文的逻辑关系，再把 in theory 整体放回句子。|_ theory, it should work.|理论上，它应该有效。|_ theory, we have enough time.|理论上，我们有足够的时间。
[for] instance|例如|of to with|先判断上下文的逻辑关系，再把 for instance 整体放回句子。|_ instance, some birds use tools.|例如，有些鸟会用工具。|_ instance, you can take the metro.|例如，你可以坐地铁。
[as] usual|和往常一样|for with at|先判断上下文的逻辑关系，再把 as usual 整体放回句子。|_ usual, he arrived early.|和往常一样，他来得很早。|_ usual, the bus was full.|和往常一样，公交车坐满了。
[as] expected|正如预期的那样|at by of|先判断上下文的逻辑关系，再把 as expected 整体放回句子。|_ expected, our team won.|正如预期的那样，我们队赢了。|_ expected, the price fell.|正如预期的那样，价格降了。
[in] my opinion|在我看来|at by of|先判断上下文的逻辑关系，再把 in my opinion 整体放回句子。|_ my opinion, this matters.|在我看来，这很重要。|_ my opinion, the second plan is better.|在我看来，第二个方案更好。
[from] my point of view|在我看来|of for to|先判断上下文的逻辑关系，再把 from my point of view 整体放回句子。|_ my point of view, time matters most.|在我看来，时间最重要。|_ my point of view, the rule is fair.|在我看来，规则是公平的。
[to] my mind|依我看|at of for|表达观点时可换成 in my opinion。|_ my mind, the risk is small.|依我看，风险很小。|_ my mind, this is the best choice.|依我看，这是最好的选择。
[in] the long run|从长远来看|for by at|也可表示长期结果。|_ the long run, it will pay off.|从长远来看，这会有回报。|_ the long run, we can save money.|从长远来看，我们能省钱。
[in] the short term|短期内|on at by|先判断上下文的逻辑关系，再把 in the short term 整体放回句子。|_ the short term, prices may rise.|短期内，价格可能上涨。|_ the short term, we need more help.|短期内，我们需要更多帮助。
[at] first|起初|for on in|下文常出现转折或态度变化。|_ first, I was nervous.|起初，我很紧张。|_ first, he refused.|起初，他拒绝了。
[in] the end|最终|for on at|强调结果，at the end of 指具体末尾。|_ the end, we agreed.|最终，我们达成了一致。|_ the end, she chose art.|最终，她选了美术。
[at] least|至少|to of by|先判断上下文的逻辑关系，再把 at least 整体放回句子。|_ least, nobody was hurt.|至少，没人受伤。|_ least, we learned something.|至少，我们学到了东西。
[at] most|至多|on in to|先判断上下文的逻辑关系，再把 at most 整体放回句子。|_ most, ten people can enter.|至多，可以进十个人。|_ most, it will take an hour.|至多，这要用一小时。
[in] return|作为回报|at by of|先判断上下文的逻辑关系，再把 in return 整体放回句子。|_ return, I sent her a card.|作为回报，我寄给她一张卡片。|_ return, he offered to help.|作为回报，他主动提出帮忙。
[in] other cases|在其他情况下|by of to|先判断上下文的逻辑关系，再把 in other cases 整体放回句子。|_ other cases, the effect was small.|在其他情况下，效果很小。|_ other cases, we had to wait.|在其他情况下，我们不得不等。
[in] the first place|首先|of to for|先判断上下文的逻辑关系，再把 in the first place 整体放回句子。|_ the first place, we had no choice.|首先，我们没有选择。|_ the first place, it was too late.|首先，已经太晚了。
[by] all means|当然可以|of for to|用于肯定地回应请求。|_ all means, use my pen.|当然可以，用我的笔吧。|_ all means, join us.|当然可以，加入我们吧。
[to] be honest|说实话|from at of|先判断上下文的逻辑关系，再把 to be honest 整体放回句子。|_ be honest, I forgot.|说实话，我忘了。|_ be honest, it scared me.|说实话，这吓到了我。
strictly [speaking]|严格来说|speak speaks spoke|独立的评注性短语，用 speaking。|Strictly _, this is not a rule.|严格来说，这不算规则。|Strictly _, neither is correct.|严格来说，两者都不对。
generally [speaking]|通常来说|speak speaks spoke|放在句首评价整个句子，用现在分词。|Generally _, exercise helps.|通常来说，运动有帮助。|Generally _, children learn quickly.|通常来说，孩子学得快。
[in] a word|总之|to for on|In a word 是概括，in other words 是换个说法。|_ a word, it was fantastic.|总之，这太棒了。|_ a word, we succeeded.|总之，我们成功了。
#时间与地点
[at] once|立即|on in to|先判断时间点、时间段或空间位置，再把 at once 放回原句。|Come here _ once.|请立即过来。|We left _ once.|我们立即离开了。
[right] away|立刻|exact true real|和 at once 意思相近。|I'll start _ away.|我会立刻开始。|Call her _ away.|请立刻给她打电话。
[on] time|准时|at of by|On time 强调按时，in time 强调来得及。|The train arrived _ time.|火车准时到达。|We finished _ time.|我们准时完成了。
[in] time|及时|at of by|In time to do 表示来得及做某事。|We arrived _ time to help.|我们及时赶到帮忙。|She stopped _ time to avoid a crash.|她及时停车避免了碰撞。
[at] times|有时|for on in|先判断时间点、时间段或空间位置，再把 at times 放回原句。|_ times, I feel lonely.|有时，我感到孤独。|_ times, the road gets busy.|有时，道路会很拥堵。
[from] time to time|偶尔|for to by|先判断时间点、时间段或空间位置，再把 from time to time 放回原句。|_ time to time, I visit my old school.|偶尔，我回母校看看。|_ time to time, we eat out.|偶尔，我们在外面吃饭。
[on] occasion|偶尔|to by for|先判断时间点、时间段或空间位置，再把 on occasion 放回原句。|_ occasion, I take a taxi.|偶尔，我坐出租车。|_ occasion, he writes poems.|偶尔，他写诗。
[in] no time|很快|at by of|先判断时间点、时间段或空间位置，再把 in no time 放回原句。|We will be back _ no time.|我们很快就会回来。|He fell asleep _ no time.|他很快就睡着了。
[for] the time being|暂时|of to with|先判断时间点、时间段或空间位置，再把 for the time being 放回原句。|_ the time being, let's wait.|暂时，我们先等等。|_ the time being, we live here.|暂时，我们住在这里。
[at] the moment|目前|on in to|先判断时间点、时间段或空间位置，再把 at the moment 放回原句。|_ the moment, I am busy.|目前，我很忙。|_ the moment, the shop is closed.|目前，商店关着门。
[for] a while|一会儿|from of to|先判断时间点、时间段或空间位置，再把 for a while 放回原句。|We chatted _ a while.|我们聊了一会儿。|She rested _ a while.|她休息了一会儿。
[before] long|不久以后|since until during|Before long 指不久以后，long before 指早在某时之前。|_ long, spring came.|不久以后，春天来了。|_ long, we were friends.|不久以后，我们成了朋友。
[from] then on|从那时起|of for to|先判断时间点、时间段或空间位置，再把 from then on 放回原句。|_ then on, I walked to school.|从那时起，我走路上学。|_ then on, we met weekly.|从那时起，我们每周见面。
[from] now on|从现在开始|in of for|先判断时间点、时间段或空间位置，再把 from now on 放回原句。|_ now on, I will practice daily.|从现在开始，我会每天练习。|_ now on, please call first.|从现在开始，请先打电话。
[so] far|到目前为止|such as too|表示截至现在，常与现在完成时连用。|_ far, we have won twice.|到目前为止，我们赢了两次。|_ far, no one has replied.|到目前为止，没人回复。
[up] to now|到现在为止|down away on|常与现在完成时连用。|_ to now, little has changed.|到现在为止，几乎没有变化。|_ to now, I have read five books.|到现在为止，我已经读了五本书。
[at] last|终于|of by for|先判断时间点、时间段或空间位置，再把 at last 放回原句。|_ last, we found the path.|终于，我们找到了小路。|_ last, the rain stopped.|终于，雨停了。
[in] the past|过去|by of to|先判断时间点、时间段或空间位置，再把 in the past 放回原句。|_ the past, this was a farm.|过去，这里是农场。|_ the past, people wrote letters.|过去，人们写信。
[in] the future|将来|at by of|先判断时间点、时间段或空间位置，再把 in the future 放回原句。|_ the future, I hope to teach.|将来，我希望教书。|_ the future, more people may work from home.|将来，更多人可能会居家办公。
[over] the years|这些年来|at by for|也可用 through the years。|_ the years, the city has grown.|这些年来，城市发展了。|_ the years, we have kept in touch.|这些年来，我们一直保持联系。
[at] dawn|黎明时|of to on|先判断时间点、时间段或空间位置，再把 at dawn 放回原句。|_ dawn, we set out.|黎明时，我们出发了。|_ dawn, the birds began to sing.|黎明时，鸟儿开始鸣叫。
[at] dusk|黄昏时|on in to|先判断时间点、时间段或空间位置，再把 at dusk 放回原句。|_ dusk, we headed home.|黄昏时，我们往家走。|_ dusk, the lights came on.|黄昏时，灯亮了。
[at] midnight|午夜|for on in|先判断时间点、时间段或空间位置，再把 at midnight 放回原句。|_ midnight, the phone rang.|午夜，电话响了。|_ midnight, we reached the hotel.|午夜，我们到达酒店。
[on] weekdays|在工作日|for of in|先判断时间点、时间段或空间位置，再把 on weekdays 放回原句。|_ weekdays, I get up early.|在工作日，我早起。|_ weekdays, we take the bus.|在工作日，我们坐公交车。
[at] the age of|在……岁时|by for on|先判断时间点、时间段或空间位置，再把 at the age of 放回原句。|_ the age of six, he started school.|六岁时他开始上学。|She moved here _ the age of ten.|她十岁时搬到这里。
[at] the beginning of|在……开始时|on in to|先判断时间点、时间段或空间位置，再把 at the beginning of 放回原句。|_ the beginning of term, we met.|开学时我们相识了。|I spoke _ the beginning of the meeting.|我在会议开始时发言。
[at] the end of|在……末尾|to of by|先判断时间点、时间段或空间位置，再把 at the end of 放回原句。|We met _ the end of the road.|我们在路的尽头见面。|She spoke _ the end of class.|她在下课前发言。
[in] the middle of|在……中间|to for on|先判断时间点、时间段或空间位置，再把 in the middle of 放回原句。|He stood _ the middle of the room.|他站在房间中央。|It rang _ the middle of the night.|半夜里铃响了。
[in] front of|在……前面|at by of|先判断时间点、时间段或空间位置，再把 in front of 放回原句。|Wait _ front of the gate.|在大门前等。|He sat _ front of me.|他坐在我前面。
[in] the distance|在远处|of to for|先判断时间点、时间段或空间位置，再把 in the distance 放回原句。|_ the distance, we saw a ship.|在远处，我们看见一艘船。|_ the distance, lights appeared.|在远处，出现了灯光。
[on] the way|在路上|at to by|先判断时间点、时间段或空间位置，再把 on the way 放回原句。|_ the way, we bought fruit.|在路上，我们买了水果。|_ the way, I met my teacher.|在路上，我遇见了老师。
[on] foot|步行|in at for|用 on foot，乘交通工具通常用 by。|We got there _ foot.|我们步行到达那里。|She goes to school _ foot.|她步行上学。
[by] chance|偶然地|on at with|先判断时间点、时间段或空间位置，再把 by chance 放回原句。|We met _ chance.|我们偶然地相遇。|I found it _ chance.|我偶然地找到了它。
[by] mistake|由于疏忽而弄错|with of for|无意中弄错用 by mistake，故意用 on purpose。|I took your bag _ mistake.|我拿错了你的包。|She opened my letter _ mistake.|她误拆了我的信。
all [of] a sudden|突然|for to with|先判断时间点、时间段或空间位置，再把 all of a sudden 放回原句。|All _ a sudden, the lights went out.|突然，灯灭了。|All _ a sudden, a dog appeared.|突然，一只狗出现了。
[in] a hurry|匆忙地|to for on|先判断时间点、时间段或空间位置，再把 in a hurry 放回原句。|We left _ a hurry.|我们匆忙地离开了。|He packed _ a hurry.|他匆忙地收拾了行李。
[on] arrival|一到达|for with from|On 加事件名词表示一发生就，也可用 upon。|_ arrival, we checked in.|一到达，我们办了入住手续。|_ arrival, she called home.|一到达，她打电话回家。
[at] first sight|乍一看|by for on|先判断时间点、时间段或空间位置，再把 at first sight 放回原句。|_ first sight, it seemed easy.|乍一看，这似乎很容易。|_ first sight, the rooms looked alike.|乍一看，这些房间看起来很像。
[in] person|亲自|to for on|先判断时间点、时间段或空间位置，再把 in person 放回原句。|I thanked him _ person.|我亲自向他道谢。|Please come _ person.|请亲自过来。
[on] duty|值班|of in at|先判断时间点、时间段或空间位置，再把 on duty 放回原句。|Who is _ duty?|谁在值班？|She is _ duty tonight.|她今晚值班。
[out] of order|出故障了|away down in|Out of order 常用于设备故障。|The lift is _ of order.|电梯出故障了。|The printer is _ of order.|打印机出故障了。
[out] of date|过时了|away down in|先判断时间点、时间段或空间位置，再把 out of date 放回原句。|This map is _ of date.|这张地图过时了。|The advice is _ of date.|这个建议过时了。
[up] to date|最新的|on over off|先判断时间点、时间段或空间位置，再把 up to date 放回原句。|The figures are _ to date.|数据是最新的。|The map is _ to date.|地图是最新的。
[at] home|在家|by for on|先判断时间点、时间段或空间位置，再把 at home 放回原句。|I stayed _ home.|我待在家。|We eat _ home.|我们在家吃饭。
[on] board|在船上|of in at|先判断时间点、时间段或空间位置，再把 on board 放回原句。|There were ten people _ board.|在船上有十个人。|We had dinner _ board.|我们在船上吃晚饭。
[in] the open air|在户外|by of to|先判断时间点、时间段或空间位置，再把 in the open air 放回原句。|We ate _ the open air.|我们在户外吃饭。|She paints _ the open air.|她在户外画画。
#广东听说·提问
how [long]|多长时间|often soon far|Long 问时长，often 问频率。|How _ does the tour last?|参观持续多久？|How _ have you lived in Shenzhen?|你在深圳住了多久？
how [often]|多久一次|soon long far|回答常用 once 或 twice 加时间段。|How _ do you practice?|你多久练习一次？|How _ does the ferry run?|渡轮多久一班？
how [far]|多远|often soon much|问距离用 far，问时长用 long。|How _ is the station from here?|车站离这里多远？|How _ did you walk?|你走了多远？
how [soon]|还要多久|often much far|问从现在起还要多久，常用 in 加一段时间回答。|How _ can we start?|我们最快多久后可以开始？|How _ will you be back?|你过多久回来？
how [much]|多少钱|many long far|问价格或不可数名词的量用 much。|How _ does the ticket cost?|票要多少钱？|How _ did you pay for the bike?|你买自行车花了多少钱？
how [many]|多少个|much often long|Many 后用可数名词复数。|How _ students joined?|多少名学生参加了？|How _ stops are left?|还剩多少站？
how [old]|多大|long far often|问年龄，回答用数词加 years old。|How _ is your brother?|你的弟弟多大？|How _ were you then?|你那时几岁？
what [time]|几点|hour clock minute|问具体时刻用 what time。|What _ does the film start?|电影几点开始？|What _ should we meet?|我们应该几点见面？
what [kind] of|哪一种|way color place|Kind 后用 of，type 或 sort 也可以。|What _ of music do you like?|你喜欢哪种音乐？|What _ of work do you do?|你做哪类工作？
what … [like]|怎么样|on by over|What is … like 询问特征，like 在这里是介词。|What was the weather _?|天气怎么样？|What is your new school _?|你的新学校怎么样？
what [about]…|怎么样|to by of|提建议时 about 后接 doing。|What _ meeting at the station?|在车站见面怎么样？|What _ your sister?|你妹妹呢？
how [about]|……好不好|to of by|相当于 what about，后接名词或动名词。|How _ a walk by the bay?|去海湾边走走好吗？|How _ joining our club?|加入我们社团怎么样？
why [not] do sth.|为什么不做某事|no don't isn't|Not 后直接跟动词原形。|Why _ take the metro?|为什么不坐地铁？|Why _ ask a volunteer?|为什么不问志愿者？
would you [like] to|你愿意……吗|rather mind enjoy|Would like to 比 want to 更委婉。|Would you _ to join us?|你愿意加入我们吗？|Would you _ to visit the lab?|你想参观实验室吗？
would you [mind] doing sth.|你介意做某事吗|like hope want|Mind 后接动名词，表示不介意可答 Not at all。|Would you _ opening the window?|你介意开窗吗？|Would you _ saying that again?|你介意再说一次吗？
could you tell me [where]|能告诉我在哪里吗|why when how|间接问句用陈述语序，where 后先放主语。|Could you tell me _ the station is?|能告诉我车站在哪里吗？|Could you tell me _ you met?|能告诉我你们在哪里认识的吗？
do you know [if]|你知道是否……吗|what who where|宾语从句用陈述语序，也可用 whether。|Do you know _ it is open?|你知道它是否开放吗？|Do you know _ he can come?|你知道他能否来吗？
I wonder [whether]|我想知道是否|why what which|询问是否时也常用 if。|I wonder _ you have time.|我想知道你有没有时间。|I wonder _ we can enter.|我想知道我们能不能进去。
what do you think [of]|你认为……怎么样|for to with|也可用 about，另一种问法是 How do you like。|What do you think _ the trip?|你觉得这次旅行怎么样？|What do you think _ our plan?|你觉得我们的计划怎么样？
how do you [like]|你觉得……怎么样|think know hope|问评价用 How do you like 或 What do you think of。|How do you _ Shenzhen?|你觉得深圳怎么样？|How do you _ your new job?|你觉得新工作怎么样？
what [is] … for|用来做什么|are do does|Be 动词和主语保持一致。|What _ this machine for?|这台机器用来做什么？|What _ the money for?|这笔钱有什么用途？
where do you come [from]|你来自哪里|at by of|Come from 与 be from 都表示来自。|Where do you come _?|你来自哪里？|Where does your teacher come _?|你老师来自哪里？
how long does it [take]|需要多长时间|spend cost pay|用 it 作主语时，花时间常用 take。|How long does it _ to get there?|到那里需要多久？|How long did it _ to finish?|完成花了多久？
how much does it [cost]|需要多少钱|spend pay need|事物作主语用 cost，人作主语可以用 pay。|How much does it _ to enter?|入场要多少钱？|How much did it _ to rent a bike?|租一辆自行车花了多少钱？
may I [speak] to|我可以和……通话吗|say tell ask|电话用语也可用 talk to。|May I _ to Mr Li?|可以请李老师接电话吗？|May I _ to the manager?|能请经理听电话吗？
can I take a [message]|需要帮忙留言吗|word news mail|帮别人记下留言用 take，主动留言用 leave。|Can I take a _ for her?|要我帮你给她留言吗？|May I take a _ for him?|需要我帮你给他捎口信吗？
what happened [to] …|……怎么了|of by in|To 后面是遇到事情的人或物。|What happened _ your phone?|你的手机怎么了？|What happened _ the boy?|那个男孩怎么了？
what is wrong [with] …|……出了什么问题|on by of|也可问 What is the matter with。|What is wrong _ the bike?|自行车怎么了？|What is wrong _ the screen?|屏幕出了什么问题？
what … [look] like|长什么样|looks looking looked|问外貌用 look like，does 或 did 后用原形。|What does the building _ like?|这栋楼长什么样？|What did the man _ like?|那位男子长什么样？
which … do you [prefer]|你更喜欢哪个|rather favoring prefers|Prefer 本身有更喜欢的含义。|Which do you _, tea or coffee?|茶和咖啡你更喜欢哪个？|Which route do you _?|你更喜欢哪条路线？
what made you [choose]|是什么让你选择|chose chosen choosing|Make sb. do 的宾补用动词原形。|What made you _ this school?|是什么让你选择这所学校？|What made you _ art?|是什么让你选择美术？
how did you [feel]|你当时感觉如何|felt feeling feels|Did 已表示过去，后用 feel 原形。|How did you _ about the result?|你对结果有什么感受？|How did you _ on stage?|你在台上是什么感觉？
what do you plan [to]|询问对方的计划|in for on|Plan 后接不定式。|What do you plan _ do next?|你下一步打算做什么？|When do you plan _ leave?|你打算什么时候走？
have you [ever]|你曾经……吗|yet since still|现在完成时询问经历，ever 表示曾经。|Have you _ visited Shenzhen Bay?|你去过深圳湾吗？|Have you _ tried sailing?|你体验过帆船运动吗？
when [did] you|询问过去的时间|do have were|一般过去时助动词 did 后用动词原形。|When _ you arrive yesterday?|你昨天什么时候到的？|When _ you start last year?|你去年什么时候开始的？
shall [we]|我们……好吗|us our ours|用 Shall we 加动词原形提出建议。|Shall _ meet at nine?|我们九点见好吗？|Shall _ start now?|我们现在开始好吗？
is there [any]|有没有|many few several|一般疑问句中询问是否有，water 和 news 不可数。|Is there _ water left?|还有水吗？|Is there _ news about the match?|有比赛的消息吗？
can you give me a [hand]|能搭把手吗|help favor support|Give sb. a hand 表示搭把手。|Can you give me a _ with this box?|你能帮我搬这个箱子吗？|Could you give me a _ here?|你能来这儿帮个忙吗？
how can I get [to]|我怎么去……|by on for|Get to 后接地点，here、there、home 前不加 to。|How can I get _ Lianhuashan Park?|去莲花山公园怎么走？|How do I get _ the metro station?|去地铁站怎么走？
would you rather … [or]|你更愿意……还是|and but nor|给出两项选择用 or，两边都是动词原形。|Would you rather walk _ ride?|你想走路还是骑车？|Would you rather stay _ leave?|你更想留下还是离开？
#应用文写作
write [to] do sth.|写信是为了|at of for|说明目的时用不定式。|I am writing _ apply for the job.|我写信是为了申请这份工作。|I am writing _ share some news.|我写信是想分享一些消息。
invite sb. [to] do sth.|邀请某人做某事|from at of|先确定写信目的，试着用 invite sb. to do sth. 口头补出下一句。|We invite you _ join our tour.|我们邀请你参加参观活动。|I would like to invite you _ speak.|我想邀请你发言。
invite sb. [to] sth.|邀请某人参加|of for in|先确定写信目的，试着用 invite sb. to sth. 口头补出下一句。|We invited her _ the concert.|我们邀请她去听音乐会。|May I invite you _ the exhibition?|我可以邀请你参观展览吗？
be [delighted] to|很高兴做|delight delights delighting|描述人的感受用 delighted。|I am _ to accept your invitation.|我很高兴接受你的邀请。|We are _ to hear from you.|很高兴收到你的来信。
be [honored] to|很荣幸做|honor honors honoring|英式拼法是 honoured。|I am _ to give this talk.|我很荣幸作这次报告。|We are _ to welcome you.|我们很荣幸欢迎你的到来。
express my gratitude [to]|向……表示感谢|on with from|To 引出人，for 引出事。|I wish to express my gratitude _ you.|我想向你表示感谢。|Let me express my gratitude _ the volunteers.|请允许我感谢志愿者们。
thank sb. [for]|因某事感谢某人|with by on|For 是介词，后接动名词。|Thank you _ your patience.|谢谢你的耐心。|We thank you _ helping us.|感谢你帮助我们。
owe … [to]|把……归功于|on with from|先确定写信目的，试着用 owe … to 口头补出下一句。|I owe my success _ your support.|我的成功归功于你的支持。|We owe our progress _ our teachers.|我们的进步归功于老师们。
congratulate sb. [on]|因某事祝贺某人|at with to|名词 congratulations 也常跟 on。|I congratulate you _ your success.|祝贺你取得成功。|We congratulated her _ winning.|我们祝贺她获胜。
[offer] sb. sth.|主动给某人提供某物|supply present share|OFFER sb. sth. 也可以说 offer sth. to sb.|We _ guests free meals.|我们主动为来宾提供免费餐食。|Local firms _ students summer jobs.|当地公司为学生提供暑期工作。
recommend sth. [to] sb.|向某人推荐某物|at by with|To 后是接受推荐的人。|I recommend this book _ you.|我向你推荐这本书。|She recommended the course _ me.|她向我推荐了这门课。
advise sb. [to] do sth.|建议某人做某事|of for in|不能用 suggest sb. to do。|I advise you _ start early.|我建议你早点出发。|We advise visitors _ book ahead.|我们建议游客提前预约。
encourage sb. [to] do sth.|鼓励某人做某事|in on with|先确定写信目的，试着用 encourage sb. to do sth. 口头补出下一句。|We encourage you _ try.|我们鼓励你试试。|I encourage students _ speak up.|我鼓励同学们大胆发言。
remind sb. [to] do sth.|提醒某人做某事|on with from|Remind sb. of 使某人想起，to do 提醒去做。|Please remind me _ reply.|请提醒我回复。|Remind him _ bring his ID.|提醒他带证件。
enable sb. [to] do sth.|使某人能够|of for in|先确定写信目的，试着用 enable sb. to do sth. 口头补出下一句。|It enables us _ learn anywhere.|它让我们能随处学习。|This will enable you _ save time.|这会帮你省时间。
allow sb. [to] do sth.|允许某人做某事|from at of|没有人作宾语时可以说 allow doing。|We allow guests _ enter early.|我们允许来宾提前入场。|They allow students _ borrow books.|他们允许学生借书。
ask sb. [to] do sth.|请某人做某事|from at of|先确定写信目的，试着用 ask sb. to do sth. 口头补出下一句。|May I ask you _ help?|我可以请你帮忙吗？|We ask everyone _ arrive early.|我们请大家提前到。
inform sb. [of] sth.|告知某人某事|to by for|也可以说 inform sb. about sth.|Please inform us _ any changes.|如有变化请告知我们。|I will inform you _ the result.|我会告知你结果。
keep sb. [informed] of|让某人了解|inform informs informing|人是被告知者，过去分词作宾补。|We will keep you _ of changes.|我们会随时告知你变化。|Please keep me _ of your progress.|请随时告知我你的进展。
be scheduled [for]|定在某时举行|of by with|For 后接预定日期，to 后接动词原形。|The event is scheduled _ Sunday.|活动定于周日举行。|The talk is scheduled _ May.|讲座定于五月举行。
be [held] in|在某地举办|hold holds holding|Hold 的过去式和过去分词都是 held。|The show will be _ in the hall.|演出将在礼堂举行。|The race was _ in Shenzhen.|比赛在深圳举行。
register [for]|报名参加|on from of|先确定写信目的，试着用 register for 口头补出下一句。|Please register _ the course.|请报名参加课程。|You can register _ the race online.|你可以在线报名参赛。
be welcome [to]|欢迎做|from at of|Welcome 在这里是形容词。|You are welcome _ join us.|欢迎你加入我们。|Everyone is welcome _ attend.|欢迎大家参加。
be available [for]|有空做|of by with|for 后接安排的事项，表示有空参加。|Are you available _ a call?|你有空接电话吗？|I am available _ an interview.|我有空面试。
at your earliest [convenience]|在你方便时尽早|convenient conveniently conveniences|物作主语可说 it is convenient for you。|Please reply at your earliest _.|请在方便时尽早回复。|Call me at your earliest _.|请在方便时尽早打给我。
if [possible]|如果可以|possibly possibility impossible|省略了 it is。|If _, bring a camera.|如果可以请带相机。|Please reply today if _.|如果可以请今天回复。
feel [free] to|尽管做|freely freedom freed|这里的 free 是形容词。|Feel _ to contact me.|请随时联系我。|Feel _ to ask questions.|有问题尽管问。
would appreciate [it] if|如果……将很感激|what there that|It 在这里作形式宾语。|I would appreciate _ if you could reply.|如能回复我将不胜感激。|We would appreciate _ if you could help.|如能帮忙我们将不胜感激。
make an apology [for]|为……道歉|to with by|Apology 与动词 apologize 都可以用 for 加原因。|I must make an apology _ the delay.|我得为延误道歉。|Let me make an apology _ my mistake.|请允许我为错误道歉。
in reply [to]|回复|with from at|先确定写信目的，试着用 in reply to 口头补出下一句。|In reply _ your letter, here are my ideas.|回复你的来信这是我的想法。|I am writing in reply _ your post.|我写信回复你的帖子。
ask sb. [for] advice|向某人征求建议|to with by|先确定写信目的，试着用 ask sb. for advice 口头补出下一句。|May I ask you _ advice?|我能向你请教吗？|I am writing to ask you _ advice.|我写信是想向你寻求建议。
take … [into] consideration|把……考虑在内|on from over|也可用 take … into account。|Please take my idea _ consideration.|请考虑我的想法。|We will take cost _ consideration.|我们会考虑成本。
be of great [help]|很有帮助|helpful helping helps|Be of help 相当于 be helpful。|Your tips were of great _.|你的提示非常有帮助。|It will be of great _.|这会很有帮助。
be of great [importance]|非常重要|important importantly imported|Be of importance 相当于 be important。|Sleep is of great _.|睡眠非常重要。|Teamwork is of great _.|团队合作非常重要。
have the opportunity [to]|有机会做|from at of|先确定写信目的，试着用 have the opportunity to 口头补出下一句。|I hope to have the opportunity _ learn.|我希望有机会学习。|You will have the opportunity _ perform.|你将有机会上台表演。
with the aim [of]|目的是|at for to|Of 后用 doing，另可说 aim to do。|We met with the aim _ sharing ideas.|我们见面是为了交流想法。|We set up a club with the aim _ helping others.|我们成立社团是为了帮助他人。
in support [of]|为了支持|at for to|先确定写信目的，试着用 in support of 口头补出下一句。|We walked in support _ the charity.|我们为支持慈善机构而步行。|He spoke in support _ the plan.|他发言支持这项计划。
in honor [of]|为了纪念|by at for|先确定写信目的，试着用 in honor of 口头补出下一句。|We held a concert in honor _ her.|我们举办音乐会纪念她。|The race is in honor _ our coach.|这场比赛是为了向教练致敬。
#读后续写与故事复述
[to] my surprise|令我惊讶的是|at of for|复述时先想象动作或表情，再用 to my surprise 串起事情的经过。|_ my surprise, she agreed.|令我惊讶的是，她同意了。|_ my surprise, the door opened.|令我惊讶的是，门开了。
[to] my relief|让我松了一口气的是|on with from|复述时先想象动作或表情，再用 to my relief 串起事情的经过。|_ my relief, he was safe.|让我松了一口气的是，他平安无事。|_ my relief, the dog came back.|让我松了一口气的是，小狗回来了。
[to] my delight|令我高兴的是|with from at|复述时先想象动作或表情，再用 to my delight 串起事情的经过。|_ my delight, she smiled.|令我高兴的是，她笑了。|_ my delight, I got the part.|令我高兴的是，我得到了那个角色。
[to] my disappointment|令我失望的是|in on with|复述时先想象动作或表情，再用 to my disappointment 串起事情的经过。|_ my disappointment, the shop was closed.|令我失望的是，商店关门了。|_ my disappointment, nobody came.|令我失望的是，没有人来。
[to] my amazement|令我惊奇的是|from at of|复述时先想象动作或表情，再用 to my amazement 串起事情的经过。|_ my amazement, the bird spoke.|令我惊奇的是，鸟说话了。|_ my amazement, the boy could swim.|令我惊奇的是，这个男孩会游泳。
[with] a smile|微笑着|for by on|复述时先想象动作或表情，再用 with a smile 串起事情的经过。|_ a smile, she opened the door.|微笑着，她打开了门。|_ a smile, he waved goodbye.|微笑着，他挥手道别。
[with] tears in her eyes|眼含泪水|on from to|复述时先想象动作或表情，再用 with tears in her eyes 串起事情的经过。|She nodded _ tears in her eyes.|她眼含泪水点了点头。|She thanked us _ tears in her eyes.|她眼含泪水向我们道谢。
[without] hesitation|毫不犹豫地|by of unless|也可以说 without hesitating。|_ hesitation, he jumped in.|毫不犹豫地，他跳了进去。|_ hesitation, she said yes.|毫不犹豫地，她答应了。
[without] a word|一言不发地|for in across|Without 后接名词，表示没有。|_ a word, she walked away.|一言不发地，她走开了。|_ a word, he closed the door.|一言不发地，他关上了门。
[in] silence|默默地|by of to|复述时先想象动作或表情，再用 in silence 串起事情的经过。|We ate _ silence.|我们默默地吃饭。|They walked _ silence.|他们默默地走着。
[in] disbelief|难以置信地|on at by|复述时先想象动作或表情，再用 in disbelief 串起事情的经过。|He stared at me _ disbelief.|他难以置信地盯着我。|She shook her head _ disbelief.|她难以置信地摇了摇头。
[in] surprise|惊讶地|on at by|复述时先想象动作或表情，再用 in surprise 串起事情的经过。|She looked up _ surprise.|她惊讶地抬起头。|He turned around _ surprise.|他惊讶地转过身。
[in] fear|害怕地|at by of|复述时先想象动作或表情，再用 in fear 串起事情的经过。|He stepped back _ fear.|他害怕地退了一步。|She screamed _ fear.|她害怕地尖叫起来。
[in] a low voice|低声地|by of to|复述时先想象动作或表情，再用 in a low voice 串起事情的经过。|She spoke _ a low voice.|她低声地说话。|He answered _ a low voice.|他低声地回答。
[out] of curiosity|出于好奇|down in off|复述时先想象动作或表情，再用 out of curiosity 串起事情的经过。|_ of curiosity, I opened the box.|出于好奇，我打开了盒子。|_ of curiosity, he followed the path.|出于好奇，他沿着小路走去。
[at] that moment|就在那一刻|by for on|复述时先想象动作或表情，再用 at that moment 串起事情的经过。|_ that moment, I saw her.|就在那一刻，我看到了她。|_ that moment, it all made sense.|就在那一刻，一切都说得通了。
[before] I knew it|不知不觉间|unless until since|强调事情比预想发生得快。|_ I knew it, the day was over.|不知不觉间，这一天结束了。|_ I knew it, we were home.|不知不觉间，我们到家了。
[a] few minutes later|几分钟后|an much any|A few 后接可数名词复数。|_ few minutes later, help arrived.|几分钟后，救援人员到了。|_ few minutes later, the rain stopped.|几分钟后，雨停了。
[on] hearing the news|一听到消息|in of for|On 加 doing 表示一做某事就，也可用 upon。|_ hearing the news, she cried.|一听到消息，她哭了。|_ hearing the news, he ran home.|一听到消息，他跑回家。
[at] the sight of|一看到|on in to|复述时先想象动作或表情，再用 at the sight of 串起事情的经过。|_ the sight of us, he smiled.|一看见我们他就笑了。|She froze _ the sight of the snake.|她一看见蛇就僵住了。
[as] time went by|随着时间过去|with for during|As 接从句，with time going by 是另一种表达。|_ time went by, I felt better.|随着时间过去，我的感觉好多了。|_ time went by, they became friends.|随着时间过去，他们成了朋友。
[in] the blink of an eye|一眨眼|for on at|复述时先想象动作或表情，再用 in the blink of an eye 串起事情的经过。|_ the blink of an eye, the cat was gone.|一眨眼，猫不见了。|_ the blink of an eye, he crossed the line.|一眨眼，他冲过了终点线。
burst [into] tears|突然哭起来|out off in|Burst into 加名词，burst out 加动名词。|She burst _ tears.|她突然哭了起来。|The child burst _ tears at once.|孩子立刻大哭起来。
burst [out] laughing|突然大笑|into up off|Burst out 后跟动名词，burst into 后跟名词。|We burst _ laughing.|我们突然笑出声。|He nearly burst _ laughing.|他差点放声大笑。
break [into] a smile|突然笑起来|with on from|Into 表示突然进入某种状态。|Her face broke _ a smile.|她脸上突然露出笑容。|He broke _ a smile at the news.|听到消息他笑了。
hold one's [breath]|屏住呼吸|breathe breathing breaths|Breath 是名词，breathe 是动词。|I held my _.|我屏住呼吸。|We held our _ as she jumped.|她起跳时我们屏住呼吸。
[out] of breath|上气不接下气|away down in|表示喘不过气，breath 前不加冠词。|We were _ of breath after the run.|跑完我们气喘吁吁。|He arrived _ of breath.|他到达时上气不接下气。
catch one's [breath]|喘口气|breathe breaths breathing|Catch one's breath 表示调整呼吸。|I stopped to catch my _.|我停下来喘口气。|Let her catch her _.|让她喘口气。
let [out] a sigh|叹口气|off on up|Let out 表示发出声音，也可接 a cry。|She let _ a sigh of relief.|她如释重负地叹了口气。|He let _ a long sigh.|他长叹一声。
let [out] a cry|喊出声|in up down|Cry 作可数名词时表示一声喊叫。|The girl let _ a cry.|女孩叫出了声。|I let _ a cry of joy.|我高兴地欢呼了一声。
spring [to] one's feet|一下子站起来|for in on|Spring 的过去式是 sprang，feet 用复数。|He sprang _ his feet.|他一下子跳了起来。|I sprang _ my feet when I heard it.|听到声音我立刻站了起来。
jump [to] one's feet|猛地站起来|for of with|To 表示动作达到的状态。|We jumped _ our feet.|我们霍地站起来。|She jumped _ her feet and ran.|她猛地起身跑了。
get [to] one's feet|站起身|of for from|也可用 rise to one's feet。|He got _ his feet.|他站起来了。|I slowly got _ my feet.|我慢慢站起身。
rush [to] one's aid|冲过去帮忙|on with from|Aid 是名词，前面可用形容词性物主代词。|A man rushed _ her aid.|一个男人冲过去帮她。|They rushed _ my aid.|他们赶来帮我。
come [to] the rescue|前来营救|in on with|复述时先想象动作或表情，再用 come to the rescue 串起事情的经过。|A stranger came _ the rescue.|陌生人前来搭救。|Our guide came _ the rescue.|导游赶来帮忙。
reach [for]|伸手去拿|of by in|Reach for 是伸手去够，reach 地点表示到达。|She reached _ the phone.|她伸手去拿电话。|I reached _ the handle.|我伸手去够把手。
hold [out] one's hand|伸出手|in down off|Hold out 表示把手向外伸。|She held _ her hand.|她伸出了手。|I held _ my hand to him.|我向他伸出手。
take sb. [by] the hand|牵着某人的手|for to on|身体部位前用定冠词 the。|She took me _ the hand.|她牵住我的手。|He took the child _ the hand.|他牵起孩子的手。
pat sb. [on] the shoulder|拍某人的肩|in at to|Pat sb. on the 加身体部位。|He patted me _ the shoulder.|他拍了拍我的肩。|I patted her _ the shoulder.|我拍了拍她的肩。
wrap one's arms [around] sb.|抱住某人|through off to|Around 表示环绕，英式也可用 round。|She wrapped her arms _ me.|她抱住了我。|I wrapped my arms _ Dad.|我抱住爸爸。
look sb. [in] the eye|直视某人|on to for|用 the eye，介词是 in。|He looked me _ the eye.|他直视我的眼睛。|I could not look her _ the eye.|我不敢直视她。
shake one's [head]|摇头|hand hands eyes|Shake 的过去式是 shook，点头用 nod。|She shook her _ in silence.|她默默摇头。|He shook his _ and said no.|他摇头说不。
nod one's [head]|点头|hand face shoulder|Nod 的过去式要双写 d。|I nodded my _ in agreement.|我点头表示同意。|She nodded her _ slowly.|她慢慢点头。
wipe [away] tears|擦去眼泪|up on in|Away 表示去掉。|He wiped _ tears.|他擦去眼泪。|She wiped _ her tears and smiled.|她擦掉眼泪笑了。
roll [down] one's cheeks|沿脸颊滚落|up by off|Down 表示从上往下。|Tears rolled _ her cheeks.|泪水沿着她的脸颊滚落。|A tear rolled _ my cheek.|一滴泪从我脸上滑落。
fight [back] tears|强忍泪水|on in down|Fight 的过去式是 fought。|She fought _ tears.|她强忍泪水。|I tried to fight _ tears.|我努力忍住眼泪。
be lost [in] thought|陷入沉思|of to for|Thought 在此表示思考，用单数。|He was lost _ thought.|他陷入沉思。|She sat there, lost _ thought.|她坐在那里陷入沉思。
be shaking [with] fear|吓得发抖|at of for|With 可表示身体反应的原因。|My hands were shaking _ fear.|我的手吓得发抖。|The boy was shaking _ fear.|那个男孩吓得直抖。
be moved [to] tears|感动落泪|of for in|To 引出达到的程度。|I was moved _ tears.|我感动得落泪。|We were moved _ tears by the story.|我们被故事感动得落泪。
be overcome [with] joy|欣喜万分|for of to|Overcome 的过去分词仍是 overcome。|She was overcome _ joy.|她欣喜万分。|We were overcome _ joy at the news.|听到消息我们欣喜万分。
be at a [loss]|不知所措|lost lose losing|At a loss for words 表示一时找不到话说。|I was at a _ for words.|我一时语塞。|He seemed at a _.|他似乎不知所措。
one's heart [sank]|心往下一沉|sinking sink sinks|sink 的过去式是 sank，过去分词通常是 sunk。|My heart _ when I saw it.|一看到它我的心便沉了下去。|Her heart _ at the news.|听到消息她的心往下一沉。
calm [down]|平静下来|up out off|也可说 calm sb. down。|I tried to calm _.|我试着冷静下来。|She helped him calm _.|她帮他平静下来。
cheer [up]|振作起来|off out down|宾语是代词时必须放在中间。|The news cheered me _.|消息让我振作起来。|I tried to cheer her _.|我试着让她振作起来。
turn [around]|转过身|in down off|也可用 round。|He turned _ and waved.|他转身挥手。|I turned _ to see who it was.|我转身看是谁。
run [away]|逃走|up over into|逃离某地用 run away from。|The cat ran _.|猫逃走了。|They ran _ in fear.|他们害怕地跑开了。
lose sight [of]|看不见|to with in|看见用 catch sight of，看不见用 lose sight of。|We lost sight _ the ship.|我们看不见那艘船了。|I lost sight _ her in the crowd.|在人群中我看不见她了。
come [into] sight|进入视野|at out on|物作主语，表示逐渐能被看到。|The coast came _ sight.|海岸映入眼帘。|A village came _ sight.|一个村庄出现在眼前。
fall [asleep]|睡着|sleep slept sleeping|Fall 后接形容词，强调入睡的过程。|The baby fell _.|婴儿睡着了。|I fell _ on the bus.|我在公交车上睡着了。
#深圳生活与听说情境
[by] metro|乘地铁|of to in|By 加交通工具，中间不加冠词。|I go to Futian _ metro.|我乘地铁去福田。|Can we reach the museum _ metro?|我们能坐地铁到博物馆吗？
change [trains]|换乘列车|time seat route|从一列换到另一列，trains 用复数。|Where do we change _?|我们在哪里换乘列车？|You can change _ at Chegongmiao.|你可以在车公庙换乘列车。
get lost [in]|在……迷路|of by from|Get lost 强调进入迷路的状态。|I got lost _ the station.|我在车站里迷了路。|We got lost _ the old town.|我们在古城里迷了路。
be [within] walking distance|步行可达|under of on|也可用 within walking distance of 加地点。|The library is _ walking distance.|图书馆步行可达。|Is the beach _ walking distance?|海滩走得到吗？
head [for]|前往|of with on|For 后接目的地。|We are heading _ Shenzhen Bay.|我们正前往深圳湾。|They headed _ the exit.|他们朝出口走去。
arrive [at]|到达某个地点|on to by|At 强调具体地点，in 常接城市。|We arrived _ the port at noon.|我们中午到达港口。|When did you arrive _ the gate?|你什么时候到大门口的？
arrive [in]|到达某座城市|to by on|Arrive 后不接 to。|She arrived _ Shenzhen last week.|她上周到达深圳。|When will you arrive _ Guangzhou?|你什么时候到广州？
be stuck [in]|被困在|to of with|Stuck 是 stick 的过去分词。|I was stuck _ traffic in Nanshan.|我在南山堵车了。|We were stuck _ a lift.|我们被困在电梯里。
rush [hour]|交通高峰期|clock moment second|Rush hour 常用单数。|Avoid rush _ if you can.|尽量避开高峰期。|The metro is crowded during rush _.|高峰期地铁很挤。
free [of] charge|免费|on in for|相当于 for free。|Admission is free _ charge.|免费入场。|The guide is available free _ charge.|这本指南可以免费领取。
be open [to] the public|向公众开放|for in on|读一遍完整句子，再换成自己熟悉的深圳地名复述。|The lab is open _ the public.|实验室向公众开放。|Is the park open _ the public?|公园对公众开放吗？
[on] display|展出|by for of|展出也可说 on show。|Robots are _ display in Futian.|机器人正在福田展出。|What is _ display at the museum?|博物馆正在展出什么？
[on] sale|出售中|of to by|Go on sale 表示开始发售，也可指促销。|Tickets go _ sale on Friday.|门票周五开售。|These books are _ sale here.|这里出售这些书。
try [out] for|参加选拔|on in off|Try out 是试用，try out for 后接队伍或角色。|I will try _ for the school team.|我要参加校队选拔。|Did you try _ for the play?|你参加话剧试演了吗？
join [in]|参与|from of for|Join a team 加入组织，join in 参与活动。|We joined _ the game.|我们参加了游戏。|May I join _ the discussion?|我能加入讨论吗？
sign [in]|签到|off out over|签到用 in，报名用 up。|Please sign _ at the gate.|请在大门口签到。|Where should we sign _?|我们在哪里签到？
volunteer [as]|担任志愿者|of by at|As 后接担任的身份。|I volunteered _ a guide.|我志愿担任导游。|She volunteers _ a tutor in Bao'an.|她在宝安做志愿辅导老师。
show sb. [around]|带某人参观|off up over|也可用 round。|I showed him _ our school.|我带他参观了学校。|Can you show us _ Shenzhen?|你能带我们游览深圳吗？
introduce sb. [to] sb.|把甲介绍给乙|of for in|读一遍完整句子，再换成自己熟悉的深圳地名复述。|I introduced her _ my friends.|我把她介绍给朋友。|Let me introduce you _ our coach.|让我介绍你认识我们的教练。
in exchange [for]|用来交换|to with by|读一遍完整句子，再换成自己熟悉的深圳地名复述。|He offered a book in exchange _ my map.|他愿用书换我的地图。|What did you get in exchange _ it?|你拿它换到了什么？
exchange sth. [for] sth.|用甲换乙|on by at|交换物品用 for，和人交流用 with。|Can I exchange this shirt _ a larger one?|这件衬衫可以换大一号的吗？|We exchanged tickets _ gifts.|我们用票换了礼物。
share sth. [with] sb.|与某人分享某物|to of for|读一遍完整句子，再换成自己熟悉的深圳地名复述。|I shared my lunch _ Li.|我和小李分享午餐。|She shared the photos _ us.|她把照片分享给我们。
keep [in] mind|记住|by of to|也可用 bear in mind。|Keep safety _ mind.|牢记安全。|Keep the rules _ mind.|记住规则。
protect … [from]|保护……免受|for to of|也可用 against。|Trees protect the coast _ storms.|树木保护海岸免受风暴侵袭。|Hats protect us _ the sun.|帽子帮我们遮阳。
be home [to]|是……的家园|with from at|读一遍完整句子，再换成自己熟悉的深圳地名复述。|Shenzhen Bay is home _ many birds.|深圳湾是许多鸟的家园。|These forests are home _ rare plants.|这些森林有珍稀植物生长。
be famous [as]|以……身份闻名|to of by|身份用 as，原因用 for。|Shenzhen is famous _ a center of innovation.|深圳以创新中心闻名。|She is famous _ a scientist.|她作为科学家而闻名。
take a [tour] of|参观|trip ride road|Tour 后用 of 引出参观的地方。|We took a _ of the campus.|我们参观了校园。|Would you like to take a _ of the lab?|你想参观实验室吗？
go [for] a walk|去散步|to with by|读一遍完整句子，再换成自己熟悉的深圳地名复述。|Let's go _ a walk in the park.|我们去公园散步吧。|We went _ a walk by the bay.|我们去海湾边散步了。
go [on] a trip|去旅行|at of by|常用 go on a trip to 加目的地。|We went _ a trip to Dapeng.|我们去大鹏旅行了。|Can we go _ a trip in May?|我们五月可以去旅行吗？
set [out] for|出发去|up in down|也可说 set off for。|We set _ for Wutong Mountain at six.|我们六点动身去梧桐山。|When did you set _ for the beach?|你们何时出发去海滩的？
be caught [in]|遇上|to for on|读一遍完整句子，再换成自己熟悉的深圳地名复述。|We were caught _ heavy rain.|我们遇上了大雨。|She was caught _ a storm.|她遇上了暴风雨。
take shelter [from]|躲避|to of at|From 后接要避开的东西。|We took shelter _ the rain.|我们找地方避雨。|They took shelter _ the wind.|他们找地方避风。
make an appointment [with]|与……预约|in at of|与谁约用 with，约在何时可用 for。|I made an appointment _ the dentist.|我预约了牙医。|Can I make an appointment _ the adviser?|我可以预约顾问吗？
get [in] touch with|与……取得联系|at on by|取得联系用 get，保持联系用 keep。|How can I get _ touch with you?|我怎样才能联系你？|We got _ touch with the guide.|我们联系上了导游。
pick sb. [up]|去接某人|away on over|代词放在 pick 和 up 之间。|Can you pick me _ at Shenzhen North?|你能到深圳北站接我吗？|Dad picked us _ after the show.|演出后爸爸来接我们。
see sb. [off]|为某人送行|out on down|Off 表示离开，接人用 pick up。|We saw him _ at the airport.|我们去机场给他送行。|She came to see me _.|她来为我送行。
drop sb. [off]|让某人下车|in up out|Drop 的过去式要双写 p。|Please drop me _ at the library.|请让我在图书馆下车。|He dropped us _ near the station.|他把我们送到车站附近。
#完形填空与阅读
attribute … [to]|把……归因于|for in on|To 后面是原因，前面是结果。|She attributes her success _ hard work.|她把成功归因于努力。|We attributed the delay _ rain.|我们把延误归因于大雨。
transform … [into]|把……转变为|with on from|结合语境判断因果和动作方向，整组记住 transform … into。|They transformed waste _ art.|他们把废物变成艺术品。|The team transformed a factory _ a park.|团队把工厂改造成公园。
distinguish … [from]|区分|for to by|也可说 distinguish between A and B。|Can you distinguish fact _ opinion?|你能区分事实和观点吗？|It helps us distinguish right _ wrong.|它帮助我们明辨是非。
tell … [apart]|区分开|up off away|代词宾语放在 tell 和 apart 之间。|I cannot tell the twins _.|我分不清这对双胞胎。|How do you tell them _?|你怎么区分它们？
separate … [from]|把……分开|for to by|结合语境判断因果和动作方向，整组记住 separate … from。|Separate facts _ guesses.|把事实与猜测分开。|A river separates the town _ the forest.|一条河把小镇和森林隔开。
combine … [with]|把……结合起来|for by on|结合语境判断因果和动作方向，整组记住 combine … with。|Combine theory _ practice.|把理论与实践结合起来。|The class combines art _ science.|这门课把艺术和科学结合起来。
replace … [with]|用……取代|to for of|原来的在前，新的在后。|We replaced plastic _ paper.|我们用纸代替塑料。|Replace this word _ a shorter one.|把这个词换成更短的词。
substitute … [for]|用……替代|from of to|替代物在前，原来的在 for 后。|You can substitute milk _ cream.|你可以用牛奶替代奶油。|We substituted paper _ plastic.|我们用纸替代塑料。
compare … [with]|把……与……比较|in of at|比较异同也可用 to。|Compare the text _ the chart.|将文字和图表进行比较。|We compared costs _ benefits.|我们比较了成本和效益。
compare … [to]|把……比作|on of at|打比方常用 to。|She compared life _ a journey.|她把人生比作旅程。|He compared time _ a river.|他把时间比作河流。
associate … [with]|把……联系起来|by on from|结合语境判断因果和动作方向，整组记住 associate … with。|I associate summer _ swimming.|我一到夏天就想到游泳。|People associate Shenzhen _ innovation.|人们把深圳和创新联系起来。
link … [to]|将……联系起来|of for in|也可用 with。|The study links sleep _ memory.|这项研究将睡眠与记忆联系起来。|The bridge links the island _ the city.|这座桥把岛与城市连接起来。
be linked [to]|与……有关|for of in|表示关联，不一定表示因果。|Diet is linked _ health.|饮食与健康有关。|Stress may be linked _ sleep.|压力可能与睡眠有关。
range [from] … to …|范围从……到……|with in of|结合语境判断因果和动作方向，整组记住 range from … to …。|Prices range _ ten to fifty yuan.|价格从十元到五十元不等。|Ages ranged _ six to sixteen.|年龄从六岁到十六岁。
vary [from] … to …|因……而异|for to by|结合语境判断因果和动作方向，整组记住 vary from … to …。|Customs vary _ place to place.|习俗因地而异。|Needs vary _ person to person.|需求因人而异。
increase [by]|增加了|to of for|By 后接变化量，to 后接变化后的数值。|Sales increased _ ten percent.|销售额增加了百分之十。|The cost increased _ five yuan.|成本增加了五元。
increase [to]|增加到|by of at|To 后是最终数值，by 后是增量。|The total increased _ fifty.|总数增加到了五十。|The price increased _ ten yuan.|价格涨到了十元。
as a consequence [of]|由于|to with in|结合语境判断因果和动作方向，整组记住 as a consequence of。|We moved as a consequence _ the flood.|我们因洪灾搬家。|The delay came as a consequence _ fog.|大雾导致延误。
due [to]|由于|in on with|表示原因时 to 后接名词。|The delay was due _ fog.|延误是由于大雾。|We stayed in due _ the storm.|因为暴风雨我们没出门。
owing [to]|因为|for in on|结合语境判断因果和动作方向，整组记住 owing to。|Owing _ the rain, we left.|因为下雨我们离开了。|The train was late owing _ snow.|火车因下雪晚点。
apart [from]|除了|to by with|既可表示排除也可表示补充。|Apart _ Li, everyone came.|除了小李大家都来了。|Apart _ English, I study art.|除了英语我还学美术。
except [for]|除……之外|of to with|用于补充整体之外的例外情况。|The room was empty except _ a chair.|房间里除了一把椅子空无一物。|It was quiet except _ the wind.|除了风声一片寂静。
as opposed [to]|与……相对|with from at|To 是介词，后接动名词。|Choose facts as opposed _ rumors.|选择事实而非谣言。|We walked as opposed _ driving.|我们选择步行而不是开车。
in the absence [of]|缺少|for to with|结合语境判断因果和动作方向，整组记住 in the absence of。|In the absence _ rain, crops died.|庄稼因缺雨而枯死。|We waited in the absence _ clear orders.|没有明确的指令我们便等着。
in the face [of]|面对|with in by|结合语境判断因果和动作方向，整组记住 in the face of。|In the face _ danger, she stayed calm.|面对危险她保持冷静。|They united in the face _ difficulties.|他们面对困难团结起来。
in favor [of]|赞成|with in by|反义表达是 be against，也可拼作 favour。|I am in favor _ the change.|我赞成这项变化。|Who is in favor _ leaving early?|谁赞成早点离开？
in need [of]|需要|by at for|结合语境判断因果和动作方向，整组记住 in need of。|We are in need _ help.|我们需要帮助。|The house is in need _ repair.|房子需要修缮。
in search [of]|寻找|for to with|名词结构用 of，动词结构用 search for。|They set out in search _ water.|他们出发寻找水源。|He left in search _ work.|他动身去找工作。
in case [of]|万一|by at for|In case of 接名词，in case 接从句。|In case _ fire, use the stairs.|发生火灾时走楼梯。|Call us in case _ emergency.|紧急情况请联系我们。
on account [of]|由于|at for to|结合语境判断因果和动作方向，整组记住 on account of。|The game stopped on account _ rain.|比赛因雨暂停。|She stayed home on account _ illness.|她因病留在家里。
on the basis [of]|根据|to with in|结合语境判断因果和动作方向，整组记住 on the basis of。|We decide on the basis _ evidence.|我们依据证据作决定。|They hired him on the basis _ experience.|他们根据经验录用了他。
at the cost [of]|以……为代价|for to with|结合语境判断因果和动作方向，整组记住 at the cost of。|He succeeded at the cost _ his health.|他以健康为代价获得了成功。|Speed came at the cost _ accuracy.|加快速度牺牲了准确性。
at the expense [of]|以牺牲……为代价|to with in|结合语境判断因果和动作方向，整组记住 at the expense of。|Do not study at the expense _ sleep.|别为了学习牺牲睡眠。|Profits grew at the expense _ safety.|利润的增长以牺牲安全为代价。
out [of] control|失控|by at for|结合语境判断因果和动作方向，整组记住 out of control。|The fire spread out _ control.|火势蔓延失控。|The car went out _ control.|汽车失控了。
under [control]|得到控制|charge order hand|Under control 与 out of control 相反。|The fire is under _.|火势得到控制。|We kept costs under _.|我们控制住了成本。
take … [into] account|把……考虑在内|off at with|结合语境判断因果和动作方向，整组记住 take … into account。|Take the weather _ account.|把天气考虑进去。|We took his age _ account.|我们考虑了他的年龄。
make it [clear] that|明确表示|clearly clarity clearing|形容词 clear 作宾语补足语。|She made it _ that she agreed.|她明确表示赞成。|We made it _ that help was available.|我们明确说明可以提供帮助。
end [up] doing sth.|最终做某事|on over off|后接动名词表示最后发生的动作。|We ended _ walking home.|我们最后走回家。|He ended _ changing his mind.|他最终改变了主意。
put … [into] practice|将……付诸实践|off at with|结合语境判断因果和动作方向，整组记住 put … into practice。|Put your ideas _ practice.|把想法付诸实践。|We put the theory _ practice.|我们把理论付诸实践。
be faced [with]|面临|from to of|主动说 face a choice。|We are faced _ a choice.|我们面临选择。|The town is faced _ a shortage.|小镇面临物资短缺。
come [to] an end|结束|of for in|结合语境判断因果和动作方向，整组记住 come to an end。|The trip came _ an end.|旅行结束了。|All good things come _ an end.|美好事物终有结束时。
come [true]|实现|truth truly real|主语是梦想或愿望，后接形容词。|Her dream came _.|她的梦想实现了。|Wishes can come _.|愿望可能实现。
come [into] being|形成|at with on|结合语境判断因果和动作方向，整组记住 come into being。|How did the town come _ being?|小镇是怎样形成的？|New rules came _ being.|新规则产生了。
die [out]|灭绝|up in on|Die out 是逐渐消失，die down 是减弱。|Some species may die _.|一些物种可能会灭绝。|The tradition died _.|这一传统消失了。
break [out]|爆发|in off up|火灾或战争作主语，不用被动语态。|A fire broke _ last night.|昨晚发生了火灾。|War broke _ in the region.|该地区爆发了战争。
turn [out] to be|结果是|away down in|常指结局出人意料。|It turned _ to be true.|结果证明是真的。|The trip turned _ to be fun.|这趟旅行结果很有趣。
work [out] well|进展顺利|in off up|结合语境判断因果和动作方向，整组记住 work out well。|Everything worked _ well.|一切进展顺利。|I hope things work _ well.|我希望事情进展顺利。
take … [by] surprise|使……措手不及|for to on|结合语境判断因果和动作方向，整组记住 take … by surprise。|The storm took us _ surprise.|暴风雨让我们措手不及。|The news took her _ surprise.|这个消息让她很意外。
`
const answerForms = {"enjoy doing sth.": "playing", "avoid doing sth.": "making", "consider doing sth.": "studying", "suggest doing sth.": "starting", "finish doing sth.": "writing", "practice doing sth.": "speaking", "imagine doing sth.": "living", "mind doing sth.": "sharing", "miss doing sth.": "playing", "risk doing sth.": "losing", "admit doing sth.": "taking", "deny doing sth.": "seeing", "delay doing sth.": "leaving", "postpone doing sth.": "holding", "dislike doing sth.": "waiting", "appreciate doing sth.": "having", "recommend doing sth.": "visiting", "resist doing sth.": "buying", "quit doing sth.": "playing", "keep doing sth.": "trying", "feel like doing sth.": "going", "spend time doing sth.": "learning", "have trouble doing sth.": "finding", "can't help doing sth.": "laughing", "be busy doing sth.": "preparing", "get used to doing sth.": "living", "stop doing sth.": "talking", "stop to do sth.": "talk", "remember doing sth.": "meeting", "remember to do sth.": "lock", "forget doing sth.": "telling", "forget to do sth.": "turn", "regret doing sth.": "saying", "regret to do sth.": "inform", "try doing sth.": "using", "try to do sth.": "solve", "go on doing sth.": "discussing", "go on to do sth.": "discuss", "mean to do sth.": "help", "hope to do sth.": "visit", "wish to do sth.": "see", "plan to do sth.": "start", "decide to do sth.": "join", "agree to do sth.": "share", "refuse to do sth.": "give", "manage to do sth.": "get", "fail to do sth.": "meet", "promise to do sth.": "come", "offer to do sth.": "carry", "expect to do sth.": "win", "tend to do sth.": "get", "choose to do sth.": "stay", "learn to do sth.": "swim", "pretend to do sth.": "be", "appear to do sth.": "be", "seem to do sth.": "know", "volunteer to do sth.": "help", "arrange to do sth.": "meet", "hesitate to do sth.": "ask", "threaten to do sth.": "leave", "prepare to do sth.": "leave", "aim to do sth.": "reduce", "struggle to do sth.": "find", "can afford to do sth.": "buy", "intend to do sth.": "study", "desire to do sth.": "travel", "happen to do sth.": "know", "be willing to do sth.": "work", "be able to do sth.": "solve", "be determined to do sth.": "win", "be expected to do sth.": "arrive", "be supposed to do sth.": "wear", "be allowed to do sth.": "use", "be required to do sth.": "show", "be encouraged to do sth.": "ask", "be forced to do sth.": "change", "be invited to do sth.": "give", "be advised to do sth.": "take", "be ready to do sth.": "start", "It is no use doing sth.": "waiting", "be worth doing sth.": "reading"}
const lemmas = {"enjoy doing sth.": "play", "avoid doing sth.": "make", "consider doing sth.": "study", "suggest doing sth.": "start", "finish doing sth.": "write", "practice doing sth.": "speak", "imagine doing sth.": "live", "mind doing sth.": "share", "miss doing sth.": "play", "risk doing sth.": "lose", "admit doing sth.": "take", "deny doing sth.": "see", "delay doing sth.": "leave", "postpone doing sth.": "hold", "dislike doing sth.": "wait", "appreciate doing sth.": "have", "recommend doing sth.": "visit", "resist doing sth.": "buy", "quit doing sth.": "play", "keep doing sth.": "try", "feel like doing sth.": "go", "spend time doing sth.": "learn", "have trouble doing sth.": "find", "can't help doing sth.": "laugh", "be busy doing sth.": "prepare", "get used to doing sth.": "live", "stop doing sth.": "talk", "stop to do sth.": "talk", "remember doing sth.": "meet", "remember to do sth.": "lock", "forget doing sth.": "tell", "forget to do sth.": "turn", "regret doing sth.": "say", "regret to do sth.": "inform", "try doing sth.": "use", "try to do sth.": "solve", "go on doing sth.": "discuss", "go on to do sth.": "discuss", "mean to do sth.": "help", "hope to do sth.": "visit", "wish to do sth.": "see", "plan to do sth.": "start", "decide to do sth.": "join", "agree to do sth.": "share", "refuse to do sth.": "give", "manage to do sth.": "get", "fail to do sth.": "meet", "promise to do sth.": "come", "offer to do sth.": "carry", "expect to do sth.": "win", "tend to do sth.": "get", "choose to do sth.": "stay", "learn to do sth.": "swim", "pretend to do sth.": "be", "appear to do sth.": "be", "seem to do sth.": "know", "volunteer to do sth.": "help", "arrange to do sth.": "meet", "hesitate to do sth.": "ask", "threaten to do sth.": "leave", "prepare to do sth.": "leave", "aim to do sth.": "reduce", "struggle to do sth.": "find", "can afford to do sth.": "buy", "intend to do sth.": "study", "desire to do sth.": "travel", "happen to do sth.": "know", "be willing to do sth.": "work", "be able to do sth.": "solve", "be determined to do sth.": "win", "be expected to do sth.": "arrive", "be supposed to do sth.": "wear", "be allowed to do sth.": "use", "be required to do sth.": "show", "be encouraged to do sth.": "ask", "be forced to do sth.": "change", "be invited to do sth.": "give", "be advised to do sth.": "take", "be ready to do sth.": "start", "It is no use doing sth.": "wait", "be worth doing sth.": "read"}
const acceptedForms = {"contribute to sth.": ["towards", "toward"], "take measures": ["adopt"], "have difficulty doing sth.": ["experience"], "agree on": ["upon"], "rely on": ["upon"], "concentrate on": ["upon"], "comment on": ["upon"], "compete with": ["against"], "suffer from": ["with"], "complain about": ["of"], "think of": ["about"], "reflect on": ["upon"], "sign up for": ["on"], "call on": ["upon"], "look through": ["over"], "put emphasis on": ["stress"], "be scared of": ["by"], "be confident of": ["about"], "be certain of": ["about"], "be independent of": ["from"], "be anxious about": ["over"], "be excited about": ["at", "over"], "be concerned about": ["for", "over"], "be angry with": ["at"], "be pleased with": ["about"], "be disappointed with": ["at", "by", "in"], "be bored with": ["by", "of"], "be impressed by": ["with"], "be shocked by": ["at"], "be amazed at": ["by"], "be surprised at": ["by"], "be disappointed in": ["with", "by"], "be popular with": ["among"], "be friendly to": ["towards", "toward"], "be close to": ["with"], "be sorry for": ["about"], "be dependent on": ["upon"], "be involved in": ["with"], "be successful in": ["at"], "be skilled at": ["in"], "be weak in": ["at"], "be free from": ["of"], "count on": ["upon"], "fill in": ["out"], "give out": ["away"], "look around": ["round"], "set aside": ["apart"], "set off for": ["out"], "speak up for": ["out"], "throw away": ["out"], "work on": ["at"], "make a decision": ["take", "reach"], "make a good impression": ["leave"], "make an announcement": ["issue"], "make a suggestion": ["offer", "give"], "make a speech": ["give", "deliver"], "make a list": ["write"], "make a profit": ["earn", "turn"], "make a living": ["earn", "get"], "make a plan": ["develop", "create"], "make room for new members": ["leave"], "take notes": ["make", "write"], "take a break": ["have"], "take a deep breath": ["draw"], "take photos": ["shoot"], "take responsibility": ["accept", "assume"], "take a risk": ["run"], "take control": ["assume", "gain", "get"], "take a seat": ["have"], "take a look": ["have"], "take a walk": ["have"], "take time to relax": ["find", "make"], "take the test": ["sit", "do"], "do my best": ["try"], "do research": ["conduct"], "do volunteer work": ["perform"], "do exercise": ["take"], "give a talk": ["deliver", "do"], "give an example": ["provide"], "give a presentation": ["deliver", "do", "make"], "give an explanation": ["offer", "provide"], "give a clear answer": ["provide"], "give advice": ["offer", "provide"], "keep calm": ["stay", "remain"], "keep quiet": ["stay", "remain"], "keep a diary": ["write", "maintain"], "keep a record": ["make", "maintain"], "keep a balance": ["maintain", "strike"], "hold a meeting": ["have", "organize"], "hold an exhibition": ["host", "stage", "organize"], "hold a different view": ["have", "take"], "break a record": ["beat"], "set a deadline": ["fix"], "meet the deadline": ["hit"], "meet the requirements": ["satisfy"], "meet their needs": ["satisfy"], "draw a comparison": ["make"], "draw attention to the problem": ["bring", "call"], "raise a question": ["ask", "pose"], "raise funds": ["collect"], "raise money": ["collect"], "gain experience": ["obtain", "get", "acquire"], "gain confidence": ["build"], "build trust": ["earn", "gain", "establish"], "face a challenge": ["meet"], "win a medal": ["earn", "get"], "solve the problem": ["resolve"], "conduct an experiment": ["do", "perform", "run"], "conduct a survey": ["do", "run"], "reach a conclusion": ["draw"], "share ideas": ["exchange"], "develop a habit": ["form", "build"], "form good habits": ["develop", "build"], "offer help": ["give", "provide"], "follow instructions": ["obey"], "save energy": ["conserve"], "provide support": ["offer", "give"], "express thanks": ["give"], "earn respect": ["gain", "win"], "tell the truth": ["speak"], "ask a question": ["raise", "pose"], "pay a compliment": ["give"], "seek help": ["get"], "spread the word": ["pass"], "follow a routine": ["keep", "maintain"], "a solution to": ["for"], "an attitude towards": ["toward", "to"], "a threat to": ["against"], "a contribution to": ["towards", "toward"], "a guide to": ["for"], "a witness to": ["of"], "an impact on": ["upon"], "an influence on": ["upon"], "a ban on": ["against"], "in contrast to": ["with"], "as if": ["though"], "even if": ["though"], "even though": ["if"], "not … until": ["till"], "hardly … when": ["before"], "have no choice but to": ["except"], "be based on": ["upon"], "be connected with": ["to"], "be covered with": ["in", "by"], "be surrounded by": ["with"], "be known to sb.": ["by"], "by contrast": ["in"], "in comparison": ["by"], "worse still": ["yet"], "over the years": ["through"], "on arrival": ["upon"], "how often": ["frequently"], "what kind of": ["type", "sort"], "would you like to": ["care"], "do you know if": ["whether"], "I wonder whether": ["if"], "what do you think of": ["about"], "how do you like": ["find"], "may I speak to": ["talk"], "which … do you prefer": ["like", "favor"], "be delighted to": ["happy", "glad", "pleased"], "be honored to": ["honoured"], "congratulate sb. on": ["upon"], "offer sb. sth.": ["give"], "inform sb. of sth.": ["about"], "be of great help": ["value", "use"], "be of great importance": ["value", "significance"], "on hearing the news": ["upon"], "wrap one's arms around sb.": ["round"], "wipe away tears": ["off"], "be shaking with fear": ["from"], "be overcome with joy": ["by"], "turn around": ["round"], "run away": ["off"], "head for": ["to", "toward", "towards"], "on sale": ["for"], "show sb. around": ["round"], "protect … from": ["against"], "go on a trip": ["for"], "set out for": ["off"], "take shelter from": ["against"], "replace … with": ["by"], "compare … with": ["to"], "compare … to": ["with"], "link … to": ["with"], "be linked to": ["with"], "win the game": ["take"], "take charge": ["assume"], "make a choice": ["have"], "keep an eye on the exits": ["have"], "come up to": ["over"], "take action": ["initiate"], "change trains": ["lines"]}
const categories = [], bank = []
for(const line of bankText.trim().split('\n')){
  if(line.startsWith('#')) { categories.push(line.slice(1)); continue }
  const [pattern, meaning, wrong, hint, a, m, b, n] = line.split('|')
  const phrase=pattern.replace(/[\[\]]/g,''), answer=answerForms[phrase]||pattern.match(/\[(\w+)\]/)[1]
  bank.push({id:phrase,phrase,pattern,answer,meaning,hint:hint.trim(),wrong:wrong.split(' '),examples:[[a,m],[b,n]],group:categories.length-1})
}
