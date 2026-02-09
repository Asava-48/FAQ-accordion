const faqQuestionButton = document.querySelectorAll(".faq-question");


faqQuestionButton.forEach((button) => {
  button.addEventListener("click", () => {
    
    const isSelected = button.getAttribute('aria-expanded') === 'true';

    button.setAttribute("aria-expanded", !isSelected);


    button.nextElementSibling.setAttribute("aria-hidden", isSelected);
    
    const icon = button.querySelector("img");
    
    if (isSelected) {
      icon.src = "./assets/images/icon-plus.svg";
    } else {
      icon.src = "./assets/images/icon-minus.svg";
    }
  });
});