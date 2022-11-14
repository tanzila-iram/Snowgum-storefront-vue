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
          <form class="form" @submit.prevent="handleSubmit(handleGiftPurchase)">
            <ValidationProvider
              rules="required"
              v-slot="{ errors }"
              class="
              form__element
              form__element--full
              form__element--full-even
              form__select
              sf-component-select--underlined
            "
              tag="div"
            >
              <!-- <Field v-slot="{ value }" name="valueOption" > -->
              <SfComponentSelect
                v-model="form.giftCard"
                label="Value"
                :valid="!errors"
                :errorMessage="errors[0]"
              >
                <SfComponentSelectOption
                  v-for="valueOption in values"
                  :key="valueOption"
                  :value="valueOption"
                >
                  {{ valueOption }}
                </SfComponentSelectOption>
              </SfComponentSelect>
            </ValidationProvider>
            <!-- <option v-for="valueOption in values" :key="valueOption" :value="valueOption" :selected="value && value.includes(valueOption)">{{ valueOption }}</option>
</Field> -->

            <!-- <ValidationProvider rules="required" v-slot="{ errors }" class="
              form__element
              form__element--full
              form__element--full-even
              form__select
              sf-component-select--underlined
            "  >
              <SfComponentSelect v-model="form.value" label="Value"  :valid="!errors" :errorMessage="errors[0]">
                <SfComponentSelectOption v-for="valueOption in values" :key="valueOption" :value="valueOption">
                  {{ valueOption }}
                </SfComponentSelectOption>


              </SfComponentSelect>
            </ValidationProvider> -->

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
                v-model="form.recipientName"
                label="Recipient name"
                name="RecipientName"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
              />
            </ValidationProvider>
            <!-- <ValidationProvider rules="required" v-slot="{ errors }"> -->
            <SfTextarea
              v-model="form.message"
              class="form__element"
              label="Note"
              name="message"
              cols="60"
              rows="15"
              maxlength="100"
              minlength="10"
              wrap="soft"
              :readonly="true"
              placeholder="type a note"
            >
              <!-- :valid="!errors[0]" :errorMessage="errors[0]" -->
            </SfTextarea>
            <!-- </ValidationProvider> -->
            <div class="form__action">
              <SfButton type="submit" @click.prevent="submit">Submit</SfButton>
            </div>
          </form>
        </ValidationObserver>
      </div>
    </div>
  </div>
</template>
<script>
import {
  SfInput,
  SfComponentSelect,
  SfButton,
  SfTextarea
} from '@storefront-ui/vue';
import { ref, watch, reactive, computed } from '@nuxtjs/composition-api';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
import { required, email } from 'vee-validate/dist/rules';
export default {
  name: 'GiftCards',
  components: {
    SfButton,
    SfInput,
    SfComponentSelect,
    SfTextarea,
    ValidationProvider,
    ValidationObserver
  },
  data() {
    return {
      values: [
        '$10 E-Gift Card',
        '$20 E-Gift Card',
        '$30 E-Gift Card',
        '$50 E-Gift Card',
        '$100 E-Gift Card',
        '$250 E-Gift Card',
        '$500 E-Gift Card'
      ]
    };
  },
  setup() {
    const form = ref({});
    const userEmail = ref('');
    const handleForm = (fn) => async () => {
      resetErrorValues();
      await fn({ giftCards: form.value });

      // const hasUserErrors =
      //   /*userError.value.register ||*/ userError.value.login;

      // if (hasUserErrors) {
      //   error.login = userError.value.login?.message;
      //   // error.register = userError.value.register?.message;
      //   return;
      // }
    };
    const handleGiftPurchase = async () => handleForm()();
    return {
      form,
      userEmail,
      handleForm,
      handleGiftPurchase
    };
  }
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
