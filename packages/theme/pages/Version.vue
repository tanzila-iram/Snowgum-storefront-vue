<template lang=''>  <div><pre>Version detail 
 commit abf38a44e822384e1d4225aa6e849a22fcdfeb03
Merge: 643010a 5ea8eb5
Author: Michael Reitano (michael@mindvision.com.au)
Date:   Tue Feb 6 12:31:37 2024 +1030

    Merge branch 'feat/dev-frontend' into production
    
    * feat/dev-frontend: (99 commits)
      Task:12. Option Type Display(Note)
      Task:Checkout visuals on Mobile (Note)
      Task:Editing Club Email Address (Note added)
      fix: cleaning up missed code
      fix: remove angle brackets from versioning
      fix: 56418 - fix missing thumbnail images in cart and checkout screen
      Task:Forgot Password Choreography
      Task:Editing Club Email Address
      fix: 56360 - Use S3 URL for product images
      Revert "fix: 56360 - Use S3 URL for product images"
      fix: Sale Items Category for home page slider(variable name update)
      fix: 56360 - Use S3 URL for product images
      Task: Option Type Display
      Sale Items Category for home page slider
      Search Function Improvements
      feat:Product image Zoom
      Product Image navigation arrows
      Task: Sizes not showing in correct order
      Task:Default Country in Checkout page
      Task:CMS Pages
      ...
    
    # Conflicts:
    #       package.json
    #       packages/api-client/src/api/getCart/index.ts
    #       packages/api-client/src/api/serializers/cart.ts
    #       packages/api-client/src/api/serializers/product.ts
    #       packages/theme/assets/styles.scss
    #       packages/theme/components/AppHeader.vue
    #       packages/theme/components/CartSidebar.vue
    #       packages/theme/components/Checkout/PaymentMethod/GiftCard.vue
    #       packages/theme/pages/Checkout.vue
    #       packages/theme/pages/Checkout/CheckoutType.vue
    #       packages/theme/pages/Checkout/Payment.vue
    #       packages/theme/pages/Home.vue
    #       packages/theme/pages/Login.vue
    #       packages/theme/pages/Product.vue
    #       yarn.lock

 create mode 100644 packages/theme/components/Modals/ForgotPasswordModal.vue
 create mode 100644 packages/theme/components/MyAccount/ProfileForm.vue
 create mode 100644 packages/theme/pages/Version.vue
 delete mode 100644 packages/theme/pages/_Version.vue
 rename packages/theme/pages/{ => pages}/AboutUs.vue (100%)
 rename packages/theme/pages/{ => pages}/ContactUs.vue (100%)
 rename packages/theme/pages/{ => pages}/GiftCards.vue (100%)
 rename packages/theme/pages/{ => pages}/PrivacyPolicy.vue (100%)
 rename packages/theme/pages/{ => pages}/ProductReturns.vue (100%)
 rename packages/theme/pages/{ => pages}/SizingGuides.vue (100%)
 rename packages/theme/pages/{ => pages}/TermsAndConditions.vue (100%)</pre></div></template><script>export default { name: 'Version' };</script><style lang=''></style>
