// essaye de toast en cas de succès
// fonction pour voir le toast
export function showToast() {
  const toast = document.querySelector("#toast");
  toast.className = `notification is-success is-light toast show`;
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}