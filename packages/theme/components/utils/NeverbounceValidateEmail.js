const NeverbounceValidateEmail = (email) => {
    console.log("Validating email:", email);
    return new Promise((resolve, reject) => {
        console.log("Promise email:", email);
        if (!email || typeof email !== 'string') {
            return reject('Invalid email address format');
        }
        console.log("verifyEmail email:", email);
        const verifyEmail = () => {
            window.NeverBounce.verify(email, (result) => {
                console.log('Validation result:', result);
                if (result && result.result === 'valid') {  // Check 'result' property for validation status
                    resolve('Valid email address');
                    console.log('Validation result VERYFY valid email:', result);
                } else {
                    console.log('Validation result VERYFY valid email:', result);
                    reject('Invalid email address');
                }
            });
        };

        // Check if NeverBounce is already available
        if (window.NeverBounce) {
            console.log('NeverBounce already available.');
            verifyEmail();
            console.log("verifyEmail window:", email);
        } else {
            // Avoid loading the script multiple times
            if (!document.getElementById('neverbounce-script')) {
                // Load the script if not already loaded
                console.log("getElementById window:", email);
                const script = document.createElement('script');
                script.id = 'neverbounce-script';
                script.src = "https://cdn.neverbounce.com/widget/dist/NeverBounce.js";
                script.async = true;
                script.onload = () => {
                    console.log('NeverBounce script loaded.');
                    // Check if NeverBounce is available after loading
                    if (window.NeverBounce) {
                        verifyEmail();
                        console.log('NeverBounce script verifyEmail.');
                    } else {
                        console.log('NeverBounce script verifyEmail REJECT.');
                        reject('NeverBounce object not available after loading script');
                    }
                };
                script.onerror = () => {
                    console.log('NeverBounce script onerror.');
                    reject('Failed to load NeverBounce script');
                };
                document.head.appendChild(script);
                console.log('NeverBounce script end.');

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






