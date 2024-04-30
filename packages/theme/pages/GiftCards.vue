<template>
  <div class="cus-content-container">
    <div class="cus-gift-card">
      <div class="content">
        <h4>Gift Cards</h4>
        <div class="img-sec">
          <img
            class="full-width"
            alt=""
            src="~/assets/images/content_gift_card_banner.jpeg"
          />
        </div>

        <p>Purchase your E-Gift card here.</p>

        <p>
          Select the voucher value you would like to purchase, enter the
          recipients email address, their name and a short message and they will
          receive their email voucher as soon as you have processed and paid for
          this order.&nbsp;
        </p>

        <p>
          As an added feature, gift cards have a diminishing balance. So if your
          recipient doesn't spend it all at once, they can spend the balance on
          future purchases.
        </p>

        <p>
          Note that the email you select for the recipient must be the same
          email address they use for purchasing on Snowgum.com.au. The gift card
          is not transferable and is emailed directly from us to the recipient.
          For gifts then it may be best to purchase the voucher on the day, at
          the time you want it delivered to your recipient.
        </p>

        <p>
          If you make a mistake with the recipients email address - don't worry
          - we can update the voucher for you. Just contact us at
          customer.service@snowgum.com.au with your name and email address and
          your recipients email address and the voucher amount and we can
          re-issue it to a new recipient for you.
        </p>

        <p>
          Any questions please contact us at customer.service@snowgum.com.au or
          phone 03 8401 5907 9am-5pm EST Mon-Fri
        </p>
        <ValidationObserver v-slot="{ handleSubmit }">
          <form
            class="form cus-gift-cards"
            @submit.prevent="handleSubmit(handleGiftPurchase)"
          >
            <ValidationProvider
              rules="required"
              v-slot="{ errors }"
              class="form__element form__element--full form__element--full-even form__select sf-component-select--underlined"
            >
              <SfSelect
                v-model="form.variant_id"
                name="value"
                label="Value"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
              >
                <SfSelectOption>
                  Select Value
                </SfSelectOption>
                <SfSelectOption
                  v-for="value in giftCards"
                  :key="value._id"
                  :value="value._id"
                >
                  {{ value.optionValues[0].name }}
                </SfSelectOption>
              </SfSelect>
            </ValidationProvider>
            <ValidationProvider
              rules="required|email"
              v-slot="{ errors }"
              class="form__element form__element--full form__element--full-even"
            >
              <SfInput
                v-model="form.email"
                label="Email"
                name="email"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
              />
            </ValidationProvider>
            <ValidationProvider
              rules="required"
              v-slot="{ errors }"
              class="form__element form__element--full form__element--full-even"
            >
              <SfInput
                v-model="form.name"
                label="Recipient name"
                name="RecipientName"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
              />
            </ValidationProvider>
            <SfTextarea
              v-model="form.note"
              class="form__element cus-note-field"
              label="Note"
              name="note"
              cols="60"
              rows="15"
              maxlength="100"
              minlength="10"
              wrap="soft"
              :readonly="true"
              placeholder="Type a note"
            >
              <!-- :valid="!errors[0]" :errorMessage="errors[0]" -->
            </SfTextarea>
            <!-- </ValidationProvider> -->
            <SfLoader
              :class="{ loader: giftCardLoader }"
              :loading="giftCardLoader"
            >
              <div class="form__action">
                <SfButton :disabled="giftCardLoader" type="submit"
                  >Submit</SfButton
                >
              </div>
            </SfLoader>
          </form>
        </ValidationObserver>
      </div>
    </div>
  </div>
