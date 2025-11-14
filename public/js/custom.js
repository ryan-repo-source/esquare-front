// //
// $(".abt-txt-img").on("mousemove", function (ev) {
//     var degY = 360 * (ev.pageX / $(document).width());
//     var degX = 360 * (ev.pageY / $(document).height());
//     $("#cube").css("transform", "  rotateY( " + degY + "deg) rotateX(" + degX + "deg)");

// });
// $(".abt-txt-img").mouseenter(function () {
//     $("#cube").removeClass("aniactive");
// })
// $(".abt-txt-img").mouseleave(function () {
//     $("#cube").addClass("aniactive");
// })

// $('#audio-control').click(function () {

//     if ($("#audio").prop('muted')) {

//         $('audio').get(0).play();

//         $("#audio").prop('muted', false);
//         $(this).html('<i class="fas fa-pause" aria-hidden="true"></i>');
//         // or toggle class, style it with a volume icon sprite, change background-position
//     } else {
//         $("#audio").prop('muted', true);
//         $(this).html('<i class="fas fa-play" aria-hidden="true"></i>');
//     }
// });


// $(document).ready(function () {

//     setTimeout(function () {
//         // $("#audio-control").trigger('click');

//     }, 2000);

// });


// $(document).ready(function () {


//     $(".resi-fltr ul li").click(function () {

//         $(".resi-fltr ul li").removeClass("resi-active")

//         $(this).addClass("resi-active");

//     })

//     $(".ham-bar").click(function () {

//         $("body").addClass("mb-menu-active")

//     })

//     $(".mb-hdr-head .cross").click(function () {

//         $("body").removeClass("mb-menu-active")

//     })

// })







// $('.residnt-sl-mn').slick({

//     autoplay: true,
//     autoplaySpeed: 5000,

//     dots: false,

//     arrows: true,

//     centerMode: false,

//     centerPadding: "0px",

//     infinite: true,

//     speed: 300,

//     slidesToShow: 3,

//     slidesToScroll: 1,

//     responsive: [{

//         breakpoint: 1024,

//         settings: {

//             slidesToShow: 2,

//             slidesToScroll: 1,

//         }

//     },

//     {

//         breakpoint: 600,

//         settings: {

//             slidesToShow: 2,

//             slidesToScroll: 2

//         }

//     },

//     {

//         breakpoint: 480,

//         settings: {

//             slidesToShow: 1,

//             slidesToScroll: 1

//         }

//     }

//     ]

// });





// // $('.tag-slider').slick({
// //     autoplay: false,
// //     dots: false,
// //     arrows: true,
// //     infinite: false,
// //     speed: 300,
// //     slidesToShow: 2,
// //     slidesToScroll: 1,
// //     responsive: [{
// //             breakpoint: 1200,
// //             settings: {
// //                 autoplay: true,
// //                 slidesToShow: 1,
// //                 slidesToScroll: 1,
// //             }
// //         },
// //         {
// //             breakpoint: 600,
// //             settings: {
// //                 slidesToShow: 2,
// //                 slidesToScroll: 2
// //             }
// //         },
// //         {
// //             breakpoint: 480,
// //             settings: {
// //                 slidesToShow: 1,
// //                 slidesToScroll: 1
// //             }
// //         }
// //     ]
// // });

// $('.schedul-sldr').slick({

//     dots: false,

//     arrows: true,

//     centerMode: true,

//     centerPadding: "0px",

//     infinite: false,

//     speed: 300,

//     slidesToShow: 1,

//     slidesToScroll: 1,

//     asNavFor: '.schedule_table_slider'

// });

// $('.schedule_table_slider').slick({

//     slidesToShow: 1,

//     slidesToScroll: 1,

//     arrows: false,

//     dots: false,

//     fade: true,

//     asNavFor: '.schedul-sldr'

// });



// // blogslider end



// // product slider jas start



// $('.slider-for').slick({

//     slidesToShow: 1,

//     slidesToScroll: 1,

//     arrows: false,

//     fade: true,

//     asNavFor: '.slider-nav'

// });

// $('.slider-nav').slick({

//     slidesToShow: 3,

//     slidesToScroll: 1,

//     asNavFor: '.slider-for',

//     dots: true,

//     centerMode: true,

//     focusOnSelect: true

// });

// // product slider jas end



// // simple slick slider start

// $(".regular").slick({

//     dots: true,

//     infinite: true,

//     speed: 300,

//     autoplay: true,

//     slidesToShow: 3,

//     slidesToScroll: 3

// });



