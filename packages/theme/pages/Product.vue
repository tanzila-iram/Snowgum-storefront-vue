<template>
  <div id="product">
    <SfBreadcrumbs
      class="breadcrumbs desktop-only desktop-change-only"
      :breadcrumbs="breadcrumbs"
    />
    <div class="product">
      <LazyHydrate when-idle>
        <div v-if="loader" class="product__gallery product-loader">
          <Skeleton :loading="loader" height="380px" width="100%" />
          <!-- <div class="product__gallery__Skeleton">
            <div class="Skeleton__left">
              <Skeleton :loading="loader" height="120px" width="100%" />
              <Skeleton :loading="loader" height="120px" width="100%" />
              <Skeleton :loading="loader" height="120px" width="100%" />
              <Skeleton :loading="loader" height="120px" width="100%" />
            </div>
            <div class="Skeleton__right">
              <Skeleton :loading="loader" height="515px" width="100%" />
            </div>
          </div> -->
          <!-- <img class="helloworld" src="../assets/images/pro-loader.gif" /> -->
        </div>
        <SfGallery v-else :images="productGallery" :items="galleryitems"  class="product__gallery" :current="selectedImageIndex" />
      </LazyHydrate>
      <div class="product__info">
        <div class="product__header">
          <Skeleton
            v-if="loader"
            :loading="loader"
            height="50px"
            width="280px"
          />
          <SfHeading
            v-else
            :title="productGetters.getName(product)"
            :level="1"
            class="sf-heading--no-underline sf-heading--left"
          />

          <!-- <SfIcon
            icon="drag"
            size="xxl"
            color="var(--c-text-disabled)"
            class="product__drag-icon smartphone-only"
          /> -->
          
        </div>
        <div class="product__sku">
          <Skeleton
            v-if="loader"
            :loading="loader"
            height="25px"
            width="180px"
          />
          <p v-else-if="!!productSku"><b>SKU:</b> {{ productSku }}</p>
        </div>
        <div class="product__price-and-rating">
          <Skeleton
            v-if="loader"
            :loading="loader"
            height="30px"
            width="160px"
          />
          <SfPrice
            v-else
            :regular="$n(productGetters.getPrice(product).regular, 'currency')"
            :special="
              productGetters.getPrice(product).special &&
              $n(productGetters.getPrice(product).special, 'currency')
            "
          />
        </div>
        <div>
          <div>
            <Skeleton
              v-if="loader"
              :loading="loader"
              height="60px"
              width="240px"
            />
            <div v-else>
              <div
                v-if="options.Colour && options.Colour.length > 0"
                class="product__colors"
              >
                <p class="product__color-label">
                  {{ $t('pages.product.color_label') }}
                </p>
                <div v-for="(color, i) in options.Colour" :key="i">
                  <div class="mobile-only">
                    <span
                      :selected="(queryParams('Colour', color.value) ||( color.value === configuration.Colour && colorClass(color) != 1 && options.Colour.length <=1 ))"
                      :class="
                        colorClass(color) == 1
                          ? 'cannot-be-clicked'
                          : 'cannbe-clicked'
                      "
                    :style="colorClass(color) == 1
                        ? 'display: none;'
                        : ''
                    "
                    >
                      <img
                        :src="color.image"
                        :alt="color.label"
                        @click="
                          colorClass(color) != 1
                            ? customUpdateFilter(
                                { Colour: color.value },
                                'Colour'
                              )
                            : ''
                        "
                      />
                    </span>
                  </div>
                  <div class="desktop-only desktop-change-only">
                  <span
                    v-tooltip.bottom-end="{ content: color.value }"
                   :selected="(queryParams('Colour', color.value) ||( color.value === configuration.Colour && colorClass(color) != 1 && options.Colour.length <=1 ))"
                   :class="
                      colorClass(color) == 1
                        ? 'cannot-be-clicked'
                        : 'cannbe-clicked'
                    "
                    :style="colorClass(color) == 1
                        ? 'display: none;'
                        : ''
                    ">

                    <img
                      :src="color.image"
                      :alt="color.label"
                      @click="
                        colorClass(color) != 1
                          ? customUpdateFilter(
                              { Colour: color.value },
                              'Colour'
                            )
                          : ''
                      "
                    />
                  </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!--<div>
            <Skeleton
              v-if="loader"
              :loading="loader"
              height="55px"
              width="240px"
            />
            <div v-else>
              <div
                v-if="options.Size && options.Size.length > 0"
                class="product__size"
              >
                <p class="product__size-label">
                  {{ $t('pages.product.size_select_label') }}
                </p>
                <div
                  class="size-rep"
                  v-for="(size, i) in optionSortingByPosition(options.Size,'')"
                  :key="i"
                >
                  <div class="mobile-only" >
                    <span
                      :class="
                        sizeClass(size) == 1
                          ? 'cannot-be-clicked'
                          : 'cannbe-clicked'
                      "
                      :selected="size.value === configuration.Size"
                      @click="
                        sizeClass(size) != 1
                          ? updateFilter({ Size: size.value })
                          : ''
                      "
                      :key="i"
                    >
                      {{ size.value }}
                    </span>
                  </div>
                  <div class="desktop-only">
                    <span
                      :class="
                        sizeClass(size) == 1
                          ? 'cannot-be-clicked'
                          : 'cannbe-clicked'
                      "
                      v-tooltip.bottom-end="{ content: size.value }"
                      :selected="size.value === configuration.Size"
                      @click="
                        sizeClass(size) != 1
                          ? updateFilter({ Size: size.value })
                          : ''
                      "
                      :key="i"
                    >
                    {{ size.value }}
                    </span>

                  </div>
                </div>
              </div>
            </div>
          </div>-->

          <!---<div>
            <Skeleton
              v-if="loader"
              :loading="loader"
              height="55px"
              width="240px"
            />
            <div v-else>
              <div
                v-if="options.Style && options.Style.length > 0"
                class="product__size"
              >
                <p class="product__size-label">
                  {{ $t('pages.product.style_label') }}
                </p>
                <div
                  v-if="optionTypes && optionTypes.length > 0"
                  class="product__size">
                  <div
                    class="option-types"
                    v-for="(optionType, i) in optionTypes"
                    :key="i"
                    >
                    <div v-if="(optionType !='Colour')">
                      <div v-if="options[optionType] && options[optionType].length > 0"
                        class="product__size"
                        >
                        <p class="product__size-label">
                          {{optionType}}
                        </p>
                        <div
                          class="size-rep"
                          v-for="(option, i) in options[optionType]"
                          :key="i"
                        >
                          <div class="mobile-only">
                            <span
                              :class="
                                variationClass(optionType, option) == 1
                                  ? 'cannot-be-clicked'
                                  : 'cannbe-clicked'
                              "
                              :selected="option.value === configuration[optionType]"
                              @click="
                                variationClass(optionType, option) != 1
                                  ? updateVariationFilter(option.value, optionType)
                                  : ''
                              "
                              :key="i"
                            >
                              {{ option.value }}
                            </span>
                          </div>
                          <div class="desktop-only">
                            <span
                              :class="
                                variationClass(optionType, option) == 1
                                  ? 'cannot-be-clicked'
                                  : 'cannbe-clicked'
                              "
                              v-tooltip.bottom-end="{ content: option.value }"
                              :selected="queryParams(optionType,  option.value)"
                              @click="
                                variationClass(optionType, option) != 1
                                  ? updateVariationFilter(option.value, optionType)
                                  : ''
                              "
                              :key="i"
                            >
                              {{ option.value }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>-->

         <!-- Product Variations -->
          <div>
            <Skeleton
              v-if="loader"
              :loading="loader"
              height="55px"
              width="240px"
            />
            <div v-else>
              <div
                v-if="optionTypes && optionTypes.length > 0"
                class="product__size">
                <div
                  class="option-types"
                  v-for="(optionType, i) in optionTypes"
                  :key="i"
                  >
                  <div v-if="(optionType !='Colour')">
                    <div v-if="options[optionType] && options[optionType].length > 0"
                      class="product__size"
                      >
                      <p class="product__size-label">
                        {{optionType}}
                      </p>
                      <div
                        class="size-rep"
                        v-for="(option, i) in optionSortingByPosition(options[optionType],'')" :key="i"
                        >
                        <div class="mobile-only">
                            <span
                              :class="
                                variationClass(optionType, option) == 1
                                  ? 'cannot-be-clicked'
                                  : 'cannbe-clicked'
                              "
                              :selected="(queryParams(optionType,  option.value) ||( option.value === configuration[optionType] && options[optionType].length <=1 ))"
                              @click="
                                variationClass(optionType, option) != 1
                                  ? updateVariationFilter(option.value, optionType)
                                  : ''
                              "
                              :key="i"
                            >
                              {{ option.value }}
                            </span>
                        </div>
                        <div class="desktop-only desktop-change-only">
                            <span
                              :class="
                                variationClass(optionType, option) == 1
                                  ? 'cannot-be-clicked'
                                  : 'cannbe-clicked'
                              "
                              v-tooltip.bottom-end="{ content: option.value }"
                              :selected="(queryParams(optionType,  option.value) ||( option.value === configuration[optionType] && options[optionType].length <=1 ))"
                              @click="
                                variationClass(optionType, option) != 1
                                  ? updateVariationFilter(option.value, optionType)
                                  : ''
                              "
                              :key="i"
                            >
                              {{ option.value }}
                            </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p v-if="!loader && !isInStock" class="out-of-stock">Out of Stock</p>
          <SfAddToCart
            v-e2e="'product_add-to-cart'"
            v-model="qty"
            :disabled="loading || !isInStock || IsMaster ||!canDoAddToCart"
            class="product__add-to-cart"
            @click="addItemToCart({ product, quantity: parseInt(qty) })"
          />

          <div class="product-promotion">
            <div v-if="productPromotions && productPromotions.length">
              <div
                class="promo-card"
                v-for="(promotion, i) in productPromotions"
                :key="i">
                <h4 class="promotion-name font-black">{{promotion.name}}</h4>
                <p class="font-black">{{promotion.description}}</p>
                <!-- <p class="font-black">{{promotion.code}}</p> -->
                <div v-if="promotion.productData && promotion.productData.length >= 2">
                  <p><i>Pick and mix any of the following:</i></p>

                  <ul v-for="(promotionProduct, i) in promotion.productData"
                    :key="i">
                    <li>
                      <a class="promo-link" :href="'/products/'+promotionProduct.attributes.slug+'/'">{{promotionProduct.attributes.name}}</a>
                      </li>
                </ul>
                </div>
              </div>
            </div>
            <div v-else="">
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="cus-product-tabs">
      <LazyHydrate when-idle>
        <SfTabs :open-tab="1" class="product__tabs">
          <SfTab
            style="padding: 0; margin: 0"
            :title="$t('pages.product.tab_title_description')"
          >
            <div
              v-html="
                !!productDescription
                  ? productDescription
                  : '<p>No Description Found</p>'
              "
              class="product__description"
              @click="checkDescription($event)"
            ></div>
          </SfTab>
          <SfTab
            :title="$t('pages.product.tab_title_properties')"
            class="product__tab"
            v-if="properties.length > 0"
          >
            <div v-if="properties.length > 0">
              <!-- <SfProperty
                v-for="(property, i) in properties"
                :key="i"
                :name="property.name"
                :value="property.value"
                class="sf-property--full-width product__property"
              >
                <template v-if="property.name === 'Category'" #value>
                  <SfButton class="product__property__button sf-button--text">
                    {{ property.value }}
                  </SfButton>
                </template>
              </SfProperty> -->
              <div
                v-for="(property, i) in properties"
                :key="i"
                :name="property.name"
                :value="property.value"
                class="sf-property--full-width product__property"
              >
                {{ property.name }} : {{ property.value }}
              </div>
            </div>
            <div v-else>
              <p>No Properties Found</p>
            </div>
          </SfTab>
        </SfTabs>
      </LazyHydrate>
    </div>

    <LazyHydrate when-visible>
      <RelatedProducts
        :products="relatedProducts"
        :loading="relatedLoading"
        :title="$t('pages.product.related_products_title')"
      />
    </LazyHydrate>

    <!-- <LazyHydrate when-visible>
      <InstagramFeed />
    </LazyHydrate> -->
  </div>
</template>

<script>
import {
  SfProperty,
  SfHeading,
  SfPrice,
  SfRating,
  SfSelect,
  SfAddToCart,
  SfTabs,
  SfIcon,
  SfImage,
  SfBanner,
  SfAlert,
  SfSticky,
  SfBreadcrumbs,
  SfButton,
  SfColor,
  SfLoader,
  // SfGallery,
} from '@storefront-ui/vue';

import InstagramFeed from '~/components/InstagramFeed.vue';
import RelatedProducts from '~/components/RelatedProducts.vue';
import {
  ref,
  computed,
  useRoute,
  useRouter,
  useContext,
  watch,
  onMounted,
  onUpdated,
} from '@nuxtjs/composition-api';
import {
  useProduct,
  useCart,
  productGetters,
  useFacet,
  facetGetters,
} from '@vue-storefront/spree';
import { onSSR, useVSFContext } from '@vue-storefront/core';
import LazyHydrate from 'vue-lazy-hydration';
import cacheControl from './../helpers/cacheControl';
import { Skeleton } from 'vue-loading-skeleton';
// import { useUiHelpers, useUiState } from '~/composables';

export default {
  name: 'Product',
  transition: 'fade',
  middleware: cacheControl({
    'max-age': 60,
    'stale-when-revalidate': 5,
  }),

  // mounted() {
  //   this.handleTrackViewItem();
  // },

  setup({ root }) {
    const qty = ref(1);
    const availableOption = ref();
    const route = useRoute();
    const router = useRouter();
    const context = useContext();
    const { $spree,$toast } = useVSFContext();
    const similarProductCategory = ref(null);
    const { products, search, loading: loader } = useProduct('products');
    const {
      result: relatedResult,
      search: relatedSearch,
      loading: relatedLoading,
      error: relatedError,
      currentCategory,
    } = useFacet('RelatedProduct');

    const { addItem, loading, error } = useCart();
    const { slug } = route.value.params;

    const product = computed(() => {
      if(!!route.value.query.categoryId){
      }else{
        delete route.value.query.categoryId
      }

      const productFilter = productGetters.getFiltered(products.value, {
        master: true,
        attributes: route.value.query,
      })[0];

      if(productFilter) return productFilter;
      return products.value[0];

    });



    const relatedProducts = computed(() =>
      facetGetters.getProducts(relatedResult.value)
    );

    const errorResult = computed(() => error.value);

    const optionTypes = computed(() =>
      productGetters.getOptionTypeNames(product.value)
    );
    const options = computed(() =>
      productGetters.getAttributes(products.value, optionTypes.value)
    );

    const configuration = computed(() =>
      productGetters.getAttributes(product.value, optionTypes.value)
    );

    setTimeout(function () {
      if (
        products.value &&
        !product.value &&
        (Object.keys(route?.value?.query).length <= 0 ||
          Object.keys(route?.value?.query).length > 0)
      ) {
        var redirectTo = true;
        if (Object.keys(route?.value?.query).length > 0) {
          if (
            route.value.query.Size &&
            typeof route.value.query.Size !== 'undefined'
          ) {
            redirectTo = false;
          }
          if (
            route.value.query.Colour &&
            typeof route.value.query.Colour !== 'undefined'
          ) {
            redirectTo = false;
          }
        } else {
          redirectTo = true;
        }
        var errorMessage = 'No variant available';
        context?.$toast?.show(errorMessage, { duration: 5000 });

        // if (redirectTo == true) {
        //   var errorMessage = 'No variant available';
        //   context?.$toast?.show(errorMessage, { duration: 5000 });
        //   router.push('/');
        // }
      }
    }, 5000);

    const categories = computed(() =>
      productGetters.getCategoryIds(product.value)
    );
    const properties = computed(() =>
      productGetters.getProperties(product.value)
    );
    const breadcrumbs = computed(() => {
      var requiredValue = productGetters
        .getBreadcrumbs(product.value)
        .map((e) => ({ ...e, link: context.localePath(e.link) }));
      if (requiredValue && requiredValue.length > 2) {
        var requiredKey = requiredValue.length - 2;
        var requiredVal = requiredValue[requiredKey];
        var requiredSlug = requiredVal.link.toString().substring(3);

        var results = get_query();

        if (results && results?.categoryId) {
          similarProductCategory.value = results.categoryId;
        } else {
          similarProductCategory.value = categories.value[0];
        }
        relatedSearch({
          sort:'-updated_at',
          categorySlug: requiredSlug,
          category_Id: similarProductCategory.value,
        });
      }
      return requiredValue;
    });

    const productDescription = computed(() => {
      var requiredValue = productGetters.getDescription(product.value);
      return requiredValue;
    });
    const customizeDescription = () => {
      setTimeout(function () {
        let jQuery = require('jquery');
        var ell = jQuery('body .cus-product-tabs .product__description');
        if (ell && ell.length) {
          var acc = jQuery('body .cus-product-tabs .product__description h2');
          var i;
          for (i = 0; i < acc.length; i++) {
            if (jQuery(acc[i]) && jQuery(acc[i]).next()) {
              jQuery(acc[i]).removeClass('active');
              jQuery(acc[i]).next().css('display', 'none');
            }
          }
        }
      }, 2500);
    };

    const checkDescription = (event) => {
      let jQuery = require('jquery');
      let currentelement = event.target;
      var parent = jQuery(currentelement).closest('h2');
      var tagName = jQuery(parent).prop('tagName');
      if (tagName == 'H2') {
        jQuery(parent).toggleClass('active');
        var content = jQuery(parent).next();
        if (jQuery(parent).hasClass('active')) {
          jQuery(content).slideDown();
        } else {
          jQuery(content).slideUp();
        }
        // jQuery(content).slideToggle();
      }
    };
    onMounted(() => {
      if (Object.keys(route.value.query).length <= 0) router.push({query: {forward: true}});
      customizeDescription();
    });

    onMounted(() => {
      if (product.value) {
        handleTrackViewItem();
      }
    });

    watch(product, (newProduct) => {
      if (newProduct) {
        handleTrackViewItem();
      }
    });

    const get_query = () => {
      var fullPath = route.value.fullPath;
      var url = fullPath;
      var qs = url.substring(url.indexOf('?') + 1).split('&');
      for (var i = 0, result = {}; i < qs.length; i++) {
        qs[i] = qs[i].split('=');

        if(qs[i][1]){
          result[qs[i][0]] = decodeURIComponent(qs[i][1]);
        }
      }
      return result;
    };

    function flattenImages(data) {
     return data.variants.reduce((acc, variant) => {
    return acc.concat(variant.images);
      }, []);
  }

    const findImageIndex = (product) => {
      if (!product) return 1;

      const variant = product?.active_variants.find(variant => variant.sku === product.sku);

      if (!variant || !variant.images || variant.images.length === 0) return 1;

      // Step 2: Get the first image ID from the variant
      const imageId = variant.images[0].id;
      const imageIndex = product.images.findIndex(image => image.id === imageId);
      return imageIndex !== -1 ? imageIndex + 1 : 1;
    };

    function processProductVariants(products, productSku) {
      console.log('\n\n\nINSIDE THE FUNCTION FOR TASK-3-Product-Image-Variantions\n\n\n');
    // Find the product with matching SKU
      const product = products.find(p => p.sku === productSku);
      if (!product) return null;

      // Find the matching variant in active_variants
      const matchingVariant = product.active_variants.find(v => v.sku === productSku);
      if (!matchingVariant) return null;

      // Extract color from options_text
      // Format is typically "Colour: Color, Size: Size"
      const optionsText = matchingVariant.options_text;
      const colorMatch = optionsText.match(/Colour: ([^,]+)/);
      const activeVariantColour = colorMatch ? colorMatch[1].trim() : null;

      // Find all variants with the same color and collect their SKUs and image IDs
      const activeVariantArrayWithSameColour = product.active_variants
        .filter(variant => {
          if (variant.sku === productSku) return false;
          if (!variant.images || variant.images.length === 0) return false;

          const variantColorMatch = variant.options_text.match(/Colour: ([^,]+)/);
          const variantColor = variantColorMatch ? variantColorMatch[1].trim() : null;
          return variantColor === activeVariantColour;
        })
        .map(variant => ({
          sku: variant.sku,
          imageIds: (variant.images || []).map(img => img.id)
        }));

      // Create a map to store images for each SKU
      const result = activeVariantArrayWithSameColour.map(variantInfo => {
      // Find the product with matching SKU
        const matchingProduct = products.find(p => p.sku === variantInfo.sku);
          if (!matchingProduct) return variantInfo;

          // Filter images that match the imageIds
          const matchingImages = matchingProduct.images
              .filter(img => variantInfo.imageIds.includes(img.id));

          return {
              sku: variantInfo.sku,
              imageIds: variantInfo.imageIds,
              images: matchingImages
          };
      });

      const finalMappedColorVariants = {
          activeVariantColour,
          variants: result
      };
      return flattenImages(finalMappedColorVariants);
}

    const isInStock = computed(() => productGetters.getInStock(product.value));
    const IsMaster = computed(() =>
      productGetters.getMasterDetails(product.value)
    );

    const canDoAddToCart = computed(() => {
      let selectedCount = 0;
      const results = get_query();

      for(let i=0; i< optionTypes.value.length ; i++){
        if(results[optionTypes.value[i]] || ( options?.value?.[optionTypes.value[i]]?.length <= 1) ){
          selectedCount = selectedCount+1
        }
      }
      if(optionTypes.value.length == selectedCount){
        return true;
      }
      return false;
    })

    const productGallery = computed(() =>
      productGetters.getGallery({...product.value,images:[product.value?.images,processProductVariants(products.value, product.value?.sku)].flat()})
    );

    const selectedImageIndex = computed(() =>
      findImageIndex(product.value)
    );
    const galleryitems = computed(() => {
      let images = productGetters.getGallery({...product.value,images:[product.value?.images,processProductVariants(products.value, product.value?.sku)].flat()});
      let allImages= [];
      images.map(({ desktop, big }) => {
        allImages.push(big.url);
      })
      return allImages;
      }
    );

    const productSku = computed(() => productGetters.getSku(product.value));
    const productPromotions = computed(() => product?.value?.promotions || []);


    watch(error, (error, prevError) => {
      if (
        error?.value?.addItem &&
        error?.value?.addItem !== prevError?.value?.addItem
      )
        context?.$toast?.error(
          'Failed to add to cart',
          error.value.addItem.message
        );
    });

    onSSR(async () => {
      var query = route?.value?.query;
      if (query?.categoryId) {
        await search({
          slug: slug,
          categoryId: query.categoryId,
          itemsPerPage: 20,
        });
      } else {
        await search({ slug, itemsPerPage: 20 });
      }
    });
    const dd = computed(
      () =>
        productGetters.getProductFiltered233(products.value, {
          master: true,
          attributes: route.value.query,
        })[0]
    );

    const customUpdateFilter = async (filter, change) => {
      let newConfig = configuration.value;
      if (change == 'Colour') {
        // if (newConfig.Size) {
        //   delete newConfig['Size'];
        // }
        var validKeys = ['Colour'];
        Object.keys(newConfig).forEach(
          (key) => validKeys.includes(key) || delete newConfig[key]
        );
      }
      availableOption.value = filter
      var results = get_query();
      var CategoryId = categories.value[0];
      if (results && results?.categoryId) {
        CategoryId = results.categoryId;
      } else {
        CategoryId = categories.value[0];
      }
      await router.push({
        path: route.value.path,
        // query: {
        //   ...newConfig,
        //   ...filter,
        //   categoryId: CategoryId,
        // },
        query: {
          ...availableOption.value,
          categoryId: CategoryId,
        },

      });
    };


    const updateVariationFilter = async (value, optionType) => {
      var results = get_query();

      let newConfig = configuration.value;
      var validKeys = ['Colour'];
      Object.keys(newConfig).forEach(
        (key) => validKeys.includes(key) || delete newConfig[key]
      );
      if(queryParams(optionType, value) || options?.value?.Colour?.length > 1 ){
        newConfig = {}
      }
      let filter = {}
      //check the default option type selected
      filter = {
        ...results,
        ...newConfig
      }
      filter[optionType] = value;
      // if(!results[optionType]){
      //   filter[optionType] = value;
      // }else{
      //   filter = {...results}
      //   filter[optionType] = value;
      // }

      var CategoryId = categories.value[0];
      if (results && results?.categoryId) {
        CategoryId = results.categoryId;
      } else {
        CategoryId = categories.value[0];
      }
      // availableOption.value = filter
      await router.push({
        path: route.value.path,
        query: {
          // ...configuration.value,
          ...filter,
          categoryId: CategoryId,
        },
      });

      const productFilter = productGetters.getFiltered(products.value, {
        master: true,
        attributes:{
          // ...configuration.value,
          ...filter,
          categoryId: CategoryId,
        },
      })[0];

    // if(productFilter) return productFilter;
    // return products.value[0];
    };
    const updateFilter = async (filter) => {
     let data = await this.dd();
      var results = get_query();
      var CategoryId = categories.value[0];
      if (results && results?.categoryId) {
        CategoryId = results.categoryId;
      } else {
        CategoryId = categories.value[0];
      }
      await router.push({
        path: route.value.path,
        query: {
          ...configuration.value,
          ...filter,
          categoryId: CategoryId,
        },
      });
    };



    function getBreadCrumb(items) {
        const slicedItems = items.slice(1, -1);
        const texts = slicedItems.map(item => item.text);
        const pathString = texts.join('/');
        return pathString;
    }


    const trackEvent = (eventName, eventData) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...eventData
      });
    };

    const addItemToCart = async (data) => {
      const response = await addItem(data);
      let cart = await $spree.api.getCart();
      const getBreadCrumbs = await getBreadCrumb(breadcrumbs.value);
      let allProducts = [];
      if (cart && cart.lineItems) {
        cart.lineItems.forEach((item) => {
          let product = {
            id: item?.id,
            name: item?.name,
            variant: item?.options?.colour,
            size: item?.options?.size,
            price: item?.club_price,
            quantity: item?.qty,
          };
          allProducts.push(product);
        });
      }


      trackEvent('addToCart', {
        ecommerce: {
          currencyCode: cart?.currency,
          add: {
            products: allProducts
          },
        },
      });

      if (errorResult?.value?.addItem?.message) {
        let errorMes = errorResult.value.addItem.message;
        $toast.error(errorMes, { duration: 5000 });
        errorResult.value.addItem = null;
      } else {
        $toast.success('Product added to cart successfully', {
          duration: 5000,
        });
      }
    };

    const handleTrackViewItem = () => {
    const getBreadCrumbs = getBreadCrumb(breadcrumbs.value);
      trackEvent('viewItem', {
        ecommerce: {
          currencyCode: "AUD",
          items: [
            {
              id: product?.value?.sku,
              name: product?.value?.name,
              category: getBreadCrumbs,
              price: product?.value?.member_price,
            },
          ],
        },
      });
    };

    const checkIfVariantAvailable = (variant, count) => {
      if (variant.discontinue_on) {
        var d1 = new Date();
        var d2 = new Date(variant.discontinue_on);
        if (d2.getTime() < d1.getTime()) {
          count = count + 1;
        } else if (variant.inStock == false) {
          count = count + 1;
        }
      } else if (variant.inStock == false) {
        count = count + 1;
      }
      return count;
    };

    const checkIfVariantAvailableNew = (variant) => {
      let data = false;
      if(variant.discontinue_on) {
        var d1 = new Date();
        var d2 = new Date(variant.discontinue_on);
        if (d2.getTime() < d1.getTime()) {
          data = true;
        }
      }
      return data;
    };
  const queryParams = (optionType, value )=>{
    const results = get_query();
    if(results[optionType] && value === results[optionType]){
      return true
    }
    return false
  }

    const colorClass = (color) => {
      //1 = not available cannot be clicked
      //2 not available can be clicked
      // 3 available can be clicked
      let optionType = 'Colour';
      let totalMatchedFound = 0;

      if (!options.value.Colour && color.is_available == false) {
        console.log(color.value, ' size is not available');
        return 1;
      }
      else if (options.value.Colour && color.is_available == false) {

        var MatchedValue = 2;
        var totalColourFound = 0;
        var totalDiscontinued = 0;

        if (MatchedValue == 2) {
          products.value.map(function (product, i) {
              totalMatchedFound = 0;
              if (product.is_master == false) {
                if(product?.optionTypes?.length){
                  for (let i1 = 0; i1 < product.optionValues.length; i1++) {
                    const obj1 = product.optionValues[i1];
                    /**check current option value existing on product options value**/
                    if(obj1.presentation === color.value){
                      totalColourFound = totalColourFound + 1;
                      totalDiscontinued = checkIfVariantAvailable(product, totalDiscontinued);
                    }
                  }
                }
              }
          });

          if (
            totalDiscontinued == totalColourFound &&
            totalDiscontinued != 0 &&
            typeof totalDiscontinued !== 'undefined' &&
            totalDiscontinued != null
          ) {
            MatchedValue = 1;
          }
        }
        return MatchedValue;
      } else {

        return 3;
      }
    };

    const sizeClass = (size) => {
      //1 = not available cannot be clicked
      //2 not available can be clicked
      // 3 available can be clicked
      if (!options.value.Colour && size.is_available == false) {
        return 1;
      } else if (options.value.Colour && size.is_available == false) {
        var colorValue = configuration.value.Colour;
        var MatchedValue = 2;
        var colorMatched = 0;
        var sizeMatched = 0;
        products.value.map(function (obj, i) {
          var d1 = new Date();
          if (obj.discontinue_on) {
            var d2 = new Date(obj.discontinue_on);

            if (d2.getTime() < d1.getTime()) {
              colorMatched = 0;
              sizeMatched = 0;
              obj.optionValues.map(function (obj1, i1) {
                if (obj1.presentation == colorValue) {
                  colorMatched = 1;
                }
                if (obj1.presentation == size.value) {
                  sizeMatched = 1;
                }
                if (colorMatched == 1 && sizeMatched == 1) {
                  MatchedValue = 1;
                }
              });
            }
          }
          if (
            MatchedValue == 2 &&
            obj.is_master == false &&
            obj.inStock == false
          ) {
            colorMatched = 0;
            sizeMatched = 0;
            obj.optionValues.map(function (obj1, i1) {
              if (obj1.presentation == colorValue) {
                colorMatched = 1;
              }
              if (obj1.presentation == size.value) {
                sizeMatched = 1;
              }
              if (colorMatched == 1 && sizeMatched == 1) {
                MatchedValue = 1;
              }
            });
          }
        });
        if (MatchedValue == 2) {
          MatchedValue = 1;
          products.value.map(function (obj, i) {
            if (obj.is_master == false) {
              colorMatched = 0;
              sizeMatched = 0;
              obj.optionValues.map(function (obj1, i1) {
                if (obj1.presentation == colorValue) {
                  colorMatched = 1;
                }
                if (obj1.presentation == size.value) {
                  sizeMatched = 1;
                }
                if (colorMatched == 1 && sizeMatched == 1) {
                  MatchedValue = 2;
                }
              });
            }
          });
        }

        return MatchedValue;
      } else if (options.value.Colour) {
        var colorValue = configuration.value.Colour;
        var MatchedValue = 1;
        var colorMatched = 0;
        var sizeMatched = 0;
        products.value.map(function (obj, i) {
          if (MatchedValue == 1 && obj.is_master == false) {
            colorMatched = 0;
            sizeMatched = 0;
            obj.optionValues.map(function (obj1, i1) {
              if (obj1.presentation == colorValue) {
                colorMatched = 1;
              }
              if (obj1.presentation == size.value) {
                sizeMatched = 1;
              }
              if (colorMatched == 1 && sizeMatched == 1) {
                MatchedValue = 3;
              }
            });
          }
        });
        return MatchedValue;
      } else {
        return 3;
      }
    };

    watch(
    options,
    (newOptions) => {

      if (!route.value.query?.Colour && !route.value.query?.Size) {
        // Safely check for Colour and Size availability
        const availibleColor = newOptions?.Colour?.find((color) => colorClass(color) !== 1) || null;
        const availibleSize = newOptions?.Size?.find((size) => size.is_available) || null;


        // Ensure both availibleColor and availibleSize are defined before pushing to router
        const queryParams = {};

        if (availibleColor?.value) {
          queryParams.Colour = availibleColor.value;
        }

        if (availibleSize?.value) {
          queryParams.Size = availibleSize.value;
        }

        // Only push to router if there's something to push
        if (Object.keys(queryParams).length > 0) {
          router.push({ query: queryParams });
        } else {
          console.warn('No available color or size found to push');
        }
      }
    },
    { deep: true } 
  );

    const optionSortingByPosition = (options, optionType) => {
      let prop = 'obj.position';
      prop = prop.split('.');
      var len = prop.length;
        options.sort(function (a, b) {
            var i = 0;
            while( i < len ) {
                a = a[prop[i]];
                b = b[prop[i]];
                i++;
            }
            if (a < b) {
                return -1;
            } else if (a > b) {
                return 1;
            } else {
                return 0;
            }
        });
      return options;

    };

    const variationClass =(optionType, option) => {
        //1 = not available cannot be clicked
        //2 not available can be clicked
        //3 available can be clicked
        if(!options.value[optionType] && option.is_available == false){
          return 1;
        }
        else if(options.value[optionType] && option.is_available == false){
          var MatchedValue = 2;
          let totalMatchedFound=0;
          var d1 = new Date();
          products.value.map(function (product, i) {
            /**check the product variant discontinue date*/
            if (product.discontinue_on) {
              var d2 = new Date(product.discontinue_on);
              if (d2.getTime() < d1.getTime()) {

                if(product?.optionTypes?.length){
                  for (let i1 = 0; i1 < product.optionValues.length; i1++) {
                    const obj1 = product.optionValues[i1];
                    const index = product.optionTypes.findIndex(p => p.id == obj1.optionTypeId);
                    let productOption = product?.optionTypes[index]

                    /**Check the other option type is avaialble for current option**/
                    if(productOption &&  productOption.name  && optionType != productOption.name ){
                        let selectedOption = configuration.value[productOption.name];
                        if( obj1.presentation === selectedOption){
                          totalMatchedFound = totalMatchedFound + 1;
                        }
                    }
                    /**check current option value existing on product options value**/
                    if(obj1.presentation === option.value){
                        totalMatchedFound = totalMatchedFound + 1;
                    }
                  }
                  if(totalMatchedFound == product.optionTypes.length &&  product.inStock == false) {
                    MatchedValue = 1;
                  }
                }
              }
            }
            if (
              MatchedValue == 2 &&
              product.is_master == false &&
              product.inStock == false
            ) {
                totalMatchedFound =0;
                if(product?.optionTypes?.length){
                  for (let i1 = 0; i1 < product.optionValues.length; i1++) {
                    const obj1 = product.optionValues[i1];
                    const index = product.optionValues.findIndex(p => p.optionTypeId == product?.optionTypes[i1].id);
                    let productOption = (product?.optionTypes[i1].id != obj1.optionTypeId) ? product?.optionTypes[index] : product?.optionTypes[i1];

                    /**Check the other option type is avaialble for current option**/
                    if(productOption &&  productOption.name && optionType != productOption.name ){
                       let selectedOption = configuration.value[productOption.name];
                        if( obj1.presentation === selectedOption){
                          totalMatchedFound = totalMatchedFound + 1;
                        }
                    }
                    /**check current option value existing on product options value**/
                    if(obj1.presentation === option.value){
                        totalMatchedFound = totalMatchedFound + 1;
                    }
                  }
                }
                if(totalMatchedFound == product.optionTypes.length) {
                  MatchedValue = 1;
                }
            }
          });

          if (MatchedValue == 2) {
            let totalMatchedFound = 0;
            let totalDiscontinued = 0;
            MatchedValue = 1;

            products.value.map(function (product, i) {
              totalMatchedFound = 0;
              totalDiscontinued = 0;
              if (product.is_master == false) {
                if(product?.optionTypes?.length){
                  for (let i1 = 0; i1 < product.optionValues.length; i1++) {
                    const obj1 = product.optionValues[i1];

                    const index = product.optionTypes.findIndex(p => p.id == obj1.optionTypeId);
                    let productOption = product?.optionTypes[index]

                    /**Check the other option type is avaialble for current option**/
                    if(productOption &&  productOption.name && optionType != productOption?.name ){
                      var results = get_query();
                      let selectedOption = results[productOption.name];
                      if(selectedOption && typeof selectedOption !== 'undefined'){
                        if( obj1.presentation === selectedOption){
                          totalMatchedFound = totalMatchedFound + 1;
                        }
                      }else{
                        totalMatchedFound = totalMatchedFound + 1;
                      }
                    }
                    /**check current option value existing on product options value**/
                    if(obj1.presentation === option.value){
                      totalMatchedFound = totalMatchedFound + 1;
                    }
                  }
                }
                //check variant is availavle
                if(checkIfVariantAvailableNew(product)){
                  MatchedValue = 1;
                }
                else if(totalMatchedFound == product.optionTypes.length && product.inStock) {
                  MatchedValue = 2;
                }

              }
            });
          }

          return MatchedValue;
        }
        else if (options.value[optionType]) {
          var MatchedValue = 1;
          var totalMatchedFound = 0;
          products.value.map(function (product, i) {
            if (MatchedValue == 1 && product.is_master == false) {
              totalMatchedFound =0;
              if(product?.optionTypes?.length){
                for (let i1 = 0; i1 < product.optionValues.length; i1++) {
                  const obj1 = product.optionValues[i1];
                  const index = product.optionTypes.findIndex(p => p.id == obj1.optionTypeId);

                  let productOption = product?.optionTypes[index]

                  /**Check the other option type is avaialble for current option**/
                  if(productOption &&  productOption.name && optionType != productOption.name ){
                    var results = get_query();
                    let selectedOption = results[productOption.name];
                    if(selectedOption && typeof selectedOption !== 'undefined'){
                      if( obj1.presentation === selectedOption){
                        totalMatchedFound = totalMatchedFound + 1;
                      }
                    }else{
                      totalMatchedFound = totalMatchedFound + 1;
                    }
                  }
                  /**check current option value existing on product options value**/
                  if(obj1.presentation == option.value){
                      totalMatchedFound = totalMatchedFound + 1;
                  }
                }
              }
               //check the variant discontinue date is pass ways or not
              if(checkIfVariantAvailableNew(product)){
                MatchedValue =1;
              }
              else if (totalMatchedFound == product.optionTypes.length && product.inStock ) {
                MatchedValue = 3;
              }
            }
          });

          return MatchedValue;
        }

        return 3;
      };

    // setTimeout(function(){
    if (!product.value && Object.keys(route?.value?.query).length > 0) {
      if (!route.value?.query?.categoryId) {
        var errorMessage = 'No variant available for';
        if (
          route.value.query.Size &&
          typeof route.value.query.Size !== 'undefined'
        ) {
          errorMessage += ' ' + route.value.query.Size + ' Size';
        }
        if (
          route.value.query.Colour &&
          typeof route.value.query.Colour !== 'undefined'
        ) {
          errorMessage += ' in ' + route.value.query.Colour + ' Colour';
        }
        context?.$toast?.show(errorMessage, { duration: 5000 });
        // context?.$toast?.show(
        //   `No variant available for ${route.value.query.Size} Size in  ${route.value.query.Colour} Color`,
        //   { duration: 5000 }
        // );
        var results = get_query();
        var CategoryId = categories.value[0];
        if (results && results?.categoryId) {
          CategoryId = results.categoryId;
        } else {
          CategoryId = categories.value[0];
        }
        router.push({
          path: route.value.path,
          query: {
            categoryId: CategoryId,
          },
        });
      }
    }
    // },5000);

    // if (!!errorCart.value && errorCart?.value?.status !== 200) {
    //   context?.$toast?.error('Failed to add to cart', { duration: 5000 });
    // }

    return {
      updateFilter,
      customUpdateFilter,
      updateVariationFilter,
      configuration,
      product,
      productPromotions,
      isInStock,
      IsMaster,
      relatedProducts: computed(() =>
        productGetters.getFiltered(relatedProducts.value, { master: true })
      ),
      relatedLoading,
      options,
      qty,
      addItem,
      loading,
      loader,
      productGetters,
      productGallery,
      selectedImageIndex,
      galleryitems,
      optionTypes,
      properties,
      breadcrumbs,
      productSku,
      addItemToCart,
      productDescription,
      checkDescription,
      colorClass,
      sizeClass,
      optionSortingByPosition,
      variationClass,
      updateVariationFilter,
      queryParams,
      canDoAddToCart,
      route,
      trackEvent,
      getBreadCrumb,
      handleTrackViewItem
    };
  },
  components: {
    SfAlert,
    SfColor,
    SfHeading,
    SfPrice,
    SfRating,
    SfSelect,
    SfAddToCart,
    SfTabs,
    SfLoader,
    SfIcon,
    SfImage,
    SfBanner,
    SfSticky,
    SfBreadcrumbs,
    SfButton,
    InstagramFeed,
    RelatedProducts,
    LazyHydrate,
    Skeleton,
    // SfGallery,
    SfGallery: () => import('~/components/Product/SfGallery'),
  },
  data() {
    return { detailsIsActive: false };
  },
  head() {
    const link = this.$route.path;
    const baseUrl = process.env.BASE_URL || 'https://snowgum.com.au';
    return {
      title: this?.product
        ? `${this?.product?.meta_title ? this?.product?.meta_title : this?.product?.name} | Snowgum Shop`
        : 'Snowgum Shop',
      meta: [
        { name: 'keywords', content: this?.product?.meta_keywords || '' },
        { name: 'description', content: this?.product?.meta_description || '' },
      ],
      link: [
              { rel: 'canonical', href: baseUrl+link }
      ],

    };
  },
};
</script>

