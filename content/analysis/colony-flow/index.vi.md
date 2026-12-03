---
title: "Colony Flow!: Phân tích thiết kế đằng sau bước nhảy doanh thu của một game flow-puzzle"
draft: true
date: 2026-11-29
description: "Case study nghiên cứu và phân tích game · Bản nháp đầu · Cập nhật 29/11/2026"
card_description: "Phân tích cách Colony Flow! biến tấu công thức flow qua cơ chế đàn kiến, kinh tế coin, quảng cáo và hệ thống meta, cùng tác động đến giữ chân và doanh thu."
slug: "colony-flow"
card_icon: "/images/analysis/colony-flow/icon_colony.webp"
cover: "/images/analysis/colony-flow/icon_colony.webp"
game: "Colony Flow!"
genre: "Hybridcasual puzzle (sắp xếp, kiểu “flow”)"
platform: "Mobile"
publisher: "ABI GAMES PTE. LTD."
design_question: "Colony Flow! đã thay đổi gì so với công thức flow quen thuộc, và những quyết định thiết kế nào về cơ chế, kinh tế và hệ thống meta có thể giải thích vì sao game giữ chân và kiếm tiền tốt?"
method_note: "Tôi chơi trực tiếp đến level 71, ghi chú cơ chế, thời điểm mở khóa tính năng, giá vật phẩm, tần suất quảng cáo và hành vi của bản thân khi chơi. Các nhận định về ý đồ thiết kế là suy luận của tôi từ trải nghiệm, không phải thông tin từ nhà phát triển."
art_style: "loop"
---

## Tổng quan và lý do chọn game

### Thông tin game

- Tên game: Colony Flow!
- Thể loại: Hybridcasual puzzle (sắp xếp, kiểu “flow”)
- Nền tảng: Mobile
- Nhà phát hành: ABI GAMES PTE. LTD.
- Mô hình kinh doanh: free-to-play, doanh thu từ mua trong ứng dụng (IAP) và quảng cáo
- Mức độ trải nghiệm của tôi: đã chơi đến level 71

### Lý do chọn game

Theo báo cáo Top 10 Hybridcasual Puzzles Q3 2026 của AppMagic, 6 trong 10 game doanh thu IAP cao nhất ở phân khúc này là game kiểu “flow”, dẫn đầu là Pixel Flow! với 31.3 triệu đô. Colony Flow! tăng 434 hạng lên vị trí thứ 7, và vào tháng 10 đã vượt Pixel Flow! để trở thành game có doanh thu cao nhất phân khúc. Bài này phân tích những lựa chọn thiết kế đứng sau bước nhảy đó.

Nguồn: AppMagic, “Top 10 Hybridcasual Puzzles Q3 2026”, đăng ngày 12/11/2026. Số liệu doanh thu là doanh thu IAP theo phạm vi đo của AppMagic.

### Câu hỏi trung tâm

Colony Flow! đã thay đổi gì so với công thức flow quen thuộc, và những quyết định thiết kế nào về cơ chế, kinh tế và hệ thống meta có thể giải thích vì sao game giữ chân và kiếm tiền tốt?

### Phương pháp

Tôi chơi trực tiếp đến level 71, ghi chú cơ chế, thời điểm mở khóa tính năng, giá vật phẩm, tần suất quảng cáo và hành vi của bản thân khi chơi. Các nhận định về ý đồ thiết kế là suy luận của tôi từ trải nghiệm, không phải thông tin từ nhà phát triển.

## Đối tượng người chơi và thị trường

Game nhắm tới người chơi puzzle casual, thích cảm giác thỏa mãn khi quan sát và hoàn thành. Nhịp chơi ngắn, không có đồng hồ đếm ngược, phù hợp chơi lúc rảnh.

Về thị trường, đối thủ trực tiếp là Pixel Flow! và nhóm game lấy cảm hứng từ nó. Theo AppMagic, Colony Flow! đi theo hướng thay băng chuyền bằng đàn kiến, và đã có hơn 10 game tương tự được ghi nhận trong năm nay.