// // simple slick slider end



// // wow animation js



// $(function () {

//     // new WOW().init();

// });





// // responsive menu js



// $(function () {

//     $('#menu').slicknav();

// });









// // search button js



// (function ($) {



//     $.fn.searchBox = function (ev) {



//         var $searchEl = $('.search-elem');

//         var $placeHolder = $('.placeholder');

//         var $sField = $('#search-field');



//         if (ev === "open") {

//             $searchEl.addClass('search-open')

//         };



//         if (ev === 'close') {

//             $searchEl.removeClass('search-open'),

//                 $placeHolder.removeClass('move-up'),

//                 $sField.val('');

//         };



//         var moveText = function () {

//             $placeHolder.addClass('move-up');

//         }



//         $sField.focus(moveText);

//         $placeHolder.on('click', moveText);



//         $('.submit').prop('disabled', true);

//         $('#search-field').keyup(function () {

//             if ($(this).val() != '') {

//                 $('.submit').prop('disabled', false);

//             }

//         });

//     }



// }(jQuery));



// $('.search-btn').on('click', function (e) {

//     $(this).searchBox('open');

//     e.preventDefault();

// });



// $('.close').on('click', function () {

//     $(this).searchBox('close');

// });



















// $('.select-dropdown__button').on('click', function () {
//     $('.select-dropdown__list').toggleClass('active');
// });
// $('.select-dropdown__list-item').on('click', function () {
//     var itemValue = $(this).data('value');
//     console.log(itemValue);
//     $('.select-dropdown__button span').text($(this).text()).parent().attr('data-value', itemValue);
//     $('.select-dropdown__list').toggleClass('active');
// });


// // if (base_url == window.location.href) {
// //     document.querySelector("emoji-picker").addEventListener("emoji-click", (event) => $('.li-second>input').val($('.li-second>input').val() + event.detail.unicode));
// //     $('.emoji').click(function () {
// //         $('.emoji-pop').toggleClass("active");
// //     });

// // }


// // $('.play-pause-btn').on('click',function(){

// // if($(this).attr('data-click') == 0) {
// // $(this).attr('data-click', 1)
// // $(this).html('<i class="fa fa-pause" aria-hidden="true"></i>')
// // $('#video')[0].pause();
// // } else {
// // $(this).attr('data-click', 0)
// // $(this).html('<i class="fa fa-play" aria-hidden="true"></i>')
// // $('#video')[0].play();
// // }

// // });



// $('#audio-control').click(function () {


//     //   console.log($("#audio"))
//     if ($("#audio").prop('muted')) {

//         $('audio').get(0).play();

//         $("#audio").prop('muted', false);
//         $(this).html('<i class="fas fa-pause" aria-hidden="true"></i>');
//         // or toggle class, style it with a volume icon sprite, change background-position
//     } else {
//         $("#audio").prop('muted', true);
//         $(this).html('<i class="fas fa-play" aria-hidden="true"></i>');
//     }
// });


// $(document).ready(function () {

//     setTimeout(function () {
//         // $("#audio-control").trigger('click');

//     }, 2000);

// });


// // window.onload = function () {
// //     $('.play-pause-btn i').trigger("click");
// // };


// // if (listfile != undefined && listfile.length > 0) {
// //     function createTrackItem(index, name, duration) {
// //         var trackItem = document.createElement('div');
// //         trackItem.setAttribute("class", "playlist-track-ctn");
// //         trackItem.setAttribute("id", "ptc-" + index);
// //         trackItem.setAttribute("data-index", index);
// //         document.querySelector(".playlist-ctn").appendChild(trackItem);

// //         var playBtnItem = document.createElement('div');
// //         playBtnItem.setAttribute("class", "playlist-btn-play");
// //         playBtnItem.setAttribute("id", "pbp-" + index);
// //         document.querySelector("#ptc-" + index).appendChild(playBtnItem);

// //         var btnImg = document.createElement('i');
// //         btnImg.setAttribute("class", "fas fa-play");
// //         btnImg.setAttribute("height", "40");
// //         btnImg.setAttribute("width", "40");
// //         btnImg.setAttribute("id", "p-img-" + index);
// //         document.querySelector("#pbp-" + index).appendChild(btnImg);

// //         var trackInfoItem = document.createElement('div');
// //         trackInfoItem.setAttribute("class", "playlist-info-track");
// //         trackInfoItem.innerHTML = name
// //         document.querySelector("#ptc-" + index).appendChild(trackInfoItem);

