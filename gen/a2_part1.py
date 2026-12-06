# -*- coding: utf-8 -*-
UNITS = []

UNITS.append(dict(id='a2-u1', title='الماضي البسيط', icon='⏪', tip='كل حاجة حصلت وخلصت',
  lessons=[
   dict(id='a2-u1-l1', title='كلمات الزمن الماضي', sub='إمتى حصلت الحاجة؟',
     vocab=[('yesterday','امبارح','I saw him yesterday.','شُفته امبارح.'),
            ('last night','ليلة امبارح','She called me last night.','هي كلمتني ليلة امبارح.'),
            ('last week','الأسبوع اللي فات','We travelled last week.','سافرنا الأسبوع اللي فات.'),
            ('two days ago','من يومين','He arrived two days ago.','هو وصل من يومين.'),
            ('in 2020','في 2020','I started English in 2020.','بدأت إنجليزي في 2020.')],
     gram=('إزاي نحكي عن حاجة حصلت وخلصت',
       '<p>لو الحاجة حصلت وخلصت في الماضي، الفعل بياخد <b>ed</b> في آخره:</p>'
       '<ul><li><span class="en">work → worked</span> — اشتغلت</li>'
       '<li><span class="en">play → played</span> — لعبت</li>'
       '<li><span class="en">live → lived</span> — عشت</li></ul>'
       '<p>لو الفعل آخره حرف ساكن قبله حرف متحرك، بنضاعف الحرف: <span class="en">stop → stopped</span>.</p>'
       '<p>وبنحط كلمة زمن تقول إمتى: <span class="en">yesterday, last week, two days ago</span>.</p>'),
     dia=('مكالمة عن الويكند',
       [('A','Where were you yesterday?','كنت فين امبارح؟'),
        ('B','I visited my uncle. We watched a match.','زُرت عمي. اتفرجنا على ماتش.'),
        ('A','Nice! Did you enjoy it?','جميل! استمتعت؟'),
        ('B','Yes, I loved it.','أيوه، عجبني جداً.')]),
     choice=[('اختار: I ___ football yesterday.', ['play','played','playing'], 1),
             ('اختار: She ___ in Cairo last year.', ['live','lived','living'], 1)]),
   dict(id='a2-u1-l2', title='أفعال شاذة', sub='أفعال مش بتاخد ed',
     vocab=[('went','راح','I went home early.','رحت البيت بدري.'),
            ('saw','شاف','I saw a big dog.','شُفت كلب كبير.'),
            ('ate','أكل','We ate fish.','أكلنا سمك.'),
            ('had','كان عنده / أكل','I had a sandwich.','أكلت ساندويتش.'),
            ('took','خد','He took my pen.','هو خد القلم بتاعي.')],
     gram=('أشهر الأفعال الشاذة',
       '<p>في أفعال مش بتاخد <b>ed</b>، وبيتغير شكلها خالص. لازم تحفظها:</p>'
       '<ul><li><span class="en">go → went</span></li><li><span class="en">see → saw</span></li>'
       '<li><span class="en">eat → ate</span></li><li><span class="en">have → had</span></li>'
       '<li><span class="en">take → took</span></li></ul>'
       '<p>الجملة بتبقى زي ما هي: فاعل + الفعل الشاذ + الباقي.</p>'),
     dia=('حكاية يوم',
       [('A','What did you do last Friday?','عملت إيه الجمعة اللي فاتت؟'),
        ('B','I went to the beach with my friends.','رحت البحر مع أصحابي.'),
        ('A','Did you swim?','عومت؟'),
        ('B','Yes! Then we ate fish.','أيوه! وبعدين أكلنا سمك.')]),
     choice=[('اختار: We ___ to the beach last Friday.', ['go','went','gone'], 1),
             ('اختار: I ___ pizza last night.', ['eat','ate','eaten'], 1)]),
   dict(id='a2-u1-l3', title='النفي والسؤال في الماضي', sub="didn't و Did",
     vocab=[("didn't",'ما ...ش','I didn\'t sleep well.','مانمتش كويس.'),
            ('Did you...?','هل إنت ...؟','Did you call him?','كلمته؟'),
            ("wasn't",'ما كانش','He wasn\'t at home.','هو ما كانش في البيت.'),
            ("weren't",'ما كانوش','They weren\'t ready.','هما ما كانوش جاهزين.'),
            ('last time','آخر مرة','I met her last time.','قابلتها آخر مرة.')],
     gram=('إزاي تنفي وتسأل في الماضي',
       '<p>في النفي بنحط <b>didn\'t</b> والفعل يرجع للمصدر:</p>'
       '<p><span class="en">I didn\'t go.</span> — أنا ماروحتش.</p>'
       '<p>وفي السؤال بنبدأ بـ <b>Did</b>:</p>'
       '<p><span class="en">Did you see him?</span> — شُفته؟</p>'
       '<p>خلي بالك: بعد <span class="en">did / didn\'t</span> الفعل مابياخدش <span class="en">ed</span>.</p>'),
     dia=('سؤال عن يوم',
       [('A','Did you go to work yesterday?','رحت الشغل امبارح؟'),
        ('B','No, I didn\'t. I was sick.','لأ، ماروحتش. كنت تعبان.'),
        ('A','Did you see a doctor?','رحت لدكتور؟'),
        ('B','Yes, and I didn\'t eat much.','أيوه، وماكلتش كتير.')]),
     choice=[("اختار: I ___ go to school yesterday.", ["didn't","don't","not"], 0),
             ('اختار: ___ you see him last night?', ['Did','Do','Are'], 0)]),
   dict(id='a2-u1-l4', title='حوار: الويكند اللي فات', sub='كلام حقيقي عن الماضي',
     vocab=[('weekend','الويكند','How was your weekend?','الويكند كان عامل إيه؟'),
            ('visited','زُرت','I visited my family.','زُرت أهلي.'),
            ('stayed','قعدت','We stayed at home.','قعدنا في البيت.'),
            ('met','قابلت','I met an old friend.','قابلت صاحب قديم.'),
            ('enjoyed','استمتعت','I enjoyed the trip.','استمتعت بالرحلة.')],
     gram=('ترتيب الحكاية',
       '<p>لما تحكي عن الويكند، امشي بالترتيب ده:</p>'
       '<ul><li>ابدأ بالزمن: <span class="en">Last weekend...</span></li>'
       '<li>قول عملت إيه: <span class="en">I visited my family.</span></li>'
       '<li>قول رأيك: <span class="en">It was great!</span></li></ul>'),
     dia=('الويكند',
       [('A','How was your weekend?','الويكند كان عامل إيه؟'),
        ('B','It was great. I visited my family.','كان جميل. زُرت أهلي.'),
        ('A','What did you do there?','عملت إيه هناك؟'),
        ('B','We ate a lot and watched a film.','أكلنا كتير واتفرجنا على فيلم.')]),
     choice=[('اختار: ___ weekend was great.', ['Last','Yesterday','Ago'], 0),
             ('اختار: We ___ at home all day.', ['stay','stayed','staying'], 1)]),
  ]))

