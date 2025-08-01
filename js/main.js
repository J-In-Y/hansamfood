const visual_list = new Swiper(".visual_list", {
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        type: "fraction", // 버튼 종류 설정..(bullet)
        clickable: true, //버튼 클릭여부
    },
    loop: true, //슬라이드 반복
});

//system
const system_list = new Swiper(".system_list", {
    autoplay: {
        delay: 3000,
        disableOnOnteration: false,
    },
    spaceBetween: 30,
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        880: {
            slidesPerView: 2,
        },
        1280: {
            slidesPerView: 3,
        },
    }
});