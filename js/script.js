$(function() {
    setInterval(function() {
        const $first = $('.product-list .product').first();
        const moveWidth = $first.outerWidth() + 30;

        $first.animate({
            marginLeft: -moveWidth
        }, 500, function() {
            $(this).appendTo('.product-list');
            $(this).css('margin-left', '');
        });

    }, 3000);
});