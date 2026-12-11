(function () {
  "use strict";

  function initQuiz() {
    var container = document.querySelector("[data-quiz]");
    if (!container) return;

    var questions = Array.prototype.slice.call(container.querySelectorAll(".quiz-q"));
    var scoreEl = container.querySelector("[data-quiz-score]");
    var resetBtn = container.querySelector("[data-quiz-reset]");

    function updateScore() {
      var answered = 0;
      var correct = 0;
      questions.forEach(function (q) {
        if (q.dataset.answered === "1") {
          answered += 1;
          if (q.dataset.correct === "1") correct += 1;
        }
      });
      if (scoreEl) {
        scoreEl.textContent = "Score: " + correct + " / " + questions.length + " (" + answered + " answered)";
      }
    }

    questions.forEach(function (q) {
      var answer = q.dataset.answer;
      var rightText = q.dataset.explainRight || "Correct.";
      var wrongText = q.dataset.explainWrong || "Not quite. Review the explanation above.";
      var fb = q.querySelector(".quiz-fb");
      var opts = Array.prototype.slice.call(q.querySelectorAll(".quiz-opt"));

      opts.forEach(function (btn) {
        btn.addEventListener("click", function () {
          opts.forEach(function (other) {
            other.classList.remove("is-right", "is-wrong");
          });
          var picked = btn.dataset.choice;
          var isRight = picked === answer;
          q.dataset.answered = "1";
          q.dataset.correct = isRight ? "1" : "0";

          if (isRight) {
            btn.classList.add("is-right");
            if (fb) {
              fb.className = "quiz-fb show ok";
              fb.textContent = "Correct — " + rightText;
            }
          } else {
            btn.classList.add("is-wrong");
            opts.forEach(function (other) {
              if (other.dataset.choice === answer) {
                other.classList.add("is-right");
              }
            });
            if (fb) {
              fb.className = "quiz-fb show bad";
              fb.textContent = "Not quite — " + wrongText;
            }
          }
          updateScore();
        });
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        questions.forEach(function (q) {
          delete q.dataset.answered;
          delete q.dataset.correct;
          var fb = q.querySelector(".quiz-fb");
          if (fb) {
            fb.className = "quiz-fb";
            fb.textContent = "";
          }
          Array.prototype.slice.call(q.querySelectorAll(".quiz-opt")).forEach(function (btn) {
            btn.classList.remove("is-right", "is-wrong");
          });
        });
        updateScore();
      });
    }

    updateScore();
  }

  function initChecklist() {
    var list = document.querySelector("[data-checklist]");
    if (!list) return;
    var key = list.dataset.checklist || "teach-checklist-v1";
    var boxes = Array.prototype.slice.call(list.querySelectorAll('input[type="checkbox"]'));
    var saved = {};
    try {
      saved = JSON.parse(window.localStorage.getItem(key) || "{}");
    } catch (err) {
      saved = {};
    }

    boxes.forEach(function (box, idx) {
      var id = box.dataset.item || String(idx);
      if (saved[id]) box.checked = true;
      box.addEventListener("change", function () {
        saved[id] = box.checked;
        try {
          window.localStorage.setItem(key, JSON.stringify(saved));
        } catch (err) {
          /* ignore storage quota errors */
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initQuiz();
    initChecklist();
  });
})();
