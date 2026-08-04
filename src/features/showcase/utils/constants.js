import { VARIANTS } from "@/features/voiceAssistant/utils/constants";

export const SHOWCASE_VARIANT_VALUES = ["abandoned_cart"];
export const FLOW_COLORS = [
  { bg: "#E1F5EE", tagText: "#085041" },
  { bg: "#FAEEDA", tagText: "#633806" },
  { bg: "#FCEBEB", tagText: "#791F1F" },
  { bg: "#E6F1FB", tagText: "#0C447C" },
  { bg: "#EEEDFE", tagText: "#3C3489" },
];

export const VARIANT_ICON = Object.fromEntries(
  VARIANTS.map((v) => [v.id, v.icon]),
);

export const WAVEFORM_BARS = [
  3, 5, 8, 12, 9, 14, 7, 11, 6, 13, 10, 8, 15, 5, 9, 12, 7, 4, 11, 8, 13, 6, 10,
  9, 5, 12, 7, 4,
];

/* ─────────────────────────────────────────────────────────────
   Static call payloads per flow type.
   Only firstName / lastName / phone are injected at call time.
   ───────────────────────────────────────────────────────────── */

export const SHOWCASE_PAYLOAD = {
  abandoned_cart: ({ firstName, lastName, phone }) => ({
    id: "gid://shopify/AbandonedCheckout/77612345678901",
    abandonedCheckoutUrl:
      "https://glownova.myshopify.com/checkouts/ac/demo789xyz/recover?key=demo_recovery_key&locale=en-IN",
    customer: {
      firstName,
      lastName,
      email: "demo@example.com",
      phone,
    },
    discountCodes: [],
    totalDiscountSet: { shopMoney: { amount: "0.0" } },
    subtotalPriceSet: { shopMoney: { amount: "2497.0" } },
    totalPriceSet: { shopMoney: { amount: "2497.0" } },
    taxesIncluded: true,
    taxLines: [
      {
        rate: 0.18,
        ratePercentage: 18,
        source: null,
        title: "IGST",
        price: "381.07",
      },
    ],
    lineItems: [
      {
        title: "GlowNova Vitamin C Radiance Serum",
        quantity: 1,
        variant: {
          id: "gid://shopify/ProductVariant/70123456789012",
          title: "30ml",
        },
      },
      {
        title: "GlowNova Hyaluronic Hydra Moisturizer",
        quantity: 1,
        variant: {
          id: "gid://shopify/ProductVariant/70123456789013",
          title: "50ml",
        },
      },
    ],
    billingAddress: { country: "India", phone },
    shippingAddress: {
      country: "India",
      address1: "42 Lotus Lane, Koramangala",
      address2: "Near Forum Mall",
      city: "Bangalore",
      province: "Karnataka",
      provinceCode: "KA",
      zip: "560034",
      phone,
    },
  }),

  address_verification: ({ firstName, lastName, phone }) => ({
    id: 6873422430395,
    name: "#1093",
    totalPrice: "5776.10",
    customer: {
      firstName,
      lastName,
      email: "demo@example.com",
      phone,
    },
    lineItems: [
      {
        quantity: 1,
        title: "Titan Edge Slim Analog Watch",
        variantTitle: "Silver / Metal Strap",
      },
    ],
    discountCodes: [
      {
        code: "TEST_C2P",
        amount: "100.00",
        type: "fixed_amount",
      },
    ],
    totalLineItemsPrice: "4995.00",
    totalLineItemsPriceSet: {
      shopMoney: { amount: "4995.00", currencyCode: "INR" },
      presentmentMoney: { amount: "4995.00", currencyCode: "INR" },
    },
    shippingAddress: {
      firstName,
      lastName,
      name: `${firstName}${lastName ? ` ${lastName}` : ""}`,
      address1: "906, MBC, varachha rd,",
      address2: null,
      company: null,
      phone,
      city: "SURAT",
      zip: "395010",
      province: "Gujarat",
      provinceCode: "GJ",
      country: "India",
      countryCode: "IN",
    },
  }),

  cod_to_prepaid: ({ firstName, lastName, phone }) => ({
    id: 6873422430395,
    name: "#1093",
    totalPrice: "5776.10",
    customer: {
      firstName,
      lastName,
      email: "demo@example.com",
      phone,
    },
    lineItems: [
      {
        quantity: 1,
        title: "Titan Edge Slim Analog Watch",
        variantTitle: "Silver / Metal Strap",
      },
    ],
    discountCodes: [
      {
        code: "TEST_C2P",
        amount: "100.00",
        type: "fixed_amount",
      },
    ],
    totalLineItemsPrice: "4995.00",
    totalLineItemsPriceSet: {
      shopMoney: { amount: "4995.00", currencyCode: "INR" },
      presentmentMoney: { amount: "4995.00", currencyCode: "INR" },
    },
  }),
};

export const SHOWCASE_METADATA = {
  abandoned_cart: {
    discount: {
      code: "GLOW15",
      description: "Flat 15% off on prepaid orders",
      value: 15,
      codeType: "%tage",
      applyAs: "additional",
    },
  },

  // Others — to be added
};
