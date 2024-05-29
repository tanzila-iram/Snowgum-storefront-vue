<template>
  <div class="header" id="snowgum-header">
    <SfOverlay :visible="isSearchOpen" />
    <SfHeader
      class="sf-header--has-mobile-search"
      :class="{ 'header-on-top': isSearchOpen }"
      :isNavVisible="isMobileMenuOpen"
    >
      <!-- TODO: add mobile view buttons after SFUI team PR -->
      <template #logo>
        <!-- <div class="desktop-only cus-right-menus">
          <ul>
            <li>
              <nuxt-link to="/c/special-events/one-day-deal"
                >WEDNESDAY - ONE DAY DEAL</nuxt-link
              >
            </li>
            <li>
              <nuxt-link :to="localePath('/giftcards')">GIFT CARDS</nuxt-link>
            </li>
          </ul>
        </div> -->
        <div class="header-social-media">
          <ul>
            <li>
              <a
                href="https://www.facebook.com/snowgum.australia"
                target="_blank"
              >
                <img src="../assets/images/icon-facebook.svg" />
            </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/snowgumaus"
                target="_blank"
              >
                <img src="../assets/images/icon-instagram.svg" />
            </a>
            </li>
          </ul>
        </div>
        <NuxtLink to="/" class="sf-header__logo">
          <img class="helloworld" src="../assets/images/logo.png" />
        </NuxtLink>
      </template>

      <!-- <template #aside>
        <LocaleSelector class="smartphone-only" />
      </template> -->
      <template #search>
        <SfSearchBar
          ref="searchBarRef"
          :placeholder="$t('components.app_header.search_for_items')"
          :aria-label="$t('components.app_header.aria_label_search_bar')"
          class="sf-header__search"
          :value="term"
          @input="handleSearch"
          @keydown.enter="handleSearch($event)"
          @focus="openSearch"
          @keydown.esc="closeSearch"
        >
          <!-- v-click-outside="closeSearch" -->
          <template #icon>
            <SfButton
              v-if="!!term"
              :aria-label="
                $t('components.app_header.aria_label_close_search_button')
              "
              class="sf-search-bar__button sf-button--pure"
              @click="closeOrFocusSearchBar"
            >
              <span class="sf-search-bar__icon">
                <SfIcon color="var(--c-text)" size="18px" icon="cross" />
              </span>
            </SfButton>
            <!-- <SfButton
              v-else
              :aria-label="
                $t('components.app_header.aria_label_open_search_button')
              "
              class="sf-search-bar__button sf-button--pure"
              @click="isSearchOpen ? closeSearch() : openSearch()"
            > -->
            <SfButton
              v-else
              :aria-label="
                $t('components.app_header.aria_label_open_search_button')
              "
              class="sf-search-bar__button sf-button--pure"
            >
              <span class="sf-search-bar__icon">
                <SfIcon color="var(--c-text)" size="20px" icon="search" />
              </span>
            </SfButton>
          </template>
        </SfSearchBar>
      </template>
      <template #header-icons>
        <div v-e2e="'header-icons'" class="sf-header__icons">
          <SfButton
            class="sf-button--pure sf-header__action"
            :aria-label="
              $t('components.app_header.aria_label_open_account_button')
            "
            @click="handleAccountClick"
          >
            <span v-if="isAuthenticated" class="first-char">
              <!-- {{
              userEmail.charAt(0).toUpperCase()
            }} -->
              <span class="user-name">Hi {{ userFirstName }} </span>
              <img src="../assets/images/user-icon.svg" />
            </span>
            <!-- <SfIcon
              :icon="accountIcon"
              size="1.25rem"
            /> -->
            <span v-else>
              <img src="../assets/images/account-icon.svg" />
            </span>
          </SfButton>
          <!-- <SfButton
            v-if="!isWishlistDisabled"
            class="sf-button--pure sf-header__action"
            :aria-label="$t('components.app_header.aria_label_toggle_wishlist_sidebar_button')"
            @click="toggleWishlistSidebar"
          >
            <SfIcon
              class="sf-header__icon"
              icon="heart"
              size="1.25rem"
            />
            <SfBadge v-if="wishlistTotalItems > 0" class="sf-badge--number">{{wishlistTotalItems}}</SfBadge>
          </SfButton> -->
          <SfButton
            class="sf-button--pure sf-header__action cart-button"
            :aria-label="
              $t('components.app_header.aria_label_toggle_cart_sidebar_button')
            "
            @click="toggleCartSidebar"
          >
            <span>
              <!-- <SfIcon
              class="sf-header__icon"
              icon="empty_cart"
              size="1.25rem"
            /> -->
              <img src="../assets/images/cart-icon.svg" />
            </span>
            <SfBadge v-if="cartTotalItems > 0" class="sf-badge--number">{{
              cartTotalItems
            }}</SfBadge>
          </SfButton>
        </div>
      </template>
    </SfHeader>
    <SearchResults
      :visible="isSearchOpen"
      :result="result"
      :term="searchTerm"
      :loading="loading"
      @close="closeSearch"
      @removeSearchResults="removeSearchResults"
    />
    <template>
      <HeaderNavigation />
    </template>
  </div>
