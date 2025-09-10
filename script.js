function toggleDarkMode() {
  document.body.classList.toggle('dark');
  const btn = document.querySelector('.toggle-btn');
  if (document.body.classList.contains('dark')) {
    btn.textContent = '☀️ Light Mode';
    localStorage.setItem('theme', 'dark');
  } else {
    btn.textContent = '🌙 Dark Mode';
    localStorage.setItem('theme', 'light');
  }
}


window.onload = function() {
  const theme = localStorage.getItem('theme');
  if (theme === 'dark') {
    document.body.classList.add('dark');
    document.querySelector('.toggle-btn').textContent = '☀️ Light Mode';
  }

  
  document.body.classList.add('fade-in');

  
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const href = this.getAttribute("href");

      document.body.classList.remove("fade-in");
      document.body.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = href;
      }, 500); 
    });
  });
};