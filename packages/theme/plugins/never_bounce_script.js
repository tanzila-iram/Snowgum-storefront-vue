// plugins/neverbounce.js
export default () => {
  if (process.client) {
    window._NBSettings = ({
      apiKey: 'public_47be997daea00e2e50058aeee7d21b22',
      acceptedStatusCodes: [0, 3, 4], // Only accept Valid [0], Accept-All (Unverifiable) [3], Unknown [4]
      displayPoweredBy: false,
      timeout: 10,
      loadingMessage: 'Loading...',
      acceptedMessage: 'Valid email',
      rejectedMessage: 'Invalid email'
    });

    const script = document.createElement('script');
    script.src = 'https://cdn.neverbounce.com/widget/dist/NeverBounce.js';
    script.async = true;
    document.body.appendChild(script);

    if (process.client) {
      document.querySelector('body').addEventListener('nb:registered', function (event) {
        const field = document.querySelector(`[data-nb-id="${event.detail.id}"]`);
        const form = field.closest('form');
        const submitButton = form ? form.querySelector('button[type="submit"]') : null;

        const disableButton = () => {
          if (submitButton) {
            submitButton.disabled = true;
            submitButton.classList.add('is-disabled--button');
          }
        };

        const enableButton = () => {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.classList.remove('is-disabled--button');
          }
        };

        const handleClearEvent = (e) => {
          disableButton();

          if (e.detail.result && e.detail.result.isError()) {
            if (e.detail.result.isThrottled()) {
              // Handle throttling case if needed
            }
            // Handle other API errors
          }

          // Handle input change (optional logic)
        };

        const handleLoadingEvent = (e) => {
          disableButton();
        };

        const handleResultEvent = (e) => {
          if (submitButton) {
            if (e.detail.result.is(_nb.settings.getAcceptedStatusCodes())) {
              enableButton(); // Enable button for valid email
            } else {
              disableButton(); // Disable button for invalid email
            }
          }
        };

        const handleSoftResultEvent = (e) => {
          disableButton(); // Disable button for non-email input

        };

        field.addEventListener('nb:clear', handleClearEvent);
        field.addEventListener('nb:loading', handleLoadingEvent);
        field.addEventListener('nb:result', handleResultEvent);
        field.addEventListener('nb:soft-result', handleSoftResultEvent);
      });
    }
  }
};