## Design pillars (suy luận từ trải nghiệm chơi)

Đây là các trụ cột thiết kế tôi nhận ra qua việc chơi, không phải tuyên bố của nhà phát triển.

1. Thư giãn và thỏa mãn thị giác. Không có đồng hồ, kiến đi theo viền màn chơi rồi mới vào lấy khối pixel nên màn chơi luôn gọn gàng, nhìn đàn kiến di chuyển tạo cảm giác dễ chịu.
2. Giảm ma sát trong màn chơi. Nút x2, tua nhanh khi đã sort xong, tự dồn box ở hàng chờ để đặt vừa box dính nhau, cột box tự xích lại để UI không bị khoảng trống.
3. Lập kế hoạch dưới ràng buộc. Hàng chờ 5 ô, thứ tự chọn hộp, và các obstacle được thêm dần (hidden box, box dính nhau, hidden food, khóa và chìa, vùng pixel bị che).
4. Áp lực tài nguyên thay cho áp lực thời gian. Heart tối đa 5, coin khan hiếm, các màn hard và super hard.
5. Động lực dài hạn qua meta. Event, pass, collection, team và leaderboard.

Sợi chỉ xuyên suốt bài: các trụ cột 1-2 mang lại cảm giác chill, còn trụ cột 4-5 phục vụ kinh doanh và giữ chân. Chỗ hai nhóm này va chạm là nơi có nhiều điều đáng phân tích nhất.

## Core loop và hệ thống chính

Moment-to-moment (trong màn chơi): chọn hộp màu → kiến đi theo viền, vào lấy khối pixel đúng màu → mang về → lặp lại đến khi bức tranh pixel được lấy hết. Hàng chờ có 5 ô.

Session (giữa các màn): thắng màn nhận coin cố định (20 coin màn thường, 60 coin màn hard, 100 coin màn super hard). Thua thì mất 1 heart. Từ sau level 10, mỗi màn thắng đưa người chơi về màn hình chính. Từ sau level 15, mỗi lần thắng có một interstitial.

Meta (dài hạn): coin dùng để mua booster, x2 và hồi heart. Ngoài ra có team (level 21), collection thẻ theo sự kiện (level 71), pass, event có phần thưởng như vô hạn heart trong một khoảng thời gian, và leaderboard.

![Sơ đồ core loop 3 tầng của Colony Flow!](/images/analysis/colony-flow/core_loop_colony_flow.svg)

### Nhịp mở khóa nội dung

- Booster: extra slot (level 3), shuffle (6), pick up (9), tornado (16).
- Obstacle: hidden box (8), box dính nhau (14), hidden food (26), khóa và chìa (47), vùng pixel bị che (61).
- Hệ thống: team (21), collection (71).

Trong 26 level đầu game mở nội dung mới khá dày, sau đó khoảng cách giãn ra. Từ khoảng level 26, các obstacle mới không còn popup hướng dẫn.

## Phân tích chuyên sâu

### A. Kinh tế coin khan hiếm và khoảng trống cho IAP

Game làm gì. Thưởng coin sau mỗi màn thắng là cố định, không có reward ads để nhân đôi sau màn. Trong khi đó giá vật phẩm cao: booster từ 1400 đến 1800 coin, x2 1600 coin (duy trì 25 phút), hồi full heart 800 coin.

Vì sao đáng chú ý. Nếu chỉ dựa vào thắng màn, mua một booster cần khoảng 70-90 màn thường, hoặc khoảng 24-30 màn hard, hoặc khoảng 14-18 màn super hard. Coin còn phải chia giữa nhiều nhu cầu: booster, x2 và hồi heart. Các màn hard và super hard vừa là nơi tôi thua nhiều nhất vừa là nơi cần booster nhất, nhưng thưởng ở đó vẫn nhỏ so với giá vật phẩm.

