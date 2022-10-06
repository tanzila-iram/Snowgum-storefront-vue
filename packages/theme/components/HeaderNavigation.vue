<template>
  <div class="header-navigation">
    <div class="sf-header__navigation desktop-only">
      <div class="header-menu-loader" v-if="loader">
        <Skeleton :loading="loader" height="30px" width="10%" :count="10" />
      </div>
      <!-- {{ categoryTree }} -->
      <SfHeaderNavigationItem
        v-else
        v-for="(category, index) in categoryTree.items"
        :key="index"
        class="nav-item"
        v-e2e="`app-header-url_${category.slug}`"
        :label="category.label"
        :link="localePath(`/c/${category.slug.split('/').pop()}`)"
      />
      <!-- <SfHeaderNavigationItem
        v-for="(category, index) in categories"
        :key="index"
        class="nav-item"
        v-e2e="`app-header-url_${category}`"
        :label="category"
        :link="localePath(`/c/${category}`)"
      /> -->
    </div>
    <!-- <div class="sf-header__navigation desktop-only cus-right-menus">
      <ul>
        <li>
          <nuxt-link :to="localePath('/')">WEDNESDAY - ONE DAY DEAL</nuxt-link>
        </li>
        <li>
          <nuxt-link :to="localePath('/')">GIFT CARDS</nuxt-link>
        </li>
      </ul>
    </div> -->

    <SfModal v-if="isCategoryTreeOrMenuAvailable" :visible="isMobileMenuOpen">
      <SfAccordion open="" :multiple="false" transition="" showChevron>
        <SfAccordionItem
          v-for="(cat, i) in (menu && menu.items) ||
            (categoryTree && categoryTree.items)"
          :key="i"
          class="nav-item"
          :header="cat.name || cat.label"
        >
          <SfList>
            <SfListItem>
              <SfMenuItem
                :label="$t('components.header_navigation.all')"
                class="sf-header-navigation-item__menu-item"
                :link="localePath(getRoute(cat))"
                @click.native="toggleMobileMenu"
              />
            </SfListItem>
            <SfListItem v-for="(subCat, j) in cat.items" :key="j">
              <SfMenuItem
                :label="subCat.name || subCat.label"
                class="sf-header-navigation-item__menu-item"
                :link="localePath(getRoute(subCat))"
                @click.native="toggleMobileMenu"
              />
            </SfListItem>
          </SfList>
        </SfAccordionItem>
      </SfAccordion>
      <div class="cus-right-menus cus-res-menus">
        <ul>
          <li>
            <nuxt-link :to="localePath('/')"
              >WEDNESDAY - ONE DAY DEAL</nuxt-link
            >
          </li>
          <li>
            <nuxt-link :to="localePath('/')">GIFT CARDS</nuxt-link>
          </li>
        </ul>
      </div>
    </SfModal>
    <SfModal v-else :visible="isMobileMenuOpen">
      <SfHeaderNavigationItem
        v-for="(category, index) in categoryTree.items"
        :key="index"
        class="nav-item"
        v-e2e="`app-header-url_${category / slug}`"
      >
        <template #mobile-navigation-item>
          <SfMenuItem
            :label="category.label"
            class="sf-header-navigation-item__menu-item"
            :link="localePath(`/c/${category.slug}`)"
            @click.native="toggleMobileMenu"
          />
        </template>
      </SfHeaderNavigationItem>
      <div class="cus-right-menus cus-res-menus">
        <ul>
          <li>
            <nuxt-link :to="localePath('/')"
              >WEDNESDAY - ONE DAY DEAL</nuxt-link
            >
          </li>
          <li>
            <nuxt-link :to="localePath('/')">GIFT CARDS</nuxt-link>
          </li>
        </ul>
      </div>
    </SfModal>
  </div>
</template>

<script>
import { SfMenuItem, SfModal, SfAccordion, SfList } from '@storefront-ui/vue';
import { useUiState } from '~/composables';
import { computed, onMounted } from '@nuxtjs/composition-api';
import { facetGetters, useFacet, useMenus } from '@vue-storefront/spree';
import { onSSR, useVSFContext } from '@vue-storefront/core';
import { Skeleton } from 'vue-loading-skeleton';

