const questions = [
    {
        title: "What is the Onyx warranty policy?",
        description: "All Onyx devices include a one year limited warranty covering manufacturing defects."
    },
    {
        title: "Does Onyx offer financing options?",
        description: "Onyx offers monthly payment options for eligible products."
    },
    {
        title: "Can I trade in my current device?",
        description: "Yes, you can trade in your eligible device and receive credit toward a new Onyx product."
    },
    {
        title: "Does Onyx offer free shipping?",
        description: "Onyx offers free shipping on all eligible devices purchased through our online store."
    }
];

const questionContainer = document.querySelector("#question-cards");
const questionDetails = document.querySelector("#question-details");

function displayQuestions(questionList) {
    questionContainer.innerHTML = "";

    questionList.forEach(question => {
        const card = document.createElement("div");
        const title = document.createElement("p");
        const button = document.createElement("button");

        card.classList.add("question");
        button.classList.add("third-button");

        title.textContent = question.title;
        button.textContent = "Learn More";

        button.addEventListener("click", () => {
            displayQuestionDetails(question);
        });

        card.appendChild(title);
        card.appendChild(button);
        questionContainer.appendChild(card);
    })
}

displayQuestions(questions);

function displayQuestionDetails(question) {
    questionDetails.innerHTML = `
        <h2>${question.title}</h2>
        <p>${question.description}</p>
        <button id="closeModal" aria-label="Close">Done</button>
    `;

    questionDetails.showModal();

    questionDetails.querySelector("#closeModal").addEventListener("click", () => {
        questionDetails.close();
    });
}

questionDetails.addEventListener('click', (event) => {
  if (event.target === questionDetails) {
    questionDetails.close();
  }
});