<style lang="scss" scoped>
#product {
  box-sizing: border-box;

  @include for-desktop {
    max-width: 1270px;
    margin: 0 auto;
    padding: 0 15px;
  }
}

.product {
  @include for-desktop {
    display: flex;
  }

  &__info {
    width: 100%;
    margin: var(--spacer-sm) auto;

    @include for-desktop {
      max-width: 32.625rem;
      margin: 0 0 0 5.5rem;
    }
  }

  &__sku {
    width: 100%;

    p {
      margin-top: 0;
      @include font(
          --count-font,
          var(--font-weight--normal),
          var(--font-size--md),
          1.4,
          var(--font-family--secondary)
      );
      color: #8d7f7b;
    }
  }

  &__header {
    --heading-title-color: var(--c-link);
    --heading-title-font-weight: var(--font-weight--bold);
    --heading-padding: 0;
    margin: 0 var(--spacer-sm);
    display: flex;
    justify-content: space-between;

    .sf-heading {
      &__title {
        &.h3 {
          font-weight: normal;
        }
        font-size: var(--h3-font-size);
        font-size: var(--heading-title-font-size, var(--h3-font-size));
        font-weight: normal;
      }
    }

    @include for-desktop {
      --heading-title-font-weight: var(--font-weight--semibold);
      margin: 0 auto;
    }
  }

  &__drag-icon {
    animation: moveicon 1s ease-in-out infinite;
  }

  &__price-and-rating {
    margin: var(--spacer-base) 0;
    align-items: center;

    @include for-desktop {
      display: flex;
      justify-content: space-between;
      margin: var(--spacer-lg) 0;
    }
  }

  &__rating {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    margin: var(--spacer-xs) 0 var(--spacer-xs);
  }

  &__count {
    @include font(
        --count-font,
        var(--font-weight--normal),
        var(--font-size--sm),
        1.4,
        var(--font-family--secondary)
    );
    color: var(--c-text);
    text-decoration: none;
    margin: 0 0 0 var(--spacer-xs);
  }

  &__description {
    @include font(
        --product-description-font,
        var(--font-weight--light),
        var(--font-size--base),
        1.6,
        var(--font-family--secondary)
    );
    padding: 0;
    margin: 0;
  }

  &__select-size {
    width: 50%;
    padding: 12px 0 0 0;
    height: auto;
    margin: 0 var(--spacer-sm);

    @include for-desktop {
      margin: 0;
    }
  }

  &__size {
    flex-wrap: wrap;
    display: flex;
    align-items: center;
    margin-top: var(--spacer-sm);

    @include font(
        --product-color-font,
        var(--font-weight--normal),
        var(--font-size--lg),
        1.6,
        var(--font-family--secondary)
    );

    span,
    .has-tooltip {
      padding: 4px 8px;
      margin: 0 10px 10px 0;
      border: 1px solid #e3e3e3;
      border-radius: 5px;
      width: auto;
      height: 35px;
      min-width: 40px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #8d7f7b;
      cursor: pointer;

      @include font(
          --product-color-font,
          var(--font-weight--normal),
          var(--font-size--sm),
          1.6,
          var(--font-family--secondary)
      );

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        cursor: pointer;
      }

      &[selected='selected'] {
        border-color:#f0652b;
        border-width: 5px;
      }

      &.cannot-be-clicked {
        border-color: #f0f0f0;
        color: #dddddd;
        cursor: default;
        display: none;
        pointer-events: none;
      }
    }

    .size-rep {
      &:last-child {
        span,
        .has-tooltip {
          margin-right: 0;
        }
      }
    }
  }

  &__colors {
    flex-wrap: wrap;
    display: flex;
    align-items: center;

    span,
    .has-tooltip {
      padding: 5px;
      margin: 0 10px 0 0;
      background: #f1f2f3;
      width: 56px;
      height: 45px;
      overflow: hidden;
      display: inline-block;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        cursor: pointer;
      }

      &.cannot-be-clicked {
        opacity: 0.5;
        cursor: default;
        pointer-events: none;
        position: relative;
        img {
          cursor: default;
          pointer-events: none;
        }
        &:after,
        &:before {
          content: '';
          border-top: 1px solid #000000;
          width: 72px;
          height: 1px;
          display: inline-block;
          -ms-transform: rotate(39deg);
          -webkit-transform: rotate(39deg);
          -moz-transform: rotate(39deg);
          -o-transform: rotate(39deg);
          transform: rotate(39deg);
          position: absolute;
          top: 22px;
          left: -8px;
        }
        &:before {
          -ms-transform: rotate(142deg);
          -webkit-transform: rotate(142deg);
          -moz-transform: rotate(142deg);
          -o-transform: rotate(142deg);
          transform: rotate(142deg);
          top: 21px;
          left: -8px;
        }
      }

      &[selected='selected'] {
        opacity: 1;
        cursor: pointer;
        pointer-events: auto;
        background: #f0652b;
        img {
          cursor: pointer;
          pointer-events: auto;
        }
        &:after,
        &:before {
          content: none;
        }
      }
    }

    @include font(
        --product-color-font,
        var(--font-weight--normal),
        var(--font-size--lg),
        1.6,
        var(--font-family--secondary)
    );

    button {
      border-radius: 50% !important;
    }
  }

  &__select {
    flex-wrap: wrap;
    display: flex;
    align-items: center;
    margin-top: var(--spacer-sm);

    @include font(
        --product-color-font,
        var(--font-weight--normal),
        var(--font-size--lg),
        1.6,
        var(--font-family--secondary)
    );

    @include for-desktop {
      margin-top: var(--spacer-lg);
    }
  }

  &__color-label {
    margin: 0 0 var(--spacer-xs) 0;
    width: 100%;
    display: flex;
  }

  &__size-label {
    margin: 0 0 var(--spacer-xs) 0;
    width: 100%;
    display: flex;
  }

  &__select-label {
    margin: 0;
    width: 100%;
    display: flex;
  }

  &__color {
    margin: 0 var(--spacer-xs) 0 0;

    .smartphone-only {
      display: block !important;
    }
  }

  &__add-to-cart {
    margin: var(--spacer-lg) 0 var(--spacer-sm);
  }

  &__guide {
    display: inline-block;
    margin: 0;
    color: #7d7d7d;
    text-transform: capitalize;
  }

  &__compare,
  &__save {
    display: block;
    margin: var(--spacer-xl) 0 var(--spacer-base) auto;
  }

  &__compare {
    margin-top: 0;
  }

  &__tabs {
    --tabs-title-z-index: 0;
    margin: var(--spacer-lg) auto var(--spacer-2xl);
    --tabs-title-font-size: var(--font-size--lg);
  }

  &__property {
    margin: var(--spacer-sm) 0;

    &__button {
      --button-font-size: var(--font-size--base);
    }
  }

  &__review {
    padding-bottom: 24px;
    border-bottom: var(--c-light) solid 1px;
    margin-bottom: var(--spacer-base);
  }

  &__additional-info {
    color: var(--c-link);
    @include font(
        --additional-info-font,
        var(--font-weight--light),
        var(--font-size--sm),
        1.6,
        var(--font-family--primary)
    );

    &__title {
      font-weight: var(--font-weight--normal);
      font-size: var(--font-size--base);
      margin: 0 0 var(--spacer-sm);

      &:not(:first-child) {
        margin-top: 3.5rem;
      }
    }

    &__paragraph {
      margin: 0;
    }
  }

  &__gallery {
    flex: 1;
  }

  .out-of-stock {
    width: auto;
    display: inline-block;
    background-color: #f0652b;
    padding: 7px 22px;
    border-radius: 50px;
    font-size: 12px;
    color: #ffffff;
    font-weight: 600;
  }
}

