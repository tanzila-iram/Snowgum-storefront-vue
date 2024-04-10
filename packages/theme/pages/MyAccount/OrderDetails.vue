<template>
<div>
  <div v-if="loading == true">
            <SfLoader :class="{ loader: loading }" :loading="loading">
              <div></div>
            </SfLoader>
  </div>
  <SfTabs :open-tab="1" v-if="order">
    <SfTab :title="$t('pages.my_account.order_details.tab_title', { orderId: orderGetters.getId(order) || '...' })">
      <SfButton class="sf-button--text all-orders" @click="displayOrderHistory()">{{ $t('pages.my_account.order_details.button_show_all_orders_label') }}</SfButton>
      <div class="account-order-details">
        <div class="orders-address">
            <div class="address-list">
                <h4>Billing Address</h4>
                <p>{{capitalizeFirstLetter(orderGetters.getOrderBillingAddress(order).firstName)}}  {{capitalizeFirstLetter(orderGetters.getOrderBillingAddress(order).lastName)}}</p>
                <p>{{capitalizeFirstLetter(orderGetters.getOrderBillingAddress(order).addressLine1)}}</p>
                <p>{{capitalizeFirstLetter(orderGetters.getOrderBillingAddress(order).addressLine2)}}</p>
                <p>{{capitalizeFirstLetter(orderGetters.getOrderBillingAddress(order).city)}} , {{capitalizeFirstLetter(orderGetters.getOrderBillingAddress(order).state)}}</p>
                <p>{{capitalizeFirstLetter(orderGetters.getOrderBillingAddress(order).postalCode)}}</p>
                <p>Phone Number: {{orderGetters.getOrderBillingAddress(order).phone}}</p>
            </div>
            <div class="address-list">
               <h4>Shipping Address</h4>
                <p>{{capitalizeFirstLetter(orderGetters.getOrderShippingAddress(order).firstName)}} {{capitalizeFirstLetter(orderGetters.getOrderShippingAddress(order).lastName)}}</p>
                <p>{{capitalizeFirstLetter(orderGetters.getOrderShippingAddress(order).addressLine1)}}</p>
                <p>{{capitalizeFirstLetter(orderGetters.getOrderShippingAddress(order).addressLine2)}}</p>
                <p>{{capitalizeFirstLetter(orderGetters.getOrderShippingAddress(order).city)}} , {{capitalizeFirstLetter(orderGetters.getOrderShippingAddress(order).state)}}</p>
                <p>{{capitalizeFirstLetter(orderGetters.getOrderShippingAddress(order).postalCode)}}</p>
               <p>Phone Number: {{orderGetters.getOrderShippingAddress(order).phone}}</p>
            </div>
            <div class="address-list">
              <h4>Shipping Method</h4>
              <p>{{orderGetters.getShipmentMethod(order)}}</p>
              <p class="tracking-text">Tracking : {{orderGetters.getTrackingId(order)}}</p>
            </div>
        </div>

        <!-- <div class="highlighted highlighted--total">
          <SfProperty
            :name="$t('pages.my_account.order_details.table_header_order_id')"
            :value="orderGetters.getId(order)"
            class="sf-property--full-width property"
          />
          <SfProperty
            :name="$t('pages.my_account.order_details.table_header_payment_date')"
            :value="orderGetters.getDate(order)"
            class="sf-property--full-width property"
          />
          <SfProperty
            :name="$t('pages.my_account.order_details.table_header_status')"
            :value="orderGetters.getStatus(order)"
            class="sf-property--full-width property"
          />
          <SfProperty
            :name="$t('pages.my_account.order_details.table_header_total')"
            :value="$n(orderGetters.getPrice(order), 'currency')"
            class="sf-property--full-width property"
          />
        </div> -->

        <div class="order-details-tabls">
          <SfTable class="products">
          <SfTableHeading>
            <SfTableHeader
              v-for="{ key, value } in $t('pages.my_account.order_details.products_table_headers')"
              :key="`${key}_${value}`"
              :class="{ products__name: key === 'products_name' }"
            >
              {{ value }}
            </SfTableHeader>
          </SfTableHeading>
          <SfTableRow v-for="(item, i) in orderGetters.getItems(order)" :key="i">
              <SfTableData >
              <SfImage
                :src="orderGetters.getItemImage(item)"
                :alt="orderGetters.getItemName(item)"
                width="42"
                height="42"
                />
              </SfTableData>
            <SfTableData class="products__name">
              <nuxt-link :to="`/products/${orderGetters.getItemSlug(item)}`">
                {{orderGetters.getItemName(item)}}
              </nuxt-link>
            </SfTableData>
            <SfTableData class="products__name"><div><div v-if="orderGetters.getItemVariation(item).colour">Colour : {{orderGetters.getItemVariation(item).colour}}</div> <div v-if="orderGetters.getItemVariation(item).size">Size : {{orderGetters.getItemVariation(item).size}}</div> <div v-if="orderGetters.getItemVariation(item).brand">Brand : {{orderGetters.getItemVariation(item).brand}}</div> </div></SfTableData>
            <SfTableData class="qut-col">{{orderGetters.getItemQty(item)}}</SfTableData>
            <SfTableData class="product-price">
              <span class="rrp">RRP: {{orderGetters.getRRPPrice(item)}}</span>
              <span class="club">Club Price: {{orderGetters.getdisplayPrice(item)}}</span>
            </SfTableData>
          </SfTableRow>
          </SfTable>
          <div class="ordersummary-sidebar">
        <div class="highlighted">
          <SfHeading
            :level="3"
            :title="$t('pages.my_account.order_details.order_summary')"
            class="sf-heading--left sf-heading--no-underline title"
          />
        </div>
        <div class="highlighted">
          <SfProperty
            :name="$t('pages.my_account.order_details.products')"
            :value ="orderGetters.getItemCount(order)"
            class="sf-property--full-width sf-property--large property"
          />
          <SfProperty
            :name="$t('pages.my_account.order_details.subtotal')"
            :value="orderGetters.getSubTotal(order)"
            :class="['sf-property--full-width', 'sf-property--large property']"
          />
          <SfProperty
            :name="'Tax: GST (Included in Price)'"
            :value="$n(orderGetters.getTaxTotalAmount(order) || 0, 'currency')"
            :class="['sf-property--full-width', 'sf-property--large property']"
          />

          <!-- v-if="shippingPrice" -->
          <SfProperty
            :name="$t('pages.my_account.order_details.shipping')"
            :value ="orderGetters.getShipTotalAmount(order)"
            class="sf-property--full-width sf-property--large property"
          />

          <SfProperty
           v-for="op in orderGetters.getOrderFreeShipping(order)"
           :key="op.id"
           :name="op.name"
           :value="op.amount"
           class="sf-property--full-width sf-property--large"
         />
          <SfProperty
            :name="$t('pages.my_account.order_details.total')"
            :value="orderGetters.getTotal(order)"
            class="sf-property--full-width sf-property--large property-total"
          />
          <SfProperty
            :name="$t('pages.my_account.order_details.balance')"
            :value="$n(orderGetters.getBalance(order) || 0, 'currency')"
            class="sf-property--full-width sf-property--large property-total"
          />
        </div>
          </div>
        </div>
      </div>
    </SfTab>
  </SfTabs>
  </div>
