document.addEventListener('DOMContentLoaded', () => {

  const dropdowns = document.querySelectorAll('.dropdown');

  dropdowns.forEach(dropdown => {
    const valueElem = dropdown.querySelector('.dropdown__value');
    const listElem = dropdown.querySelector('.dropdown__list');

    
    valueElem.addEventListener('click', () => {
      
      dropdowns.forEach(otherDropdown => {
        if (otherDropdown !== dropdown) {
          otherDropdown.querySelector('.dropdown__list').classList.remove('dropdown__list_active');
        }
      });

      listElem.classList.toggle('dropdown__list_active');
    });

    listElem.addEventListener('click', (event) => {
    
      const link = event.target.closest('.dropdown__link');
      if (!link) return; 

      event.preventDefault();

      valueElem.textContent = link.textContent.trim();

      listElem.classList.remove('dropdown__list_active');
    });
  });

  document.addEventListener('click', (event) => {
    dropdowns.forEach(dropdown => {
      if (!dropdown.contains(event.target)) {
        dropdown.querySelector('.dropdown__list').classList.remove('dropdown__list_active');
      }
    });
  });
});
