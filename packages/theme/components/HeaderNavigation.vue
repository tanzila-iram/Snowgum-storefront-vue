<template>
  <div class="header-navigation">
    <div class="sf-header__navigation desktop-only">
      <div class="header-menu-loader" v-if="loader">
        <Skeleton :loading="loader" height="30px" width="10%" :count="10" />
      </div>
      <SfHeaderNavigationItem
        v-else
        v-for="(category, index) in categoryTree"
        :key="index"
        class="nav-item"
        v-show="!category.hide_from_nav"
        v-e2e="`app-header-url_${category.slug}`"
        :label="category.name"
        :link="localePath(`/t/${category.slug}`)"
        @mouseenter="checkEdge($event)"
        @mouseleave="checkEdge($event)"
      >
        <SfList class="sub-cat-menus" v-if="category.items.length > 0">
          <SfListItem v-for="(subcat, i) in category.items ? category.items.slice().sort((a,b)=> a.left - b.left) : [] " :key="i">
            <NuxtLink v-show="!subcat.hide_from_nav" :to="`/t/${subcat.slug}`">{{ subcat.name }}</NuxtLink>
          </SfListItem>
        </SfList>
      </SfHeaderNavigationItem>

      <!-- {{ categoryTree }} -->
      <!-- <SfHeaderNavigationItem
        v-for="(category, index) in categories"
        :key="index"
        class="nav-item"
        v-e2e="`app-header-url_${category}`"
        :label="category"
        :link="localePath(`/t/${category}`)"
      /> -->
    </div>

    <SfModal v-if="isCategoryTreeOrMenuAvailable" :visible="isMobileMenuOpen">
      <SfAccordion open="" :multiple="false" transition="" showChevron>
        <SfAccordionItem
          v-for="(cat, i) in (menu && menu.items) ||
          (categoryTree && categoryTree)"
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
                :link="`/t/${subCat.slug}`"
                @click.native="toggleMobileMenu"
              />
            </SfListItem>
          </SfList>
        </SfAccordionItem>
      </SfAccordion>
      <!-- <div class="cus-right-menus cus-res-menus">
        <ul>
          <li>
            <nuxt-link to="/t/special-events/one-day-deal"  @click.native="toggleMobileMenu"
              >WEDNESDAY - ONE DAY DEAL</nuxt-link
            >
          </li>
          <li>
            <nuxt-link :to="localePath('/giftcards')"  @click.native="toggleMobileMenu">GIFT CARDS</nuxt-link>
          </li>
        </ul>
      </div> -->
    </SfModal>
    <SfModal v-else :visible="isMobileMenuOpen">
      <Skeleton :loading="loader" height="40px" width="90%" :count="16" />
      <SfHeaderNavigationItem
        v-for="(category, index) in categoryTree"
        :key="index"
        class="nav-item"
        v-e2e="`app-header-url_${category.slug}`"
      >
        <template #mobile-navigation-item>
          <SfMenuItem
            :label="category.name"
            class="sf-header-navigation-item__menu-item"
            :link="localePath(`/t/${category.slug}`)"
            @click.native="toggleMobileMenu"
          />
        </template>
      </SfHeaderNavigationItem>
      <div class="cus-right-menus cus-res-menus">
        <ul v-if="!loader">
          <li>
            <nuxt-link to="/t/special-events/one-day-deal"
              >WEDNESDAY - ONE DAY DEAL</nuxt-link
            >
          </li>
          <li>
            <nuxt-link :to="localePath('/giftcards')">GIFT CARDS</nuxt-link>
          </li>
        </ul>
      </div>
    </SfModal>
  </div>
</template>

<script>
import { SfMenuItem, SfModal, SfAccordion, SfList } from '@storefront-ui/vue';
import { useUiState } from '~/composables';
import {
  computed,
  onMounted,
  useRoute,
  useRouter,
} from '@nuxtjs/composition-api';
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
    Skeleton,
  },

  setup(props, context) {
    const { search, result, loading: loader } = useFacet('home');
    const { isMobileMenuOpen, toggleMobileMenu } = useUiState();
    const { menu, loadMenu } = useMenus('header');
    const route = useRoute();
    const router = useRouter();
    const { $spree } = useVSFContext();

    onMounted(async () => {
      await search({ categorySlug: 'last-chance-deals' });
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
      () => categoryTree.value?.length > 0 || !menu.value.isDisabled
    );
    const { locale } = context.root.$i18n;
    const getRoute = (category) => {
      if (menu.value.isDisabled) {
        return '/t/' + category.slug;
      }
      return category.link;
    };
    onSSR(async () => {
      var query = route?.value?.query;
      await loadMenu({
        menuType: 'header',
        menuName: 'Main menu',
        locale: locale,
      });
      if (query?.ac) {
        let result = await $spree.api.affiliateCode(query.ac);
        delete query.ac;
        await router.push({
          path: route.value.path,
          query: { query },
        });
        // await router.replace({ query });
      }
    });

    const checkEdge = (event) => {
      let jQuery = require('jquery');
      let currentelement = event.target;
      if (jQuery('ul', currentelement).length) {
        var elm = jQuery('ul:first', currentelement);
        var off = elm.offset();
        var l = off.left;
        var w = elm.width();
        var docH = jQuery('.header-navigation').height();
        var docW = jQuery('.header-navigation').width();
        var isEntirelyVisible = l + w <= docW;
        if (!isEntirelyVisible) {
          jQuery(currentelement).addClass('edge');
        } else {
          jQuery(currentelement).removeClass('edge');
        }
      }
    };
    return {
      isCategoryTreeOrMenuAvailable,
      categoryTree,
      isMobileMenuOpen,
      toggleMobileMenu,
      menu,
      getRoute,
      loader,
      checkEdge,
    };
  },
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
  padding: 7px 0;
  min-height: 65px;
  --header-navigation-margin: 0 var(--spacer-xl);
  flex-wrap: wrap;
  justify-content: flex-start;
  .sf-header-navigation-item {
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
    justify-content: flex-start;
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
        display: block;
        a {
          width: 100%;
          display: inline-block;
          color: #3f3f3f;
          padding: 16px 12px;
          font-weight: 600;
          font-size: 14px;
          text-transform: uppercase;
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
        }
      }
    }
  }
}
</style>
