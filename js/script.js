"use strict";

gsap.registerPlugin(TextPlugin);

// *** Select Elements ***
const body = document.getElementById("body");
const container = document.getElementById("container");
const camera = document.getElementById("camera");
const btn = document.getElementById("btn");
const arrow = document.getElementById("arrow");
const smile = document.getElementById("smile");
const analyzing = document.getElementById("analyzing");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const sentences = document.querySelectorAll(".sentences li");
const newSentences = Array.from(sentences);
const containerButtons = document.querySelectorAll(
	".container__buttons .container__buttons-btn",
);
const acceptButton = document.getElementById("accept-button");
const retakeButton = document.getElementById("retake-button");
const acceptPhotoMessage = document.getElementById("accept-photo");
const retakePhotoMessage = document.getElementById("retake-photo");
const finalMessage = document.getElementById("final-message");
// *** End of Select Elements ***

// *** First short | Accept | Retake Sentences ***
const shortSentences = [
	"Analysis complete.",
	"Was this expected?",
	"Do you accept this result?",
];

const acceptSentences = ["Result accepted.", "You have accepted this reality."];

const retakeSentences = [
	"Retake request rejected.",
	"Current face already optimized.",
];
// *** End of First short | Accept | Retake Sentences ***

// *** Version 02 - Advanced ***

// *** Final Message Function ***
const finalMessageFunction = () => {
	const finalMessageSentence = "Thanks for using Camera.";

	finalMessage.innerHTML = finalMessageSentence
		.split("")
		.map((letter) => {
			return `<span>${letter}</span>`;
		})
		.join("");

	const finalMessageSpans = finalMessage.querySelectorAll("span");

	const finalMessageSpansFunction = () => {
		const finalMessageSpansTimeline = gsap.timeline();

		finalMessageSpansTimeline
			.to(finalMessageSpans, {
				scale: 0,
				autoAlpha: 1,
				stagger: 0.05,
				duration: 0.5,
			})
			.to(finalMessageSpans, {
				scale: 1,
				duration: 0.3,

				onComplete: () => {
					finalMessage.classList.add("scale-x");
				},
			});
	};

	finalMessageSpansFunction();
};
// *** End of Final Message Function ***

// *** Accept Sentences Function ***
const acceptSentencesFunction = () => {
	const acceptTimeline = gsap.timeline().delay(1);
	acceptTimeline
		.to(acceptPhotoMessage, {
			duration: 1,
			ease: "none",
			text: acceptSentences[0],
		})
		.to(
			acceptPhotoMessage,
			{
				duration: 0.5,
				ease: "none",
				text: "",
			},
			"+=1",
		);

	acceptTimeline.to({}, { duration: 1 });

	acceptTimeline
		.to(acceptPhotoMessage, {
			duration: 1,
			ease: "none",
			text: acceptSentences[1],
		})
		.to(
			acceptPhotoMessage,
			{
				duration: 0.5,
				ease: "none",
				text: "",
			},
			"+=2",
		);

	return acceptTimeline;
};
// *** End of Accept Sentences Function ***

// *** Accept Sentences Function ***
const retakeSentencesFunction = () => {
	const retakeTimeline = gsap.timeline().delay(1);
	retakeTimeline
		.to(retakePhotoMessage, {
			duration: 1,
			ease: "none",
			text: retakeSentences[0],
		})
		.to(
			retakePhotoMessage,
			{
				duration: 0.5,
				ease: "none",
				text: "",
			},
			"+=1",
		);

	retakeTimeline.to({}, { duration: 1 });

	retakeTimeline
		.to(retakePhotoMessage, {
			duration: 1,
			ease: "none",
			text: retakeSentences[1],
		})
		.to(
			retakePhotoMessage,
			{
				duration: 0.5,
				ease: "none",
				text: "",
			},
			"+=2",
		);

	return retakeTimeline;
};
// *** End of Accept Sentences Function ***

// *** Handle Buttons Function ***
const handleClickButtons = (e) => {
	const clickedButton = e.currentTarget;
	const buttonsTimeline = gsap.timeline();

	[...containerButtons].forEach((oneButton) => {
		buttonsTimeline.to(
			oneButton,
			{
				autoAlpha: 0,
				duration: 0.65,
				ease: "power2.out",
				y: 150,
			},
			"+=0.25",
		);
	});

	if (clickedButton.id === acceptButton.id) {
		const acceptTimeline = acceptSentencesFunction();
		buttonsTimeline.add(acceptTimeline);
		buttonsTimeline.add(() => finalMessageFunction(), "+=.5");

		return;
	}

	if (clickedButton.id === retakeButton.id) {
		const retakeTimeline = retakeSentencesFunction();
		buttonsTimeline.add(retakeTimeline);
		buttonsTimeline.add(() => finalMessageFunction(), "+=.5");

		return;
	}
};

