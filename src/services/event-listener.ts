const addEventListner = (
  onBackPressed: () => void
) => {
  window.bridge = {
    onBackPressed: null,
  };
    // android
    window.bridge.onBackPressed = onBackPressed;
}

export {
  addEventListner
}