</template>

<script>
import {
  SfTabs,
  SfTable,
  SfButton,
  SfProperty,
  SfImage,
  SfHeading,
  SfLoader
} from '@storefront-ui/vue';
import { computed, useRoute, useRouter } from '@nuxtjs/composition-api';
import { useUserOrder, orderGetters } from '@vue-storefront/spree';
import { onSSR } from '@vue-storefront/core';
import {useCart, cartGetters } from '@vue-storefront/spree';
export default {
  name: 'OrderDetails',
  components: {
    SfTabs,
    SfTable,
    SfButton,
    SfProperty,
    SfImage,
    SfHeading,
    SfLoader
  },

  methods: {
    capitalizeFirstLetter(sentence) {
       return sentence && sentence.length > 0 ? sentence.replace(/\b\w/g, match => match.toUpperCase()):'';
    }
  },

  setup(_, context) {
    const { cart, removeItem, updateItemQty, applyCoupon, error:cartError,removeCoupon } = useCart();
    const route = useRoute();
    const router = useRouter();
    const { orders, search, loading } = useUserOrder();
    const orderId = route?.value?.params?.id;
    const orderPromotions = computed(() => cartGetters.getPromotions(cart.value));
    const order = computed(() => orderId ? (orders.value || null) : null);
    const displayOrderHistory = () => {
      const localeTransformedPath = context.root.localePath('/my-account/order-history');
      router.push(localeTransformedPath);
    };

    onSSR(async () => {
      if (orderId) await search({ orderId });
    });

    return {
      orderGetters,
      displayOrderHistory,
      order,
      cartGetters,
      orderPromotions,
      SfLoader,
      loading
    };
  }
};
</script>