export default {
  name: 'HeaderNavigation',
  components: {
    SfMenuItem,
    SfModal,
    SfAccordion,
    SfList,
    Skeleton
  },

  setup(props, context) {
    const { search, result, loading: loader } = useFacet('home');
    const { isMobileMenuOpen, toggleMobileMenu } = useUiState();
    const { menu, loadMenu } = useMenus('header');

    // const { $spree } = useVSFContext();

    onMounted(async () => {
      // let res = await $spree.api
      //   .testApiMethod()
      //   .then((res) => console.log(res))
      //   .catch((err) => console.log(err));
      // console.log(res, 'resssssssssssss');
      await search({ categorySlug: 'c/' });
    });

    const categoryTree = computed(() =>
      facetGetters.getCategoryTree(result.value)
    );

    //dynamic categories
    // let categories = [];
    // for (let i = 0; i < categoryTree.value?.items?.length; i++) {
    //   categories.push(categoryTree.value?.items[i].label);
    // }
    const isCategoryTreeOrMenuAvailable = computed(
      () => categoryTree.value?.items?.length > 0 || !menu.value.isDisabled
    );
    const { locale } = context.root.$i18n;
    const getRoute = (category) => {
      if (menu.value.isDisabled) {
        return '/c/' + category.slug;
      }
      return category.link;
    };
    onSSR(async () => {
      await loadMenu({
        menuType: 'header',
        menuName: 'Main menu',
        locale: locale
      });
    });
    return {
      isCategoryTreeOrMenuAvailable,
      categoryTree,
      isMobileMenuOpen,
      toggleMobileMenu,
      menu,
      getRoute,
      loader
    };
  }
};
</script>

<style lang="scss" scoped>
.sf-header-navigation-item {
  ::v-deep &__item--mobile {
    display: block;
  }
}
.sf-modal {
  ::v-deep &__bar {
    display: none;
  }
  ::v-deep &__content {
    padding: var(
      --modal-content-padding,
      var(--spacer-base) 0 var(--spacer-2xl) 0
    );
  }
}
.sf-header__navigation {
  // display: inline-block;
  // width: calc(100% - 480px);
  // width: 100%;
  padding: 7px 0;
  min-height: 65px;
  --header-navigation-margin: 0 var(--spacer-xl);
  flex-wrap: wrap;
  justify-content: space-between;
  .sf-header-navigation-item {
    // display: inline-block;
    flex: none;
  }
}
.cus-right-menus {
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    li {
      a {
        padding: 16px 12px;
        margin: var(--header-navigation-item-margin, 0);
        display: inline-block;
        color: var(--header-navigation-item-color, var(--c-dark-variant));
        font: var(--font-weight--bold) var(--font-size--base) / 1.2
          var(--font-family--secondary);
        letter-spacing: -0.408px;
        color: #3f3f3f;
        text-transform: uppercase;
        cursor: pointer;
        &:hover {
          color: #f0652b;
        }
      }
    }
  }
}

@media screen and (max-width: 1365px) {
  .sf-header__navigation {
    margin: 0;
    padding-left: 7px;
    padding-right: 7px;
  }
  .cus-right-menus {
    ul {
      li {
        a {
          padding: 16px 8px;
          font-size: 14px;
        }
      }
    }
  }
}
@media screen and (max-width: 1023px) {
  .cus-right-menus {
    &.cus-res-menus {
      width: 100%;
    }
    ul {
      align-items: flex-start;
      flex-direction: column;
      li {
        width: 100%;
        display: inline-block;
        a {
          font-size: 16px;
          color: var(--menu-item-label-color, var(--c-dark-variant));
          width: 100%;
          display: inline-block;
          font-weight: normal;
          border: var(
            --header-navigation-item-menu-item-border,
            var(--header-navigation-item-menu-item-border-style, solid)
              var(
                --header-navigation-item-menu-item-border-color,
                var(--c-light)
              )
          );
          border-width: 0 0 1px 0;
          border-width: var(
            --header-navigation-item-menu-item-border-width,
            0 0 1px 0
          );
          padding: var(
            --header-navigation-item-menu-item-padding,
            var(--spacer-sm)
          );
        }
      }
    }
  }
}
</style>
