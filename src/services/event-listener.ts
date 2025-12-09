const onBackPressEventListner = (
  onBackPressed: () => void
) => {
  window.bridge = {
    onBackPressed: null,
  };
    // android
    window.bridge.onBackPressed = onBackPressed;
}

const onCloseTappedEventListner = (
  onCloseTapped: () => void
) => {
    window.bridge.onCloseTapped = onCloseTapped;
}

const onMoreInfoTappedEventListner = (
  onMoreInfoTapped: () => void
) => {
    window.bridge.onMoreInfoTapped = onMoreInfoTapped;
}

export {
  onBackPressEventListner,
  onCloseTappedEventListner,
  onMoreInfoTappedEventListner
}