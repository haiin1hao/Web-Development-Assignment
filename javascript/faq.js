
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement; 
      const answer = faqItem.querySelector('.faq-answer'); 
      const arrow = question.querySelector('.arrow');

    
      faqItem.classList.toggle('active');

  
      if (faqItem.classList.contains('active')) {
        answer.style.maxHeight = answer.scrollHeight + 'px'; 
        arrow.style.transform = 'rotate(180deg)';
      } else {
        answer.style.maxHeight = 0; 
        arrow.style.transform = 'rotate(0deg)'; 
      }
    });
  });
