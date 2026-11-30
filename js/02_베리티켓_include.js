window.addEventListener('load', () => {
  const allElements = document.querySelectorAll('[data-include-path]');

  allElements.forEach(async el => {
    const includePath = el.dataset.includePath;
    try {
      const response = await fetch(includePath);
      if (response.ok) {
        const html = await response.text();
        el.outerHTML = html;
      } else {
        console.error(`Failed to load: ${includePath} (status ${response.status})`);
      }
    } catch (err) {
      console.error(`Error loading ${includePath}:`, err);
    }
  });
});