<style lang='scss' scoped>
.all-orders {
  --button-padding: var(--spacer-base) 0;
}
.products {
  --table-column-flex: 1;
  &__name {
    margin-right: var(--spacer-sm);
    @include for-desktop {
      --table-column-flex: 2;
    }
  }
}
.highlighted {
  box-sizing: border-box;
  width: 100%;
  background-color: var(--c-light);
  padding: var(--spacer-sm);
  --property-value-font-size: var(--font-size--base);
  --property-name-font-size: var(--font-size--base);
  &:last-child {
    margin-bottom: 0;
  }
  ::v-deep .sf-property__name {
    white-space: nowrap;
  }
  ::v-deep .sf-property__value {
    text-align: right;
  }
  &--total {
    margin-bottom: var(--spacer-sm);
  }
  @include for-desktop {
    padding: var(--spacer-xl);
    --property-name-font-size: var(--font-size--lg);
    --property-name-font-weight: var(--font-weight--medium);
    --property-value-font-size: var(--font-size--lg);
    --property-value-font-weight: var(--font-weight--semibold);
  }
}


.account-order-details {
  .orders-address {
    width: 100%;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 40px;
    .address-list {
      flex: 1;
      h4 {
        font-size: 18px;
        margin-bottom: 5px;
      }
      p {
        margin: 0 0 2px 0;
        font-size: 14px;
      }
    }
  }
  .order-details-tabls {
    width: 100%;
    display: flex;
    align-items: flex-start;
    gap: 20px;
    .ordersummary-sidebar {
      .highlighted {
        padding: 15px;
        h3 {
          font-size: 16px;
        }
        &:first-child {
          padding-bottom: 0;
        }
        .sf-property {
          margin-bottom: 15px;
          span {
            font-size: 14px;
          }
          &.property-total {
            border-top: 1px solid #ffffff;
            padding-top: 15px;
            .sf-property__name {
              font-weight: 600;
              color: #000;
            }
          }
        }
      }
    }
    table {
      tr {
        th, td {
          font-size: 12px;
          flex: 1;
          &:first-child {
            flex: 0 0 60px;
          }
          &:last-child {
            text-align: right;
          }
          &:not(:last-child) {
            margin-right: 12px;
          }
          &:nth-last-child(2) {
            text-align: center;
          }
        }
        td {
          &.qut-col {
            text-align: center;
          }
        }
        .products__name {
          a {
            color: #36729f;
          }
        }
      }
    }
  }
  .highlighted {
    &.highlighted--total {
      padding: 20px;
      .sf-property {
        margin: 8px 0;
        span {
          font-size: 16px;
        }
      }
    }
  }
}
.sf-content-pages__content {
  &:has(.account-order-details) {
    height: auto;
  }
}

.address-list {
  .tracking-text {
    margin-top: 20px !important;
  }
}

.product-price {
  span {
    display: block;
    white-space: nowrap;
  }
  .rrp {
    color: #36729f;
    text-decoration: line-through;
  }
  .club {
    color: #f0652b;
  }
}

@media (max-width: 1023px) {
  .account-order-details {
    .orders-address {
      flex-direction: column;
      .address-list {
        width: 100%;
      }
    }
    .order-details-tabls {
      flex-direction: column;
      .ordersummary-sidebar {
        width: 100%;
      }
      table {
        tr {
          th, td {
            font-size: 12px;
            margin: 0;
            padding: 0 5px;
          }
        }
      }
    }
    .highlighted {
      &.highlighted--total {
        .sf-property {
          span {
            font-size: 14px;
          }
        }
      }
    }
  }
}
</style>