UNITS.append(dict(id='a2-u2', title='المستقبل', icon='⏭️', tip='خطط ووعود',
  lessons=[
   dict(id='a2-u2-l1', title='كلمات المستقبل', sub='بكرة واللي جاي',
     vocab=[('tomorrow','بكرة','I will call you tomorrow.','هكلمك بكرة.'),
            ('next week','الأسبوع الجاي','We travel next week.','نسافر الأسبوع الجاي.'),
            ('tonight','النهاردة بالليل','I am going to study tonight.','هذاكر النهاردة بالليل.'),
            ('soon','قريب','He will arrive soon.','هيوصل قريب.'),
            ('later','بعدين','I will do it later.','هعملها بعدين.')],
     gram=('كلمات بتقول إن الحاجة لسه جاية',
       '<p>الكلمات دي دايمًا مع المستقبل: <span class="en">tomorrow, tonight, next week, soon, later</span>.</p>'
       '<p>مش بنقول <span class="en">yesterday</span> مع المستقبل، ولا <span class="en">tomorrow</span> مع الماضي.</p>'),
     dia=('خطط بكرة',
       [('A','What are you doing tomorrow?','هتعمل إيه بكرة؟'),
        ('B','I am going to study English.','هذاكر إنجليزي.'),
        ('A','Nice. I will call you later.','جميل. هكلمك بعدين.'),
        ('B','Okay, see you soon.','تمام، أشوفك قريب.')]),
     choice=[('اختار: I will travel ___ week.', ['next','last','ago'], 0),
             ('اختار: She will come ___.', ['tomorrow','yesterday','last night'], 0)]),
   dict(id='a2-u2-l2', title='going to', sub='خطة محددة',
     vocab=[('going to','ناوي / هـ','I am going to travel.','أنا ناوي أسافر.'),
            ('plan','خطة','I have a plan.','عندي خطة.'),
            ('decide','يقرر','We decided to go.','قررنا نروح.'),
            ('ready','جاهز','I am ready to start.','أنا جاهز أبدأ.'),
            ('visit','يزور','We are going to visit them.','هنزورهم.')],
     gram=('الفعل going to',
       '<p>لو عندك خطة أو نية، بتقول:</p>'
       '<p><span class="en">I am going to + فعل</span></p>'
       '<ul><li><span class="en">I am going to study.</span> — هـ/ناوي أذاكر</li>'
       '<li><span class="en">She is going to visit us.</span></li>'
       '<li><span class="en">They are going to travel.</span></li></ul>'
       '<p>الفعل اللي بعدها دايمًا مصدر من غير <span class="en">to</span> تانية.</p>'),
     dia=('خطة السفر',
       [('A','What are you going to do next week?','هتعمل إيه الأسبوع الجاي؟'),
        ('B','I am going to visit my sister in Alex.','هنزور أختي في إسكندرية.'),
        ('A','Are you going to travel by train?','هتسافر بالقطر؟'),
        ('B','Yes, I am ready.','أيوه، أنا جاهز.')]),
     choice=[('اختار: I ___ going to study tonight.', ['am','is','are'], 0),
             ('اختار: They are going to ___ us tomorrow.', ['visiting','visit','visited'], 1)]),
   dict(id='a2-u2-l3', title='will', sub='قرار لحظي ووعد',
     vocab=[('will','هـ (وعد)','I will help you.','هساعدك.'),
            ("won't",'مش هـ','I won\'t be late.','مش هتأخر.'),
            ('promise','يوعد','I promise I will come.','أوعدك إني هجي.'),
            ('probably','على الأغلب','I will probably stay.','على الأغلب هقعد.'),
            ('maybe','يمكن','Maybe I will call.','يمكن أكلم.')],
     gram=('will + المصدر',
       '<p><b>will</b> بنستخدمها للوعد أو القرار اللي بتاخده في اللحظة:</p>'
       '<ul><li><span class="en">I will help you.</span> — هساعدك</li>'
       '<li><span class="en">It will rain.</span> — هتمطر</li></ul>'
       '<p>النفي: <span class="en">won\'t</span>. السؤال: <span class="en">Will you come?</span></p>'),
     dia=('وعد',
       [('A','Can you help me tomorrow?','تقدر تساعدني بكرة؟'),
        ('B','Sure, I will help you.','أكيد، هساعدك.'),
        ('A','Will you be free at five?','هتكون فاضي الساعة خمسة؟'),
        ('B','Maybe. I will call you.','يمكن. هكلمك.')]),
     choice=[('اختار: I ___ help you, I promise.', ['will','am','did'], 0),
             ('اختار: He ___ come today, he is busy.', ['will','won\'t','not'], 1)]),
   dict(id='a2-u2-l4', title='حوار: خطط الويكند', sub='اتكلم عن خططك',
     vocab=[('plans','خطط','What are your plans?','إيه خططك؟'),
            ('meet','يقابل','We will meet at six.','هنتقابل الساعة ستة.'),
            ('cinema','سينما','Let\'s go to the cinema.','يلا نروح السينما.'),
            ('free','فاضي','Are you free tomorrow?','إنت فاضي بكرة؟'),
            ('busy','مشغول','I am busy tonight.','أنا مشغول النهاردة بالليل.')],
     gram=('سؤال عن الخطط',
       '<p>عشان تسأل عن الخطة:</p>'
       '<ul><li><span class="en">What are you going to do?</span></li>'
       '<li><span class="en">Are you free tomorrow?</span></li>'
       '<li><span class="en">Do you want to come?</span></li></ul>'),
     dia=('دعوة',
       [('A','Are you free tomorrow?','إنت فاضي بكرة؟'),
        ('B','Yes, I am. What are your plans?','أيوه. إيه خططك؟'),
        ('A','We are going to the cinema. Do you want to come?','هنروح السينما. تحب تيجي؟'),
        ('B','I would love to.','أحب جداً.')]),
     choice=[('اختار: We will ___ at six.', ['met','meet','meeting'], 1),
             ('اختار: Are you ___ tomorrow?', ['free','freedom','freely'], 0)]),
  ]))

