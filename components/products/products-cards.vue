<template>
  <div>
    <!-- grid cards -->
    <TransitionGroup tag="div" name="card-list" class="grid grid-cols-1 mt-6 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8" v-if="view === 'grid'">
      <div class="relative transition-transform duration-300 group hover:-translate-y-1" v-for="(card, index) in paginatedProducts" :key="card.id">
        <NuxtLinkLocale class="relative flex mx-3 mt-3 overflow-hidden h-60 rounded-xl"
          :to="`/accessories/details/${card.id}`">
          <div class="relative w-full h-full">
            <img class="absolute top-0 object-cover w-full h-full transition-all duration-500 ease-in-out end-0"
              :src="card.imgOne" />
            <img
              class="absolute top-0 object-cover w-full h-full transition-all duration-500 ease-in-out opacity-0 end-0 group-hover:opacity-100"
              :src="card.imgTwo" />
          </div>
          <div class="absolute top-2 start-2">
            <product-badges :product="card" />
          </div>
        </NuxtLinkLocale>
        <div class="transition-opacity opacity-0 group-hover:opacity-100">
          <button type="button" class="absolute z-10 mt-5 rounded-full top-2 end-5" @click.stop="toggleWishlist(card)">
            <icon :name="isInWishlist(card.id) ? 'heroicons-solid:heart' : 'heroicons-outline:heart'" class="w-5 h-5"
              :class="isInWishlist(card.id) ? 'text-red-600' : 'text-gray-500'" />
          </button>
          <button type="button" class="absolute z-10 rounded-full top-16 end-5" data-twe-toggle="tooltip"
            title="Add to Compare" data-twe-placement="bottom" @click.stop="compare.toggle(card)">
            <icon :name="compare.has(card.id) ? 'ion:git-compare-sharp' : 'ion:ios-git-compare'" class="w-5 h-5"
              :class="compare.has(card.id) ? 'text-red-400' : 'text-gray-500'" />
          </button>
        </div>

        <div class="px-5 pb-5 mt-4">
          <NuxtLinkLocale to="">
            <h5 class="text-sm font-bold tracking-tight text-center capitalize truncate text-slate-900">
              {{ card.title }}
            </h5>
            <p class="text-xs truncate">{{ card.subtitle }}</p>
          </NuxtLinkLocale>
          <div class="flex flex-col items-center justify-between mt-2 mb-5 font-semibold text-center">
            <p>
              <span class="text-sm text-gray-400 me-2" v-if="card.discount">{{ card.discount
                }}%</span>
              <span class="text-sm text-gray-400 line-through me-2" v-if="card.originalPrice">{{ format(card.originalPrice) }}</span>
              <span class="text-sm text-red-700">{{ format(card.price) }}</span>
            </p>
            <color-swatches :colors="card.colors" />
          </div>

          <!-- Select Options Button -->
          <!-- <div class="relative transition-opacity opacity-0 group-hover:opacity-100">
            <button type="button"
              class="flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm text-white hover:bg-gray-700 focus:bg-red-500 focus:text-white focus:outline-none focus:ring-4 focus:ring-blue-300 w-full capitalize font-semibold">
              Select Options
            </button>
          </div> -->
        </div>
      </div>
    </TransitionGroup>

    <!-- table cards -->
    <div class="mb-10 gap-y-10" v-for="(card, index) in paginatedProducts" :key="card.id" v-if="view === 'table'">
      <div class="flex flex-wrap max-w-full overflow-hidden bg-white rounded-lg shadow-lg">

        <NuxtLinkLocale class="relative flex w-full mx-3 mt-3 overflow-hidden sm:w-1/2 md:w-1/4 h-60 rounded-xl group"
          :to="`/accessories/details/${card.id}`">
          <div class="relative w-full h-full">
            <img
              class="absolute top-0 object-cover w-full h-full transition-all duration-500 ease-in-out opacity-100 end-0 group-hover:opacity-0"
              :src="card.imgOne" />
            <img
              class="absolute top-0 object-cover w-full h-full transition-all duration-500 ease-in-out opacity-0 end-0 group-hover:opacity-100"
              :src="card.imgTwo" />
          </div>
          <div class="absolute px-2 py-1 text-xs text-white bg-opacity-50 top-2 start-2">
            <product-badges :product="card" />
          </div>
        </NuxtLinkLocale>

        <div class="w-full p-4 sm:w-1/2 md:w-3/4">
          <h1 class="text-lg font-bold text-gray-900">{{ card.title }}</h1>
          <p class="mt-2 text-sm text-gray-600">
            {{ card.subtitle }}
          </p>
          <div class="flex items-center justify-between mt-3">
            <div class="flex flex-col items-center justify-between mt-2 mb-5 font-semibold text-center">
              <p>
                <span class="text-sm text-gray-400 me-2" v-if="card.discount">{{ card.discount }}%</span>
                <span class="text-sm text-gray-400 line-through me-2" v-if="card.originalPrice">{{ format(card.originalPrice) }}</span>
                <span class="text-sm text-red-700">{{ format(card.price) }}</span>
              </p>
            </div>
          </div>
          <color-swatches :colors="card.colors" />
          <div class="mt-1">
            <p class="text-xs text-gray-700">{{ card.gridDesc }}</p>
          </div>

          <div class="flex items-center mt-4 space-s-6">
            <!-- <button type="button"
              class="rounded-md bg-slate-900 px-12 py-2.5 text-center text-sm text-white hover:bg-gray-700 focus:bg-red-500 focus:text-white focus:outline-none focus:ring-4 focus:ring-blue-300 capitalize font-semibold">
              Select Options
            </button> -->
            <button type="button" class="flex items-center space-s-2" @click.stop="toggleWishlist(card)">
              <icon :name="isInWishlist(card.id) ? 'heroicons-solid:heart' : 'heroicons-outline:heart'" class="w-5 h-5"
                :class="isInWishlist(card.id) ? 'text-red-500' : 'text-gray-500'" />
              <span class="text-sm font-medium text-gray-700">
                {{ isInWishlist(card.id) ? 'Remove wishlist' : 'Add to wishlist' }}
              </span>
            </button>
            <button type="button" class="flex items-center space-s-2" @click.stop="compare.toggle(card)">
              <icon :name="compare.has(card.id) ? 'ion:git-compare-sharp' : 'ion:ios-git-compare'" class="w-5 h-5"
                :class="compare.has(card.id) ? 'text-red-400' : 'text-gray-500'" />
              <span class="text-sm font-medium text-gray-700">
                {{ compare.has(card.id) ? 'Remove Compare' : 'Add to Compare' }}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="flex justify-center">
      <!-- pagination-component -->
      <pagination-component :total-pages="totalPages" :current-page="currentPage" @page-changed="onPageChanged" />
    </div>

    <!-- recently-viewed-products component -->
    <recently-viewed-products />
  </div>
