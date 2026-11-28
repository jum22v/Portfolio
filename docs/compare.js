const trace = document.querySelector('.trace');
if (trace) {
  const controls = trace.querySelector('.trace-controls');
  controls.hidden = false;

  controls.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-mode]');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;

    const normal = button.dataset.mode === 'normal';
    trace.classList.toggle('is-normal', normal);
    controls.querySelectorAll('button').forEach((option) => {
      option.setAttribute('aria-pressed', String(option === button));
    });
    trace.querySelector('#port-total').textContent = normal ? '1' : '21';
    trace.querySelector('#port-label').textContent = normal
      ? 'destination port across 11 legitimate connections'
      : 'distinct destination ports';
    trace.querySelector('#plot-right').textContent = normal ? '' : '21';
    trace.querySelector('#detection-result').textContent = normal
      ? 'No scan flag after tuning'
      : 'Scan flagged';
  });
}