</template>
<script>
import {
  SfInput,
  SfSelect,
  SfButton,
  SfTextarea,
  SfLoader,
} from '@storefront-ui/vue';
import { ref, watch, reactive, computed, useRoute } from '@nuxtjs/composition-api';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
import { required, email } from 'vee-validate/dist/rules';
import {
  useProduct,
  useCart,
  productGetters,
  useGiftCard,
} from '@vue-storefront/spree';
import { onSSR, useVSFContext } from '@vue-storefront/core';
export default {
  name: 'GiftCards',
  components: {
    SfButton,
    SfInput,
    SfSelect,
    SfTextarea,
    ValidationProvider,
    ValidationObserver,
    SfLoader,
  },
  mounted() {
    this.handleTrackViewItem();
  },
  setup() {
    const form = ref({});
    const userEmail = ref('');
    const { products, search, loading: loader } = useProduct('products');
    const { setCart } = useCart();
    const route = useRoute();
    // const context = useVSFContext();
    const { $toast, context,$spree } = useVSFContext();
    const { search: addGift, result, error: giftCardError } = useGiftCard('');
    const giftCardLoader = ref(false);
    const handleForm = (fn) => async () => {
      resetErrorValues();
      await fn({ giftCards: form.value });
    };
    const handleGiftPurchase = async () => {
      // const result = await context.$spree.api.buyGiftCard(form.value);
      giftCardLoader.value = true;
      const { variant_id, email, name, note = '' } = form.value;
      const res = await addGift({
        variant_id,
        email,
        name,
        note,
      });
      const updatedCart = await $spree.api.getCart();
        setCart(updatedCart);
      if (giftCardError?.value?.search?.message) {
        let errorMes = giftCardError.value.search.message;
        $toast.error(errorMes, { duration: 5000 });
        giftCardError.value.search = null;
        giftCardLoader.value = false;
      } else {
        $toast.success('Gift card successfully added to cart', {
          duration: 5000,
        });
        giftCardLoader.value = false;
      }
    };
    onSSR(async () => {
      await search({ slug: 'snowgum-e-gift-card' });
    });

    const trackEvent = (eventName, eventData) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...eventData,
      });
    };

    const handleTrackViewItem = async () => {
      trackEvent('pageView', {
          'pageTitle': 'Gift Cards',  
          'pageURL': window.location.href,
      });
    };
    
    const product = computed(
      () =>
        productGetters.getFiltered(products.value, {
          master: true,
        })[0]
    );
    const giftCards = computed(() => products.value);
    const optionTypes = computed(() =>
      productGetters.getOptionTypeNames(product.value)
    );
    const options = computed(() =>
      productGetters.getAttributes(products.value, optionTypes.value)
    );
    // const configuration = computed(() =>
    //   productGetters.getAttributes(product.value, optionTypes.value)
    // );

    return {
      form,
      userEmail,
      handleForm,
      handleGiftPurchase,
      giftCards,
      options,
      giftCardLoader,
      handleTrackViewItem,
    };
  },
  head() {
  const link = this.$route.path;
  const baseUrl = process.env.BASE_URL || 'https://snowgum.com.au';
  let title = 'Gift Cards | Snowgum Shop';
    return {
      title,
      link: [
        { rel: 'canonical', href: baseUrl+link } 
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
.cus-gift-card {
  box-sizing: border-box;
  padding: 0 var(--spacer-sm);

  @include for-desktop {
    padding: 0 var(--spacer-sm);
    max-width: 750px;
    margin: 0 auto;
  }
}

.form {
  padding: var(--spacer-sm) 0;

  &__group {
    display: flex;
    align-items: flex-start;
  }

  &__action-button {
    &:first-child {
      margin: var(--spacer-sm) 0 0 0;
    }

    &--secondary {
      margin: var(--spacer-sm) 0 var(--spacer-sm) var(--spacer-base);
    }
  }

  &__button {
    --button-width: 100%;
  }

  .form {
    &__action {
      margin-top: var(--spacer-lg);

      button {
        width: 100%;
      }
    }
  }

  @include for-mobile {
    #message {
      padding: var(--spacer-sm);
      box-sizing: border-box;
      margin: 1rem 0 1rem 0;
      width: 100%;
    }

    &__element--range {
      margin: var(--spacer-sm) 0 var(--spacer-2xl);
    }

    .sf-button {
      --button-width: auto;
      margin-top: var(--spacer-xs);
    }
  }

  @include for-desktop {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;

    &__element {
      margin: 0 0 var(--spacer-2xs) 0;
      flex: 0 0 100%;

      &--half {
        flex: 1 1 50%;

        &-even {
          padding: 0 0 0 var(--spacer-xl);
        }
      }

      &--range {
        margin: var(--spacer-xl) var(--spacer-base) var(--spacer-2xl);
      }
    }

    &__action {
      flex: 0 0 100%;
      display: flex;
    }

    &__button {
      --button-width: 100%;
    }
  }
}
</style>
