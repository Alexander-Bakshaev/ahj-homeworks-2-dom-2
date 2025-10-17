function updateArrow(field, ascending) {
  const th = document.querySelector(`#sort-${field}`);
  
  // Remove arrow classes from all headers
  document.querySelectorAll('th').forEach(header => {
    header.classList.remove('sort-asc', 'sort-desc');
    const arrow = header.querySelector('.arrow');
    if (arrow) arrow.remove();
  });
  
  // Add appropriate class to current header
  th.classList.add(ascending ? 'sort-asc' : 'sort-desc');
  
  // Create and append arrow
  const arrow = document.createElement('span');
  arrow.className = 'arrow';
  arrow.innerHTML = '▲';
  arrow.classList.add(ascending ? 'up' : 'down');
  th.appendChild(arrow);
}

export default updateArrow;