Tác động lên người chơi. Người chơi gặp khoảng cách giữa coin kiếm được và coin cần tiêu. Đó là chỗ phù hợp để gói mua IAP chen vào. Quà cuối của collection (coin và 5 booster mỗi loại) và phần thưởng pass lớn hơn nhiều so với thưởng từ thắng màn, cho thấy nguồn tài nguyên lớn nằm ở hệ thống meta chứ không phải ở màn chơi. [Kiểm tra lại cách quy đổi giá trị này trước khi đăng.]

Giả thuyết và giả thuyết đối lập. Các dấu hiệu trên cho thấy game hướng người chơi tới IAP hơn là quảng cáo thưởng. Tuy vậy, coin khan cũng có thể là cách bảo vệ ý nghĩa của các màn khó: nếu booster dễ kiếm, màn hard và super hard sẽ mất áp lực. Để phân biệt hai cách đọc, cần thêm dữ liệu về thời điểm và giá của các gói IAP.

[Bổ sung: số coin của daily ads, các gói IAP đã gặp và thời điểm xuất hiện, ảnh chụp bảng giá.]

### B. Hệ thống meta và quyết định về màn hình chính

Game làm gì. Từ sau level 10, mỗi lần thắng game đưa người chơi về màn hình chính thay vì sang màn tiếp theo. Xung quanh đó là các lớp meta: event với phần thưởng (coin, booster, x2, và vô hạn heart trong một khoảng thời gian), pass với phần thưởng tăng lên khi mua VIP, collection thẻ theo sự kiện, team và leaderboard xếp hạng theo level đã hoàn thành.

Vì sao có thể hiệu quả. Tôi cho rằng việc đưa người chơi về màn hình chính nhằm hướng họ tới sự kiện và các tính năng mới được mở khóa, đồng thời giúp bỏ nút next level và home, làm popup thắng gọn hơn. Phần thưởng vô hạn heart có thời hạn tạo cảm giác phải tận dụng, nên khuyến khích chơi liên tục trong khoảng thời gian đó. Leaderboard dựa trên level hoàn thành đánh vào nhóm người chơi thích leo hạng.

Tác động lên người chơi. Nhiều lớp động lực chồng lên nhau (nhận thưởng, tận dụng thời hạn, lên hạng, cùng team) có thể làm tăng số session. Cái giá là mỗi màn có thêm một lần chạm và một khoảng gián đoạn trước khi vào màn kế tiếp, điều mà tôi thấy khó chịu khi mới trải nghiệm.

[Bổ sung: màn hình chính sau level 10 có gì, ảnh chụp event, pass, collection và leaderboard. Kiểm chứng hành vi của bản thân: sau khi nhận vô hạn heart, tôi chơi liên tục bao lâu.]

### C. Cách đặt quảng cáo và tăng tốc

Game làm gì. Interstitial xuất hiện mỗi level từ sau level 15, nhưng chỉ hiện khi thắng và sang màn mới, không hiện khi thua và chơi lại. Nút x2 là dạng bật tắt: thời gian sử dụng chỉ bắt đầu đếm khi người chơi bật, và khi tắt thì thời gian còn lại được giữ nguyên để đếm tiếp ở lần bật sau. Đến khi hết thời gian, bấm vào nút x2 mới hiện popup mua. Mỗi lần mua duy trì 8 phút nếu xem quảng cáo thưởng, 25 phút nếu mua bằng coin. Heart hồi 1 heart sau 20 phút, hoặc hồi full bằng 800 coin, hoặc 1 heart bằng xem quảng cáo thưởng.

Vì sao đáng chú ý. Mỗi màn về sau dài khoảng 4-5 phút (không dùng x2), nên interstitial hoạt động như một khoảng nghỉ. Việc không chèn quảng cáo sau khi thua tránh làm gián đoạn lúc người chơi muốn thử lại ngay, vì màn hard thường cần chơi lại 1-3 lần và nếu quảng cáo hiện sau mỗi lần thua thì cảm giác sẽ rất dày. Quảng cáo được đặt vào lúc cảm xúc tích cực nhất, tức sau khi thắng.