UNITS.append(dict(id='a2-u3', title='المقارنة والتفضيل', icon='⚖️', tip='مين أكبر ومين الأحسن',
  lessons=[
   dict(id='a2-u3-l1', title='صفات المقارنة', sub='big, small, fast...',
     vocab=[('big','كبير','Cairo is a big city.','القاهرة مدينة كبيرة.'),
            ('small','صغير','This room is small.','الأوضة دي صغيرة.'),
            ('fast','سريع','The train is fast.','القطر سريع.'),
            ('cheap','رخيص','This phone is cheap.','الموبايل ده رخيص.'),
            ('expensive','غالي','That car is expensive.','العربية دي غالية.')],
     gram=('الصفة بتوصف الاسم',
       '<p>الصفة بتيجي قبل الاسم أو بعد فعل الكينونة:</p>'
       '<ul><li><span class="en">a big house</span> — بيت كبير</li>'
       '<li><span class="en">The house is big.</span> — البيت كبير</li></ul>'),
     dia=('مقارنة بسيطة',
       [('A','Is your phone new?','موبايلك جديد؟'),
        ('B','Yes, but it is not expensive.','أيوه، بس مش غالي.'),
        ('A','My phone is old and slow.','موبايلي قديم وبطيء.'),
        ('B','Then buy a fast one.','يبقى هات واحد سريع.')]),
     choice=[('اختار: This car is very ___.', ['expensive','expensively','expense'], 0),
             ('اختار: I need a ___ bag.', ['small','smaller','smallest'], 0)]),
   dict(id='a2-u3-l2', title='er than / more than', sub='أكبر من',
     vocab=[('bigger','أكبر','Cairo is bigger than Giza.','القاهرة أكبر من الجيزة.'),
            ('faster','أسرع','The plane is faster than the bus.','الطيارة أسرع من الأتوبيس.'),
            ('more expensive','أغلى','This one is more expensive.','ده أغلى.'),
            ('than','من (في المقارنة)','She is taller than me.','هي أطول مني.'),
            ('better','أحسن','This app is better.','التطبيق ده أحسن.')],
     gram=('إزاي تقارن بين حاجتين',
       '<p>الصفة القصيرة بتاخد <b>er</b> + <b>than</b>:</p>'
       '<p><span class="en">fast → faster than</span> — أسرع من</p>'
       '<p>الصفة الطويلة بنحط قبلها <b>more</b>:</p>'
       '<p><span class="en">expensive → more expensive than</span></p>'
       '<p>وشوية صفات شاذة: <span class="en">good → better</span>، <span class="en">bad → worse</span>.</p>'),
     dia=('مين أسرع',
       [('A','Is the train faster than the bus?','القطر أسرع من الأتوبيس؟'),
        ('B','Yes, and it is cheaper too.','أيوه، وأرخص كمان.'),
        ('A','But the bus is more comfortable.','بس الأتوبيس أريح.'),
        ('B','I agree with you.','أنا معاك.')]),
     choice=[('اختار: Cairo is ___ than Giza.', ['big','bigger','biggest'], 1),
             ('اختار: This phone is ___ expensive than that one.', ['more','most','much'], 0)]),
   dict(id='a2-u3-l3', title='the best / the most', sub='الأحسن في الكل',
     vocab=[('the best','الأحسن','This is the best restaurant.','ده أحسن مطعم.'),
            ('the biggest','الأكبر','It is the biggest city.','دي أكبر مدينة.'),
            ('the most beautiful','الأجمل','That is the most beautiful place.','ده أجمل مكان.'),
            ('the worst','الأسوأ','It was the worst day.','كان أسوأ يوم.'),
            ('of all','من بين الكل','He is the fastest of all.','هو الأسرع من بين الكل.')],
     gram=('التفضيل',
       '<p>لو بتقارن واحد بكل الباقي:</p>'
       '<ul><li>صفة قصيرة: <span class="en">the + est</span> → <span class="en">the biggest</span></li>'
       '<li>صفة طويلة: <span class="en">the most + صفة</span> → <span class="en">the most beautiful</span></li></ul>'
       '<p>شاذة: <span class="en">good → the best</span>، <span class="en">bad → the worst</span>.</p>'),
     dia=('أحسن مطعم',
       [('A','What is the best restaurant here?','إيه أحسن مطعم هنا؟'),
        ('B','Fish House. It is the most famous one.','بيت السمك. هو الأشهر.'),
        ('A','Is it expensive?','غالي؟'),
        ('B','It is the most expensive, but the best.','هو الأغلى، بس الأحسن.')]),
     choice=[('اختار: She is the ___ student in class.', ['good','better','best'], 2),
             ('اختار: It is the ___ beautiful city.', ['more','most','much'], 1)]),
   dict(id='a2-u3-l4', title='حوار: مقارنة بين مدينتين', sub='القاهرة وإسكندرية',
     vocab=[('city','مدينة','Alexandria is a nice city.','إسكندرية مدينة جميلة.'),
            ('quiet','هادي','The village is quiet.','القرية هادية.'),
            ('crowded','زحمة','Cairo is crowded.','القاهرة زحمة.'),
            ('weather','الجو','The weather is nice today.','الجو حلو النهاردة.'),
            ('cleaner','أنضف','Alex is cleaner than Cairo.','إسكندرية أنضف من القاهرة.')],
     gram=('مقارنة كاملة',
       '<p>لما تقارن مدينتين، استخدم صفة + <span class="en">than</span>:</p>'
       '<p><span class="en">Alexandria is quieter than Cairo.</span></p>'
       '<p>و<strong>أكتر</strong> حاجة: <span class="en">the most</span>.</p>'),
     dia=('مدينتين',
       [('A','Which city do you like more?','بتحب أنهي مدينة أكتر؟'),
        ('B','Alexandria. It is quieter than Cairo.','إسكندرية. هي أهدى من القاهرة.'),
        ('A','But Cairo has more jobs.','بس القاهرة فيها شغل أكتر.'),
        ('B','True, but the weather is better in Alex.','صح، بس الجو في إسكندرية أحسن.')]),
     choice=[('اختار: Alexandria is ___ than Cairo.', ['quiet','quieter','quietest'], 1),
             ('اختار: Cairo is more ___ than my village.', ['crowd','crowded','crowding'], 1)]),
  ]))

