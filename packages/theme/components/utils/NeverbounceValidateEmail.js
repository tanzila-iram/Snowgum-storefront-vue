const NeverbounceValidateEmail = (email) => {
  return new Promise((resolve, reject) => {
    if (!email || typeof email !== 'string') {
      return reject('Invalid email address format');
    }

    const verifyEmail = () => {
      window.NeverBounce.verify(email, (result) => {
        // Check 'result' property for validation status
        if (result && result.result === 'valid') {
          resolve('Valid email address');
        } else {
          reject('Invalid email address');
        }
      });
    };

    // Check if NeverBounce is already available
    if (window.NeverBounce) {
      verifyEmail();
    } else {
      const script = document.createElement('script');
      script.id = 'neverbounce-script';
      script.src = 'https://cdn.neverbounce.com/widget/dist/NeverBounce.js';
      script.async = true;

      // Avoid loading the script multiple times
      if (!document.getElementById('neverbounce-script')) {
        // Load the script if not already loaded
        script.onload = () => {
          // Check if NeverBounce is available after loading
          if (window.NeverBounce) {
            verifyEmail();
          } else {
            reject('NeverBounce object not available after loading script');
          }
        };

        script.onerror = () => {
          reject('Failed to load NeverBounce script');
        };

        document.head.appendChild(script);
      } else {
        // Wait for the script to load if it's in the process of loading
        script.onload = () => {
          if (window.NeverBounce) {
            verifyEmail();
          } else {
            reject('NeverBounce object not available after loading script');
          }
        };

        script.onerror = () => {
          reject('Failed to load NeverBounce script');
        };
      }
    }
  });
};

export default NeverbounceValidateEmail;
