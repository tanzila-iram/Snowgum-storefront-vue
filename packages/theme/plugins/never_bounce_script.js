// plugins/neverbounce.js
export default ({ app }) => {

  if (process.client) {
    window._NBSettings =({
      apiKey: 'public_47be997daea00e2e50058aeee7d21b22',
      acceptedStatusCodes: [0],
      displayPoweredBy: false,
      timeout: 10,
      loadingMessage: 'Loading...',
      acceptedMessage: 'Valid email',
      rejectedMessage: 'Invalid email',
    });
    const script = document.createElement('script');
    script.src = 'https://cdn.neverbounce.com/widget/dist/NeverBounce.js';
    script.async = true;
    document.body.appendChild(script);
  }
};