UNITS.append(dict(id='a2-u4', title='الأكل والمطعم', icon='🍽️', tip='اطلب أكل بالإنجليزي',
  lessons=[
   dict(id='a2-u4-l1', title='كلمات المطعم', sub='menu و bill',
     vocab=[('menu','قائمة الأكل','Can I see the menu?','ممكن أشوف المنيو؟'),
            ('order','يطلب','I want to order now.','عايز أطلب دلوقتي.'),
            ('bill','الحساب','Can I have the bill?','ممكن الحساب؟'),
            ('waiter','الجرسون','The waiter is friendly.','الجرسون ودود.'),
            ('dessert','حلو بعد الأكل','Do you want dessert?','عايز حلو؟')],
     gram=('كلمات أساسية في المطعم',
       '<p>دي الكلمات اللي هتحتاجها أول ما تدخل:</p>'
       '<ul><li><span class="en">a table for two</span> — طربيزة لاتنين</li>'
       '<li><span class="en">the menu</span> — المنيو</li>'
       '<li><span class="en">the bill</span> — الحساب</li></ul>'),
     dia=('دخول المطعم',
       [('A','Good evening. A table for two, please.','مساء الخير. طربيزة لاتنين لو سمحت.'),
        ('B','Sure. Here is the menu.','أكيد. اتفضل المنيو.'),
        ('A','Thank you. We want to order.','شكراً. عايزين نطلب.'),
        ('B','I am ready when you are.','أنا جاهز لما تحب.')]),
     choice=[('اختار: Can I have the ___, please?', ['bill','table','waiter'], 0),
             ('اختار: The ___ brought our food.', ['menu','waiter','dessert'], 1)]),
   dict(id='a2-u4-l2', title='الطلب بأدب', sub="I'd like / Can I have",
     vocab=[("I'd like",'عايز (بأدب)','I\'d like a coffee.','عايز قهوة.'),
            ('Can I have','ممكن آخد','Can I have some water?','ممكن شوية مياه؟'),
            ('please','لو سمحت','A tea, please.','شاي لو سمحت.'),
            ('for me','ليّا','Fish for me, please.','سمك ليّا لو سمحت.'),
            ('anything else','حاجة تانية','Anything else?','حاجة تانية؟')],
     gram=('الطلب بأدب',
       '<p><b>I\'d like</b> = I would like، ودي أأدب من <span class="en">I want</span>:</p>'
       '<ul><li><span class="en">I\'d like a chicken sandwich.</span></li>'
       '<li><span class="en">Can I have the bill, please?</span></li></ul>'
       '<p>دايمًا زوّد <span class="en">please</span> في الآخر.</p>'),
     dia=('الطلب',
       [('A','Are you ready to order?','جاهز تطلب؟'),
        ('B','Yes. I\'d like a chicken sandwich, please.','أيوه. عايز ساندويتش فراخ لو سمحت.'),
        ('A','Anything else?','حاجة تانية؟'),
        ('B','Can I have some water, please?','ممكن شوية مياه لو سمحت؟')]),
     choice=[("اختار: I ___ like a coffee, please.", ["'d","'m","'ve"], 0),
             ('اختار: ___ I have the bill?', ['Can','Do','Am'], 0)]),
   dict(id='a2-u4-l3', title='some و any', sub='شوية وحاجة',
     vocab=[('some','شوية (في الإيجاب)','I need some bread.','محتاج شوية عيش.'),
            ('any','أي / شوية (في النفي والسؤال)','Do you have any tea?','عندك شاي؟'),
            ('much','كتير (لما مش بنعد)','I don\'t have much time.','معايا وقت قليل.'),
            ('many','كتير (لما بنعد)','How many eggs?','كام بيضة؟'),
            ('a lot of','كتير','There is a lot of food.','في أكل كتير.')],
     gram=('some و any',
       '<p><b>some</b> في الجملة الموجبة، و<b>any</b> في النفي والسؤال:</p>'
       '<ul><li><span class="en">I have some money.</span></li>'
       '<li><span class="en">I don\'t have any money.</span></li>'
       '<li><span class="en">Do you have any milk?</span></li></ul>'
       '<p>وبنعدّ: <span class="en">many</span> للحاجات اللي بنعدها، و<span class="en">much</span> لغير المعدود.</p>'),
     dia=('في السوبر ماركت',
       [('A','Do we have any milk?','عندنا لبن؟'),
        ('B','No, we don\'t. We need some milk and some bread.','لأ. محتاجين لبن وعيش.'),
        ('A','How many eggs do we need?','محتاجين كام بيضة؟'),
        ('B','Six, please.','ستة لو سمحت.')]),
     choice=[('اختار: Do you have ___ sugar?', ['some','any','much'], 1),
             ('اختار: How ___ eggs do you need?', ['much','many','any'], 1)]),
   dict(id='a2-u4-l4', title='حوار في المطعم', sub='من الدخول للحساب',
     vocab=[('delicious','لذيذ','The food is delicious.','الأكل لذيذ.'),
            ('starter','مقبلات','I\'ll take a starter.','هاخد مقبلات.'),
            ('main course','الطبق الرئيسي','The main course is fish.','الطبق الرئيسي سمك.'),
            ('water','مياه','A bottle of water, please.','إزازة مياه لو سمحت.'),
            ('enjoy','يستمتع','Enjoy your meal!','بالهنا والشفا!')],
     gram=('ترتيب الوجبة',
       '<p><span class="en">starter</span> ← <span class="en">main course</span> ← <span class="en">dessert</span>.</p>'
       '<p>وبعد الأكل: <span class="en">Can I have the bill, please?</span></p>'),
     dia=('وجبة كاملة',
       [('A','Are you ready to order?','جاهز تطلب؟'),
        ('B','Yes. Soup for the starter, and fish for the main course.','أيوه. شوربة مقبلات، وسمك طبق رئيسي.'),
        ('A','Would you like something to drink?','تحب تشرب حاجة؟'),
        ('B','A bottle of water, please.','إزازة مياه لو شامحت.')]),
     choice=[('اختار: The food is very ___.', ['delicious','deliciously','delight'], 0),
             ('اختار: Fish is the ___ course.', ['starter','main','dessert'], 1)]),
  ]))
