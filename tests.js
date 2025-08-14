const answers = {
  q1: 'b',
  q2: ['a','c'],
  q3: 'Сбор требований'
};

function checkAnswers() {
  let score = 0;

  // Single choice
  const q1 = document.querySelector('input[name="q1"]:checked');
  if (q1 && q1.value === answers.q1) score++;

  // Multiple choice
  const q2 = Array.from(document.querySelectorAll('input[name="q2"]:checked')).map(el => el.value);
  if (JSON.stringify(q2.sort()) === JSON.stringify(answers.q2.sort())) score++;

  // Fill‑in
  const q3 = document.querySelector('input[name="q3"]').value.trim();
  if (q3.toLowerCase() === answers.q3.toLowerCase()) score++;

  alert(`Ваш результат: ${score} из ${Object.keys(answers).length}`);
}