</template>

<script>
import {
  SfHeader,
  SfImage,
  SfIcon,
  SfButton,
  SfBadge,
  SfSearchBar,
  SfOverlay,
} from '@storefront-ui/vue';
import { useUiState } from '~/composables';
import {
  useCart,
  useFacet,
  useUser,
  cartGetters,
  useWishlist,
  wishlistGetters,
  userGetters,
} from '@vue-storefront/spree';
import {
  computed,
  ref,
  watch,
  onBeforeUnmount,
  useRouter,
  onMounted,
  useRoute,
} from '@nuxtjs/composition-api';
import { useUiHelpers } from '~/composables';
import LocaleSelector from './LocaleSelector';
import SearchResults from '~/components/SearchResults';
import HeaderNavigation from './HeaderNavigation';
import { clickOutside } from '@storefront-ui/vue/src/utilities/directives/click-outside/click-outside-directive.js';
import {
  mapMobileObserver,
  unMapMobileObserver,
} from '@storefront-ui/vue/src/utilities/mobile-observer.js';
import debounce from 'lodash.debounce';

export default {
  components: {
    SfHeader,
    SfImage,
    LocaleSelector,
    SfIcon,
    SfButton,
    SfBadge,
    SfSearchBar,
    SearchResults,
    SfOverlay,
    HeaderNavigation,
  },
  directives: { clickOutside },
  setup(props, { root }) {
    const router = useRouter();
    const route = useRoute()

    const {
      toggleCartSidebar,
      toggleWishlistSidebar,
      toggleLoginModal,
      isMobileMenuOpen,
    } = useUiState();
    const { setTermForUrl, getFacetsFromURL } = useUiHelpers();
    const { isAuthenticated, user } = useUser();
    const { result: searchResult, search, loading } = useFacet('searchResults');
    const { cart } = useCart();
    const { wishlist } = useWishlist();
    const term = ref(getFacetsFromURL().phrase);
    const searchTerm = ref(getFacetsFromURL().phrase);
    const isSearchOpen = ref(false);
    const searchBarRef = ref(null);
    const isMobile = computed(mapMobileObserver().isMobile);

    const userEmail = computed(() =>
      userGetters.getEmailAddress(user.value).charAt(10).toUpperCase()
    );
    // const userEmail=computed(()=>{
    //   var email=userGetters.getEmailAddress(user.value);
    //   if(email){
    //   var word = '@';
    //   var index = email.indexOf(word);
    //   var splitEmail = email.slice(0, index);
    //     return splitEmail;
    //   }
    //   return email;
    // })
    const userFirstName = computed(() => user.value.firstName);

    const result = computed(() => searchResult.value?.data);
    const cartTotalItems = computed(() =>
      cartGetters.getTotalItems(cart.value)
    );
    const wishlistTotalItems = computed(() =>
      wishlistGetters.getTotalItems(wishlist.value)
    );

    const accountIcon = computed(() =>
      isAuthenticated.value ? 'profile_fill' : 'profile'
    );
    const isWishlistDisabled = computed(() =>
      wishlistGetters.isWishlistDisabled(wishlist.value)
    );

    onMounted( async() => {
      term.value = route?.value?.query?.term || '';
      searchTerm.value = route?.value?.query?.term || '';

      if(term.value){
        openSearch();
        await search({term: term.value, sort:'name' });
        term.value='';
      }
    });

    // TODO: https://github.com/DivanteLtd/vue-storefront/issues/4927
    const handleAccountClick = async () => {
      if (isAuthenticated.value) {
        const localeAccountPath = root.localePath({ name: 'my-account' });
        return router.push(localeAccountPath);
      }
        const localPath = `${root.localePath()}/login`;
        return router.push(localPath);

      // toggleLoginModal();
    };

    const openSearch = () => {
      isSearchOpen.value = true;
    };

    const closeSearch = () => {
      if (!isSearchOpen.value) return;
      // term.value = '';
      isSearchOpen.value = false;
    };

    const trackEvent = (eventName, eventData) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...eventData
      });
    };



  const handleSearch = debounce(async (paramValue) => {
    let searchTermValue = '';
    if (!paramValue.target && paramValue != '') {
      term.value = paramValue;
      searchTermValue = paramValue;
    } else if (paramValue.target.value && paramValue.target.value != '') {
      term.value = paramValue.target.value;
      searchTermValue = paramValue.target.value;
    }

    if (searchTermValue !== '') {
      router.push({ path: root.localePath(), query: { term: term.value } });
      await search({ term: term.value, sort: 'name', itemsPerPage: 40, page: 1 });
      term.value = '';
    } else {
      router.push({ path: root.localePath(), query: {} });
    }

    if (result) {
      trackEvent('productSearch', {
        searchTerms: searchTermValue,
        resultsReturned: result?.value?.productsMeta?.totalCount,
        resultsDisplayed: result?.value?.productsMeta?.count,
      });
    }
  }, 1000);

  onMounted(() => {
    const syntheticEvent = { target: { value: term.value } };
    handleSearch(syntheticEvent);
  });

    const closeOrFocusSearchBar = () => {
      router.push({path: root.localePath()});
      if (isMobile.value) {
        term.value = '';
        searchTerm.value = '';
        return searchBarRef.value.$el.children[0].focus();
      } else {
        term.value = '';
        searchTerm.value = '';
        return searchBarRef.value.$el.children[0].focus();
      }
    };

    watch(
      () => term.value,
      (newVal, oldVal) => {
        const shouldSearchBeOpened =
          !isMobile.value &&
          term.value.length > 0 &&
          ((!oldVal && newVal) ||
            (newVal.length !== oldVal.length && isSearchOpen.value === false));
        if (shouldSearchBeOpened) {
          openSearch();
        }
        // else {
        //  closeSearch();
        // }
      }
    );

    // const handleScroll = () => {
    //   let element = document.getElementById('snowgum-header');

    //   if (window.pageYOffset >= 165) {
    //     if (element) element.classList.add('sticky-header');
    //   } else {
    //     if (element) element.classList.remove('sticky-header');
    //   }
    // };

    const removeSearchResults = () => {};
    onMounted(() => {
      // window.addEventListener('scroll', handleScroll);
    });
    onBeforeUnmount(() => {
      unMapMobileObserver();
      // window.addEventListener('scroll', handleScroll);
    });
    return {
      accountIcon,
      cartTotalItems,
      wishlistTotalItems,
      handleAccountClick,
      toggleCartSidebar,
      toggleWishlistSidebar,
      setTermForUrl,
      term,
      searchTerm,
      isSearchOpen,
      closeSearch,
      openSearch,
      handleSearch,
      result,
      closeOrFocusSearchBar,
      searchBarRef,
      isMobile,
      isMobileMenuOpen,
      removeSearchResults,
      isWishlistDisabled,
      loading,
      isAuthenticated,
      userEmail,
      userFirstName,
      trackEvent,
    };
  },
};
</script>