.breadcrumbs {
  margin: var(--spacer-base) auto var(--spacer-lg);
}

.sf-tabs {
  &__content {
    p {
      @include font(
          --count-font,
          var(--font-weight--light),
          var(--font-size--lg),
          1.4,
          var(--font-family--secondary)
      );
    }
  }
}

.product__description {
  p {
    @include font(
        --count-font,
        var(--font-weight--light),
        var(--font-size--lg),
        1.4,
        var(--font-family--secondary)
    );
  }
}

@keyframes moveicon {
  0% {
    transform: translate3d(0, 0, 0);
  }

  50% {
    transform: translate3d(0, 30%, 0);
  }

  100% {
    transform: translate3d(0, 0, 0);
  }
}

@media (max-width: 1023px) {
  .product {
    padding: 0 20px;

    &__header {
      margin: 0;
    }

    &__price-and-rating {
      margin-left: 0;
      margin-right: 0;
    }

    &__select-size {
      margin: 0;
      width: 80%;
    }

    &__tabs {
      margin: var(--spacer-lg) auto var(--spacer-xl);
    }
  }
}

@media (max-width: 575px) {
  .product {
    &__colors {
      span,
      .has-tooltip {
        padding: 4px;
        width: 46px;
        height: 40px;
        &.cannot-be-clicked {
          &:after,
          &:before {
            width: 62px;
            -ms-transform: rotate(41deg);
            -webkit-transform: rotate(41deg);
            -moz-transform: rotate(41deg);
            -o-transform: rotate(41deg);
            transform: rotate(41deg);
            top: 20px;
            left: -8px;
          }
          &:before {
            -ms-transform: rotate(139deg);
            -webkit-transform: rotate(139deg);
            -moz-transform: rotate(139deg);
            -o-transform: rotate(139deg);
            transform: rotate(139deg);
            top: 19px;
            left: -9px;
          }
        }
      }
    }
  }
}
.promo-card {
  padding: 12px;
  margin: 12px 0px;
  border: 2px solid #f0652b;
}
.promo-card ul {
  padding: 0px;
}
.promo-card ul li{
  list-style-type: none;
  text-decoration: underline;
  color:#3D7193;
}
.promo-card ul li a {
    color:#3D7193;
}

.option-types{
  width: 100%;
}

@media (max-width: 1295px){
  .desktop-only.desktop-change-only {
    display: none !important;
  }
}
@media (min-width: 1294px) {
  .mobile-only {
    display: none;
  }
}
</style>
