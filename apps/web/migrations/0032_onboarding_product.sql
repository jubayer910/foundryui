-- /welcome step 1, "What are you building?": the product tile or industry picked (lib/onboarding/products.ts ids,
-- or "other") and the free text typed for "other". Read and written with raw SQL so code on main works before this runs.
ALTER TABLE `user_profile` ADD `product` text;
ALTER TABLE `user_profile` ADD `productOther` text;
