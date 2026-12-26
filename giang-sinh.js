/* THEME GIÁNG SINH: tuyết rơi. index.html chỉ tải file này trong những ngày theme Giáng sinh đang bật.
   26 hạt trên điện thoại, 40 hạt trên máy tính; cứ 6 hạt có 1 bông tuyết hình ❄ */
thaHat(26, 40, 9, 11, function(hat, i){
  hat.className = 'tuyet';
  hat.style.opacity = (.5 + Math.random() * .4).toFixed(2);
  if(i % 6 === 0){
    hat.className = 'tuyet bong';
    hat.textContent = '❄';
    hat.style.fontSize = 11 + Math.random() * 7 + 'px';
  } else {
    hat.style.width = hat.style.height = 3.5 + Math.random() * 5 + 'px';
  }
});
