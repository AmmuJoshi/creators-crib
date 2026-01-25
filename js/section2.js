$(function(){
    var scrollerWrapper = $('#social-ticker .social-marquee-wrapper');
    var scroller = $('#social-ticker .social-marquee');

    // Clone items for seamless scrolling
    scroller.children().clone().appendTo(scroller);

    // Calculate width of original items
    var fullWidth = 0;
    scroller.children().slice(0, scroller.children().length / 2).each(function(){
        fullWidth += $(this).outerWidth(true);
    });

    // Scroll speed
    var curSpeed = 1.5;
    var curX = 0;

    function scrollMarquee(){
        curX += curSpeed;
        if(curX >= fullWidth){
            curX -= fullWidth;
        }
        scrollerWrapper.scrollLeft(curX);
        requestAnimationFrame(scrollMarquee); // continuous smooth animation
    }

    // Disable pointer drag interference
    scrollerWrapper.on('touchstart touchmove touchend pointerdown pointermove pointerup', function(e){
        e.preventDefault();
    });

    scrollMarquee(); // start animation
});