<template>
  <SfTabs :open-tab="1">
    <SfTab title="Order History">
      <div>
        <p class="message">
          {{ $t('pages.my_account.order_history.details_and_status_orders') }}
        </p>
        <div
          v-if="checkIfOrderExists(orders) == true || totalOrders == 0"
          class="no-orders"
        >
          <p v-if="loading == false" class="no-orders__title">
            {{
              $t('pages.my_account.order_history.you_currently_have_no_orders')
            }}
          </p>
          <SfLoader :class="{ loader: loading }" :loading="loading">
            <div></div>
          </SfLoader>
          <SfButton
            v-if="totalOrders == 0"
            class="no-orders__button"
            @click="router.push('/')"
            >{{ $t('pages.my_account.order_history.start_shopping') }}</SfButton
          >
        </div>
        <div v-else class="order-table">
          <div v-if="loading == true">
            <SfLoader :class="{ loader: loading }" :loading="loading">
              <div></div>
            </SfLoader>
          </div>
          <div v-else>
            <SfTable class="orders">
              <SfTableHeading>
                <SfTableHeader
                  v-for="{ key, value } in $t(
                    'pages.my_account.order_history.table_headers'
                  )"
                  :key="key"
                >
                  {{ value }}
                </SfTableHeader>
                <SfTableHeader class="orders__element--right" />
              </SfTableHeading>
              <SfTableRow
                v-for="order in orders"
                :key="orderGetters.getId(order)"
              >
                <SfTableData v-e2e="'order-number'">{{
                  orderGetters.getId(order)
                }}</SfTableData>
                <SfTableData>{{ orderGetters.getDate(order) }}</SfTableData>
                <SfTableData>{{
                  $n(orderGetters.getPrice(order), 'currency')
                }}</SfTableData>
                <SfTableData>
                  <span :class="getStatusTextClass(order)">{{
                    orderGetters.getStatus(order)
                  }}</span>
                </SfTableData>
                <SfTableData class="orders__view orders__element--right">
                  <SfButton
                    class="sf-button--text desktop-only"
                    @click="displayOrderDetails(order)"
                  >
                    {{ $t('pages.my_account.order_history.view_details') }}
                  </SfButton>
                </SfTableData>
              </SfTableRow>
            </SfTable>
          </div>
        </div>
        <p v-if="loading == false">
          {{
            $t('pages.my_account.order_history.total_orders_label', {
              totalOrders,
            })
          }}
        </p>
      </div>
    </SfTab>
  </SfTabs>
</template>

<script>
import { SfTabs, SfTable, SfButton, SfLoader } from '@storefront-ui/vue';
import { computed, useRouter } from '@nuxtjs/composition-api';
import { useUserOrder, orderGetters } from '@vue-storefront/spree';
import { AgnosticOrderStatus } from '@vue-storefront/core';
import { onSSR } from '@vue-storefront/core';

export default {
  name: 'OrderHistory',
  components: {
    SfTabs,
    SfTable,
    SfButton,
    SfLoader,
  },
  setup(_, context) {
    const router = useRouter();
    const { orders, search, loading } = useUserOrder();

    const displayOrderDetails = (order) => {
      const path = `/my-account/order-details/${orderGetters.getId(order)}`;
      const localeTransformedPath = context.root.localePath(path);
      router.push(localeTransformedPath);
    };

    onSSR(async () => {
      let page = route?.value?.query?.page || 1;
      await search({ page: page, pageSize: 20, sort:'-completed_at'});
    });

    const checkIfOrderExists = (ordersObj) => {
      if (
        (!ordersObj?.total && ordersObj?.total == 0) ||
        (ordersObj?._id && loading.value == true)
      ) {
        return true;
      }
      return false;
    };

    const getStatusTextClass = (order) => {
      const status = orderGetters?.getStatus(order);
      switch (status) {
        case AgnosticOrderStatus.Open:
          return 'text-warning';
        case AgnosticOrderStatus.Complete:
          return 'text-success';
        default:
          return '';
      }
    };

    return {
      orders,
      totalOrders: computed(() => orderGetters.getOrdersTotal(orders.value)),
      getStatusTextClass,
      orderGetters,
      displayOrderDetails,
      router,
      checkIfOrderExists,
      loading,
      SfLoader,
    };
  },
};
</script>

<style lang='scss' scoped>
.no-orders {
  &__title {
    margin: 0 0 var(--spacer-lg) 0;
    font: var(--font-weight--normal) var(--font-size--base) / 1.6
      var(--font-family--primary);
  }
  &__button {
    --button-width: 100%;
    @include for-desktop {
      --button-width: 17, 5rem;
    }
  }
}
.orders {
  @include for-desktop {
    &__element {
      &--right {
        --table-column-flex: 1;
        text-align: right;
      }
    }
  }
}
.message {
  margin: var(--spacer-sm) 0 var(--spacer-xl) 0;
  font: var(--font-weight--light) var(--font-size--base) / 1.6
    var(--font-family--primary);
  &__link {
    color: var(--c-primary);
    font-weight: var(--font-weight--medium);
    font-family: var(--font-family--primary);
    font-size: var(--font-size--base);
    text-decoration: none;
    &:hover {
      color: var(--c-text);
    }
  }
}
</style>
