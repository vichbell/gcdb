// 쿠폰 적용
function copyCoupon(code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        // HTTPS 환경: 최신 API 사용
        navigator.clipboard.writeText(code)
            .then(() => {
                alert('쿠폰이 복사되었습니다.');
            })
            .catch(err => {
                console.log(err);
            });
    } else {
        // HTTP 환경 등: fallback 방식
        const textarea = document.createElement('textarea');
        textarea.value = code;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            alert('쿠폰이 복사되었습니다.');
        } catch (err) {
            console.log(err);
            alert('복사에 실패했습니다. 직접 복사해주세요: ' + code);
        }
        document.body.removeChild(textarea);
    }
}

$(function(){
    // 헤더 메뉴바
    $('.main>li').mouseover(function(){
        $(this).find('.sub').stop().slideDown();
    })
    $('.main>li').mouseout(function(){
        $(this).find('.sub').stop().slideUp();
    })

    // 홈 - 슬라이더
    setInterval(function(){
        $('.slider ul').delay(2000)
        $('.slider ul').animate({marginLeft:-1320},600)
        $('.slider ul').delay(2000)
        $('.slider ul').animate({marginLeft:-2640},600)
        $('.slider ul').delay(2000)
        $('.slider ul').animate({marginLeft:-3960},600)
        $('.slider ul').delay(2000)
        $('.slider ul').animate({marginLeft:-5280},600)
        $('.slider ul').delay(2000)
        $('.slider ul').animate({marginLeft:0},600)
    },2000)

    // 홈 - 픽업일정 스위치 버튼
    $('.schedule .year li').click(function(){
        $('.year li').removeClass('on')
        $(this).addClass('on')

        let num=$(this).index();

        $('.pickupschedule ul').removeClass('on');
        $('.pickupschedule ul').eq(num).addClass('on');
    })
})