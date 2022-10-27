<template>
  <div>
    <SfFooter
      v-if="!menu.isDisabled"
      :column="parseInt(menuSize)"
      multiple
      class="footer"
    >
      <SfFooterColumn
        v-for="(column, i) in menu && menu.items"
        :key="i"
        :title="column.name"
      >
        <SfList>
          <SfListItem v-for="(footerItem, j) in column.items" :key="j">
            <SfMenuItem
              :label="footerItem.name"
              :link="localePath(footerItem.link)"
            />
          </SfListItem>
        </SfList>
      </SfFooterColumn>
    </SfFooter>
    <SfFooter v-else :column="4" multiple class="footer">
      <SfFooterColumn :title="$t('components.app_footer.about_us.title')">
        <SfList>
          <SfListItem
            v-for="item in $t('components.app_footer.about_us.items')"
            :key="item.label"
          >
            <SfMenuItem :label="item.label" :link="item.link" />
          </SfListItem>
        </SfList>
      </SfFooterColumn>

      <SfFooterColumn :title="$t('components.app_footer.departments.title')">
        <SfList>
          <SfListItem
            v-for="item in $t('components.app_footer.departments.items')"
            :key="item.label"
          >
            <SfMenuItem :label="item.label" :link="item.link" />
          </SfListItem>
        </SfList>
      </SfFooterColumn>

      <SfFooterColumn :title="$t('components.app_footer.help.title')">
        <SfList>
          <SfListItem
            v-for="item in $t('components.app_footer.help.items')"
            :key="item.label"
          >
            <SfMenuItem :label="item.label" :link="item.link" />
          </SfListItem>
        </SfList>
      </SfFooterColumn>

      <SfFooterColumn :title="$t('components.app_footer.legal.title')">
        <SfList>
          <SfListItem
            v-for="item in $t('components.app_footer.legal.items')"
            :key="item.label"
          >
            <SfMenuItem :label="item.label" :link="item.link" />
          </SfListItem>
        </SfList>
      </SfFooterColumn>

      <!--<SfFooterColumn :title="$t('components.app_footer.payment_and_delivery.title')">
        <SfList>
          <SfListItem
            v-for="item in $t('components.app_footer.payment_and_delivery.items')"
            :key="item"
          >
            <SfMenuItem
              :label="item"
            />
          </SfListItem>
        </SfList>
      </SfFooterColumn>-->
      <!-- <SfFooterColumn :title="$t('components.app_footer.social.title')">
        <div class="footer__socials">
          <SfImage
            class="footer__social-image"
            v-for="item in $t('components.app_footer.social.items')"
            :key="item"
            :src="'/icons/' + item + '.svg'"
            :alt="item"
            width="32"
            height="32"
          />
        </div>
      </SfFooterColumn> -->

      <div class="chat">
        <div class="chat-controls" @click="chatVisible = !chatVisible">
          <a class="open-chat" v-if="!chatVisible"
            ><img src="../assets/images/live_chat.png"
          /></a>
          <a class="close-chat" v-else>CLOSE</a>
        </div>
        <div class="chat-window" v-if="chatVisible">
          <iframe
            id="chat-iframe"
            src="https://risexperience.com.au/symbee-connect-chatclient/chatClient/snowgum/production/MainChat"
            style="height: 100%; border: none; overflow: hidden;"
          ></iframe>
        </div>
      </div>
    </SfFooter>

    <div class="footer-copy-right">
      <p>© 2022 snowgum. All rights reserved.</p>
    </div>
  </div>
</template>

<script>
import { SfFooter, SfList, SfImage, SfMenuItem } from '@storefront-ui/vue';
import { onMounted, ref } from '@nuxtjs/composition-api';
import { useMenus } from '@vue-storefront/spree';
import { onSSR } from '@vue-storefront/core';

export default {
  components: {
    SfFooter,
    SfList,
    SfImage,
    SfMenuItem
  },
  data() {
    return {
      isMobile: false,
      desktopMin: 1024,
      chatVisible: false
    };
  },
  setup(props, context) {
    const { menu, loadMenu } = useMenus('footer');
    const menuSize = ref({});
    const { locale } = context.root.$i18n;

    onMounted(() => (menuSize.value = menu.value?.items?.length || 0));

    onSSR(async () => {
      await loadMenu({
        menuType: 'footer',
        menuName: 'Footer menu',
        locale: locale
      });
    });

    return {
      menu,
      menuSize
    };
  }
};
</script>

<style lang="scss">
.footer {
  margin-bottom: 3.75rem;
  @include for-desktop {
    margin-bottom: 0;
  }
  &__socials {
    display: flex;
    justify-content: flex-start;
    padding: var(--spacer-xs) 0;
    margin: 0 auto;
  }
  &__social-image {
    margin: 0 var(--spacer-xs) 0 0;
    width: 32px;
    height: 32px;
    @include for-desktop {
      margin: 0 var(--spacer-2xs) 0 0;
    }
  }

  .chat {
    position: fixed;
    bottom: 10px;
    right: 10px;
    z-index: 100;

    .chat-controls {
      a {
        color: white;
        cursor: pointer;
      }

      .close-chat {
        float: right;
        font-size: 14px;
        line-height: 1.5;
        margin-right: 10px;
      }

      .open-chat {
        @media (max-width: 768px) {
          height: 50px;
          width: 50px;
        }

        img {
          height: 100%;
          padding: 0;
          width: 100%;
        }
      }
    }

    .chat-window {
      background: #00aeef;
      border-radius: 10px;
      height: 550px;
      padding: 10px 10px 20px;
    }
  }
}
body {
  .sf-footer {
    background: #3f3f3f;
    border-top: none !important;
    padding-top: 30px;
    @include for-desktop {
      border-top: var(--spacer-xs) solid var(--c-primary);
      padding-bottom: 0;
      margin-top: var(--spacer-2xl);
    }
    &__container {
      margin: var(--spacer-sm);
      @include for-desktop {
        max-width: 1270px;
        margin: 0 auto;
        padding: 0 20px;
      }
    }
  }
  .sf-footer-column {
    background: transparent;
    .sf-list {
      &__item {
        margin: var(--spacer-xs) 0;
        .sf-menu-item {
          display: inline-block;
        }
        .nuxt-link-exact-active {
          .sf-menu-item__label {
            color: #f0652b;
          }
        }
      }
    }
  }
  .sf-footer-column__title {
    background: transparent;
  }
}

@media (max-width: 1023px) {
  .sf-footer {
    padding: 10px 0;
    margin-bottom: 0;
  }
  body {
    .sf-footer-column__title {
      padding: 12px 0;
    }
    .sf-footer-column__content {
      .sf-list__item {
        margin: 0 0 12px 0;
      }
    }
    .sf-footer-column {
      .sf-list__item {
        .sf-menu-item {
          display: flex;
          .sf-icon {
            svg {
              color: #fff;
              --icon-color: #fff;
            }
          }
        }
      }
    }
  }
}
@media (max-width: 767px) {
  body {
    .sf-footer-column__title {
      font-size: 14px;
    }
  }
}
</style>