</template>

<script setup lang="ts">
const { format } = useCurrency()
const store = useNewProductsStoreStore();

onMounted(() => {
  if (store.products.length === 0) {
    store.fetchProducts();
  }
});

// Use computed property to get products from the store
const products = computed(() => store.products);

const route = useRoute();

const category = computed(() => {
  if (route.path.includes('accessories')) {
    return 'Accessories';
  } else if (route.path.includes('makeup')) {
    return 'Makeup';
  }
  return '';
});

const collectionView = useCollectionViewStore();

const filteredProducts = computed(() => {
  const inCategory = products.value.filter((product) => product.subCategoryTitle === category.value);
  return sortProducts(inCategory, collectionView.sortBy);
});

// back to page 1 whenever sorting or page size changes
watch(() => [collectionView.sortBy, collectionView.perPage], () => { currentPage.value = 1; });

// const isFavorite = ref(products.value.map(() => false));
const compare = useCompareStore();

const wishlistStore = useWishlistStore();

const isInWishlist = (productId) => {
  return wishlistStore.isInWishlist(productId);
};

const toggleWishlist = async (product) => {
  if (!product) return;
  try {
    if (!wishlistStore.isInWishlist(product.id)) {
      await wishlistStore.addToWishlist(
        product.id,
        product.title,
        product.price,
        product.imgOne
      );
    }
  } catch (error) {
    console.error("Error adding to wishlist:", error);
  }
};


const props = defineProps({
  view: {
    type: String,
    required: true,
  },
})

const currentPage = ref(1);

// Calculate paginated products
const paginatedProducts = computed(() => {
  const startIndex = (currentPage.value - 1) * collectionView.perPage;
  const endIndex = startIndex + collectionView.perPage;
  return filteredProducts.value.slice(startIndex, endIndex);
});

// Total pages for pagination based on filtered products
const totalPages = computed(() => Math.ceil(filteredProducts.value.length / collectionView.perPage));

// Handle page change event from Pagination component
const onPageChanged = (newPage) => {
  currentPage.value = newPage;
};

onMounted(async () => {
  const { Tooltip, initTWE } = await import("tw-elements");
  initTWE({ Tooltip });
});
</script>