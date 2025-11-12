import { feature, product, priceItem, featureItem } from "atmn";

export const bakeryAccess = feature({
  id: "bakery_access",
  name: "Bakery Dashboard Access",
  type: "boolean",
});

export const bakeryRegistration = product({
  id: "bakery_registration",
  name: "Bakery Registration",
  is_default: false,
  items: [
    priceItem({
      price: 50,
    }),
    featureItem({
      feature_id: bakeryAccess.id,
    }),
  ],
});