<style lang="scss" scoped>
.sf-header {
  --header-padding: var(--spacer-sm);
  --header-background: #f0652b;
  --header-margin: 0 50px;
  --header-width: 100%;
  &:not(.is-sticky) {
    --header-wrapper-position: relative;
  }
  @include for-desktop {
    --header-padding: 0;
  }
  &__logo-image {
    height: 100%;
  }
}
.header-on-top {
  z-index: 2;
}
.nav-item {
  --header-navigation-item-margin: 0 var(--spacer-base);
  .sf-header-navigation-item__item--mobile {
    display: none;
  }
}
.sf-badge {
  position: absolute;
  bottom: 40%;
  left: 40%;
}
.sf-badge--number {
  --badge-background: #3f3f3f;
  background: #3f3f3f;
  min-width: 22px;
  min-height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-family--secondary);
  line-height: normal;
  bottom: 60%;
}

.sf-search-bar {
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  text-align: center;
  letter-spacing: -0.408px;
  color: #7d7d7d;
  background-color: #fff;
  border-color: #000;
  border-radius: 5px;
  height: 2.8rem;
  margin: 15px 0 8px;
  outline: none;
  flex-basis: auto;
  &:focus {
    outline: none;
  }
  button {
    background-color: #7d7d7d;
    top: 50%;
    padding: 0 14px;
    height: 94%;
    position: absolute;
    -ms-transform: translate(0, -50%);
    -webkit-transform: translate(0, -50%);
    -moz-transform: translate(0, -50%);
    -o-transform: translate(0, -50%);
    transform: translate(0, -50%);
    border-radius: 5px;
    right: 2px;
    svg {
      --icon-color: #fff;
    }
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
      margin-right: var(--spacer-lg);
      &:last-child {
        margin: 0;
      }
      a {
        padding: 2px 0;
        margin: var(--header-navigation-item-margin, 0);
        display: inline-block;
        color: var(--header-navigation-item-color, var(--c-dark-variant));
        font: var(--font-weight--bold) var(--font-size--base) / 1.2
          var(--font-family--secondary);
        letter-spacing: -0.408px;
        color: #ffffff;
        text-transform: uppercase;
        cursor: pointer;
        white-space: nowrap;
        font-size: 14px;
        &:hover {
          color: #ffffff;
        }
      }
    }
  }
}

@media (min-width: 1024px) {
  .sf-search-bar {
    --search-bar-width: 18rem;
  }
}
@media (max-width: 1023px) {
  .sf-search-bar {
    margin: 5px 0;
    --search-bar-width: 18rem;
  }
}
@media (max-width: 767px) {
  .sf-search-bar {
    --search-bar-width: 14rem;
  }
}
@media (max-width: 480px) {
  .sf-search-bar {
    width: 100%;
  }
}
</style>
