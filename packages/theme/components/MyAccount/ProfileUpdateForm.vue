<template>
  <div v-if="isAuthenticated && user">
    <SfTable>
      <SfTableRow>
        <SfTableData>{{ $t('components.my_account.profile_update_form.table_data_email') }}</SfTableData>
        <SfTableData class="right-column">{{ userGetters.getEmailAddress(user) }}</SfTableData> &nbsp;
        <SfButton
          class="sf-button--text custom-color-btn"
          @click="editHandler"
          >(Edit)
      </SfButton>
      </SfTableRow>
      <SfTableRow>
        <SfTableData>{{ $t('components.my_account.profile_update_form.table_data_store_credits') }}</SfTableData>
        <SfTableData class="right-column">{{ userGetters.getStoreCredits(user) }}</SfTableData>
      </SfTableRow>
      <SfTableRow>
        <SfTableData>
          {{
            mainAddress
              ? $t('components.my_account.profile_update_form.table_data_shipping_to', { firstName: userShippingGetters.getFirstName(mainAddress), lastName: userShippingGetters.getLastName(mainAddress) })
              : $t('components.my_account.profile_update_form.table_data_shipping')
          }}
        </SfTableData>
        <SfTableData class="right-column">
          <SfButton
            class="color-primary redirect-button"
            :aria-disabled="false"
            :link="localePath(`/my-account/saved-addresses`)"
            type="button"
            >{{ $t('components.my_account.profile_update_form.button_manage_saved_addresses_label') }}</SfButton
          >
        </SfTableData>
      </SfTableRow>
      <SfTableRow>
        <SfTableData>Orders</SfTableData>
        <SfTableData class="right-column"
          ><SfButton
            class="color-primary redirect-button"
            :aria-disabled="false"
            :link="localePath(`/my-account/order-history`)"
            type="button"
            >{{ $t('components.my_account.profile_update_form.button_show_recent_orders_label') }}</SfButton
          ></SfTableData
        >
      </SfTableRow>
    </SfTable>
  </div>
</template>

<script>
import {
  userGetters,
  useUser,
  useUserShipping,
  userShippingGetters
} from '@vue-storefront/spree';
import {
  SfProperty,
  SfHeading,
  SfTable,
  SfLink,
  SfButton,
  SfInput
} from '@storefront-ui/vue';
import { onMounted,ref } from '@nuxtjs/composition-api';
import { computed } from '@nuxtjs/composition-api';
export default {
  name: 'ProfileUpdateForm',
  components: {
    SfProperty,
    SfHeading,
    SfTable,
    SfLink,
    SfButton,
    SfInput
  },
  setup() {
    const { isAuthenticated, user, load: loadUser,error } = useUser();
    const { shipping, load: loadUserShipping } = useUserShipping();
    const addresses = computed(() =>
      userShippingGetters.getAddresses(shipping.value)
    );
    const userError=computed(() => error.value);
    const mainAddress = computed(() =>
      addresses.value ? addresses.value[0] : null
    );
    const editHandler = () => {
      let jQuery = require('jquery');
      jQuery('#update-profile-tab button').click();
    }
    onMounted(async () => {
      await loadUserShipping();
      await loadUser();
      if((userError?.value?.load)){
        window.location.reload();
      }
    });
    return {
      userGetters,
      user,
      mainAddress,
      shipping,
      userShippingGetters,
      isAuthenticated,
      editHandler,
    };
  }
};
</script>
<style lang="scss" scoped>
.redirect-button {
  width: auto;
  text-decoration: none !important;
}
.right-column {
  display: flex;
  justify-content: flex-end;
}
.custom-color-btn{
  color: #f0652b !important;

}
</style>
