var plic = document.getElementById("a");
var btn = document.getElementById("send");
var cap = document.getElementById("cap");
var check = document.getElementById("trimis");
btn.addEventListener("click", () => {
	plic.style.top = "350px";
	setTimeout(() => {
		cap.style.zIndex = "2";
		setTimeout(() => {
			cap.style.clipPath = "polygon(100% 50%, 50% 75%, 0% 50%)";
			setTimeout(() => {
				check.style.display = "flex";
				setTimeout(() => {
					window.location.href = "/recenzii";
				}, 2500);
			}, 1000);
		}, 500);
	}, 1000);
});

