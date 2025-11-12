
import { GrammarTopic } from './types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
    {
        id: 'present-simple',
        title: 'Present Simple Tense',
        vietnameseTitle: 'Thì hiện tại đơn',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Thì hiện tại đơn là một trong những thì cơ bản nhất trong tiếng Anh, dùng để diễn tả các sự kiện xảy ra thường xuyên, thói quen, sự thật hiển nhiên hoặc chân lý chung.' },
            { type: 'heading', text: 'Cách sử dụng' },
            { type: 'list', items: [
                'Diễn tả thói quen, hành động lặp đi lặp lại theo chu kỳ: Ví dụ: She goes to school every day. (Cô ấy đi học mỗi ngày.)',
                'Diễn tả sự thật hiển nhiên, chân lý khoa học: Ví dụ: The sun rises in the east. (Mặt trời mọc ở hướng đông.)',
                'Diễn tả lịch trình, thời gian biểu có tính cố định: Ví dụ: The train leaves at 7 a.m. (Tàu rời đi lúc 7 giờ sáng.)',
                'Diễn tả cảm xúc, suy nghĩ, sở thích: Ví dụ: She likes ice cream. (Cô ấy thích kem.)'
            ]},
            { type: 'heading', text: 'Dấu hiệu nhận biết' },
            { type: 'paragraph', text: 'Thường đi kèm với các trạng từ chỉ tần suất: always, usually, often, sometimes, rarely, never, every day/week/month…' },
            { type: 'heading', text: 'Công thức' },
            { type: 'table', headers: ['Công thức', 'Ví dụ'], rows: [
                ['Khẳng định\nS + V(s/es) + O', 'She works in a bank. (Cô ấy làm việc trong ngân hàng.)'],
                ['Phủ định\nS + do/does + not + V-inf + O', 'He doesn’t like coffee. (Anh ấy không thích cà phê.)'],
                ['Nghi vấn\nDo/Does + S + V-inf + O?', 'Do you play football? (Bạn có chơi bóng đá không?)']
            ]},
            { type: 'heading', text: 'Lưu ý' },
            { type: 'paragraph', text: 'Chủ ngữ số ít (he, she, it, danh từ số ít): Động từ thêm s/es. Chủ ngữ số nhiều (I, you, we, they, danh từ số nhiều): Động từ giữ nguyên.' },
        ],
    },
    {
        id: 'present-continuous',
        title: 'Present Continuous Tense',
        vietnameseTitle: 'Thì hiện tại tiếp diễn',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Thì hiện tại tiếp diễn dùng để diễn tả hành động đang xảy ra tại thời điểm nói hoặc hành động đang diễn ra trong một khoảng thời gian nhất định.' },
            { type: 'heading', text: 'Cách sử dụng' },
            { type: 'list', items: [
                'Diễn tả hành động đang diễn ra ngay lúc nói: Ví dụ: She is studying now. (Cô ấy đang học bài ngay bây giờ.)',
                'Diễn tả hành động đang diễn ra nhưng không nhất thiết xảy ra ngay lúc nói: Ví dụ: I am reading a very interesting book. (Tôi đang đọc một quyển sách rất thú vị.)',
                'Diễn tả hành động sắp xảy ra trong tương lai gần (kế hoạch đã định trước): Ví dụ: We are meeting at 7 p.m. tomorrow. (Chúng tôi sẽ gặp nhau lúc 7 giờ tối mai.)',
                'Diễn tả sự thay đổi theo thời gian: Ví dụ: The weather is getting colder. (Thời tiết đang lạnh dần lên.)'
            ]},
            { type: 'heading', text: 'Dấu hiệu nhận biết' },
            { type: 'paragraph', text: 'Thường đi kèm với: now, at the moment, right now, at present, today, this week…' },
            { type: 'heading', text: 'Công thức' },
            { type: 'table', headers: ['Công thức', 'Ví dụ'], rows: [
                ['Khẳng định\nS + am/is/are + V-ing', 'She is dancing now. (Cô ấy đang nhảy múa ngay bây giờ.)'],
                ['Phủ định\nS + am/is/are + not + V-ing', 'He isn’t sleeping. (Anh ấy không đang ngủ.)'],
                ['Nghi vấn\nAm/Is/Are + S + V-ing?', 'Are you watching TV? (Bạn có đang xem TV không?)']
            ]},
             { type: 'heading', text: 'Lưu ý' },
            { type: 'list', items: [
                'I dùng am',
                'He/She/It dùng is',
                'We/You/They dùng are'
            ]},
        ],
    },
    {
        id: 'present-perfect',
        title: 'Present Perfect Tense',
        vietnameseTitle: 'Thì hiện tại hoàn thành',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Thì hiện tại hoàn thành dùng để diễn tả hành động đã xảy ra trong quá khứ nhưng vẫn còn liên quan đến hiện tại hoặc kéo dài đến hiện tại. Nó cũng dùng để diễn tả những trải nghiệm trong cuộc sống.' },
            { type: 'heading', text: 'Cách sử dụng' },
            { type: 'list', items: [
                'Diễn tả hành động xảy ra trong quá khứ nhưng vẫn còn ảnh hưởng đến hiện tại: Ví dụ: She has just finished her homework.',
                'Diễn tả hành động bắt đầu trong quá khứ và vẫn tiếp tục ở hiện tại: Ví dụ: I have lived in Hanoi for 10 years.',
                'Diễn tả trải nghiệm trong đời (không nói rõ thời gian cụ thể): Ví dụ: I have visited Japan twice.',
                'Diễn tả hành động vừa mới xảy ra: Ví dụ: She has just left the room.'
            ]},
            { type: 'heading', text: 'Dấu hiệu nhận biết' },
            { type: 'paragraph', text: 'Trạng từ thường gặp: just, already, yet, never, ever, recently, so far, up to now, for, since…' },
            { type: 'heading', text: 'Công thức' },
            { type: 'table', headers: ['Công thức', 'Ví dụ'], rows: [
                ['Khẳng định\nS + have/has + V3/ed', 'She has visited London. (Cô ấy đã đến London.)'],
                ['Phủ định\nS + have/has + not + V3/ed', 'I haven’t seen that movie. (Tôi chưa xem bộ phim đó.)'],
                ['Nghi vấn\nHave/Has + S + V3/ed?', 'Have you ever been to Japan? (Bạn đã từng đến Nhật chưa?)']
            ]},
            { type: 'heading', text: 'Lưu ý' },
            { type: 'paragraph', text: 'He/She/It/danh từ số ít → has. I/You/We/They/danh từ số nhiều → have' },
        ],
    },
    {
        id: 'past-simple',
        title: 'Past Simple Tense',
        vietnameseTitle: 'Thì quá khứ đơn',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Thì quá khứ đơn được sử dụng để diễn tả hành động đã xảy ra và kết thúc trong quá khứ tại một thời điểm xác định.' },
            { type: 'heading', text: 'Cách sử dụng' },
            { type: 'list', items: [
                'Diễn tả hành động đã xảy ra và kết thúc trong quá khứ: Ví dụ: She visited Paris last summer.',
                'Diễn tả một chuỗi hành động liên tiếp trong quá khứ: Ví dụ: He woke up, brushed his teeth, and went to school.',
                'Diễn tả hành động xảy ra tại một thời điểm cụ thể trong quá khứ: Ví dụ: I met him two days ago.'
            ]},
            { type: 'heading', text: 'Dấu hiệu nhận biết' },
            { type: 'paragraph', text: 'Trạng từ chỉ thời gian trong quá khứ: yesterday, last week/month/year, ago, in 2010, when I was young…' },
            { type: 'heading', text: 'Công thức' },
            { type: 'table', headers: ['Công thức', 'Ví dụ'], rows: [
                ['Khẳng định\nS + V2/ed', 'She studied English last night.'],
                ['Phủ định\nS + did + not + V-inf', 'I didn’t go to school yesterday.'],
                ['Nghi vấn\nDid + S + V-inf?', 'Did they watch the movie last night?']
            ]},
             { type: 'heading', text: 'Lưu ý' },
            { type: 'paragraph', text: 'Động từ có quy tắc: Thêm -ed vào động từ (worked, played…). Động từ bất quy tắc: Học thuộc bảng động từ bất quy tắc (go → went, eat → ate…).' },
        ],
    },
    {
        id: 'past-continuous',
        title: 'Past Continuous Tense',
        vietnameseTitle: 'Thì quá khứ tiếp diễn',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Thì quá khứ tiếp diễn dùng để diễn tả hành động đang xảy ra tại một thời điểm cụ thể trong quá khứ hoặc hai hành động diễn ra song song tại quá khứ.' },
            { type: 'heading', text: 'Cách sử dụng' },
            { type: 'list', items: [
                'Diễn tả hành động đang xảy ra tại một thời điểm cụ thể trong quá khứ: Ví dụ: At 8 p.m. yesterday, I was watching TV.',
                'Diễn tả hai hành động xảy ra đồng thời trong quá khứ: Ví dụ: She was cooking while he was reading a book.',
                'Diễn tả một hành động đang xảy ra thì một hành động khác xen vào: Ví dụ: I was sleeping when the phone rang.'
            ]},
            { type: 'heading', text: 'Dấu hiệu nhận biết' },
            { type: 'paragraph', text: 'Các trạng từ chỉ thời gian: at that moment, at 7 p.m. yesterday, while, when…' },
            { type: 'heading', text: 'Công thức' },
            { type: 'table', headers: ['Công thức', 'Ví dụ'], rows: [
                ['Khẳng định\nS + was/were + V-ing', 'She was sleeping at 10 p.m.'],
                ['Phủ định\nS + was/were + not + V-ing', 'They weren’t watching TV.'],
                ['Nghi vấn\nWas/Were + S + V-ing?', 'Was he reading a book?']
            ]},
            { type: 'heading', text: 'Lưu ý' },
            { type: 'paragraph', text: 'He/She/It/danh từ số ít → was. I/You/We/They/danh từ số nhiều → were' },
        ],
    },
    {
        id: 'past-perfect',
        title: 'Past Perfect Tense',
        vietnameseTitle: 'Thì quá khứ hoàn thành',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Thì quá khứ hoàn thành dùng để diễn tả một hành động xảy ra trước một hành động khác trong quá khứ.' },
            { type: 'heading', text: 'Cách sử dụng' },
            { type: 'list', items: [
                'Diễn tả một hành động xảy ra trước một hành động khác trong quá khứ: Ví dụ: She had finished her homework before her mom came home.',
                'Diễn tả một hành động xảy ra trước một thời điểm cụ thể trong quá khứ: Ví dụ: By 10 p.m., he had gone to bed.',
                'Diễn tả một hành động xảy ra và hoàn thành trước một hành động khác có dấu hiệu rõ ràng của quá khứ đơn: Ví dụ: When I arrived, they had already left.'
            ]},
            { type: 'heading', text: 'Dấu hiệu nhận biết' },
            { type: 'paragraph', text: 'Các từ thường đi kèm: before, after, by the time, already, just, until then…' },
            { type: 'heading', text: 'Công thức' },
            { type: 'table', headers: ['Công thức', 'Ví dụ'], rows: [
                ['Khẳng định\nS + had + V3/ed', 'He had finished his work before 7 p.m.'],
                ['Phủ định\nS + had + not + V3/ed', 'She hadn’t left when I arrived.'],
                ['Nghi vấn\nHad + S + V3/ed?', 'Had you studied English before moving to the UK?']
            ]},
        ],
    },
    {
        id: 'future-simple',
        title: 'Future Simple Tense',
        vietnameseTitle: 'Thì tương lai đơn',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Thì tương lai đơn dùng để diễn tả các sự kiện hoặc hành động sẽ xảy ra trong tương lai, thường không có kế hoạch trước.' },
            { type: 'heading', text: 'Cách sử dụng' },
            { type: 'list', items: [
                'Diễn tả hành động sẽ xảy ra trong tương lai: Ví dụ: She will travel to France next year.',
                'Diễn tả lời hứa, dự đoán hoặc quyết định tức thời: Ví dụ: I will call you later.',
                'Dùng trong các câu điều kiện loại 1: Ví dụ: If it rains, I will stay at home.'
            ]},
            { type: 'heading', text: 'Dấu hiệu nhận biết' },
            { type: 'paragraph', text: 'Trạng từ chỉ tương lai: tomorrow, next week, next year, soon, in the future…' },
            { type: 'heading', text: 'Công thức' },
            { type: 'table', headers: ['Công thức', 'Ví dụ'], rows: [
                ['Khẳng định\nS + will + V-inf', 'She will buy a new car.'],
                ['Phủ định\nS + will not (won’t) + V-inf', 'I won’t go to the party.'],
                ['Nghi vấn\nWill + S + V-inf?', 'Will he come tomorrow?']
            ]},
        ],
    },
    {
        id: 'prepositions',
        title: 'Prepositions',
        vietnameseTitle: 'Giới từ',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Giới từ (prepositions) là từ dùng để liên kết danh từ, đại từ hoặc cụm từ với các thành phần khác trong câu. Giới từ thường chỉ thời gian, địa điểm, phương thức, nguyên nhân, mục đích, cách thức và nhiều mối quan hệ khác.' },
            { type: 'heading', text: 'Giới từ chỉ thời gian (Prepositions of Time)' },
            { type: 'paragraph', text: 'Dùng để xác định thời điểm, khoảng thời gian. Ba giới từ phổ biến nhất là in, on, at.' },
            { type: 'table', headers: ['Cách sử dụng', 'Ví dụ'], rows: [
                ['In: Dùng với tháng, năm, thế kỷ, khoảng thời gian dài', 'in July, in 2020, in the 21st century, in the morning'],
                ['On: Dùng với ngày cụ thể, ngày trong tuần, ngày lễ kèm “day”', 'on Monday, on my birthday, on Christmas Day'],
                ['At: Dùng với giờ cụ thể, thời điểm đặc biệt trong ngày', 'at 5 p.m., at noon, at night']
            ]},
            { type: 'heading', text: 'Giới từ chỉ địa điểm (Prepositions of Place)' },
            { type: 'list', items: [
                'In: Bên trong một không gian hoặc địa điểm lớn (in a room, in a city)',
                'On: Trên bề mặt của vật thể (on the table, on the wall)',
                'At: Chỉ một điểm cụ thể (at the door, at the bus stop)',
                'Under: Dưới một vật gì đó (under the table)',
                'Between: Ở giữa hai vật hoặc người (between two buildings)',
                'Next to: Ngay bên cạnh (next to my house)',
                'Behind: Ở phía sau (behind the school)',
                'In front of: Ở phía trước (in front of the car)'
            ]},
        ],
    },
     {
        id: 'passive-voice',
        title: 'Passive Voice',
        vietnameseTitle: 'Câu bị động',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Câu bị động được dùng khi muốn nhấn mạnh vào hành động hoặc đối tượng chịu tác động. Cấu trúc: O + be + V3/ed (+ by S).' },
            { type: 'heading', text: 'Chuyển đổi thì' },
            { type: 'table', headers: ['Thì', 'Công thức bị động'], rows: [
                ['Hiện tại đơn', 'O + is/am/are + V3/ed'],
                ['Hiện tại tiếp diễn', 'O + is/am/are + being + V3/ed'],
                ['Hiện tại hoàn thành', 'O + have/has + been + V3/ed'],
                ['Quá khứ đơn', 'O + was/were + V3/ed'],
                ['Quá khứ tiếp diễn', 'O + was/were + being + V3/ed'],
                ['Quá khứ hoàn thành', 'O + had been + V3/ed'],
                ['Tương lai đơn', 'O + will be + V3/ed'],
            ]},
            { type: 'heading', text: 'Ví dụ' },
             { type: 'list', items: [
                'Hiện tại đơn: She writes a letter. → A letter is written (by her).',
                'Quá khứ đơn: They made this cake yesterday. → This cake was made yesterday.',
                'Tương lai đơn: She will finish the report tomorrow. → The report will be finished tomorrow.',
            ]},
        ],
    },
    {
        id: 'conditional-sentences',
        title: 'Conditional Sentences',
        vietnameseTitle: 'Câu điều kiện',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Câu điều kiện diễn tả một giả thiết và kết quả có thể xảy ra hoặc không.' },
            { type: 'heading', text: 'Các loại câu điều kiện' },
            { type: 'list', items: [
                'Loại 0 (Chân lý): If + S + V(s/es), S + V(s/es). Ví dụ: If you heat water, it boils.',
                'Loại 1 (Có thật ở tương lai): If + S + V(s/es), S + will + V. Ví dụ: If it rains, we will stay home.',
                'Loại 2 (Không có thật ở hiện tại): If + S + V2/ed, S + would + V. Ví dụ: If I were you, I would study harder.',
                'Loại 3 (Không có thật ở quá khứ): If + S + had + V3/ed, S + would have + V3/ed. Ví dụ: If she had studied harder, she would have passed the exam.'
            ]}
        ],
    },
    {
        id: 'gerunds-infinitives',
        title: 'Gerunds & Infinitives',
        vietnameseTitle: 'Danh động từ & Động từ nguyên mẫu',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Là hai dạng động từ đặc biệt, có thể đóng vai trò như danh từ.' },
            { type: 'heading', text: 'Cách sử dụng' },
            { type: 'list', items: [
                'Danh động từ (Gerund - V-ing): Làm chủ ngữ hoặc tân ngữ. Ví dụ: Swimming is good for health.',
                'Động từ nguyên mẫu có “to” (To-infinitive - To + V): Chỉ mục đích, sau một số động từ. Ví dụ: She wants to learn English.',
                'Động từ nguyên mẫu không “to” (Bare-infinitive - V-inf): Sau động từ khuyết thiếu. Ví dụ: We must go now.'
            ]}
        ],
    },
    {
        id: 'relative-clauses',
        title: 'Relative Clauses',
        vietnameseTitle: 'Mệnh đề quan hệ',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Là mệnh đề phụ dùng để bổ sung thông tin cho danh từ, bắt đầu bằng who, whom, whose, which, that.' },
            { type: 'heading', text: 'Đại từ quan hệ' },
            { type: 'table', headers: ['Đại từ', 'Công dụng', 'Ví dụ'], rows: [
                ['Who', 'Chủ ngữ chỉ người', 'The man who lives next door is a teacher.'],
                ['Whom', 'Tân ngữ chỉ người', 'The girl whom I met yesterday is very kind.'],
                ['Which', 'Chủ ngữ/tân ngữ chỉ vật', 'The book which I bought is interesting.'],
                ['Whose', 'Sở hữu của người/vật', 'She is the woman whose car was stolen.'],
                ['That', 'Thay thế who/whom/which trong mệnh đề xác định', 'The house that we visited is old.'],
            ]},
            { type: 'heading', text: 'Rút gọn mệnh đề quan hệ' },
            { type: 'list', items: [
                'Dùng V-ing (chủ động): The girl who is sitting... → The girl sitting...',
                'Dùng V3/ed (bị động): The book which was written... → The book written...',
                'Dùng to-infinitive (the first/only/superlative): She is the first person who came → She is the first person to come.'
            ]}
        ],
    },
    {
        id: 'reported-speech',
        title: 'Reported Speech',
        vietnameseTitle: 'Câu tường thuật',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Dùng để thuật lại lời nói của người khác. Cần thay đổi thì, đại từ và trạng từ.' },
            { type: 'heading', text: 'Lùi thì' },
            { type: 'table', headers: ['Câu trực tiếp', 'Câu tường thuật'], rows: [
                ['Hiện tại đơn', 'Quá khứ đơn'],
                ['Hiện tại tiếp diễn', 'Quá khứ tiếp diễn'],
                ['Hiện tại hoàn thành', 'Quá khứ hoàn thành'],
                ['Quá khứ đơn', 'Quá khứ hoàn thành'],
                ['Tương lai đơn (will)', 'would + V-inf'],
            ]},
            { type: 'heading', text: 'Thay đổi trạng từ' },
            { type: 'list', items: ['now → then', 'today → that day', 'yesterday → the day before', 'tomorrow → the next day', 'here → there'] },
            { type: 'heading', text: 'Ví dụ' },
            { type: 'paragraph', text: '"I will call you tomorrow," she said. → She said she would call me the next day.' },
        ],
    },
    {
        id: 'comparisons',
        title: 'Comparisons',
        vietnameseTitle: 'Các cấu trúc so sánh',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Dùng để so sánh tính chất của người, vật, hoặc hành động.' },
            { type: 'heading', text: 'Các loại so sánh' },
            { type: 'list', items: [
                'So sánh bằng: S + be/V + as + adj/adv + as + N/pronoun. Ví dụ: She is as tall as her sister.',
                'So sánh hơn (ngắn): S + be/V + adj/adv-er + than + N/pronoun. Ví dụ: This house is bigger than that one.',
                'So sánh hơn (dài): S + be/V + more + adj/adv + than + N/pronoun. Ví dụ: This book is more interesting than that one.',
                'So sánh nhất (ngắn): S + be/V + the + adj/adv-est. Ví dụ: She is the tallest girl in the class.',
                'So sánh nhất (dài): S + be/V + the most + adj/adv. Ví dụ: This is the most beautiful dress.'
            ]}
        ],
    },
    {
        id: 'wish-sentences',
        title: 'Wish Sentences',
        vietnameseTitle: 'Câu ước',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Dùng để diễn tả mong muốn, tiếc nuối.' },
            { type: 'heading', text: 'Các loại câu ước' },
            { type: 'list', items: [
                'Ước cho hiện tại (không thật): S + wish(es) + S + V2/ed. Ví dụ: I wish I were taller.',
                'Ước cho quá khứ (tiếc nuối): S + wish(es) + S + had + V3/ed. Ví dụ: I wish I had studied harder.',
                'Ước cho tương lai (mong muốn): S + wish(es) + S + would/could + V-inf. Ví dụ: I wish it would stop raining.'
            ]}
        ],
    },
    {
        id: 'phrasal-verbs',
        title: 'Phrasal Verbs',
        vietnameseTitle: 'Cụm động từ',
        content: [
            { type: 'heading', text: 'Giới thiệu chung' },
            { type: 'paragraph', text: 'Là sự kết hợp giữa động từ và giới từ/trạng từ, tạo ra nghĩa mới.' },
            { type: 'heading', text: 'Một số cụm động từ phổ biến' },
            { type: 'table', headers: ['Phrasal Verb', 'Nghĩa', 'Ví dụ'], rows: [
                ['Turn off', 'Tắt (thiết bị)', 'Please turn off the TV.'],
                ['Turn on', 'Bật (thiết bị)', 'Can you turn on the lights?'],
                ['Look after', 'Chăm sóc', 'She looks after her younger brother.'],
                ['Give up', 'Từ bỏ', 'He gave up smoking.'],
                ['Put on', 'Mặc vào', 'She put on her coat before going out.'],
                ['Take off', 'Cởi ra, cất cánh', 'The plane took off at 8 a.m.'],
                ['Break down', 'Hỏng (máy móc)', 'My car broke down yesterday.'],
                ['Run out of', 'Hết, cạn kiệt', 'We ran out of milk.'],
                ['Look for', 'Tìm kiếm', 'I am looking for my keys.'],
                ['Come up with', 'Nghĩ ra (ý tưởng)', 'She came up with a great idea.']
            ]}
        ],
    }
];
