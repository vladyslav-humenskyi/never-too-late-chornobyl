// Close a <dialog> when the click lands on its ::backdrop
// (the backdrop reports the dialog itself as target, outside its box).
export const closeOnBackdrop = dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isInside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!isInside) dialog.close();
  });
};
