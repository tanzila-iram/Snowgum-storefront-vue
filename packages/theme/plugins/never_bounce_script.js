// plugins/neverbounce.js
export default ({ app }) => {

  if (process.client) {
    window._NBSettings =({
      apiKey: process.env.NEVER_BOUNCE_API_KEY,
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




