<template>
  <SfAddressPicker
    class="address-picker"
    v-if="addresses && addresses.length > 0"
    :class="{'disable-input': isFormSubmitted}"
    :selected="selectedAddressId"
    @change="onSelectAddress"
  >
    <SfAddress
      v-for="address in addresses"
      :key="address._id"
      :name="address._id"
    >
      <span>{{ address.firstName }} {{ address.lastName }}</span>
      <span>{{ address.company }}</span>
      <span>{{ address.addressLine1 }}</span>
      <span>{{ address.addressLine2 }}</span>
      <span>{{ address.city }}, {{ address.state }}</span>
      <span>{{ address.postalCode }}</span>
      <!-- <span>{{ address.country }}</span>
      <span>{{ address.phone }}</span> -->
    </SfAddress>
    <SfAddress>
      <div class="select-diff-address" @click="handleClearForm">Use a different address</div>
    </SfAddress>
  </SfAddressPicker>
</template>

<script>
import { SfAddressPicker } from '@storefront-ui/vue';

export default {
  components: {
    SfAddressPicker
  },
  props: {
    addresses: {
      type: Array,
      default: () => []
    },
    value: {
      type: String,
      default: ''
    },
    isFormSubmitted: {
      type: Boolean,
      default: false
    },
    onClick:{
      type: Function,
    }
  },
  data() {
    return {
      selectedAddressId: this.value
    };
  },
  methods: {
    onSelectAddress(addressId) {
      this.selectedAddressId = addressId;

      const addressIdToEmit = addressId === '' ? undefined : addressId;
      this.$emit('input', addressIdToEmit);
    },

    handleClearForm(){
          this.onClick()
    }
  },
  watch: {
    value(newValue) {
      this.selectedAddressId = newValue;
    }
  }
};
</script>

<style lang="scss" scoped>
.address-picker {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacer-xs);
  margin-bottom: var(--spacer-lg);
  p, span{
    font-family: var(--font-family--secondary);
  }
  .sf-address {
    width: calc(50% - 8px);
  }
}
.disable-input {
  --input-color: var(--c-text-disabled);
  -webkit-text-fill-color: var(--c-text-disabled);
}
.select-diff-address {
  height: 100%;
}

@media (max-width: 767px) {
  .address-picker {
    .sf-address {
      width: calc(100% - 8px);
    }
  } 
}
</style>
