
/* ==================================
   THE READING ROOM — GAME ENGINE
================================== */

function showResult(id, message) {
    const result = document.getElementById(id);

    if (!result) return;

    result.textContent = message;
    result.classList.add("visible");
}

function hideResult(id) {
    const result = document.getElementById(id);

    if (result) {
        result.textContent = "";
        result.classList.remove("visible");
    }
}

/* THE VERDICT */

document.querySelectorAll('[data-game="verdict"]').forEach(button => {
    button.addEventListener("click", () => {
        const verdict = button.dataset.value;

        showResult(
            "verdict-result",
            verdict === "GUILTY"
                ? "THE JURY HAS SPOKEN. GUILTY! But remember: a book can be imperfect and still be worthwhile."
                : "NOT GUILTY! The defendant has been acquitted. Perhaps the critics were a little harsh."
        );
    });
});

/* THE TBR TEST */

document.querySelectorAll('[data-game="tbr"]').forEach(button => {
    button.addEventListener("click", () => {
        const answer = button.dataset.value;

        showResult(
            "tbr-result",
            answer === "ADD TO MY TBR"
                ? "A new addition to your reading list! Now let's hope the book lives up to its promise."
                : "The book has failed to impress you. Your TBR list remains protected."
        );
    });
});

/* COVER STORY: UNKNOWN */

document.getElementById("blind-yes").addEventListener("click", () => {
    showResult(
        "blind-result",
        "A brave reader! Your mystery book is inspired by historical fiction like Half of a Yellow Sun by Chimamanda Ngozi Adichie."
    );
});

document.getElementById("blind-no").addEventListener("click", () => {
    showResult(
        "blind-result",
        "Fair enough. Some of us need a little more information before committing to 400 pages!"
    );
});

/* THE HOT TAKE DESK */

document.querySelectorAll('[data-game="hot"]').forEach(button => {
    button.addEventListener("click", () => {
        const answer = button.dataset.value;

        showResult(
            "hot-result",
            answer === "VALID"
                ? "YOU AGREE! Beautiful prose matters, but storytelling needs substance too. A pretty sentence cannot carry an entire novel."
                : "YOU DISAGREE! And that's a perfectly defensible position. Some stories are worth reading for the language alone."
        );
    });
});

/* WHO SAID THAT? */

document.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => {
        const result = document.getElementById("guess-result");

        document.querySelectorAll(".quiz-option").forEach(option => {
            option.disabled = true;
        });

        if (button.dataset.answer === "correct") {
            showResult(
                "guess-result",
                "CORRECT! 🎉 You know your Adichie. Americanah is the answer."
            );
        } else {
            showResult(
                "guess-result",
                "NOT QUITE! The answer is Americanah by Chimamanda Ngozi Adichie."
            );
        }

        const replay = document.createElement("button");
        replay.textContent = "PLAY AGAIN";
        replay.style.marginTop = "15px";

        replay.addEventListener("click", () => {
            document.querySelectorAll(".quiz-option").forEach(option => {
                option.disabled = false;
            });

            hideResult("guess-result");
            replay.remove();
        });

        result.appendChild(replay);
    });
});

/* THE CHARACTER FILES */

document.querySelectorAll('[data-game="character"]').forEach(button => {
    button.addEventListener("click", () => {
        const answer = button.dataset.value;

        showResult(
            "character-result",
            answer === "MISUNDERSTOOD"
                ? "THE DEFENCE HAS BEEN HEARD. Perhaps the character had good intentions, even if the execution was questionable."
                : "CASE CLOSED? Good intentions do not automatically excuse harmful decisions. The prosecution rests."
        );
    });
});

/* REPLAY INDIVIDUAL GAMES */

document.querySelectorAll(".interactive-section").forEach(section => {
    const buttons = section.querySelectorAll(
        '.choice-btn, #blind-yes, #blind-no'
    );

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const result = section.querySelector(".game-result");

            if (!result || section.querySelector(".replay-button")) return;

            const replay = document.createElement("button");
            replay.className = "replay-button";
            replay.textContent = "CHANGE MY VERDICT";
            replay.style.marginTop = "15px";

            replay.addEventListener("click", () => {
                hideResult(result.id);
                replay.remove();
            });

            result.appendChild(replay);
        });
    });
});