// //         var trackDurationItem = document.createElement('div');
// //         trackDurationItem.setAttribute("class", "playlist-duration");
// //         trackDurationItem.innerHTML = duration
// //         document.querySelector("#ptc-" + index).appendChild(trackDurationItem);
// //     }
// //     console.log(listfile.length);
// //     var listAudio = listfile;
// //     //   var listAudio = [
// //     //     {
// //     //       name:"Artist 1 - audio 1",
// //     //       file:"https://www.roughradio.live/assets/uploads/product_image/nsidethelace24thuly2023yesa1169113668957.mp3",
// //     //       duration:"120:67"
// //     //     }
// //     //   ]

// //     for (var i = 0; i < listAudio.length; i++) {
// //         createTrackItem(i, listAudio[i].name, listAudio[i].duration);
// //     }
// //     var indexAudio = 0;

// //     function loadNewTrack(index) {
// //         var player = document.querySelector('#source-audio')
// //         player.src = listAudio[index].file
// //         document.querySelector('.title').innerHTML = listAudio[index].name
// //         this.currentAudio = document.getElementById("myAudio");
// //         this.currentAudio.load()
// //         this.toggleAudio()
// //         this.updateStylePlaylist(this.indexAudio, index)
// //         this.indexAudio = index;
// //     }

// //     var playListItems = document.querySelectorAll(".playlist-track-ctn");

// //     for (let i = 0; i < playListItems.length; i++) {
// //         playListItems[i].addEventListener("click", getClickedElement.bind(this));
// //     }

// //     function getClickedElement(event) {
// //         for (let i = 0; i < playListItems.length; i++) {
// //             if (playListItems[i] == event.target) {
// //                 var clickedIndex = event.target.getAttribute("data-index")
// //                 if (clickedIndex == this.indexAudio) { // alert('Same audio');
// //                     this.toggleAudio()
// //                 } else {
// //                     loadNewTrack(clickedIndex);
// //                 }
// //             }
// //         }
// //     }

// //     document.querySelector('#source-audio').src = listAudio[indexAudio].file
// //     document.querySelector('.title').innerHTML = listAudio[indexAudio].name


// //     var currentAudio = document.getElementById("myAudio");

// //     currentAudio.load()

// //     currentAudio.onloadedmetadata = function () {
// //         document.getElementsByClassName('duration')[0].innerHTML = this.getMinutes(this.currentAudio.duration)
// //     }.bind(this);

// //     var interval1;

// //     function toggleAudio() {

// //         if (this.currentAudio.paused) {
// //             document.querySelector('#icon-play').style.display = 'none';
// //             document.querySelector('#icon-pause').style.display = 'block';
// //             document.querySelector('#ptc-' + this.indexAudio).classList.add("active-track");
// //             this.playToPause(this.indexAudio)
// //             this.currentAudio.play();
// //         } else {
// //             document.querySelector('#icon-play').style.display = 'block';
// //             document.querySelector('#icon-pause').style.display = 'none';
// //             this.pauseToPlay(this.indexAudio)
// //             this.currentAudio.pause();
// //         }
// //     }

// //     function pauseAudio() {
// //         this.currentAudio.pause();
// //         clearInterval(interval1);
// //     }

// //     var timer = document.getElementsByClassName('timer')[0]

// //     var barProgress = document.getElementById("myBar");


// //     var width = 0;

// //     function onTimeUpdate() {
// //         var t = this.currentAudio.currentTime
// //         timer.innerHTML = this.getMinutes(t);
// //         this.setBarProgress();
// //         if (this.currentAudio.ended) {
// //             document.querySelector('#icon-play').style.display = 'block';
// //             document.querySelector('#icon-pause').style.display = 'none';
// //             this.pauseToPlay(this.indexAudio)
// //             if (this.indexAudio < listAudio.length - 1) {
// //                 var index = parseInt(this.indexAudio) + 1
// //                 this.loadNewTrack(index)
// //             }
// //         }
// //     }


// //     function setBarProgress() {
// //         var progress = (this.currentAudio.currentTime / this.currentAudio.duration) * 100;
// //         document.getElementById("myBar").style.width = progress + "%";
// //     }


// //     function getMinutes(t) {
// //         var min = parseInt(parseInt(t) / 60);
// //         var sec = parseInt(t % 60);
// //         if (sec < 10) {
// //             sec = "0" + sec
// //         }
// //         if (min < 10) {
// //             min = "0" + min
// //         }
// //         return min + ":" + sec
// //     }

// //     var progressbar = document.querySelector('#myProgress')
// //     progressbar.addEventListener("click", seek.bind(this));


