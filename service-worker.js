// JS file: fun_ui.js
fetch('fun_elements.json')
  .then(response => response.json())
  .then(data => {
    // Randomly pick a fun background
    const bg = data.backgrounds[Math.floor(Math.random() * data.backgrounds.length)];
    document.body.style.background = bg;

    // Randomly add floating emojis for the selected category
    const category = document.getElementById('categorySelect')?.value || 'NBA';
    const emojis = data.floatingEmojis[category];
    for (let i = 0; i < 40; i++) {
      const icon = document.createElement('div');
      icon.className = 'floating-icon';
      icon.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      icon.style.left = Math.random() * 90 + 'vw';
      icon.style.top = Math.random() * 90 + 'vh';
      icon.style.fontSize = (20 + Math.random() * 30) + 'px';
      icon.style.animationDuration = (5 + Math.random() * 10) + 's';
      document.body.appendChild(icon);
    }

    // Animate all buttons randomly
    const buttons = document.querySelectorAll('button');
    buttons.forEach(btn => {
      const anim = data.buttonAnimations[Math.floor(Math.random() * data.buttonAnimations.length)];
      btn.classList.add(anim);
    });
  });
