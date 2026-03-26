$(document).ready(function() {

    // Slider Hero đơn giản với chuyển ảnh
    var currentSlide = 0;
    var dots = $('.hero-dots .dot');
    var slides = $('.slide-images .hero-bg');
    var slideCount = slides.length;
    
    // Auto slider
    setInterval(function() {
        slides.eq(currentSlide).fadeOut(500);
        dots.eq(currentSlide).removeClass('active');
        
        currentSlide = (currentSlide + 1) % slideCount;
        
        slides.eq(currentSlide).fadeIn(500);
        dots.eq(currentSlide).addClass('active');
    }, 4000);

    // Click dot
    dots.click(function() {
        var index = $(this).data('index');
        if(index !== currentSlide) {
            slides.eq(currentSlide).fadeOut(500);
            dots.eq(currentSlide).removeClass('active');
            
            currentSlide = index;
            
            slides.eq(currentSlide).fadeIn(500);
            dots.eq(currentSlide).addClass('active');
        }
    });

    // Xử lý giỏ hàng demo
    $('.btn-add-cart').click(function(e) {
        e.preventDefault();
        var cartText = $('.cart-box span');
        var currentCount = parseInt(cartText.text()); // "0 Giỏ hàng" => parse được số 0
        
        cartText.text((currentCount + 1) + ' Giỏ hàng');
        
        // Hiệu ứng nho nhỏ giỏ hàng
        $('.cart-box').css({'transform': 'scale(1.2)'});
        setTimeout(function() {
            $('.cart-box').css({'transform': 'scale(1)'});
        }, 200);
        
        $(this).html('<i class="fas fa-check"></i> Đã thêm');
        $(this).css({'background':'var(--gold)', 'color':'var(--bg-main)'});
    });

    // Active Category Tabs
    $('.tab-btn').click(function(e) {
        e.preventDefault();
        $('.tab-btn').removeClass('active');
        $(this).addClass('active');
    });

});
