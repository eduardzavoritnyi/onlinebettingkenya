document.addEventListener('DOMContentLoaded', function () {
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (!burger || !mobileMenu) return;

  burger.addEventListener('click', function () {
    burger.classList.toggle('is-active');
    mobileMenu.classList.toggle('is-active');
    document.body.classList.toggle('menu-open');
  });
});

const categoryDropdown = document.querySelector('.mobile-category-dropdown');

if (categoryDropdown) {
  const toggle = categoryDropdown.querySelector('.mobile-category-dropdown__toggle');
  const current = categoryDropdown.querySelector('.mobile-category-dropdown__current');
  const links = categoryDropdown.querySelectorAll('.mobile-category-dropdown__menu a');

  toggle.addEventListener('click', () => {
    const isOpen = categoryDropdown.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      current.textContent = link.textContent.trim();
      links.forEach((item) => item.classList.remove('is-active'));
      link.classList.add('is-active');
      categoryDropdown.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (event) => {
    if (!categoryDropdown.contains(event.target)) {
      categoryDropdown.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

document.querySelectorAll('.code-box__copy').forEach((button) => {
  button.addEventListener('click', async () => {
    const targetSelector = button.getAttribute('data-copy-target');
    const target = document.querySelector(targetSelector);

    if (!target) return;

    const textToCopy = target.textContent.trim();
    const originalText = button.textContent;

    try {
      await navigator.clipboard.writeText(textToCopy);
      button.textContent = 'Copied';
      button.classList.add('is-copied');

      setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('is-copied');
      }, 1800);
    } catch (error) {
      button.textContent = 'Failed';

      setTimeout(() => {
        button.textContent = originalText;
      }, 1800);
    }
  });
});
