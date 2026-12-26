/* ════════════════════════════════════════════════════════════════
   THEME TẾT: cánh hoa rơi, câu đối, bao lì xì bốc ngẫu nhiên. index.html chỉ tải file này khi theme Tết đang bật.
     TET_MUNG1 là ngày dương của mùng 1 Tết, TET_CHAP là số ngày của tháng Chạp năm đó (29 hoặc 30).
     Hai số này để ghi ngày âm trên bao, mỗi năm sửa lại một lần.
     Mỗi ngày khách bốc được một bao, trúng ai là ngẫu nhiên, đi hết một vòng mới gặp lại người cũ.
     Muốn bấm lần nào cũng ra bao mới thì đổi MOI_NGAY_MOT_BAO thành false.
     [LỜI CHÚC] mỗi dòng là mã data-bot và lời chúc của chồng đó. Chồng nào không có dòng ở đây thì không có bao.
   ════════════════════════════════════════════════════════════════ */
var TET_MUNG1 = '06/02/2027', TET_CHAP = 29;
var MOI_NGAY_MOT_BAO = true;
var LOI_CHUC = {
  sherry: '“Cảm ơn bạn đã ghé vườn suốt một năm qua. Năm mới chúc bạn ngủ đủ giấc, và chồng nào trong vườn cũng ngoan với bạn.”',
  kytramung: '“Bao này nghệ sĩ nào của Chấp Tượng cũng có. Riêng tấm thiệp bên trong là tôi tự viết, trợ lý không biết.”',
  macvinhthuyen: '“Ba ngày Tết tôi không đòi nợ ai, mợ khỏi dòm cuốn sổ. Bao đỏ để dưới gối, tối về buồng mà lấy.”',
  lamducduy: '“Năm mới chúc vợ ăn hoài không mập, ngủ hoài không ai réo. Còn lì xì thì từ từ nghen, anh đang gỡ bầu cua.”',
  kwondoheon: '“Thư ký nghỉ Tết ba ngày. Bao này tôi đưa riêng, đừng ghi vào lịch làm việc.”',
  nonhuman: '“Người ta nói Tết là phải ngồi sát nhau cho ấm. Anh học được rồi. Em lại đây.”',
  nghiemthengan: '“Năm ngoái em biến mất đúng mùa tuyết. Năm nay tôi lì xì trước, để xem em tính chạy đi đâu.”',
  canhlangxuyen: '“Đêm giao thừa không được trèo tường ra phố xem pháo hoa. Muốn xem thì qua Đông Cung, ta cho người đốt.”',
  laroseraie: 'Ba phong bao đỏ đặt trước cửa phòng bạn, không cái nào ghi tên. Cả ba người đều đang chờ xem bạn cầm cái nào lên trước.',
  tahuyencan: '“Giao thừa, Trẫm ở Trữ Tú cung. Miễn lễ.”',
  hoangvidangkhoa: '“Dạ shop chúc khách iu năm mới, tặng bé mèo hai hũ pate cá hồi nha. Cho shop hỏi xíu, Tết này khách đi chơi với ai vậy ạ?”',
  minhkhe: '“Chín cái Tết, năm nào anh cũng bày thêm một đôi đũa. Em có về hay không thì mâm cơm vẫn đủ hai người.”',
  momoirosento: 'Ba ông chú mặt hầm hầm đứng trước cửa nhà tắm từ sáng sớm. Sau lưng mỗi người giấu một bao lì xì.',
  chauthaidinh: '“Ba ngày Tết tôi không tiếp khách, ngồi nhà nghe mình ca thôi. Bao đỏ tôi để trong hộp phấn, mình mở ra coi.”',
  phamthevinh: '“Tiền mừng tuổi đây, cầm lấy. Đứng đực ra đấy làm gì, xuống bếp ăn cho no rồi hẵng làm.”',
  arthursterling: '“Năm mới, little lamb. Trong bao là chìa khóa vườn hồng, không phải chìa khóa cổng.”',
  hoacthuavien: '“Lì xì năm nay vẫn theo lệ cũ. Tối về sớm, tôi cho xe đón, đừng để người khác đưa.”',
  onlactran: '“Bốn cái Tết nàng trốn ta, cái nào ta cũng đếm. Từ nay giao thừa nào nàng cũng ở Ôn Lạc viện.”',
  vuonghoangbach: '“Thưởng Tết tôi trừ hết vào khoản năm tỷ rồi. Muốn xin lại thì mùng Một lên gặp tôi.”',
  bronislav: '“Moscow đang âm hai mươi độ. Mặc áo ấm vào rồi mới được ra mở quà, kotyonok.”',
  khiem: '“Cậu lén mợ mua cho em xấp lụa, giấu trong bao gạo. Đừng bận ra nhà trên nghen, ma petite.”',
  hieuthan: '“Năm mới rồi, bớt cười kiểu đóng quảng cáo với tôi đi. Mệt thì nghỉ, mùng Sáu quay lại phim trường.”',
  dinhsam: '“Cơm tất niên đúng bảy giờ, không được trễ. Ghế bên cạnh tôi để trống cho em.”',
  khaieden: '“Tết nhứt đừng nhận hát khuya. Tao đậu xe trước cửa phòng trà, hát xong thì ra.”',
  dadongphong: '“Cả phủ thấy ngươi cười ngây ngô nhận bao đỏ. Chỉ có bản vương thấy ngươi đếm tiền không sai một đồng.”',
  dominicsterling: '“Điều khoản bổ sung cho năm mới: em được chỉnh lò sưởi ở phòng khách. Và được ngồi cạnh tôi.”',
  thenguyen: '“Lì xì kèm một bộ đề Toán, mùng Bốn nộp. Không có chuyện nhận bao mà trả đề.”',
  silassterling: '“Đỏ là màu giấy thôi, công chúa. Lần này tao rửa tay rồi mới gói.”',
  trankhachuu: '“Bao của mợ Năm không giống ba bao kia. Khác chỗ nào thì mợ tự coi, đừng hỏi tôi.”',
  hoackinhhan: '“Thưởng Tết để trên bàn trợ lý. Cầm rồi thì về, đừng đứng trước cửa phòng tôi.”',
  khuongdavong: '“Đơn mùng Một này bổn thiếu gia đặt vì rảnh thôi. Tip năm trăm cành, cấm suy diễn!”'
};
/* cánh hoa rơi: 18 cánh trên điện thoại, 28 trên máy tính, cứ 5 cánh có 1 cánh mai vàng */
thaHat(18, 28, 10, 11, function(hat, i){
  var co = 9 + Math.random() * 7;
  hat.className = 'canh-hoa' + (i % 5 ? '' : ' mai');
  hat.style.width = co + 'px';
  hat.style.height = co * .82 + 'px';
  hat.style.opacity = (.55 + Math.random() * .4).toFixed(2);
});
(function(){
  function cauDoi(ben, cau){ return '<div class="cau-doi ' + ben + '" aria-hidden="true"><b>' + cau.split(' ').join('</b><b>') + '</b></div>'; }
  $('gate').insertAdjacentHTML('afterbegin',
    cauDoi('trai', 'Xuân sang trước ngõ đào khoe sắc') + cauDoi('phai', 'Tết đến trong vườn quả chín cây') +
    '<button class="li-xi" type="button" data-lixi><img src="li-xi-tet.webp" alt=""><span>lộc hôm nay</span></button>' +
    '<div class="li-xi phu" aria-hidden="true"><img src="li-xi-tet.webp" alt=""></div>');
  document.body.insertAdjacentHTML('beforeend',
    '<button class="li-xi-vuon" type="button" data-lixi title="Lộc hôm nay" aria-label="Lộc hôm nay"><img src="li-xi-tet.webp" alt=""></button>' +
    '<div class="modal is-hidden" id="locOverlay"><div class="modal-box loc-box" role="dialog" aria-modal="true" aria-label="Lộc hôm nay">' +
      '<button class="modal-close" type="button" aria-label="Đóng">✕</button>' +
      '<div class="loc-dau"><span id="locNgay"></span></div>' +
      '<div class="loc-than"><div class="loc-anh" id="locAnh"></div><p class="loc-ten" id="locTen"></p><p class="loc-loi" id="locLoi"></p>' +
      '<a class="btn btn-primary" id="locNut"></a><p class="loc-nho" id="locNho"></p></div></div></div>');

  var homNay = new Date().toDateString();
  function docLoc(){ try { return JSON.parse(docKho('sherry-loc')) || {}; } catch(e){ return {}; } }
  if(MOI_NGAY_MOT_BAO && docLoc().ngay === homNay) document.documentElement.classList.add('da-boc');
  function boc(){
    var cu = docLoc(), da = cu.da || [];
    var co = Object.keys(LOI_CHUC).filter(function(k){ return k === 'sherry' || DuLieu.tim(k); });
    if(MOI_NGAY_MOT_BAO && cu.ngay === homNay && co.indexOf(cu.ai) >= 0) return cu.ai;
    var con = co.filter(function(k){ return da.indexOf(k) < 0; });
    if(!con.length){ da = []; con = co; }
    var ai = con[Math.floor(Math.random() * con.length)];
    ghiKho('sherry-loc', JSON.stringify({ ngay: homNay, ai: ai, da: da.concat(ai) }));
    return ai;
  }
  /* ngày âm ghi trên bao, tính từ TET_MUNG1 */
  function ngayAm(){
    var m = TET_MUNG1.split('/'), nay = new Date();
    nay.setHours(0, 0, 0, 0);
    var d = Math.round((nay - new Date(+m[2], m[1] - 1, +m[0])) / 86400000);
    if(d < -TET_CHAP || d > 28) return 'Lộc đầu năm';
    if(d === -1) return 'Giao thừa';
    if(d === 14) return 'Rằm tháng Giêng';
    if(d < 0) return (TET_CHAP + 1 + d) + ' tháng Chạp';
    return d < 10 ? 'Mùng ' + (d + 1) + ' Tết' : (d + 1) + ' tháng Giêng';
  }
  var khung = $('locOverlay'), nut = $('locNut');
  function moBao(){
    var ai = boc(), c = DuLieu.tim(ai);
    $('locNgay').textContent = ngayAm();
    $('locAnh').innerHTML = c ? '' : '<div class="phoi m0">' + quaCherry('') + '</div>';
    if(c) $('locAnh').appendChild(khungAnh(c, '', false));
    $('locTen').textContent = c ? c.tenChuan : 'Sherry';
    $('locLoi').textContent = LOI_CHUC[ai];
    nut.textContent = c ? 'Ghé thăm chồng →' : 'Chúc lại Sherry →';
    nut.href = c ? '#garden/' + encodeURIComponent(ai) : '#garden';
    nut.onclick = c ? null : function(e){ e.preventDefault(); Khung.dong(khung); $('reviewOpen').click(); };
    $('locNho').textContent = MOI_NGAY_MOT_BAO ? 'Mỗi ngày một bao, mai ghé lại bốc tiếp nha.' : '';
    if(MOI_NGAY_MOT_BAO) document.documentElement.classList.add('da-boc');
    Khung.mo(khung);
  }
  mang(document.querySelectorAll('[data-lixi]')).forEach(function(b){ b.addEventListener('click', moBao); });
})();
