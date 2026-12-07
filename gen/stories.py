# -*- coding: utf-8 -*-
import json

STORIES = [
 dict(id='st-a1-1', level='a1', cover='🌅', min=2, title='A Day at the Market',
   titleAr='يوم في السوق',
   lines=[
     ('Sara goes to the market with her mother.', 'سارة بتروح السوق مع مامتها.'),
     ('The market is near their house.', 'السوق قريب من بيتهم.'),
     ('They buy bread, cheese and two kilos of tomatoes.', 'بيشتروا عيش وجبنة وكيلو طماطم.'),
     ('Sara sees a small cat under the table.', 'سارة شافت قطة صغيرة تحت الترابيزة.'),
     ('The cat is hungry and it is cold.', 'القطة جعانة والدنيا برد.'),
     ('Sara gives the cat some bread.', 'سارة إدت القطة شوية عيش.'),
     ('The cat follows her home.', 'القطة مشيت وراها للبيت.'),
     ('Now the cat is part of the family.', 'دلوقتي القطة بقت فرد من العيلة.')],
   qs=[dict(q='Where does Sara go?', options=['To school', 'To the market', 'To the park'], answer=1),
       dict(q='What does Sara give the cat?', options=['Water', 'Milk', 'Bread'], answer=2)]),

 dict(id='st-a1-2', level='a1', cover='☕', min=2, title='My First English Class',
   titleAr='أول درس إنجليزي',
   lines=[
     ('Omar is thirty years old.', 'عمر عنده تلاتين سنة.'),
     ('He works in a small shop in Cairo.', 'بيشتغل في محل صغير في القاهرة.'),
     ('Today he starts an English class.', 'النهاردة بيبدأ درس إنجليزي.'),
     ('He is a little nervous.', 'هو متوتر شوية.'),
     ('The teacher says: "Hello, my name is Nour."', 'المدرسة بتقول: "أهلاً، اسمي نور."'),
     ('Omar answers: "Hello, I am Omar. I am from Egypt."', 'عمر بيقول: "أهلاً، أنا عمر. أنا من مصر."'),
     ('The class is easy and fun.', 'الدرس سهل وممتع.'),
     ('Omar goes home happy.', 'عمر رجع البيت مبسوط.')],
   qs=[dict(q='How old is Omar?', options=['Twenty', 'Thirty', 'Forty'], answer=1),
       dict(q='How does Omar feel at the end?', options=['Happy', 'Angry', 'Tired'], answer=0)]),

 dict(id='st-a2-1', level='a2', cover='🚌', min=3, title='The Bus Was Late',
   titleAr='الأتوبيس اتأخر',
   lines=[
     ('Yesterday Mona had an interview at ten in the morning.', 'امبارح منى كان عندها مقابلة الساعة عشرة الصبح.'),
     ('She left home at eight, but the bus was very late.', 'خرجت من البيت الساعة تمانية، بس الأتوبيس اتأخر أوي.'),
     ('She waited twenty minutes at the station.', 'استنت عشرين دقيقة في المحطة.'),
     ('When the bus arrived, the street was full of cars.', 'لما الأتوبيس وصل، الشارع كان مليان عربيات.'),
     ('Mona arrived at nine fifty.', 'منى وصلت تسعة وخمسين.'),
     ('She was tired, but she was not late.', 'كانت تعبانة، بس مكانتش متأخرة.'),
     ('The manager liked her answers.', 'المدير عجبه إجاباتها.'),
     ('Next week she will start her new job.', 'الأسبوع الجاي هتبدأ شغلها الجديد.')],
   qs=[dict(q='Why was Mona worried?', options=['She lost her phone', 'The bus was late', 'She forgot the address'], answer=1),
       dict(q='What happened at the end?', options=['She got the job', 'She missed the interview', 'She went home'], answer=0)]),

 dict(id='st-a2-2', level='a2', cover='🎬', min=3, title='The Video That Went Wrong',
   titleAr='الفيديو اللي مشي غلط',
   lines=[
     ('Karim wanted to make a short video about his city.', 'كريم كان عايز يعمل فيديو قصير عن مدينته.'),
     ('He took his camera and went to the river at sunset.', 'خد الكاميرا وراح على النيل وقت الغروب.'),
     ('The light was beautiful, so he started filming.', 'النور كان جميل، فبدأ يصوّر.'),
     ('After ten minutes, the battery died.', 'بعد عشر دقايق، البطارية خلصت.'),
     ('He did not have a second battery with him.', 'مكانش معاه بطارية تانية.'),
     ('So he used his phone and filmed the same scene again.', 'فاستخدم موبايله وصوّر نفس المشهد تاني.'),
     ('The phone video was smaller, but the colours were warm.', 'فيديو الموبايل كان أصغر، بس الألوان كانت دافية.'),
     ('He posted it that night and many people liked it.', 'نشره بالليل وناس كتير عملت لايك.')],
   qs=[dict(q='What went wrong while filming?', options=['It rained', 'The battery died', 'The camera broke'], answer=1),
       dict(q='What did Karim do next?', options=['He went home', 'He bought a camera', 'He filmed with his phone'], answer=2)]),

 dict(id='st-b1-1', level='b1', cover='🏙️', min=4, title='A City That Changed',
   titleAr='مدينة اتغيرت',
   lines=[
     ('When Hala was a child, her street was quiet and empty after eight.', 'لما هالة كانت صغيرة، شارعها كان هادي وفاضي بعد التمانية.'),
     ('There was one small bakery and a shop that sold paper.', 'كان فيه فرن صغير ومحل بيبيع ورق.'),
     ('Today the same street is full of lights and coffee shops.', 'النهاردة نفس الشارع مليان نور وكافيهات.'),
     ('Although it is busier, Hala still likes it.', 'رغم إنه زحم أكتر، هالة لسه بتحبه.'),
     ('She has lived in the same flat for twenty years.', 'عايشة في نفس الشقة عشرين سنة.'),
     ('However, she misses the old bakery.', 'بس هي وحشها الفرن القديم.'),
     ('Last month a new bakery opened on the corner.', 'الشهر اللي فات اتفتح فرن جديد على الناصية.'),
     ('It is not the same, but the bread smells like her childhood.', 'مش نفسه، بس ريحة العيش زي طفولتها.')],
   qs=[dict(q='What does Hala miss?', options=['The old bakery', 'Her old flat', 'The quiet nights'], answer=0),
       dict(q='What happened last month?', options=['She moved house', 'A new bakery opened', 'The street closed'], answer=1)]),

 dict(id='st-b1-2', level='b1', cover='💼', min=4, title='The Email I Should Not Have Sent',
   titleAr='الإيميل اللي كان لازم مبعتهوش',
   lines=[
     ('Youssef works for a small company that makes videos for schools.', 'يوسف بيشتغل في شركة صغيرة بتعمل فيديوهات للمدارس.'),
     ('On Monday he was very tired, and he answered a client too quickly.', 'يوم الاتنين كان تعبان أوي، ورد على عميل بسرعة زيادة.'),
     ('He wrote that the price was "not possible", without explaining why.', 'كتب إن السعر "مش ممكن"، من غير ما يشرح ليه.'),
     ('The client did not reply for two days.', 'العميل مردش لمدة يومين.'),
     ('Youssef was afraid he had lost the work.', 'يوسف كان خايف يكون ضيّع الشغل.'),
     ('On Thursday he called the client and apologised politely.', 'يوم الخميس اتصل بالعميل واعتذر بذوق.'),
     ('He explained the cost of filming and offered two options.', 'شرح تكلفة التصوير وقدّم اختيارين.'),
     ('The client accepted the smaller option, and they are still working together.', 'العميل قبل الاختيار الأصغر، وهما لسه بيشتغلوا مع بعض.')],
   qs=[dict(q='Why did the client stop replying?', options=['The email was unclear and harsh', 'The price was too low', 'He was on holiday'], answer=0),
       dict(q='How did Youssef fix it?', options=['He sent another email', 'He called and offered options', 'He lowered the price to zero'], answer=1)]),
]

for _s in STORIES:
    _s['lines'] = [{'en': _a, 'ar': _b} for (_a, _b) in _s['lines']]

js = "/* graded stories */\nwindow.STORIES = " + json.dumps(STORIES, ensure_ascii=False) + ";\n"
open('/home/sandbox/english/assets/data-stories.js', 'w').write(js)
print('stories', len(STORIES), 'lines', sum(len(s['lines']) for s in STORIES), 'qs', sum(len(s['qs']) for s in STORIES))