Tác động lên người chơi. Với x2, game tạo ra nhu cầu (không muốn chờ) rồi bán giải pháp theo hai mức giá: quảng cáo cho thời gian ngắn, coin cho thời gian dài hơn ba lần. Vì x2 là nút bật tắt và thời gian còn lại được giữ nguyên, người chơi không bị mất thời gian đã mua khi tắt. Popup mua chỉ hiện khi thời gian đã hết và người chơi chủ động bấm vào nút, tức là đúng lúc nhu cầu rõ nhất (suy luận của tôi: cách này ít gây phiền hơn một popup tự bật). Người chơi thiếu coin có thể phải chơi thêm để đủ, kéo theo thêm session và thêm interstitial. Tương tự với heart: quảng cáo chỉ hồi 1 heart, còn coin hồi đầy.

[Bổ sung: ảnh chụp bảng x2 và màn hết heart, và tần suất quảng cáo thực tế khi chơi liên tục.]

#### Chi tiết thiết kế bổ trợ

Một số chi tiết nhỏ củng cố pillar thư giãn và giảm ma sát: kiến đi theo viền để màn chơi không hỗn loạn, tự dồn box ở hàng chờ khi có box dính nhau, cột box tự xích lại giữa, và cơ chế tua nhanh khi đã sort xong.

## Điểm yếu và rủi ro

[Bản nháp, cần chọn lọc và có dẫn chứng từ ảnh chụp.]

- Leaderboard khó phân biệt kỹ năng và chi tiêu. Nếu xếp hạng theo số level đã hoàn thành thì nó phản ánh thời gian chơi và khả năng dùng booster nhiều hơn là kỹ năng giải đố.
- Màn hard cần booster nhất nhưng coin thưởng ít so với giá. Người chơi dễ gặp cảm giác bị chặn đúng lúc cần hỗ trợ.
- Obstacle mới không còn popup hướng dẫn. Hợp với tinh thần tự khám phá, nhưng người chơi có thể không hiểu luật khi gặp lần đầu. [Ghi lại lần đầu gặp khóa và vùng che có gợi ý nào không.]
- Bước quay về màn hình chính. Giảm số nút trên popup thắng nhưng thêm một điểm gián đoạn giữa các màn.
- Áp lực thua kéo theo mất heart. Game quảng bá chill nhưng thua vẫn tốn heart và 4-5 phút công sức, nên áp lực chuyển từ thời gian sang tài nguyên.

## Đề xuất cải tiến

[Chọn 1-2 đề xuất và làm kỹ, mỗi đề xuất cần: vấn đề, giải pháp, mockup hoặc sơ đồ, chỉ số kiểm chứng.]

Hướng gợi ý:

- Bảng xếp hạng thêm tiêu chí hiệu quả (ít lần thua, ít booster đã dùng) bên cạnh số level.
- Cơ chế an ủi sau khi thua ở màn hard, như coin nhỏ hoặc một booster lẻ giá thấp.
- Gợi ý theo nhịp cho obstacle mới, chỉ hiện ở lần đầu gặp.
- Nút “Next level” nhỏ trên popup thắng, đo tỷ lệ tiếp tục chơi và tỷ lệ chạm vào sự kiện.

## Bài học áp dụng cho thiết kế của tôi

[Viết sau cùng, khoảng 3-4 ý ngắn.]

## Bảng phân tích dữ liệu trải nghiệm (ngôi thứ nhất)

Bên dưới là các ghi nhận khi tôi chơi đến level 71, kèm phân tích tương ứng. Tách từng hạng mục thành các khối nội dung giúp dễ đọc hơn trên màn hình nhỏ; nhãn cuối mỗi khối phân biệt dữ liệu quan sát với suy luận.

