$(function() {
  $('#js-drawer-icon').on('click', function() {
    $(this).toggleClass('is-active');         // ハンバーガー ↔ ✖️
    $('#js-drawer-content').toggleClass('is-active'); // ドロワーメニュー開閉
  });
  
  jQuery('#js-drawer-content a').on("click", function (e) {
    console.log("リンクがクリックされました");
    jQuery("#js-drawer-icon").removeClass("is-active");
    jQuery("#js-drawer-content").removeClass("is-active");
  });
});
