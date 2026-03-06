main_logo = document.querySelector(".home_bar");
next_logo = document.querySelector(".suport");
menu = document.querySelector(".meniu");
const buttons = document.querySelectorAll('#menu .selectie');
const board = document.getElementById("menu");
loading = document.getElementById("ct-loadding");
setTimeout(() => loading.style.display = "none", 2000);

v_ant = 0;
v_nou = 0;
window.addEventListener("scroll", () => {
	v_ant = v_nou;
	if (50 < window.scrollY) {
		v_nou = 1;
	} else {
		v_nou = 0;
	}
	if (v_nou != v_ant) {
		if (v_nou == 0) {
			main_logo.style.marginTop = "0px";
			next_logo.style.marginRight = "-300px";
			buttons.forEach(btn => {
				btn.style.marginLeft = '300px';
				btn.style.transition = 'margin-left 0.3s ease';
			});
			board.style.right = "-75vw";
			isCollapsed = true;

		} else {
			main_logo.style.marginTop = "-16vh";
			next_logo.style.marginRight = "0px";
		}
	}
});


let isCollapsed = true;

document.querySelector('.suport').addEventListener('click', function () {

	if (isCollapsed) {
		buttons.forEach((btn, index) => {
			setTimeout(() => {
				btn.style.marginLeft = '0px';
				btn.style.transition = 'margin-left 0.3s ease';
			}, index * 100);
		});
		board.style.right = "0px";
		isCollapsed = false;
	} else {
		buttons.forEach(btn => {
			btn.style.marginLeft = '300px';
			btn.style.transition = 'margin-left 0.3s ease';
		});
		board.style.right = "-75vw";
		isCollapsed = true;
	}
});

nr_video = 0;
next = document.getElementById("next_video");
back = document.getElementById("back_video");
const video = document.getElementById("clip");
function run() {
	const sursa = video.querySelector("source");
	sursa.src = " /static//vidoe/fon" + nr_video + ".mp4";
	video.load();
}
next.addEventListener("click", () => {
	if (nr_video == 3) {
		nr_video = 0;
	} else {
		nr_video++;
	}
	run();
});
back.addEventListener("click", () => {
	if (nr_video == 0) {
		nr_video = 3;
	} else {
		nr_video--;
	}
	run()
});

const al1 = document.getElementById("manichiura");
const al1_img = document.getElementById("al1_img");
const box = document.querySelector('.hover-box');

al1.addEventListener('mouseenter', () => {
	al1_img.src = "static/img/manichiura.gif";
});

box.addEventListener('mouseleave', () => {
	al1_img.src = "static/img/cosmetica.png";
});
