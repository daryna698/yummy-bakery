export const queryKeys = {
  desserts: ['desserts'] as const,
  dessert: (id: string) => ['dessert', id] as const,
};
