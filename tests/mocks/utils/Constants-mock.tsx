export function constantsMock() {
  return {
    defaultValueNumber: -1,
    testRecipesImages: ['image1.jpg', 'image2.jpg', 'image3.jpg'],
    productionRecipesImages: [
      'spaghetti_bolognaise.webp',
      'soupe_legumes_hiver.webp',
      'curry_lentilles_corail.webp',
    ],
  };
}

export function animationsDisabledConstantsMock() {
  return { ...jest.requireActual('@utils/Constants'), animationsDisabled: true };
}
