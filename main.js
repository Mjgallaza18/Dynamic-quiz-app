$(document).ready(function () {

    // Normalize text for comparison
    function normalize(text) {
        return text
            .trim()
            .replace(/\s+/g, " ")
            .toLowerCase();
    }

    // 20 questions
    const questions = [
        { q: "1. What does HTML stand for?", answer: "hyper text markup language" },
        { q: "2. CSS stands for?", answer: "cascading style sheets" },
        { q: "3. Tag for line break?", answer: "<br>" },
        { q: "4. Keyword to declare a variable?", answer: "let" },
        { q: "5. DOM stands for?", answer: "document object model" },
        { q: "6. CSS property for text color?", answer: "color" },
        { q: "7. Hide element in jQuery?", answer: ".hide()" },
        { q: "8. Largest tag?", answer: "<h1>" },
        { q: "9. CSS selector for class?", answer: "." },
        { q: "10. CSS background property?", answer: "background" },
        { q: "11. jQuery function alert?", answer: "alert()" },
        { q: "12. Image tag?", answer: "<img>" },
        { q: "13. ID selector symbol?", answer: "#" },
        { q: "14. Input attribute for image source?", answer: "src" },
        { q: "15. CSS font property?", answer: "font-size" },
        { q: "16. JS stands for?", answer: "javascript" },
        { q: "17. jQuery is a ____ library.", answer: "javascript" },
        { q: "18. Numbered list tag?", answer: "<ol>" },
        { q: "19. Hyperlink tag?", answer: "<a>" },
        { q: "20. Metadata file type for web pages?", answer: "html" }
    ];

    // Build quiz
    let quizHTML = "";
    questions.forEach((item, i) => {
        quizHTML += `
            <div class="question">
                <p>${item.q}</p>
                <input type="text" id="q${i}">
                <p class="error" id="err${i}"></p>
            </div>
        `;
    });
    $("#quizSection").html(quizHTML);
    
        // Validation while typing
    function validate(field) {
        let value = field.val().trim();
        let id = field.attr("id").replace("q", "");
        let err = $("#err" + id);

        if (value === "") {
            field.addClass("incorrect").removeClass("correct");
            err.text("This field cannot be empty");
        } else {
            field.addClass("correct").removeClass("incorrect");
            err.text("");
        }
    }

    $("input").keyup(function () { validate($(this)); });
    $("input").blur(function () { validate($(this)); });

    // Start quiz
    $("#startBtn").click(function () {
        $("#startScreen").hide();
        $("#quizSection").show();
        $("#submitBtn").show();
    });

    // Submit quiz & show results
    $("#submitBtn").click(function () {

        let score = 0;
        let resultsHTML = `<div id="answersBox">`;

        questions.forEach((item, i) => {

            let userAns = normalize($("#q" + i).val());
            let correctAns = normalize(item.answer);

            if (userAns === correctAns) {
                score++;
                resultsHTML += `
                    <p class="correct">
                        ✔ <strong>${item.q}</strong><br>
                        Correct: <span>${item.answer}</span>
                    </p>
                `;
            } else {
                resultsHTML += `
                    <p class="wrong">
                        ❌ <strong>${item.q}</strong><br>
                        Your Answer: <span>${$("#q" + i).val()}</span><br>
                        Correct Answer: <span>${item.answer}</span>
                    </p>
                `;
            }

        });

        resultsHTML += "</div>";

        $("#quizSection").hide();
        $("#submitBtn").hide();
        $("#resultSection").show();

        $("#scoreDisplay").html(`
            <span style="font-size:22px;">
                Your Score: <strong>${score} / ${questions.length}</strong>
            </span>
        `);

        $("#answersBox").remove();
        $("#resultSection").append(resultsHTML);
    });

    // Retry quiz
    $("#retryBtn").click(function () {
        $("input").val("").removeClass("correct incorrect");
        $(".error").text("");
        $("#answersBox").remove();

        $("#resultSection").hide();
        $("#quizSection").show();
        $("#submitBtn").show();
    });

});