### Core loop

- **Dữ liệu ghi nhận:** Tôi chọn hộp màu, kiến đi theo viền màn chơi rồi vào lấy khối pixel đúng màu mang về. Hàng chờ có 5 ô.
- **Phân tích:** Kiến đi theo viền giúp màn chơi gọn, không hỗn loạn, hợp với pillar thư giãn.
- **Loại:** Quan sát + suy luận

### Onboarding

- **Dữ liệu ghi nhận:** Level đầu dạy cách chơi bằng việc cho hộp kiến và kiến di chuyển lấy pixel.
- **Phân tích:** Người chơi học bằng cách nhìn và làm, không cần giải thích dài.
- **Loại:** Quan sát + suy luận

### Obstacle

- **Dữ liệu ghi nhận:** Hidden box (lv8), box dính nhau (lv14), hidden food (lv26), khóa và chìa (lv47), vùng pixel bị che (lv61). Từ khoảng lv26, obstacle mới không còn popup hướng dẫn.
- **Phân tích:** Khoảng cách giữa các obstacle là 6, 12, 21, 14 level, nên mỗi lớp ràng buộc mới có thời gian để làm quen. Việc bỏ popup giữ tinh thần tự khám phá nhưng có rủi ro người chơi không hiểu luật.
- **Loại:** Quan sát + suy luận

### Booster

- **Dữ liệu ghi nhận:** Extra slot (lv3, 1600 coin), shuffle (lv6, 1400), pick up (lv9, 1600), tornado (lv16, 1800).
- **Phân tích:** Các booster mở sớm, trước khi độ khó tăng, và có giá cao so với thu nhập coin.
- **Loại:** Quan sát + suy luận

### Thưởng coin

- **Dữ liệu ghi nhận:** Thắng màn nhận 20 coin (thường), 60 coin (hard), 100 coin (super hard). Không có reward ads sau màn chơi nên thưởng cố định.
- **Phân tích:** Chỉ dựa vào thắng màn, một booster 1400-1800 coin cần khoảng 70-90 màn thường, 24-30 màn hard hoặc 14-18 màn super hard.
- **Loại:** Quan sát + tính toán

### Hồi heart

- **Dữ liệu ghi nhận:** Tối đa 5 heart, hồi 1 heart sau 20 phút. Hồi full bằng 800 coin, hoặc xem reward ads để hồi 1 heart.
- **Phân tích:** Áp lực chuyển từ thời gian sang tài nguyên: thua mất heart, hết heart thì chờ hoặc tiêu coin.
- **Loại:** Quan sát + suy luận

### Thời lượng màn và điểm thua

- **Dữ liệu ghi nhận:** Mỗi màn về sau dài khoảng 4-5 phút (không x2). Tôi thua chủ yếu ở màn hard và super hard, thường chơi lại 1-3 lần thì qua.
- **Phân tích:** Thua tốn 1 heart cộng 4-5 phút công sức, nên cảm giác tiếc lớn hơn vẻ ngoài chill của game.
- **Loại:** Quan sát + suy luận

### Nút x2

- **Dữ liệu ghi nhận:** Giá 1600 coin. Dạng bật tắt: thời gian chỉ đếm khi bật, tắt thì thời gian còn lại được giữ để đếm tiếp. Hết thời gian, bấm vào nút mới hiện popup mua. Xem quảng cáo thưởng được 8 phút, mua bằng coin được 25 phút.
- **Phân tích:** Game tạo nhu cầu không muốn chờ rồi bán giải pháp theo hai mức giá. Thiếu coin thì người chơi phải chơi thêm để đủ, kéo theo thêm session và interstitial.
- **Loại:** Quan sát + suy luận

### Interstitial

