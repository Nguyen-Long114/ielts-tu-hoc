// Cách ghi bài giảng: "# " tiêu đề, "> câu Anh = nghĩa" ví dụ, "! " lỗi hay gặp, *chữ* in đậm.
// Cách ghi câu hỏi: [câu hỏi, đáp án, giải thích]. Đáp án là mảng (phần tử đầu luôn đúng, web tự trộn),
// "=a|b" (điền từ, chấp nhận a hoặc b), hoặc "T"/"F"/"N" (True/False/Not Given).
export default [
{
  g: { t: 'Câu tiếng Anh và động từ to be', h: `
Mỗi câu tiếng Anh cần *chủ ngữ* (ai, cái gì) và *động từ*. Tiếng Việt nói "Tôi mệt" là đủ. Tiếng Anh phải có thêm "am": *I am tired*.
# Chia to be ở hiện tại
I đi với *am*. He, she, it và một người hoặc một vật đi với *is*. You, we, they và số nhiều đi với *are*.
> I am a student. = Tôi là học sinh.
> My mother is kind. = Mẹ tôi tốt bụng.
> They are at home. = Họ đang ở nhà.
# Khi nào dùng to be?
Dùng trước *danh từ* (là ai, là gì), *tính từ* (như thế nào) và *nơi chốn* (ở đâu).
# Phủ định và câu hỏi
Phủ định: thêm *not* sau to be. Câu hỏi: đưa to be lên đầu.
> She is not busy. = Cô ấy không bận.
> Are you ready? = Bạn sẵn sàng chưa?
! Sai: She beautiful. Đúng: She *is* beautiful. Tính từ không tự làm động từ được.
! Sai: I am go to school. Đúng: I *go* to school. Đã có động từ thường ở dạng gốc thì không thêm to be.`,
  q: [
    ['My brothers ___ tall.', ['are', 'is', 'am'], '"My brothers" là số nhiều (có s) nên đi với are.'],
    ['Câu nào đúng?', ['She is hungry.', 'She hungry.', 'She are hungry.'], 'Hungry là tính từ nên cần to be. She đi với is.'],
    ['I ___ from Vietnam. (điền to be)', '=am', 'I luôn đi với am.'],
    ['Chọn câu hỏi đúng:', ['Is he a teacher?', 'He is teacher?', 'Are he a teacher?'], 'Đưa is lên trước chủ ngữ he.'],
    ['Câu nào sai?', ['I am like music.', 'I like music.', 'I am happy.'], 'Like đã là động từ chính, không thêm am.'],
  ] },
  v: { t: 'Con người và gia đình', w: `
parent|bố hoặc mẹ|My parents live in Hue.
relative|họ hàng|Many relatives visit us at Tet.
sibling|anh chị em ruột|I have two siblings.
neighbour|hàng xóm|Our neighbour is very friendly.
adult|người lớn|Tickets for adults cost more.
friendly|thân thiện|The people here are friendly.
polite|lịch sự|He is always polite to customers.
shy|nhút nhát|I was a shy child.
grow up|lớn lên|I grew up in a small village.
get on with|hòa hợp với|I get on with my sister.` },
  s: { k: 'R', t: 'My family', tip: 'Đọc câu hỏi trước, gạch chân từ quan trọng, rồi mới tìm trong bài. Không cần dịch từng chữ.', p: `
My name is Linh. I am nineteen years old and I am a student. I live in Da Nang with my parents and my younger brother, Nam. My father is a bus driver and my mother is a nurse. She often works at night, so my father cooks dinner.

Nam is twelve. He is shy at school, but he is very funny at home. On Sundays, we visit our grandmother. Her house is near the sea.`,
  q: [
    ['What is Linh\'s mother\'s job?', ['a nurse', 'a bus driver', 'a student'], 'Câu trong bài: "my mother is a nurse".'],
    ['Why does the father cook dinner?', ['The mother often works at night.', 'He is a cook.', 'He does not work.'], 'Từ "so" (vì vậy) nối nguyên nhân với kết quả: mẹ làm đêm, vì vậy bố nấu.'],
    ['How old is Nam? (viết bằng chữ, 1 từ)', '=twelve|12', '"Nam is twelve."'],
    ['Nam is quiet and shy at home.', 'F', 'Nam nhút nhát ở trường, còn ở nhà thì rất vui tính. Thông tin trái ngược nên là False.'],
    ['Their grandmother lives near the sea.', 'T', '"Her house is near the sea."'],
  ] },
},
{
  g: { t: 'Hiện tại đơn: thói quen và sự thật', h: `
Dùng hiện tại đơn cho việc *lặp lại* và *sự thật*.
> I drink coffee every morning. = Sáng nào tôi cũng uống cà phê.
> Water boils at 100 degrees. = Nước sôi ở 100 độ.
# Quy tắc chữ s
I, you, we, they: giữ nguyên động từ. He, she, it: *thêm s hoặc es*.
> She works in a bank. = Cô ấy làm ở ngân hàng.
Thêm *es* sau o, s, x, ch, sh: goes, watches. Phụ âm + y đổi thành *ies*: study, studies. Đặc biệt: have đổi thành *has*.
# Từ chỉ mức độ thường xuyên
always (luôn), usually (thường), sometimes (thỉnh thoảng), never (không bao giờ). Đặt *trước động từ thường* nhưng *sau to be*.
> He usually walks to work. = Anh ấy thường đi bộ đi làm.
> He is always late. = Anh ấy luôn đến muộn.
! Sai: My sister live here. Đúng: My sister *lives* here. My sister bằng she.`,
  q: [
    ['My father ___ TV every evening.', ['watches', 'watch', 'watchs'], 'My father bằng he, và watch tận cùng ch nên thêm es.'],
    ['She (study) ___ English at night.', '=studies', 'Phụ âm d + y đổi thành ies.'],
    ['We ___ lunch at noon.', ['have', 'has', 'haves'], 'We giữ nguyên have.'],
    ['Câu nào đúng?', ['He is never angry.', 'He never is angry.', 'He never angry.'], 'Never đứng sau to be.'],
    ['Nam (go) ___ to school by bike.', '=goes', 'Nam bằng he, go thêm es.'],
  ] },
  v: { t: 'Sinh hoạt hằng ngày', w: `
wake up|thức dậy|I wake up at six.
have breakfast|ăn sáng|We have breakfast together.
commute|đi lại từ nhà đến chỗ làm|I commute by bus.
housework|việc nhà|Everyone shares the housework.
relax|thư giãn|I relax after dinner.
spare time|thời gian rảnh|I read in my spare time.
habit|thói quen|Reading is a good habit.
rarely|hiếm khi|She rarely eats meat.
busy|bận rộn|Monday is a busy day.
go to bed|đi ngủ|I go to bed at eleven.` },
  s: { k: 'L', t: 'Joining a gym', tip: 'Listening Part 1 thường hỏi tên, số, ngày giờ. Đọc trước câu hỏi và đoán loại từ cần điền.', s: [
    ['A', 'Good morning, City Gym. How can I help you?'],
    ['B', 'Hello. I want to join the gym, please.'],
    ['A', 'Of course. What is your name?'],
    ['B', 'It is Anna Brown. Brown is B, R, O, W, N.'],
    ['A', 'Thank you. And your phone number?'],
    ['B', 'It is 0 7 5, 4 2 8.'],
    ['A', 'When do you want to come?'],
    ['B', 'I work on weekdays, so I can only come on Saturdays.'],
    ['A', 'That is fine. We open at seven thirty on Saturdays. It costs twenty pounds a month.'],
    ['B', 'Great. Do I need to bring anything?'],
    ['A', 'Just bring a towel. We have water here.'],
  ], q: [
    ['Family name: ___', '=brown', 'Người nói đánh vần B-R-O-W-N.'],
    ['Phone number: ___', '=075428|075 428', 'Viết số liền nhau: 075428.'],
    ['Anna can come on ___.', ['Saturdays', 'weekdays', 'Sundays'], 'Weekdays có được nhắc đến nhưng là bẫy: ngày đó cô ấy đi làm.'],
    ['Price per month: £___', '=20|twenty', '"It costs twenty pounds a month."'],
    ['Anna needs to bring a ___.', '=towel', '"Just bring a towel." Nước thì phòng tập có sẵn.'],
  ] },
},
{
  g: { t: 'Phủ định và câu hỏi với do, does', h: `
Động từ thường cần trợ động từ *do* hoặc *does* để tạo câu phủ định và câu hỏi.
# Phủ định
I, you, we, they + *do not* (don't) + động từ gốc. He, she, it + *does not* (doesn't) + động từ gốc.
> I don't eat meat. = Tôi không ăn thịt.
> She doesn't drive. = Cô ấy không lái xe.
# Câu hỏi
(Từ để hỏi) + *do hoặc does* + chủ ngữ + động từ gốc?
> Do you like tea? = Bạn có thích trà không?
> Where does he live? = Anh ấy sống ở đâu?
# Từ để hỏi
what (gì), where (ở đâu), when (khi nào), who (ai), why (tại sao), how (như thế nào), how often (bao lâu một lần).
! Sai: She doesn't likes tea. Đúng: She doesn't *like* tea. Does đã mang chữ s rồi.
! Sai: Do you are tired? Đúng: *Are* you tired? To be tự đảo lên đầu, không cần do.`,
  q: [
    ['He ___ like coffee.', ["doesn't", "don't", "isn't"], 'He đi với doesn\'t, và like là động từ thường.'],
    ['Where ___ your parents live?', ['do', 'does', 'are'], 'Your parents là số nhiều.'],
    ['Câu nào đúng?', ['Does she work here?', 'Does she works here?', 'Is she work here?'], 'Sau does dùng động từ gốc.'],
    ['Why ___ you late today?', ['are', 'do', 'does'], 'Late là tính từ nên dùng to be.'],
    ['Đổi sang phủ định: "They play football." They ___ play football.', "=don't|do not", 'They đi với do not.'],
  ] },
  v: { t: 'Nhà ở', w: `
flat|căn hộ|I live in a small flat.
rent|thuê; tiền thuê nhà|We rent a house near the station.
furniture|đồ nội thất (không đếm được)|The furniture is old.
kitchen|nhà bếp|The kitchen is bright.
upstairs|trên lầu|My bedroom is upstairs.
comfortable|thoải mái|This chair is comfortable.
spacious|rộng rãi|The living room is spacious.
quiet|yên tĩnh|It is a quiet street.
hometown|quê hương|My hometown is Vinh.
move to|chuyển đến|We moved to Hanoi last year.` },
  s: { k: 'S', t: 'Speaking Part 1: Nhà và quê', min: 40, task: `Answer these questions. Give 2-3 sentences for each.
1. Where do you live now?
2. What do you like about your home?
3. Where is your hometown?
4. Is your hometown a good place for young people?`,
  tip: `
Công thức trả lời Part 1: *trả lời thẳng + lý do + ví dụ*. Đừng trả lời một từ rồi dừng.
> I live in a flat in Hanoi. = Trả lời thẳng.
> I like it because it is quiet. = Thêm lý do với because.
> For example, I can study at night. = Thêm ví dụ.`,
  sample: `I live in a small flat in Hanoi with my family. It is on the fifth floor.

I like my home because it is quiet and comfortable. For example, I can study at night and nobody makes noise.

My hometown is Vinh. It is a city in the centre of Vietnam.

I think it is good for young people because it has a big university. However, there are not many jobs, so some people move to Hanoi.` },
},
{
  g: { t: 'Danh từ đếm được, không đếm được', h: `
*Đếm được*: one book, two books. Khi nhiều hơn một, thêm s hoặc es.
*Không đếm được*: water, money, information, advice, furniture, homework. Không thêm s, không dùng a/an.
> I need some information. = Tôi cần một ít thông tin.
# Số nhiều đặc biệt
man/men, woman/women, child/*children*, person/*people*, foot/feet.
# Từ chỉ số lượng
many + đếm được. *much* + không đếm được. a lot of, some, any dùng được cho cả hai.
> How many eggs do we have? = Chúng ta có bao nhiêu quả trứng?
> How much rice do you eat? = Bạn ăn bao nhiêu cơm?
a few + đếm được (một vài). a little + không đếm được (một ít).
! Sai: many informations. Đúng: *a lot of information*.
! Sai: two child. Đúng: two *children*. Tiếng Việt không đổi danh từ, nên lỗi này rất hay gặp.`,
  q: [
    ['There are three ___ in the room.', ['children', 'childs', 'child'], 'Số nhiều của child là children.'],
    ['How ___ money do you need?', ['much', 'many', 'few'], 'Money không đếm được.'],
    ['Câu nào đúng?', ['She gave me some advice.', 'She gave me an advice.', 'She gave me some advices.'], 'Advice không đếm được nên không có a/an và không thêm s.'],
    ['I have ___ friends in London.', ['a few', 'a little', 'much'], 'Friends đếm được.'],
    ['Many (person) ___ work from home.', '=people', 'Số nhiều của person là people.'],
  ] },
  v: { t: 'Ăn uống', w: `
meal|bữa ăn|Dinner is our main meal.
vegetable|rau củ|Eat more vegetables.
ingredient|nguyên liệu|This soup has five ingredients.
taste|có vị; nếm|This tastes sweet.
fresh|tươi|The fish is fresh.
healthy|lành mạnh, khỏe mạnh|Fruit is a healthy snack.
fast food|đồ ăn nhanh|Fast food is cheap.
order|gọi món|Can I order now?
bill|hóa đơn|Can we have the bill, please?
avoid|tránh|I avoid sugar.` },
  s: { k: 'R', t: 'Street food', tip: 'Với True/False/Not Given: True là khớp, False là trái ngược, Not Given là bài không nói. Đừng dùng kiến thức riêng của bạn.', p: `
Street food is popular in many Asian cities. It is cheap, fast and full of taste. In Hanoi, many people eat breakfast on the street before work. A bowl of noodle soup takes only a few minutes to prepare because the cook makes the soup early in the morning.

Street food is not always healthy. Some dishes contain a lot of salt or oil. However, many sellers buy fresh vegetables from the market every day. If you are not sure about a place, choose one with many customers. The food there does not stay on the table for long.`,
  q: [
    ['Street food is expensive in Asian cities.', 'F', 'Bài nói "cheap", trái với expensive.'],
    ['Noodle soup is quick to serve because the soup is made early.', 'T', '"takes only a few minutes ... because the cook makes the soup early".'],
    ['Most tourists prefer street food to restaurants.', 'N', 'Bài không hề nhắc đến khách du lịch hay so sánh với nhà hàng.'],
    ['Some dishes contain too much salt or ___.', '=oil', '"a lot of salt or oil".'],
    ['What is the writer\'s advice?', ['Choose a busy place.', 'Eat only in the morning.', 'Never eat street food.'], '"choose one with many customers": nơi đông khách, tức là busy.'],
  ] },
},
{
  g: { t: 'Mạo từ a, an, the', h: `
Danh từ đếm được số ít *không được đứng một mình*. Nó cần a, an, the hoặc từ như my, this.
# a và an: một cái bất kỳ, nhắc lần đầu
*an* trước âm nguyên âm, *a* trước âm phụ âm. Xét *âm đọc*, không xét chữ viết: an hour (h câm), a university (đọc là "ju").
> I bought a book. = Tôi mua một cuốn sách.
# the: cái cụ thể, người nghe biết cái nào
> The book is about history. = Cuốn sách đó (vừa nhắc) nói về lịch sử.
Dùng the với thứ chỉ có một: the sun, the internet, và so sánh nhất: the best.
# Không dùng mạo từ
Khi nói *chung chung* với số nhiều hoặc danh từ không đếm được.
> Children need sleep. = Trẻ em (nói chung) cần ngủ.
! Sai: I am student. Đúng: I am *a* student. Nghề nghiệp số ít cần a/an.
! Sai: The life is hard. Đúng: *Life* is hard. Nói chung thì bỏ the.`,
  q: [
    ['She is ___ engineer.', ['an', 'a', 'the'], 'Engineer bắt đầu bằng âm nguyên âm.'],
    ['He waited for ___ hour.', ['an', 'a', 'không cần mạo từ'], 'Chữ h trong hour câm.'],
    ['I saw a dog. ___ dog was very big.', ['The', 'A', 'An'], 'Con chó đã được nhắc ở câu trước.'],
    ['Câu nào nói về chó nói chung?', ['Dogs are friendly.', 'The dogs are friendly.', 'The dog is friendly.'], 'Số nhiều không có the nghĩa là nói chung.'],
    ['She studies at ___ university in Hue.', ['a', 'an', 'không cần mạo từ'], 'University đọc bắt đầu bằng âm "ju", là âm phụ âm.'],
  ] },
  v: { t: 'Địa điểm và chỉ đường', w: `
library|thư viện|The library closes at eight.
museum|bảo tàng|The museum is free on Sundays.
corner|góc phố|The shop is on the corner.
opposite|đối diện|The bank is opposite the park.
next to|bên cạnh|Sit next to me.
between|ở giữa hai thứ|It is between the bank and the café.
straight on|đi thẳng|Go straight on for 100 metres.
turn left|rẽ trái|Turn left at the traffic lights.
entrance|lối vào|The entrance is on the right.
crossroads|ngã tư|Stop at the crossroads.` },
  s: { k: 'L', t: 'Finding the library', tip: 'Bài chỉ đường: xác định điểm xuất phát trước, rồi lần theo từng bước. Chú ý opposite, next to, between.', s: [
    ['A', 'Excuse me, how do I get to the library?'],
    ['B', 'You are at the train station now. Go straight on along Park Street.'],
    ['A', 'Straight on, okay.'],
    ['B', 'At the traffic lights, turn left. You will see a bank on the corner.'],
    ['A', 'Is the library next to the bank?'],
    ['B', 'No, the café is next to the bank. The library is opposite the café.'],
    ['A', 'I see. Is it far?'],
    ['B', 'No, about ten minutes on foot. But hurry, it closes at six today, not eight.'],
    ['A', 'Thank you very much.'],
  ], q: [
    ['The speakers are at the ___ now.', ['train station', 'library', 'bank'], '"You are at the train station now."'],
    ['At the traffic lights, turn ___.', '=left', '"At the traffic lights, turn left."'],
    ['What is next to the bank?', ['the café', 'the library', 'the park'], 'Người hỏi đoán là thư viện, nhưng câu trả lời là "No, the café".'],
    ['The library is ___ the café.', '=opposite', '"The library is opposite the café."'],
    ['The library closes at ___ today.', '=6|six|6 pm|six o\'clock', 'Bẫy: "six today, not eight".'],
  ] },
},
{
  g: { t: 'Hiện tại tiếp diễn và hiện tại đơn', h: `
Hiện tại tiếp diễn: *am/is/are + động từ-ing*. Dùng cho việc *đang xảy ra* hoặc *tạm thời*.
> I am cooking now. = Tôi đang nấu ăn.
> She is staying with us this week. = Tuần này cô ấy ở tạm nhà tôi.
# So sánh
Hiện tại đơn là thói quen: every day, usually. Tiếp diễn là lúc này: now, at the moment, this week.
> He plays tennis every Sunday. Today he is playing football. = Chủ nhật nào anh ấy cũng chơi quần vợt. Hôm nay anh ấy đang đá bóng.
# Viết đuôi ing
make thành making (bỏ e). run thành running, sit thành sitting (gấp đôi phụ âm cuối).
# Động từ không dùng tiếp diễn
Động từ chỉ trạng thái: *know, like, want, need, understand, believe*.
! Sai: I am wanting water. Đúng: I *want* water.
! Sai: She cooking. Đúng: She *is* cooking. Quên to be là lỗi rất hay gặp.`,
  q: [
    ['Be quiet! The baby ___.', ['is sleeping', 'sleeps', 'sleeping'], 'Việc đang xảy ra, và cần có is.'],
    ['I ___ this song.', ['like', 'am liking', 'liking'], 'Like chỉ trạng thái nên dùng hiện tại đơn.'],
    ['She (write) is ___ an email.', '=writing', 'Bỏ e rồi thêm ing.'],
    ['We usually ___ dinner at seven.', ['eat', 'are eating', 'eating'], 'Usually là dấu hiệu của thói quen.'],
    ['They (run) are ___ in the park now.', '=running', 'Gấp đôi n trước khi thêm ing.'],
  ] },
  v: { t: 'Học tập', w: `
subject|môn học|Maths is my favourite subject.
improve|cải thiện|I want to improve my English.
practise|luyện tập|Practise every day.
mistake|lỗi sai|Everyone makes mistakes.
homework|bài tập về nhà (không đếm được)|I have a lot of homework.
exam|kỳ thi|The exam is in June.
pass|thi đỗ|She passed the test.
fail|thi trượt|He failed his first exam.
revise|ôn bài|I revise before exams.
goal|mục tiêu|My goal is band 6.5.` },
  s: { k: 'W', t: 'Viết đoạn đầu tiên', min: 50, task: 'Write about why you are learning English. What do you do every day to improve? (at least 50 words)',
  tip: `
Một đoạn văn có ba phần: *câu chủ đề*, *ý giải thích*, *câu kết*.
> I am learning English for my future. = Câu chủ đề nói ý chính.
> First, ... Second, ... = Mỗi ý một câu, có lý do.
> For these reasons, I practise every day. = Câu kết.
Viết câu ngắn và đúng trước. Câu dài để sau.`,
  sample: `I am learning English for my future. First, I want to work for an international company, and English is important there. Second, I like English films and I want to understand them. Every day, I learn ten new words and read a short text. In the evening, I listen to an English conversation. I sometimes make mistakes, but I am improving. For these reasons, I practise every day.` },
},
{
  g: { t: 'Quá khứ đơn', h: `
Dùng cho việc *đã xong* tại một lúc trong quá khứ: yesterday, last week, in 2020, two days ago.
# Động từ có quy tắc: thêm ed
work/worked, live/lived, study/studied, stop/stopped.
# Động từ bất quy tắc: phải học thuộc
go/*went*, have/*had*, see/*saw*, buy/*bought*, take/*took*, eat/*ate*, make/*made*, come/*came*, get/*got*.
# To be
I, he, she, it: *was*. You, we, they: *were*.
> We were tired after the trip. = Chúng tôi mệt sau chuyến đi.
# Phủ định và câu hỏi: did + động từ gốc
> I didn't go out. = Tôi đã không ra ngoài.
> Did you see her? = Bạn có gặp cô ấy không?
! Sai: I didn't went. Đúng: I didn't *go*. Did đã chỉ quá khứ rồi.
! Sai: Yesterday I go to school. Đúng: Yesterday I *went* to school. Tiếng Anh phải đổi động từ.`,
  q: [
    ['We (go) ___ to Da Lat last summer.', '=went', 'Go là bất quy tắc: went.'],
    ['She didn\'t ___ the film.', ['see', 'saw', 'seen'], 'Sau didn\'t dùng động từ gốc.'],
    ['They ___ at home last night.', ['were', 'was', 'did'], 'They đi với were.'],
    ['He (buy) ___ a phone yesterday.', '=bought', 'Buy đổi thành bought.'],
    ['Câu hỏi nào đúng?', ['Did you enjoy the trip?', 'Did you enjoyed the trip?', 'Were you enjoy the trip?'], 'Did + chủ ngữ + động từ gốc.'],
  ] },
  v: { t: 'Du lịch', w: `
journey|chuyến đi (quãng đường)|The journey took five hours.
luggage|hành lý (không đếm được)|My luggage is heavy.
book|đặt trước|I booked a hotel room.
flight|chuyến bay|Our flight was late.
abroad|ở nước ngoài|She studied abroad.
local|thuộc địa phương|I love local food.
sightseeing|tham quan|We went sightseeing in Hue.
crowded|đông đúc|The beach was crowded.
souvenir|quà lưu niệm|I bought a souvenir.
delay|sự chậm trễ; làm trễ|There was a two-hour delay.` },
  s: { k: 'R', t: 'A trip that went wrong', tip: 'Bài kể chuyện đi theo thứ tự thời gian. Câu hỏi thường cũng theo thứ tự trong bài.', p: `
Last July, Minh flew to Japan for the first time. He booked the trip himself and planned every day carefully. Unfortunately, his luggage did not arrive. The airline said it was still in Hanoi.

Minh had only his passport, his phone and a little money. He bought a T-shirt at a small shop near his hotel. The owner, an old man, spoke no English, but he drew a map and showed Minh a cheap restaurant. Minh ate there every evening.

His luggage came three days later. By then, he did not need most of it. "I took too many things," he says. "Now I travel with one small bag."`,
  q: [
    ['Minh visited Japan several times before last July.', 'F', '"for the first time" nghĩa là lần đầu.'],
    ['Where was his luggage?', ['in Hanoi', 'at the hotel', 'on another flight to Tokyo'], '"it was still in Hanoi".'],
    ['The shop owner helped Minh by drawing a ___.', '=map', '"he drew a map". Drew là quá khứ của draw.'],
    ['The restaurant was owned by the old man\'s son.', 'N', 'Bài chỉ nói nhà hàng rẻ, không nói ai là chủ.'],
    ['What did Minh learn?', ['to travel with fewer things', 'to speak Japanese', 'to use a different airline'], '"I took too many things... Now I travel with one small bag."'],
  ] },
},
{
  g: { t: 'Đại từ và sở hữu', h: `
Tiếng Anh đổi dạng từ theo *vị trí* trong câu.
# Làm chủ ngữ (trước động từ)
I, you, he, she, it, we, they.
# Làm tân ngữ (sau động từ hoặc giới từ)
me, you, him, her, it, us, them.
> She called me. I called her. = Cô ấy gọi tôi. Tôi gọi cô ấy.
# Sở hữu, đứng trước danh từ
my, your, his, her, its, our, their.
> This is their house. = Đây là nhà của họ.
# Sở hữu, đứng một mình
mine, yours, his, hers, ours, theirs.
> This bag is mine. = Cái túi này là của tôi.
# Sở hữu với tên
Thêm *'s*: Lan's car. Số nhiều có s chỉ thêm dấu ': my parents' room.
! *its* là "của nó". *it's* là "it is". Hai từ khác nhau hoàn toàn.
! Sai: Me and him like tea. Đúng: *He and I* like tea.`,
  q: [
    ['I know ___ very well.', ['him', 'he', 'his'], 'Sau động từ know dùng tân ngữ.'],
    ['The dog lost ___ ball.', ['its', "it's", 'it'], '"Của nó" là its, không có dấu phẩy trên.'],
    ['This is my phone. That one is ___. (của bạn)', '=yours', 'Đứng một mình, không có danh từ theo sau.'],
    ['___ live next door.', ['They', 'Them', 'Their'], 'Trước động từ cần chủ ngữ.'],
    ['Câu nào đúng?', ["Lan's brother is a doctor.", 'Brother Lan is a doctor.', 'Lan brother is a doctor.'], 'Người sở hữu + \'s + thứ được sở hữu.'],
  ] },
  v: { t: 'Sức khỏe', w: `
illness|bệnh tật|Stress can cause illness.
headache|đau đầu|I have a headache.
appointment|cuộc hẹn (với bác sĩ)|I made an appointment for Monday.
medicine|thuốc|Take this medicine after meals.
exercise|tập thể dục|I exercise three times a week.
diet|chế độ ăn|A balanced diet is important.
lose weight|giảm cân|He wants to lose weight.
stress|căng thẳng|Exercise reduces stress.
recover|hồi phục|She recovered quickly.
mental health|sức khỏe tinh thần|Sleep is good for mental health.` },
  s: { k: 'L', t: 'At the doctor\'s', tip: 'Người nói hay tự sửa: "Tuesday... no, sorry, Thursday". Đáp án là thông tin cuối cùng.', s: [
    ['A', 'Good afternoon, Green Street Clinic.'],
    ['B', 'Hello, I would like to make an appointment with Doctor Lee.'],
    ['A', 'What is the problem?'],
    ['B', 'I have had a headache for four days, and I cannot sleep.'],
    ['A', 'I am sorry to hear that. Can you come on Tuesday?'],
    ['B', 'Yes, Tuesday is good. Oh, sorry, I have an exam on Tuesday. What about Thursday?'],
    ['A', 'Thursday is fine. We have ten fifteen or two forty.'],
    ['B', 'Two forty, please.'],
    ['A', 'All right. Please bring your student card, and arrive five minutes early.'],
    ['B', 'I will. Thank you.'],
  ], q: [
    ['The patient has a ___.', '=headache', '"I have had a headache for four days."'],
    ['How long has the patient had the problem?', ['four days', 'five days', 'fourteen days'], 'Phân biệt four và fourteen: fourteen nhấn âm sau.'],
    ['Day of appointment: ___', '=thursday', 'Tuesday bị đổi vì trùng lịch thi.'],
    ['Time of appointment: ___', '=2:40|2.40|two forty|2 40|2:40 pm', 'Có hai lựa chọn, bệnh nhân chọn "Two forty".'],
    ['The patient should bring a student ___.', '=card', '"Please bring your student card."'],
  ] },
},
{
  g: { t: 'There is, there are và giới từ', h: `
Muốn nói "có cái gì ở đâu", dùng *there is* (số ít, không đếm được) hoặc *there are* (số nhiều).
> There is a park near my house. = Gần nhà tôi có một công viên.
> There are many shops here. = Ở đây có nhiều cửa hàng.
# Giới từ chỉ thời gian
*in*: tháng, năm, buổi (in May, in 2024, in the morning). *on*: thứ, ngày (on Monday, on 5 May). *at*: giờ (at 7 o'clock, at night).
# Giới từ chỉ nơi chốn
*in*: bên trong, thành phố, nước (in the box, in Hanoi). *on*: trên bề mặt (on the table). *at*: một điểm (at the bus stop, at school).
Mẹo nhớ: in là lớn, on là vừa, at là nhỏ nhất.
! Sai: Near my house have a park. Đúng: *There is* a park near my house. Đừng dịch thẳng chữ "có" thành have.
! Không dùng giới từ trước next, last, this, every: *last Monday*, không phải on last Monday.`,
  q: [
    ['___ two banks on this street.', ['There are', 'There is', 'Have'], 'Two banks là số nhiều.'],
    ['The class starts ___ nine o\'clock.', ['at', 'on', 'in'], 'At đi với giờ.'],
    ['I was born ___ 2004.', '=in', 'In đi với năm.'],
    ['We have a test ___ Friday.', '=on', 'On đi với thứ.'],
    ['Câu nào đúng?', ['I met her last week.', 'I met her in last week.', 'I met her on last week.'], 'Trước last không dùng giới từ.'],
  ] },
  v: { t: 'Giải trí và sở thích', w: `
hobby|sở thích|My hobby is cooking.
interested in|quan tâm, thích|I am interested in history.
enjoy|thích, tận hưởng|I enjoy swimming.
spend time|dành thời gian|I spend time with friends.
outdoors|ngoài trời|We play outdoors.
creative|sáng tạo|Painting is creative.
join|tham gia|I joined a music club.
boring|gây chán|The film was boring.
exciting|thú vị, hồi hộp|It was an exciting match.
keep fit|giữ dáng, giữ sức khỏe|I run to keep fit.` },
  s: { k: 'S', t: 'Speaking Part 1: Sở thích', min: 40, task: `Answer these questions. Give 2-3 sentences for each.
1. What do you do in your free time?
2. How often do you do it?
3. Did you have the same hobby when you were a child?
4. Is there a hobby you want to try?`,
  tip: `
Nghe kỹ *thì* của câu hỏi. Hỏi "do you" thì trả lời bằng hiện tại. Hỏi "did you" thì trả lời bằng quá khứ.
> I enjoy cooking because it helps me relax. = Sau enjoy dùng động từ-ing.
> When I was a child, I played football. = Kể chuyện hồi nhỏ.
> I would like to try painting. = Nói điều muốn thử.`,
  sample: `In my free time, I enjoy cooking. It helps me relax after a busy day.

I cook two or three times a week, usually at the weekend, because I study on weekdays.

No, I didn't. When I was a child, I played football with my neighbours every afternoon.

Yes, there is. I would like to try painting because it is creative. There is an art club near my house, so maybe I will join it.` },
},
{
  g: { t: 'So sánh hơn và so sánh nhất', h: `
# Tính từ ngắn (một âm tiết)
So sánh hơn: thêm *er + than*. So sánh nhất: *the + est*.
> Hanoi is bigger than Hue. = Hà Nội lớn hơn Huế.
> This is the oldest house here. = Đây là ngôi nhà cổ nhất ở đây.
# Tính từ dài
*more ... than* và *the most ...*
> Trains are more comfortable than buses. = Tàu thoải mái hơn xe buýt.
Tính từ tận cùng y: easy, *easier*, the *easiest*.
# Bất quy tắc
good/*better*/the best. bad/*worse*/the worst. far/further/the furthest. many, much/*more*/the most.
# So sánh bằng
*as ... as*. Phủ định: not as ... as.
> Buses are not as fast as trains. = Xe buýt không nhanh bằng tàu.
! Sai: more cheaper. Đúng: *cheaper*. Không dùng more và er cùng lúc.
Writing Task 1 dùng so sánh liên tục, nên hãy học kỹ bài này.`,
  q: [
    ['My flat is ___ than yours.', ['smaller', 'more small', 'more smaller'], 'Small là tính từ ngắn: thêm er.'],
    ['This is the (good) ___ film this year.', '=best', 'Good, better, the best.'],
    ['Life in the city is ___ than in the village.', ['more expensive', 'expensiver', 'most expensive'], 'Expensive là tính từ dài.'],
    ['Traffic today is (bad) ___ than yesterday.', '=worse', 'Bad đổi thành worse.'],
    ['Câu nào có nghĩa "Xe đạp rẻ hơn ô tô"?', ['Cars are not as cheap as bikes.', 'Bikes are not as cheap as cars.', 'Cars are as cheap as bikes.'], 'Ô tô không rẻ bằng xe đạp, tức là xe đạp rẻ hơn.'],
  ] },
  v: { t: 'Thành phố và nông thôn', w: `
urban|thuộc đô thị|Urban areas are growing.
rural|thuộc nông thôn|Rural life is slower.
population|dân số|The population is rising.
traffic jam|tắc đường|I was in a traffic jam for an hour.
public transport|giao thông công cộng|Public transport is cheap.
pollution|ô nhiễm|Air pollution is a serious problem.
convenient|tiện lợi|The metro is convenient.
cost of living|chi phí sinh hoạt|The cost of living is high.
facility|cơ sở vật chất, tiện ích|The town has good sports facilities.
peaceful|yên bình|The village is peaceful.` },
  s: { k: 'R', t: 'City or countryside?', tip: 'Đề thi hay viết lại bằng từ đồng nghĩa (paraphrase). Tìm ý giống nhau, đừng tìm đúng từ đó.', p: `
Every year, millions of people move from rural areas to cities. The main reason is work. Cities offer more jobs, and wages are usually higher. Young people also move because urban areas have better universities and more entertainment.

However, city life has disadvantages. Housing is expensive, and many workers spend more than an hour a day in traffic. Air pollution is worse than in the countryside, and some people feel lonely although they live among millions of others.

Recently, a small number of workers have started to move in the opposite direction. Because they can work online, they no longer need to live near an office. They choose villages for cleaner air and cheaper homes. The main problem for them is slow internet.`,
  q: [
    ['Most people move to cities to find ___.', '=work|jobs|a job', '"The main reason is work."'],
    ['Pay is generally better in cities.', 'T', '"wages are usually higher": wages đồng nghĩa với pay.'],
    ['Air in the countryside is dirtier than in cities.', 'F', 'Ô nhiễm ở thành phố "worse than in the countryside", tức nông thôn sạch hơn.'],
    ['Old people never leave the countryside.', 'N', 'Bài không nói về người già. Từ never cũng là dấu hiệu nên cẩn thận.'],
    ['Why can some workers move to villages now?', ['They can work online.', 'Villages have more offices.', 'Internet is faster there.'], '"Because they can work online". Internet ở làng thì chậm.'],
  ] },
},
];