const buttonsFunction = () => {
	[...containerButtons].forEach((oneButton) => {
		gsap.to(
			oneButton,
			{
				autoAlpha: 1,
				duration: 0.65,
				ease: "power2.out",
				y: 0,
			},
			"+=0.25",
		);
	});
};
// *** End of Handle Buttons Function ***

// *** First Sentences Funtion ***
const sentencesFunction = () => {
	const sentencesTimeline = gsap.timeline();

	newSentences.forEach((newSentence, index) => {
		sentencesTimeline.to(newSentence, {
			duration: 1,
			ease: "none",
			text: shortSentences[index],
		});
	});

	sentencesTimeline.to({}, { duration: 1.5 });

	newSentences.forEach((newSentence) => {
		sentencesTimeline.to(
			newSentence,
			{
				autoAlpha: 0,
				y: -30,
				duration: 0.2,
			},
			"+=0.3",
		);
	});
};
// *** End of First Sentences Funtion ***

// *** Camera Init ***
const cameraInit = function () {
	const cameraTimeline = gsap.timeline();

	cameraTimeline
		.to(btn, {
			onStart: () => btn.classList.add("active"),
		})
		.add(() => smile.classList.add("smile"))
		.add(() => btn.classList.remove("active"), "+=2")
		.add(() => smile.classList.remove("smile"))
		.add(() => body.classList.add("flash"), "+=1")
		.add(() => body.classList.remove("flash"), "+=0.5")
		.to(
			container,
			{
				autoAlpha: 0,
				duration: 0.5,
			},
			"+=1",
		)
		.to(
			analyzing,
			{
				autoAlpha: 1,
				duration: 0.5,

				onComplete: () => {
					analyzing.classList.add("start");
				},
			},
			"+=0.3",
		)
		.to(analyzing, { autoAlpha: 0, duration: 0.5, delay: 3.25 })
		.to(lightbox, {
			autoAlpha: 1,
			duration: 0.5,
			delay: 1,
		})
		.fromTo(
			lightboxImage,
			{
				scale: 1.3,
				filter: "blur(20px)",
				rotate: 2,
				delay: 1,
			},
			{
				scale: 1,
				filter: "blur(0px)",
				rotate: 0,
				duration: 0.8,
				ease: "power3.out",
			},
		)
		.to(lightbox, {
			autoAlpha: 0,
			duration: 0.3,
			delay: 2,
		})
		.add(() => sentencesFunction())
		.add(() => buttonsFunction());
};
// *** End of Camera Init ***

// *** ADD | REMOVE Classes ***
const arrowAddClass = () => arrow.classList.add("move");
const arrowRemoveClass = () => arrow.classList.remove("move");
// *** End of ADD | REMOVE Classes ***

// *** Event Listeners ***
camera.addEventListener("click", cameraInit);
camera.addEventListener("mouseenter", arrowAddClass);
camera.addEventListener("mouseleave", arrowRemoveClass);

containerButtons.forEach((btn) => {
	btn.addEventListener("click", handleClickButtons);
});
// *** End of Event Listeners ***
// *** End of Version 02 - Advanced ***

// *** Version 01 - Basic ***
// camera.addEventListener("click", () => {
// 	btn.classList.add("active");
// 	smile.classList.add("smile");
// 	animateSmile();
// });

// camera.addEventListener("mouseenter", () => {
// 	arrow.classList.add("move");
// });

// camera.addEventListener("mouseleave", () => {
// 	arrow.classList.remove("move");
// });

// function animateSmile() {
// 	setTimeout(() => {
// 		setTimeout(() => {
// 			btn.classList.remove("active");

// 			blink();
// 		}, 2000);
// 		smile.classList.remove("smile");
// 	}, 1500);
// }

// function blink() {
// 	body.classList.add("flash");
// 	setTimeout(() => {
// 		body.classList.remove("flash");
// 	}, 2000);
// }
// *** End of Version 01 - Basic ***
