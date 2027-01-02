// lịch sử cập nhật, dùng chung cho màn đăng nhập và trong game. Bản mới nhất đứng đầu.
(()=>{const N=[
{v:56,t:['Sa bàn','The War Table'],g:[
[['Mới','New'],[
['Chiến trường trở lại thành một tấm sa bàn: rìa bản đồ là rìa sa bàn, ngoài ra chỉ còn bóng tối. Mưa, tuyết, sương chỉ có bên trong.','The battlefield is a war table again: the edge of the board is the edge of the map, with only darkness beyond. Rain, snow and fog stay inside.'],
['12 bản đồ mới: Kênh Halvern, Bến chài Santel, Nhà ga Brennick, Sân bay Orvik, Thị trấn Orlen, Ốc đảo Hazmir, Trại Mahabi, Kho dầu Qasil, Đồng lúa Nandari, Rừng thông Tsirin, Bán đảo Seira, Khu công nghiệp Dorak.','12 new maps: Halvern Canal, Santel Fishing Harbor, Brennick Station, Orvik Airfield, Orlen Town, Hazmir Oasis, Mahabi Camp, Qasil Oil Terminal, Nandari Rice Fields, Tsirin Pinewoods, Seira Peninsula, Dorak Industrial Park.'],
['Tàu chạy ngoài khơi và trên kênh, đường ray cắt ngang chiến trường, cầu nâng, hải đăng, giếng mỏ, nhà vòm máy bay.','Ships pass offshore and along the canal, railways cross the battlefield, and you will find a lift bridge, a lighthouse, a mine headframe and aircraft hangars.']]],
[['Cải thiện','Improvements'],[
['8 bản đồ cũ được quy hoạch lại: làng có vườn sau nhà, đường nối liền nhau, không còn nhà hay sân đè lên đường. Cảng băng Skarn, Đồn biên Sorrano, Rừng Yaruma, Vịnh Ulvsund, Hành lang Zarnow, Bến sông Dravna, Đồng mỏ Karsk, Cao nguyên Tellun.','8 older maps replanned: villages have back gardens, roads connect, and no house or yard sits on a road. Skarn Ice Port, Sorrano Border Post, Yaruma Jungle, Ulvsund Bay, Zarnow Corridor, Dravna Riverside, Karsk Coalfields, Tellun Heights.'],
['Lính không còn kẹt ở thành cầu: trèo qua hẳn hoi, hoặc đi vòng ra đầu cầu. Xe chỉ lên xuống cầu ở hai đầu.','Soldiers no longer get stuck on bridge railings: they climb over properly or walk around to the end. Vehicles only enter and leave a bridge at its ends.'],
['Sông nào cũng có ít nhất hai lối qua: thêm cầu, chỗ lội, hoặc đường vòng trên bờ.','Every river now has at least two ways across: another bridge, a ford, or a land route around.']]]]},
{v:55,t:['Bản năng sống còn','Survival Instinct'],g:[
[['Mới','New'],[
['Lính có phản xạ sinh tồn: đạn sượt qua thì rụt cổ, khựng lại, nằm xuống. Lính mới có người đứng đờ ra, đồng đội phải lay dậy. Nổ gần thì ù tai, không nghe tiếng hô.','Soldiers have survival reflexes: near misses make them flinch, stop and drop. Some rookies freeze until a teammate shakes them. Close blasts leave them deaf to shouted calls.'],
['Mỗi mối nguy một cách xử lý: tránh bắn tỉa, chờ súng máy thay đạn mới lao lên, chạy khỏi vùng pháo rơi, tản ra khi drone lao xuống, đứng im khi có mìn hoặc pháo sáng, ra khỏi nhà sắp sập.','Each threat gets its own response: dodging snipers, rushing while the machine gun reloads, running clear of artillery, scattering from diving drones, freezing for mines and flares, leaving buildings before they collapse.'],
['Cứu người là việc của cả tổ: vài người ghìm kẻ đang bắn, một người ra kéo. Nguy hiểm quá thì ném dây kéo vào.','Rescue is a team job: a few soldiers pin the shooter while one drags the wounded. If it is too dangerous, they throw a rope and pull.'],
['Xe tăng bắn xong lùi vào chỗ khuất nạp đạn rồi mới ló ra. Xe nhẹ không đấu mặt với xe tăng mà tung khói, vòng sang hông. Bị tên lửa ngắm thì phóng khói, bắn trả rồi lùi.','Tanks fire, back into cover to reload, then come out again. Light vehicles no longer face tanks head-on: they smoke and circle to the side. Crews answer a missile with smoke, return fire and a retreat into cover.'],
['Bộ binh bám xe: chọn đội bộ binh rồi bấm chuột phải vào xe của mình. Từ đó chỉ cần ra lệnh cho xe, xe tự đi vừa sức bộ binh. Có nút tách bộ binh ra.','Infantry can follow vehicles: select a squad and right-click one of your vehicles, then just command the vehicle. It keeps to walking pace, and a button splits them again.'],
['Lệnh Gọng kìm: trung tuyến ghìm địch, hai cánh vòng ra hai bên, chờ nhau rồi cùng đánh.','Pincer order: the center pins while both wings swing around, wait for each other and attack together.'],
['Chữ vàng trên đầu đội cho biết vì sao lính vừa đổi ý.','Yellow text above a squad tells you why it just changed its mind.'],
['Kính nhìn đêm và ảnh nhiệt: nút dưới bản đồ nhỏ hoặc phím J.','Night vision and thermal view: the button under the minimap, or J.']]],
[['Cải thiện','Improvements'],[
['Vào doanh trại và vào trận không còn làm trình duyệt báo treo. Hình quân được giữ lại trên máy cho lần sau.','Entering camp and entering battle no longer make the browser report a frozen page. Unit pictures are kept on your device for next time.'],
['Đội đứng yên không lý do thì tự tìm đường khác, lùi ra vòng lại, hoặc đi tới chỗ gần nhất tới được.','A squad that stands still for no reason now finds another route, backs out and goes around, or heads for the nearest spot it can reach.'],
['Tuyết bám trên xe, vệt xích lộ đất nâu, tuyết tan quanh xe cháy. Mảnh cháy văng ra, sóng nổ thổi bạt khói, hàng rào đổ, bụi bốc quanh xe tăng khi bắn.','Snow settles on vehicles, tracks expose brown earth and snow melts around burning wrecks. Burning debris flies, blasts push smoke away and knock fences down, and dust kicks up around firing tanks.'],
['Tháp pháo văng ra thành chỗ nấp. Lính cũ ló ra nhanh rồi thụp ngay, lính mới núp lâu và hay bắn mù.','Blown-off turrets become cover. Veterans peek and duck fast, while rookies hide longer and blind-fire more.']]]]},
{v:54,t:['Trí khôn chiến trường','Battlefield Minds'],g:[
[['Mới','New'],[
['Đội trưởng biết cân nhắc: gặp địch thì so bốn cách (xung phong, đánh vòng, ghìm và gọi đồng đội, lui lại), chọn một và báo lý do. Các đội tự hẹn nhau: đội này bắn che, đội kia mới xông lên.','Squad leaders weigh four options on contact (charge, flank, pin and call for help, fall back), pick one and tell you why. Squads team up: one fires cover, then the other moves.'],
['Tin thấy địch phải báo về bằng bộ đàm, mất vài giây. Mất đội trưởng hoặc bị gây nhiễu thì chậm hơn. Nhìn từ xa có thể nhầm loại và số quân.','Sightings travel by radio and take a few seconds, longer if the leader is down or the squad is jammed. From far away, type and numbers can be wrong.'],
['Lệnh liều thì đội trưởng hỏi lại: xin khói, xin pháo, đi vòng hay cứ đi. Bật "Chấp hành bằng mọi giá" thì họ đi ngay.','Leaders question reckless orders: smoke first, artillery first, go around, or go anyway. With "Obey at all costs" on, they just go.'],
['Tướng địch có cá tính riêng: nghi binh, dồn một mũi, giả thua để phục kích, hoặc đánh chắc. Bạn cũng nghi binh được bằng một cánh quân, trong Bản đồ tác chiến.','Enemy generals have personalities: feints, one big thrust, a fake retreat into an ambush, or steady play. You can feint too, with any wing, from the Tactical map.'],
['Đội đánh lâu thì mệt: đi chậm, bắn kém hơn. Đội còn sức sẽ lên thay. Quân nhớ chỗ gây thiệt hại nặng ở round trước để tránh, tung khói hoặc nã trước.','Squads tire in long fights, moving slower and shooting worse, and fresh squads relieve them. Troops remember where they were hit hard last round and avoid, smoke or shell it first.'],
['Cuối round xem lại những quyết định đổi cục diện nhất trên bản đồ.','After each round, replay the decisions that changed it most on a map.']]],
[['Cải thiện','Improvements'],[
['Lệnh đánh một mục tiêu: xe tăng và mọi đội tự đi tới chỗ bắn được thay vì đứng yên. Bộ binh không còn đuổi theo trực thăng khi địch dưới đất vẫn còn.','Orders to attack a target: tanks and all squads now drive to a firing position instead of standing still. Infantry no longer chases helicopters while ground enemies remain.'],
['Chi viện cân lại: mỗi loại mạnh ở một việc. Chỉ chuột vào để xem nên gọi khi nào. Biệt kích dù còn 5 người và không còn quá khỏe.','Support calls rebalanced so each one has its own job. Hover to see when to call it. The commando drop is now 5 soldiers and no longer overpowered.'],
['Kết thúc round hiện rõ thắng hay thua. Câu hỏi của cấp dưới gọn hơn và nằm cao hơn.','The end of a round now clearly shows who won. Questions from your officers are smaller and sit higher.'],
['Mua nhanh tính theo điều bạn đã biết: quân địch đã lộ, địa hình, thời tiết.','Quick buy now uses what you know: revealed enemy units, terrain and weather.'],
['Tù binh được hỏi ngay tại chỗ. Bỏ giới hạn đạn.','Prisoners are questioned on the spot. The ammo limit is gone.'],
['Chống tăng chờ xe quay sườn mới bắn, bắn tỉa nhắm đội trưởng trước, súng máy dời chỗ trước khi pháo tới. Lính nhặt súng máy của đồng đội đã ngã và băng bó cho nhau.','Anti-tank teams wait for a side shot, snipers go for leaders first, machine guns move before artillery lands. Soldiers pick up a fallen gunner’s weapon and bandage each other.']]]]},
{v:53,t:['Tổng tư lệnh','Supreme Commander'],g:[
[['Mới','New'],[
['Ra lệnh một lần cho cả quân: bấm là chạy, hoặc kéo nút lệnh ra chiến trường để chỉ hướng. Quân tự chia thành cánh trái, trung tuyến, cánh phải, hỏa lực và dự bị, mỗi cánh nhận phần việc của mình.','One order for the whole army: click to run it, or drag the order button onto the field to set the direction. The army splits into left wing, center, right wing, fire support and reserve, each with its own job.'],
['Lệnh riêng của từng đội nay bổ sung cho lệnh toàn quân. Nút "Tất cả theo lệnh tôi" đưa mọi đội về lệnh chung.','Squad orders now add to the army order instead of breaking it. "Everyone on my order" brings every squad back to the shared order.'],
['Bản đồ tác chiến (phím M): chỉ có các cánh quân, mũi tên và tuyến địch, chỉ huy được cả trận từ đây.','Tactical map (M key): only wings, arrows and the enemy line. You can command the whole battle from it.'],
['Cấp dưới báo về và xin quyết định. Không trả lời thì họ tự quyết theo lệnh toàn quân. Cuối trận có tổng kết số lệnh.','Officers report in and ask for decisions. With no answer, they decide by the army order. A count of orders appears at the end of the battle.'],
['Lính giải tù binh về sau, tù binh khai ra chỗ địch đang giấu.','Soldiers escort prisoners to the rear, and prisoners reveal where the enemy is hiding.'],
['Đạn của bộ binh có hạn: gần hết thì bắn dè, rồi ra nhặt đạn quanh đó.','Infantry ammo is limited: soldiers fire sparingly when low, then go out to scavenge.'],
['Nhà sập để lại mảng tường vỡ, lính nấp sau được.','Collapsed houses leave broken walls that soldiers can hide behind.']]]]},
{v:52,t:['Chiến trường thật','True Battlefield'],g:[
[['Mới','New'],[
['Cả 20 bản đồ được bố trí lại: làng có lõi và đường vòng, nhà quay mặt ra phố, đường nối tới nơi, ruộng, đồi, hào đúng chỗ. Hình ảnh giữ nguyên.','All 20 maps were laid out again: villages with a core and ring roads, houses facing the street, roads that lead somewhere, fields, hills and trenches where they belong. The look stays the same.'],
['Cầm lái xe tăng: bấm vào xe rồi chọn Cầm lái. Có kính ngắm, súng máy, kính nhiệt ban đêm.','Drive a tank: tap it and choose Drive. Gunner sight, machine gun and night thermal included.'],
['Xe hỏng theo từng người và từng bộ phận, xem trên hình trong suốt của xe. Xe bị bỏ lại thì bộ binh hai phe có thể lên chiếm.','Vehicles break down by crew member and by part, shown on a see-through picture. Abandoned vehicles can be captured by either side.'],
['Kíp xe tự ra nối xích, xe tăng cán bẹp xe con, các xe cùng dựng tường khói, công binh bắn dây nổ mở lối qua bãi mìn.','Crews climb out to fix tracks, tanks flatten cars, vehicles raise a smoke wall together, engineers fire line charges through minefields.'],
['Mạng bộ đàm ở góc màn hình: bấm vào dòng chữ để bay tới chỗ đó.','Radio net in the corner of the screen: tap a line to fly there.'],
['Thời tiết đổi giữa trận: sương dày thì trực thăng phải đáp, mưa to thì xe bánh lốp sa lầy, xe xích kéo ra.','Weather changes mid-battle: thick fog grounds helicopters, heavy rain bogs wheeled vehicles until a tracked one tows them.']]],
[['Cải thiện','Improvements'],[
['Lính có nhiều khuôn mặt khác nhau. Súng dựng lại theo súng thật, tay cầm súng không còn méo.','Soldiers have many different faces. Guns were rebuilt after real ones and arms no longer bend out of shape.'],
['Lên xuống xe bọc thép như thật: mở cửa sau, bám thành cửa bước vào, xuống từng người một rồi quỳ cảnh giới.','Boarding an armored carrier looks real: the rear door opens, soldiers grip the frame to climb in, and step out one by one to kneel and cover.'],
['Khí tài ghi tên thật, ví dụ T-72A, M1A2 Abrams, BMP-3.','Equipment now carries real names such as T-72A, M1A2 Abrams and BMP-3.'],
['Mưa nhẹ lại. Đất ướt thành bùn, vũng nước soi bóng. Bom đạn khoét cỏ, tuyết lộ đất.','Rain is lighter. Wet ground turns to mud with reflecting puddles. Shells and bullets tear grass and snow down to bare earth.'],
['Ra lệnh thì hiện bóng mờ chỗ quân sẽ đứng. Đội trưởng ngã thì lệnh tới chậm vài giây. Nghe tiếng bom rít là lính nằm xuống.','Orders show faint figures where troops will stand. When a squad leader falls, orders arrive a few seconds late. Soldiers drop when they hear bombs coming.']]]]},
{v:51,t:['Bão lửa','Fire and Storm'],g:[
[['Mới','New'],[
['Toàn bộ xe và máy bay có bề mặt mới: rằn ri ba màu, mép sơn tróc, vệt nước, bùn bám. Dáng xe chỉnh lại theo số đo xe thật.','Every vehicle and aircraft has a new surface: three-tone camouflage, chipped paint, water streaks and mud. Shapes were corrected to match real dimensions.'],
['Cháy nổ dựng từ mô phỏng dòng khí: cầu lửa cuộn lên, ngọn lửa và khói cuộn thật.','Explosions now come from a real gas simulation: rolling fireballs, living flames and billowing smoke.'],
['Mưa xối xả, bão có sấm sét. Sét đánh gần làm sáng rực cả vùng. Map tuyết có lúc bão tuyết bay mù trời.','Downpours and thunderstorms. A close lightning strike lights up the whole area. The snow map now has blizzards that come and go.'],
['Ngoài tầm quan sát, cảnh dịu màu đi một chút. Địch chưa bị phát hiện chỉ hiện biển đỏ dấu hỏi ở chỗ áng chừng; mất dấu thì nhớ loại quân và chỗ thấy cuối.','Ground outside your sight is slightly muted. Undetected enemies show only as a red question mark near their position; once lost, the marker remembers their type and last known spot.']]],
[['Cải thiện','Improvements'],[
['Tông màu mới, nắng thấp, bóng dài, bớt vàng.','New color mood with low sun and long shadows.'],
['Tiếng mưa, gió bão, sấm, lửa cháy, xích xe, tháp pháo quay, nạp đạn pháo, bước chân trên tuyết và bùn.','Sounds for rain, storm wind, thunder, fire, tank tracks, turret drives, cannon reloading, and footsteps in snow and mud.'],
['Xích xe nằm đúng trên mặt đất, cỏ dưới gầm xe rạp xuống.','Tank tracks sit properly on the ground and grass under vehicles is flattened.'],
['Ảnh bề mặt lính gọn lại còn 1K, quần áo và trang bị rõ khối hơn.','Soldier textures are now a lighter 1K with deeper folds and gear.'],
['Màn đăng nhập giữ cố định bài nhạc bạn đã gắn trên máy này.','The login screen always plays the music you set on this device.']]]]},
{v:50,t:['Quý từng mạng lính','Every Life Counts'],g:[
[['Mới','New'],[
['Lính ưu tiên chỗ nấp: ló lên bắn, thụp xuống, giơ súng bắn mù. Đạn địch phần lớn găm vào tường, bao cát. Bắn tỉa là thứ đáng sợ nhất với người đang nấp.','Soldiers fight from cover: lean up to fire, duck, hold the gun over the wall and fire blind. Most enemy bullets hit the wall or sandbags. Snipers are what people in cover fear most.'],
['Muốn băng qua chỗ trống hay đánh nhà thì chờ đủ người, chỉ huy hô rồi cả đội cùng chạy.','Before crossing open ground or storming a house the squad waits for everyone, the leader shouts, and all of them run together.'],
['Phóng gần sẽ thấy lính nói chuyện: báo địch, thay đạn, kêu cứu, nhắc lại lệnh của bạn, đáp “Rõ!”.','Zoom in to read soldiers talking: calling out enemies, reloading, crying for help, repeating your orders, answering “Copy that!”.'],
['Bến lội qua sông ở Rừng Yaruma, Song thành Arven, Ruộng bậc Namdhar; suối ở Hành lang Zarnow và Vĩ tuyến Doraek lội được cả dòng.','River fords on Yaruma Jungle, Arven and Namdhar; the streams on Zarnow and Doraek can be waded anywhere.'],
['Vũng nước, gợn sóng, nước bắn dưới chân, sóng khi xe tăng xuống sông.','Puddles, ripples, splashes underfoot and waves when a tank enters the river.'],
['Học thuyết Biển người và kiểu Đánh nhanh: nhiều đội cùng xung phong theo đợt.','Human Wave doctrine and Fast Attack: several squads charge together in waves.']]],
[['Cải thiện','Improvements'],[
['Trận đánh chậm hơn, lính ít chết vô ích hơn. Đội yếu thế lùi từng tổ, bắn che cho nhau.','Battles are slower and fewer soldiers die for nothing. Outgunned squads fall back by teams, covering each other.'],
['Đội đang nghỉ quây vòng, mỗi người canh một hướng.','Resting squads form a circle and watch every direction.'],
['Đánh nhà: dọn sạch tầng dưới, tập trung ở cầu thang rồi mới lên tầng.','House fights: clear the ground floor, gather at the stairs, then go up.'],
['Xe tăng đứng yên xoay tháp pháo để bắn. Muốn đổi hướng thì xoay tại chỗ rồi mới chạy, đang chạy thì lượn vòng rộng.','Tanks stand still and turn the turret to fire. To change direction they pivot first, then drive; on the move they turn in wide arcs.'],
['Hố bom, xác xe và bờ sông cũng là chỗ nấp.','Craters, wrecks and river banks also work as cover.'],
['Động tác nối nhau mượt hơn, lính giật mình che đầu khi nổ gần, ngã theo hướng và lực đạn.','Smoother transitions; soldiers flinch and cover their heads near explosions and fall with the direction and force of the shot.'],
['Nền tiếng pháo xa, tiếng vọng, tiếng lội nước.','Distant battle ambience, echoes and wading sounds.']]]]},
{v:49,t:['Từng căn nhà','House by House'],g:[
[['Mới','New'],[
['Lính đánh nhà từng bước: áp sát hai bên cửa, đạp cửa hoặc đặt thuốc nổ, ném lựu đạn, dọn tầng dưới rồi lên cầu thang dọn tầng trên. Đội tới sau vẫn chiếm lại được.','Squads take buildings step by step: stack up by the door, kick it in or blow it, throw grenades, clear the ground floor, then the stairs. Latecomers can retake the building.'],
['Rocket và thuốc nổ khoét thủng tường, làm choáng người bên trong và mở thêm lối vào.','Rockets and charges tear holes in walls, stun the people inside and open another way in.'],
['Góc nhìn thứ nhất: tự đi vào nhà qua cửa, lỗ tường hoặc cửa sổ (Space). E để đạp cửa, T để gắn thuốc nổ.','First person: walk in through doors and wall holes, or climb a window (Space). E kicks a door, T places a charge.'],
['Xe chở quân hạ cửa sau cho lính lên xuống. Gần địch thì xe tìm chỗ khuất trước khi đổ quân.','Troop carriers drop the rear ramp to load and unload. Near the enemy they look for cover first.'],
['Cỏ dày, có hoa, rạp xuống dưới bánh xe.','Thick grass with flowers that flattens under vehicles.']]],
[['Cải thiện','Improvements'],[
['Mỗi người lính chạy một nhịp riêng, tay súng vững hơn, ngã theo nhiều kiểu tùy hướng trúng đạn.','Every soldier runs to their own rhythm, holds the gun steadier and falls differently depending on where they were hit.'],
['Bánh xe quay, xích chạy, từng bánh nhún theo mặt đất. Máy bay nghiêng cánh khi đổi hướng.','Wheels turn, tracks run and each wheel follows the ground. Planes bank into turns.'],
['Vòng chọn quân và vòng tầm bắn. Nhãn tên tránh bảng thông tin.','Selection rings and weapon range rings. Unit labels keep clear of the panels.'],
['Nhà sập để lại đống gạch vụn và tường gãy lởm chởm, không còn những tấm to nhọn.','Collapsed houses leave real heaps of brick and jagged walls instead of big sharp slabs.'],
['Khói cũ tan dần, xác xe mờ đi sau một lúc.','Old smoke thins out and wrecks fade away after a while.']]],
[['Sửa lỗi','Fixes'],[
['Hàng rào giờ chặn người, phải nhảy hoặc trèo qua.','Fences now block people; jump or climb over them.'],
['Quân không còn nhìn và bắn xuyên vật cản.','Units no longer see or shoot through obstacles.'],
['Cầu sập từ từ thành hai nửa, quân trên cầu trượt theo. Mặt cầu không còn bị kéo sọc.','Bridges break in two and take whoever is on them down. The striped deck texture is gone.'],
['Hết tường vô hình trên cầu, hết lính đứng im sau khi đã chết.','No more invisible walls on bridges or dead soldiers left standing.']]]]},
{v:48,t:['Sương mù chiến trường','Fog of War'],g:[
[['Mới','New'],[
['Trận nào cũng có sương mù thông tin: quân địch chỉ hiện khi có người, xe hoặc drone nhìn thấy. Chỗ nghi có địch được đánh dấu hỏi.','Every battle now has fog of war: enemies only show while a soldier, vehicle or drone can see them. Suspected positions carry a question mark.'],
['Trinh sát trước trận: Radar, công nghệ Ảnh vệ tinh, tổ trinh sát và mục mới trong kế hoạch tác chiến quyết định bạn biết trước bao nhiêu phần đội hình địch.','Pre-battle scouting: Radar, the Satellite images tech, recon teams and a new battle plan option decide how much of the enemy you know before it starts.'],
['Từng người trong tổ trinh sát tự thả drone từ đầu trận. Drone nổ hoặc rơi thì 20 giây sau mới thả được chiếc khác. Bạn cũng có thể nhận lái một chiếc đang bay.','Every member of a recon team launches drones on their own from the first minute. After losing one, the next is ready in 20 seconds. You can also take over a drone already in the air.'],
['Mỏ có đơn vị tinh nhuệ trấn giữ: khó hơn hẳn, tài nguyên gấp 2,6 lần và thêm thẻ bộ phận.','Mines held by elite units: far harder, with 2.6 times the resources and extra part cards.'],
['Bản đồ trong góc nhìn thứ nhất: bấm M. Bảng nút điều khiển: bấm H.','Map in first person: press M. Controls: press H.'],
['Cài đặt có mục Xem thử toàn bộ bản đồ: bay nhìn hoặc đi bộ, thấy chỗ sai thì ghi lại.','Settings now let you look around every map, from above or on foot, and mark anything that looks wrong.'],
['Màn đăng nhập cho chọn nhạc riêng từ máy bạn.','The login screen can play a music file from your own device.']]],
[['Cải thiện','Improvements'],[
['Hào che chắn thật: đạn bắn thẳng từ ngoài không chạm được người ngồi trong hào. Muốn đánh bật phải dùng lựu đạn, pháo, drone hoặc nhảy xuống hào.','Trenches give real cover: direct fire from outside cannot reach troops down in one. Use grenades, artillery and drones, or jump in after them.'],
['Khói chặn tầm nhìn. Địch mất dấu bạn hoặc chỉ bắn bừa vào khói.','Smoke blocks sight. Enemies lose you, or fire blindly into it.'],
['Bộ binh sống lâu hơn trước súng thường, tự nhảy xuống hào khi bị bắn, và phải mất một lúc mới phát hiện ra đối phương.','Infantry last longer against small arms, jump into trenches under fire, and take time to spot each other.'],
['Địch chủ động tấn công hơn, bớt ngồi yên cố thủ.','The enemy attacks more and sits still less.'],
['The Rebel mạnh hơn ở mọi cấp mỏ và mạnh lên theo bạn.','The Rebel are stronger at every mine and grow along with you.'],
['Xe chạy bên ngoài hào và vượt hào theo hướng vuông góc.','Vehicles stay out of trenches and cross them head-on.'],
['Lệnh Vào nhà gần đổi thành Vào chỗ nấp vững nhất, chọn cả nhà lẫn hào.','The Enter nearest house order is now Take the best cover nearby, and picks trenches as well as houses.'],
['Mức đồ họa cao nhất nhẹ hơn khi chơi ở 60 khung hình.','The highest graphics setting is lighter at 60 frames per second.']]],
[['Sửa lỗi','Fixes'],[
['Đạn bay đúng tâm ngắm khi ngắm bắn. Trước đây đạn xuất phát từ góc nhìn chỉ huy trên cao nên bắn không trúng ai.','Shots now land where the sight points. They used to start from the commander view high above, so nothing was ever hit.'],
['Đi được lên các tấm ván, mái che bắc qua hào.','You can walk on the covers and planks laid across trenches.'],
['Hạ drone bằng phím C, không còn mở nhầm hộp thoại của trình duyệt.','Lower the drone with C, which no longer opens a browser dialog.']]]]},
{v:47,t:['Dưới nòng súng','Down the Barrel'],g:[
[['Mới','New'],[
['Kíp xe có thể sống sót khi xe bị bắn cháy, nhảy ra và chiến đấu tiếp như lính súng trường.','Crews can survive a burning vehicle, bail out and keep fighting as riflemen.'],
['Drone cảm tử chỉ điểm địch cho toàn quân: địch bị đánh dấu lộ diện và trúng đạn đau hơn.','Strike drones mark targets for the whole army: marked enemies are revealed and take more damage.'],
['Bộ binh biết vòng sang bên để bắn chéo cánh sẻ. Địch bị bắn từ hai hướng thì chỗ nấp kém tác dụng.','Infantry move out to the flank to catch the enemy in a crossfire. Cover protects far less against fire from two sides.'],
['Đoàn tàu quân sự mới: toa mở đường, đầu máy, toa chở quân, toa phòng không và xe tăng phủ bạt.','New military train: guard car, locomotive, troop car, anti-air car and tarped tanks on flatcars.'],
['Nhạc nền ở màn đăng nhập.','Music on the login screen.']]],
[['Cải thiện','Improvements'],[
['Góc nhìn thứ nhất làm lại: súng, tay, kính ngắm, động tác thay đạn và cách ngắm bắn.','First person rebuilt: weapons, hands, sights, reloads and aiming.'],
['Chiến hào mới trên mọi bản đồ có hào: vách đất và ván gỗ, sàn lát, bao cát, mái che.','New trenches on every map that has them: earth and plank walls, duckboards, sandbags and covers.'],
['Xe vượt hào theo hướng vuông góc và chạy phẳng khi lên xuống cầu.','Vehicles cross trenches head-on and stay level when driving on and off bridges.'],
['Bộ binh bám sát sau xe khi tiến, xe chờ lính theo kịp.','Infantry stay tight behind advancing vehicles, and vehicles wait for them.'],
['Lính chạy thấp người và bớt nảy.','Soldiers run lower, with less bounce.'],
['Đường sắt có nền đá, tà vẹt, đường ngang và cột dây.','Railways now have ballast, sleepers, level crossings and telegraph lines.'],
['Khi hai bên lâu không chạm súng, quân địch sẽ chủ động đi tìm.','If neither side finds a fight for a while, the enemy comes looking.']]],
[['Sửa lỗi','Fixes'],[
['Thả biệt kích dù xong, chuột không còn kẹt ở chế độ xoay camera.','After dropping paratroopers, the mouse no longer stays stuck turning the camera.'],
['Người chơi mới thấy tiếng Việt trước, đổi sang tiếng Anh ở màn đăng nhập hoặc trong Cài đặt.','New players start in Vietnamese and can switch to English on the login screen or in Settings.']]]]},
{v:46,t:['Vào vai người lính','Boots on the Ground'],g:[
[['Mới','New'],[
['Vào vai lính súng trường ở góc nhìn thứ nhất: bấm vào một người lính, chọn Nhập vai người lính này. Súng trường, súng lục, dao, lựu đạn; chạy, nhảy, cúi, bò, trèo khỏi hào, vào nhà, lên tầng, lên mái.','Fight as a rifleman in first person: click a soldier and choose Play as this soldier. Rifle, pistol, knife and grenades; sprint, jump, crouch, crawl, climb out of trenches, enter houses, go upstairs and onto the roof.'],
['Cầu trúng bom đạn nặng sẽ sập. Công binh bắc được cầu phao để thông đường.','Bridges collapse under heavy fire. Engineers can lay a pontoon to reopen the way.'],
['Tàu bọc thép có thể chạy ngang trận địa và nổ súng yểm trợ cho bên đang yếu hơn.','An armored train may cross the battlefield, firing in support of the weaker side.'],
['Đèn pha, đèn rọi và pháo sáng cho bản đồ đêm. Bật đèn thì thấy xa, nhưng cũng dễ bị thấy.','Headlights, searchlights and illumination flares on night maps. Light helps you see, and helps others see you.'],
['Ruộng ngô và hướng dương che được người. Xe chạy qua hoặc bom nổ sẽ san phẳng ruộng.','Corn and sunflower fields hide infantry until vehicles or explosions flatten them.'],
['Lính lên mái bằng để bắn xuống.','Infantry can take positions on flat roofs.'],
['Nhà để xe: bộ phận đã lắp hiện ngay trên xe, kéo chuột để xoay xem.','Garage view: fitted parts now show on the vehicle. Drag to look around it.'],
['Lệnh Chấp hành bằng mọi giá: quân giữ lệnh tới cùng, không rút, không hàng.','New order, Obey at all costs: troops carry it out to the end, with no retreat and no surrender.']]],
[['Cải thiện','Improvements'],[
['Bộ binh được lệnh tiến sẽ ưu tiên đi trong hào và đánh dọc theo hào.','Infantry ordered forward now keep to the trenches and clear them bay by bay.'],
['Chiến trường mang dấu bom đạn: gạch vụn, đất cháy, cây trụi, cỏ rạp theo vết xích, khói đen phía chân trời.','Battlefields show the war: rubble, scorched ground, bare trees, crushed grass and smoke on the horizon.'],
['Sau mỗi round, bạn xem nhật ký trận bao lâu tùy ý rồi bấm Tiếp tục.','After each round, take your time with the battle log, then press Continue.'],
['Bỏ màn máy bay ném bom khi thắng trận.','Removed the victory bombing run.'],
['Lính không còn tự đắp ụ đất dưới chân.','Soldiers no longer pile up dirt under their feet.']]],
[['Cân bằng','Balance'],[
['Súng máy phải thay nòng sau khi bắn liên tục.','Machine guns must change barrels after sustained fire.'],
['Tên lửa chống tăng, súng cối và pháo nhiệt áp không bắn được mục tiêu quá gần.','Anti-tank missiles, mortars and thermobaric launchers can no longer hit targets that are too close.'],
['Pháo phản lực đổi chỗ sau mỗi loạt bắn. Pháo nhiệt áp phải dừng hẳn mới bắn.','Rocket artillery relocates after each salvo. Thermobaric launchers must stop before firing.'],
['Tên lửa vác vai cần 1,5 giây khóa mục tiêu.','Shoulder-fired anti-air missiles need 1.5 seconds to lock on.']]]]},
{v:45,t:['Chiến hào','Trench Lines'],l:[
['Hào dài, ngoằn ngoèo, nối thông nhau trên sáu bản đồ; round ở đó cũng dài hơn.','Long, winding, connected trenches on six maps, with longer rounds there.'],
['Từng người lính tự quan sát, tự tìm chỗ nấp và tự phản ứng.','Every soldier now watches, takes cover and reacts on their own.'],
['Trực thăng bay lượn, vào bắn và thoát ly thật hơn.','Helicopters fly, attack and break away more realistically.'],
['Đồi dốc đi lên được, chuyển động lính và xe mượt hơn, thêm mức đồ họa Cực cao.','Climbable hills, smoother soldier and vehicle animation, and a new Ultra graphics level.']]},
{v:44,t:['Xe chạy đúng đường','Straight Ahead'],l:[
['Xe hết đi vòng quanh, biết chờ nhau khi đi hàng dọc.','Vehicles no longer drive in circles and wait their turn in column.'],
['Drone cất cánh an toàn, không đâm vào nhà ngay khi bay lên.','Drones take off safely instead of hitting nearby houses.'],
['Lính bám theo xe đang tiến để nấp.','Infantry use advancing vehicles as cover.']]},
{v:43,t:['Nhẹ máy','Lighter Load'],l:[
['Giảm tải card đồ họa khi hình ảnh vẫn giữ nguyên, đặc biệt ở các màn hình ngoài trận.','Lower graphics card load with the same picture, most of all in the menus.']]},
{v:42,t:['Tầm xa','Long Range'],l:[
['Tầm bắn và tầm nhìn tăng thêm một nửa.','Weapon and sight ranges up by half.'],
['Lính trèo qua tường thấp, tự gỡ khi bị kẹt.','Soldiers climb low walls and free themselves when stuck.'],
['Lắp nhanh và tháo nhanh thẻ bộ phận.','Quick fit and quick remove for part cards.'],
['Âm thanh chiến trường mới. Chọn khóa 30 hoặc 60 khung hình trong Cài đặt.','New battlefield audio. Choose a 30 or 60 FPS cap in Settings.']]},
{v:41,t:['Tiếng nói chiến trường','Voices of the Field'],l:[
['Game có thêm tiếng Anh.','The game is now available in English.'],
['Lính nói chuyện, báo tin và gọi nhau trong trận.','Soldiers talk, report and call out to each other.'],
['Động tác vào ra nhà, lên xuống xe, rút lui có người yểm trợ.','New animations for entering houses and mounting vehicles, and covered retreats.'],
['Drone bay quá xa sẽ mất tín hiệu.','Drones lose signal when they fly too far.']]},
{v:40,t:['Trinh sát','Eyes Forward'],l:[
['Tổ trinh sát mới: phát hiện địch từ xa, đánh dấu cho pháo, mang drone cảm tử.','New recon team: spots enemies from afar, marks them for artillery and carries strike drones.'],
['Tiểu đội súng trường có lính vác súng chống tăng và lựu đạn khói.','Rifle squads now carry an anti-tank launcher and smoke grenades.'],
['Màn khói cho xe và bộ binh. Làm lại doanh trại và nhiều bản đồ.','Smoke screens for vehicles and infantry. Reworked base and maps.'],
['Tài khoản theo tên, giữ tiến trình khi đổi máy.','Accounts by name keep your progress across devices.']]},
{v:39,t:['Đánh trong nhà','House to House'],l:[
['Thấy được lính ở cửa sổ khi họ chiếm nhà.','See your soldiers at the windows of the houses they hold.'],
['Nhà hư hại và sập theo sức nổ.','Houses take damage and collapse depending on the blast.'],
['Điều khiển drone tốt hơn, địch khôn hơn.','Better drone control and a smarter enemy.']]},
{v:38,t:['Không bỏ lại ai','No One Left Behind'],l:[
['Cứu thương kéo đồng đội về chỗ khuất.','Medics drag the wounded into cover.'],
['Mỗi loại pháo có vai trò riêng, bắn theo loạt.','Each artillery type has its own role and fires in salvos.'],
['Xe có thể đứt xích, hỏng máy và được công binh sửa.','Vehicles can lose tracks or engines, and engineers repair them.'],
['Địch thua một round sẽ đổi cách đánh.','The enemy changes tactics after losing a round.']]},
{v:37,t:['Khói lửa','Fire and Smoke'],l:[
['Khói, lửa và vụ nổ làm mới hoàn toàn.','All-new smoke, fire and explosions.'],
['Hai quân xuất phát từ hai góc bản đồ. Tự tay lái drone.','Armies start from opposite corners. Fly drones yourself.'],
['Doanh trại mới.','A new base.']]},
{v:36,t:['Nhịp thép','Steel Rhythm'],l:[
['Xe có giảm xóc, giật khi bắn, xóc trên đất gồ ghề.','Vehicles have suspension, recoil and bounce over rough ground.'],
['Phòng thủ hợp lý hơn: bộ binh nhận chỗ nấp trước, xe đứng cạnh hỗ trợ.','Better defense: infantry take cover first, vehicles support beside them.'],
['Nhật ký quyết định của từng đội.','A decision log for every squad.']]},
{v:35,t:['Phẩm chất thẻ','Card Quality'],l:[
['Thẻ chia theo phẩm chất và màu, thêm hòm thưởng.','Cards come in color-coded quality tiers, plus reward crates.'],
['Chuột phải để ra lệnh, chuột trái để chọn.','Right-click to give orders, left-click to select.'],
['Phiến quân đánh lẻ, gài mìn và dùng drone tự chế.','Rebels fight in small groups with mines and homemade drones.']]},
{v:34,t:['Người lính mới','New Recruits'],l:[['Mẫu lính và quân phục mới, cân bằng lại toàn bộ quân.','New soldier models and uniforms, and a full rebalance.']]},
{v:33,t:['Giữ vững','Hold the Line'],l:[
['Lệnh giữ vị trí, vào nhà phòng thủ và gợi ý chỗ nấp.','Orders to hold and to garrison houses, with cover hints.'],
['Kéo chuột để chọn hướng rải bom. Thêm thẻ bộ phận.','Drag to set the direction of a bomb run. Part cards added.']]},
{v:32,t:['Học thuyết','Doctrine'],l:[['Mỗi học thuyết có lệnh riêng và các nhánh nâng cấp; địa hình ảnh hưởng tới từng loại quân.','Each doctrine has its own orders and branches, and terrain affects every unit.']]},
{v:31,t:['Tổng hành dinh','Headquarters'],l:[
['Bảy khu ở màn chính, ba kế hoạch tác chiến, hệ thống cấp bậc từ Rookie tới Legendary.','Seven areas at home, three battle plans, and ranks from Rookie to Legendary.'],
['Bản đồ ngẫu nhiên mỗi trận.','A random map for every match.']]},
{v:30,t:['Hậu phương','Home Front'],l:[['Xây công trình, nghiên cứu công nghệ, cướp mỏ, nâng quân lên đời II và lắp thẻ đặc biệt.','Build, research, raid mines, upgrade units to Mark II and fit special cards.']]},
{v:29,t:['Trận địa rộng hơn','Wider Battlefields'],l:[['Trận địa rộng hơn một nửa, xe yếu ở hông và sau, thêm mìn chống tăng và mệnh lệnh cho cả quân.','Battlefields half again as large, weak side and rear armor, anti-tank mines and army-wide orders.']]},
{v:28,t:['Áp chế','Suppression'],l:[['Đạn bay sát làm lính phải cúi xuống. Thêm phục kích và khói che tầm nhìn.','Near misses pin soldiers down. Ambushes and sight-blocking smoke added.']]},
{v:27,t:['Những bản đầu tiên','The Early Days'],r:1,l:[
['Hai mươi bản đồ, trực thăng, chi viện từ trên không, thẻ tăng sức giữa các round và những trận tự đánh đầu tiên.','Twenty maps, helicopters, air support, between-round boost cards and the very first auto battles.']]}
];
const S=`.nw46{position:fixed;inset:0;z-index:99990;background:rgba(6,6,5,.72);display:flex;align-items:center;justify-content:center;padding:18px}.nw46>div{width:min(720px,100%);max-height:min(86vh,860px);background:#171714;border:1px solid rgba(241,235,220,.22);border-radius:4px;display:flex;flex-direction:column;color:#ece5d5;text-align:left}.nw46 header{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid rgba(241,235,220,.16)}.nw46 header b{flex:1;font-size:24px;line-height:1.1;font-weight:700;color:#fbf6ea}.nw46 .x46{all:unset;box-sizing:border-box;cursor:pointer;font-size:17px;font-weight:700;padding:9px 16px;border:1px solid rgba(241,235,220,.34);border-radius:3px;color:#fbf6ea}.nw46 .x46:hover{border-color:#fbf6ea}.nw46 .x46:focus-visible{outline:2px solid #ffb43c}.nw46 section{overflow:auto;padding:4px 20px 22px;overscroll-behavior:contain;user-select:text}.nw46 article{padding:20px 0;border-bottom:1px solid rgba(241,235,220,.12)}.nw46 article:last-child{border:0}.nw46 h3{margin:0 0 10px;font-size:21px;line-height:1.2;font-weight:700;color:#fbf6ea}.nw46 h3 i{font-style:normal;color:#ffb43c;margin-right:10px}.nw46 h4{margin:16px 0 6px;font-size:17px;font-weight:700;color:#c9c1ae}.nw46 ul{margin:0;padding:0 0 0 19px;list-style:disc}.nw46 li{margin:0 0 7px;font-size:17px;line-height:1.45;font-weight:500}`;
let W=null;const esc=s=>s;
window.CWN={v:N[0].v,name:l=>(l=='vi'?'Bản ':'Update ')+N[0].v+': '+N[0].t[l=='vi'?0:1],open(l){this.close();const k=l=='vi'?0:1,ul=L=>'<ul>'+L.map(x=>'<li>'+esc(x[k])+'</li>').join('')+'</ul>';if(!document.getElementById('nwst')){const s=document.createElement('style');s.id='nwst';s.textContent=S;document.head.append(s)}W=document.createElement('div');W.className='nw46';W.setAttribute('role','dialog');W.setAttribute('aria-modal','true');W.innerHTML='<div><header><b>'+(k?'What’s new':'Có gì mới')+'</b><button class="x46" type="button">'+(k?'Close':'Đóng')+'</button></header><section tabindex="0">'+N.map(n=>'<article><h3><i>'+(n.r?(k?'Up to ':'Tới bản '):'')+n.v+'</i>'+n.t[k]+'</h3>'+(n.g?n.g.map(g=>'<h4>'+g[0][k]+'</h4>'+ul(g[1])).join(''):ul(n.l))+'</article>').join('')+'</section></div>';const c=()=>this.close();W.onclick=e=>{if(e.target===W)c()};W.querySelector('.x46').onclick=c;for(const t of['wheel','pointerdown','keydown','touchmove'])W.addEventListener(t,e=>e.stopPropagation(),{passive:true});this.k=e=>{if(e.key=='Escape'){e.stopPropagation();c()}};addEventListener('keydown',this.k,true);document.body.append(W);W.querySelector('.x46').focus()},close(){if(W){W.remove();W=null;removeEventListener('keydown',this.k,true)}}}})();
