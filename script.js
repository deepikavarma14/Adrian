const yesButton = document.getElementById("yesBtn");
const noButton = document.getElementById("noBtn");
const choiceMessage = document.getElementById("choiceMessage");
const finalScreen = document.getElementById("finalScreen");
const confetti = document.getElementById("confetti");

const noSteps = [
	"Are you sure?",
	"Come on… go back.",
	"Press yes 😌",
	"You're really testing me.",
];

let noIndex = 0;
let initialGap = null;
const vanishDelay = 500;

const measureGap = () => {
	const yesRect = yesButton.getBoundingClientRect();
	const noRect = noButton.getBoundingClientRect();
	initialGap = Math.max(0, noRect.left - yesRect.right);
};

const nudgeNo = () => {
	if (initialGap === null) {
		measureGap();
	}

	const progress = Math.min(noIndex / (noSteps.length + 2), 1);
	const eased = 1 - Math.pow(1 - progress, 2);
	const nudge = Math.max(0, initialGap * eased);
	noButton.style.setProperty("--nudge", `${nudge}px`);
};

const burstHearts = () => {
	confetti.innerHTML = "";
	confetti.classList.add("show");

	for (let i = 0; i < 26; i += 1) {
		const heart = document.createElement("span");
		heart.className = "heart";
		heart.textContent = "❤";
		heart.style.left = `${Math.random() * 100}%`;
		heart.style.animationDelay = `${Math.random() * 0.4}s`;
		heart.style.setProperty("--fall", `${80 + Math.random() * 40}vh`);
		heart.style.setProperty("--spin", `${Math.random() * 160 - 80}deg`);
		confetti.appendChild(heart);
	}

	window.setTimeout(() => {
		confetti.classList.remove("show");
	}, 2400);
};

const handleNo = () => {
	if (noIndex >= noSteps.length) {
		return;
	}

	choiceMessage.textContent = noSteps[noIndex];
	noIndex += 1;
	nudgeNo();

	if (noIndex >= noSteps.length) {
		window.setTimeout(() => {
			noButton.classList.add("vanish");
			noButton.setAttribute("disabled", "true");
		}, vanishDelay);
	}
};

const handleYes = () => {
	choiceMessage.innerHTML = "I knew it 🤍<br />Always us.";
	yesButton.setAttribute("disabled", "true");
	noButton.classList.add("vanish");
	noButton.setAttribute("disabled", "true");
	burstHearts();

	window.setTimeout(() => {
		finalScreen.classList.add("show");
		finalScreen.setAttribute("aria-hidden", "false");
	}, 900);
};

noButton.addEventListener("click", handleNo);
yesButton.addEventListener("click", handleYes);
window.addEventListener("resize", () => {
	initialGap = null;
	if (!noButton.classList.contains("vanish")) {
		nudgeNo();
	}
});