- **Dữ liệu ghi nhận:** Xuất hiện mỗi level, từ sau lv15. Chỉ hiện khi thắng và sang màn mới, không hiện khi thua và chơi lại.
- **Phân tích:** Với màn dài 4-5 phút, quảng cáo giống một khoảng nghỉ. Game tránh chặn người chơi đúng lúc họ muốn thử lại.
- **Loại:** Quan sát + suy luận

### Luồng sau màn thắng

- **Dữ liệu ghi nhận:** Từ sau lv10, thắng xong game đưa tôi về màn hình chính thay vì sang màn tiếp theo.
- **Phân tích:** Giả thuyết: để hướng người chơi tới sự kiện và tính năng mới, đồng thời bỏ nút next level và home cho popup thắng gọn hơn. Cái giá là thêm một lần chạm và một khoảng gián đoạn.
- **Loại:** Suy luận

### Team

- **Dữ liệu ghi nhận:** Mở ở lv21. Gia nhập nhóm người chơi và đua thành tích với các team khác.
- **Phân tích:** Xây dựng cộng đồng và động lực xã hội.
- **Loại:** Quan sát + suy luận

### Collection

- **Dữ liệu ghi nhận:** Mở ở lv71. Thu thập thẻ theo sự kiện, đủ thẻ trong một chủ đề thì nhận thưởng. Đủ tất cả thẻ thì nhận quà cuối gồm coin, 5 booster mỗi loại và biểu tượng sự kiện.
- **Phân tích:** Tôi đoán đây là sự kiện theo mùa. Theo giá cửa hàng, quà cuối lớn hơn rất nhiều so với 20-100 coin mỗi màn thắng (ước lượng khoảng 32.000 coin, cần kiểm tra lại), cho thấy nguồn tài nguyên lớn nằm ở meta.
- **Loại:** Quan sát + ước lượng

### Pass

- **Dữ liệu ghi nhận:** Có phần thưởng: booster, coin, không mất heart 15 phút, x2 trong 5 hoặc 10 phút. Giá trị phần thưởng tăng khi mua pass VIP.
- **Phân tích:** Tạo động lực chơi tiếp và là một đường bán hàng khác, trên những thứ game đang làm khan hiếm.
- **Loại:** Quan sát + suy luận

### Event

- **Dữ liệu ghi nhận:** Phần thưởng gồm coin, booster, x2 và vô hạn heart trong một khoảng thời gian.
- **Phân tích:** Vô hạn heart có thời hạn tạo cảm giác phải tận dụng hết, nên khuyến khích tôi chơi dày hơn và tăng số session.
- **Loại:** Cảm nhận cá nhân

### Leaderboard

- **Dữ liệu ghi nhận:** Xếp hạng theo số level đã hoàn thành.
- **Phân tích:** Đánh vào người thích leo top. Nhưng thứ hạng đo thời gian chơi và khả năng dùng booster nhiều hơn là kỹ năng giải đố.
- **Loại:** Suy luận

### Cơ chế hỗ trợ UI

- **Dữ liệu ghi nhận:** Hàng chờ tự dồn để đặt vừa box dính nhau. Cột box tự xích lại giữa khi một cột hoàn thành. Có tua nhanh khi đã sort xong.
- **Phân tích:** Giảm ma sát và giữ bố cục luôn gọn, phục vụ pillar thư giãn.
- **Loại:** Quan sát + suy luận

### Hướng kinh doanh

- **Dữ liệu ghi nhận:** Coin khan, giá vật phẩm cao, quà lớn nằm ở pass, event, collection.
- **Phân tích:** Các dấu hiệu nghiêng về IAP hơn IAA. Giả thuyết đối lập: coin khan cũng bảo vệ ý nghĩa của các màn khó. Chưa có dữ liệu về gói IAP để kết luận.
- **Loại:** Suy luận

### Nguồn tham khảo

- AppMagic, “Top 10 Hybridcasual Puzzles Q3 2026”, đăng ngày 12/11/2026.
- Ghi chú chơi game trực tiếp của tác giả, đến level 71.
