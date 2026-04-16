mybutton = document.querySelector('.scrollup');
let visibileMenu = false;


window.onscroll = function () { scrollFunction() };

function scrollFunction() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}

function topFunction() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}




const reviewsSwiper = new Swiper('.reviews-swiper', {
    navigation: {
        nextEl: '.swiper-button-next_reviews',
        prevEl: '.swiper-button-prev_reviews'
    },
});
const mainSwiper = new Swiper('.main__family-slider2', {
    navigation: {
        nextEl: '.swiper-button-next_main2',
        prevEl: '.swiper-button-prev_main2'
    },

    breakpoints: {
        992: {
            slidesPerView: 3,
            spaceBetween: 25,

        },
        756: {
            slidesPerView: 2,
            spaceBetween: 20,
        }
    }
});
const main3Swiper = new Swiper('.main__family-slider3', {
    navigation: {
        nextEl: '.swiper-button-next_main3',
        prevEl: '.swiper-button-prev_main3'
    },

    breakpoints: {
        992: {
            slidesPerView: 3,
            spaceBetween: 25,

        },
        756: {
            slidesPerView: 2,
            spaceBetween: 20,
        }
    }
});
const bannerSwiper = new Swiper('.banner-swiper', {
    navigation: {
        nextEl: '.swiper-button-next_banner',
        prevEl: '.swiper-button-prev_banner'
    },
});

const welcomeSwiper2 = new Swiper('.welcome-slider', {
    navigation: {
        nextEl: '.swiper-button-next-welcome',
        prevEl: '.swiper-button-prev-welcome'
    },
    breakpoints: {
        1200: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        992: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        756: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        576: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
    }
});
// header
// var element = document.getElementById('portfolio-content-nav') + window.pageYOffset + 'px';
// var element = document.getElementById('header__logo');
const element = document.querySelector('.header__logo');
// let secondElement = document.querySelectorAll('navbar__a')
const thirdElement = document.querySelector('.contact__number')
window.addEventListener('scroll', function () {

    checkHeader();
});


function checkHeader() {
    let headerBg = document.querySelector('.header')

    if (window.scrollY > 50) {
        element.classList.add("black");
        for (let secondElement of document.getElementsByClassName("navbar__a")) {
            // h2 уже является элементом
            secondElement.style.color = "black";
        }
        if (!(document.querySelector('.header') === null)) {

            headerBg.classList.add('header__active')
            // secondElement.classList.add("black");
            //     thirdElement.classList.add("black");
            //     const vk = document.getElementById('vk');
            //     vk.src = "./images/icons/vk-black.svg";
            //     const inst = document.getElementById('inst');
            //     inst.src = "./images/icons/instagram-black.svg"
            //     for (let arrow of document.getElementsByClassName("navbar__a-arrow-img")) {
            //         // h2 уже является элементом
            //         arrow.src = "./images/icons/fixed-downarrow.png"
            //     }
            // }



        }
    }
    else {
        element.classList.remove("black");
        for (let secondElement of document.getElementsByClassName("navbar__a")) {
            // h2 уже является элементом
            secondElement.style.color = "inherit";
        }
        // secondElement.classList.remove("black");
        if (!(document.querySelector('.header') === null)) {
            headerBg.classList.remove('header__active')
            // thirdElement.classList.remove("black");
            // const vk = document.getElementById('vk');
            // vk.src = "./images/icons/vk.svg";
            // const inst = document.getElementById('inst');
            // inst.src = "./images/icons/inst.svg"
            // for (let arrow of document.getElementsByClassName("navbar__a-arrow-img")) {
            //     // h2 уже является элементом
            //     arrow.src = "./images/icons/header arrow.svg"
            // }
        }




    }
}

checkHeader();




function openBurger() {
    let menuBtn = document.querySelector('.menu__btn')
    let menuBox = document.querySelector('.menu__box')
    visibileMenu = !visibileMenu
    if (visibileMenu) {

        menuBtn.classList.add('active')
        menuBox.style.visibility = "visible";
        menuBox.style.left = 0;
    }
    else {
        menuBtn.classList.remove('active')



        menuBox.style.visibility = "hidden";
        menuBox.style.left = '-' + 100 + '%';
    }

}


function radioCheck() {
    // let tabs = document.querySelectorAll('tab-panel')
    let priceTab = document.getElementById('price')
    let howTab = document.getElementById('how')
    let liveTab = document.getElementById('live')
    let withYouTab = document.getElementById('withyou')
    // let selectedTab = 'tab1';
    if (document.getElementById('tab1').checked) {

        priceTab.style.display = "block"
        howTab.style.display = "none"
        liveTab.style.display = "none"
        withYouTab.style.display = "none"

        // selectedTab = 'tab1';
    }
    else if (document.getElementById('tab2').checked) {

        priceTab.style.display = "none"
        howTab.style.display = "block"
        liveTab.style.display = "none"
        withYouTab.style.display = "none"
    }
    else if (document.getElementById('tab3').checked) {

        priceTab.style.display = "none"
        howTab.style.display = "none"
        liveTab.style.display = "block"
        withYouTab.style.display = "none"
    }
    else if (document.getElementById('tab4').checked) {

        priceTab.style.display = "none"
        howTab.style.display = "none"
        liveTab.style.display = "none"
        withYouTab.style.display = "block"
    }

}
if (document.getElementById('tab1')) {
    radioCheck();
}
