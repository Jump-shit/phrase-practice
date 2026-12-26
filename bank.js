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
`
const categories = [], bank = []
for(const line of bankText.trim().split('\n')){
  if(line.startsWith('#')) { categories.push(line.slice(1)); continue }
  const [pattern, meaning, wrong, hint, a, m, b, n] = line.split('|')
  const answer=pattern.match(/\[(\w+)\]/)[1], phrase=pattern.replace(/[\[\]]/g,'')
  bank.push({id:phrase,phrase,pattern,answer,meaning,hint:hint.trim(),wrong:wrong.split(' '),examples:[[a,m],[b,n]],group:categories.length-1})
}