// //     function seek(event) {
// //         var percent = event.offsetX / progressbar.offsetWidth;
// //         this.currentAudio.currentTime = percent * this.currentAudio.duration;
// //         barProgress.style.width = percent * 100 + "%";
// //     }

// //     function forward() {
// //         this.currentAudio.currentTime = this.currentAudio.currentTime + 30
// //         this.setBarProgress();
// //     }

// //     function rewind() {
// //         this.currentAudio.currentTime = this.currentAudio.currentTime - 10
// //         this.setBarProgress();
// //     }


// //     // function next(){
// //     //   if (this.indexAudio <listAudio.length-1) {
// //     //       var oldIndex = this.indexAudio
// //     //       this.indexAudio++;
// //     //       updateStylePlaylist(oldIndex,this.indexAudio)
// //     //       this.loadNewTrack(this.indexAudio);
// //     //   }
// //     // }

// //     // function previous(){
// //     //   if (this.indexAudio>0) {
// //     //       var oldIndex = this.indexAudio
// //     //       this.indexAudio--;
// //     //       updateStylePlaylist(oldIndex,this.indexAudio)
// //     //       this.loadNewTrack(this.indexAudio);
// //     //   }
// //     // }

// //     function updateStylePlaylist(oldIndex, newIndex) {
// //         document.querySelector('#ptc-' + oldIndex).classList.remove("active-track");
// //         this.pauseToPlay(oldIndex);
// //         document.querySelector('#ptc-' + newIndex).classList.add("active-track");
// //         this.playToPause(newIndex)
// //     }

// //     function playToPause(index) {
// //         var ele = document.querySelector('#p-img-' + index)
// //         ele.classList.remove("fa-play");
// //         ele.classList.add("fa-pause");
// //     }

// //     function pauseToPlay(index) {
// //         var ele = document.querySelector('#p-img-' + index)
// //         ele.classList.remove("fa-pause");
// //         ele.classList.add("fa-play");
// //     }


// //     function toggleMute() {
// //         var btnMute = document.querySelector('#toggleMute');
// //         var volUp = document.querySelector('#icon-vol-up');
// //         var volMute = document.querySelector('#icon-vol-mute');
// //         if (this.currentAudio.muted == false) {
// //             this.currentAudio.muted = true
// //             volUp.style.display = "none"
// //             volMute.style.display = "block"
// //         } else {
// //             this.currentAudio.muted = false
// //             volMute.style.display = "none"
// //             volUp.style.display = "block"
// //         }
// //     }

// // }







// $(".jp-play").click(function () {

//     console.log("play");
//     Cookies.set('autoplay', '1');

//     $("#jquery_jplayer_1").jPlayer("clearMedia");

//     $("#jquery_jplayer_1").jPlayer("setMedia", { oga: "https://roughradio1.out.airtime.pro/roughradio1_a" });

//     $("#jquery_jplayer_1").jPlayer("play");

// });



// $(".jp-pause").click(function () {

//     console.log("pause");

//     Cookies.set('autoplay', '0');

//     $("#jquery_jplayer_1").jPlayer("clearMedia");

// });

// $(document).ready(function () {
//     if (Cookies.get('autoplay') != undefined) {
//         if (Cookies.get('autoplay') == 1) {
//             //alert("here");
//             $('.jp-play').trigger("click");
//         }
//     }
// });

// $('#audio-control').click(function () {
//     //   console.log($("#audio"))
//     if ($("#audio").prop('muted')) {
//         console.log("play");
//         Cookies.set('autoplay', '1');

//         $('audio').get(0).play();
//         $("#audio").prop('muted', false);
//         $(this).html('<i class="fas fa-pause" aria-hidden="true"></i>');
//         // or toggle class, style it with a volume icon sprite, change background-position
//     } else {
//         console.log("pause");
//         Cookies.set('autoplay', '0');

//         $("#audio").prop('muted', true);
//         $(this).html('<i class="fas fa-play" aria-hidden="true"></i>');
//     }
// });


// window.onload = function () {
//     setTimeout('delayer()', 50);
// }
// function delayer() {
//     console.log('here1');
//     console.log(Cookies.get('autoplay'));
//     if (Cookies.get('autoplay') != undefined) {
//         if (Cookies.get('autoplay') == 1) {
//             console.log("here");
//             $('.jp-play').trigger("click");

//             let vid = document.getElementById("audio");
//             console.log(vid);
//             vid.autoplay = true;
//             vid.load()
//         }
//     }
// }
